# 100 short decision drills

These are scenario prompts. The detailed datasets are in the workbook. Use six per day for days 1–14 and save the last 16 for revision. For each, cover the alternative column. Write one detection condition, one reason it might be benign, the evidence that would distinguish the two, a priority under the shift policy and an owner. Then uncover the column. The alternatives are hypotheses, never proof.

**Worked drill 01** — Group failed sign-ins by person in a ten-minute practice window. Flag three failures followed by a new-device success. Check session IDs and whether the replacement was issued. A disputed success warrants immediate escalation to identity under P2. Check that the new device belongs to the user before closing. Test the rule with two failures, three failures and a different account succeeding.

## Identity

Ask **Identity team** for evidence. Start with entra sign-in, authentication method, session and user confirmation.

|No.|Observation|Alternative to test|
|---|---|---|
|1|New device after repeated failures|Travel with a replacement laptop|
|2|Role granted after disputed login|Emergency duty approval|
|3|Multiple cities in one hour|Corporate VPN exits|
|4|Inactive account signs in|Approved return from leave|
|5|Service account interactive login|Documented maintenance|
|6|MFA settings changed|New phone enrolment|
|7|Success after account disabled|Delayed ingestion|
|8|Unusual app consent|Approved integration|
|9|Repeated MFA denials|User switching devices|
|10|Shared IP across many accounts|Office gateway|

## Email

Ask **Messaging team** for evidence. Start with original headers, message id, delivery and click events.

|No.|Observation|Alternative to test|
|---|---|---|
|11|Executive sender with external reply address|Assistant service|
|12|Invoice message failed DMARC|Forwarding service|
|13|Many copies of identical subject|Staff announcement|
|14|Attachment removed by policy|Approved encrypted archive|
|15|Click after quarantine|Delayed click record|
|16|New forwarding destination|Authorised delegation|
|17|Mailbox rule moves invoices|Personal organisation|
|18|Large outbound recipient list|Newsletter|
|19|Report of unexpected password request|Scheduled awareness exercise|
|20|New mailbox delegate|Cover for leave|

## Endpoint

Ask **Endpoint team** for evidence. Start with device id, process tree, signer, sensor and action state.

|No.|Observation|Alternative to test|
|---|---|---|
|21|Unknown application starts|New internal build|
|22|Same hash on many devices|Routine rollout|
|23|Unusual parent and child programs|Office extension|
|24|Sensor stops reporting|Approved reboot|
|25|Many file renames|Folder migration|
|26|Unrecognised removable drive|Managed backup media|
|27|Unexpected startup item|Software update|
|28|Unusual process on server|Support agent|
|29|Repeated file quarantine|Synchronisation restores file|
|30|Isolation request pending|Device asleep|

## Network

Ask **Network team** for evidence. Start with firewall rule id, source mapping, destination and byte counts.

|No.|Observation|Alternative to test|
|---|---|---|
|31|Guest access to database|Incorrect zone label|
|32|Outbound volume spike|Backup job|
|33|Repeated DNS failures|Retired application|
|34|New DNS resolver|Network migration|
|35|New country in proxy logs|Content distribution network|
|36|Previously denied traffic allowed|Approved change|
|37|Traffic after device retirement|Reused IP|
|38|Multiple services unavailable|Provider outage|
|39|Change outside window|Approved urgent fix|
|40|Recurring outbound session|Monitoring heartbeat|

## Cloud

Ask **Cloud operations** for evidence. Start with activity history, principal, resource scope, data audit and change ticket.

|No.|Observation|Alternative to test|
|---|---|---|
|41|Storage made public|Approved public assets|
|42|Unexpected Owner assignment|Temporary incident role|
|43|Audit stream paused|Collector migration|
|44|Secret read by new workload|Deployment rotation|
|45|Unexpected resource region|Disaster recovery test|
|46|Large deletion count|Retention job|
|47|New service identity|New release|
|48|Cost alert after deployment|Load test|
|49|Backup protection changed|Policy migration|
|50|Unusual object downloads|Analytics export|

## Data protection

Ask **Data owner** for evidence. Start with label, item id, policy mode, destination and confirmation of receipt.

|No.|Observation|Alternative to test|
|---|---|---|
|51|Restricted file emailed externally|Approved counsel|
|52|USB write blocked|Incorrect label|
|53|External share remains active|Approved partner|
|54|Large print count|Annual statements|
|55|Personal storage upload alert|Service misclassification|
|56|Document downgraded|Reclassification signoff|
|57|Sensitive file in public folder|Synthetic test data|
|58|Multiple policy overrides|Documented legal review|
|59|Customer data in ticket|False pattern match|
|60|Long-lived exception|Contract renewal|

## Application

Ask **Application owner** for evidence. Start with request id, app response, account, release and dependency health.

|No.|Observation|Alternative to test|
|---|---|---|
|61|Many HTTP 503 responses|Maintenance|
|62|Many forbidden requests|Old mobile version|
|63|Unexpected admin action|Support workflow|
|64|Duplicated payments|Client retries|
|65|Login failure spike|Identity provider outage|
|66|Exports at midnight|Finance schedule|
|67|API response size grows|Report redesign|
|68|Certificate warning|Planned rotation issue|
|69|Unusual new user count|Marketing campaign|
|70|High request rate|Legitimate seasonal demand|

## DevOps

Ask **Platform team** for evidence. Start with build id, reviewed change, artifact digest, workload identity and deployment logs.

|No.|Observation|Alternative to test|
|---|---|---|
|71|Unreviewed release|Approved emergency path|
|72|Unexpected container image|Registry migration|
|73|New namespace admin|On-call cover|
|74|Cluster-wide permission change|Approved controller update|
|75|Job reads production secrets|Planned credential rotation|
|76|Unexpected pipeline runner|Autoscaling|
|77|Build artifact digest changes|Authorised rebuild|
|78|Disabled branch control|Repository migration|
|79|Dependency version changes|Automated update|
|80|Test identity touches production|Incorrect environment tag|

## SIEM health

Ask **SIEM engineer** for evidence. Start with source and ingest timestamps, event counts, field coverage and rule history.

|No.|Observation|Alternative to test|
|---|---|---|
|81|No events from one source|Planned shutdown|
|82|Volume doubles|Duplicate collector|
|83|User field disappears|Schema change|
|84|Future timestamps|Clock drift|
|85|Rule generates no alerts|No matching events|
|86|Dashboard empty|Incorrect time range|
|87|Collector queue grows|Scheduled replay|
|88|Retention shortened|Approved policy change|
|89|Repeated identical tickets|Overlapping rule windows|
|90|Slow searches|Competing scheduled reports|

## Incident quality

Ask **Shift lead** for evidence. Start with case history, evidence ids, approvals, deadlines and verification records.

|No.|Observation|Alternative to test|
|---|---|---|
|91|Critical ticket has no owner|Routing delay|
|92|Response deadline missed|Time zone error|
|93|Closed ticket without confirmation|Evidence in linked case|
|94|Two teams handling one event|Shared parent incident|
|95|Priority changes unexpectedly|Updated impact statement|
|96|Unverified AI claim in summary|Source omitted from draft|
|97|Handed-over ticket lacks deadline|Separate task tracker|
|98|Recurring incident after fix|New unrelated device|
|99|Containment recorded without outcome|Asynchronous operation|
|100|Recovery reported while users complain|Partial regional recovery|
