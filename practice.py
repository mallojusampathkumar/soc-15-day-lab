"""Offline, defensive SOC lab. Reads only training.csv. No network required."""
from pathlib import Path
import csv
import sqlite3
cases = [
("Repeated failures", "SELECT asset,count(*) FROM training WHERE result='fail' GROUP BY asset HAVING count(*)>=5"),
("Spray pattern", "SELECT src,count(DISTINCT asset) FROM training WHERE result='fail' GROUP BY src HAVING count(DISTINCT asset)>=3"),
("Travel candidate", "SELECT asset,count(DISTINCT country) FROM training WHERE result='success' GROUP BY asset HAVING count(DISTINCT country)>1"),
("Admin addition", "SELECT ts,asset,target FROM training WHERE code IN (4728,4732) AND target='Admins'"),
("Temp start", "SELECT asset,path FROM training WHERE code=4688 AND path LIKE '%/Temp/%'"),
("Transfer size", "SELECT asset,sum(bytes) FROM training WHERE dest='external' GROUP BY asset HAVING sum(bytes)>50000000"),
("Silent source", "SELECT asset FROM training WHERE result='expected' EXCEPT SELECT asset FROM training WHERE result='heartbeat'"),
("Failure followed by success", "SELECT DISTINCT a.asset FROM training a JOIN training b ON a.asset=b.asset WHERE a.result='fail' AND b.result='success' AND a.ts<b.ts"),
("Firewall change", "SELECT asset,count(*) FROM training WHERE feed='Firewall' AND result='changed' GROUP BY asset"),
("Data prevention", "SELECT dest,count(*) FROM training WHERE feed='DLP' AND result='blocked' GROUP BY dest"),
("Denials", "SELECT src,count(DISTINCT port) FROM training WHERE result='deny' GROUP BY src HAVING count(DISTINCT port)>=2"),
("Mail scope", "SELECT target,count(DISTINCT asset) FROM training WHERE feed='Mail' AND result='delivered' GROUP BY target"),
("Domain", "SELECT DISTINCT asset FROM training WHERE feed='DNS' AND target='sync.test'"),
("Cloud change", "SELECT ts,asset,feed FROM training WHERE feed IN ('Azure','CloudTrail') AND target='prod' AND result='changed'"),
("Timeline", "SELECT ts/60 AS minute,result,count(*) FROM training GROUP BY minute,result ORDER BY minute,result")]
db=sqlite3.connect(':memory:')
db.execute('CREATE TABLE training (ts INTEGER,asset,feed,result,src,country,code INTEGER,target,path,dest,bytes INTEGER,port INTEGER)')
with Path(__file__).with_name('training.csv').open(encoding='utf-8-sig') as f:
    reader=csv.reader(f)
    next(reader)
    db.executemany('INSERT INTO training VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',reader)
for n,(name,_) in enumerate(cases,1):
    print(n,name)
while True:
    try:
        text=input('Enter 1–15, or q to quit > ').strip()
    except EOFError:
        break
    if text.lower()=='q':
        break
    if text not in {str(n) for n in range(1,16)}:
        continue
    query=cases[int(text)-1][1]
    print(query)
    result=db.execute(query)
    print([c[0] for c in result.description])
    for line in result:
        print(*line,sep=' | ')
