# Laptop workshop • start with a browser

The core track uses the interactive HTML file or the workbook. No card, virtual machine, production console or subscription is required. Use only the fictional records here. Enterprise interfaces and administration require separate authorised access. Never upload company files to public analysis services.

## Get the files once

1. Open the repository on your laptop. Choose **Code → Download ZIP**. In Downloads, right-click the ZIP and choose **Extract All**. Open the extracted folder containing events.csv.
2. Double-click index.html. If it opens in an editor, right-click and choose Open with Chrome, Edge or Firefox. On mobile use WORKBOOK.md directly in GitHub if the viewer disables scripts.
3. Make a separate private folder called My SOC notes. Save exported tickets there. Use Day01, Day02 and so on. The app uses this browser's local storage where available. Export daily because moving the HTML file or clearing storage can lose progress.
4. In the app a plain search finds text anywhere. To match exactly use source=FW or asset=phone7. Separate conditions with a space. Clear the field to restore everything. Select a grouping to count matching records. This is a small teaching filter. KQL and SPL go into their own tools.
5. If you have only a phone, use Find in page on the daily table. Count rows and keep private notes. Return to a laptop for the packet and SQL exercises.

## Day 1 • see an actual packet file

1. Install [Python 3](https://www.python.org/downloads/) from the official source if needed. On Windows open the extracted folder in File Explorer, click the address bar, type cmd and press Enter. Run `py -3 lab.py`. If py is unavailable try `python lab.py`. On macOS or Linux open a terminal in that folder and run `python3 lab.py`.
2. Expect “Created lesson-handshake.pcap” on the first run. Type **exit**. If events.csv is missing, extract the entire ZIP. If a Python command is missing reopen the terminal after installation. The script creates a file locally and reads a CSV. It sends no packets.
3. Open [Wireshark](https://www.wireshark.org/download.html). Choose File → Open and select lesson-handshake.pcap. Do not start a live capture. This standalone trace teaches the handshake separately from the daily incident.
4. Click packet 1. Expand Internet Protocol and Transmission Control Protocol. Find source 192.0.2.7, destination 192.0.2.8, source port 51000 and destination port 443. Compare packet 2. Who replied?
5. Enter `tcp.port == 443` in the display filter bar and press Enter. Expect 3 rows. Try `tcp.flags.syn == 1` for 2 and `tcp.port == 80` for 0. Clear the filter. Packet 2 reverses the addresses. Packet 3 finishes the handshake. There is no web content in the trace.

## Days 2–15 • real SQL with SQLite

Start lab.py again. At SQL> type one statement per line. Do not type the prompt. SQL is a language for asking questions of tables. SELECT chooses columns, FROM chooses the table, WHERE keeps rows, GROUP BY collects matching values, COUNT counts and ORDER BY sorts. The database is recreated in memory each run.

~~~sql
SELECT * FROM events WHERE day=2 ORDER BY id
SELECT detail, count(*) FROM events WHERE day=2 AND result='4625' GROUP BY detail
SELECT asset, count(*) FROM events WHERE day=5 AND result='fail' GROUP BY asset HAVING count(*)>=3
SELECT utc,asset,result,detail FROM events WHERE day=15 AND detail LIKE '%S9%' ORDER BY id
~~~

Expected checks in order — seven records, K3 with three failures, Ana with three failures, and five S9 rows. If you see no results check spelling and capitalisation. Put quotes around text values. Each day is independent. Never join different days by clock alone.

## Day 5 • Splunk SPL

If you already have an authorised practice instance with CSV upload access, choose Add Data → Upload, select events.csv, choose CSV with its header, review field extraction and choose an existing practice index. Use the actual index name in place of training. Review before submitting. Use Search & Reporting and All time because the dataset contains only clock times. Do not pay for an environment for this exercise.

~~~spl
index=training source="*events.csv" day=5 result=fail
| stats count AS failures BY asset
| where failures>=3
~~~

If the source metadata conflicts with the CSV field named source, omit the source restriction in a dedicated training index or rename the CSV column to sensor before import. Check for five failures before aggregation. If a repeated import doubles counts, start from a clean practice dataset. The following self-contained alternative needs only search permissions in a Splunk lab.

~~~spl
| makeresults
| eval asset=split("ana,ben,ana,ben,ana",",")
| mvexpand asset
| stats count AS failures BY asset
| where failures>=3
~~~

First run through mvexpand to see five records. Add stats to reduce them to two groups. Add where to leave Ana. Change 3 to 2 and predict the result. Without Splunk use the SQL above or filter result=fail and group by asset in the app.

## Day 6 • real KQL example

In an authorised Microsoft Kusto query window paste this entire block and select Run. This uses an inline table and needs no log ingestion. If you do not have access, use the equivalent SQL below. The sample is a subset of Day 6, not a live Sentinel schema.

~~~kusto
datatable(asset:string, result:string, session:string)
[
  "lee","success","S8",
  "lee","fail","S7",
  "sam","success","S4",
  "lee","success","S7"
]
| where result == "success"
| summarize successes=count() by asset
| order by successes desc
~~~

Read one line at a time. The table defines three text columns. The condition keeps successful sign-ins. The summary counts them by person. The sort puts the largest count first. Expect lee 2 and sam 1. Change success to fail and expect lee 1.

~~~sql
SELECT asset,count(*) AS successes FROM events WHERE day=6 AND result='success' GROUP BY asset ORDER BY successes DESC
~~~

For a production investigation first confirm permissions, source tables, time fields, retention and identity identifiers. Real dependencies include connectors, access roles, licensing, sensor deployment and approval processes. This course does not configure those services.

## Optional next steps after the sprint

- [Microsoft security operations skills outline](https://learn.microsoft.com/en-us/certifications/resources/study-guides/sc-200) and [Defender hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview). Pick one skill each week. Track whether you read about it, simulated it or did it in an authorised tenant.
- [Windows 4625 reference](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4625), [Wireshark TCP fields](https://www.wireshark.org/docs/dfref/t/tcp.html), [Splunk stats](https://help.splunk.com/en/splunk-cloud-platform/spl-search-reference/10.0.2503/search-commands/stats), [KQL count](https://learn.microsoft.com/en-us/kusto/query/count-aggregation-function), [MITRE ATT&CK](https://attack.mitre.org/).
- For deeper practice seek supervised access to Splunk distributed administration, Sentinel connectors and automation, Defender and Falcon response, Purview policy testing, FortiGate change control and incident bridges. Treat credential abuse, malicious software and exploitation as defensive evidence-review subjects here.
