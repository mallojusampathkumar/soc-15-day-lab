"""Run python lab.py in the downloaded course folder. Python 3.9+, standard library."""
import csv, sqlite3, struct, socket
from pathlib import Path
root = Path(__file__).resolve().parent
db = sqlite3.connect(':memory:')
db.execute('create table events(day integer, id integer, utc text, asset text, source text, result text, detail text)')
with (root/'events.csv').open(encoding='utf8') as f:
    data = csv.reader(f)
    next(data)
    db.executemany('insert into events values(?,?,?,?,?,?,?)', data)

def checksum(b):
    if len(b)%2: b += b'\0'
    value = sum(struct.unpack('!%dH'%(len(b)//2), b))
    while value >> 16:
        value = (value & 65535) + (value >> 16)
    return value ^ 65535

def trace():
    # Create a fictional, offline TCP handshake. No connection is made.
    dest = root/'lesson-handshake.pcap'
    if dest.exists():
        print('Keeping existing', dest.name)
        return
    with dest.open('xb') as f:
        f.write(struct.pack('<IHHIIII',0xa1b2c3d4,2,4,0,0,65535,1))
        for i,(seq,ack,flags) in enumerate([(100,0,2),(500,101,18),(101,501,16)]):
            a,b = socket.inet_aton('192.0.2.7'),socket.inet_aton('192.0.2.8')
            x,y = 51000,443
            mac1,mac2 = bytes.fromhex('020000000007'),bytes.fromhex('020000000008')
            if i==1:
                a,b,x,y,mac1,mac2 = b,a,y,x,mac2,mac1
            tcp = struct.pack('!HHIIBBHHH',x,y,seq,ack,80,flags,8192,0,0)
            ck = checksum(a+b+struct.pack('!BBH',0,6,len(tcp))+tcp)
            ip = struct.pack('!BBHHHBBH4s4s',69,0,40,i,0,64,6,0,a,b)
            frame = mac2+mac1+b'\x08\x00'+ip[:10]+struct.pack('!H',checksum(ip))+ip[12:]+tcp[:16]+struct.pack('!H',ck)+tcp[18:]
            f.write(struct.pack('<IIII',1700000000,i*30000,len(frame),len(frame))+frame)
    print('Created',dest.name)

trace()
db.execute('pragma query_only=on')
print('Offline SQL • events(day,id,utc,asset,source,result,detail) • type exit to finish')
print('Try SELECT * FROM events WHERE day=1')
while True:
    try:
        q = input('SQL> ').strip()
        if q.lower() in ('exit','quit'): break
        if not q.lower().startswith('select '):
            print('Enter one SELECT statement on one line.')
            continue
        rows = db.execute(q)
        print(*[c[0] for c in rows.description],sep=' | ')
        for row in rows: print(*row,sep=' | ')
    except sqlite3.Error as e: print('Check your spelling and column names.',e)
    except (EOFError,KeyboardInterrupt): break
