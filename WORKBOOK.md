# The analyst workbook

Read [the shift policy](SHIFT.md) and [tool setup](TOOLS.md) first. All records are fictional. Each day starts at 09:00 UTC. The asset column may hold a user, device or service. The detail column supplies context.

45 min • read and explain the terms aloud. 60 min • follow the guided steps. 45 min • run the filter and SQL, then change one condition. 60 min • do the second exercise. 60 min • write a ticket and management update. 30 min • grade and redo mistakes. Optional 30 min • oral interview. Day 15 uses its own timed plan.

## Day 1 · Read your first network log

Modules 1

A phone asks a server for a room price. The phone is the client. Its IP address is a network address. A port is a numbered door on a device. DNS translates names to addresses. HTTPS carries encrypted web requests, usually on port 443. A firewall records which traffic it permits. An allowed connection alone cannot tell you whether a booking succeeded.

1. Open the evidence table. Read row 1 aloud as a sentence. Identify who asked which question.
2. Search for phone7. Follow the returned address into the firewall row. Clear your search.
3. Find the application result. Compare the other device before deciding whether the service failed for everyone.
4. On your own laptop open example.com in Chrome, press F12, choose Network, refresh and select the document. Record only the method and status. A cached or redirected request may differ. If offline, use the supplied app row.

**Your case** — A guest says the booking page is down. Which layer has evidence of a problem? Count denied connections across both devices.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|phone7|DNS|query|rooms.test|
|2|09:01|phone7|DNS|answer|192.0.2.8|
|3|09:02|phone7|FW|allow|TCP-443-to-192.0.2.8|
|4|09:03|phone8|FW|deny|TCP-443-to-192.0.2.8|
|5|09:04|phone7|App|HTTP200|prices-returned|
|6|09:05|phone7|App|HTTP503|booking-unavailable|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=1 AND result='deny' GROUP BY asset
~~~

### Network detective

A network interface connects a device. A switch moves local frames using MAC addresses. A router moves packets between networks. ARP helps find a local IPv4 neighbour’s MAC address. DHCP can assign an address and gateway. LAN means a local network. WAN connects distant networks. IPv4 uses 32 bits and IPv6 uses 128. The 192.0.2.x examples here are reserved for documentation. Private examples include 10.0.0.7 and 192.168.1.8.

Open the training capture using the laptop guide. Read the three TCP flags in order. SYN asks to start, SYN plus ACK replies, ACK confirms. TCP orders bytes. UDP sends datagrams without this handshake. Compare DNS 53, HTTPS 443, SMTP 25 and FTP control 21. These are typical ports, not proof of application identity. Sketch the seven OSI layers from physical, data link, network and transport through session, presentation and application. Place a cable, MAC, IP, TCP and HTTP on the sketch.

**Interview** — If the trace ends after the handshake, what can you say about the price page?

**Submit** — Draw the path from phone to app. Explain why an HTTP 503 and a firewall deny lead to different owners.

<details><summary>Review after submitting your ticket</summary>

The name resolved and traffic passed for phone7. Rows 5 and 6 show different application outcomes. Send the booking error to the app owner and check service metrics. One denial for phone8 is a separate issue. A service-wide outage and an attack are both unproven.

Only a transport connection is demonstrated. You need an application record to confirm a price response.

</details>

## Day 2 · Identity and Windows

Modules 1–2

Authentication asks who you are. Authorisation asks what you may do. Active Directory is a directory of users and computers. A domain controller can validate identities. Windows Security event 4625 records a failed logon, 4624 a successful one. A service account can log in without a person. MFA means more than one kind of proof.

1. In Windows press Win+R, type eventvwr.msc and press Enter. Open Windows Logs then Security. Choose Filter Current Log and enter 4624,4625 in Event IDs. Use only authorised access. If empty or denied use our records.
2. Find the target account and source machine. Separate service and human activity.
3. Search mia and order results by time. Check which device succeeded.
4. Write a question to the identity team that would establish whether the user recognised the device.

**Your case** — Did the machine generating repeated failures succeed? Count all 4625 records.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|mia|WIN|4625|K3|
|2|09:01|mia|WIN|4625|K3|
|3|09:02|backup|WIN|4624|server2|
|4|09:03|mia|WIN|4625|K3|
|5|09:04|mia|WIN|4624|K8|
|6|09:05|mia|MFA|approved|K8|
|7|09:06|mia|IT|stale-profile|K3|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=2 AND result='4625' GROUP BY asset
~~~

### Directory review

A workgroup keeps accounts locally. A domain centralises identity. Kerberos uses tickets for access. A user account represents a person and a service account represents software. A workstation can produce several successful events for one interactive session. A logon type of 2 indicates interactive logon and 3 indicates network logon.

Create a table with account, source, outcome and confidence. Count failures by machine. Compare K3 and K8. Add a fictional support update saying K8 was an approved replacement. Rewrite the priority. Then reverse the update and assume Mia denies K8. Write what changes. For suspicious ticket or NTLM activity, request domain controller evidence and account history from identity specialists.

**Interview** — Why retain the original note after an update?

**Submit** — Write an identity ticket. Explain why grouping only by user could mislead you.

<details><summary>Review after submitting your ticket</summary>

Rows 1, 2 and 4 failed on K3. Success was on K8. The profile note supports an outdated saved credential. Verify K8 with Mia through a trusted channel and ask IT to fix K3. The MFA record needs its own correlation ID before linking it to a specific session.

It shows what you knew at decision time. Append the new fact, its source and your revised decision so another analyst can reproduce it.

</details>

## Day 3 · Triage and risk

Modules 2,16

A threat could cause harm. A vulnerability is a weakness. Risk combines likelihood and impact. Confidentiality protects secrets, integrity protects accuracy and availability keeps services usable. A true alert may describe legitimate activity. A false positive is a wrong detection. A false negative is a missed event.

1. List each service and its owner.
2. Compare the maintenance ticket with the device and window.
3. Check the health of PAY independently. Distinguish a monitoring fault from failed customer requests.
4. Use the practice priority table. Write a first update at 09:05 UTC and calculate the next deadline.

**Your case** — Three alerts arrive together. Which needs the fastest response? Count PAY errors.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|lab|IT|approved|restart-09:00-09:15|
|2|09:01|lab|EDR|offline|planned-restart|
|3|09:02|PAY|App|error|checkout|
|4|09:03|guest|FW|deny|policy|
|5|09:04|PAY|App|error|checkout|
|6|09:05|PAY|Support|confirmed|all-payments-failing|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=3 AND result='error' GROUP BY asset
~~~

### Defence in depth

A weakness is a vulnerability. An exploit takes advantage of it. A payload is the action or content delivered. An advisory severity score is only one input. A critical exposed payment component deserves different treatment from a powered-off test machine. A patch changes software. A compensating control reduces exposure while you wait.

Compare a high-severity test library on an isolated image and a medium-severity payment library with confirmed service disruption. Record owner, exposure, business impact and fix verification. Explain how a web application firewall, backups and access controls address different risks. Classify password guessing as an identity concern, denial of service as availability and unauthorised file edits as integrity. Use supplied evidence only.

**Interview** — Does encryption solve unauthorised edits?

**Submit** — Give a 30-second spoken update. What evidence would justify lowering the priority?

<details><summary>Review after submitting your ticket</summary>

PAY has two errors plus independent impact confirmation. Use P1 and page the incident lead and payments owner immediately. First update by 09:20. Cause is unknown. Track lab recovery after 09:15 and review the guest denial separately.

Encryption can protect confidentiality. Integrity also needs controls such as authenticated encryption, signatures and access checks. A plain hash by itself cannot establish authorship.

</details>

## Day 4 · Splunk and log collection

Modules 3

A SIEM brings records from many systems together. In Splunk a forwarder sends data, an indexer stores searchable events and a search head runs searches. SPL is the search language. A pipe sends one result to the next command. A quiet dashboard can mean the collector stopped.

1. Filter FW2 and note the last heartbeat, a periodic health message.
2. Compare FW1 during the same minutes. Check the collector queue and maintenance log.
3. In the local query box run source=Collector then group by result.
4. For the supplied schema read this SPL aloud and predict its output before grouping all rows by asset. In an authorised Splunk lab with the CSV imported to index training use All time and replace the day if needed.

**Your case** — Both firewalls should send a heartbeat every two minutes. Which one needs investigation? Count all heartbeat records.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|FW1|Sensor|heartbeat|healthy|
|2|09:01|FW2|Sensor|heartbeat|healthy|
|3|09:02|FW1|Sensor|heartbeat|healthy|
|4|09:03|FW2|Collector|backlog|queue-growing|
|5|09:04|FW1|Sensor|heartbeat|healthy|
|6|09:05|FW2|IT|unknown|no-change-listed|
|7|09:06|FW1|Sensor|heartbeat|healthy|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=4 AND result='heartbeat' GROUP BY asset
~~~

### SIEM engineering

A universal forwarder usually transports logs. A heavy forwarder can parse or route them. An index is a logical store. In distributed installations collection, indexing and search may live on different machines. Splunk storage buckets commonly progress from hot to warm to cold and eventually frozen. Thawed data has been restored from archive.

Draw one laptop, one firewall, two forwarders, an indexer and a search head. Mark where you would check time zone, source type, parser errors and duplicate delivery. At 2 GB per day for 30 days compute raw volume. Repeat after adding a 500 MB daily source using decimal units. Distinguish this estimate from compressed storage, replicas and vendor billing. Never discard security evidence merely to meet a cost goal.

**Interview** — What is the revised raw volume?

**Submit** — Draw source to dashboard. Write a runbook for silent sources including a recovery test.

<details><summary>Review after submitting your ticket</summary>

FW2 has one heartbeat and a backlog, while FW1 has four. Treat this as reduced visibility. Check last source event versus ingestion time, forwarder health, queue and index routing. After repair verify old data catches up without duplicates.

75 GB instead of 60 GB. Confirm retention requirements, compression, copies and the actual licensing model before budgeting.

</details>

## Day 5 · SPL and alert tuning

Modules 3,5

A detection rule turns a pattern into an alert. Grouping sets the unit of analysis. A threshold is the point that triggers review. A baseline describes usual activity. Lower thresholds can create extra work. CrowdStrike Next-Gen SIEM uses different field names and query syntax, but the same grouping decision matters.

1. Filter result=fail. Group by asset. Write the counts without viewing the key.
2. Set a practice rule of three or more failures per account in this ten-minute window.
3. Repeat with two. Check the support note before calling an alert malicious.
4. Design a dashboard showing failures by account, successful events and last data time. Write your rule owner and review date.

**Your case** — How many accounts trigger at three? For the numeric check count all failed events.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|ana|Login|fail|D1|
|2|09:01|ben|Login|fail|D2|
|3|09:02|ana|Login|fail|D1|
|4|09:03|ben|Login|fail|D2|
|5|09:04|ana|Login|fail|D1|
|6|09:05|ben|Login|success|D2|
|7|09:06|ana|Helpdesk|reset-request|unverified|
|8|09:07|cam|Login|success|D3|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=5 AND result='fail' GROUP BY asset
~~~

### Detection lab

Normalisation maps different names to a common field. For example login_user and account can both become asset in a small practice table. Always retain the original values. Correlation combines multiple events. A scheduled rule runs periodically, and overlapping windows can alert twice on the same evidence.

Create a test sheet. Case A contains 2 failures. B contains 3. C contains 3 failures split across 2 accounts. D contains the same event ID repeated 3 times. Decide whether each should trigger after removing duplicates by source and unique event ID. Define deduplication for repeat alerts and specify who reviews changes. Translate the intended logic to a Falcon Next-Gen SIEM design using event type, identity, time and outcome. Exact fields require tenant validation.

**Interview** — Which tests should fire at three unique failures per account?

**Submit** — Provide a rule card with purpose, window, threshold, exceptions and test examples. Explain why a permanent exception is risky.

<details><summary>Review after submitting your ticket</summary>

Five failures. Ana has three and Ben two. Only Ana triggers at three. Both trigger at two. An unverified reset request deserves review. Check the requester through the approved help desk process. A successful login is not proof of misuse.

Only B. If an approved reset also triggers, investigate the context before designing a narrowly scoped exception.

</details>

## Day 6 · Sentinel and KQL

Modules 4,9

Microsoft Sentinel is a SIEM. Kusto Query Language uses where to keep matching rows, project to select columns and summarize to calculate totals. Entra ID records cloud sign-ins. A session ID connects events more reliably than an IP shared by many people.

1. Filter result=success and group by asset.
2. Clear the filter. Search S7 and compare the device with S8.
3. Use the KQL example in the guide. Explain each line. In the browser use the equivalent local filter.
4. Ask the identity owner for session, device registration, MFA detail and user confirmation. Record what would change the severity.

**Your case** — Which session deserves priority? Count successful sign-ins.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|lee|Entra|success|S8-managed|
|2|09:01|lee|Entra|fail|S7-new|
|3|09:02|sam|Entra|success|S4-managed|
|4|09:03|lee|Entra|success|S7-new|
|5|09:04|lee|Audit|role-added|S7-Owner|
|6|09:05|lee|IT|unverified|no-change-record|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=6 AND result='success' GROUP BY asset
~~~

### Cloud identity

A tenant is an organisation’s identity boundary. A subscription groups Azure resources and billing. Role-based access control connects a principal, a role and a scope. Reader and Owner have different powers. A sign-in result alone does not explain subsequent permissions.

Draw a table for S7 and S8 with user, session, device, sign-in result, later activity and approval. In KQL use where to narrow time before summarising. Compare results with and without failures. Draft an analytic rule for a new-device login followed by a privileged change for the same identity. Specify a 15-minute review window and how a verified emergency change would be documented.

**Interview** — What if the role was assigned to somebody else?

**Submit** — Write a cloud escalation. Explain how a sign-in differs from a role change.

<details><summary>Review after submitting your ticket</summary>

Three successes overall. S7 connects a new device and an Owner assignment. Treat as P2 pending validation. Verify the actor, target, approval and downstream activity. A role name alone does not establish its scope.

Keep the actor and target separate. Ask for the audit record showing who made the assignment, who received it and the exact scope.

</details>

## Day 7 · Email and phishing

Modules 6,10

Phishing is a deceptive message that tries to persuade a person to act. A display name can differ from the sender address. SPF checks sending authority, DKIM checks a signature and DMARC checks alignment with the visible sender domain. Passing checks does not establish trustworthy intent. Delivery, clicking and entering credentials are separate facts.

1. Search M14. List recipients, delivery outcomes and clicks separately.
2. Compare M15 even though the subject is similar.
3. Describe which fields to collect from Defender for Office 365 Explorer if licensed. Include message ID, recipient, delivery action and URL click evidence.
4. Draft a warning without repeating clickable links. Ask the identity team for sign-ins after the click.

**Your case** — Is there evidence of password disclosure? Count delivered messages across all IDs.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|ivy|Mail|delivered|M14-payroll.test|
|2|09:01|raj|Mail|quarantined|M14-payroll.test|
|3|09:02|ivy|Web|clicked|M14|
|4|09:03|raj|Mail|delivered|M15-payroll-internal|
|5|09:04|ivy|MailAuth|failed|M14-DMARC|
|6|09:05|ivy|Entra|unknown|logs-delayed|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=7 AND result='delivered' GROUP BY asset
~~~

### Message review

Anti-spam filters assess unwanted mail. Anti-phishing controls examine impersonation and deception. Safe Links concerns URLs and Safe Attachments concerns file assessment. A quarantine is a containment location. A forwarded message can have altered authentication results.

On paper compare From, Reply-To, authentication, message ID, recipients, click and subsequent identity activity. Fill missing fields with unknown. Prepare two drafts. Ask the user whether they entered information without requesting its value. Ask the mail administrator to validate original headers and search other mailboxes. Add a second affected user and revise scope without counting M15.

**Interview** — What single metric would you give a manager?

**Submit** — Write an email case summary and explain what Safe Links and Safe Attachments would each help investigate.

<details><summary>Review after submitting your ticket</summary>

Two deliveries overall. M14 reached Ivy, who clicked. Raj received M15 and his M14 was quarantined. Escalate M14 for review and request a tenant-wide message search. No evidence establishes credential entry. Check delayed identity logs.

Report affected recipients per campaign with a time window and confidence. For M14 one observed delivery and one observed click concern the same person.

</details>

## Day 8 · Endpoint investigation

Modules 6–7,12

An endpoint is a laptop or server. A process is a running program. Its parent launched it. Endpoint detection and response (EDR) records behaviour and response status. A hash is a fingerprint of file contents. A sandbox report describes one controlled observation. A missing behaviour in one report cannot guarantee safety.

1. Filter LAP4. Reconstruct the parent and child IDs.
2. Search H77 across devices. Distinguish a file seen on disk from a launched program.
3. Compare the synthetic sandbox verdict with endpoint evidence. Use no live samples.
4. Prepare a Defender or Falcon review request with device, hash, times, prevention result and business owner. State who can approve isolation and confirm completion.

**Your case** — Which device shows execution? Count devices with a file-seen event.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|LAP4|EDR|file-seen|H77|
|2|09:01|LAP5|EDR|file-seen|H77|
|3|09:02|LAP4|EDR|started|viewer-P10|
|4|09:03|LAP4|EDR|started|H77-P11-parentP10|
|5|09:04|LAP5|EDR|blocked|H77-before-start|
|6|09:05|H77|Sandbox|suspicious|simulated-report|
|7|09:06|LAP4|EDR|pending|isolation-request|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=8 AND result='file-seen' GROUP BY asset
~~~

### Endpoint evidence

Antivirus focuses on detecting and preventing malicious software. EDR provides endpoint activity and response context. XDR combines signals across several domains. A sandbox such as ANY.RUN or Falcon Sandbox offers observations under particular conditions. Use the mock report, never submit private files or open suspicious links.

Make a mock report for H77 with unknown publisher, one observed launch, unknown network effect and suspicious verdict. Compare it to the endpoint timeline. Record file location and signer as unknown. List the evidence a responder should preserve before changing a device. Compare isolation impact on a spare laptop and a payment server. Document a rollback and reconnection approver.

**Interview** — If the sandbox says clean but the endpoint shows suspicious activity, what wins?

**Submit** — Draw the process tree. Explain why a file match, a sandbox label and a completed response are different.

<details><summary>Review after submitting your ticket</summary>

Two devices saw the file. Row 4 supports execution on LAP4. LAP5 shows prevention. Escalate LAP4 to L2 and track the pending action. Verify sensor health and related activity on both. No isolation success is recorded.

Keep both observations. Compare timestamps, file hashes and coverage. Escalate unresolved endpoint activity and avoid treating a verdict as proof.

</details>

## Day 9 · Data loss and Purview

Modules 8

Data loss prevention (DLP) applies policy to sensitive information. A sensitivity label describes handling requirements. A policy can audit, warn or block. A rule match may be mistaken. Use event IDs and labels in a ticket rather than copying sensitive data.

1. Find payroll item F2. Separate external and internal destinations.
2. Check whether each attempt was blocked, allowed or confirmed received.
3. Compare the exception ticket with its approved channel.
4. Write a proposed Purview test using fictional files, audit mode, one authorised recipient and one external destination. Predict each outcome.

**Your case** — Is a leak confirmed? Count blocked attempts.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|HR|DLP|blocked|F2-external-mail|
|2|09:01|HR|DLP|allowed|F2-internal-share|
|3|09:02|HR|IT|exception|internal-share-only|
|4|09:03|HR|DLP|blocked|F2-USB|
|5|09:04|HR|DLP|audit|F2-external-upload|
|6|09:05|HR|Proxy|unknown|upload-status|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=9 AND result='blocked' GROUP BY asset
~~~

### Privacy exercise

Classification describes the data. A label carries that classification. A policy applies a rule to a label, location or content pattern. An exception is specific permission with a limited purpose. Prevention is different from logging.

Create four fictional documents labelled public, internal, confidential and restricted. For each predict outcomes for internal share, personal email and USB. Define restricted as internal HR only. Mark missing business rules for other labels as undecided. Test policy logic against F2. Write an exception form with business need, approver, channel and expiry. Define an escalation for repeat attempts without accusing an employee.

**Interview** — How would you demonstrate the policy works?

**Submit** — Prepare a channel-by-channel decision table and a short privacy-safe manager update.

<details><summary>Review after submitting your ticket</summary>

Two blocks. Internal sharing matches the exception. The external upload was audited and its outcome is unknown. Escalate to the data owner and privacy lead for destination evidence. Preserve minimum metadata. Confirmed ongoing restricted loss would trigger P1.

Use harmless test documents, record expected versus observed results by channel and check for false blocks on approved workflows.

</details>

## Day 10 · Firewall and change review

Modules 1,11

A firewall policy compares source, destination and service against rules. In a first-match policy, order matters. An explicit deny is written into the policy. An implicit deny catches unmatched traffic. NAT translates addresses, so an address may represent several devices. A proxy can make requests on their behalf.

1. Write the approved design on paper. Guest to DB must be denied. Staff to portal on HTTPS is allowed.
2. Compare the approval to the observed policy change.
3. Search R8. Separate network permission from database activity.
4. Draft a FortiGate change review with approver, rollback owner, log checks and two expected test outcomes. Change nothing on live devices.

**Your case** — Which rule appears to violate the design? Count all allowed flows.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|staff|FW|allow|portal-443-R2|
|2|09:01|guest|FW|deny|DB-R9|
|3|09:02|admin|Audit|changed|R8-guest-to-DB|
|4|09:03|guest|FW|allow|DB-R8|
|5|09:04|DB|Database|rejected|guest-session|
|6|09:05|admin|IT|approved|portal-R2-only|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=10 AND result='allow' GROUP BY asset
~~~

### Network boundaries

A DMZ separates public-facing services from private resources. A VPN provides a protected connection. An intrusion detection system reports suspicious activity, while prevention can also block it. Unicast goes to one destination, multicast to a group and IPv4 broadcast to the local broadcast domain.

Write a paper rule set in order. Deny guest to database with logging. Permit staff to portal over HTTPS. Deny remaining unmatched traffic. Predict guest-to-portal, staff-to-portal and guest-to-database outcomes. Compare these with the case. Identify where a broader early allow could change the result. Request before-and-after configurations and approval records. No live changes.

**Interview** — Should staff-to-database be allowed under this policy?

**Submit** — Write the change review. Explain why database rejection does not prove all connections failed.

<details><summary>Review after submitting your ticket</summary>

Two allowed flows. R8 permitted guest traffic to DB despite the intended restriction. A database rejection does not resolve the policy gap. Escalate for authorised correction and check all R8 traffic since the change. Verify guest denial and continued staff access.

It has no matching permit, so it reaches the default denial. A new business requirement needs a reviewed change.

</details>

## Day 11 · Cloud and DevOps security

Modules 9,13

A person or software identity receives permissions over a scope. Least privilege means giving only the access needed. A build pipeline can use a service identity. A management log records configuration changes. A data log records access to content. One cannot replace the other.

1. List approved scope for release R41.
2. Search build and compare the action to the release.
3. Follow object STORE into the access log and verify whether the reader was identified.
4. Draft a preventative review for Azure role scope, pipeline approval and storage logging. Use mock records only.

**Your case** — Did the release authorise public access? Count changes by the build identity.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|build|IT|approved|R41-test-only|
|2|09:01|build|Azure|changed|TEST-R41|
|3|09:02|build|Azure|changed|STORE-prod-public|
|4|09:03|STORE|Data|read|anonymous-object7|
|5|09:04|STORE|Inventory|unknown|classification|
|6|09:05|build|Audit|pending|owner-review|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=11 AND result='changed' GROUP BY asset
~~~

### Build pipeline review

IaaS gives you infrastructure to manage, PaaS runs a managed platform and SaaS offers an application. Responsibility varies by service. A pipeline artifact is an output such as a container image. An identity used to deploy it needs narrow permissions. A supply-chain issue can arise when dependencies or build outputs change unexpectedly.

Write a release checklist covering trusted source, reviewed change, pinned image digest, dependency checks, test-only deployment role and production approval. Compare a Kubernetes namespace role with a cluster-wide role. Request audit records for the identity that changed storage, the target, prior state and access result. Prepare a retest using a fictional blocked production change.

**Interview** — Which evidence would you keep for a release audit?

**Submit** — Prepare a cloud incident note. How would you distinguish public exposure from confirmed access?

<details><summary>Review after submitting your ticket</summary>

Two changes, one outside scope. A production object was read anonymously. Request urgent restriction by the authorised owner, preserve access logs and establish sensitivity and duration. Escalate P2 or P1 under the practice rule if ongoing restricted loss is established.

A reviewed commit, build identifier, verified artifact digest, deployment identity, approval and target environment link intent to the deployed object.

</details>

## Day 12 · Intelligence and hunting

Modules 12,14–15

An indicator of compromise (IOC) is a clue such as a hash or domain. An indicator of attack describes behaviour. Intelligence adds source, freshness and confidence. Threat hunting starts with a testable question. MITRE ATT&CK groups observed behaviours. An address alone cannot identify an actor.

1. Hypothesis — every host resolving sync.test also transferred data.
2. Search sync.test and list unique endpoints.
3. Look for a completed transfer for each. Review DNS coverage.
4. Write an intelligence card with source, confidence, expiration and evidence needed. Compare the simulated report with network records. Do not visit domains.

**Your case** — Does the evidence support the hypothesis? Count DNS answers.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|intel|Feed|expired|sync.test-low-confidence|
|2|09:01|PC1|DNS|answer|sync.test|
|3|09:02|PC2|DNS|answer|sync.test|
|4|09:03|PC1|Proxy|blocked|sync.test|
|5|09:04|PC2|Proxy|allowed|sync.test|
|6|09:05|PC2|Transfer|unknown|byte-count-missing|
|7|09:06|PC3|Sensor|offline|DNS-gap|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=12 AND result='answer' GROUP BY asset
~~~

### Intelligence cycle

Strategic intelligence guides leaders, operational intelligence describes campaigns, tactical intelligence explains behaviours and technical intelligence includes indicators. Start with a question, collect relevant data, validate, analyse, distribute findings and ask for feedback. An expiring indicator needs revalidation.

Create an intelligence register for sync.test. Record source, age, confidence, observation, alternative explanation and next review. Compare a structured hunt based on a hypothesis, an unstructured exploration of rare events and a hunt centred on PC2. Consult MITRE ATT&CK and consider Valid Accounts T1078 for Day 15 only as a hypothesis. Document why a DNS answer alone cannot justify that mapping.

**Interview** — What would make your hunt reproducible?

**Submit** — Write the hunt question, data limits, findings and next search. Explain why the same domain across hosts can be benign.

<details><summary>Review after submitting your ticket</summary>

Two DNS answers. PC1 was blocked on the observed path. PC2 was allowed but bytes are missing. PC3 has a visibility gap. The claim is unsupported. Request proxy transfer records and sensor recovery before expanding scope. Avoid broad blocking from expired intelligence alone.

Save the exact time window, filter, data sources, exclusions, coverage gaps and result count. Include what would disprove the hypothesis.

</details>

## Day 13 · Audit and detection quality

Modules 3–5,13,16

An audit tests a control against evidence. Detection time runs from first relevant event to alert. Here response time runs from alert to acknowledgement. Organisations use MTTR differently, so define your clock. Averages can hide one slow case. A runbook is a repeatable set of instructions.

1. Group by asset. Subtract the event minute from the alert minute and the alert minute from acknowledgement.
2. Average each pair of durations.
3. Test an internal target of acknowledgement within two minutes.
4. Design a daily dashboard with open cases, coverage gaps and late acknowledgements. Propose one weekly review and one monthly trend.

**Your case** — Which case breached the target? Count acknowledged cases.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|A|SIEM|event|first|
|2|09:01|B|SIEM|event|first|
|3|09:02|A|SIEM|alert|high|
|4|09:03|B|SIEM|alert|medium|
|5|09:04|B|Desk|ack|analyst2|
|6|09:05|A|Desk|pending|waiting|
|7|09:06|A|Desk|ack|analyst1|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=13 AND result='ack' GROUP BY asset
~~~

### Operations reporting

An SLA is a service commitment. A KPI is a measurement. A median describes the middle and a mean describes the average. State which you used. A late case is evidence for a review, not a complete explanation of analyst performance.

Make a spreadsheet with columns case, event minute, alert minute, acknowledgement minute, detection delay and acknowledgement delay. For the first data row use =C2-B2 and =D2-C2. Fill down. Add an imaginary third case with 20 minutes to acknowledge. Recalculate the mean. Plan daily open-case review, weekly late-case review, monthly coverage trends and quarterly control retests.

**Interview** — What is the new mean acknowledgement delay?

**Submit** — Prepare an audit finding with control, evidence, gap, owner and retest. Explain why acknowledgement is different from recovery.

<details><summary>Review after submitting your ticket</summary>

A took 2 minutes to detect and 4 to acknowledge. B took 2 and 1. Mean detection is 2 and mean acknowledgement 2.5 minutes. A breached the target. One of two met it. Investigate routing before attributing blame.

25 divided by 3 is about 8.33 minutes. The median is 4. A sample of three is too small to infer a stable trend.

</details>

## Day 14 · P1 incident command

Modules 16

A major incident needs a coordinator, a technical lead and a communications owner. Containment limits further harm. Recovery restores safe service. A proposed action, an accepted request and a verified outcome are separate states. Automation can enrich an alert while leaving disruptive decisions to an approver.

1. Start a timer. Read the records through 09:03 only. Write a 40-word first update.
2. Reveal later rows and write a second update.
3. Check this fictional AI summary against the rows — “Two files were stolen and access is fully restored.”
4. Draw a SOAR workflow that adds owner and service context, requests approval, records the result and alerts a person if it fails.

**Your case** — When could you first declare a P1 under our policy? Count confirmed external transfers.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|PAY|DLP|alert|restricted-export|
|2|09:01|PAY|Proxy|completed|file1-external|
|3|09:02|PAY|Data|confirmed|unauthorised-ongoing|
|4|09:03|PAY|Desk|requested|containment|
|5|09:04|PAY|Proxy|blocked|file2-external|
|6|09:05|PAY|Desk|pending|verification|
|7|09:06|PAY|App|healthy|checkout|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=14 AND result='completed' GROUP BY asset
~~~

### Response rehearsal

A standard operating procedure describes a repeatable task. A playbook connects decisions and owners. SOAR means security orchestration, automation and response. Automated enrichment can look up asset owners. Irreversible changes deserve approval and verification.

Write a one-page procedure containing trigger, evidence sources, triage, decision, escalation, communication, recovery and lessons learned. Simulate an unavailable lead and specify a backup. For every AI-generated sentence underline the supporting event. Delete unsupported claims. Record a failed automation as a separate task with a human owner and deadline.

**Interview** — How would you test the procedure?

**Submit** — Produce a P1 timeline, a two-sentence handover and a post-incident review. What can safely be automated?

<details><summary>Review after submitting your ticket</summary>

At 09:02 the owner confirms ongoing unauthorised loss. Page the lead immediately and update by 09:17. Only file1 completed. A blocked second transfer and healthy checkout do not prove containment or full recovery. Assign verification to the service owner.

Run a tabletop exercise with a missing log source and unavailable approver. Measure handover delay, verify fallback contacts and revise the procedure.

</details>

## Day 15 · Final shift and interview

Modules 14–17

Work independently. You have one shift, three potentially related issues and incomplete data. Use the same evidence standard for every conclusion. Keep the answer closed until you have exported a first draft. State the limits of this simulation in your portfolio.

1. Spend 30 minutes building a queue and 60 minutes on a UTC timeline.
2. Spend 60 minutes testing an alternative explanation for each case.
3. Use 60 minutes for tickets and 30 for a management brief.
4. Use 30 minutes for an oral interview and 30 to grade your work. Explain what you would check first on taking over this shift.

**Your case** — Prioritise the queue. Which facts link the message, sign-in and role change? Count successful sign-ins.

|id|utc|asset|source|result|detail|
|---|---|---|---|---|---|
|1|09:00|jo|Mail|delivered|M88|
|2|09:01|dev|IT|approved|restart-node3|
|3|09:02|jo|Web|clicked|M88|
|4|09:03|node3|EDR|offline|restart|
|5|09:04|jo|Entra|success|S9-new|
|6|09:05|jo|Audit|role-added|S9-PAY|
|7|09:06|kim|Entra|success|S2-managed|
|8|09:07|jo|User|denied|S9-activity|
|9|09:08|PAY|DLP|blocked|export-S9|
|10|09:09|node3|EDR|healthy|restored|
|11|09:10|PAY|App|healthy|checkout|
|12|09:11|jo|Desk|pending|revoke-S9|

Use [lab.py](TOOLS.md) to check your count. Add the group totals.

~~~sql
SELECT asset,count(*) FROM events WHERE day=15 AND result='success' GROUP BY asset
~~~

### Interview clinic

Use an honest portfolio heading such as Independent SOC lab projects. Describe the situation, your task, the steps you personally ran and the result you can demonstrate. Distinguish course simulations, independent tools and any actual professional work.

Record answers to these prompts. Explain S9 to a manager in 60 seconds. Defend the priority. Show a query that excludes unrelated events. Explain when you would escalate to L2. Explain one assumption you changed. Describe one enterprise feature you still need to practise. Select three redacted fictional reports for your portfolio and map each to a job requirement. Keep real records out of public repositories.

**Interview** — What is a defensible CV bullet after completing the work?

**Submit** — Present three portfolio items from the course. Describe your actions, evidence and limitations. How would new evidence of a completed restricted transfer change your decision?

<details><summary>Review after submitting your ticket</summary>

Two successful sign-ins. Escalate Jo as P2 immediately. Rows 5, 6, 8, 9 and 12 link S9 to disputed access, a role, a blocked export and pending revocation. M88 links by user and timing only. Verify session termination, role rollback and other data access. PAY is healthy. Review node3 against the approved window and requester before closing. Kim lacks a link. Upgrade if critical impact or ongoing restricted loss emerges.

Investigated simulated identity, endpoint and email alerts using local log queries, documented evidence and produced a prioritised handover. Add specific tools only after using them yourself.

</details>
