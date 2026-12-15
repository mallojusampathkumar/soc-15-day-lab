'use strict'
const $=id=>document.getElementById(id),app=$('app'),KEY='shift30-v1'
let S={},live=true
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{live=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{live=false}if(!live)$('storage').textContent='Storage unavailable • export before leaving'}
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const num=(x,min,max)=>Math.min(max,Math.max(min,Math.trunc(Number(x)||0))), range=n=>Array.from({length:n},(_,i)=>i), z=n=>String(n).padStart(2,'0')
const link=(to,label,c='lite')=>`<a class="btn ${c}" href="#${to}">${label}</a>`, row=x=>'<div class="row">'+x+'</div>', box=x=>'<section class="box">'+x+'</section>',tag=x=>'<div class="caps">'+x+'</div>', pre=x=>'<pre>'+h(x)+'</pre>',tease=(a,b)=>'<details><summary>'+a+'</summary>'+b+'</details>',note=(x,w=false)=>'<div class="'+(w?'warn':'call')+'">'+x+'</div>',choose=(id,items,i=0)=>`<select id="${id}" aria-label="${id}">${items.map((x,k)=>'<option value="'+k+'" '+(k==i?'selected':'')+'>'+h(x)+'</option>').join('')}</select>`
function table(a,b){return '<div class="scroll"><table><thead><tr>'+a.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+b.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function field(id,name,s='',height=4){return `<label><b>${h(name)}</b><textarea rows="${height}" data-key="${id}" placeholder="${h(s)}">${h(S[id])}</textarea></label>`}
function check(id,label){return `<label class="option"><input type="checkbox" data-key="${id}" ${S[id]?'checked':''}> ${label}</label>`}
function count(p,n,k=1){return range(n).filter(i=>S[p+(k+i)]).length}
function good(k,min=24){return String(S[k]||'').trim().length>=min}
function metrics(list){return '<div class="stats">'+list.map(([n,t,max])=>`<div class="metric"><b>${n}${max?' / '+max:''}</b><small>${t}</small>${max?'<div class="bar"><i style="width:'+Math.min(100,100*n/max)+'%"></i></div>':''}</div>`).join('')+'</div>'}
const levels=['Computers & internet','Networking','Operating systems & identity','Security fundamentals','The SOC job','SIEM engineering','Endpoint, email & data','Network security','Intelligence & hunting','Detection & response','Cloud, automation & audit','Career & final assessment']
const group=i=>course.map((d,j)=>d.l===i?j+1:0).filter(Boolean),end=i=>group(i).at(-1),nDays=()=>count('done',30),gateOK=i=>S['grade'+i]>=4
const nav=[['home','Course'],['queue','Tickets'],['query','Query desk'],['library','Library'],['tools','Tools'],['market','Market'],['mock','Interview'],['portfolio','Exam']]
const all=course.flatMap((d,i)=>d.c.map(c=>[...c,i+1])),Q=all.flatMap(([term,def,example,d])=>[[`Explain ${term} to a new colleague. What distinction matters?`,def+' '+example,d],[`You are teaching ${term}. Give a practical example and explain what it shows.`,example,d]]).concat(refData.rules.map(r=>['You receive this alert — '+r[1]+'. How do you validate it and what might explain it?',r[2]+'. Compare with '+r[5].toLowerCase()+'. Confirm scope with '+r[6]+', preserve timestamps and escalate verified risk.',12]))
const pack=refData.pack,rule=refData.rules,queue=dataLab.queue, qs=refData.qs
const fileMap={1:0,2:4,3:4,4:4,5:5,6:5,9:5,10:4,13:13,15:18,16:13,17:17,18:18,19:19,20:20,21:21,22:22,23:18,24:24,25:25,26:26,27:27}
function packet(i){let p=pack[i];return p?box(tag('Recorded evidence · UTC · fictional')+'<h3>'+p[0]+'</h3>'+pre(p[1].map((a,k)=>'E'+(k+1)+'  '+a).join('\n'))):''}
const navTo=to=>{if(location.hash==='#'+to)render();else location.hash=to}
function offer(id,label){return `<button data-do="${id}">${label}</button>`}
const hero=`<svg viewBox="0 0 400 340" aria-hidden="true" fill="none"><defs><radialGradient id="haze"><stop stop-color="#a2f8c0" stop-opacity=".25"/><stop offset="1" stop-color="#9df6da" stop-opacity="0"/></radialGradient></defs><circle cx="193" cy="170" r="160" fill="url(#haze)"/><g stroke="#85e7ce" opacity=".38"><circle cx="192" cy="170" r="145" stroke-dasharray="2 6"/><circle cx="192" cy="170" r="117"/><circle cx="192" cy="170" r="86"/><path d="M192 5V335M26 170H360M80 58L304 282M80 282L304 58"/></g><path d="M192 170L302 77A145 145 0 0 1 336 170Z" fill="#94ffdf" opacity=".2"/><path d="M192 170L302 77" stroke="#bff6b9" stroke-width="2"/><g fill="#c0f8b4"><circle cx="277" cy="101" r="7"/><circle cx="106" cy="224" r="6"/><circle cx="275" cy="222" r="4"/></g><path d="M192 103L249 126V172Q249 213 192 241Q135 213 135 172V126Z" fill="#124845" stroke="#aff1c6" stroke-width="3"/><path d="M165 167L185 187L221 148" stroke="#aff1c6" stroke-width="9"/></svg>`
function home(){
 let d=num(S.last||1,1,30);if(S['done'+d])d=range(30).map(i=>i+1).find(i=>!S['done'+i])||30
 return `<section class="hero">${hero}${tag('Security operations · 30 days')}<h1>From gate register <br>to incident report.</h1><p>Day ${d} · ${course[d-1].title}</p>${row(link('day/'+d+'/'+(S['step'+d]||0),S.last?'Continue learning →':'Start at zero →','')+link('debt','Debt list · '+debts().length))}</section>`+
 metrics([[nDays(),'Days reviewed',30],[range(12).filter(gateOK).length,'Level gates passed',12],[submitted(),'Tickets submitted',260],[passed(),'Exam items supported',16]])+
 tease('How to use your five to six hours',guidePlan(1)+'<p>Learn in order. Each example follows its explanation. Add questions to your notes. For a second explanation copy the lesson into your chat and type “explain in Telugu using English letters”. No account or payment is needed for the core path.</p><p>Earlier progress is preserved separately in the previous course. The new level assessments start fresh. This public site stores work locally. Use only fictional data and export a backup daily.</p>')+
 '<div class="between"><h2>Learning path</h2><input type="search" id="find" placeholder="Search lessons…" aria-label="Search lessons"></div><div id="paths">'+paths('')+'</div>'}
function paths(q){return levels.map((name,k)=>{let ds=group(k),sub=ds.filter(d=>(name+' '+JSON.stringify(course[d-1])).toLowerCase().includes(q.toLowerCase()));if(!sub.length)return ''
 return '<div class="between" style="margin-top:30px">'+tag('Level '+k+' · '+name)+link('gate/'+k,gateOK(k)?'✓ Passed':S['over'+k]?'Gate overridden':'Gate · 80%')+'</div><div class="grid">'+sub.map(d=>`<a class="tile" href="#day/${d}/${S['step'+d]||0}"><div class="between"><span class="pill">Day ${z(d)}</span><small>${course[d-1].c.length} ideas · ${dayQ(d).length} tickets</small></div><h3>${course[d-1].title}</h3><small>${course[d-1].c.slice(0,3).map(c=>c[0]).join(' · ')}</small><span>${S['done'+d]?'✓ Reviewed':S['step'+d]?'Resume day':'Open lesson'} →</span></a>`).join('')+'</div>'}).join('')||note('No matches. Try an address, a tool or an activity.')}
function guidePlan(d){return note(d===30?'120 min timed queue · 80 min interview · 60 min portfolio defence · 40 min profiles and gate · 30 min debt.':d>=28?'240 min active shift · 60 min career work · 30 min debt and review.':'60 min learn · 85 min guided lab · 75 min queue · 55 min query or report · 25 min recall and gate · optional 30 min debt review. Take breaks separately.')}
function blocked(l){return range(l).find(k=>!gateOK(k)&&!S['over'+k])}
function locked(k){return box(tag('Recommended checkpoint')+'<h2>'+levels[k]+'</h2><p>Finish these lessons and score 4 out of 5 before advancing. Repeat any missed ideas. You may override with a reason. It stays on your debt list until passed.</p>'+row(link('day/'+group(k)[0],'Review level')+link('gate/'+k,'Take gate →','')))}
const mapProof={12:[12],13:[5],14:[4,6],15:[4,6],16:[4],17:[7],18:[2,3],20:[13],22:[8],23:[6],24:[9],25:[14],26:[15],27:[11,12],28:[10],29:[10,16],30:[1,16]}
function lesson(d,j){
 const a=course[d-1],k=a.l,b=blocked(k);if(b!==undefined)return locked(b)
 S.last=d;S['step'+d]=j;save()
 let main='',tags=['Learn','Guided lab','Tickets','Review']
 let top='<div class="between">'+tag('Day '+z(d)+' / 30 · Level '+k+' · '+levels[k])+link('home','All days')+'</div><h1>'+a.title+'</h1><div class="steps row">'+tags.map((t,i)=>link('day/'+d+'/'+i,t,j===i?'active':'lite')).join('')+'</div>'
 if(j===0)main=box('<b>What you must already know</b><p>'+a.pre+'</p>'+tag('From your DevOps work')+a.bridge)+guidePlan(d)+(d===1?note('First time here? A ticket is a written task. A lab is a guided exercise. Read each idea, tap Read more, then put it in your own words. Choose Guided lab at the bottom. You will use the calculator you already have. You can ignore unfamiliar dashboard words for now.'):'')+a.c.map(([term,def,ex],i)=>box(tag('Idea '+(i+1)+' / '+a.c.length)+'<h2>'+term+'</h2><p class="big">'+def+'</p>'+tease('Read more · an example in plain English',ex)+tease('Say it back without looking',`Cover the explanation. Give one example of ${term} from your work or a hostel. What observation would you write down? Compare your answer with the example above.`))).join('')+field('recall'+d,'Your version','Explain the hardest idea in two sentences.')
 if(j===1)main=note('Use fictional evidence. All incident actions are written recommendations. No live changes, submissions or messages.')+row(link('tools/'+({4:1,13:2,14:2,15:3,20:1,23:4,26:4}[d]||0),'Tool setup')+link('policy','Shift policy')+link('query','Query desk')+link('library','Defence library'))+packet(fileMap[d])+(d===26?packet(24):d===27?packet(18):d===21?packet(17):'')+box('<h2>Do it step by step</h2><ol>'+a.lab.slice(0,3).map(l=>'<li>'+h(l)+'</li>').join('')+'</ol>'+field('lab'+d,'Your lab record','Tool used • input • observed output • limitation • conclusion',7)+tease('Check your result after trying',a.lab[3]))+row((mapProof[d]||[]).map(i=>link('proof/'+i,'Exam item '+i)).join('')+(d>=14&&d<=26?link('bench','Rule bench'):'')+(d===30?link('mock','Interview'):''))
 if(j===2)main=queueView(d,Math.max(0,dayQ(d).findIndex(i=>!S['submit'+i])))
 if(j===3)main=box('<h2>End-of-day handover</h2>'+field('rep'+d,'What did you personally verify?','UTC • event IDs • impact • competing explanation • action status • owner • next check',6)+tease('Reviewer guide','Give 0–2 each for evidence, scope, alternative, deadline and supervised action. Target 8 out of 10. Repeat any unsupported claim.')+field('debt'+d,'Debt list · one task to repeat','Clear this after completing the task or mark it resolved on the debt page.',2)+check('done'+d,'I reviewed this day. Missing work stays on my debt list.'))+row(link('debt','Debt list')+link('settings','Save backup')+link('portfolio','Exam record'))
 return '<div class="narrow">'+top+main+'<div class="between">'+link(j?'day/'+d+'/'+(j-1):'home','← Back')+link(j<3?'day/'+d+'/'+(j+1):d===end(k)?'gate/'+k:'day/'+(d+1),j<3?tags[j+1]+' →':d===end(k)?'Take level gate →':'Next day →','')+'</div></div>'}
function shuffled(a,seed){a=a.slice();for(let i=a.length-1;i>0;i--){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let j=seed%(i+1);[a[j],a[i]]=[a[i],a[j]]}return a}
function gate(k){
 let seed=425+31*k+(S['tries'+k]||0)*67,items=shuffled(all.filter(x=>course[x[3]-1].l===k),seed),done=S['grade'+k]!=null
 return '<div class="narrow">'+tag('Level '+k+' / checkpoint')+'<h1>'+levels[k]+'</h1>'+note('Choose the idea that fits each example. Four correct answers pass. Blank answers count as missed.')+items.slice(0,5).map((a,i)=>{
 let opts=shuffled([a,...shuffled(items.filter(b=>a!==b),seed+i).slice(0,2)],seed+17*i)
 return box('<h3>Question '+(i+1)+'</h3><p>'+a[2]+'</p>'+opts.map(b=>`<label class="option"><input type="radio" name="gate${i}" value="${b===a?1:0}" ${done?'disabled':''}> ${b[0]}</label>`).join('')+(done?note((S['hits'+k]?.[i]?'✓ ':'Review · ')+a[0]+' — '+a[1]+ ' '+link('day/'+a[3],'Day '+a[3])):''))}).join('')+(done?note(S['grade'+k]+'/5 · '+(gateOK(k)?'Passed':'Repeat this level before continuing'),!gateOK(k)):offer('grade:'+k,'Score my gate'))+
 (gateOK(k)?link(k===11?'portfolio':'day/'+(end(k)+1),'Continue →',''):row(link('day/'+group(k)[0],'Repeat level')+(done?offer('retry:'+k,'New attempt'):''))+tease('Override for now',field('why'+k,'Why advance?','This is not a pass.',2)+offer('override:'+k,'Override and add to debt list')))+'</div>'}
const early=[
'calculator opened|file copied|administrator account used|editor started|receipt removed',
'booking unavailable|lookup failed|unrecognised mailbox opened|server did not answer|price changed',
'address reused|unexpected gateway|lease expired|new local device|unknown address',
'connection denied|port 443 closed|web request failed|name lookup failed|unavailable reply',
'failed sign-in|local group change|account created|registry change|new process',
'interactive service use|unusual ticket request|unfamiliar device|multiple rejected sign-ins|cloud permission granted',
'private file shared|unauthorised edit|service interrupted|unreviewed release|unexpected administrator',
'file fingerprint changed|signature rejected|certificate expired|unencrypted connection|unverified update',
'password spray pattern|new login after failures|unexpected software|reported fake invoice|unusual service ticket volume',
'unusual DNS answer|server file changed|high request volume|unexpected data read|unplanned dependency change']
const outcomes=['True positive','False positive','Benign true positive','Need more data'],org=['Lakeview PG','Deccan Couriers','Blue Loom Textiles','Riverbend Clinic','Amber Hosting','Harbour College','Copper Payments','Mango Kitchens']
const dayQ=d=>queue.map((a,i)=>a[0]===d?i+1:0).filter(Boolean)
const submitted=()=>count('submit',260),now=()=>Date.now()
function ticket(i){
 let [d,idx,y,ref,company,form]=queue[i-1],simple=d<=10,[cat,title,src,metric,th,alt,owner]=rule[idx],spot=['PC','Node','Site','Team'][form]+'-'+(ref%91+1),t=ref%60,stamp=j=>z(8+Math.floor((t+j)/60))+':'+z((t+j)%60),delta=ref%3,normal=y===1?th-1:th+delta
 if(simple){title=early[d-1].split('|')[(i-1)%5];cat='Guided';owner='duty supervisor';src='Activity register';metric=title;th=1;normal=y===1?0:1;alt='supervised practice'}
 if(d===30){let [title,answer,criterion,lines,action,owner]=dataLab.final[i-241]
 return {d,y:+answer,title,summary:org[company]+' · Independent shift',rule:criterion,lines:lines.split(';').map((x,j)=>'R'+(j+1)+'  '+x),action,owner,alt:''}}
 let action=['A second reviewer confirmed actual harmful activity on this asset.','The corrected record belongs to a different case. The alert used the wrong count.','The approval ID covers the same time, asset and action.','The source is incomplete. Request the missing records before deciding.'][y]
 let verified=[
 ['Owner rejects this activity. Independent review links it to a confirmed incident.','Independent audit and team lead confirm misuse in this window.','Business lead identifies the action as part of a verified security breach.','Review team confirms an unauthorised action with business impact.'],
 ['The input was replayed. Use distinct original records.','Two devices were merged under one label. Recount for this device.','The dashboard used a previous window. Examine current source totals.','The converted record has a field mapping error. Trust raw records.'],
 ['Scope matches signed change T','Approved exercise within window CH','Owner confirms business exception EX','Authorised maintenance record M'],
 ['Collection ended before the check.','Owner unavailable. Approval register incomplete.','Source has a time gap across the event.','The event refers to two different devices. Missing original.']
 ][y][(form+delta)%4]+(y===2?ref+' • '+spot+' • action verified': '')
 let format=(v,msg)=>simple?spot+' / '+msg+' / count '+v:[JSON.stringify({asset:spot,value:v,record:msg}),`host=${spot} count=${v} note="${msg}"`,[spot,v,msg].join(' , '),'<Event device="'+spot+'" count="'+v+'">'+msg+'</Event>'][form]
 let lines=[stamp(0)+' A1 '+format(th+delta,'alert • '+title),stamp(1)+' B2 '+format(y===3?'unknown':normal,'checked source • '+metric),stamp(2)+' C3 '+verified]
 if(!simple)lines.splice(1,0,stamp(0)+' N4 '+format(th+8,'unrelated prior shift, outside window'))
 let pri=y===0?2:y===3?3:4
 return {d,y,title,summary:org[company]+' · '+cat+' · '+spot,src,owner,rule:simple?'Check whether the reported action happened and whether it was allowed.':metric+' ≥ '+th+' for this asset in the current review window.',lines,action,alt,pri}
}
function stamp(ms){return Math.floor(ms/3600000)+'h '+z(Math.floor(ms/60000)%60)+'m '+z(Math.floor(ms/1000)%60)+'s'}
function activeTime(d){return (S['spent'+d]||0)+(S['start'+d]?Math.max(0,now()-S['start'+d]):0)}
function examScore(){return dayQ(30).filter(i=>S['submit'+i]&&+S['answer'+i]===queue[i-1][2]&&S['elapsed'+i]<=7200000).length}
function timing(d){let elapsed=activeTime(d),left=(d===30?7200000:14400000)-elapsed
return d===30?(S.finished?'Submitted':left<=0?'Time expired':stamp(left)+' left'):stamp(elapsed)+' / 4h '+(S['start'+d]?'active':'paused')}
function queueView(d,j){
 let list=dayQ(d),i=list[num(j,0,list.length-1)],c=ticket(i),closed=S['submit'+i],final=d===30,shift=d===28||d===29,graded=final?S.finished:closed,
 timer=shift||final?'<div class="clock between"><strong data-time="'+d+'">'+timing(d)+'</strong>'+(final?(S.finished?'':S.start30?offer('finish','Submit final queue'):offer('begin:30','Start two-hour exam')):offer('begin:'+d,S['start'+d]?'Pause shift':'Start / resume shift'))+'</div>':''
 let start=(!final&&!shift)||S['start'+d]||S.finished&&final
 let head='<div class="between">'+tag('Simulation · Day '+d)+choose('jumpQueue',course.map((a,i)=>'Day '+(i+1)+' · '+dayQ(i+1).length+' tickets'),d-1)+'</div><h2>'+(final?'Final triage':shift?'Shift '+(d===28?'A':'B'):'Investigation queue')+'</h2>'+timer+
 (shift?note('Ten cases per half. Timers run until paused, even if you leave this view. Pause outside active work. Exercise deadlines are measured from first opening. Complete the handover and escalation in '+link('proof/10','Item 10')):'')+
 (final?note('20 decisions. Give one paragraph with evidence IDs and an owner for each. The two-hour clock cannot be paused. Only submissions within time count. Finish to see the key.'):'')
 if(final&&S.finished)head+=note('In-time correct decisions · '+examScore()+'/20. '+(examScore()>=17?'Target reached.':'Target 17. Review before a retake.'))+offer('retake','Archive this attempt and reset exam')
 if(!start)return head+note('Start when ready. The cases will appear here.')
 if(!S['opened'+i]&&shift){S['opened'+i]=Math.max(1,activeTime(d));save()}
 let due=shift?'<p id="due" data-i="'+i+'">'+sla(i)+'</p>':''
 return head+(shift?tease('Handover and escalation notes',shiftnotes()):'')+'<div class="rail">'+list.map((x,k)=>'<a class="'+(i===x?'current':S['submit'+x]?'solved':'')+'" href="#queue/'+d+'/'+k+'">'+(S['submit'+x]?'✓ ':'')+z(k+1)+'</a>').join('')+'</div>'+
 box(tag('Ticket '+String(i).padStart(3,'0')+' · '+c.summary)+'<h2>'+c.title+'</h2><p>'+c.rule+'</p>'+due+pre(c.lines.join('\n'))+
 (d<=10?tease('Plain English decision guide','A warning is a claim to check. True positive means the harmful event was confirmed. False positive means the warning got the facts wrong. Benign true positive means the activity was real and allowed. Need more data means the evidence cannot settle the question. A1 is the warning, B2 is the checked record and C3 adds context. Read the rule as “at least”.'):'')+
 (closed?'<p><b>Your decision</b> · '+outcomes[S['answer'+i]]+'</p>'+pre(S['reason'+i]):!graded?'<h3>What do the records establish?</h3>'+outcomes.map((a,k)=>`<label class="option"><input type="radio" name="answer" value="${k}" ${S['answer'+i]===k?'checked':''} data-answer="${i}"> ${a}</label>`).join('')+field('reason'+i,'Your decision note','State the relevant row IDs, scope, competing explanation and who checks next. '+(final?'At least 80 characters.':'At least 24 characters.'))+offer('submit:'+i,'Submit decision'):'Unanswered')+
 (graded?note('<b>'+outcomes[c.y]+'</b> · '+c.action+' '+(c.alt&&d>10?'Also test this possible explanation — '+c.alt+'. ':'')+'Verify with '+c.owner+'. '+(closed&&S['answer'+i]===c.y?'Decision correct.':'Review your evidence.'),!closed||S['answer'+i]!==c.y):'')+
 '<p class="sub">The decision is scored automatically. Explanation quality needs human review. Never use real records.</p>'+row(link('day/'+d+'/1','Review lesson')+link('policy','Shift policy')+(j<list.length-1?link('queue/'+d+'/'+(+j+1),'Next ticket →',''):link('day/'+d+'/3','Handover →',''))))
}
function sla(i){let d=queue[i-1][0],goal=[15,30,240,240][i%4],ms=goal*60000-((S['elapsed'+i]??activeTime(d))-(S['opened'+i]||0));return 'Assigned first update target '+goal+' min · '+(S['submit'+i]?'Recorded ':'')+(ms<0?'late by ':'remaining ')+stamp(Math.abs(ms))}
function ruleTable(filter=''){return table(['Trigger','Source & context','Practice rule','Alternative','Response'],rule.map(([cat,t,s,m,v,a,o],i)=>[i+1+'. '+t,cat+' · '+s,m+' ≥ '+v,a,'Check originals, verify exception with '+o+'. Escalate disputed scope.']).filter(r=>r.join(' ').toLowerCase().includes(filter.toLowerCase())))}
function library(){
return '<h1>Defence library</h1>'+row(link('rules','100 detection scenarios')+link('tools','Workshops')+link('policy','Shift policy')+link('cases','Case files')+link('glossary','Glossary'))+'<h2>Read an alert from four angles</h2>'+note('Defensive observations only. A clue can have an innocent explanation. Verify source coverage and approvals before taking action.')+
 [...new Set(refData.defence.map(x=>x[0]))].map(cat=>'<h2>'+cat+'</h2>'+refData.defence.filter(x=>x[0]===cat).map(([,name,...a])=>tease(name,a.map((x,i)=>tag(['What happens','Visible evidence','How to check','Prevention and response'][i])+'<p>'+x+'</p>').join(''))).join('')).join('')+sourceLinks(['r9.0','r12.0','r13.0','r23.0'])}
function rulesPage(){return '<h1>100 detection scenarios</h1>'+note('The numbers are teaching defaults, not production baselines. Group by one actor or affected object over ten minutes unless the measure specifies elapsed time, days or a comparison period. Use unique records. Compare with a normal period of the same length. Verify before escalating.')+'<input id="ruleSearch" type="search" placeholder="Search the table…" aria-label="Search rules"><div id="rulesTable">'+ruleTable()+'</div>'}
function queryDesk(i,lang=0){
 let a=qs[i]
 return '<h1>Query desk</h1>'+row(link('tools/2','Splunk setup')+link('tools/3','Sentinel setup')+link('bench','Rule bench')+link('proof/4','Exam evidence'))+
 note('Write from a blank editor. Each exercise uses a ten-minute practice window. The references are teaching examples. Run them in an authorised compatible console to verify syntax and results. No vendor query runs in this browser. For an executable comparison download training.csv and practice.py into the same folder. Run py -3 practice.py on Windows or python3 practice.py on Linux or macOS. Choose 1 to 15 and compare the SQLite result with your prediction.')+
 box(row(choose('queryNo',qs.map((x,j)=>(j+1)+' · '+x[0]),i)+link('query/'+i+'/0','SPL',lang?'lite':'active')+link('query/'+i+'/1','KQL',lang?'active':'lite'))+
 '<h2>'+a[1]+'</h2><p>Fields in training.csv and Training</p>'+pre(dataLab.training.split('\n')[0])+'<p>ts is seconds since 1 January 1970 UTC. Code, bytes, port and ts are numeric. Each supplied row is unique. The file contains a single window.</p>'+field('q'+lang+'_'+i,lang?'Your KQL':'Your SPL','Type here before opening the key.',6)+
 tease('Compare with a reference',pre(a[2+lang])+'<p>'+a[4]+'</p><p>Expected on the sample — '+['a has 5','gw1 has 3 distinct accounts','a has 2 countries','j added to Admins','a launched the demo path','j has 52,000,000 bytes','B is missing','a has success after a failure','j made one change','web has one block','gw1 has two distinct ports','M14 has two recipients','PC2','two build7 changes','the first minute has five failures'][i]+'.</p>')+
 check('verified'+lang+'_'+i,'I checked the logic and can explain the limitation.')+
 row(offer('download:training','Download training.csv')+offer('download:practice','Download local query lab')+link('query/'+((i+1)%15)+'/'+lang,'Next scenario →'))+
 tease('KQL inline table · prepend to one answer',pre(dataLab.kql)))+
 box('<h2>Explore the raw data</h2>'+choose('dataset',['Training • 15 scenarios','Original • 104 events','Queue • 260 tickets'],0)+' <input id="searchEvents" placeholder="Search or field=value" aria-label="Filter records"> <select id="by" aria-label="Group counts"></select><div id="rows"></div>')}
function filterLogs(reset=false){
 let v=+$('dataset').value,[cols,...rr]=v===2?[['id','day','company','record'],...queue.flatMap(([d],j)=>d===30&&!S.finished?[]:ticket(j+1).lines.map(l=>[String(j+1),String(d),ticket(j+1).summary,l]))]:(v?dataLab.csv:dataLab.training).trim().split(/\r?\n/).map(x=>x.split(','))
 if(reset)$('by').innerHTML=['No grouping',...cols].map((x,j)=>'<option value="'+(j-1)+'">'+x+'</option>').join('')
 let g=+$('by').value,words=$('searchEvents').value.trim().toLowerCase().split(/\s+/)
 rr=rr.filter(r=>words.every(w=>{let [k,val]=w.split('=');return val===undefined?r.join(' ').toLowerCase().includes(k):r[cols.indexOf(k)]?.toLowerCase()===val}))
 let n=rr.length
 if(g>=0){let m=new Map;for(let r of rr)m.set(r[g],(m.get(r[g])||0)+1);rr=[...m];cols=[cols[g],'Count']}
 $('rows').innerHTML='<p>'+n+' matching rows'+(v===2?' · exam cases hidden until submitted':'')+'</p>'+table(cols,rr.map(r=>r.map(h)))}
function bench(){return '<h1>Rule bench</h1>'+note('Local replay. Count distinct event IDs per account over five minutes. Fire at the selected threshold. Change one setting at a time. Save the evidence below.')+box('<label>Threshold <input type="number" id="threshold" min="1" max="6" value="3"></label>'+check('dedup','Remove duplicate IDs')+check('except','Exclude only authorised test T7 within its signed window')+'<div id="results"></div>'+field('benchNote','Results and deployment plan','Write the changed condition, failing fixture, observed counts, reviewer and rollback.')+tease('Reference rule logic',pre('index=training result=fail | stats dc(eventId) as attempts by asset | where attempts>=3\nTraining | where result=="fail" | summarize by asset,eventId | summarize attempts=count() by asset | where attempts>=3')+'Apply a five-minute window before grouping. These templates require an eventId mapping that the small training export lacks. The separate replay above uses IDs. Add a validated exception with an expiry before promotion.')+link('proof/6','Save exam evidence'))}
function replay(){
 let th=num($('threshold').value,1,6)
 let tests=[['Positive','a1 a2 a3',true],['Below threshold','a1 a2',false],['Two accounts','a1 a2 b1',false],['Duplicate','a1 a1 a1',false],['Approved T7','a1 a2 a3',false],['Expired T7','a1 a2 a3',true]]
 $('results').innerHTML=table(['Case','Event IDs by user','Expected','Observed','Result'],tests.map(([t,x,e],i)=>{let ids=x.split(' ');if(S.dedup)ids=[...new Set(ids)];let actual=['a','b'].some(k=>ids.filter(v=>v.startsWith(k)).length>=th)&&!(S.except&&i===4);return[t,x,e?'Alert':'Quiet',actual?'Alert':'Quiet',e===actual?'✓ Pass':'Review']}))
}
const ext=(url,label)=>'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(label)+' ↗</a>'
function sourceLinks(ids){return '<div class="row sub">'+ids.map(id=>ext(market.srcs[id],sourceNames[id])).join(' · ')+'</div>'}
function toolsView(j){
 let a=handbooks[j]
 return '<div class="narrow">'+tag('Resources · read on this site')+'<h1>'+a[0]+'</h1>'+row(choose('guide',handbooks.map(x=>x[0]),j)+link('day/'+(S.last||1)+'/'+(S['step'+S.last]||0),'Return to lesson'))+
 (j!==5?box(tag('Practice files · no signup')+row(['events','lab','cap','training'].map((x,i)=>offer('download:'+x,['events.csv','lab.py','lesson-handshake.pcap','training.csv'][i])).join(''))+'<small>Save in the same folder. Use events.csv for Python and training.csv for the 15 query pairs.</small>'):'')+
 box(a.slice(1).map((x,i)=>x.startsWith('~')?pre(x.slice(1)):i===0?note(x,j===3):'<p>'+h(x)+'</p>').join(''))+
 (j===0?box('<h3>Hash bench</h3>Enter fictional text. Add one letter and compare the fingerprints.<input id="hashInput" value="paid" aria-label="Hash input">'+offer('hash','Calculate SHA-256')+'<div id="hashOut"></div>'+ext('https://www.python.org/downloads/','Python downloads')):'')+
 (j===1?ext('https://www.wireshark.org/download.html','Wireshark downloads'):'')+sourceLinks([['r13.0','r23.0','z3.0'],['z11.0','r11.0'],['v4','z2.1','r17.0','z13.0','z0.0'],['v1','v2','r3.0','v12','v13','r18.0','r2.1','r7.0','z4.0'],['r12.0','r15.0'],['r10.1'],Object.keys(sourceNames)][j])+'</div>'
}
function marketView(){
 const {jobs,tags,starters}=market
 const loc={B:'Bengaluru',P:'Pune',H:'Hyderabad',R:'Remote India'}
 return tag('Job research · 15 December 2026')+'<h1>Market requirements</h1>'+note(''+jobs.length+' recent role descriptions across Hyderabad, Bengaluru, Pune and remote India. Every row was checked on 15 December 2026. Window sought: 15 September–15 December. Company dates are in 2026. Job board ages are relative to the retrieved snapshot, whose crawl age is shown separately. Relative dates are approximate. A visible listing does not guarantee an active vacancy.')+
 '<div class="split">'+box('<h2>What an L1 owns</h2>Check the source and customer, acknowledge the alert, preserve evidence, run approved checks and escalate within the agreed time. Hand over unresolved actions.')+box('<h2>What a 3–4 year analyst can own</h2>Lead the investigation, check conflicting sources, scope impact, propose containment, tune a rule, test a hunt, coach L1 and defend the record in an audit. Follow approval boundaries. Employer levels vary.')+'</div>'+
 box('<h2>Skill frequency and lesson map</h2><p>Each row counts listings mentioning that term or a grouped synonym at least once in the role description or skills section. Recruitment notices, recommended jobs and generic site footers are excluded. Tools and responsibilities overlap. A missing mention is not a missing requirement. This is a convenience sample. One company may have multiple positions.</p>'+table(['Skill group','Mentions','Training'],tags.map(([name,d],i)=>[name,jobs.filter(x=>x[7].includes(i)).length,link('day/'+d+'/1','Day '+d)]).sort((a,b)=>b[1]-a[1])))+
 box('<h2>Read the listings</h2>'+table(['Company and source','Place','Years','Date or age shown','Observed skills and lab days'],jobs.map(([co,title,l,yrs,date,url,crawl,ids])=>['<b>'+h(co)+'</b><br>'+ext(url,title),loc[l],yrs,date+(/Nov|Dec/.test(date)?' 2026':'<br><small>Snapshot '+h(crawl)+'</small>'),ids.map(i=>'<a href="#day/'+tags[i][1]+'/1">'+tags[i][0]+' · '+tags[i][1]+'</a>').join(', ')])))+
 box('<h2>Beyond the institute outline</h2><p>Added Linux and evidence capture on Days 5–6, comparison platforms on Day 16, cloud app and identity review on Day 19, Sigma, YARA and Git on Day 23, AWS and container investigation on Day 25, automation and vulnerability prioritisation on Day 26 and mentoring and compliance on Day 27. See the interview and certification plan on Days 28–30.</p>'+link('tools/6','Costs, certifications and official sources'))+
 tease('Five other listings excluded after rechecking',table(['Listing','Removal notice'],(market.closed||[]).map(([co,when,url])=>[ext(url,co),when])))+box('<h2>Check of the 16 supplied links</h2><p>Expired, undated or inaccessible pages are not counted as recent openings. A separate matching board listing is identified where found.</p>'+table(['Link','Status seen on 15 Dec 2026'],starters.map(([a,b,u])=>[ext(u,a),b])))}
const exams=[
['Triage 20 mixed alerts','Start the timed queue. Write one paragraph per ticket. At least 17 correct within 120 minutes. Record a missed assumption and how you would fix it.',30],
['Investigate M14','Include trusted header results, delivery scope, click, recorded URL and file observations, approval for mailbox cleanup and scoped blocking, verification and final report.',18],
['Compromised identity','Correlate or qualify Entra, Security 4624 and forwarding evidence. Request recovery and check persistence and follow-up actions.',18],
['Write 15 SPL and 15 KQL searches','Complete both editors and tick each logic review. Explain windows, duplicates, missing hosts and at least one query you had to correct. Note what you actually ran.',14],
['Explain Splunk','Sketch source → forwarder → indexer → search head and cluster roles. Include bucket lifecycle, licence arithmetic and diagnosis of FW2.',13],
['Build two rules','Record one Splunk correlation and one Sentinel scheduled design. Provide timing, fields, grouping, positive and negative fixtures, noise, retest and rollback. State replay or vendor console.',23],
['Read a process tree','Trace both endpoints. State what ran, business impact, isolation request, approver and verification.',17],
['Hunt with ATT&CK','Hypothesis, technique rationale, search, time, evidence for and against, gaps, follow-up and report.',22],
['Lead the P1','Write the opening call, UTC timeline, containment request, owner, two updates, recovery test and post-incident review.',24],
['Work an eight-hour shift','Run four active hours in each half. Complete 20 shift decisions, record late work, escalation email, ownership and two handovers.',29],
['Review the junior ticket','Correct four unsupported claims, write the new ticket and give one coaching question.',27],
['Write operational documents','Include an SOP, escalation matrix, monthly report, detection and recovery clocks and false-positive rate with the correct denominator.',12],
['Review a firewall change','Use rule IDs and fields. Explain ordering, implicit deny, risky change, proposed correction, owner, tests and rollback.',20],
['Investigate cloud and containers','Distinguish AWS finding and API record, Azure management and data evidence, Docker and Kubernetes scope and approval.',25],
['Verify AI work','Save a safe prompt, real generated response, unsupported claim, correction with evidence and tested rule including a negative case. A supplied draft is rehearsal only.',26],
['Interview and profile readiness','Complete the 40-question mock with at least 32 acceptable answers. Finish private drafts for all three profiles and state the limits of your practice.',29]]
function completedProof(i){
 if(!S['ok'+i]||!good('e'+i,80))return false
 if(i===1)return S.finished&&examScore()>=17&&dayQ(30).every(x=>S['submit'+x]&&S['elapsed'+x]<=7200000)
 if(i===4)return [0,1].every(l=>qs.every((_,k)=>good('q'+l+'_'+k,12)&&S['verified'+l+'_'+k]))
 if(i===10)return [28,29].every(d=>activeTime(d)>=14400000&&dayQ(d).every(x=>S['submit'+x])&&good('hand'+d))&&good('email')
 if(i===16)return S.mockDone&&mockScore()>=32&&['resume','linkedin','naukri'].every(a=>good(a))
 return true}
const passed=()=>range(16).filter(x=>completedProof(x+1)).length
function portfolio(){
 let n=passed()
 return tag('Portfolio assessment')+'<h1>Day 30 evidence</h1>'+metrics([[n,'Supported items',16],[examScore(),'Timed decisions',20],[mockScore(),'Interview self-score',40],[range(12).filter(gateOK).length,'Gate tests',12]])+note((n>=13?'Overall self-review target met.':'Target 13 of 16 items.')+' Use only completed work. Scores for reports, query quality and interviews are self-assessed. Passing this review does not verify employment or live tool access. Gate overrides are reported separately.')+row(link('debt','Debt list')+link('mock','Interview')+link('settings','Export progress'))+exams.map(([a,b,d],j)=>`<a href="#proof/${j+1}" class="unit"><div class="between"><b>${z(j+1)} · ${a}</b><span class="pill ${completedProof(j+1)?'':'warm'}">${completedProof(j+1)?'Reviewed':good('e'+(j+1))?'Draft':'Open'} · Day ${d}</span></div></a>`).join('')}
function proof(i){
 let [a,b,d]=exams[i-1]
 return '<div class="narrow">'+tag('Exam item '+i+' of 16')+'<h1>'+a+'</h1>'+note(b)+row(link('portfolio','All items')+link('day/'+d+'/1','Day '+d+' lab')+({1:link('queue/30','Start exam'),4:link('query','Query desk'),6:link('bench','Rule bench'),10:link('queue/28','Shift A')+link('queue/29','Shift B'),16:link('mock','Mock interview')}[i]||''))+
 (i===10?shiftnotes():i===16?profiles():'')+tease('Review your saved Day '+d+' lab and handover',pre([S['lab'+d],S['rep'+d],i===6?S.benchNote:''].filter(Boolean).join('\n')||'No draft yet.'))+
 box(field('e'+i,'Evidence and reasoning','Write at least 80 characters. Include actual results, limitations, proof references and what remains unverified.',10)+check('ok'+i,'I checked every requirement listed above and can demonstrate it.')+'<div id="proofStatus">'+proofStatus(i)+'</div>'+offer('downloadProof:'+i,'Export this note'))+'</div>'}
function proofStatus(i){return note(completedProof(i)?'✓ Marked as reviewed with evidence.':'Open. Check your note length and any required timers, drafts or completed practice.',!completedProof(i))}
function shiftnotes(){return box([28,29].map(d=>field('hand'+d,'Shift '+(d===28?'A':'B')+' · '+stamp(activeTime(d)),'Pending risk, missed deadlines, next owner, next UTC check and confirmation')).join('')+field('email','Escalation email draft','Subject, verified impact, evidence, requested decision, owner, deadline. Training only.'))}
function profiles(){return box(note('Use fictional or redacted profile drafts here. Enter only verified experience, lab activities and actual hours. Nothing is posted.')+field('resume','Resume draft','Headline • genuine employment history • independent lab projects • evidence')+field('linkedin','LinkedIn draft','Headline • About • one actual project • training focus')+field('naukri','Naukri draft','Headline • dates to verify • production skills • simulated lab tools'))}
function debts(){
 let a=[],limit=Math.max(0,S.last||0,...range(30).filter(i=>S['done'+(i+1)]).map(i=>i+1))
 for(let d=1;d<=limit;d++){
 if(S['debt'+d]?.trim()&&!S['cleared'+d])a.push(['Day '+d+' · '+h(S['debt'+d]),'day/'+d+'/3',d])
 if(!good('rep'+d))a.push(['Day '+d+' · handover pending','day/'+d+'/3']);if(!S['done'+d])a.push(['Day '+d+' · review pending','day/'+d+'/3'])
 if(!good('lab'+d))a.push(['Day '+d+' · lab record missing','day/'+d+'/1'])
 let j=dayQ(d).findIndex(i=>!S['submit'+i]);if(j!==-1)a.push(['Day '+d+' · incomplete queue','queue/'+d+'/'+j])
 }
 levels.forEach((l,i)=>{if(!gateOK(i)&&(S['over'+i]||S['grade'+i]!=null||end(i)<=limit))a.push(['Level '+i+' · '+(S['over'+i]?'override':'gate pending'),'gate/'+i])})
 if(S.extra?.trim())a.push(['Deferred · '+h(S.extra),'debt'])
 if(limit>=28)exams.forEach(([x],k)=>{if(!completedProof(k+1))a.push(['Evidence · '+x,'proof/'+(k+1)])})
 return a}
function debtView(){
 return '<h1>Debt list</h1>'+note('Use the last 30 minutes on Days 28, 29 and 30 to retest the highest-risk gap first. Correct work clears automatic items. Keep unresolved work visible after Day 30. Opening a later lesson adds earlier missing records.')+field('extra','Additional task or unavailable tool','List any deferred vendor setup and its next practice date.')+
 (debts().map(([a,b,d],i)=>box(tag('Review on Day '+(28+i%3))+'<p>'+a+'</p>'+row(link(b,'Open task')+(d?offer('resolve:'+d,'I completed this task'):'')))).join('')||note('No automatically tracked items are overdue yet.'))}
function mockIds(){return shuffled(range(Q.length),1048+(S.round||0)).slice(0,40)}
function mockScore(){return mockIds().filter(i=>S['mark'+i]&&good('mock'+i,15)).length}
function interview(mode='bank',page=0){
 let ids=mode==='exam'?mockIds():range(Q.length).slice(page*20,page*20+20)
 return '<div class="narrow">'+tag(Q.length+' interview prompts with keys')+'<h1>Interview practice</h1>'+row(link('mock','Question bank')+link('mock/exam','40-question mock')+link('proof/16','Career drafts'))+
 (mode==='exam'?note('Allow 80 minutes. Answer aloud and record the main points. Keys unlock after all 40 responses have at least 15 characters. Self-score only answers with a correct concept and defensible example. Target 32/40.')+'<div id="mockStatus" class="caps">Self-score '+mockScore()+' / 40</div>':
 '<p>Practise the explanation first, then a real example. Each page has up to 20 prompts.</p>'+choose('qPage',range(Math.ceil(Q.length/20)).map(i=>'Questions '+(i*20+1)+'–'+Math.min(Q.length,(i+1)*20)),page))+
 ids.map((i,j)=>{let [a,b,d]=Q[i];return mode==='exam'?box(tag('Question '+(j+1))+(S.mockDone?'<h3>'+h(a)+'</h3>'+pre(S['mock'+i])+note(h(b))+check('mark'+i,'My answer matches the key in substance'):field('mock'+i,a,'Record your reasoning.',3))):tease((i+1)+'. '+h(a),'<p>'+h(b)+'</p>'+link('day/'+d,'Review lesson'))}).join('')+(mode==='exam'?(S.mockDone?row(offer('newMock','Archive and start a new mock')+link('portfolio','Review score')):offer('scoreMock','Unlock answer keys')):page*20+20<Q.length?link('mock/bank/'+(page+1),'Next questions →'): '')+'</div>'}
function backup(){return '<h1>Keep your evidence</h1>'+note('The site is public. Your entries stay in this browser profile and do not automatically sync. Export to a private folder before clearing data or moving to another device. Do not enter real secrets, incident records or personal data.')+
 box(row(offer('download:backup','Export progress JSON')+offer('download:report','Export readable notes'))+'<p>Restore only your own files. Import replaces this course’s current local work after confirmation. The previous course uses separate storage.</p><input id="restore" type="file" accept=".json" aria-label="Restore a backup">')+
 box(field('hours','Actual study log','Date, start, end, breaks and activity. Report time you really worked, not the proposed schedule.')+link('debt','See debt'))}
const getPath=()=>location.hash.slice(1).split('/')
function render(){
 let [p='home',x,y]=getPath();if(!p)p='home'
 if(p==='day'&&x&&+x>0&&+x<=30&&y===undefined)y='0'
 let d=num(x||S.last||1,1,30),j=num(y,0,dayQ(d).length-1)
 $('nav').innerHTML=nav.map(([a,b])=>'<a class="'+(p===a||a==='home'&&p==='day'?'on':'')+'" href="#'+a+'">'+b+'</a>').join('')
 let views={home,day:()=>lesson(d,num(y,0,3)),queue:()=>{let k=blocked(course[d-1].l);return k===undefined?'<div class="narrow">'+queueView(d,j)+'</div>':locked(k)},gate:()=>gate(num(x,0,11)),tools:()=>toolsView(num(x,0,6)),policy:()=>toolsView(5),library,drills:rulesPage,rules:rulesPage,query:()=>queryDesk(num(x,0,14),num(y,0,1)),bench,market:marketView,settings:backup,portfolio,proof:()=>proof(num(x,1,16)),mock:()=>interview(x==='exam'?'exam':'bank',num(y,0,Math.ceil(Q.length/20)-1)),debt:debtView,cases:()=>'<h1>Recorded case files</h1>'+Object.keys(pack).map(packet).join(''),glossary:()=>'<h1>Glossary</h1>'+all.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(([a,b,c,d])=>tease(a,'<p>'+h(b)+'</p><p>'+h(c)+'</p>'+link('day/'+d,'Day '+d))).join('')}
 app.innerHTML=Object.hasOwn(views,p)?views[p]():home()
 $('meter').textContent=nDays()+' / 30 days'
 if(p==='query')filterLogs(true)
 if(p==='bench')replay()
 document.title=(app.querySelector('h1,h2')?.textContent||'Study desk')+' · Shift Academy'
 scrollTo(0,0)
}
function download(file,v){let a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(new Blob([v],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function archive(kind,keys){S.history??=[];S.history.push({kind,at:now(),values:Object.fromEntries(keys.map(k=>[k,S[k]]))});for(let k of keys)delete S[k]}
app.addEventListener('input',e=>{
 let el=e.target,k=el.dataset.key
 if(k){S[k]=el.type==='checkbox'?el.checked:el.value;if(k.startsWith('debt'))S['cleared'+k.slice(4)]=false;save();$('meter').textContent=nDays()+' / 30 days'}
 if(el.dataset.answer!==undefined){S['answer'+el.dataset.answer]=+el.value;save()}
 if(el.id==='find')$('paths').innerHTML=paths(el.value)
 if(el.id==='ruleSearch')$('rulesTable').innerHTML=ruleTable(el.value)
 if(['searchEvents','by','dataset'].includes(el.id))filterLogs(el.id==='dataset')
 if($('results'))replay()
 if($('proofStatus'))$('proofStatus').innerHTML=proofStatus(num(getPath()[1],1,16))
 if(k?.startsWith('mark')){$('mockStatus').textContent='Self-score '+mockScore()+' / 40'}
})
app.addEventListener('change',async e=>{
 let el=e.target,v=+el.value
 if(el.id==='guide')navTo('tools/'+v)
 if(el.id==='queryNo')navTo('query/'+v+'/'+num(getPath()[2],0,1))
 if(el.id==='jumpQueue')navTo('queue/'+(v+1)+'/0')
 if(el.id==='qPage')navTo('mock/bank/'+v)
 if(el.id==='restore'&&el.files[0]){
  try{let f=JSON.parse(await el.files[0].text());if(f.format!=='shift30'||!f.state||Array.isArray(f.state)||typeof f.state!=='object')throw Error()
  for(let [k,v] of Object.entries(f.state)){if(!/^[a-zA-Z][\w]*$/.test(k)||['constructor','prototype'].includes(k)||k!=='history'&&!k.startsWith('hits')&&!['string','boolean','number'].includes(typeof v)||/^(step|answer|grade|start|elapsed|spent|last|tries|round|opened)/.test(k)&&typeof v!=='number')throw Error()}
  if(confirm('Replace current course work with this backup?')){S=f.state;save();navTo('home')}}catch{alert('Choose a valid Shift Academy 30-day backup.')}}
})
app.addEventListener('click',async e=>{
 let el=e.target.closest('[data-do]');if(!el)return
 let [a,x]=el.dataset.do.split(':'),i=+x
 if(a==='download'){
  let opt={practice:['practice.py',practiceFile],events:['events.csv',dataLab.csv],lab:['lab.py',dataLab.py],training:['training.csv',dataLab.training],cap:['lesson-handshake.pcap',Uint8Array.from(atob(dataLab.cap),c=>c.charCodeAt(0))],backup:['shift30.json',JSON.stringify({format:'shift30',state:S})],report:['shift-notes.txt',Object.entries(S).filter(([,v])=>typeof v==='string').map(([k,v])=>k+'\n'+v).join('\n\n')]}
  return download(...opt[x])}
 if(a==='downloadProof')return download('exam-'+i+'.txt',exams[i-1][0]+'\n'+(S['e'+i]||''))
 if(a==='hash'){let digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode($('hashInput').value));$('hashOut').innerHTML=pre(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''));return}
 if(a==='grade'){let hits=range(5).map(j=>document.querySelector('input[name=gate'+j+']:checked')?.value==='1');S['hits'+i]=hits;S['grade'+i]=hits.filter(Boolean).length;if(gateOK(i))delete S['over'+i]}
 if(a==='retry'){archive('Level '+i,['grade'+i,'hits'+i]);S['tries'+i]=(S['tries'+i]||0)+1}
 if(a==='override'){if(!good('why'+i,5))return alert('Write a short reason first.');S['over'+i]=true}
 if(a==='override'){save();return navTo(i===11?'portfolio':'day/'+(end(i)+1))}
 if(a==='resolve')S['cleared'+i]=true
 if(a==='begin'){if(S['start'+i]&&i!==30){S['spent'+i]=activeTime(i);delete S['start'+i]}else if(!S['start'+i])S['start'+i]=now()}
 if(a==='submit'){
  let d=queue[i-1][0],final=d===30
  if(final&&(S.finished||activeTime(30)>7200000))return alert('Time is up. Submit the final queue to review your result.')
  if(S['answer'+i]==null||!good('reason'+i,final?80:24))return alert('Choose a decision and expand your explanation. Minimum '+(final?80:24)+' characters.')
  S['submit'+i]=true;S['elapsed'+i]=activeTime(d);save()
  if(getPath()[0]==='day')return navTo('queue/'+d+'/'+dayQ(d).indexOf(i))
 }
 if(a==='finish'){if(!confirm('Finish the timed exam? Unanswered tickets count as misses.'))return;S.finished=true;S.spent30=activeTime(30);delete S.start30}
 if(a==='retake'){if(!confirm('Archive the results and repeat these same cases? The retake is revision.'))return;archive('Timed queue',['finished','start30','spent30','ok1',...dayQ(30).flatMap(x=>['submit','elapsed','reason','answer'].map(k=>k+x))])}
 if(a==='scoreMock'){if(mockIds().some(k=>!good('mock'+k,15)))return alert('Finish all 40 answers with at least 15 characters each.');S.mockDone=true}
 if(a==='newMock'){archive('Mock interview',['mockDone','ok16',...mockIds().flatMap(j=>['mock'+j,'mark'+j])]);S.round=(S.round||0)+1}
 save();render()
})
window.addEventListener('hashchange',render)
setInterval(()=>{let t=document.querySelector('[data-time]');if(t)t.textContent=timing(+t.dataset.time);if($('due'))$('due').textContent=sla(+$('due').dataset.i)},1000)
render()
