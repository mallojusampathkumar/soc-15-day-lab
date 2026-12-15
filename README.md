# SOC 15 • Learn to investigate a security alert

**15 days · 5 hours daily · 30 optional minutes · beginner to supervised practice**

You are the first analyst on shift for a fictional booking service. Your first customer says the booking page is down. Find out what happened, decide who needs to act and explain what remains unknown.

[Start Day 1](WORKBOOK.md#day-1--read-your-first-network-log) · [Shift rules](SHIFT.md) · [Laptop instructions](TOOLS.md) · [Download the course ZIP](https://github.com/mallojusampathkumar/soc-15-day-lab/archive/refs/heads/main.zip)

## Start in ten minutes

1. **Phone** — Open [WORKBOOK.md](WORKBOOK.md) and scroll to Day 1. Use a private notes app. You can read all lessons and answer keys directly on GitHub.
2. **Laptop** — Download and extract the ZIP. Open **index.html** in your browser. No server, card or account required. GitHub's file viewer displays source code. Open the extracted file to run the interactive desk.
3. Read the [shift handbook](SHIFT.md). Copy the ticket template. In Day 1 type phone7 into the search field. Read each matching record. Clear the filter, then try result=deny. Check the total. Explain whether the denied device was the one reporting the booking problem.
4. Finish the second exercise. Export your ticket privately before revealing the worked answer. Score the reasoning yourself. The app checks counts automatically. For detailed feedback, share only the fictional ticket and exercise with a tutor.
5. Follow [the laptop workshop](TOOLS.md) for Python, SQLite, Wireshark, SPL and KQL. All 104 entries in [events.csv](events.csv) are synthetic. The packet file is generated locally by [lab.py](lab.py).

## Your learning plan

Work through [the full workbook](WORKBOOK.md) in order. Each day has a case, a second exercise, a query, interview practice and an answer key. Use [100 short drills](DRILLS.md) for additional practice. Those are separate prompts without event datasets.

|Day|Skill|Evidence to save|
|---|---|---|
|1|Networking and packet reading|Connection diagram and service ticket|
|2|Windows and identity|Account timeline|
|3|Triage and impact|Prioritised queue|
|4|Splunk log collection|Missing-source procedure|
|5|SPL and rule tuning|Detection test sheet|
|6|Sentinel, KQL and Entra ID|Session investigation|
|7|Defender for Office 365|Phishing report|
|8|Defender, Falcon and sandbox reports|Process tree and response request|
|9|Purview and data protection|Policy test matrix|
|10|FortiGate policy review|Change review|
|11|Azure, CI/CD and Kubernetes|Release audit|
|12|Threat intelligence and hunting|Hypothesis and evidence register|
|13|SOC audit and performance|Metrics sheet|
|14|Critical incident and AI fact checking|Escalation and handover|
|15|Independent shift|Three tickets, manager briefing and mock interview|

**Daily budget** — 45 minutes learning, 60 guided practice, 45 querying, 60 second exercise, 60 reporting and 30 review. Take breaks separately. Add 30 minutes for interview practice if available. The final shift replaces the usual schedule. Total planned practice is 75–82.5 hours.

**Checkpoints** — On Day 5 explain why a detection fires and demonstrate its negative test. On Day 10 separate attempted, blocked and successful actions. On Day 15 score at least 8/10 on two independent tickets using [the rubric](SHIFT.md). Repeat weak exercises. These are practice targets, not a professional certification.

## Why these roles and exercises

A small sample of Indian job descriptions informed the exercises. Openings can expire. Check actual experience requirements before applying.

- [Wipro • Cyber Security Analyst L2](https://careers.wipro.com/job/Gurugram-CYBER-SECURITY-ANALYST-L2-LUX/214573-en_US/) includes log review, triage and incident documentation. Practise these on days 1–5 and 13.
- [Nemetschek India • Hyderabad SOC role](https://jobs.smartrecruiters.com/NemetschekSE2/744000161235387) asks for 3–5 years and includes Falcon, Sentinel, escalation and shift handover. Practise those decisions on days 6–8 and 14–15.
- [Microsoft security operations analyst outline](https://learn.microsoft.com/en-us/certifications/resources/study-guides/sc-200) provides a further checklist for monitoring, investigation and threat hunting.

Search for SOC Analyst L1, Junior Security Operations Analyst and Security Monitoring Analyst. Cloud operations experience can also support a move toward cloud security monitoring. Treat L2 and detection engineering as longer-term benchmarks. Compare three job listings with your evidence and mark each skill as read, simulated, run in a lab or used at work.

## Scope

The workbook maps the 17 course modules by number. It prioritises defensive investigation. It does not replicate every vendor administration practical or teach offensive execution. Paid products are represented by fictional records, design exercises and optional query examples. The browser filter is a teaching tool. SQL runs locally. Vendor queries require compatible authorised tools. Never publish real logs or claim employment for simulated cases.

For a separate hosted version, a repository administrator can [enable GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) using Settings → Pages → Deploy from a branch → main → /(root) → Save. The workbook and extracted app work without Pages.
