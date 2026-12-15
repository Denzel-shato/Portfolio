// sound.js
// Local Web Audio mix. No audio is allocated until the player opts in.
const sound=document.querySelector('#sound')
const mix=(()=>{
 let ac,master,room,noise,enabled=false,world='',timer,lastJob=0,lastHold=false,fast=false
 const audible=()=>enabled&&!document.hidden&&ac?.state==='running'
 function bus(input,level,pan,target){
  const gain=ac.createGain()
  gain.gain.value=level
  input.connect(gain)
  if(ac.createStereoPanner){
   const p=ac.createStereoPanner();p.pan.value=pan
   gain.connect(p).connect(target)
  }else gain.connect(target)
  return gain.gain
 }
 function voice(freq,level,pan,duration=0,delay=0,band=false,end=freq){
  const at=ac.currentTime+delay,source=band?ac.createBufferSource():ac.createOscillator()
  let output=source
  if(band){
   source.buffer=noise;source.loop=true
   output=ac.createBiquadFilter();output.type='bandpass';output.Q.value=.75;source.connect(output)
  }
  output.frequency.setValueAtTime(freq,at)
  const g=bus(output,duration?0:level,pan,duration?master:room)
  if(duration){
   output.frequency.exponentialRampToValueAtTime(end,at+duration)
   g.setValueAtTime(0,at)
   g.linearRampToValueAtTime(level,at+Math.min(.012,duration*.25))
   g.exponentialRampToValueAtTime(.00001,at+duration)
   source.start(at);source.stop(at+duration+.02)
  }else room.sources.push(source)
  if(!duration)source.start(at)
 }
 function pulse(){
  if(!audible())return
  let delay
  if(world==='shipping'){
   voice(185,.012,.55,.12,0,false,86)
   voice(880,.021,.5,.055,.025,true)
   delay=fast?235:780
  }else if((world==='support'||world==='insurance')){
   for(let j=0;j<4;j++)voice(850+Math.random()*1200,.036,-.32,.051,j*.09,true,460)
   delay=(fast?520:1450)+Math.random()*970
  }else{
   voice(1680,.022,.19,.42,0,true,440)
   voice(1100,.014,.17,.19,.15,true,2000)
   delay=fast?1050:2800+Math.random()*3200
  }
  timer=setTimeout(pulse,delay)
 }
 function fadeOut(){
  clearTimeout(timer)
  if(!room)return
  const old=room;room=null
  old.gain.setTargetAtTime(0,ac.currentTime,.065)
  old.sources.forEach(s=>s.stop(ac.currentTime+.36))
  setTimeout(()=>old.disconnect(),500)
 }
 function atmosphere(){
  fadeOut()
  if(!audible())return
  room=ac.createGain();room.sources=[];room.gain.value=0;room.connect(master)
  room.gain.setTargetAtTime(1,ac.currentTime,.24)
  if(world==='shipping'){
   voice(82,.016,.2);voice(164.3,.007,.38);voice(340,.044,.36,0,0,true)
  }else if((world==='support'||world==='insurance')){
   voice(1850,.047,-.55,0,0,true);voice(540,.055,.4,0,0,true)
  }else{
   voice(320,.036,-.25,0,0,true);voice(850,.012,.25,0,0,true)
  }
  timer=setTimeout(pulse,620)
 }
 function cue(type){
  if(!audible())return
  if(type==='activate'){
   voice(95,.067,0,.56,0,false,49)
   voice(350,.04,-.22,.39,0,true,3100)
   voice(587,.033,.16,.64,.15)
   voice(880,.017,.25,.7,.24)
   return
  }
  if(type==='win'){
   voice(98,.05,0,1.25,0,false,196)
   voice(196,.026,-.22,1.65,.12)
  }
  if(type==='press'){
   if(world==='shipping'){voice(675,.043,.25,.22,0,true,2300);voice(127,.031,.2,.083,.105,false,70)}
   else if((world==='support'||world==='insurance')){voice(1640,.056,0,.062,0,true,495);voice(740,.019,.12,.17,.07)}
   else{voice(790,.077,-.22,.23,0,true,2410);voice(170,.023,-.13,.1,.14,false,90)}
   return
  }
  const notes={ready:[440,660],review:[330,294],win:[392,494,587,784],start:[294,440]}[type]
  notes.forEach((f,i)=>{voice(f,.045,0,.44,i*.094);voice(f*2,.009,.1,.18,i*.094)})
 }
 function update(n,review){
  if(audible()&&n>0){
   if(review&&!lastHold)voice(294,.02,-.22,.23)
   else if(!review&&ac.currentTime-lastJob>.34){
    voice(520,.014,.26,.096,0,false,770);lastJob=ac.currentTime
   }
  }
  lastHold=review
 }
 async function toggle(){
  sound.disabled=true
  try{
   if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)()
    master=ac.createGain();master.connect(ac.destination)
    noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate)
    const data=noise.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   }
   if(enabled){
    enabled=false;fadeOut();master.gain.value=0;await ac.suspend()
   }else{
    await ac.resume();enabled=true;master.gain.value=.82;atmosphere();cue('ready')
   }
   sound.setAttribute('aria-pressed',String(enabled))
   sound.querySelector('span').textContent=enabled?'Sound on':'Sound off'
   sound.disabled=false
  }catch{
   enabled=false;fadeOut();if(master)master.gain.value=0
   sound.setAttribute('aria-pressed','false');sound.textContent='Sound unavailable'
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(!enabled)return
  if(document.hidden){fadeOut();master.gain.value=0;ac.suspend()}
  else ac.resume().then(()=>{if(enabled){master.gain.value=.82;atmosphere()}})
 })
 sound.onclick=toggle
 return {cue,update,scene(id){world=id;atmosphere()},pace(on){fast=on;lastHold=false;if(audible()){clearTimeout(timer);timer=setTimeout(pulse,on?130:920)}}}
})()
function cue(type){mix.cue(type)}

;
// finish.js
function room(id){
 return `<div class="room" aria-hidden="true"><img src="sets/${id}.webp" alt="" fetchpriority="high"></div>`
}
function progress(index){
 return `<div class="progress" aria-hidden="true">${[1,2,3].map(j=>`<i class="${j<=index?'lit':''}"></i>`).join('')}</div>`
}

;
// model.js
const games=[
 {id:'shipping',firstReview:2,size:40,every:10,impact:'Late orders miss today’s pickup.',title:'Online store',unit:'orders',deadline:'The courier arrives in one hour.',goal:'Get 40 orders ready.',name:'North Depot',kind:'Paid order',ref:'ND',sample:'Maya Ellis',description:'Oak desk tray × 1 · Leeds · LS1 4AB',tasks:['Copy the address and make a label','Email the tracking number'],times:[3,1],outputs:['Label created · ND-4801','Tracking sent · ND-4801'],tools:['Connect the store to the courier','Automate tracking emails'],how:['Each paid order creates its own courier label using the address from checkout.','The label number goes straight into a customer email.'],risk:'Missing postcode',guard:'Staff confirm the address before creating a label.',proof:'Store → courier → customer',project:'Shipping integration'},
 {id:'support',firstReview:2,interval:2,size:24,every:4,impact:'Unanswered customers wait overnight.',title:'Customer support',unit:'tickets',deadline:'Your support team signs off in one hour.',goal:'Answer 24 tickets.',name:'Haven Support',kind:'New request',ref:'HS',sample:'Leo Morgan',description:'“Where can I download my invoice?”',tasks:['Assign this to billing','Find the policy and write a reply'],times:[1,5],outputs:['Assigned to billing','Reply sent · Account → Billing → Invoices'],tools:['Route tickets by topic','Answer routine questions'],how:['A rule sends invoice questions directly to the billing queue.','The help desk matches routine questions to approved guidance and sends the reply.'],risk:'Disputed charge',guard:'A billing specialist reviews the dispute before anyone replies.',proof:'Inbox → billing → reply',project:'Support automation'},
 {id:'agency',firstReview:2,size:30,every:5,impact:'Unfiled work misses the client review.',title:'Client projects',unit:'files',deadline:'The design review starts in one hour.',goal:'Organise 30 files.',name:'Studio North',kind:'Client upload',ref:'SN',sample:'Willow Studio',description:'Brand refresh · identity-final.pdf',tasks:['Find the project and file the upload','Confirm receipt with the client'],times:[2,1],outputs:['Saved to Brand refresh / Assets','Receipt sent for Willow Studio'],tools:['Build a client upload portal','Send automatic receipts'],how:['Each client uploads straight into their own project. The portal checks the project reference and stores the file.','Each saved file triggers a confirmation to the client.'],risk:'Missing project reference',guard:'The team checks the destination before filing a client’s work.',proof:'Upload → project → receipt',project:'Custom client portal'},
 {id:'insurance',firstReview:2,size:30,every:5,title:'Insurance agency',unit:'files',name:'Meridian Insurance',ref:'MI',goal:'Prepare 30 renewal files.',deadline:'Agents start renewal calls in one hour.',kind:'Renewal form',sample:'June Ellis',description:'Contact details confirmed',tasks:['Copy client details into the renewal file','Notify the agent'],times:[4,1],outputs:['Client details copied','Agent notified'],tools:['Sync client details','Notify agents automatically'],how:['The agency system fills routine renewal files from verified client records.','When a file is ready, the assigned agent gets a notification.'],risk:'Conflicting details',guard:'Staff check conflicting details with the client. Agents still make all coverage decisions.',impact:'Agents start calls without complete files.',project:'Renewal workflow',proof:'Record → file → agent'},
 {id:'property',firstReview:2,size:24,every:4,title:'Property management',unit:'visits',name:'Terrace Properties',ref:'TP',goal:'Book 24 maintenance visits.',deadline:'Tomorrow’s schedule closes in an hour.',kind:'Resident request',sample:'Ari Cole',description:'Unit 4 · Loose cupboard hinge',tasks:['Log the request','Match a slot and confirm the visit'],times:[1,3],outputs:['Request logged','Visit confirmed'],tools:['Log requests automatically','Match and confirm visits'],how:['The resident form creates a work order with the unit and repair details.','The calendar matches approved times to available contractors and sends a confirmation.'],risk:'Access not confirmed',guard:'Staff confirm access with the resident before booking. Urgent repairs follow a separate process.',impact:'Residents wait for another appointment.',project:'Maintenance scheduling',proof:'Request → work order → visit'}
]
function run(g,n,choice=-1){
 let minutes=0,finished=0,checks=0,automated=0,records=[]
 for(let i=1;i<=n;i++){
  const review=(i-(g.firstReview||g.every))%g.every===0,automatic=!review&&choice>=0
  const cost=g.times[0]+g.times[1]-(automatic?g.times[choice]:0)
  minutes+=cost
  if(minutes<=60)finished++
  if(review)checks++
  if(automatic)automated++
  records.push({id:g.ref+'-'+(4800+i),review,cost,at:minutes,steps:g.outputs.map((output,j)=>({output,by:automatic&&choice===j?'Software':'Staff'}))})
 }
 return {interval:g.interval||1,minutes,finished,checks,automated,records}
}

function forecast(daily,days,minutes,review,rate){
 const hours=daily*days*minutes*(1-review/100)/60
 return {hours,value:hours*rate}
}

// Each queue opens with four jobs. The arrival schedule is shared by both runs.
function snapshotAt(batch,minute){
 const arrived=Math.min(batch.records.length,4+Math.floor(minute/batch.interval))
 const ready=batch.records.filter(r=>r.at<=minute).length
 return {arrived,ready,waiting:arrived-ready}
}

// Work accrues evenly. Unfinished work carries forward, unused daily time expires.
// Average effort spreads exceptions proportionally over the whole workload.
// Inputs allow hundredths of a minute and hundredths of a percent.
// Keep the remaining workload in millionths of a minute to avoid losing
// one completed job at exact capacity after subtracting a long task.
function monthBudget({first,second,review,people,hours}){
 const a=Math.round(first*100),b=Math.round(second*100),manual=Math.round(review*100)
 const all=(a+b)*10000
 const daily=people*Math.round(hours*100)*600000
 return {all,daily,efforts:[all,b*10000+a*manual,a*10000+b*manual]}
}
function businessMonth(v){
 const {volume,days,rate}=v
 const {all,daily,efforts}=monthBudget(v)
 return efforts.map(effort=>{
  const history=[{received:0,finished:0,waiting:0}]
  let consumed=0
  for(let d=1;d<=days;d++){
   const received=Math.ceil(volume*d/days)
   consumed=Math.min(received*effort,consumed+daily)
   const finished=Math.min(received,Math.floor(consumed/effort))
   history.push({received,finished,waiting:received-finished})
  }
  const freed=volume*(all-effort)/60000000
  return {history,freed,value:freed*rate,required:volume*effort/60000000,capacity:daily*days/60000000,...history[days]}
 })
}

// Deadline throughput and total staff effort use different time windows.
function impactFor(g,selected){
 const byHand=run(g,g.size),withTool=run(g,g.size,selected)
 const more=withTool.finished-byHand.finished
 const late=g.size-withTool.finished
 const saved=byHand.minutes-withTool.minutes
 const noun=g.id==='support'?(more===1?'customer':'customers'):g.unit
 const outcome={shipping:'were ready for pickup',support:more===1?'got an answer':'got answers',agency:'were ready for review',insurance:'were ready for agents',property:'were booked on time'}[g.id]
 return {more,late,saved,byHand,withTool,phrase:'more '+noun+' '+outcome+'.'}
}

// Value of avoided effort is a ceiling. Only the monetisable share funds a build.
function economics(v,result,index){
 const setup=v['setup'+index],fee=v['fee'+index],share=v.share
 const annual=result.value*12
 const monthly=result.value*share/100-fee
 const entered=setup>0||fee>0
 return {annual,entered,monthly,cost:setup+12*fee,net:monthly*12-setup,
  payback:entered&&monthly>0?setup/monthly:null}
}

// Even arrivals are rounded up each day, so a full month can use the
// entire time budget whenever total demand reaches this limit.
function demandTest(base,percent){
 const volume=Math.max(1,Math.round(base.volume*(100+percent)/100))
 const v={...base,volume}
 if(volume!==base.volume)v.originalVolume=base.volume
 const runs=businessMonth(v)
 const {daily,efforts}=monthBudget(v)
 const limits=efforts.map(effort=>Math.floor(daily*v.days/effort))
 return {v,runs,limits}
}

;
// story.js
// Each station represents a concrete output from the selected workflow.
const scenes={
 insurance:[['file','folder','mail'],['Client record','Renewal file','Agent alert']],
 property:[['chat','file','mail'],['Request','Work order','Booking']],
 shipping:[['parcel','label','mail'],['Paid order','Courier label','Tracking email']],
 support:[['chat','folder','mail'],['New ticket','Billing queue','Customer reply']],
 agency:[['file','folder','mail'],['Upload','Project folder','Receipt']]
}
const marks={
 parcel:'<path d="M0 -28 32 -12 0 4 -32 -12Z" fill="#f6d5a0"/><path d="M-32 -12 0 4V40L-32 23Z" fill="#c5905a"/><path d="M32 -12 0 4V40L32 23Z" fill="#93653f"/><path d="M-19 -19 13 -3V11L20 7V-6L-12 -22Z" fill="#fff0c8"/><path d="M-24 3l14 7v9l-14 -7" fill="white"/>',
 label:'<rect x="-24" y="-28" width="48" height="63" rx="4" fill="#f6f5ec"/><path d="M-16 -18h23M-16 -10h32M-16 -3H2" stroke="#47616a" stroke-width="3"/><path d="M-15 8v17m4 0V8m8 0v17m5 0V8m4 0v17m9 0V8" stroke="#193036" stroke-width="2"/><path d="M-7 8v17M11 8v17" stroke="#193036" stroke-width="4"/>',
 chat:'<path d="M-31 -12Q-31 -24 -19 -24H19Q31 -24 31 -12V9Q31 20 19 20H-5L-21 34V20Q-31 20 -31 8Z" fill="#9cdef4"/><path d="M-18 -9H17M-18 3H6" stroke="#286075" stroke-width="5"/>',
 folder:'<path d="M-33 25V-22H-8L0 -14H31V25Z" fill="#ce873d"/><path d="M-24 15V-9H23V15" fill="white"/><path d="M-33 26L-26 -3H38L31 26Z" fill="#ffce79"/>',
 file:'<path d="M-24 -29H7L24 -12V32H-24Z" fill="#f2f0e6"/><path d="M7 -29V-12H24" fill="#aab5be"/><path d="M-16 20L-4 1L4 10L13 -1L18 20Z" fill="#708f9c"/><circle cx="-11" cy="-10" r="5" fill="#ffad70"/>',
 mail:'<rect x="-32" y="-20" width="64" height="46" rx="5" fill="#87b8c5"/><path d="M-31 25L0 -1L31 25" fill="#c0dce2"/><path d="M-32 -18L0 9L32 -18" fill="#effeff"/>'
}
function studio(g,s,stage,choice){
 const [icons,names]=scenes[g.id],result=stage===3
 const first=s.records[0],exception=s.records.find(r=>r.review)
 const station=(icon,j)=>{
  const active=j===0||stage>=j,auto=j===choice+1&&result
  const color=auto?'var(--accent)':active?'#bde7f3':'#69838b'
  const actor=j===0?first.id:auto?'Software':'Staff · '+g.times[j-1]+' min'
  return `<g transform="translate(${88+182*j} 117)" style="--lit:${color};--delay:${j*1.12}s" class="${active?'active':''}">
   <ellipse rx="71" ry="23" cy="20" fill="#030d11" opacity=".6"/>
   <path d="M-65 0L0 30L65 0V12L0 43L-65 12Z" fill="#132a33" stroke="#54717a"/>
   <path d="M-65 0L0 -30L65 0L0 30Z" fill="url(#metal)" stroke="var(--lit)" stroke-width="2"/>
   <g class="item"><g transform="translate(0 -41)">${marks[icon]}</g></g>
   <text y="76">${names[j]}</text><text y="101" fill="var(--lit)" class="actor">${actor}</text></g>`
 }
 return `<div class="studio ${result?'playing':''}">
 <svg viewBox="0 0 540 242" role="img" aria-label="${names.map((v,i)=>v+(i?' by '+first.steps[i-1].by:'')).join(', ')}">
 <defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#567480"/><stop offset="1" stop-color="#213b45"/></linearGradient>
 <pattern id="mesh" width="48" height="24" patternUnits="userSpaceOnUse"><path d="M0 12L24 0L48 12L24 24Z" stroke="#84a7ae" opacity=".16" fill="none"/></pattern></defs>
 <rect width="540" height="242" fill="url(#mesh)"/>
 <path d="M88 117H452" stroke="#0e181b" stroke-width="12"/><path d="M88 117H452" stroke="#7fa0a9" stroke-width="2" stroke-dasharray="4 5"/>
 ${result?'<circle class="signal" cx="88" cy="117" r="6" fill="#ecffb7"/>':''}
 ${icons.map(station).join('')}</svg>
 ${result?`<div class="receipt"><b>${g.sample} · ${first.cost} min instead of ${g.times[0]+g.times[1]}</b><div>${first.steps.map((a,i)=>`<div class="log" style="--delay:${(i+1)*1.12}s"><span class="${a.by}">${a.by}</span>${a.output}</div>`).join('')}</div></div>
 <div class="exception"><small>Staff review · ${exception.id}</small><b>${g.risk}</b> ${g.guard}</div>`:''}</div>`
}

;
// rush.js
let rushFrame,resumeRace,pauseRace
const rounds={
 insurance:{
  unit:'File',icon:'file',deadline:'call time',done:'prepared',exception:'records with conflicting details',
  tasks:[
   [0,'June Ellis','Renewal form · Contact details match','Copy June’s details into the file',4],
   [4,'June Ellis','File ready · Assigned agent Maya','Notify Maya',1],
   [5,'Ben Cole','Form says Unit 8 · Client record says Unit 3','Read Ben’s confirmation',0],
   [5,'Ben Cole','“I moved to Unit 8 last month.”','Update the address and prepare the file',4],
   [9,'Ben Cole','Corrected file ready · Assigned agent Dan','Notify Dan',1]
  ],
  titles:['Tell Maya it’s ready.','Two different addresses.','Ben confirmed Unit 8.','Hand off Ben’s file.'],
  notes:['Four files are waiting. Prepare two by hand, then automate one step.','You spent four minutes copying details. Maya needs to know the file is ready.','June’s file is done. Check Ben’s reply before changing his record.','Use the confirmed address. The agent will handle the renewal decision.','Dan can now review the updated file before his call.'],
  fixes:['Fill files from verified records','Alert the assigned agent when a file is ready'],consequence:'miss the call deadline'
 },
 property:{
  unit:'Visit',icon:'chat',deadline:'schedule close',done:'booked',exception:'requests with unclear access',
  tasks:[
   [0,'Ari Cole','Unit 4 · Loose cupboard hinge · Morning approved','Log Ari’s request',1],
   [1,'Ari Cole','Resident available 9–11 · Contractor free at 10','Book 10 am and confirm',3],
   [4,'Nia Khan','Unit 7 · Sticking drawer · Access unclear','Read Nia’s message',0],
   [4,'Nia Khan','“I’ll be home after 2 pm. Please come then.”','Log the request and afternoon access',1],
   [5,'Nia Khan','Resident available after 2 · Contractor free at 3','Book 3 pm and confirm',3]
  ],
  titles:['Find a morning slot.','Can the contractor enter?','Afternoon confirmed.','Book Nia’s visit.'],
  notes:['Four requests are waiting. Book two routine visits, then automate one step.','Match Ari’s approved time to the contractor’s schedule and send a confirmation.','Ari’s visit is booked. Check when Nia can let the contractor in.','Record the access window with the repair details.','Choose an available appointment inside Nia’s approved window.'],
  fixes:['Create work orders from resident forms','Match calendars and send confirmations'],consequence:'miss tomorrow’s schedule'
 },
 shipping:{
  unit:'Order',icon:'parcel',deadline:'pickup',done:'ready',exception:'incomplete addresses',
  tasks:[
 [0,'Maya Ellis','Oak desk tray · Leeds · LS1 4AB','Copy address and print label',3],
 [3,'Maya Ellis','Label printed · Tracking ND-4801','Send Maya her tracking link',1],
 [4,'Sam Patel','Linen tote · York · Postcode missing','Check Sam’s message',0],
 [4,'Sam Patel','“My postcode is YO1 7HH. Thanks, Sam.”','Use YO1 7HH and print the label',3],
 [7,'Sam Patel','Label printed · Tracking ND-4802','Send Sam his tracking link',1],

],
  titles:['Finish Maya’s order.','A missing postcode.','Address confirmed.','Finish Sam’s order.'],
  notes:['Four orders are in. More arrive every minute. Try two by hand, then automate one step.','Three more orders came in while you made one label.','Maya’s order is ready. Sam’s label is blocked until you confirm the postcode.','Sam confirmed the address. You can now finish the label.','Three more orders arrived while you handled the address.'],
  fixes:['Create labels from checkout details','Send the tracking link automatically'],
  consequence:'miss pickup'
 },
 support:{
  unit:'Ticket',icon:'chat',deadline:'sign-off',done:'answered',exception:'billing disputes',
  tasks:[
   [0,'Leo Morgan','“Where can I download my invoice?”','Route to billing',1],
   [1,'Leo Morgan','Help centre · Account → Billing → Invoices','Write and send Leo the steps',5],
   [6,'Nia Cole','“My card shows two charges for one invoice.”','Check the payment history',0],
   [6,'Nia Cole','Two payments have settled. A specialist needs to investigate.','Assign to a billing specialist',1],
   [7,'Nia Cole','“We’ve flagged both payments. Billing will follow up with you today.”','Send Nia a personal reply',5]
  ],
  titles:['Find the invoice steps.','A disputed charge.','Two payments found.','Let Nia know.'],
  notes:['Four tickets are open. Another arrives every two minutes. Handle two, then automate one step.','Leo needs the download instructions. Find the guide and write a reply.','Leo has his answer. Nia needs more than the standard invoice instructions.','Send both payment records to a person who can review the dispute.','A specialist has the case. Tell Nia what happens next. The refund decision stays with billing.'],
  fixes:['Assign tickets by topic','Use approved help articles for routine replies'],
  consequence:'wait overnight for a reply'
 },
 agency:{
  unit:'File',icon:'file',deadline:'review',done:'filed',exception:'uploads without a project reference',
  tasks:[
   [0,'Willow Studio','Brand refresh · identity-final.pdf','File in Brand refresh / Assets',2],
   [2,'Willow Studio','identity-final.pdf saved to Brand refresh / Assets','Send Willow a receipt',1],
   [3,'Finch Design','cover.pdf · Project missing','Read the client’s message',0],
   [3,'Finch Design','“Please use this cover for the annual report.”','File in Annual report / Assets',2],
   [5,'Finch Design','cover.pdf saved to Annual report / Assets','Send Finch a receipt',1]
  ],
  titles:['Confirm delivery.','Which project?','Project confirmed.','Confirm the upload.'],
  notes:['Four files are in. Another arrives every minute. Handle two, then automate one step.','Two uploads arrived while you found the folder. Let Willow know the file is safe.','Finch has two projects. Check which one this file belongs to before saving it.','The client confirmed the destination. Save the cover where the review team can find it.','The file is in the right folder. Confirm receipt so the client knows it arrived.'],
  fixes:['Save uploads to the matching project','Confirm each saved file automatically'],
  consequence:'miss the client review'
 }
}
function practice(i,skip=false){
 currentStep=i
 liveScene.step(skip?0:i)
 if(i&&!skip)cue(i===2?'review':i===5?'ready':'press')
 const r=rounds[game.id],n=game.size,end=i===5
 const batch=run(game,n)
 const [minute,name,detail,label,cost]=end?[60]:r.tasks[i]
 const {arrived,ready,waiting}=snapshotAt(batch,minute)
 const title=end?'What would you automate?':i?r.titles[i-1]:game.goal
 const note=end?'One person can finish only '+ready+' of '+n+' '+game.unit+' in an hour by hand. Choose one task for software to handle.':r.notes[i]
 scene.className=game.id+' rush'
 const prior=i? snapshotAt(batch,r.tasks[i-1][0]).arrived:0
 document.body.classList.remove('results')
 $('#meter').hidden=end
 $('#meter').innerHTML=`<span>${waiting} waiting</span><span>${60-minute} min left</span>`
 scene.innerHTML=`<div class="status"><em>${game.name}</em><span>${60-minute} min to ${r.deadline}</span></div>
 <div class="stock">${end?'<em>By hand · After one hour</em>':''}<div class="row"><b>${waiting} waiting</b><span>${ready} ${r.done}</span></div>
 <div class="parcels" aria-hidden="true">${batch.records.map((record,j)=>`<div class="${j<ready?'packed':j<arrived?'pending':''}" style="--d:${j<prior?-900:(j-prior)*75}ms">${j<arrived?`<svg viewBox="-38 -34 76 80">${marks[r.icon]}</svg>`:''}</div>`).join('')}</div>
 <div class="row">${end?'<span>'+waiting+' '+game.unit+' will '+r.consequence+'.</span>':'<span>'+arrived+' of '+n+' received</span><span>'+(n-arrived)+' to come</span>'}</div></div>`

 panel.innerHTML=`<em>${end?game.title+' · One hour':'Practice · '+r.unit+' '+(i<2?1:2)+' of 2'}</em>
 <h1>${title}</h1>
 <p>${i===0?game.deadline+' ':''}${note}</p>`+
 (end?steps[game.id].map((tool,j)=>action(tool+'<small>'+r.fixes[j]+' · '+game.times[j]+' min saved per routine '+r.unit.toLowerCase()+'</small>','show(3,'+j+')','option')).join('')+
 `<p class="fine">Staff still handle ${r.exception}.</p>`+
 action('Try two '+game.unit+' by hand','practice(0)','text'):
 `<div class="note ${i===2?'hold':''}"><div class="row"><b>${name}</b><code>${batch.records[i<2?0:1].id}</code></div>${detail}</div>`+
 action(label+' →','practice('+(i+1)+')')+
 `<p class="fine">${cost?'Adds '+cost+' simulated min · No live timer':'Check the details before continuing.'}</p>`+
 action('Choose what to automate','practice(5,true)','text'))
 const heading=$('h1')
 heading.tabIndex=-1
 heading.focus({preventScroll:true})
 if(i&&!skip&&matchMedia('(max-width:800px)').matches)panel.scrollIntoView({block:'nearest'})
 else window.scrollTo(0,0)
}
function lanes(){
 const r=rounds[game.id]
 return `<div class="race"><div class="row"><b id="minute">At ${r.deadline}</b><span id="received"></span></div>${['By hand','With software'].map((v,i)=>`<div class="row"><span>${v}</span><b id="score${i}"></b></div><div class="lane" style="--cell:${100/game.size}%" aria-hidden="true"><div></div><div></div></div>`).join('')}<div class="key"><span>${r.done}</span><span>Waiting</span><span>Yet to arrive</span></div><button class="text finish" onclick="race(true)">Jump to ${r.deadline} →</button></div>`
}
function race(finish=false,minute=0,restoring=false){
 if(!finish&&!restoring)cue("activate")
 cancelAnimationFrame(rushFrame)
 resumeRace=null
 const batches=[run(game,game.size),run(game,game.size,choice)]
 liveScene.start()
 const strips=[...panel.querySelectorAll('.lane')]
 panel.classList.add('racing')
 const start=performance.now()
 let origin=start-minute*75
 let last=-1
 pauseRace=()=>{
  if(resumeRace||last<0||last===60)return
  cancelAnimationFrame(rushFrame)
  resumeRace=()=>{origin=performance.now()-last*75;rushFrame=requestAnimationFrame(render)}
 }
 function render(t){
 if(last>=0&&(document.hidden||document.querySelector('dialog[open]'))){pauseRace();return}
 const m=Math.min(60,Math.max(0,Math.floor((t-origin)/75)))
 if(last!==m){
 last=m;roundMinute=m
 $('#minute').textContent=m===60?'At '+rounds[game.id].deadline:m+' min elapsed'
 let manual=0
 batches.forEach((batch,i)=>{
 const {arrived,ready,waiting}=snapshotAt(batch,m)
 if(i===0)manual=ready
 else{dialFrame(m,ready-manual);liveScene.update(ready,batch.records[ready])}
 $('#received').textContent=arrived+' '+game.unit+' in'
 $('#score'+i).textContent=ready+' '+rounds[game.id].done+' · '+waiting+' waiting'
 strips[i].children[0].style.width=ready*100/game.size+'%'
 strips[i].children[1].style.width=waiting*100/game.size+'%'
 })
 }
 if(m<60)rushFrame=requestAnimationFrame(render)
 else{
 pauseRace=null
 if(!restoring)cue(batches[1].finished===game.size?'win':'review')
 liveScene.finish()
 unveil()
 }
 }
 render(finish||quietMotion.matches?start+4500:start)
}

;
// outreach.js
// Shared URLs contain only a public scenario name and task slug.
const journeys={
 shipping:[['courier-labels','Still copying addresses into a courier portal?'],['tracking-emails','Who sends each tracking link?']],
 support:[['ticket-routing','Who sorts the support inbox?'],['routine-replies','How often do you write the same reply?']],
 agency:[['client-uploads','Where do client uploads end up?'],['file-receipts','Do clients have to ask if a file arrived?']],
 insurance:[['renewal-files','Preparing every renewal file by hand?'],['agent-alerts','How do agents know a file is ready?']],
 property:[['repair-requests','Who turns repair requests into work orders?'],['visit-scheduling','Still matching calendars by hand?']]
}
function readJourney(hash){
 const [id,slug,...rest]=hash.slice(1).split('/')
 const g=games.find(item=>item.id===id)
 const index=g&&!rest.length?journeys[id].findIndex(([s])=>s===slug):-1
 return {g,index}
}
function journeyURL(base,id,index){
 const url=new URL(base)
 url.search=''
 url.hash=id+'/'+journeys[id][index][0]
 return url.href
}
function sharedEntry(index){
 const options=panel.querySelectorAll('.option')
 panel.querySelector('h1').textContent=journeys[game.id][index][1]
 panel.querySelector('em').textContent=game.title+' · A simulation by Denzel Shato'
 const target=options[index]
 target.classList.add('featuredTask')
 target.insertAdjacentHTML('afterbegin','<span>Try this first</span>')
 options[0].before(target)
}
function linkPicker(index){
 const box=$('#shareScenario')
 box.innerHTML='<div class="modalBar"><em>Share a simulation</em><button aria-label="Close sharing" onclick="this.closest(\'dialog\').close()">×</button></div>'+
 '<h2 id="shareTitle">Choose a starting point</h2><label>Business<select id="shareBusiness">'+games.map(g=>'<option value="'+g.id+'">'+g.title+'</option>').join('')+'</select></label>'+
 '<label>Task<select id="shareTask"></select></label><p id="shareQuestion"></p>'+
 '<label>Scenario link<input id="scenarioURL" readonly></label><button class="primary">Copy link</button>'+
 '<div role="status"></div><p class="fine">Only the example and task are shared. Estimates, tool names and enquiries stay in this tab. Recipients need access to this site.</p>'
 const business=$('#shareBusiness'),task=$('#shareTask'),field=$('#scenarioURL'),status=box.querySelector('[role=status]')
 function refresh(){
  field.value=journeyURL(location.href,business.value,+task.value)
  $('#shareQuestion').textContent=journeys[business.value][task.value][1]
  status.textContent=''
 }
 function list(i){
  task.innerHTML=steps[business.value].map((name,j)=>'<option value="'+j+'">'+name+'</option>').join('')
  task.value=String(i)
  refresh()
 }
 business.value=game.id
 list(index)
 business.onchange=()=>list(0)
 task.onchange=refresh
 field.onclick=()=>field.select()
 box.querySelector('.primary').onclick=async()=>{
  const value=field.value
  try{await navigator.clipboard.writeText(value);if(value===field.value)status.textContent='Link copied'}
  catch{field.focus();field.select();status.textContent='Copy the selected link.'}
 }
 box.showModal()
}

;
// play.js
const $=q=>document.querySelector(q),scene=$('#scene'),panel=$('aside'),dialog=$('dialog')
const action=(label,code,cls='primary')=>`<button class="${cls}" onclick="${code}">${label}</button>`
let game,choice
function restart(resume=false){
 const route=readJourney(location.hash)
 game=route.g||games[0]
 $('#shareScenario').close()
 setWorld(game.id)
 $('#worlds span').textContent=game.title
 $('#worlds').setAttribute('aria-label','Switch simulation · '+game.title)
 $('#meter').hidden=false
 $('#introCall').close()
 $('#picker').close()
 $('#rules').textContent=`Each job takes ${game.times.join(' + ')} minutes. Staff handle both steps on one in ${game.every} jobs. Four arrive at opening, then one every ${game.interval===2?"two minutes":"minute"} until all ${game.size} arrive. The second needs review, then every ${game.every} after that.`
 dialog.close()
 $("#flow").close();document.body.classList.remove("complete")
 showcase.close()
 choice=-1
 cancelAnimationFrame(rushFrame)
 resumeRace=pauseRace=null
 panel.classList.remove("racing")
 if(!document.body.classList.contains('intro'))countAction('view',game.id)
 const state=resume&&route.index<0&&roundsInTab[game.id]
 if(state?.choice>=0)show(3,state.choice,state.complete,state.minute)
 else {practice(state?.step??5,true);if(route.index>=0)sharedEntry(route.index)}
}
function show(step,selected,finished=false,minute=0){
 $('#meter').hidden=true
 document.body.classList.add('results')
 document.body.classList.remove('complete')
 choice=selected
 countAction('start',game.id,choice)
 const g=game
 scene.className=g.id
 scene.innerHTML=leadDial(g)
 panel.innerHTML='<em>One simulated hour</em><h1>Can you beat the deadline?</h1><p><b>'+g.tools[choice]+'.</b> '+g.how[choice]+'</p>'+lanes()
 race(finished,minute,finished)
 if(panel.classList.contains('racing'))focusResult()
}
function focusResult(){
 if(document.querySelector("dialog[open]"))return
 const title=panel.querySelector('h1')
 title.tabIndex=-1
 title.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function unveil(){
 countAction('finish',game.id,choice)
 const g=game,other=1-choice,r=rounds[g.id]
 const {more,late,saved,byHand,withTool,phrase}=impactFor(g,choice)
 const win=late===0
 const remaining={insurance:['Preparing files','Notifying agents'],property:['Logging requests','Booking visits'],shipping:['Making labels','Sending tracking emails'],support:['Routing tickets','Writing replies'],agency:['Filing uploads','Sending receipts']}[g.id][other]
 const automated={
  insurance:['Software filled renewal files from verified records.','Agents received automatic alerts.'],
  property:['Resident forms created work orders.','Software matched calendars and confirmed visits.'],
  shipping:['The courier created labels from checkout details.','Customers received tracking emails automatically.'],
  support:['Software routed tickets by topic.','Software answered routine questions.'],
  agency:['The portal filed uploads by project.','The portal sent receipts automatically.']
 }[g.id][choice]
 const detail=win?'Staff handled '+withTool.checks+' exceptions and finished all '+g.size+' '+g.unit+' on time.':late+' '+g.unit+' still waiting. '+remaining+' still takes '+g.times[other]+' minutes per '+r.unit.toLowerCase()+'.'
 const chart=panel.querySelector('.race')
 chart.querySelector('.finish').remove()
 chart.querySelector('.key').lastElementChild.remove()
 chart.querySelector('#received').textContent=g.size+' '+g.unit
 scene.innerHTML='<div class="reportTop"><em>One hour · '+g.name+'</em>'+action('↻ Replay','replay()','replay')+'</div><div class="saving"><strong>'+saved+' min saved overall</strong><span>Staff time for all '+g.size+' '+g.unit+' fell from '+byHand.minutes+' to '+withTool.minutes+' minutes.</span></div>'+action('See how it works →','openFlow()','explain')
 scene.querySelector('.saving').before(chart)
 panel.classList.remove('racing')
 document.body.classList.add('complete')
 document.body.dataset.verdict=win?'met':'miss'
 panel.innerHTML='<em class="verdict '+(win?'met':'miss')+'">'+(win?'Deadline met':'Deadline missed')+' · Simulation</em>'+
 '<h1><span>'+more+'</span> '+phrase+'</h1>'+
 '<div class="mobileImpact">'+byHand.finished+' → '+withTool.finished+' on time · '+saved+' min saved overall</div>'+
 '<p><b>'+automated+'</b> '+detail+'</p>'+
 (win?action('See the monthly impact →','monthlyImpact()'):action('Try '+steps[g.id][other].toLowerCase()+' instead →','show(3,'+other+')'))+
 (win?action('Compare with '+steps[g.id][other].toLowerCase(),'show(3,'+other+')','text'):action('See the monthly impact','monthlyImpact()','text'))+
 workCard(choice)+'<div class="links">'+contact(choice)+'<button class="shareLink" onclick="linkPicker(choice)" aria-haspopup="dialog">Share scenario ↗</button></div>'
 revealImpact()
 focusResult()
}
function openFlow(){
 const flow=$('#flow')
 flow.innerHTML='<div class="modalBar"><button onclick="switcher()">Switch simulation ▾</button><button aria-label="Close workflow" onclick="this.closest(&quot;dialog&quot;).close()">×</button></div><em>'+game.name+' · Example</em><h2 id="flowTitle">'+game.tools[choice]+'</h2><p>'+game.how[choice]+'</p>'+studio(game,run(game,game.size,choice),3,choice)+workCard(choice)
 flow.innerHTML+=action("Try this with your tools →","showPilot(choice)","tryTools")
 if(!flow.open)flow.showModal()
 flow.scrollTop=0
 focusDialogTitle(flow)
}
function replay(){show(3,choice)}
