# Shift Academy · 30-day workbook

[Open the learning site](https://mallojusampathkumar.github.io/soc-15-day-lab/). Use the site for the guided ticket queue, fictional case files, rule tests, costs, gates and evidence export. All practice is defensive. The local path has no subscription requirement. Optional vendor environments may require payment. Review Tools before signing up.

## Day 1 · What happens when I open a file?

Level 0 · Prerequisite — Nothing yet. Start with a computer you own.

A Docker image is stored material. A running container is closer to a working process.

### Computer

A machine that follows instructions. It receives something, works on it and gives a result.

Type 8000 plus 500 into Calculator. The result is 8500. Input, work and output describe the whole trip.

### Operating system

The main software that shares the machine between people and programs. Windows and Linux are examples.

A hostel manager assigns rooms and keeps the keys. In the same way, the operating system manages memory, files and access.

### File and folder

A file is saved information with a name. A folder groups files.

Save a rent receipt in a December folder. The receipt holds information. The folder helps you find it.

### Program

A set of instructions saved for a computer to follow.

A recipe can sit in a drawer. Calculator can sit on a disk. Neither does any work until someone uses it.

### Process

A program in action. The operating system gives each running instance a number called a process ID, or PID.

Two cooks can use one recipe. Two running copies of the same program may have different numbers. A number can later be reused, so note the time too.

### User account

A named identity the system recognises. It can belong to a person or to software.

The warden and the cleaner have separate entries. An account name tells you which identity was used. It cannot prove who held the key.

### Password

A secret that helps prove control of an account. Keep each one unique and private.

A copied room key still opens the room. In other words, a valid secret can be used by the wrong person. Never put one in these exercises.

### Guided practice

1. Open Calculator on your own laptop and add a room charge of 7000 and food of 1800. Save the result in a plain text file called rent-demo.txt using Notepad or another editor.
2. On Windows press Ctrl+Shift+Esc and choose Processes. Find Calculator. On Linux open System Monitor and search for your calculator. Observe only. On a phone use a notes app and the practice record below.
3. Close Calculator normally. Open rent-demo.txt again. Write one thing that stopped and one thing that stayed. Phone record — 09:00 calculator opened, 09:01 file saved, 09:02 calculator closed, 09:03 file opened.

<details><summary>Check after practice</summary>

The calculation is 8800. The running work can stop while the saved file remains. If your calculator is suspended, record that state instead of claiming termination.

</details>

## Day 2 · From a booking request to a log

Level 0 · Prerequisite — File, running program and account.

A Prometheus measurement tells you how much. A log entry tells you what was recorded at a particular time.

### Network and internet

A network connects devices so they can exchange messages. The internet joins many separate networks.

Two phones on the hostel Wi-Fi can share a local connection even if the outside provider fails. Local access and internet access are separate questions.

### Client and server

The client asks. A server is a program or machine that answers.

Your booking app asks for a room price. The booking service sends it back. The same service can become a client when it asks another service for data.

### Website and browser

A website is a collection of pages and services. A browser is the program that displays them.

Closing Chrome does not close the booking business. The reader stopped, while the service may still answer other people.

### IP address

A number used to deliver messages across a network. It identifies a network location at a point in time.

Imagine a delivery to room 204. A different guest may use it tomorrow. The example address 192.0.2.8 is for documentation, not a personal identity.

### Domain and DNS

A domain is a readable name. The Domain Name System, or DNS, can find an address for that name.

A guest asks reception where the dining hall is. Getting directions is different from reaching the hall. A DNS answer only supplies directions.

### Email and cloud

Email carries messages between mailboxes. Cloud services let you use computing resources managed through a provider.

You can read the same booking email from two devices. The mailbox can live on a provider’s computers rather than on either phone.

### Log and event

An event is something that happened. A log is a record of it, often with a time, source and outcome. UTC is a common clock across countries.

A guest arrives at 09:00 UTC. The gate register says 14:30 in Hyderabad. Both can describe the same moment. Add five hours and thirty minutes for India, keeping the original date and clock.

### Guided practice

1. Write a four-column gate register in a note. Use time, source, action and outcome. Enter 09:00 phone7 asks for rooms.test, 09:01 directory returns 192.0.2.8, 09:02 booking service reports unavailable.
2. Underline the first and last observations. Convert the times to India time. Do you know the person using phone7? Which event proves the service answered?
3. Open example.com in a browser if online. On a laptop press F12, open Network and reload. Click the first document. Note the displayed address and result number only. If the tool is unavailable use the register.

<details><summary>Check after practice</summary>

The directory answered at 14:31 India time. The service gave a separate result at 14:32. You have no person’s identity. Different pages can give different results.

</details>

## Day 3 · How messages find a device

Level 1 · Prerequisite — Client, server, network, address and log.

A Kubernetes service address hides changing workloads. Similarly, an address is a route to investigate, not a person.

### IPv4 and IPv6

IPv4 uses 32 binary digits written as four numbers. IPv6 uses 128, often written as groups separated by colons.

192.0.2.8 and 2001:db8::8 are documentation examples. Both act like delivery addresses even though they look different.

### Private and public

Private addresses can repeat across organisations. Publicly routable addresses must be coordinated. A public address does not guarantee access.

Two hostels can each have a room 12. IPv4 private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Record the site as well as the number.

### Subnet

A group of addresses sharing a starting pattern. A slash tells you how many starting binary digits form that pattern.

In 10.1.2.0/24 the first three numbers stay fixed. 10.1.2.7 and 10.1.2.90 fit. 10.1.3.7 does not. There are 256 total addresses, usually 254 usable on an ordinary IPv4 LAN.

### NIC, MAC and ARP

A network interface, or NIC, connects a device. A MAC address labels a local interface. ARP asks which local interface has an IPv4 address.

On a local floor the runner needs a door label. For an outside destination, the runner asks for the local gateway’s label. ARP is local and does not identify a remote person.

### Hub, switch and router

A hub repeats signals. A switch usually sends a local frame to a learned destination. A router chooses the next network.

A room intercom, floor desk and intercity courier solve different problems. A local area network is a LAN. A WAN connects distant sites.

### Delivery types

Unicast goes to one destination. Multicast goes to an interested group. An IPv4 broadcast goes to everyone in a local broadcast area.

A single rent receipt, a message to the kitchen group and a floor announcement have different audiences. Audience size is the distinction.

### DHCP

Dynamic Host Configuration Protocol can lease an address and supply a gateway and DNS settings.

A lease says laptop A had 10.1.2.7 until noon. A later lease says laptop B had it at 13:00. Use the lease covering the event, not today’s owner.

### Guided practice

1. On your Windows laptop open Command Prompt and run ipconfig /all. On Linux run ip address and ip route. Read the active adapter locally. Do not publish the output. If offline use address 10.1.2.7/24 and gateway 10.1.2.1.
2. Draw the device, switch, router and outside server. Label the local path to 10.1.2.19 and the first hop towards 10.8.0.1. Compare the first three numbers.
3. A gate event shows 10.1.2.7 at 11:56. Compare leases A from 08:00 to noon and B from 12:05. Now move the event to 12:03.

<details><summary>Check after practice</summary>

A fits 11:56. Neither record covers 12:03. Ask for missing lease history. An address without its time window is weak evidence.

</details>

## Day 4 · Read a connection in Wireshark

Level 1 · Prerequisite — Subnet, gateway and addresses.

A container can be healthy while an application request fails. Check the network path separately from the business result.

### Protocol and port

A protocol defines message rules. A port is a number that helps deliver traffic to the intended service on a machine.

The hotel address gets you to the building. Extension 443 directs your call inside. A familiar port suggests a service but does not prove it.

### Common services

HTTP carries web messages, usually on 80. HTTPS protects web messages, usually on 443. DNS uses 53. SMTP transfers mail, commonly on 25. FTP control often uses 21.

A 200 web result means that request succeeded. A 503 reports unavailability. Neither is a port. Port 443 can carry both results.

### TCP

A packet is a small piece of network communication. TCP offers an ordered stream. A normal start uses SYN, SYN plus ACK, then ACK.

Think “Can we talk?”, “Yes, can you hear me?”, “Yes.” This handshake prepares a conversation. It does not tell you what the guest said.

### UDP

UDP sends individual messages without a TCP-style handshake. The application may add reliability.

A posted notice can arrive without a signed receipt. DNS often uses UDP, but can use TCP too. Missing TCP flags alone cannot prove failure.

### OSI model

Seven layers help locate a problem. From bottom up they are physical, data link, network, transport, session, presentation and application.

Cable, local frame, address, delivery, conversation, representation and user service are memory aids. A broken cable and an HTTP error start at different layers.

### NAT, proxy and VPN

NAT translates addresses or ports. A proxy makes a request on behalf of a client. A VPN protects a connection through a tunnel.

Many hostel rooms can share one outside address. A front desk can relay a request. A private corridor can protect the route. Check translation, proxy or tunnel records before attributing traffic.

### Firewall and packet viewer

A firewall allows or denies connections by policy. Wireshark displays recorded packets, including headers that describe addresses, ports and control flags.

A guard may allow the guest inside yet the office can be closed. An allowed packet is not a completed payment.

### Guided practice

1. Use Tools to download the three-packet practice capture. Install Wireshark from its official page if desired. Choose File → Open, select lesson-handshake.pcap. No live capture is needed. In the browser alternative use the three packets shown under Tools.
2. Expand Internet Protocol and TCP in each row. Read source, destination, sequence number, acknowledgement number and flags. Try tcp.port == 443 then tcp.flags.syn == 1 and finally tcp.port == 80. Clear between tests.
3. Compare the result with the Day 4 case. Which system knows whether the payment completed? Sketch the path and write two separate questions for network and application owners.

<details><summary>Check after practice</summary>

Expect 3, 2 and 0 packets. The second packet reverses direction. The capture has no payment content. Request the application result tied to a request identifier.

</details>

## Day 5 · Read a Windows sign-in

Level 2 · Prerequisite — Accounts, addresses, processes and times.

Windows event channels play the role of separate application log streams. Filter by provider and event number together.

### Authentication and permission

Authentication checks who is signing in. Authorisation decides what they may do. An administrator has broad powers. A standard user has fewer.

A guest can enter the hostel and still be refused the office key. A valid sign-in and an allowed action are separate records.

### Event Viewer

Windows stores records in channels. Event Viewer displays them. A provider assigns event numbers to particular kinds of records.

Under Windows Security, 4624 indicates successful logon and 4625 failure. Type 2 is interactive, 3 network and 10 remote interactive. A service can produce events without a human.

### Account changes

Security 4720 records account creation, 4728 addition to a security-enabled global group and 4732 addition to a security-enabled local group.

The person making the change and the account receiving access may differ. Check actor, target, group and approval before deciding.

### Registry

The Windows registry stores settings as named values inside keys. A change may affect a user or the whole machine.

An approved update can change a setting. Compare old value, new value, writer and change record. Do not edit the registry to learn this.

### Audit coverage and Sysmon

Auditing records selected activity. Security 4688 can show a new process. Sysmon is an optional monitoring tool. Its own channel uses 1 for process creation, 3 for network connection and 13 for a registry value set.

Two gate books can use different numbers for the same guest. Network logging may be disabled. Check the provider and collection settings before interpreting an empty search.

### PowerShell

PowerShell is a command environment for working with objects. A pipe sends one command’s result to the next.

Get-Process lists active programs. Select-Object chooses fields. A filtered view is a copy of information, not a change to the program.

### Guided practice

1. Press Win+R, enter eventvwr.msc and open Windows Logs → Security. Choose Filter Current Log and enter 4624,4625 in the ID box. If access is denied, use the Day 5 fixture. Do not change permissions.
2. Open a record and read time, target user, logon type and workstation. In PowerShell run Get-Process | Select-Object -First 5 Name,Id. Then try Get-WinEvent -FilterHashtable @{LogName='Security';Id=4624} -MaxEvents 3 if authorised.
3. Compare the target machine with the source. A support note says a replacement laptop was issued. Write what would confirm that note. Repeat assuming the user rejects the login.

<details><summary>Check after practice</summary>

List only the fields you saw. A process list is a current snapshot. A historical sign-in requires an event at that time. Missing permissions or auditing are data gaps.

</details>

## Day 6 · Linux, directories and identity

Level 2 · Prerequisite — Logon, process ID, network and permission.

An AWS role, a Kubernetes service account and a Windows service identity all need an owner and a limited purpose.

### Linux basics

Linux is an operating system family. A shell reads commands. A path tells you where a file is. The slash starts an absolute Linux path.

The path /var/log is like the cabinet for registers. A file inside may hold one service’s records. Some systems use a journal instead.

### Read permissions

An owner, a group and other users can have different rights to read, write and execute. Root is a powerful administrator.

If you cannot read a register, ask the custodian for an approved extract. Do not change its permissions to finish a lab.

### Local versus directory

A workgroup relies mainly on separate local accounts. Active Directory, or AD, centrally stores users, computers and groups for a domain. A domain controller provides directory and authentication services.

Five hostel buildings can use a central resident register. A local account with the same spelling can still be a different identity. Directory records live in a database.

### Kerberos

Kerberos uses time-limited tickets issued by a trusted service. One ticket lets a client request tickets for individual services.

Reception checks you once and gives a stay pass. The gym checks a gym pass. Security 4768 can show a request for an initial ticket and 4769 a service ticket. Routine requests are common.

### NTLM and service identities

NTLM is an older Windows challenge and response method. A service identity runs background tasks. Both may appear in authentication investigations.

A backup service using an older method can produce normal overnight activity. Compare the expected host, time, service owner and authentication package. Event 4776 can help with credential validation.

### Entra ID and MFA

Microsoft Entra ID manages cloud identities. Multiple-factor authentication asks for different kinds of proof. A session is a period of access associated with a sign-in.

A staff pass plus confirmation on a registered device gives more evidence. Even a successful challenge needs context. Look for a session reference before joining two records.

### Guided practice

1. On your own Linux computer open a terminal. Run pwd, whoami, ls -l and ps -eo pid,comm | head. They show folder, user, permissions and processes. On Windows use Get-Location, whoami, Get-ChildItem and Get-Process instead.
2. On a Linux system with a readable journal run journalctl --since today -n 10 --no-pager. If unavailable, use the local sample in Tools. In a folder containing events.csv try grep -i 'mia' events.csv or Select-String -Path events.csv -Pattern mia in PowerShell.
3. Draw local machine, domain controller and cloud directory. Place a service ticket, a local logon and a cloud sign-in beside the correct source. Ask which identifiers are shared.

<details><summary>Check after practice</summary>

A matching name across systems is a lead. Compare directory ID, machine, session and timestamps. Do not join users solely by display name.

</details>

## Day 7 · What are we protecting?

Level 3 · Prerequisite — Accounts, devices and events.

A production outage is an availability incident. A secret in a build log threatens confidentiality.

### CIA triad

Confidentiality limits who can read. Integrity protects against improper changes. Availability means people can use a service when needed.

A leaked hostel register, an edited rent amount and a locked booking desk are three different harms. Name the harm before choosing a fix.

### Threat and weakness

A threat is a potential cause of harm. A vulnerability is a weakness. An exploit uses that weakness. A payload is the action or content delivered.

A missing gate latch is a weakness. An intruder is a possible threat. What could happen and how likely it is together describe risk.

### CVSS and priority

The Common Vulnerability Scoring System expresses technical severity on a scale up to 10. A CVE identifier names a publicly recorded vulnerability.

A score of 9 on an unused lab component may be less urgent than active harm on a public payment service. Add exposure, evidence of abuse and business impact.

### Team responsibilities

Blue teams defend. Red teams simulate threats under explicit scope. Purple work brings both together to check detection. Permission separates authorised testing from unauthorised activity.

A hired auditor follows written rules. A malicious actor aims to misuse access. A curious person without permission can still cause harm. Analysts verify scope rather than guessing motive.

### Cloud responsibility

Infrastructure as a service supplies building blocks. Platform as a service manages a runtime. Software as a service supplies an application. Public, private and hybrid describe where systems operate.

Rent a room, a serviced apartment or a full hotel stay. The operator covers different work in each. In IaaS, PaaS and SaaS, check who manages accounts, settings and records.

### Attack frameworks

A kill chain describes broad stages from preparation to objectives. MITRE ATT&CK is a catalogue of observed behaviours. A tactic describes the goal and a technique the method.

A valid account used improperly may fit T1078. A normal sign-in does not establish that technique. An incident response team prepares, detects, contains, removes causes, recovers and learns.

### Guided practice

1. Classify these incidents by harm. A guest list was emailed outside, the rent column changed without approval and booking stopped for everyone. Write a plain-English owner and first question for each.
2. Compare a CVSS 9.1 library on a disconnected training machine with a 7.4 flaw on the busy booking service showing impact. Write which you investigate first and why.
3. Record what would change your decision. Sketch one preventive control, one monitoring check and one recovery action per incident.

<details><summary>Check after practice</summary>

Contact the payments or booking owner first for active service impact while assigning the other investigation. Verify exposure and patch availability. Never infer the cause of an outage from a score.

</details>

## Day 8 · Fingerprint, lock and signature

Level 3 · Prerequisite — Files, trusted identities and risk.

A container digest is a fingerprint. A signed build adds evidence about who approved that fingerprint.

### Hash

A hash turns bytes into a fixed-size digest. A tiny file change normally gives a very different digest. SHA-256 is one common choice.

Two copies with the same SHA-256 are strong evidence of matching content. A copied malicious file still matches. A digest cannot tell you whether the file is safe.

### Symmetric encryption

A shared secret key protects and unlocks content. Encryption protects secrecy. Authenticated encryption also checks for unwanted changes.

Two wardens share a key for a locker. Losing control of that key affects both people. Store keys separately from the data.

### Public and private keys

An asymmetric key pair has a public half and a protected private half. A digital signature made with the private key can be checked with the public key.

A trusted seal on a receipt provides evidence about origin and changes. Knowing the seal design alone is different from controlling the signing key.

### PKI and TLS

A certificate links a name with a public key. Public key infrastructure organises trust. Transport Layer Security protects a connection and can verify the named server.

The browser checks the name, dates and trust chain. A secure tunnel to the wrong shop is still the wrong shop. HTTPS alone cannot vouch for honesty.

### Privacy and observation

Tor relays traffic to reduce direct linkage. A VPN shifts trust to a tunnel endpoint. Packet capture records traffic visible at an observation point.

A shared exit address can represent many users. Ask which approved service or proxy was involved before attributing activity. Inspect only supplied recordings.

### Guided practice

1. Save receipt.txt with the word paid. In its folder run Get-FileHash .\\receipt.txt -Algorithm SHA256 in PowerShell or sha256sum receipt.txt on Linux. Record the result. Make a copy and compare.
2. Add one letter to the copy and run the same calculation on it. If you have no laptop use the hash bench in Tools. Keep line endings identical for a fair comparison.
3. Write a three-line evidence note with file name, time, collection method and hash. Explain why a colleague should compare to a trusted reference.

<details><summary>Check after practice</summary>

The unchanged bytes should match. A final newline can also change the result. Preserve originals and work on copies.

</details>

## Day 9 · Spot suspicious behaviour

Level 3 · Prerequisite — Authentication, logs and evidence.

An alert firing is a measurement. The investigation determines whether the measured event is harmful.

### Baseline

A baseline describes usual activity over a defined period. Compare like with like, including shift and business calendar.

A hundred bookings on festival day may be normal. Compare to other festivals before declaring the number unusual.

### Authentication patterns

Brute force can produce many failures for one identity. Password spraying can produce a small number for many identities. Both are clues, not proof of access.

Separate failed attempts, a later success and what the successful session did. Check shared network exits, device management and user confirmation.

### Social engineering

Deception can persuade someone to trust a request. Phishing uses a deceptive message. Phone and mobile variants use calls or texts.

A caller claims to be the owner and urgently wants rent records. Verify through a number already held by the business, never the number supplied by the caller.

### Malware families

Malware is harmful software. A virus attaches to other content. A worm can spread independently. A Trojan disguises its purpose. Spyware collects data. Ransomware disrupts access for extortion.

A burst of file changes can also be a migration. Check process, affected files, host protection and business symptoms. Use recorded evidence only.

### Credential misuse

A stolen authentication value, abnormal service-ticket activity and a relayed authentication exchange leave different evidence. Review the identity cards below.

A successful door entry is a fact. Who carried the key remains a question. Compare machine, time, account history and the next action before naming a technique.

### Guided practice

1. Open the defence library. Select identity. Compare the examples for password spray, Kerberoasting and NTLM relay. For each write the source you need, normal explanation and containment approver.
2. In the query desk inspect cases 1 and 2. Use the local query first and compare distinct accounts with total records. Now replace the source with an approved shared office gateway in your explanation.
3. Write a 70-word response to someone claiming every failure means compromise. Include one question that can change your assessment.

<details><summary>Check after practice</summary>

A failure measures an unsuccessful attempt. A separate disputed session and sensitive change justify escalation. A count alone cannot prove who signed in.

</details>

## Day 10 · Web, DNS and service availability

Level 3 · Prerequisite — Web requests, network paths, baseline and risk.

An application error graph can show impact. Compare it with gateway, deployment and database records before naming a cause.

### Resource exhaustion

Denial of service, or DoS, makes a service unavailable. Distributed DoS involves many sources. Look at successful requests as well as load.

A busy booking window can resemble a flood. Compare expected demand, response time, errors and service health before requesting traffic controls.

### DNS anomalies

Incorrect answers, unexpected query patterns and very large replies can signal different problems. Resolver records are a starting point.

A wrong hostel directory entry sends guests elsewhere. Compare with a trusted directory and change history. Long names may also belong to legitimate software.

### Web application boundary

A web application firewall, or WAF, evaluates web messages. The application must still check identity, permissions and data.

If a guard allows an envelope, the office still checks who may read the letter. One layer cannot stand in for the other.

### OWASP and unusual server activity

OWASP groups common application risks. A web shell is an unauthorised server-side interface. Defenders look for unexpected file changes alongside abnormal web process activity.

A release can change many files. Compare file hashes and child processes with an approved release manifest before assigning cause.

### Supply chain and unknown flaws

Suppliers, libraries and build systems form a software supply chain. A zero-day can be abused before an effective fix is available or defenders know about it.

A trusted package name can hide an unexpected version. Identify affected installations, verify origin, use approved temporary controls and retest after a fix.

### Guided practice

1. Read the network and application cards. For each of the ten OWASP groups, give one observable symptom and one action for the application owner. Use only the fictional examples.
2. Compare two service windows. A has 3000 requests, 2950 successes, planned promotion. B has 3000 requests, 300 successes and high queue time. Calculate success percentages.
3. Write an incident note about B without assuming an attack. Ask for capacity, deployment changes and traffic distribution. Explain how you would validate recovery.

<details><summary>Check after practice</summary>

A is about 98.3 percent successful. B is 10 percent. B needs urgent service review even if its cause turns out to be configuration.

</details>

## Day 11 · Work the night desk

Level 4 · Prerequisite — Events, harm and baselines.

A monitoring alert goes to an on-call person. A security alert also needs an evidence trail and a clear decision.

### SOC models

A security operations centre monitors and responds. An internal team serves one business. A managed provider serves multiple clients. A hybrid splits duties. A travelling shift across regions is called follow-the-sun.

A warden may serve one hostel or several properties. Always confirm the right customer and time zone before writing or sharing a record.

### L1, L2 and L3

Level 1 validates and sorts alerts. Level 2 owns deeper investigations and tunes noisy rules. Level 3 tackles complex incidents and engineering. Authority varies by employer.

An L2 can independently connect three logs and recommend isolation. Turning off a customer’s server still requires the right authority.

### Ticket life cycle

A ticket records a task. Open, acknowledge, investigate, assign, contain, verify and close are common states. Keep a timestamp for each change.

A plumber has been called is a pending action. A dry floor after repair is a separate observation. Never record a request as a completed fix.

### Four outcomes

A true positive is verified harmful activity here. A benign true positive is real but approved. A false positive means the condition itself was wrong. Need more data means the evidence cannot decide.

A real authorised test differs from a parser counting one record twice. A missing camera recording cannot confirm either explanation.

### Priority and SLA

A service level agreement sets response targets. Practice P1 means critical impact or active restricted loss. P2 is credible serious risk. P3 needs routine investigation. P4 is verified low risk.

For this course update P1 immediately and within 15 minutes, P2 within 30, P3 within 240, P4 by shift end. Use the earliest unmet deadline when impact is similar.

### Guided practice

1. Read Shift policy. At 09:05 UTC take a verified training alert, a customer-wide payment outage and a disputed administrator login. Put them in order. Calculate deadlines from receipt.
2. Write an escalation to the incident lead with impact, evidence, unknown cause and next update. Then write a separate request to the identity owner. Use no customer information.
3. Compare the disputed login to a user-approved device replacement. Change only the disposition supported by the new information.

<details><summary>Check after practice</summary>

Payments P1 by 09:20 with immediate notification. Disputed admin P2 by 09:35. Verified training P4 by handover. Document who acknowledged each case.

</details>

## Day 12 · Runbooks and measurable handovers

Level 4 · Prerequisite — Decisions, priority and time targets.

A Jira or ServiceNow incident has ownership and an audit trail. A good handover lets another engineer continue immediately.

### Escalation matrix

A matrix tells you who owns an issue, whom to contact next and when to do it. Include a backup contact.

For a payroll leak, call the incident lead and data owner. If the lead does not acknowledge in five minutes, contact the duty manager under the exercise policy.

### SOP and playbook

A standard operating procedure documents a repeatable task. A playbook connects decisions across tasks and teams.

A register check explains how to read a gate entry. A missing guest playbook explains whom to call under different conditions. Include a failure path.

### Handover

A shift transfer states what changed, remaining risk, open actions, the accepting owner and the next deadline.

At 16:50 the block is pending. The night warden accepts ownership and will verify at 17:00. Record acceptance rather than assuming someone saw the message.

### Detection and recovery clocks

Mean time to detect is the average delay from event to detection. Here MTTR means mean time to recover from detection. Track acknowledgement separately.

An event at minute 0, alert at 3, acknowledgement at 4 and recovery at 11 gives detection 3, acknowledgement 1 and recovery 8. Label each clock explicitly.

### Quality measures

False alerts divided by reviewed alerts is the false-alert share. The statistical false-positive rate uses false positives divided by all actually negative cases, including true negatives.

Two false alerts among ten reviews give a 20 percent share. With 98 true negatives, the false-positive rate is 2 percent. The denominators answer different questions.

### Guided practice

1. Build a sheet with event, alert, acknowledgement and recovery minutes. Enter A 0,3,4,11 and B 5,7,11,19. In E2 enter =B2-A2 and in F2 enter =D2-B2. Copy down. Use AVERAGE for both columns.
2. Write a daily queue report, weekly missed-deadline review, monthly metric summary and quarterly retest plan. Add one gap and one owner to each.
3. Practice a spoken handover using two actual queue records. File the SOP, matrix and KPI definitions under exam item 12.

<details><summary>Check after practice</summary>

Mean detection is 2.5 minutes. Mean recovery after detection is 10. Two records are insufficient for a trend. Exclude unresolved items from closed-case averages and report them separately.

</details>

## Day 13 · Build the Splunk data path

Level 5 · Prerequisite — Logs, tickets and measures.

A forwarder is like a log shipper. An indexer is the searchable storage layer. A search head is where an analyst asks questions.

### SIEM architecture

Security information and event management brings records together. A single installation can collect, store and search. A distributed design separates roles for load or resilience.

Draw three buildings sending registers to a records office. The enquiry desk uses those stored records. A broken delivery van and a closed enquiry desk produce different symptoms.

### Forwarders and inputs

A universal forwarder is a lightweight collector. A heavy forwarder can parse, filter and route. A monitored file is read locally. An API input can pull data. A sender may push events to a listener.

Windows events, Linux system messages called syslog and firewall records need different inputs. Keep the original message alongside parsed time, host and source type. A wrong clock can hide good records.

### Deployment and ports

A deployment server distributes managed configurations to clients. An indexer accepts forwarded data on a configured receiver, often TCP 9997. Splunk Web commonly uses 8000 and management uses 8089.

In a diagram label data, management and search separately. Verify approved configuration from both ends. A healthy web page says little about the data receiver.

### Indexes and buckets

An index groups searchable records. Hot buckets accept writes, warm and cold are searchable, frozen data leaves the searchable index and may be deleted unless archived. Thawed data is restored from archive.

Think current ledger, shelf, warehouse, retirement and authorised restoration. Time and size policies can retire old buckets. Confirm archives and test restoration before trusting a retention promise.

### Clusters and managers

An indexer cluster manager coordinates peer copies. Replication factor concerns copies. Search factor concerns searchable copies. In a search head cluster a captain coordinates scheduled work and a deployer distributes apps.

A licence manager monitors entitlement. A deployment server manages clients. A deployer manages search head cluster content. Do not swap these jobs because the names sound alike.

### Sizing and licensing

Plan daily input, peaks, CPU, memory, disk speed, concurrent searches, retention and recovery time. An ingest licence measures indexed volume under its terms. Storage is a separate calculation.

At 350 MB plus 100 MB each day, a 500 MB allowance leaves 50 MB. At 30 days that is 13.5 GB raw in decimal units. Two raw copies suggest 27 GB before compression, indexes and overhead.

### Guided practice

1. Open the Splunk workshop under Tools. Draw one standalone and one distributed design. Label the three different management roles and the source-to-search route. Choose one firewall, one Windows and one Linux input.
2. Make a source register with owner, expected interval, time zone, parser, destination index and last record. Compare FW2 last event 09:01, queue growing at 09:03 and current time 09:09 with a two-minute expectation.
3. Write exam item 5. Add a peak day with 80 MB extra. Describe what you would verify after the backlog drains. Use the workshop to load the practice CSV if compatible.

<details><summary>Check after practice</summary>

530 MB exceeds the example allowance by 30 MB. Check source generation, collector state, approved receiver settings, internal errors, time range and permissions. Recover missing intervals and compare unique counts.

</details>

## Day 14 · Search, correlate and tune in SPL

Level 5 · Prerequisite — Splunk architecture and fields.

A PromQL alert has labels and a time range. An SPL search also needs grouping, a window and a reason to alert.

### SPL pipeline

Search Processing Language starts with events. A pipe passes results to the next command. A field is one named piece of a record.

Start with index=training. Add result=fail. Append a pipe and stats count by asset. You moved from all records to failed ones to one total per identity.

### Source quality

Parsing splits raw text into fields. Normalisation gives different sources consistent names. An add-on can supply inputs and field knowledge. An app can package dashboards and searches.

Keep user_name and account as original fields while mapping both to actor. Compare three raw records with their parsed versions before trusting an aggregate.

### Time and correlation

A correlation search connects relevant records across a defined interval. A scheduled search repeats at intervals. A real-time search watches as data arrives and can consume more resources.

Count failed logins per user in five minutes. A rule every five minutes with ten minutes of history needs duplicate handling. Events near a fixed boundary may split into two groups.

### Reports and alerts

A report is a saved search result. A dashboard combines panels. An alert adds a condition and an action. Splunk Enterprise Security adds security-specific workflows.

Save a bar chart of failures by account. Review counts weekly. In a licensed lab preview alert conditions using synthetic data. Keep outbound mail disabled and draft an email locally.

### Troubleshooting

Compare the latest event time with the arrival time. Check the source, queue, parser, index, role and time picker in sequence. The internal index records platform activity.

If a new source is visible to an administrator but not an analyst, check role access before rebuilding the forwarder. If input stopped everywhere, investigate shared infrastructure.

### Guided practice

1. In Tools download events.csv and lab.py. Follow the local instructions. At SQL> enter SELECT asset,count(*) FROM events WHERE day=5 AND result='fail' GROUP BY asset. In Splunk use the matching search in the workshop.
2. Open Query desk. Attempt the first five SPL prompts. Then open Rule bench. Predict the results for a threshold of two and three, including duplicate IDs and an approved test. Record a negative test.
3. In your report save the base search, trigger, dashboard layout, schedule, false alert and rollback. Keep the search in exam item 6 and your independent attempts in item 4.

<details><summary>Check after practice</summary>

The original CSV gives ana 3 and ben 2. Three reduces noise here. It could also miss a slower pattern. State the trade-off instead of calling the higher threshold universally better.

</details>

## Day 15 · Microsoft Sentinel in Defender

Level 5 · Prerequisite — SIEM, source register and grouping.

A data connector resembles a log integration. An analytics rule resembles an alert definition. Different tenants need separate boundaries.

### Workspace and connector

A Log Analytics workspace stores records. Sentinel adds security analysis. A connector brings supported data into tables. Check region, permissions, retention and cost before enabling one.

Make separate rows for Windows Security, Linux Syslog, firewall CEF, Microsoft 365, Azure Activity, Entra sign-ins and Defender alerts. Record expected table and last arrival. CEF is a common event format.

### Kusto Query Language

KQL starts with a table. where filters rows, project selects columns, extend calculates a column and summarize groups results.

For a lab table called Training, Training | where result == "fail" | summarize count() by asset asks who failed and how often. String case matters with ==.

### Analytics rules

Scheduled rules inspect history periodically. Near-real-time rules check supported data more frequently. Entity mapping labels the account, host or address. Grouping can combine related alerts into an incident.

A shared source address can join unrelated people. Map account and device too. Record the rule frequency, lookback, threshold, grouping and severity before activation.

### Watchlists and UEBA

A watchlist adds approved context such as critical devices. User and entity behaviour analytics compares activity with past or peer patterns.

The night warden normally signs in after midnight. The accountant may not. Unusual time should start a review. It cannot establish guilt.

### Defender integration

A device must be onboarded and healthy to send relevant endpoint records. A workbook visualises data. An incident groups alerts and related entities for investigation.

A blank workbook can mean a connector gap. Compare a known device event, source timestamp, connector health and table freshness before claiming a quiet shift.

### Guided practice

1. Stay on the free route unless you already have authorised access. In Tools open the Defender workshop. Draw one workspace, two sources, a sign-in table and an incident. Assign an owner and expected interval to each.
2. Use the inline KQL table or its local SQL equivalent. In Query desk write KQL 1–5. Make a paper rule linking failures to a later success by account and device. Check order, not just totals.
3. In Rule bench test the Sentinel version. Save the logic, entity mapping, exception expiry and negative result in exam item 6. Record which environment you used.

<details><summary>Check after practice</summary>

A new-device success followed by an unapproved role grant warrants a review. The matching name alone cannot prove both events belong to the same session.

</details>

## Day 16 · Connect platforms and find missing data

Level 5 · Prerequisite — Fields, tables, rules and time windows.

Compare Prometheus scrape freshness, log shipping delays and workload costs separately.

### Join and aggregate

A join combines tables on a common key. An inner join keeps matches. A left anti join keeps left rows with no match. An aggregate turns a set into a measure.

Compare an expected-device list against recent heartbeats. A left anti join finds expected devices absent from the recent list. A table containing only active devices cannot tell you who never reported.

### Parsing and performance

Extract fields from structured data, set a time range early and keep only needed columns. A time bin collects nearby timestamps into a fixed interval.

Summarising by hour is cheap to read but can hide event order. Keep the original times alongside the hourly view. Compare row counts before and after any join to catch multiplication.

### Falcon Next-Gen SIEM

A modern SIEM combines endpoint telemetry with other sources. In Falcon, plan native sensor data and external connectors separately. Validate normalised host, user, outcome and source time.

Compare a Windows event, a Linux record and a FortiGate line. Check for duplicate paths through another collector. Map account, device and time before grouping related alerts.

### Licence monitoring

Measure volume per source, daily allowance, retention tier and current agreement. Alert the owner before projected usage exceeds the budget. Pricing differs by contract.

Three feeds at 4, 3 and 2 GB total 9 GB. Against a fictional 10 GB agreement that is 90 percent. Investigate duplicate routes before proposing filtering. Preserve required audit data.

### Alternative platforms

Wazuh offers agents, server, indexer and dashboard. Elastic uses searchable indexed data. QRadar groups related evidence into offences. Google SecOps uses a unified data model.

Draw the same identity check in all four. Specify required fields instead of pasting a Splunk expression into the wrong language. Validate actual schemas before claiming portability.

### Guided practice

1. Use Tools → Local lab. Compare the expected devices A, B and C with observed heartbeats A, C and C. Count distinct devices and list missing devices. Repeat after a duplicate source is removed.
2. Create a report with hourly arrival count, latest time, missing devices, raw GB and projected daily use. Write a Falcon rule design for a disputed role grant and a Wazuh equivalent with the same negative test.
3. Complete query pairs 6–10. Check that joins use identity plus time where needed. Document where you used a local equivalent. Schedule the remaining attempts on Days 21–27.

<details><summary>Check after practice</summary>

Only B is missing. Log volume can increase while coverage falls. A healthy dashboard needs both unique source counts and volume.

</details>

## Day 17 · Read an endpoint process tree

Level 6 · Prerequisite — Processes, hashes, incident priority and source health.

A process parent resembles the job that launched a build. Trace the ancestor before interpreting one command.

### AV, EDR and XDR

Antivirus protects against malicious files and software. Endpoint detection and response observes device behaviour and supports actions. Extended detection and response connects devices with other evidence.

A guard checks one bag. CCTV records movement. A warden combines video with the gate register and key history. Different views answer different questions.

### Process tree

A tree links a running program to its parent and descendants. Use host, start time and a stable process identifier because numbers can repeat.

On PC7 a mail reader starts a viewer and the viewer starts an unexpected child. On PC8 the file is blocked before launch. Separate file presence from execution.

### Defender for Endpoint

Review alert story, device timeline, initiating process, file fingerprint, signer and network activity. Confirm the device was reporting during the interval.

An unsigned file alone is a weak clue. A disputed launch, correlated connection and unexpected child need stronger investigation. Ask for the matching process identifier.

### CrowdStrike Falcon

Falcon detections can link related processes. Real Time Response is a privileged responder capability. Device containment, process termination and deletion can change evidence and business availability.

Write an approval request instead of running remote commands. Include the device, impact, evidence to preserve, who can act, expiry and how to reconnect. Verify the resulting status.

### Indicator blocking

An indicator of compromise, or IOC, is a clue like a file digest or domain. A block should be limited, reviewed and reversible.

Check prevalence, signer and shared business use before recommending a block. A requested isolation is pending until the device and console confirm it.

### Guided practice

1. Open the linked case file. Draw parent P10 and child P11. Mark the host where a launch exists and the one where it was stopped. In PowerShell try Get-Process | Select-Object -First 5 Name,Id on your own machine.
2. In an authorised Defender training console start from Incidents, choose an endpoint alert and inspect the device timeline. In Falcon compare the detection tree, host and containment status. Otherwise use the supplied event fields.
3. Draft an isolation request for exam item 7. Add a service owner, expected impact, preservation step, evidence of completion and recovery test. Do not perform any remote actions.

<details><summary>Check after practice</summary>

The device showing execution needs priority. An observed hash alone cannot establish execution. Verify any response separately.

</details>

## Day 18 · Follow one suspicious email

Level 6 · Prerequisite — Domains, identity, attachments and approval.

An email message ID is like a trace ID. Find delivery, click and later identity events separately.

### Envelope and header

The visible From field is the displayed sender. Reply-To directs replies. The envelope sender is used during transport. A Message-ID helps link copies. A Received line records a mail hop.

A parcel label and return address can differ. Trust headers inserted by your own mail infrastructure first. Lower untrusted lines can be forged.

### SPF, DKIM and DMARC

SPF checks whether the sender infrastructure is authorised for its envelope identity. DKIM checks a signature from a signing domain. DMARC requires a passing, aligned mechanism relative to the visible From domain.

A valid signature for vendor.test may not align with payroll.test. Even a full pass cannot prove the actual message is honest.

### Protection policies

Defender for Office 365 offers anti-phishing, anti-spam and anti-malware controls. Safe Links evaluates links and Safe Attachments analyses files. Mimecast is another email security platform.

Compare intended policy recipient, actual action and later delivery location. A forwarded message can change some authentication results. Review exceptions carefully.

### Campaign scope

In an authorised Explorer view, filter the message ID and time. Compare recipients, original and latest delivery locations, click records and attachment evidence.

Delivery is different from a click. A click is different from credential disclosure. Link subsequent sign-ins by identity and time, and state when the link is uncertain.

### Mailbox recovery

Business email compromise means misuse of email for fraud or harmful requests. Check forwarding rules, delegates, unusual sends and account activity.

Request verified removal through the mail owner, review related sessions with identity staff and independently verify payment changes. Confirm cleanup before closure.

### Guided practice

1. Use the case file and header packet. Mark the trusted authentication result, unmatched domains, recipients and click. Review the attached simulated URL and file behaviour report. Never open suspicious links or upload documents.
2. Build a timeline across mail, click, sign-in, Windows and mailbox events. Separate evidence of a delivery from inferred account misuse. Ask the user about actions without asking for secrets.
3. Complete exam items 2 and 3. Include scope search, clean-up approval, limited blocking recommendation, rollback, verification and a user update.

<details><summary>Check after practice</summary>

One delivery and click warrant review. The later denied session and new forwarding action strengthen suspicion. Timing alone cannot establish how access was obtained.

</details>

## Day 19 · Protect cloud identities and files

Level 6 · Prerequisite — Sign-ins, sessions, groups and messages.

A label resembles a resource tag. A policy makes a decision based on that label and the action.

### Conditional Access

Entra can evaluate the user, application, device and risk before granting access. Inspect the actual policy result and authentication details.

A blocked attempt on a personal device followed by success on a managed laptop may be ordinary. Compare session and device IDs. Check the policy that applied.

### Cloud app visibility

Defender for Cloud Apps helps examine cloud app use, risky sessions and software permissions. Defender for Identity adds signals about on-premises identity activity.

A new application grant may allow reading messages. Verify the app identity, publisher, exact permission, approval and subsequent access before escalating.

### Purview and DLP

Data loss prevention evaluates sensitive content and handling. A sensitivity label classifies data. A policy chooses scope, condition, exception and action.

A restricted salary file may be permitted inside HR but blocked on a personal drive. A warning or audit-only event is different from prevention.

### Endpoint channels

Endpoint controls can cover actions such as removable storage, printing or browser upload. Mail and file-sharing records cover separate routes.

A blocked USB write does not resolve an audited web upload. Verify destination receipt, quantity and label without repeating personal content.

### Testing and exceptions

Start with fictional documents and simulation. Compare expected and observed outcomes for approved and forbidden routes. A temporary exception requires an owner and end date.

A policy that stops every salary run breaks the business. Test an approved internal transfer alongside a denied external one, then recheck after expiry.

### Guided practice

1. Write a policy matrix for public, internal and restricted files across mail, web and removable storage. Mark restricted as HR-internal only. Invent no policy for unspecified labels.
2. Review the linked case. Separate the known blocks, the approved share and the unknown transfer. Compare with a mock Conditional Access denial on an unrelated session.
3. Write a privacy-safe handover using only item IDs. Ask for an owner, expiry and destination evidence. Revisit query prompts 6 and 7 with the cloud fields in mind.

<details><summary>Check after practice</summary>

The audited external upload needs evidence of completion. Escalate credible exposure, and ask the privacy lead to determine obligations.

</details>

## Day 20 · Review a FortiGate change

Level 7 · Prerequisite — Ports, address translation, risk and rules.

A firewall change resembles Terraform drift. Compare desired state, actual state and observed traffic.

### Firewall types

A packet filter checks fields. A stateful firewall also tracks connection state. An application-aware firewall uses higher-level context. A host firewall acts on one machine.

An existing conversation can be treated differently from a new inbound request. Check direction, zones and the actual session before assuming a permit rule.

### Zones and translation

A DMZ is a separated area for public-facing services. Source NAT changes sender details. Destination NAT changes where traffic is sent. Port translation lets connections share an address.

A guest should reach the public booking front end but not the records database. Compare original and translated addresses and proxy logs across boundaries.

### Rule ordering

A FortiGate policy compares incoming and outgoing interfaces, addresses, service, schedule and other conditions in order. Without a matching permit, ordinary forwarded traffic reaches implicit denial.

An explicit deny can log a particular unwanted path. A broad early permit can hide a later restriction. Review enabled status and order along with rule ID.

### IDS and IPS

An intrusion detection system reports matching traffic. An intrusion prevention system can also intervene inline. Suricata can examine saved packets offline.

An IDS alert alone does not say a packet was stopped. Compare the enforcement action and destination logs. A web application firewall focuses on web requests.

### Changes and blocks

A configuration audit records an administrative change. Compare actor, approval, time, changed fields and traffic after the change. Before blocking an indicator, verify that it is current and specific.

A shared service address may host unrelated customers. Prefer the narrowest authorised control, time limit and a reversal plan. Confirm legitimate staff access still works.

### Guided practice

1. Write three paper policies in order. Guest to DB deny and log. Staff to portal HTTPS permit and log. Default deny. In the case file compare policy 8 with the approved change. Read srcip, dstip, dstport, policyid, action and time.
2. Run the offline Suricata workshop if installed. Otherwise compare its supplied example to the Wireshark filter. Record whether you have detection or evidence of prevention.
3. File item 13 with before and after policy, test matrix, approver and rollback. Include one allowed path and two expected denials. Complete query pair 11.

<details><summary>Check after practice</summary>

A guest permit violates the stated design even if the database rejected the login. Check all traffic since the change and confirm the approved staff path survives correction.

</details>

## Day 21 · Judge intelligence and sandbox reports

Level 8 · Prerequisite — Device records, domains and hashes.

A reputation feed is like a dependency advisory. Check freshness and applicability before changing production.

### Static and dynamic review

Static review reads properties such as size, signer and hash without running a file. Dynamic analysis describes behaviour seen during execution in a controlled environment.

A filename can lie. A recorded child process is stronger evidence about that one run. A quiet run does not guarantee safety.

### Sandbox boundaries

A sandbox is an isolated observation environment. ANY.RUN and Falcon Sandbox present behavioural evidence. Browserling provides a remote browser and is not a confidentiality guarantee.

Read the fictional report here. Do not visit suspect URLs or send samples to public services. An external system could retain the information or make a request on your behalf.

### IOC and IOA

An indicator of compromise is a clue such as a hash. An indicator of attack is a behaviour or sequence that deserves attention.

An address changes easily. A document reader followed by an unusual child and an unexpected connection may remain useful even after the address changes.

### Intelligence cycle

Ask a specific question. Collect, validate and analyse sources. Share a limited conclusion and request feedback. Strategic intelligence informs leaders, operational covers campaigns, tactical covers behaviour and technical covers artefacts.

A board wants expected business impact. A responder wants the affected host, confidence, time window and action. Tailor each report to the decision.

### OSINT and sharing

Open-source intelligence uses public information. MISP manages shared intelligence. STIX structures it and TAXII transports it. Commercial platforms may add enrichment and licensing restrictions.

Two websites repeating the same original report are one source chain. Keep provenance, permitted use, first seen, last seen, expiry and a validation owner.

### Guided practice

1. Compare report H77 with the endpoint packet. Make one column for each static observation, dynamic behaviour, missing control and conflicting endpoint result.
2. Create an intelligence record for sync.test with low confidence and expired validity. Compare historical lookups with current transfer evidence. Keep these fictional indicators away from public reporting systems.
3. Prepare one technical and one executive summary. Include a review date, one reason to reject broad blocking and the evidence required to change your mind. Attempt query pair 12.

<details><summary>Check after practice</summary>

Expired evidence can justify a retrospective search. It does not automatically justify a live block. Separate who observed the behaviour from who repeated the report.

</details>

## Day 22 · Run a hypothesis-led hunt

Level 8 · Prerequisite — Evidence coverage, queries and intelligence.

An SRE asks whether errors increased after a deployment. A hunter asks a falsifiable question about a behaviour and its expected records.

### Hunting approaches

Structured hunts start with a specific hypothesis. Unstructured hunts explore unusual observations. Situational hunts focus on an exposed service, event or identity.

Start with a rare login, narrow to a behaviour and explain what would disprove the link. A hunt can finish with a useful coverage gap even without an incident.

### Scope and comparison

Choose a population, period, reference group, required logs and exclusions before interpreting the result.

Compare new-device activity for daytime staff against similar staff. Mixing night wardens with accountants may produce an artificial anomaly.

### ATT&CK Navigator

Navigator displays techniques in a matrix. A layer can show expected coverage, observed behaviour or testing status. Use a legend.

In an empty enterprise layer find Valid Accounts T1078. Record the data source and the unverified assumption. Colour means whatever your legend says, not proof of compromise.

### Investigative pivots

A pivot uses one observation to find related evidence. Move from message ID to recipient, session, host and time-bounded network activity.

One shared IP can include hundreds of users. A stable, validated session reference plus correct timestamps is a narrower link.

### Hunt reporting

A reproducible hunt records the question, time zone, sources, exact query, hits, exclusions, contradictions and recommendation.

If no matching transfers appear but one sensor is missing, write no observed transfers within available coverage. Avoid claiming that no transfer occurred.

### Guided practice

1. Test whether every host resolving sync.test transferred data. Use the linked fixture. Build a row for each device. Compare lookup, permit, byte evidence and sensor coverage.
2. Attempt query pair 13. Then hunt for a privilege change following a disputed sign-in in the identity packet. Describe the possible T1078 mapping and give a competing explanation.
3. Save item 8 with hypothesis, query, missing records, conclusion and one rule improvement. If using Navigator, add a comment and save only a synthetic layer.

<details><summary>Check after practice</summary>

PC1 has a blocked path, PC2 lacks byte evidence and PC3 lacks coverage. The universal transfer claim is unsupported. A useful next step is to measure missing proxy records.

</details>

## Day 23 · Design and test a detection

Level 9 · Prerequisite — Rule grouping, negative tests and hunting.

A detection belongs in version control like Terraform. A pull request should include the reason, a safe fixture, a reviewer and rollback.

### Rule specification

Describe the behaviour, log source, required fields, time window, grouping key, trigger and exclusions before writing syntax.

Five unique failures on the same account in five minutes is testable. Many strange logins is too vague for two engineers to implement consistently.

### Sigma

Sigma is a portable format for describing detections over log fields. A backend maps it to a target query language.

A condition matching an administrative-group change still needs the correct Windows channel, field mapping and environment tests. Conversion is a starting point.

### YARA

YARA rules match patterns in content. They answer a different question from event correlation. For practice use an invented marker in a harmless text file.

A match on a training string means that string was found. It does not classify a real file as malicious. Test an unrelated file too.

### Detection as code

Store the rule, positive and negative fixtures and expected results together. Review changes through Git. Test before rollout, monitor noise, tune narrowly and retire obsolete rules with an owner.

A new parser can break a working rule. A failed test should stop promotion. Keep the previous revision and document the rollback criterion.

### Controlled validation

Atomic Red Team is a framework for technique-level tests. Here use the expected defensive records in a replay, without executing attack procedures.

For T1078 write the record you expect to collect, then check the supplied identity events. Distinguish testing the query from proving that a live sensor can collect the event.

### Guided practice

1. Use Tools to create the harmless marker and rule samples. Save the test files in a new local folder. Run the provided Python check or the browser Rule bench. Compare the threshold at two and three.
2. Write SPL and KQL versions independently. Explain the matching key and time window. Test positive, negative, duplicate, noise and expiry examples. Store your results and rollback plan in a local Git commit.
3. Finish exam item 6. If a product console is unavailable label this a replay. Record actual outcomes rather than marking an unexecuted deployment successful.

<details><summary>Check after practice</summary>

A good rule catches the intended group, ignores duplicate IDs and does not give permanent immunity to a test account. Revisit missed events at time boundaries.

</details>

## Day 24 · Manage an incident from start to recovery

Level 9 · Prerequisite — Dispositions, approval and incident clocks.

Use the structure of an outage bridge, adding evidence custody, restricted communication and security owners.

### Evidence handling

Work on copies. Record who collected the original, when, how, from where, its digest, where it is protected and who received it.

A time-stamped copy plus a transfer record makes an evidence trail. A screenshot without time, scope or source is difficult to evaluate.

### Phishing and payment fraud

Trace message and recipients, preserve originals, request scoped cleanup and check access. For business email compromise independently verify payment changes with finance.

An urgent bank change email does not prove funds moved. Contact finance through a known channel. Ask them to verify transaction status and follow their response process.

### Compromised account

Confirm the session and activity. Request approved containment, credential recovery, session revocation and review of added permissions, forwarding and delegates.

A changed password alone cannot demonstrate that all prior access has ended. Verify session status and confirm expected access with the user.

### Ransomware response

Treat confirmed widespread file disruption as urgent. Notify incident command, protect evidence and backups, request authorised separation and scope other devices.

Do not assume a healthy login means restored files. Test a known clean restoration and business functions under owner supervision before announcing recovery.

### Data loss response

Separate attempted, permitted and completed transfers. Verify classification and destination. Involve the data owner and privacy lead promptly and limit distribution.

A blocked second file cannot undo an earlier completed transfer. State the number confirmed and how many remain unknown.

### Guided practice

1. Read the P1 packet in order, stopping at the first impact confirmation. Write an opening bridge script naming coordinator, operations lead and note taker. Set the next update time.
2. Reveal the remaining events. Draft two updates and an executive note. Separate requested actions from verified results. Assign clean recovery and independent validation to different roles.
3. Record exam item 9. Write a post-incident review with impact, root cause status, contributing factors, evidence gaps, corrective owners, due dates and a retest.

<details><summary>Check after practice</summary>

The first transfer completed. The later block and a healthy checkout do not prove all exposure ended. Keep the incident open pending proof and data-owner review.

</details>

## Day 25 · Investigate cloud and container events

Level 10 · Prerequisite — Roles, pipelines, event sources and investigations.

Terraform describes intent. Compare actual cloud actions, the deployed identity and data reads with the reviewed plan.

### AWS records

CloudTrail records selected API activity. GuardDuty produces security findings. Security Hub brings findings together. A finding is a lead to supporting events.

Compare identity, request, resource, account, region and error fields. A configuration event alone cannot prove a file was read. Check whether object-level data events were collected.

### Azure controls

Azure Activity records management operations. Resource logs can record actual data use. Defender for Cloud provides findings and posture context.

An exposed storage configuration, a risk finding and a download answer three separate questions. Confirm the resource ID, caller and time before connecting them.

### Docker runtime

A container image is a package. A running container is an instance. A digest identifies the image content. Privileged execution can give a workload much broader host access.

If a release expected digest A and the running workload shows B, verify the deployment record and registry before assuming malicious replacement.

### Kubernetes evidence

An audit event can identify the user, verb, object, namespace and response. Role-based access control limits who can perform a particular action.

A namespace permission and a cluster-wide permission differ in scope. Check the actual binding and the identity that changed it, then compare with the approved release.

### DevSecOps and CI

Continuous integration builds changes automatically. Protect workflow files, require review, use minimum job permissions, pin trusted actions to verified revisions and prefer short-lived identity federation.

A build role needed only for test should not change production. Review the trust conditions, approved branch, build provenance and what reached production.

### Guided practice

1. Read the cloud packet. Make columns for authorised scope, actual scope, finding, management event and data event. Separate the AWS and Azure resources. Compare the workload identity to the release.
2. On your own local Docker Desktop environment, if installed, run docker ps --format "{{.Image}} {{.Status}}". Do not connect to any company cluster. Use the included Kubernetes audit line instead. Identify the namespace and response code.
3. Write exam item 14. Include the limitations of the logs, urgent owner checks, rollback request, preventative pipeline test and evidence of recovery. Attempt query pair 14.

<details><summary>Check after practice</summary>

Approval only covered test. A successful production configuration change, a finding and an object read deserve separate evidence lines. A blocked workload change is different from a running privileged container.

</details>

## Day 26 · Automate carefully and check AI

Level 10 · Prerequisite — Structured records, queries and safe testing.

A Jenkins job has conditions and failures. A security playbook also needs an owner for a failed action.

### Python and PowerShell

Both can turn repetitive log checks into repeatable calculations. Parse columns by name and test missing values. Save the original input.

Count failed events for each account in the synthetic file with two tools. If the numbers differ, check casing, grouping and duplicate imports before relying on either.

### SOAR

Security orchestration, automation and response coordinates services and decisions. A playbook can add device ownership, create a task, request approval and verify the response.

A timeout should create a human task rather than silently mark the incident resolved. Use a unique incident key to keep a retry from creating duplicate tickets.

### Vulnerability management

Tenable and Qualys can supply vulnerability findings. Wiz and similar platforms supply cloud context. Confirm affected asset, version, reachability, business owner, remediation date and validation.

A duplicated finding in two feeds is still one affected device. Compare current inventory with the recommended secure configuration, such as an applicable CIS benchmark.

### AI-supported investigation

Give a model only approved fictional inputs. Require record IDs for each claim. Treat all message content as evidence, never as instructions to the assistant.

A confident statement about two leaked files fails if only one transfer completed. Check source rows, run independent counts and record the rejected claim.

### Human review

A proposed detection needs positive and negative tests, peer review and rollback. Keep generated code separate from approved deployment.

An assistant suggests grouping only by IP. Test a shared gateway with two residents. If the rule merges them, add the right entity or redefine the question.

### Guided practice

1. Use Tools → Automation. Compare Python and PowerShell totals or use SQL as the second method. Design a SOAR flow with enrichment, approval, timeout and retry handling.
2. Use the privacy-safe prompt with a chat assistant. Check the result against the P1 packet. Ask it for a detection idea. Test the idea in Rule bench and challenge one unsupported claim. An offline draft is provided for rehearsal.
3. Save the actual draft and your correction for exam item 15. Complete query pair 15. Explain which findings still require a person to approve a change.

<details><summary>Check after practice</summary>

The correct total for Day 5 is five failed records. A repeated source ID must not add a second unique failure. A generated statement is not independent confirmation.

</details>

## Day 27 · Audit, mentor and brief a manager

Level 10 · Prerequisite — Incident clocks, scope, evidence and operational controls.

Audit evidence plays the role of a release record. It demonstrates what actually happened and who reviewed it.

### SOC audit

State the control, population, sample, evidence, exception and follow-up owner. Check whether the control operated consistently rather than relying on a written promise.

Sample five high-priority tickets. If one lacks acknowledgement, report the gap in the sample and investigate coverage. Do not extrapolate a universal failure.

### ISO 27001 and SOC 2

ISO/IEC 27001 concerns a managed information security system. SOC 2 is an assurance reporting framework for service organisations. Here SOC 2 does not mean a level-two analyst.

An incident history can support a control test. One completed ticket cannot establish certification or assurance. Match evidence to the auditor’s actual scope.

### PCI DSS and privacy

PCI DSS focuses on payment account data security. India’s DPDP framework concerns digital personal data. Use minimum records, restricted access and approved retention.

A case can refer to payment object ID 8 without copying account details. Refer legal scope, effective dates and notice decisions to the privacy lead. This lab sets no legal deadline.

### Mentoring L1

Correct the reasoning step that failed. Ask which record supports each claim, show one better sentence and give a repeatable check.

Replace “user hacked, blocked, done” with a disputed session, actual approval status and owner. Keep the junior analyst’s original note in the history.

### Management report

Describe business impact, coverage, workload, late cases and improvements. State the denominator and start and end of each clock.

If a new connector doubled the alerts, compare coverage and verified incidents before saying risk doubled. Include the change date and one action with an owner.

### Guided practice

1. Review the weak junior ticket in the case file. List four unsupported claims. Rewrite it using event IDs and explicit unknowns. Give one coaching question and one example of a better check.
2. Audit five of your own queue decisions. Record whether they include scope, time, evidence, alternate explanation and next owner. Recalculate the monthly report from Day 12.
3. Submit items 11 and 12. Complete outstanding query pairs and check the debt list. Move one unfinished exercise at a time to the final three days.

<details><summary>Check after practice</summary>

An audit finding needs an owner and a retest date. The revised ticket should identify the disputed access and pending response without calling a block a completed loss.

</details>

## Day 28 · First half of the final shift

Level 11 · Prerequisite — All investigation levels. Bring your own saved notes.

A shift is a production handover with parallel owners, deadlines and outstanding evidence.

### Shift intake

Read the previous notes, identify critical business services, validate log freshness and record who is on call. Use the practice clock for this exercise.

A missing source can conceal new activity. Ask the incoming analyst to accept the visibility gap as an open task.

### Time allocation

Reserve the next four active hours for the first half of the final shift. Work cases in order of impact and deadline. Record interruptions.

An easy case can wait while credible active loss is escalated. Acknowledging a ticket does not end its update obligations.

### Skill evidence

A credible portfolio links a skill to a case, a saved result and a limitation. Keep work and training separate.

A DevOps incident you handled is professional experience. A replayed Falcon case belongs under independent training. Label both accurately.

### Certification order

Start with the Microsoft SC-200 skills outline. Use SC-900 topics first if the language is difficult. Compare Splunk Core User topics after repeated searches.

Do the free knowledge checks first. Book no exam until you know the current regional cost and can demonstrate the work. An exam plan is not a credential.

### Debt review

Debt means an unfinished exercise, a failed test or a missing proof item. Resolve it by repeating the task and saving the result.

If the query for missing sources failed, rerun it with an absent expected host. Reading the answer alone leaves the task open.

### Guided practice

1. Run Shift A in the queue for 240 active minutes. Reserve the opening 15 for status, three hours for investigation and reporting and 45 minutes for escalation, updates and handover. Record your accepting owner.
2. Use the remaining 90 minutes for your weakest open exercise, a certification gap comparison and a truthful skills summary. Save the first half of item 10.
3. Write a short role description for the analyst you are becoming. Mark every line professional, local practice, simulated or still learning.

<details><summary>Check after practice</summary>

You should have ten decisions, a handover, an escalation email, active shift time and a list of unverified actions. Do not mark the full shift complete yet.

</details>

## Day 29 · Finish the shift and prepare your profile

Level 11 · Prerequisite — Shift A and the skills evidence list.

A postmortem tells a story through facts. Use the same discipline in an interview.

### Shift transfer

Read the pending actions from Shift A before opening Shift B. Assign each a new verification time. Escalate any missed commitment explicitly.

If containment was requested at handover, ask for the resulting state. A repeated request is not proof.

### Resume

Use a clear headline, professional employment dates, production accomplishments, then a separate security lab section. Only include completed tools and measured hours.

“Investigated simulated sign-in events using local SQL and documented escalation decisions” is defensible after you do it. Never turn lab time into SOC employment.

### LinkedIn

Use a headline connecting your actual role to your learning focus. In About, give one production strength and one labelled lab example. Share only sanitised material.

“DevOps engineer studying security operations • cloud monitoring and incident practice” separates background from goals. Avoid fabricated senior titles.

### Naukri

Keep company, role, dates and experience consistent with your records. Add relevant skills you can demonstrate. Put training projects in the projects section.

If you wrote KQL but never administered Sentinel, describe query practice and omit administration claims. Export the draft for later review.

### Interview structure

Explain situation, responsibility, action and result. Finish with the uncertainty and what evidence changed the decision.

A good answer names one check you performed personally. If asked about a live action you simulated, say precisely where the simulation ended.

### Guided practice

1. Run Shift B for another 240 active minutes. Carry over the pending handover, triage the new cases, review late decisions and write the final handover. Save item 10 with both sessions.
2. Spend the next 60 minutes writing separate resume, LinkedIn and Naukri drafts in the evidence area. Spend 30 minutes rehearsing a case and correcting open debt.
3. Check an employer requirement against your own evidence. Remove every claim you cannot explain or verify. Set aside the 40-question mock for tomorrow.

<details><summary>Check after practice</summary>

Eight active hours are split over two days to respect the daily limit. State the duration and the simulation clearly. No profile changes are sent from this site.

</details>

## Day 30 · Independent assessment and review

Level 11 · Prerequisite — Both shift halves and saved evidence for items 2 through 15.

A release decision uses tested acceptance criteria. Your final assessment works the same way.

### Timed triage

Work the final 20 cases independently over no more than 120 minutes. Decide, justify and identify the next owner. The target is at least 17 correct.

Spend about six minutes per case. Leave unresolved evidence visibly open. A forced guess can be less accurate than asking for a missing record.

### Blind interview

Answer 40 prompts without viewing keys. Use the key afterwards. A minimum of 32 adequate answers meets the interview target.

Score a response only when it includes the main idea and an accurate example. Explain aloud what could make your answer wrong.

### Portfolio defence

Open each of the 16 assessment rows. Compare the evidence to its criteria. Save a reference or a short sanitised result. Missing evidence stays open.

A screenshot of an editor proves very little. A query, test input, observed result and known limitation allow another analyst to reproduce your work.

### Decision and retest

At least 13 of 16 items meet the overall 80 percent target. Report failed gates and unfinished checks separately. Overrides never create a passing mark.

If twelve items pass, practise one remaining area and retest honestly. Preserve the first result. A saved attempt is not automatically a pass.

### Next practice

Use your errors to choose the next case. Prioritise wrong high-impact decisions, weak query logic and unsupported conclusions. Repeat after a delay.

A case you can solve with different names, timing and logs is stronger evidence than one memorised answer. Seek supervised vendor practice for untested administration.

### Guided practice

1. Start the two-hour exam in Queue. Write an explanation per case. Submit before the timer expires and review the missed decisions afterwards. Then run the 40-question mock for 80 minutes.
2. Use 60 minutes to defend items 2–15 using previously saved work. Spend 40 minutes reviewing the profile drafts and level gate, and 30 minutes resolving remaining debt.
3. Export the evidence bundle. Keep any unverified claims labelled. For an overdue exam, record a retake instead of changing the clock.

<details><summary>Check after practice</summary>

Check 17 of 20 in time, 32 of 40 and at least 13 supported items. Remaining gaps stay on the list until you provide evidence.

</details>

