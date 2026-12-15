'use strict'
const $=id=>document.getElementById(id),app=$('app'),KEY='shift30-v1'
let S={},live=true
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{live=false}
if(!S||typeof S!=='object'||Array.isArray(S)) S={}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{live=false}if(!live)$('storage').textContent='Storage unavailable • export before leaving'}
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const num=(x,min,max)=>Math.min(max,Math.max(min,Math.trunc(Number(x)||0))), range=n=>Array.from({length:n},(_,i)=>i), z=n=>String(n).padStart(2,'0')
const link=(to,label,c='lite')=>`<a class="btn ${c}" href="#${to}">${label}</a>`, row=x=>'<div class="row">'+x+'</div>', box=x=>'<section class="box">'+x+'</section>',tag=x=>'<div class="caps">'+x+'</div>', pre=x=>'<pre>'+h(x)+'</pre>',tease=(a,b)=>'<details><summary>'+a+'</summary>'+b+'</details>',note=(x,w=false)=>'<div class="'+(w?'warn':'call')+'">'+x+'</div>',choose=(id,items,i=0)=>`<select id="${id}" aria-label="${id}">${items.map((x,k)=>'<option value="'+k+'" '+(k==i?'selected':'')+'>'+h(x)+'</option>').join('')}</select>`
function table(a,b){return '<div class="scroll"><table><thead><tr>'+a.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+b.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
const pack=refData.pack,rule=refData.rules,queue=dataLab.queue, qs=refData.qs
function packet(i){let p=pack[i];return p?box(tag('Recorded evidence · UTC · fictional')+'<h3>'+p[0]+'</h3>'+pre(p[1].map((a,k)=>'E'+(k+1)+'  '+a).join('\n'))):''}
const navTo=to=>{if(location.hash==='#'+to)render();else location.hash=to}
function offer(id,label){return `<button data-do="${id}">${label}</button>`}
const hero=`<svg viewBox="0 0 400 340" aria-hidden="true" fill="none"><defs><radialGradient id="haze"><stop stop-color="#a2f8c0" stop-opacity=".25"/><stop offset="1" stop-color="#9df6da" stop-opacity="0"/></radialGradient></defs><circle cx="193" cy="170" r="160" fill="url(#haze)"/><g stroke="#85e7ce" opacity=".38"><circle cx="192" cy="170" r="145" stroke-dasharray="2 6"/><circle cx="192" cy="170" r="117"/><circle cx="192" cy="170" r="86"/><path d="M192 5V335M26 170H360M80 58L304 282M80 282L304 58"/></g><path d="M192 170L302 77A145 145 0 0 1 336 170Z" fill="#94ffdf" opacity=".2"/><path d="M192 170L302 77" stroke="#bff6b9" stroke-width="2"/><g fill="#c0f8b4"><circle cx="277" cy="101" r="7"/><circle cx="106" cy="224" r="6"/><circle cx="275" cy="222" r="4"/></g><path d="M192 103L249 126V172Q249 213 192 241Q135 213 135 172V126Z" fill="#124845" stroke="#aff1c6" stroke-width="3"/><path d="M165 167L185 187L221 148" stroke="#aff1c6" stroke-width="9"/></svg>`
function shuffled(a,seed){a=a.slice();for(let i=a.length-1;i>0;i--){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let j=seed%(i+1);[a[j],a[i]]=[a[i],a[j]]}return a}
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
function ticket(i){
 let [d,idx,y,ref,company,form]=queue[i-1],simple=d<=10,[cat,title,src,metric,th,alt,owner]=rule[idx],spot=['PC','Node','Site','Team'][form]+'-'+(ref%91+1),t=ref%60,stamp=j=>z(8+Math.floor((t+j)/60))+':'+z((t+j)%60),delta=ref%3,normal=y===1?th-1:th+delta
 if(simple){title=early[d-1].split('|')[(i-1)%5];cat='Guided';owner='duty supervisor';src='Activity register';metric=title;th=1;normal=y===1?0:1;alt='supervised practice'}
 if(d===30){let [title,answer,criterion,lines,action,owner]=dataLab.final[i-241]
 return {d,y:+answer,title,summary:org[company]+' · Practice example',rule:criterion,lines:lines.split(';').map((x,j)=>'R'+(j+1)+'  '+x),action,owner,alt:''}}
 let action=['A second reviewer confirmed actual harmful activity on this asset.','The original count for this case is below the warning level. The warning used an incorrect count.','The approved activity matches this device, time and action.','The source is incomplete. Request the missing records before deciding.'][y]
 let verified=[
 ['Owner rejects this activity. Independent review links it to a confirmed incident.','Independent audit and team lead confirm misuse in this window.','Business lead identifies the action as part of a verified security breach.','Review team confirms an unauthorised action with business impact.'],
 ['The input was replayed. Use distinct original records.','Two devices were merged under one label. Recount for this device.','The dashboard used a previous window. Check the original count for this period.','The converted record has a field mapping error. Trust raw records.'],
 ['Scope matches signed change T','Approved exercise within window CH','Owner confirms business exception EX','Authorised maintenance record M'],
 ['Collection ended before the check.','Owner unavailable. Approval register incomplete.','Source has a time gap across the event.','The event refers to two different devices. Missing original.']
 ][y][(form+delta)%4]+(y===2?ref+' • '+spot+' • action verified': '')
 let format=(v,msg)=>simple?spot+' / '+msg+' / count '+v:[JSON.stringify({asset:spot,value:v,record:msg}),`host=${spot} count=${v} note="${msg}"`,[spot,v,msg].join(' , '),'<Event device="'+spot+'" count="'+v+'">'+msg+'</Event>'][form]
 let lines=[stamp(0)+' A1 '+format(th+delta,'alert • '+title),stamp(1)+' B2 '+format(y===3?'unknown':normal,'checked source • '+metric),stamp(2)+' C3 '+verified]
 if(!simple)lines.splice(1,0,stamp(0)+' N4 '+format(th+8,'unrelated prior shift, outside window'))
 let pri=y===0?2:y===3?3:4
 return {d,y,title,summary:org[company]+' · '+cat+' · '+spot,src,owner,rule:simple?'Check whether the reported action happened and whether it was allowed.':metric+' ≥ '+th+' for this asset in the current review window.',lines,action,alt,pri}
}
function filterLogs(reset=false){
 let v=+$('dataset').value,[cols,...rr]=v===2?[['id','day','company','record'],...queue.flatMap(([d],j)=>ticket(j+1).lines.map(l=>[String(j+1),String(d),ticket(j+1).summary,l]))]:(v?dataLab.csv:dataLab.training).trim().split(/\r?\n/).map(x=>x.split(','))
 if(reset)$('by').innerHTML=['No grouping',...cols].map((x,j)=>'<option value="'+(j-1)+'">'+x+'</option>').join('')
 let g=+$('by').value,words=$('searchEvents').value.trim().toLowerCase().split(/\s+/)
 rr=rr.filter(r=>words.every(w=>{let [k,val]=w.split('=');return val===undefined?r.join(' ').toLowerCase().includes(k):r[cols.indexOf(k)]?.toLowerCase()===val}))
 let n=rr.length
 if(g>=0){let m=new Map;for(let r of rr)m.set(r[g],(m.get(r[g])||0)+1);rr=[...m];cols=[cols[g],'Count']}
 $('rows').innerHTML='<p>'+n+' matching rows'+'</p>'+table(cols,rr.map(r=>r.map(h)))}
const ext=(url,label)=>'<a href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+h(label)+' ↗</a>'
function sourceLinks(ids){return '<div class="row sub">'+ids.map(id=>ext(market.srcs[id],sourceNames[id])).join(' · ')+'</div>'}
function download(file,v){let a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(new Blob([v],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const groups=['Start with everyday things','Protect a file or account','Work with a security team','Check a warning','Help others and practise']
const starts=[1,7,11,17,25,31]
const dayNum=()=>num(S.last||1,1,30)
const place=d=>num(S['word'+d],0,course[d-1].c.length-1)
const resume=()=>S.atTry?'try/'+dayNum():'day/'+dayNum()+'/'+place(dayNum())
const seen=()=>course.filter((_,i)=>S['done'+(i+1)]).length
const dest=(d,i=0)=>'day/'+d+'/'+i
const narrow=v=>'<div class="narrow">'+v+'</div>'
const gloss=course.flatMap((a,i)=>a.c.map((c,j)=>({d:i+1,j,c})))
const getPath=()=>location.hash.slice(1).split('/')
const dayTitle=d=>'Day '+d+' · '+course[d-1].title
const pickDay=(d,id)=>choose(id,course.map((a,i)=>dayTitle(i+1)),d-1)
const progress=(i,n)=>'<div class="bar"><i style="width:'+100*i/n+'%"></i></div>'
const back=()=>link(resume(),'← Back to my lesson')
const moreNav=()=>row(back()+link('tools','Tool setup')+link('policy','Shift policy'))
const tile=(to,k,t,s,b)=>`<a class="tile" href="#${to}">${tag(k)}<h3>${h(t)}</h3><div class="sub">${h(s)}</div><span>${b} →</span></a>`
function home(){
 const d=dayNum(),fresh=!S.last,next=seen()===30?1:course.findIndex((_,k)=>!S['done'+(k+1)])+1
 return `<div class="hero">${hero}${tag('Cybersecurity · 30 days')}<h1>${fresh?'Start with your phone.':h(course[d-1].title)}</h1>
 <p>${fresh?'Cybersecurity means keeping your devices, accounts and information safe. Let’s start with one thing you already do.':h(course[d-1].intro)}</p>${row(link(resume(),fresh?'Start Day 1 →':'Continue Day '+d+' →','')+link('glossary','Find a word'))}</div>
 <div class="between welcome"><div><h2>Your lessons</h2><span class="sub">Choose any day. All quizzes are optional and multiple choice.</span></div>${seen()?link(dest(next),seen()===30?'Read again':'First unread day →'):link('try/1','Try the rent calculator')}</div>
 ${tease('How to study at your own pace','<p>Read one idea. Picture the example, then tap <b>Next</b>. At the end, try the three buttons in the activity. For a quiz, just choose an answer to see why it fits. You can move on at any time.</p><p>If you have five hours, try an hour with the words, an hour with examples, two hours exploring the practice tools and an hour revisiting tricky ideas with breaks. On your first day, use your phone’s own Calculator and Files apps. Leave the work tools until later.</p><p>All records are made up. Everything in the browser is free. Use this as practice and describe it as practice.</p>')}
 ${groups.map((name,k)=>`<div class="section-label">${tag('Days '+starts[k]+' – '+(starts[k+1]-1))}<h2>${name}</h2></div><div class="grid">${course.slice(starts[k]-1,starts[k+1]-1).map((a,j)=>{let n=starts[k]+j;return tile(dest(n,place(n)),'Day '+z(n)+(S['done'+n]?' · ✓ Read':''),a.title,a.intro,place(n)&&!S['done'+n]?'Continue':'Open lesson')}).join('')}</div>`).join('')}${moreNav()}`
}
function explanation(c){
 let [,m,b,u,w]=c
 return `<p class="meaning">${h(m)}</p><div class="story"><section><b>Before or without it</b><p>${h(b)}</p></section><section><b>How it works</b><p>${h(u)}</p></section><section><b>Why it helps</b><p>${h(w)}</p></section></div>`
}
function phone(i=0){
 const price=[800,900,0][i],total=7000+price
 const rupees=n=>'₹'+n.toLocaleString('en-IN')
 return '<div class="sum">'+[['Rent',rupees(7000)],['Food',rupees(price)],['Total',rupees(total)]].map(([l,v],k)=>(k?'<span>'+(k===1?'+':'=')+'</span>':'')+'<div><small>'+l+'</small><strong>'+v+'</strong></div>').join('')+'</div>'
}
function lesson(d,j){
 const a=course[d-1],c=a.c[j],n=a.c.length,last=j===n-1
 S.last=d;S['word'+d]=j;S.atTry=false;save()
 let target=last?'try/'+d:dest(d,j+1)
 return narrow(`<div class="between">${tag('Day '+d+' of 30 · Idea '+(j+1)+' of '+n)}<a href="#home">All days</a></div>${progress(j+1,n)}
 <div class="reader-title"><h1>${h(a.title)}</h1>${j===0?'<p>'+h(a.intro)+'</p>':''}</div>
 <article class="box reader"><div class="between">${tag('In simple words')}${typeof window.speechSynthesis==='object'&&typeof window.SpeechSynthesisUtterance==='function'?offer('listen','▷ Listen'):''}</div>
 <div id="passage"><h2>${h(c[0])}</h2>${explanation(c)}</div>${d===1&&j===0?phone():''}<div id="voice" class="sub" role="status"></div>
 <div class="between turn">${link(j?dest(d,j-1):d===1?'home':'try/'+(d-1),'← Back')}${link(target,last?'Try it →':'Next · '+h(a.c[j+1][0])+' →','')}</div></article>
 ${tease('All ideas for Day '+d,a.c.map(([name],i)=>`<a class="unit ${j===i?'here':''}" href="#${dest(d,i)}">${i+1}. ${h(name)}${j===i?' · You are here':''}</a>`).join('')+link('glossary','Find a different word'))}
 ${row(link('try/'+d,'Try it yourself')+link('quiz/'+d,'Quick quiz')+link('tools','Tool setup')+link('policy','Shift policy'))}`)
}
const nextDay=d=>link(d<30?dest(d+1):'home',d<30?'Go to Day '+(d+1)+' →':'All lessons →','')
function activity(d){
 S.last=d;S.atTry=true;save()
 let a=course[d-1],demo=a.demo
 let fill=(d===1?'<div id="bill" aria-live="polite">'+phone()+'</div>':'')+(d===8?'<div id="prints"></div>':'')
 let extra=({4:['tools/1','View the saved packets'],5:['cases','Look at example records'],8:['prints',''],12:['policy','See the shift policy'],13:['tools/2','See how Splunk works'],14:['query','Open the record viewer'],15:['query/0/1','See the KQL example'],16:['query/6','See the missing device example'],17:['cases','See device records'],18:['query/11','See the mail records'],20:['cases','See firewall records'],21:['library','See more clues'],22:['library','See more examples'],23:['bench','Try the warning rule'],24:['queue/30/0','Choose an answer for a case'],25:['cases','See cloud records'],26:['tools/4','See the counting tools'],28:['policy','See the shift policy'],29:['market','Explore jobs in India'],30:['queue/30/0','More practice cases']})[d]
 return narrow(`${tag('Day '+d+' · Try it yourself')}<h1>${h(demo[0])}</h1><p>${h(demo[1])}</p>
 <div class="box">${fill}<div class="demos">${range(3).map(i=>`<button data-do="demo:${i}" aria-pressed="false">${h(demo[2+2*i])}</button>`).join('')}</div><div id="reveal" class="call" role="status">Tap any button to see what happens.</div>${extra&&d!==8?link(...extra):''}</div>
 <div class="box"><h2>Ready to move on?</h2><p>You can take a short quiz or go straight to another day.</p>${row(link('quiz/'+d,'Quick quiz →','')+offer('read:'+d,S['done'+d]?'✓ Read · undo':'Mark day as read')+nextDay(d))}</div>
 ${row(link(dest(d,a.c.length-1),'← Last idea')+link(dest(d),'Read from the start')+link('home','All days'))}`)
}
function question(d,k){
 let a=course[d-1],q=a.q,seed=5011*d+k*37
 const reviewWord=[5,5,7,3,1,5,1,0,0,4,4,2,2,1,0,0,1,0,2,4,2,1,4,0,4,4,0,1,1,3]
 if(!k)return {prompt:q[0],options:shuffled(q.slice(1,4),seed),correct:q[1],why:q[4],review:dest(d,reviewWord[d-1])}
 let [name,m,b,u,w]=a.c[k-1],others=shuffled(a.c.filter(c=>c[0]!==name),seed+40).slice(0,2)
 let kind=k%2,keys=kind?[m,...others.map(c=>c[1])]:[name,...others.map(c=>c[0])]
 return {prompt:kind?'What does “'+name+'” mean in this lesson?':'Which idea fits this example?',hint:kind?'':u,options:shuffled(keys,seed),correct:keys[0],why:kind?u+' '+w:name+'. '+m+' '+w,review:dest(d,k-1)}
}
function answers(q){
 return `<div class="box quiz"><h2>${h(q.prompt)}</h2>${q.hint?'<p>'+h(q.hint)+'</p>':''}<div class="choices">${q.options.map((opt,i)=>`<button data-do="pick:${i}"><span>${'ABCD'[i]}</span>${h(opt)}</button>`).join('')}</div><div id="why" aria-live="polite"></div></div>`
}
function quiz(d,j){
 let a=course[d-1],n=a.c.length+1,last=j===n-1,q=question(d,j)
 return narrow(`<div class="between">${tag('Day '+d+' · Multiple choice')}${pickDay(d,'quizDay')}</div><h1>Quick quiz</h1>${tag('Question '+(j+1)+' of '+n)}${progress(j+1,n)}<p>Choose an answer to see why. You can try again or skip ahead.</p>${answers(q)}
 <div class="between">${link(j?'quiz/'+d+'/'+(j-1):'try/'+d,'← Back')}${link(last?'finish/'+d:'quiz/'+d+'/'+(j+1),last?'Finish quiz →':'Next question →','')}</div><br>${row(link(q.review,'Read the idea')+nextDay(d))}`)
}
function finish(d){return narrow(tag('Day '+d)+'<h1>End of the quiz</h1>'+box('<h2>'+h(course[d-1].title)+'</h2><p>'+h(course[d-1].q[4])+'</p>'+row(offer('read:'+d,S['done'+d]?'✓ Read · undo':'Mark day as read')+nextDay(d)))+row(link('quiz/'+d,'Try again')+link(dest(d),'Read again')+link('home','All days')))}
const labels=['A security problem is confirmed','The warning used incorrect information','The action was real and approved','We need more information']
function caseQ(t){return {prompt:'Which answer fits the records?',options:labels,correct:labels[t.y],why:t.action+' The team to ask is '+t.owner+'.'}}
function simpleCase(t){
 if(t.d===30)return '<p>Read what happened in time order. Check what each line proves. A request and a completed action can look very similar.</p>'+pre(t.lines.join('\n'))
 const facts=['The person responsible confirms an action happened without permission. A second check confirms the problem.','A helper checked the original lines. The warning counted the wrong records.','The person responsible found permission for this exact action, on this device, at this time.','The team could not get all the original records. Part of the story is missing.']
 
 return '<p><b>What the helper found</b></p><p>'+h(facts[t.y])+'</p>'+tease('Read the original work records',pre(t.lines.join('\n'))+'<p>Look at the last line. It describes what the team could confirm. The line above it gives the count from the original source.</p>')
}
function queueView(d,j){
 let ids=dayQ(d),t=ticket(ids[j]),nx=j+1<ids.length?'queue/'+d+'/'+(j+1):d<30?'queue/'+(d+1)+'/0':'practice'
 return narrow(tag('Optional work examples · Multiple choice')+'<h1>Check a warning</h1>'+row(pickDay(d,'caseDay')+link('day/11/4','Learn the four answers'))+
 box(tag('Example '+(j+1)+' of '+ids.length+' · '+h(t.summary))+'<h2>'+h(t.title)+'</h2><p>'+h(t.rule)+'</p>'+simpleCase(t)+tease('Help reading these lines','<p>Each line is a separate record. Read the time and device name first. Check whether the original count is right, whether the action was approved and what information is missing. Ignore unrelated activity outside the time period.</p><p>These are made-up situations. A warning alone cannot tell you which answer fits.</p>'))+
 answers(caseQ(t))+row(link(j?'queue/'+d+'/'+(j-1):'practice','← Back')+link(nx,'Continue →','')+link('practice','All practice')))
}
function glossary(){
 return narrow(tag('Word list')+'<h1>What does that mean?</h1>'+back()+'<p>Search for a word like <b>account</b> or <b>DNS</b>. Tap a name to see its meaning, example and use.</p><input id="wordFind" type="search" placeholder="Find a word" aria-label="Find a word"><div id="words">'+wordList('')+'</div>')
}
function wordList(q){
 let matches=gloss.filter(o=>o.c.join(' ').toLowerCase().includes(q.toLowerCase().trim())),rank=t=>t.c[0].toLowerCase().includes(q.toLowerCase().trim())?0:1
 return '<p class="sub">'+matches.length+' ideas</p>'+matches.sort((a,b)=>rank(a)-rank(b)||a.c[0].localeCompare(b.c[0])).map(({d,j,c})=>tease(h(c[0])+' · Day '+d,explanation(c)+link(dest(d,j),'Open this lesson'))).join('')+(matches.length?'':'Try a shorter word or check the spelling.')
}
function practice(){
 let d=dayNum()
 return tag('Made-up records · Free in your browser')+'<h1>Try something yourself</h1><p>Start with the day’s activity. Save the work examples for when the words feel familiar.</p><div class="grid">'+[
 ['try/'+d,'Start here',course[d-1].demo[0],course[d-1].demo[1],'Open Day '+d],
 ['quiz/'+d,'Quick quiz','Choose an answer','One question at a time. Every choice comes with an explanation.','Try a quiz'],
 ['queue/1/0','After Day 11','Check a warning','Read a few lines, choose one of four answers and see the reason. There are 260 fictional cases.','See the cases'],
 ['query','After Day 14','Find a record','Filter made-up records. See 15 worked searches in two different tools.','Open the viewer'],
 ['bench','After Day 23','Make a rule ring','Change how many events should lead to a warning. See what happens to repeated copies.','Try the rule'],
 ['cases','More examples','Read work records','See what real job information can look like, with invented names and events.','See records'],
 ['rules','More examples','100 warning examples','See what could set off a warning and what else could explain it.','Browse examples'],
 ['library','More examples','Ways to check a clue','Learn what different warnings mean, how to check them and who can help.','Open the library'],
 ['market','Job guide','What employers ask for','See common skills in job descriptions from India and which lessons cover them.','Explore job skills']].map(args=>tile(...args)).join('')+'</div>'+moreNav()
}
function queryDesk(i,lang){
 let a=qs[i],result=['Account a has 5 failures','gw1 has 3 different accounts','a has 2 countries','j was added to Admins','a started the example program','j has 52,000,000 bytes','B is missing','a has success after a failure','j made one change','web has one block','gw1 has two different ports','M14 has two recipients','PC2','two build7 changes','the first minute has five failures'][i]
 return tag('Record viewer · 15 worked searches')+'<h1>Find the rows that matter</h1>'+back()+
 box('<h2>Follow one search</h2>'+row(choose('queryNo',qs.map((x,j)=>(j+1)+' · '+x[0]),i)+link('query/'+i+'/0','Splunk',lang?'lite':'active')+link('query/'+i+'/1','Microsoft',lang?'active':'lite'))+
 '<p>'+h(a[1])+'.</p><p>Here is how the question looks in '+(lang?'KQL, the Microsoft search language':'SPL, the Splunk search language')+'. Each vertical line starts another step.</p>'+pre(a[2+lang])+note('<b>What you would see</b><br>'+h(result)+'. '+h(a[4]))+
 '<p>These are worked examples. The buttons below filter a local copy of the records. They don’t run Splunk or Microsoft software.</p>'+row(link('query/'+((i+1)%15)+'/'+lang,'Next search →')+link('tools/'+(lang?3:2),'Tool guide'))+
 tease('Optional practice on your own laptop','<p>Save both files to the same folder. With Python 3 installed, open that folder in a terminal. A terminal is a window that accepts commands. Run the line for your computer and select a number from 1 to 15. This uses a local table tool called SQLite.</p>'+pre('Windows    py -3 practice.py\nMac/Linux  python3 practice.py')+row(offer('download:training','training.csv')+offer('download:practice','practice.py')))+(lang?tease('Sample table for an optional KQL session','Use only if you already have approved access. The cloud service may cost money. Place this table before the example search.'+pre(dataLab.kql)):''))
 +box('<h2>Try the records here</h2><p>One row tells you about one event. In the first list, <b>asset</b> is the name, <b>result</b> tells you what happened and <b>ts</b> is the time stored as seconds since 1 January 1970 UTC. Tap the first button to see the five failures for a.</p>'+row(offer('first','Show five failures')+offer('clear','Clear filters'))+'<br>'+row(choose('dataset',['Training rows','104 sample events','260 practice cases'])+'<input type="search" id="searchEvents" placeholder="Search records" aria-label="Filter records"><label>Count by <select id="by"></select></label>')+'<div id="rows"></div>')
}
function bench(){
 return narrow(tag('Day 23 · Interactive example')+'<h1>When should a warning appear?</h1>'+back()+box('<p>We want a warning for three different failures by one account in five minutes. The letter is the account. The number is the event. Look at <b>a1 a1 a1</b>. That is one event repeated.</p><p>Tap “Count each event once”. See what changes. Then ignore approved practice T7 and see what happens after its approval expires.</p>'+
 '<label>Ring after <select id="threshold">'+range(6).map(i=>'<option '+(i===2?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select> failures</label><label class="option"><input type="checkbox" id="dedup"> Count each event once</label><label class="option"><input type="checkbox" id="except"> Ignore approved practice T7 only while approved</label><div id="results" aria-live="polite"></div>')+link('day/23','Read about rules'))
}
function replay(){
 let th=num($('threshold').value,1,6)
 let tests=[['Three failures','a1 a2 a3',true],['Two failures','a1 a2',false],['Two accounts','a1 a2 b1',false],['Repeated copy','a1 a1 a1',false],['Approved T7','a1 a2 a3',false],['Expired T7','a1 a2 a3',true]]
 $('results').innerHTML=table(['Case','Events','We want','Your setting'],tests.map(([t,x,e],i)=>{let ids=x.split(' ');if($('dedup').checked)ids=[...new Set(ids)];let actual=['a','b'].some(k=>ids.filter(v=>v.startsWith(k)).length>=th)&&!($('except').checked&&i===4);return[t,x,e?'Ring':'Quiet',actual?'Ring':'Quiet']}))
}
function ruleTable(filter=''){
 return rule.map(([cat,t,s,m,v,a,o],i)=>[i+1+'. '+t,cat,s,m+' ≥ '+v,a,o]).filter(r=>r.join(' ').toLowerCase().includes(filter.toLowerCase())).map(([t,c,s,m,a,o])=>tease(h(t),tag(h(c))+'<p><b>What the rule looks for</b><br>'+h(m)+'</p><p><b>Where to check</b><br>'+h(s)+'</p><p><b>Another possible reason</b><br>'+h(a)+'</p><p><b>Who can help</b><br>'+h(o)+'</p>')).join('')||'<p>No matching examples. Try a shorter word.</p>'
}
function rulesPage(){return narrow('<h1>100 warning examples</h1>'+row(link('practice','All practice')+link('day/23','What is a rule?'))+'<p>These are made-up examples. The sign ≥ means “at least”. So ≥ 3 means three or more. Tap an example to see another possible explanation.</p><input type="search" id="ruleSearch" placeholder="Search examples" aria-label="Search examples"><div id="rulesTable">'+ruleTable()+'</div>')}
function library(){return narrow('<h1>Ways to check a clue</h1>'+row(link('practice','All practice')+link('rules','100 warning examples')+link('glossary','Word list'))+note('One clue can have several explanations. Check the original records and who approved the activity.')+
 [...new Set(refData.defence.map(x=>x[0]))].map(cat=>'<h2>'+h(cat)+'</h2>'+refData.defence.filter(x=>x[0]===cat).map(([,name,...a])=>tease(h(name),a.map((x,i)=>tag(['What happens','What you may see','How to check','How the team can help'][i])+'<p>'+h(x)+'</p>').join(''))).join('')).join('')+sourceLinks(['r9.0','r12.0','r13.0','r23.0']))}
function toolsView(j){
 let a=handbooks[j],tools=[['try/1','Try the calculator'],['try/4','See three packets'],['query','Try a search here'],['query/0/1','See a Microsoft search'],['try/26','Check the example count'],['try/12','Follow a shift'],['practice','Free practice']]
 let files=row(['events','lab','cap','training','practice'].map((x,i)=>offer('download:'+x,['events.csv','lab.py','lesson-handshake.pcap','training.csv','practice.py'][i])).join(''))
 let sections=[['r13.0','r23.0','z3.0'],['z11.0','r11.0'],['v4','z2.1','r17.0','z13.0','z0.0'],['v1','v2','r3.0','v12','v13','r18.0','r2.1','r7.0','z4.0'],['r12.0','r15.0'],[],Object.keys(sourceNames).filter(k=>k!=='v6'&&k!=='z5.0')]
 let direct=j===0?ext('https://www.python.org/downloads/','Python downloads'):j===1?ext('https://www.wireshark.org/download.html','Wireshark downloads'):''
 return narrow(tag('Study guides · On this site')+'<h1>'+h(a[0])+'</h1>'+row(choose('guide',handbooks.map(x=>x[0]),j)+back())+
 note(h(a[1]),j===3)+row(link(...tools[j])+link('glossary','Find a word')+link(j===5?'tools':'policy',j===5?'Tool setup':'Shift policy'))+
 a.slice(2).map(([head,...paras])=>box('<h2>'+h(head)+'</h2>'+paras.map(x=>x.startsWith('~')?pre(x.slice(1)):x==='@files'?files:'<p>'+h(x)+'</p>').join(''))).join('')+
 (j===0?link('try/8','Compare two digital fingerprints'):'')+(sections[j].length?tease('Optional links to official guides and providers',direct+sourceLinks(sections[j])):''))
}
function backup(){return narrow('<h1>Save your place</h1>'+note('Your place and days marked as read are saved in this browser. This public website does not send your answers to anyone.')+box('<h2>'+seen()+' of 30 days marked as read</h2>'+progress(seen(),30)+'<p>To move to a new phone, save a copy and keep it private. Open this page on the other phone and choose the file.</p>'+row(offer('download:backup','Save progress')+back())+'<p><label>Restore your progress <input type="file" id="restore" accept=".json"></label></p><div id="saved" role="status"></div>'))}
function render(){
 if(window.speechSynthesis)window.speechSynthesis.cancel()
 let [p,x,y]=getPath();if(!p)p='home'
 const d=num(x||dayNum(),1,30),j=num(y,0,course[d-1].c.length-1)
 let views={home,day:()=>lesson(d,j),try:()=>activity(d),quiz:()=>quiz(d,num(y,0,course[d-1].c.length)),finish:()=>finish(d),queue:()=>queueView(d,num(y,0,dayQ(d).length-1)),practice,tools:()=>toolsView(num(x,0,6)),policy:()=>toolsView(5),library,rules:rulesPage,drills:rulesPage,query:()=>queryDesk(num(x,0,14),num(y,0,1)),bench,market:marketView,settings:backup,cases:()=>narrow('<h1>Work records</h1>'+row(back()+link('practice','All practice'))+note('These are fictional records. UTC is a common clock. Add five hours and thirty minutes for India. Each E number marks one event. Tap a day to read its simple explanation.')+Object.keys(pack).map(k=>link(dest(k),dayTitle(+k))+packet(k)).join('')),glossary}
 if(!Object.hasOwn(views,p))p='home'
 let nav=[['home','Lessons',['day','try','finish']],['glossary','Word list'],['quiz','Quiz'],['practice','Practice',['queue','library','rules','drills','query','bench','cases']],['tools','Tool setup'],['policy','Shift policy'],['market','Jobs']]
 $('nav').innerHTML=nav.map(([a,b,g=[]])=>'<a '+(a===p||g.includes(p)?'class="on" aria-current="page" ':'')+'href="#'+a+'">'+b+'</a>').join('')
 app.innerHTML=views[p]()
 $('meter').textContent=seen()+' / 30 days'
 if(p==='query')filterLogs(true)
 if(p==='bench')replay()
 if(p==='try'&&d===8)prints()
 if(!live)$('storage').textContent='This browser cannot save your place. Save a copy before leaving.'
 document.title=(app.querySelector('h1,h2')?.textContent||'Lessons')+' · Shift Academy'
 app.focus?.({preventScroll:true})
 scrollTo(0,0)
}
async function prints(){
 let out=$('prints')
 if(!out||!globalThis.crypto?.subtle)return
 let hex=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),v=>v.toString(16).padStart(2,'0')).join('')
 out.innerHTML=pre('paid\n'+await hex('paid')+'\n\nPaid\n'+await hex('Paid'))
}
function marketView(){
 const {jobs,tags,starters}=market
 const loc={B:'Bengaluru',P:'Pune',H:'Hyderabad',R:'Remote India'}
 return tag('Jobs in India · December 2026')+'<h1>What do employers ask for?</h1>'+note(''+jobs.length+' job descriptions from Hyderabad, Bengaluru, Pune and remote roles in India. These were reviewed on 15 December 2026. Some roles may have closed. Click a day to learn that skill here.')+
 '<div class="split">'+box('<h2>A new analyst</h2>Check the warning, keep the original records and get help when needed. Make sure someone owns the next step.')+box('<h2>An experienced analyst</h2>Find who was affected, lead the response, improve warning rules and support new teammates. Practice here is simulated. It does not replace employment.')+'</div>'+
 box('<h2>Skills in these job descriptions</h2><p>Each number counts job descriptions that mention the skill or a similar term. One job may include many skills. This is a small sample.</p>'+table(['Skill group','Mentions','Training'],tags.map(([name,d],i)=>[name,jobs.filter(x=>x[7].includes(i)).length,link('day/'+d+'/0','Day '+d)]).sort((a,b)=>b[1]-a[1])))+
 box('<h2>Read the listings</h2>'+table(['Company and source','Place','Years','Date or age shown','Observed skills and lab days'],jobs.map(([co,title,l,yrs,date,url,crawl,ids])=>['<b>'+h(co)+'</b><br>'+ext(url,title),loc[l],yrs,date+(/Nov|Dec/.test(date)?' 2026':'<br><small>Snapshot '+h(crawl)+'</small>'),ids.map(i=>'<a href="#day/'+tags[i][1]+'/0">'+tags[i][0]+' · '+tags[i][1]+'</a>').join(', ')])))+
 box('<h2>Where to start</h2><p>Meet the team on Day 11. Explore records on Days 13 to 16. Day 29 shows how to describe your own practice honestly.</p>'+link('tools/6','Costs and official guides'))+
 tease('Five other listings excluded after rechecking',table(['Listing','Removal notice'],(market.closed||[]).map(([co,when,url])=>[ext(url,co),when])))+box('<h2>Check of the 16 supplied links</h2><p>Expired, undated or inaccessible pages are not counted as recent openings. A separate matching board listing is identified where found.</p>'+table(['Link','Status seen on 15 Dec 2026'],starters.map(([a,b,u])=>[ext(u,a),b])))}
function progressOnly(s){
 if(!s||Array.isArray(s)||typeof s!=='object')throw Error()
 let out={last:num(s.last||1,1,30),atTry:s.atTry===true}
 for(let d=1;d<=30;d++){
  if(s['done'+d]===true)out['done'+d]=true
  out['word'+d]=num(s['word'+d],0,course[d-1].c.length-1)
 }
 return out
}
app.addEventListener('input',e=>{
 let el=e.target
 if(el.id==='wordFind')$('words').innerHTML=wordList(el.value)
 if(el.id==='ruleSearch')$('rulesTable').innerHTML=ruleTable(el.value)
 if(['searchEvents','by','dataset'].includes(el.id))filterLogs(el.id==='dataset')
 if(['threshold','dedup','except'].includes(el.id))replay()
})
app.addEventListener('change',async e=>{
 let el=e.target,v=+el.value
 if(el.id==='guide')navTo(v===5?'policy':'tools/'+v)
 if(el.id==='queryNo')navTo('query/'+v+'/'+num(getPath()[2],0,1))
 if(el.id==='caseDay')navTo('queue/'+(v+1)+'/0')
 if(el.id==='quizDay')navTo('quiz/'+(v+1)+'/0')
 if(el.id==='restore'&&el.files[0]){
  try{let f=JSON.parse(await el.files[0].text());if(f.format!=='shift30')throw Error()
  let next=progressOnly(f.state)
  if(confirm('Use the reading progress in this file?')){for(let d=1;d<=30;d++)delete S['done'+d];Object.assign(S,next);save();navTo('home')}}
  catch{if($('saved'))$('saved').textContent='Please choose a progress file saved by Shift Academy.'}
 }
})
app.addEventListener('click',e=>{
 let el=e.target.closest('[data-do]');if(!el)return
 let [a,x]=el.dataset.do.split(':'),i=+x,[p,f,y]=getPath(),d=num(f||dayNum(),1,30)
 if(a==='download'){
  let opt={practice:['practice.py',practiceFile],events:['events.csv',dataLab.csv],lab:['lab.py',dataLab.py],training:['training.csv',dataLab.training],cap:['lesson-handshake.pcap',Uint8Array.from(atob(dataLab.cap),c=>c.charCodeAt(0))],backup:['shift30.json',JSON.stringify({format:'shift30',state:progressOnly(S)})]}
  return download(...opt[x])}
 if(a==='pick'){
  let q=p==='queue'?caseQ(ticket(dayQ(d)[num(y,0,dayQ(d).length-1)])):question(d,num(y,0,course[d-1].c.length))
  let ok=q.options[i]===q.correct
  app.querySelectorAll('[data-do^="pick:"]').forEach((b,k)=>{b.className=k===i?(ok?'right':'wrong'):'';b.setAttribute('aria-pressed',k===i?'true':'false')})
  $('why').innerHTML=note('<b>'+(ok?'That’s right.':'Take another look. You can try again.')+'</b><br>'+h(q.why),!ok)
  $('why').scrollIntoView?.({block:'nearest'})
 }
 if(a==='demo'){
  if(d===1)$('bill').innerHTML=phone(i)
  app.querySelectorAll('[data-do^="demo:"]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i?'true':'false'))
  $('reveal').textContent=course[d-1].demo[i*2+3]
 }
 if(a==='read'){
  S['done'+d]=!S['done'+d];save();el.textContent=S['done'+d]?'✓ Read · undo':'Mark day as read'
  $('meter').textContent=seen()+' / 30 days'
 }
 if(a==='first'||a==='clear'){
  $('dataset').value='0';$('searchEvents').value=a==='first'?'asset=a result=fail':'';filterLogs(true)
 }
 if(a==='listen'){
  let synth=window.speechSynthesis
  if(synth.speaking||el.dataset.play==='1'){synth.cancel();el.textContent='▷ Listen';el.dataset.play='0';return}
  let item=course[d-1].c[num(y,0,course[d-1].c.length-1)]
  let u=new window.SpeechSynthesisUtterance(item.join('. ').replaceAll('₹','rupees '))
  u.lang='en-IN';u.rate=0.9;el.dataset.play='1';el.textContent='Stop'
  u.onend=()=>{el.textContent='▷ Listen';el.dataset.play='0'}
  u.onerror=ev=>{u.onend();if($('voice')&&!['interrupted','canceled'].includes(ev.error))$('voice').textContent='This device could not play the voice. You can still read the example here.'}
  synth.speak(u)
 }
})
window.addEventListener('hashchange',render)
render()
