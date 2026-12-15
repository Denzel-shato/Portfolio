// phase5.js
const picker=$('#picker'),callBox=$('#introCall')
const roundsInTab={},notesByGame={}
let currentStep=0,roundMinute=0
function rememberRound(){
 if(game&&!document.body.classList.contains('intro')){
  roundsInTab[game.id]={choice,minute:roundMinute,step:currentStep,complete:document.body.classList.contains('complete')}
 }
}
function moveToRound(){
 rememberRound()
 document.body.classList.remove('intro')
 if(!roundsInTab[readJourney(location.hash).g?.id])cue('start')
 restart(true)
}
function chooseGame(id){
 if(id===game.id&&!document.body.classList.contains('intro')){
  picker.close()
  return
 }
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
 moveToRound()
}
function choices(opening){
 return games.map(g=>{
  const current=!opening&&game===g,progress=roundsInTab[g.id]
  const hint=current?'Current':progress?.complete?'Results':progress&&(progress.step<5||progress.choice>=0)?'Resume':''
  return '<button class="pick" onclick="chooseGame(\''+g.id+'\')" '+(current?'aria-current="true"':'')+'><img alt="" width="76" height="48" decoding="async" src="thumbs/'+g.id+'.webp"><span><b>'+g.title+'</b><small>'+g.goal+'</small></span><i>'+hint+' '+(current?'✓':'→')+'</i></button>'
 }).join('')
}
function drawLaunch(){$('#launch').innerHTML=choices(true);wirePreviews()}
function switcher(){
 picker.innerHTML='<div class="modalBar"><em>Bottleneck</em><button aria-label="Close choices" onclick="picker.close()">×</button></div><h2 id="pickTitle">Switch simulation</h2><p>Your round stays here until you reload.</p>'+choices(false)+
 (document.querySelector('dialog[open]')?'':'<div class="shortcuts"><button onclick="picker.close();openEstimate()">Use my numbers</button><button onclick="picker.close();enquire(choice)">Talk to Denzel</button></div>')
 picker.showModal()
 picker.scrollTop=0
 focusDialogTitle(picker)
}
function contact(index=choice,monthly=false){
 return '<button class="contact" onclick="enquire('+index+')" aria-haspopup="dialog">'+(monthly?'Discuss this estimate with Denzel →':'Discuss this with Denzel →')+'</button>'
}
const topics={
 insurance:['Renewal file preparation','Agent notifications','Insurance administration'],
 property:['Maintenance intake','Visit scheduling','Property maintenance'],
 shipping:['Courier label automation','Order tracking emails','Order fulfilment'],
 support:['Support ticket routing','Routine support replies','Customer support'],
 agency:['Client upload portal','Upload confirmations','Client file management']
}
const taskPrompts={
 shipping:['We copy every delivery address into the courier portal.','We email tracking numbers one order at a time.'],
 support:['Urgent billing disputes get buried in the inbox.','We keep answering the same invoice questions.'],
 agency:['Files arrive by email with no project reference.','Clients keep asking if we received the latest version.'],
 insurance:['We retype the same client details at renewal.','Agents chase our team to find out which files are ready.'],
 property:['We retype repairs from messages into a spreadsheet.','It takes several calls to agree on a visit time.']
}
const prompts={
 insurance:'We copy client records into renewal files before every call.',
 property:'We spend hours matching contractor calendars to resident availability.',
 shipping:'We retype addresses from our store into the courier portal.',
 support:'Our team spends mornings answering the same billing questions.',
 agency:'Files arrive by email and we lose track of which version to review.'
}
function enquiryDraft(topic,problem,tools,timing,estimate){
 const lines=['Hi Denzel,','I’d like to discuss '+(topic==='Client upload portal'?'a ':'')+topic.toLowerCase()+' for my business.',problem.trim()]
 if(tools.trim())lines.push('Current tools — '+tools.trim())
 if(timing)lines.push('Timing — '+timing)
 if(estimate)lines.push('Illustrative Bottleneck estimate — '+estimate)
 lines.push('Would you be available for a brief introductory conversation?')
 return lines.filter(Boolean).join('\n\n')
}
function enquire(index=choice,preview=''){
 countAction('enquire',game.id,index)
 const g=game,topic=topics[g.id][index<0?2:index]
 const saved=savedRuns[g.id],memo=(notesByGame[g.id+'/'+index]??={})
 let summary=''
 if(saved&&index>=0){
  const {v,runs}=demandTest(saved.values,dialog.open?saved.demand||0:0),r=runs[index+1]
  summary=(v.originalVolume?'Testing demand from '+fmt(v.originalVolume)+' to ':'')+fmt(v.volume)+' '+g.unit+' per month, '+fmt(v.review)+'% requiring manual review. Automating '+steps[g.id][index].toLowerCase()+' could free '+fmt(r.freed)+' staff hours per month under these assumptions.'
 }
 callBox.innerHTML=`<div class="modalBar"><button onclick="switcher()">Switch simulation ▾</button><button aria-label="Close enquiry" onclick="callBox.close()">×</button></div>
 <em>Denzel Shato · Software & automation</em><h2 id="callTitle">${topic}</h2>
 <p>${index>=0?examples[g.id][index][5]:'I build software that connects the tools your team uses.'} What would that look like for your team?</p>
 <form id="brief">
 <label>What would you like to improve?<textarea name="problem" rows="3" maxlength="500" placeholder="${index<0?prompts[g.id]:taskPrompts[g.id][index]}"></textarea></label>
 <div class="pair"><label>Current tools (optional)<input name="tools" maxlength="110" placeholder="Email, Excel, CRM…"></label>
 <label>Timing (optional)<select name="timing"><option value="">Choose timing</option><option>As soon as possible</option><option>Within a month</option><option>This quarter</option><option>Exploring options</option></select></label></div>
 ${preview?'<label class="include"><input type="checkbox" name="pilot">Include this workflow example</label><small class="pilotCopy"></small>':''}
 ${summary?'<label class="include"><input type="checkbox" name="attach">Include my monthly estimate</label><small>'+summary+'</small>':''}
 <button class="primary">Review email →</button></form>
 <div id="reviewMail" hidden><label>Message to hello@denzelshato.com<textarea id="message" rows="9"></textarea></label>
 <div class="sendRow"><a class="primary" id="compose">Open email app ↗</a><button id="copyMail">Copy message</button></div>
 <button class="backEdit" onclick="editBrief()">← Edit details</button><span role="status" id="copied"></span></div>
 <div class="mailNote">You send from your email app. Nothing is sent automatically.<br><a href="mailto:hello@denzelshato.com">hello@denzelshato.com</a></div>`
 const form=$('#brief'),f=form.elements
 for(const field of ['problem','tools','timing']){
  f[field].value=memo[field]||''
  f[field].oninput=()=>memo[field]=f[field].value
 }
 if(preview)callBox.querySelector('.pilotCopy').textContent=preview
 const message=$('#message')
 const update=()=>{
  $('#compose').href='mailto:hello@denzelshato.com?subject='+encodeURIComponent('Project enquiry · '+topic)+'&body='+encodeURIComponent(message.value)
  $('#copied').textContent=''
 }
 const draftKey='draft'+index
 let original=''
 message.oninput=()=>{memo[draftKey]={original,text:message.value};update()}
 form.onsubmit=e=>{
  e.preventDefault()
  countAction('draft',g.id,index)
  original=enquiryDraft(topic,[f.problem.value.trim(),f.pilot?.checked?preview:''].filter(Boolean).join('\n\n'),f.tools.value,f.timing.value,f.attach?.checked?summary:'')
  message.value=memo[draftKey]?.original===original?memo[draftKey].text:original
  update();form.hidden=true;$('#reviewMail').hidden=false
  message.focus({preventScroll:true});callBox.scrollTop=0
 }
 $('#compose').onclick=()=>countAction('handoff',g.id,index)
 $('#copyMail').onclick=async()=>{
  try{await navigator.clipboard.writeText(message.value);countAction('handoff',g.id,index);$('#copied').textContent='Message copied'}
  catch{message.focus();message.select();$('#copied').textContent='Use Copy on the selected text.'}
 }
 callBox.showModal()
 callBox.scrollTop=0
}
function editBrief(){
 $('#reviewMail').hidden=true;$('#brief').hidden=false
 $('#brief').elements.problem.focus()
}

;
// diagnostic.js
function startDiagnostic(){
 picker.innerHTML='<div class="modalBar"><em>Business diagnostic</em><button aria-label="Close choices" onclick="picker.close()">×</button></div><h2 id="pickTitle">Where does work pile up?</h2><p>Pick a workflow. Compare two ways to automate it using your own figures.</p>'+
 games.map(g=>'<button class="pick" onclick="beginReport(\''+g.id+'\')"><img width="76" height="48" decoding="async" src="thumbs/'+g.id+'.webp" alt=""><span><b>'+g.title+'</b><small>'+steps[g.id].join(' & ')+'</small></span><i>→</i></button>').join('')
 picker.showModal()
}
function beginReport(id){
 picker.close();chooseGame(id);openEstimate()
}
const useCases={
 insurance:['Connect verified client records to renewal templates. Flag conflicting details for a person to check.','Send the assigned agent an alert when a file is marked ready. Staff still prepare and check each file.'],
 property:['Turn a resident’s form into a work order with the unit, access window and repair details.','Match routine requests to open contractor slots within the resident’s approved window. Send both parties the confirmed time.'],
 shipping:['Connect checkout to your courier. A paid order generates a label from the delivery address.','Connect courier tracking to your store. Each new tracking number triggers a customer email.'],
 support:['Sort incoming requests by topic and route each one to the right team.','Use approved help articles to answer routine questions and send uncertain cases to staff.'],
 agency:['Give clients an upload page for each project. Store files directly in the matching folder.','Send a client receipt once a file is safely stored in the right project.']
}
function readableHours(n){return n>0&&n<.01?'under 0.01':fmt(n)}
function compareReport(g,v,runs,i,financial=true){
 const base=runs[0],r=runs[i+1],other=runs[2-i],money=economics(v,r,i)
 const winner=runs[1].freed>runs[2].freed?0:1
 const gap=Math.abs(r.freed-other.freed)
 const insight=!r.freed?'Every job needs both manual steps. Neither option saves time under these assumptions.':
 gap<1e-8?'Both options save the same number of hours. Compare costs and the work left for staff.':
 'Automating '+steps[g.id][winner].toLowerCase()+' saves '+readableHours(gap)+' more hours per month than automating '+steps[g.id][1-winner].toLowerCase()+'.'
 const label=rounds[g.id].unit.toLowerCase()
 const row=(name,a,b)=>'<tr><th scope="row">'+name+'</th><td>'+a+'</td><td>'+b+'</td></tr>'
 const comparison=`<table><thead><tr><th>Monthly workload</th><th>By hand</th><th>With software</th></tr></thead><tbody>
 ${row('Hours needed',readableHours(base.required),readableHours(r.required))}
 ${row('Finished',fmt(base.finished),fmt(r.finished))}
 ${row('Still waiting',fmt(base.waiting),fmt(r.waiting))}
 ${row('Staff time value',usd(base.required*v.rate),usd(r.required*v.rate))}</tbody></table>`
 const slack=Math.max(0,r.capacity-r.required)-Math.max(0,base.capacity-base.required)
 const result=!r.freed?'No hours saved':readableHours(r.freed)+' fewer hours of work'
 const extra=r.finished-base.finished
 const explanation=(extra?fmt(extra)+' more '+(extra===1?label:g.unit)+' completed this month. ':'Monthly output stays the same. ')+(r.waiting?fmt(r.waiting)+' still waiting.':'The team clears the queue.')+
 (base.required>base.capacity&&r.freed?(slack>0?' After clearing the backlog, up to '+readableHours(slack)+' staff hours are available for other work.':' All the time saved goes toward the backlog.'):'')
 const narrative=!r.freed?'<h3>What changes</h3><p>All jobs still need manual review. Check whether any routine cases could safely skip a step before considering a build.</p>':`<h3>What changes</h3><p>${useCases[g.id][i]}</p><p><b>Staff keep control.</b> Example — ${g.guard} ${fmt(v.review)}% of ${g.unit} still take both steps by hand.</p>`
 const assumptions=`${v.originalVolume?'Demand scenario. Original volume was '+fmt(v.originalVolume)+' per month. ':''}${fmt(v.volume)} ${g.unit} over ${v.days} workdays. ${v.people} ${v.people===1?'person':'people'} × ${fmt(v.hours)} ${v.hours===1?'hour':'hours'} per day × ${v.days} ${v.days===1?'day':'days'} = ${fmt(base.capacity)} available staff hours. Minutes per ${label} — ${steps[g.id][0].toLowerCase()} (${fmt(v.first)}) and ${steps[g.id][1].toLowerCase()} (${fmt(v.second)}). ${financial?'Staff time is valued at '+usd(v.rate)+'/hour. ' :''}Work arrives evenly. Each routine job skips the selected step entirely. Average effort includes exceptions. Unfinished work carries over.${financial?' Annual figures repeat this month 12 times.':''}`
 return {result,insight,comparison,explanation,narrative,assumptions,money}
}
function financialText(v,r,i){
 const e=economics(v,r,i)
 if(!e.entered)return 'Enter a build cost or monthly fee to explore payback. Use your own estimates or a supplier quote.'
 const duration=e.payback===null?'No payback at these assumptions.':!e.payback?'No upfront cost to recover.':e.payback<.1?'Estimated payback under 0.1 months.':'Estimated payback in '+fmt(e.payback)+' months.'
 return 'First-year cost '+usd(e.cost)+'. Estimated first-year net benefit '+usd(e.net)+'. '+duration
}
function exportReport(g,v,runs,i,sample){
 const report=compareReport(g,v,runs,i),r=runs[i+1]
 const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bottleneck · ${g.title}</title>
 <style>body{max-width:750px;margin:4% auto;padding:0 5%;color:#22201b;font:16px/1.45 system-ui}header,footer{border-top:2px solid #78511e;padding:12px 0}h1,h2,h3{font-family:Georgia;font-weight:400}h1{font-size:36px}h2{color:#845015}table{width:100%;font-size:14px;border-collapse:collapse;overflow-wrap:anywhere;table-layout:fixed}th,td{text-align:right;padding:8px;border-bottom:1px solid #ccc}th:first-child{text-align:left;width:40%}a{color:#614414}small{display:block}footer{margin-top:24px}@media print{body{font-size:11pt;margin:0;padding:0}table{break-inside:avoid}h3{break-after:avoid}}</style>
 <header>Bottleneck · Denzel Shato &nbsp; / &nbsp; ${v.originalVolume?'Demand scenario · '+(sample?'sample figures':'custom figures'):sample?'Sample workload':'Illustrative estimate'} · ${new Date().toLocaleDateString('en-GB')}</header>
 <h1>${g.title} · ${steps[g.id][i]}</h1><h2>${report.result} per month</h2><p>${report.explanation}</p>${report.comparison}
 <p>${steps[g.id].map((name,n)=>name+' — '+readableHours(runs[n+1].freed)+' hours saved').join(' · ')}</p><p>${report.insight}</p>
 ${report.narrative}<h3>Value and costs</h3><p>${usd(r.value)} monthly · ${usd(report.money.annual)} annual staff time value. This includes backlog and does not guarantee payroll savings.</p>
 <p>${report.money.entered?'Build '+usd(v['setup'+i])+', monthly fee '+usd(v['fee'+i])+'. Assuming '+v.share+'% of avoided effort becomes a financial benefit from month one. '+financialText(v,r,i):'No software costs modelled. Payback has not been estimated.'}</p>
 <h3>Assumptions</h3><small>${report.assumptions}</small>
 <footer>Discuss this workflow with Denzel Shato · <a href="mailto:hello@denzelshato.com">hello@denzelshato.com</a> · <a href="https://denzelshato.com">Portfolio</a></footer></html>`
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
 link.download='Bottleneck-'+g.id+'-'+i+'.html'
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}

;
// print.js
// Standard PDF font metrics in thousandths of an em.
const glyphWidths=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,350,556,350,222,556,333,1000,556,556,333,1000,667,333,1000,350,611,350,350,222,222,333,333,350,556,1000,333,1000,500,333,944,350,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,350,556,350,278,556,500,1000,556,556,333,1000,667,333,1000,350,611,350,350,278,278,500,500,350,556,1000,333,1000,556,333,944,350,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541,350,500,350,333,500,444,1000,500,500,333,1000,556,333,889,350,611,350,350,333,333,444,444,350,500,1000,333,980,389,333,722,350,444,722,250,333,500,500,500,500,200,500,333,760,276,500,564,333,760,333,400,564,300,300,333,500,453,250,333,300,310,500,750,750,750,444,722,722,722,722,722,722,889,667,611,611,611,611,333,333,333,333,722,722,722,722,722,722,722,564,722,722,722,722,722,722,556,500,444,444,444,444,444,444,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,564,500,500,500,500,500,500,500,500]]
// A4 pages. One byte per character keeps PDF stream lengths and xref offsets exact.
function briefPDF(g,v,runs,i,sample,financial,photo,date,client=''){
 const [base]=runs,r=runs[i+1],report=compareReport(g,v,runs,i,financial),e=report.money
 const labels=steps[g.id],step=labels[i]
 const ink='192829',muted='4e6060',rule='d5dcd7',cream='f6f3eb',white='ffffff'
 const accent={insurance:'225778',property:'9b4629',shipping:'8c5022',agency:'87412f',support:'17675d'}[g.id]
 const objects=['','<< /Type /Catalog /Pages 2 0 R /Lang (en-GB) >>','']
 function add(value){objects.push(value);return objects.length-1}
 const fontIDs=['Helvetica','Helvetica-Bold','Times-Roman'].map(name=>add('<< /Type /Font /Subtype /Type1 /BaseFont /'+name+' /Encoding /WinAnsiEncoding >>'))
 const stream=(data,props='')=>add('<< '+props+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream')
 function jpeg(data,w,h){return stream(data,'/Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode')}
 const imageId=jpeg(photo,1488,315)
 const pages=[]
 let ops='',links=[],companyId
 const rgb=hex=>hex.match(/../g).map(n=>(parseInt(n,16)/255).toFixed(3)).join(' ')
 const win=s=>String(s).replace(/[‘’“”–—…€]/g,ch=>String.fromCharCode([145,146,147,148,150,151,133,128]['‘’“”–—…€'.indexOf(ch)])).replace(/[^\x20-\xff]/g,' ')
 const esc=s=>win(s).replace(/[()\\]/g,'\\$&')
 function width(s,size,font){return [...win(s)].reduce((a,c)=>a+glyphWidths[font][c.charCodeAt(0)],0)*size/1000}
 function text(s,x,y,size=11,font=0,color=ink,max=510,align='left'){
  const w=width(s,size,font)
  if(w>max)size*=max/w
  if(align==='right')x-=width(s,size,font)
  ops+='BT /F'+font+' '+size.toFixed(3)+' Tf '+rgb(color)+' rg '+x.toFixed(2)+' '+(842-y)+' Td ('+esc(s)+') Tj ET\n'
 }
 function para(s,x,y,max=510,size=11,leading=15,color=muted){
  let line=''
  for(const word of s.split(' ')){
   if(line&&width(line+' '+word,size,0)>max){text(line,x,y,size,0,color,max);line='';y+=leading}
   line+=(line?' ':'')+word
  }
  text(line,x,y,size,0,color,max);return y+leading
 }
 function rect(x,y,w,h,color){ops+=rgb(color)+' rg '+x+' '+(842-y-h)+' '+w+' '+h+' re f\n'}
 function link(label,url,x,y,max,color=accent){
  text(label,x,y,10,1,color,max)
  links.push(add('<< /Type /Annot /Subtype /Link /Rect ['+x+' '+(838-y)+' '+(x+max)+' '+(855-y)+'] /Border [0 0 0] /A << /S /URI /URI ('+esc(url)+') >> >>'))
 }
 function top(n){
  rect(0,0,595,4,accent)
  ops+=rgb(accent)+' rg 42 815 m 55 815 l 42 796 l 55 796 l h f*\n'
  text('Bottleneck',62,44,22,2)
  text('DENZEL SHATO    /    SOFTWARE & AUTOMATION',553,40,9,1,muted,310,'right')
  rect(42,59,511,.7,rule)
  text(v.originalVolume?(sample?'SAMPLE SCENARIO':'DEMAND SCENARIO'):sample?'SAMPLE WORKLOAD':'ILLUSTRATIVE ESTIMATE',42,814,9,1,accent,150)
  text(date,297,814,9,0,muted,140,'right')
  text('OPERATIONS BRIEF     /     0'+n+'   OF   02',553,814,9,1,muted,220,'right')
  rect(42,793,511,.7,rule)
 }
 function endPage(){
  const resources='/Font << '+fontIDs.map((id,j)=>'/F'+j+' '+id+' 0 R').join(' ')+' >> /XObject << /Scene '+imageId+' 0 R '+(companyId?'/Name '+companyId+' 0 R':'')+' >>'
  pages.push(add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << '+resources+' >> /Contents '+stream(ops)+' 0 R /Annots ['+links.map(id=>id+' 0 R').join(' ')+'] >>'))
  links=[];ops=''
 }
 function metric(x,label,value,w){
  text(label,x,274,9,1,muted,w)
  text(value,x,308,27,2,accent,w)
 }
 top(1)
 text(g.title.toUpperCase()+'    /    MONTHLY REVIEW',42,84,9,1,accent,228)
 if(client&&typeof client==='object'){
  companyId=jpeg(client.data,client.w,client.h)
  ops+='q 254 0 0 16 299 753 cm /Name Do Q\n'
 }else text(client?'Prepared for '+client:'',553,84,10,1,ink,255,'right')
 text(step,42,123,35,2,ink,511)
 ops+='q 511 0 0 108 42 588 cm /Scene Do Q\n'
 metric(42,'HOURS SAVED',readableHours(r.freed),130)
 metric(191,'EXTRA '+g.unit.toUpperCase()+' FINISHED',fmt(r.finished-base.finished),161)
 metric(370,financial?'STAFF TIME VALUE · USD':'STILL WAITING',financial?usd(r.value):fmt(r.waiting),182)
 rect(42,327,511,.7,rule)
 text('The monthly workload',42,359,22,2)
 const cols=runs
 const headings=['By hand',...labels]
 const col=119
 rect(197+col*(i+1),376,col,financial?152:123,'edf3ef')
 headings.forEach((label,j)=>text(label,306+j*col,395,10,1,j===i+1?accent:muted,col-13,'right'))
 const rows=[['Hours needed',a=>readableHours(a.required)],['Finished by month end',a=>fmt(a.finished)],['Still waiting',a=>fmt(a.waiting)]]
 if(financial)rows.push(['Cost of hours needed',a=>usd(a.required*v.rate)])
 rows.forEach(([name,fn],k)=>{
  const y=427+29*k
  rect(42,y-20,511,.55,rule);text(name,42,y,10.5)
  cols.forEach((a,j)=>text(fn(a),306+j*col,y,10.5,j===i+1?1:0,j===i+1?accent:ink,col-14,'right'))
 })
 const y=financial?551:522
 text('Hours saved by each option',42,y,17,2)
 labels.forEach((name,j)=>{
  const top=y+20+24*j
  text(name,42,top+8,10,1,ink,134)
  rect(189,top,260,8,rule)
  rect(189,top,260*runs[j+1].freed/Math.max(.00000001,runs[1].freed,runs[2].freed),8,j===i?accent:'869991')
  text(readableHours(runs[j+1].freed)+' h',553,top+8,10,1,ink,96,'right')
 })
 rect(42,y+74,511,financial?146:168,cream)
 text('What the figures mean',57,y+101,18,2)
 let cursor=para(report.insight,57,y+122,479,10.5,14,ink)
 cursor=para(report.explanation,57,cursor+4,479,10.5,14,ink)
 para('Hours saved cover the full workload, including backlog. '+(financial?'The value of that time is not a guaranteed payroll reduction.':'Financial figures are excluded from this copy.'),57,cursor+5,479,9.5,12)
 endPage()
 top(2)
 text('IMPLEMENTATION    /    '+g.title.toUpperCase(),42,86,9,1,accent)
 text('What would change?',42,128,36,2)
 const blocks=[['01   /   SOFTWARE',r.freed?useCases[g.id][i]:'Every job requires both steps by hand. Revisit the review requirement before investing in software.'],['02   /   STAFF',g.guard+' '+fmt(v.review)+'% of '+g.unit+' require both manual steps.']]
 blocks.forEach(([label,copy],j)=>{
  const x=42+j*265
  text(label,x,159,10,1,accent)
  para(copy,x,181,241,11,15,ink)
 })
 rect(42,259,511,.7,rule)
 text(financial?'Cost and payback':'Capacity and workload',42,292,23,2)
 if(financial){
  text(usd(e.annual)+' annual staff time value',42,324,20,2,accent,510)
  para('This projects the same demand across 12 months. A financial return depends on whether the team can use that capacity to reduce spending or generate value.',42,346)
  if(e.entered){
   para('Build '+usd(v['setup'+i])+'  ·  Monthly fee '+usd(v['fee'+i])+'  ·  Realised share '+v.share+'%',42,395,511,10.5,14,ink)
   para(financialText(v,r,i),42,429,511,11,15,ink)
  }else{
   para('No build cost or subscription fee was supplied. Payback remains unknown. Before committing, compare a supplier quote with the portion of time value the business could realistically capture.',42,399,511,11,16,ink)
  }
 }else{
  text(fmt(base.capacity)+' staff hours available per month',42,325,20,2,accent,510)
  para('The team needs '+readableHours(base.required)+' hours to handle '+fmt(v.volume)+' '+g.unit+' manually. With the selected workflow it needs '+readableHours(r.required)+' hours. The estimate assumes demand stays constant.',42,350)
  para('Before a pilot, time a representative sample of routine jobs and exceptions. Check how many jobs actually finish before the deadline and whether the quality of service changes.',42,405,511,11,15,ink)
 }
 rect(42,475,511,.7,rule)
 text('How this was estimated',42,507,20,2)
 const assumptions=report.assumptions
 cursor=para(assumptions,42,531,511,10.5,14)
 if(financial&&e.entered)para('Monthly benefit equals time value multiplied by the realised share, less monthly fees. Payback divides the build cost by positive monthly benefit, assuming benefits start at launch.',42,cursor+5,511,10,13)
 rect(42,662,511,112,ink)
 text('Discuss your workflow',60,692,21,2,white)
 para('For an introductory conversation with Denzel Shato, share the tools you use and where the work slows down.',60,713,465,10.5,14,'e4eae5')
 link('hello@denzelshato.com','mailto:hello@denzelshato.com?subject='+encodeURIComponent('Bottleneck · '+g.title+' · '+step),60,757,150,'ffdfaa')
 link('Explore the portfolio','https://denzelshato.com/',340,757,126,'ffdfaa')
 endPage()
 objects[2]='<< /Type /Pages /Kids ['+pages.map(id=>id+' 0 R').join(' ')+'] /Count 2 >>'
 const info=add('<< /Title (Bottleneck - '+esc(g.title)+' - '+esc(step)+') /Author (Denzel Shato) >>')
 let pdf='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',xref='0000000000 65535 f \n'
 for(let j=1;j<objects.length;j++){
  xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
  pdf+=j+' 0 obj\n'+objects[j]+'\nendobj\n'
 }
 const offset=pdf.length
 pdf+='xref\n0 '+objects.length+'\n'+xref+'trailer\n<< /Size '+objects.length+' /Root 1 0 R /Info '+info+' 0 R >>\nstartxref\n'+offset+'\n%%EOF\n'
 return Uint8Array.from(pdf,c=>c.charCodeAt(0))
}

async function prepareBrief(g,v,runs,i,sample,financial,client){
 const res=await fetch('print/'+g.id+'.jpg')
 if(!res.ok)throw Error('Missing report image')
 const bytes=new Uint8Array(await res.arrayBuffer())
 if(bytes[0]!==255||bytes[1]!==216)throw Error('Invalid report image')
 let photo=''
 for(let k=0;k<bytes.length;k+=8192)photo+=String.fromCharCode(...bytes.subarray(k,k+8192))
 // Render names outside the built-in font's character set using the device fonts.
 if(/[^ -~]/.test(client)){
  const canvas=document.createElement('canvas')
  canvas.width=1016;canvas.height=64
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1016,64)
  ctx.fillStyle='#192829';ctx.font='bold 40px sans-serif';ctx.textAlign='right'
  ctx.fillText('Prepared for '+client,1015,44,1014)
  client={data:atob(canvas.toDataURL('image/jpeg',.95).split(',')[1]),w:1016,h:64}
 }
 const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
 const pdf=briefPDF(g,v,runs,i,sample,financial,photo,date,client)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}))
 a.download='Bottleneck-'+g.id+'-'+steps[g.id][i].toLowerCase().replaceAll(' ','-')+(v.originalVolume?'-scenario-'+v.volume:'')+(financial?'-financial':'')+'.pdf'
 return a
}

;
// pilot.js
// Example connections only. No credentials, external requests or customer data.
const pilotOptions={
 shipping:[
  ['Store','Shopify|WooCommerce|Online store','Shipping desk','ShipStation|Courier portal|Shipping software','Paid order received','A courier label is created from the checkout address.','Staff send the tracking email.'],
  ['Shipping desk','ShipStation|Courier portal|Shipping software','Customer email','Gmail|Outlook|Email service','Staff create the label','The customer gets an email with the new tracking number.','Staff handle changes to the delivery address.']
 ],
 support:[
  ['Request inbox','Gmail|Outlook|Website form','Support queue','Zendesk|Freshdesk|Shared inbox','Invoice question received','The ticket goes to the billing queue.','A billing specialist writes the reply.'],
  ['Support queue','Zendesk|Freshdesk|Shared inbox','Replies','Gmail|Outlook|Help desk','Staff assign the ticket to billing','The customer receives approved instructions for downloading an invoice.','Staff keep the instructions up to date.']
 ],
 agency:[
  ['Client intake','Upload portal|Website form|Email','Project files','Google Drive|Dropbox|SharePoint','Client uploads identity-final.pdf','The file lands in Brand refresh / Assets using the project reference.','Staff confirm receipt with the client.'],
  ['Project files','Google Drive|Dropbox|SharePoint','Client email','Gmail|Outlook|Email service','Staff file identity-final.pdf','Willow Studio receives a receipt with the project and file name.','Staff check the destination before filing.']
 ],
 insurance:[
  ['Client records','CRM|HubSpot|Salesforce','Renewal files','Document system|Google Drive|SharePoint','Verified renewal request received','Verified contact details populate the renewal file.','Staff notify the agent. Agents make coverage decisions.'],
  ['Renewal files','Document system|Google Drive|SharePoint','Agent alerts','Microsoft Teams|Slack|Outlook','Staff mark the renewal file ready','The assigned agent receives a notification with a link to the file.','Agents handle the call and all coverage decisions.']
 ],
 property:[
  ['Resident intake','Resident portal|Website form|Email','Work orders','Maintenance system|Airtable|Google Sheets','Repair request for unit 4 received','A work order records the unit, loose hinge and access window.','Staff arrange the visit.'],
  ['Work orders','Maintenance system|Airtable|Google Sheets','Contractor diary','Google Calendar|Outlook|Booking system','Staff log a routine work order','A free slot within the approved window is booked and both parties are notified.','Staff manage changes and urgent repairs.']
 ]
}
const pilotMemory=new Map()
function pilotCase(g,i,tools,exception){
 const [from,,to,,trigger,result,staff]=pilotOptions[g.id][i]
 const source=tools[0].trim()||from,target=tools[1].trim()||to
 const rows=exception?[[source,g.risk],['Automation paused','No automatic action in '+target+'.'],['Staff review',g.guard]]:
 [[source,trigger],[target,result],['Staff responsibility',staff]]
 return {rows,brief:'Could we connect '+source+' to '+target+'? The Bottleneck example shows what I have in mind. '+result+' I’d want staff to handle exceptions such as “'+g.risk.toLowerCase()+'”.'}
}
function showPilot(i){
 countAction('tools',game.id,i)
 const g=game,box=$('#flow'),key=g.id+i
 const fromGame=box.open
 const spec=pilotOptions[g.id][i],tools=pilotMemory.get(key)||[spec[1].split('|')[0],spec[3].split('|')[0]]
 function field(n){
  return '<label>'+spec[n*2]+'<select>'+spec[n*2+1].split('|').map(t=>'<option>'+t+'</option>').join('')+'<option value="">Other…</option></select><input hidden maxlength="42" placeholder="Tool name" aria-label="Custom '+spec[n*2]+' tool"></label>'
 }
 box.innerHTML='<div class="modalBar"><button onclick="switcher()">Switch simulation ▾</button><button aria-label="Close preview" onclick="this.closest(\'dialog\').close()">×</button></div>'+
 '<em>'+g.title+' · '+steps[g.id][i]+'</em><h2 id="flowTitle">How it fits your tools</h2>'+
 '<div class="pilot"><p>Choose two tools, then try a routine case or see when staff take over.</p><div class="toolPair">'+field(0)+field(1)+'</div>'+
 '<div class="caseTabs"><button aria-pressed="true">Routine case</button><button aria-pressed="false">'+g.risk+'</button></div>'+
 '<ol aria-live="polite" aria-atomic="true"></ol><small>Example only. No accounts are connected. Access and integration options need checking before a build. This preview leaves your estimates unchanged.</small>'+
 '<button class="primary">Discuss this workflow →</button><button class="text">Back</button></div>'
 const pilot=box.querySelector('.pilot'),list=pilot.querySelector('ol'),tabs=pilot.querySelectorAll('.caseTabs button')
 let exception=false
 function draw(){
  const {rows}=pilotCase(g,i,tools,exception)
  list.classList.toggle('held',exception)
  list.replaceChildren(...rows.map(([title,copy])=>{
   const li=document.createElement('li'),b=document.createElement('b')
   b.textContent=title;li.append(b,copy);return li
  }))
 }
 pilot.querySelectorAll('select').forEach((select,n)=>{
  const input=select.nextElementSibling
  select.value=tools[n]
  if(!select.value){select.value='';input.hidden=false;input.value=tools[n]}
  function change(){tools[n]=select.value||input.value;pilotMemory.set(key,tools);draw()}
  select.onchange=()=>{input.hidden=!!select.value;if(!input.hidden)input.focus();change()}
  input.oninput=change
 })
 tabs.forEach((button,n)=>button.onclick=()=>{
  exception=!!n
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===button)))
  draw()
 })
 pilot.querySelector('.primary').onclick=()=>enquire(i,pilotCase(g,i,tools,false).brief)
 pilot.querySelector('.text').onclick=()=>fromGame?openFlow():box.close()
 draw();if(!box.open)box.showModal();box.scrollTop=0;focusDialogTitle(box)
}
