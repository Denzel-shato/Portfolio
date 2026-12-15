// metrics.js
function countAction(){} // This static build has no analytics endpoint.
;
// business.js
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
const steps={
 insurance:['Preparing files','Agent alerts'],
 property:['Logging requests','Scheduling visits'],
 shipping:['Courier labels','Tracking emails'],
 support:['Ticket routing','Writing replies'],
 agency:['Filing uploads','Sending receipts']
}
let tick,selected,briefURL
function discardBrief(){
 if(!briefURL)return
 const previous=briefURL
 briefURL=null
 setTimeout(()=>URL.revokeObjectURL(previous),60000)
}
const savedRuns={}
function defaults(g){
 return {volume:g.size*20,people:1,hours:1,days:20,rate:20,review:100/g.every,first:g.times[0],second:g.times[1],setup0:0,setup1:0,fee0:0,fee1:0,share:0}
}
function openEstimate(){
 selected=choice>=0?choice:(savedRuns[game.id]?.choice??Number(game.times[1]>game.times[0]))
 configure()
 dialog.showModal()
 $('#estTitle').focus({preventScroll:true})
}
function configure(reset=false){
 discardBrief()
 cancelAnimationFrame(tick)
 const g=game,labels=steps[g.id],unit=rounds[g.id].unit.toLowerCase()
 const values=reset?defaults(g):savedRuns[g.id]?.values||defaults(g)
 const field=(id,label,min,max,step=.01)=>`<label>${label}<input name="${id}" type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" step="${step}" required value="${values[id]}"></label>`
 $('#estimate').innerHTML=`<form id="settings">
 <section><em>${g.title} · 1 of 2</em><h2 id="estTitle">How busy is your team?</h2>
 <p>Replace the sample figures or try them as they are. Count only time spent on this workflow.</p>
 <div class="fields">${field('volume','Monthly '+g.unit,1,10000000,1)}${field('people','People doing this work',1,10000,1)}
 ${field('hours','Hours per person per day',.01,24)}${field('days','Workdays per month',1,31,1)}</div>
 <p id="available"></p>
 <button class="primary">Next · Time per ${unit} →</button>
 <button type="button" class="text" onclick="configure(true)">Restore sample figures</button></section>
 <section hidden><em>${g.title} · 2 of 2</em><h2>What takes the most time?</h2>
 <p>Enter the minutes it takes to handle one ${unit} by hand.</p>
 <div class="fields">${field('first',labels[0]+' (min)',.01,1440)}${field('second',labels[1]+' (min)',.01,1440)}
 ${field('review','Manual review (%)',0,100)}${field('rate','Staff cost per hour (USD)',0,100000)}</div>
 <p id="reviewHint"></p>
 <button class="primary">See my report →</button><button class="text" type="button" id="previous">← Back to workload</button></section>
 </form><div class="fine">Figures stay in this tab. Only you choose what goes into an enquiry.</div>`
 const form=$('#settings'),f=form.elements,parts=form.querySelectorAll('section')
 function hints(){
  $('#available').textContent=fmt(f.people.value*f.hours.value*f.days.value)+' staff hours available per month.'
  $('#reviewHint').textContent='Example — '+g.risk.toLowerCase()+'. '+g.guard+' At this rate, about '+fmt(f.volume.value*f.review.value/100)+' '+g.unit+' need both steps by hand.'
 }
 function page(n){
  parts.forEach((part,j)=>{
   part.hidden=j!==n
   part.querySelector('h2').id=j===n?'estTitle':''
   part.querySelectorAll('input,button').forEach(el=>el.disabled=j!==n)
  })
  dialog.scrollTop=0
  const title=parts[n].querySelector('h2')
  title.tabIndex=-1
  if(dialog.open)title.focus({preventScroll:true})
 }
 form.oninput=hints;hints();page(0)
 $('#previous').onclick=()=>page(0)
 form.onsubmit=e=>{
  e.preventDefault()
  if(parts[1].hidden){page(1);return}
  const v={...values}
  form.querySelectorAll('input').forEach(el=>v[el.name]=Number(el.value))
  const runs=businessMonth(v)
  if(runs[1].freed!==runs[2].freed)selected=runs[1].freed>runs[2].freed?0:1
  savedRuns[g.id]={values:v,choice:selected}
  businessResult()
 }
}
function monthlyImpact(){
 selected=choice
 savedRuns[game.id]??={values:defaults(game),choice}
 savedRuns[game.id].demand=0
 businessResult()
 dialog.showModal()
 $('#estTitle').focus({preventScroll:true})
}
function businessResult(){
 const g=game,saved=savedRuns[g.id],base=saved.values
 let {v,runs,limits}=demandTest(base,0)
 const sample=['volume','people','days','hours','rate','first','second','review'].every(key=>v[key]===defaults(g)[key])
 const names=['By hand',...steps[g.id]]
 $('#estimate').innerHTML=`<div class="row"><em>${g.title} · ${sample?'Sample workload':'Your estimate'}</em><button class="edit" onclick="configure()">${sample?'Use my numbers':'Edit figures'}</button></div>
 <h2 id="estTitle" tabindex="-1">Your monthly comparison</h2>
 <p id="monthBase"></p>

 <div class="switches">${steps[g.id].map((name,j)=>`<button>${name}<b>${readableHours(runs[j+1].freed)} hours saved</b></button>`).join('')}</div>
 <div id="impact" aria-live="polite"></div>
 <button class="tryTools" onclick="showPilot(selected)" aria-haspopup="dialog">See how it works with your tools →</button>
 <details><summary>Test a busier or quieter month <span id="changeHint"></span></summary>
 <div id="demand">
 <div class="demandTop"><label for="loadChange">Can your team keep up?</label><button id="resetLoad">Reset</button></div>
 <div id="loadTotal"></div>
 <input id="loadChange" type="range" aria-label="Change in monthly demand" min="-50" max="100" step="5" value="0">
 <div class="loadStops">${[-50,0,50,100].map((n,j)=>`<button data-change="${n}">${['Half','Original','+50%','Double'][j]}</button>`).join('')}</div>
 <div class="loadBars">${names.map(name=>`<div><b>${name}</b><span></span><i><u></u></i></div>`).join('')}</div>
 <div id="loadAnswer" role="status"></div>
 <div class="fine">Same team and hours. Changing demand updates this report and its downloads.</div>
 </div>
 </details>
 <details><summary>Compare time, output and staff costs</summary><div class="figures" id="breakdown"></div><p id="insight"></p></details>
 <details id="costs"><summary>Explore costs and payback</summary>
 <p>Try a quote or your own figures for <b id="priceFor"></b>. These inputs are illustrative.</p>
 <div class="fields"><label>Build cost (USD)<input type="number" min="0" max="100000000" step=".01" id="build"></label><label>Monthly fee (USD)<input type="number" min="0" max="10000000" step=".01" id="fee"></label></div>
 <label id="realised">Share of time value converted to financial benefit <b></b><input type="range" min="0" max="100" value="${v.share}" aria-label="Realised value"></label>
 <div class="fine">Start at zero. Increase only if time can reduce a real expense or generate measurable value. This assumes the same benefit each month from launch.</div>
 <p id="costAnswer" aria-live="polite"></p></details>
 <details id="daily"><summary>Watch the month unfold · <span id="dailyVolume"></span></summary>
 <div class="row"><b id="day"></b><span id="receivedMonth"></span></div>
 ${names.map((name,i)=>`<div class="monthly"><div class="row"><b>${name}</b><span id="count${i}"></span></div><div class="lane" style="--cell:2.5%"><div></div><div></div></div></div>`).join('')}
 <div class="key"><span>Finished</span><span>Waiting</span><span>Yet to arrive</span></div>
 <div class="scrub"><input type="range" min="1" max="${v.days}" value="1" aria-label="Workday"><button id="jump">End of month</button></div>
 </details><details><summary>How this estimate works</summary><p id="assumptions"></p></details>

 <details><summary>Download a report for your team</summary><div class="brief">
 <p>Compare all three workflows in a two-page PDF, with a closer look at <b id="briefChoice"></b>.</p>
 <label>Prepared for <span>(optional)</span><input id="briefName" maxlength="42" placeholder="Company or team name" autocomplete="off"></label>
 <label class="includeMoney"><input type="checkbox" id="includeMoney">Include staff rates, costs and payback estimates</label>
 <button id="saveReport">Download PDF ↓</button>
 <div id="briefStatus" role="status"></div>
 <button id="fullHTML" hidden>Download full HTML report with financials</button>
 </div></details>
 <div id="discuss"></div>
 <div id="projectProof"></div><button class="shareLink" onclick="linkPicker(selected)" aria-haspopup="dialog">Share this scenario without my numbers ↗</button>`
 const slider=$('.scrub input')
 function frame(day){
  slider.value=day
  $('#day').textContent='Day '+day+' of '+v.days
  $('#receivedMonth').textContent=fmt(runs[0].history[day].received)+' received'
  runs.forEach((run,i)=>{
   const f=run.history[day]
   const lane=dialog.querySelectorAll('.lane')[i]
   lane.children[0].style.width=f.finished*100/v.volume+'%'
   lane.children[1].style.width=f.waiting*100/v.volume+'%'
   $('#count'+i).textContent=fmt(f.finished)+' done · '+fmt(f.waiting)+' waiting'
  })
  $('#jump').textContent=day===v.days?'Replay':'End of month'
 }
 const range=$('#loadChange')
 function renderDemand(){
  const pct=Math.round((v.volume/base.volume-1)*1000)/10
  const unit=v.volume===1?rounds[g.id].unit.toLowerCase():g.unit
  range.setAttribute('aria-valuetext',fmt(v.volume)+' '+unit+' per month')
  $('#monthBase').textContent=fmt(v.volume)+' '+unit+' over '+v.days+' workdays · '+fmt(runs[0].capacity)+' staff hours available'
  $('#changeHint').textContent=v.originalVolume?' · '+(pct>0?'+':'')+fmt(pct)+'%':''
  $('#dailyVolume').textContent=fmt(v.volume)+' '+unit
  $('#loadTotal').textContent=fmt(v.volume)+' '+unit+' / month'+(v.originalVolume?'  ('+(pct>0?'+':'')+fmt(pct)+'%)':'')
  $('#resetLoad').disabled=+range.value===0
  dialog.querySelectorAll('[data-change]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.change===+range.value)))
  dialog.querySelectorAll('.loadBars>div').forEach((row,j)=>{
   const r=runs[j]
   row.querySelector('span').textContent=r.waiting?fmt(r.waiting)+' waiting':'All finished'
   row.querySelector('u').style.width=100*r.finished/v.volume+'%'
   row.classList.toggle('behind',!!r.waiting)
  })
  const r=runs[selected+1],limit=limits[selected+1]
  const label=steps[g.id][selected]
  const extra=limit-v.volume
  const missing=readableHours(Math.max(0,r.required-r.capacity))
  const context=r.freed?'By automating '+label.toLowerCase()+', ':'With every case handled manually, '
  $('#loadAnswer').textContent=context+'your team can finish up to '+fmt(limit)+' '+(limit===1?rounds[g.id].unit.toLowerCase():g.unit)+' per month. '+(r.waiting?'Clearing the queue would take '+missing+' more staff '+(missing==='1'?'hour':'hours')+'.':extra?'There’s room for '+fmt(extra)+' more.':'The team is at capacity.')
  $('#briefChoice').textContent=label.toLowerCase()+' at '+fmt(v.volume)+' '+unit+' per month'
 }
 function changeDemand(){
  cancelAnimationFrame(tick)
  const scenario=demandTest(base,+range.value)
  v=scenario.v;runs=scenario.runs
  saved.demand=+range.value
  frame(v.days)
  highlight(selected,true)
 }
 range.oninput=changeDemand
 dialog.querySelectorAll('[data-change],#resetLoad').forEach(btn=>btn.onclick=()=>{
  range.value=btn.dataset.change||0
  changeDemand()
 })
 const build=$('#build'),fee=$('#fee'),share=$('#realised input')
 function updatePrice(){
  revision++;discardBrief()
  $('#realised b').textContent=share.value+'%'
  const valid=[build,fee].every(el=>el.value!==''&&el.validity.valid)
  const include=$('#includeMoney').checked
  $('#fullHTML').hidden=!include
  $('#fullHTML').disabled=!valid
  $('#saveReport').disabled=busy||(include&&!valid)
  $('#briefStatus').textContent=include&&!valid?'Complete both cost fields above or exclude financials.':''
  if(!valid){$('#costAnswer').textContent='Enter both costs, using zero if there is none.';return}
  v.share=+share.value
  v['setup'+selected]=+build.value;v['fee'+selected]=+fee.value
  Object.assign(base,{share:v.share,['setup'+selected]:+build.value,['fee'+selected]:+fee.value})
  $('#costAnswer').textContent=financialText(v,runs[selected+1],selected)
 }
 function highlight(i,changingDemand=false){
  countAction('report',g.id,i)
  selected=i;savedRuns[g.id].choice=i
  const r=runs[i+1],report=compareReport(g,v,runs,i)
  dialog.querySelectorAll('.switches button').forEach((btn,j)=>{btn.setAttribute('aria-pressed',String(j===i));btn.querySelector('b').textContent=readableHours(runs[j+1].freed)+' hours saved'})
  $('#insight').textContent=report.insight
  const unit=v.volume===1?rounds[g.id].unit.toLowerCase():g.unit
  const output=r.finished>runs[0].finished?fmt(runs[0].finished)+' → '+fmt(r.finished)+' '+unit+' finished':fmt(r.finished)+' of '+fmt(v.volume)+' '+unit+' finished either way'
  const effort='For the full workload, including unfinished work, staff need '+readableHours(runs[0].required)+' hours by hand and '+readableHours(r.required)+' with software.'
  const takeaway='Every case needs both steps by hand. Neither option saves time.'
  $('#impact').innerHTML=`<div class="summaryBlock"><strong>${output}</strong><p>${r.freed?effort:takeaway}</p></div>`
  $('#breakdown').innerHTML=`${report.comparison}<p>${report.explanation}</p><strong>${usd(r.value)} per month</strong>
  <div>${usd(report.money.annual)} per year in staff time value</div>
  <div class="fine">Includes work still waiting. Payroll may stay the same.</div>${report.narrative}`
  $('#assumptions').textContent=report.assumptions
  renderDemand()
  $('#priceFor').textContent=steps[g.id][i].toLowerCase()
  if(!changingDemand){build.value=v['setup'+i];fee.value=v['fee'+i]}
  updatePrice()
  if(changingDemand)return
  $('#discuss').innerHTML=contact(i,true)
  $('#projectProof').innerHTML=workCard(i)
 }
 let busy=false,revision=0
 $('#briefName').oninput=updatePrice
 $('#includeMoney').onchange=updatePrice
 $('#fullHTML').onclick=()=>exportReport(g,v,runs,selected,sample)
 const download=$('#saveReport'),status=$('#briefStatus')
 download.onclick=async()=>{
  busy=download.disabled=true
  download.textContent='Preparing PDF…'
  const requested=revision
  let message='',file
  try{
   file=await prepareBrief(g,{...v},runs,selected,sample,$('#includeMoney').checked,$('#briefName').value.trim())
  }catch(error){
   console.error(error)
   message='Could not create the PDF. Check your connection and try again.'
  }finally{
   busy=false
   download.textContent='Download PDF ↓'
   if(!download.isConnected||!dialog.open||revision!==requested){
    if(file)URL.revokeObjectURL(file.href)
    if(download.isConnected&&dialog.open)updatePrice()
   }else{
    updatePrice()
    if(message)status.textContent=message
    else{
     briefURL=file.href
     const preview=document.createElement('a')
     preview.href=briefURL;preview.target='_blank';preview.rel='noopener noreferrer'
     preview.textContent='Open PDF ↗'
     status.replaceChildren('Report ready. ',preview)
     document.body.append(file);file.click();file.remove();countAction('pdf',g.id,selected)
    }
   }
  }
 }
 $('#costs').oninput=updatePrice
 function animate(){
  cancelAnimationFrame(tick)
  const start=performance.now()
  function move(now){
   const d=quietMotion.matches?v.days:Math.min(v.days,1+Math.floor(Math.max(0,now-start)*v.days/2850))
   frame(d)
   if(d<v.days)tick=requestAnimationFrame(move)
  }
  move(start)
 }
 slider.oninput=()=>{cancelAnimationFrame(tick);frame(+slider.value)}
 $('#jump').onclick=()=>{cancelAnimationFrame(tick);if(+slider.value===v.days)animate();else frame(v.days)}
 dialog.querySelectorAll('.switches button').forEach((btn,i)=>btn.onclick=()=>{cancelAnimationFrame(tick);frame(v.days);highlight(i)})
 highlight(selected)
 const quiet=quietMotion.matches||v.days===1
 frame(v.days)
 $('#jump').hidden=quiet
 $('#daily').ontoggle=()=>{cancelAnimationFrame(tick);if($('#daily').open&&!quiet)animate()}
 dialog.scrollTop=0
 $('#estTitle').focus({preventScroll:true})
}
dialog.addEventListener('close',()=>{cancelAnimationFrame(tick);discardBrief()})
window.onhashchange=()=>{
 if(!location.hash){openTitle();return}
 moveToRound()
}
drawLaunch()
restart()
if(!location.hash && new URLSearchParams(location.search).get("estimate")==="1"){
 history.replaceState(null,"",location.pathname)
 startDiagnostic()
}

;
// access.js
// Suspend the scene behind native dialogs and resume at the same simulated minute.
const motionControl=$('#motionSwitch')
function syncEffects(){
 document.body.classList.toggle('still',reduceEffects)
 motionControl.setAttribute('aria-pressed',String(!reduceEffects))
 motionControl.querySelector('span').textContent=reduceEffects?'Motion off':'Motion on'
 motionControl.querySelector('path').setAttribute('d',reduceEffects?'M5 2l12 8-12 8z':'M4 3h4v14H4zm8 0h4v14h-4z')
 liveScene.effects()
 if(reduceEffects&&panel.classList.contains('racing'))race(true)
}
motionControl.onclick=()=>{reduceEffects=!reduceEffects;syncEffects()}
motionPreference.addEventListener('change',e=>{reduceEffects=e.matches;syncEffects()})
syncEffects()

function syncOverlays(){
 const blocked=!!document.querySelector('dialog[open]')
 document.body.classList.toggle('overlayOpen',blocked)
 liveScene.pause(blocked)
 if(blocked||document.hidden)pauseRace?.()
 if(!blocked&&!document.hidden&&resumeRace){
  const resume=resumeRace
  resumeRace=null
  resume()
 }
}
const dialogs=new MutationObserver(syncOverlays)
for(const box of document.querySelectorAll('dialog'))dialogs.observe(box,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',syncOverlays)

function focusDialogTitle(box){
 const title=box.querySelector('h2')
 title.tabIndex=-1
 title.focus({preventScroll:true})
}
