# Your first shift · fictional company Northwind Rooms

You monitor a booking service. PAY is the payment service. HR owns salary data. IT maintains laptops. Identity manages user access. You are the first analyst on duty. Work only with the supplied fictional records. You can recommend actions. A senior analyst approves changes.

## How to decide

1. A log is a record. An event is something that happened. An alert is a request to check one or more events. An incident is a security issue requiring coordinated work. A ticket records what you did.
2. Acknowledge the ticket. Note the earliest event and when you saw it in UTC. India is UTC plus 5 hours 30 minutes. Keep UTC for evidence.
3. Ask who, which device, what changed, whether it succeeded, and what could be affected. Search one shared identifier at a time. Keep unrelated activity out.
4. Test two explanations. An approved change needs a matching owner, time, device and action. An absent record may mean missing logs. Check the collection window.
5. Use the practice policy below. Write an update. Record the person responsible and the next check. Never invent a response action.
6. Close only with evidence of an expected event or verified recovery and approval. Otherwise hand over.

|Practice priority|Example|Route and first update|
|---|---|---|
|P1 critical|Active loss of restricted data or confirmed critical service impact|Page incident lead immediately, update within 15 minutes|
|P2 high|Credible unauthorised access, scope uncertain|Escalate to L2 and system owner within 30 minutes|
|P3 medium|Blocked action needing review or visibility gap on one ordinary device|Assign owner within 4 hours|
|P4 low|Verified approved test|Document and review before shift end|

These are exercise rules. Employers set their own deadlines. L1 sorts alerts and collects facts. L2 investigates across systems. L3 tackles complex cases and improves detections. The incident lead coordinates owners and communication.

## Copy this into a private note for every case

    Ticket and analyst / time acknowledged UTC
    Priority and business reason / current status
    Affected accounts, devices and data
    Timeline with row IDs, source, time and result
    Searches used and time window
    Strongest explanation and competing explanation
    Evidence missing and who can provide it
    Completed actions / proposed actions and approver
    Next owner, deadline UTC and closure test
    Two-sentence update for a manager

## Worked example outside the exam

09:00 E1 laptop L9 reports blocked installation. 09:03 E2 IT confirms an authorised test on L9 from 08:50 to 09:10. 09:04 E3 sensor is healthy, no process started in the test window so far.

At 09:05 I would record P4 pending verification. E1 and E2 match the test. The block worked, so the alert is a true observation of benign activity. Ask IT for the test ID and verify coverage through 09:10 before requesting closure. An alert naming L8 would need a separate review.

## Score each ticket out of 10

Give 2 points each for a correct timeline with IDs, accurate scope, a tested alternative, justified priority with a deadline, and clear ownership with a closure condition. Give 1 for partial work. Target 8 twice without hints. Redo any case where you claim theft from a blocked event or claim a response action you did not perform.

## Ask a tutor for feedback

Paste only your fictional ticket and the exercise rows. Ask “Act as my shift lead. Grade each rubric item using row IDs, challenge one assumption, then give me one new fact and ask me to revise my decision.” Check every AI statement against the rows. Never share real logs, user records, secrets or internal screenshots.
