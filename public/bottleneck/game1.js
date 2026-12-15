// work.js
const builds={
 desk:{name:'AI Support Desk',slug:'ai-support-desk'},
 portal:{name:'Taskly',slug:'taskly',preview:'https://tasklyproject.vercel.app/'},
 chat:{name:'ChatFlow',slug:'chatflow'}
}
// The first two screens show the evidence for this particular scenario.
const examples={
 insurance:[
  ['portal','TK-06','See one client’s records','Taskly brings the client’s projects, files and activity into a single record.','Client file','I’d use verified client details to prepare renewal files and flag conflicts for the agent.','TK-01'],
  ['desk','SD-02','See how work reaches a reviewer','AI Support Desk gives staff a queue of cases that need attention.','Review queue','I’d alert the assigned agent when a file is ready and keep unacknowledged alerts visible.','SD-review']
 ],
 property:[
  ['portal','TK-03','Explore a client portal','In Taskly, clients can see activity and progress without asking the team for an update.','Portal','I’d give residents a place to log repair details, access windows and photos, then check progress.','TK-08'],
  ['portal','TK-08','See a client handoff','Taskly keeps review dates and project documents in the client conversation.','Messages','I’d match approved access windows to contractor calendars, confirm visits and send conflicts to staff.','TK-03']
 ],
 shipping:[
  ['desk','SD-02','See an exception queue','AI Support Desk shows how staff can handle exceptions separately from routine work.','Review queue','I’d connect checkout to your courier and hold incomplete addresses for correction before printing labels.','SD-review'],
  ['desk','SD-04','See the check before a resend','When a send is uncertain, AI Support Desk asks staff to check delivery before trying again.','Delivery check','I’d send the tracking number from your courier and record each attempt against the order.','SD-02']
 ],
 support:[
  ['desk','SD-02','See how tickets reach staff','AI Support Desk groups escalated tickets by priority and explains why each one needs attention.','Review queue','I’d route requests from your inbox to the right team and agree on who owns urgent cases.','SD-review'],
  ['desk','SD-03','See how replies are checked','AI Support Desk uses help articles to guide replies. Compare an article with a separate case where the draft went beyond its source.','Help article','I’d connect your help articles to your inbox and send unsupported answers to staff for approval.','SD-01']
 ],
 agency:[
  ['portal','TK-06','See how client files are organised','Taskly gives each client a record with their projects, files and activity together.','Client file','I’d give each project its own upload link and send files with missing references to staff for review.','TK-01'],
  ['portal','TK-08','See what the client receives','Taskly keeps files, feedback and next steps in the client’s conversation.','Messages','I’d confirm each upload after it is stored, including the project name and a link to the saved file.','TK-03']
 ]
}
const related={
 chat:['chat','CF-01','See delivery and read receipts','ChatFlow shows delivery and read status in a one-to-one conversation. That distinction matters when a team needs to know whether someone has seen a message.','Conversation with message status','A business version could link conversations to a client record and flag messages that still need a response.']
}
const captions={
 'SD-01':['Article check','The coverage check flags a suggested step that the export article doesn’t mention.'],
 'SD-review':['Staff approval','A reviewer can edit, approve or reject the draft for the export issue before it goes to the customer.'],
 'SD-02':['Review queue','Each row shows the request, its priority and why it needs a person. The first ticket concerns a stalled export.'],
 'SD-03':['Help article','The team can edit or deactivate the guidance used to answer password reset questions.'],
 'SD-04':['Delivery check','Staff can check the send status or record a confirmed outcome before retrying.'],
 'TK-01':['Project detail','The packaging project shows its deadline, progress and team alongside its invoices.'],
 'TK-03':['Client portal','Clients can track recent activity and check the status of shared projects.'],
 'TK-06':['Client file','The client record links to files and shows the progress of each project.'],
 'TK-08':['Messages','Artwork and handover documents appear alongside the client’s feedback and the next review date.'],
 'CF-01':['Conversation','Delivery and read status appear alongside the conversation.'],
 'CF-03':['Call history','Previous calls are listed together.']
}
function screenFiles(id){
 if(id==='SD-review')return {desktop:'work/SD-01-full.png',mobile:'work/SD-review-mobile.png'}
 const full=['SD-01','SD-04'].includes(id)
 const mobile=id.startsWith('TK-')?id+'-mobile.webp':['SD-03','SD-04'].includes(id)?id+'-mobile.png':''
 return {desktop:'work/'+id+(full?'-full.png':'.webp'),mobile:mobile?'work/'+mobile:''}
}
function workCard(index){
 const [key,image,title]=examples[game.id][index]
 return `<button class="workCard" onclick="openWork(${index})" aria-haspopup="dialog">
 <img alt="" width="82" height="52" src="work/${image}.webp">
 <span><small>Denzel’s work · ${builds[key].name}</small><b>${title}</b></span><span aria-hidden="true">→</span></button>`
}
const showcase=document.querySelector('#showcase')
function openWork(index,chat=false){
 countAction('project',game.id,index)
 const [key,image,title,why,caption,custom,second='CF-03']=chat?related.chat:examples[game.id][index]
 const project=builds[key]
 const external=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`
 showcase.innerHTML=`<div class="modalBar"><button onclick="switcher()">Switch simulation ▾</button><button onclick="showcase.close()" aria-label="Close project">×</button></div><em>Built by Denzel Shato · Portfolio project</em>
 <h2 id="workName" tabindex="-1">${project.name}</h2>
 <p>${why}</p>
 <div class="screens"><button aria-pressed="true">${caption}</button><button aria-pressed="false">${captions[second][0]}</button></div>
 <a class="capture" target="_blank" rel="noopener noreferrer"></a>
 <p class="evidence" aria-live="polite"></p>
 <div class="fine">Sample data · Open the full screenshot ↗</div>
 <div class="note"><b>What I’d build for you</b><br>${custom}</div>
 <div class="destinations">${external('https://denzelshato.com/work/'+project.slug+'/','Read the case study')}${project.preview?external(project.preview,'Explore Taskly'):''}${contact(index)}</div>
 ${game.id!=='agency'&&game.id!=='property'?'':action(chat?'← Back to '+builds[examples[game.id][index][0]].name:'Also see ChatFlow · Message status →','openWork('+index+','+(!chat)+')','text')}
 `
 const tabs=showcase.querySelectorAll('.screens button')
 function select(n){
  const link=showcase.querySelector('.capture')
  const id=[image,second][n],files=screenFiles(id)
  link.href=files.desktop
  link.dataset.screen=id
  const [label,detail]=captions[id]
  link.innerHTML='<picture>'+(files.mobile?'<source media="(max-width: 520px)" srcset="'+files.mobile+'">':'')+'<img src="'+files.desktop+'" alt="'+project.name+' · '+label+'"></picture>'
  showcase.querySelector('.evidence').textContent=detail
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===n))
 }
 tabs.forEach((t,i)=>t.onclick=()=>select(i))
 select(0)
 if(!showcase.open)showcase.showModal()
 showcase.scrollTop=0
 document.querySelector('#workName').focus({preventScroll:true})
}

;
// direction.js
// The title screen previews a set without starting or replacing a round.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
let reduceEffects=motionPreference.matches
const quietMotion={get matches(){return reduceEffects}}
let previewTimer
function wirePreviews(){
 const cards=$('#launch').querySelectorAll('button')
 cards.forEach((card,i)=>{
  const id=games[i].id
  card.dataset.set=id
  card.classList.toggle('lit',id===document.body.dataset.world)
  const preview=()=>{
   clearTimeout(previewTimer)
   if(!document.body.classList.contains('intro')||document.querySelector('dialog[open]'))return
   setWorld(id)
  }
  card.onpointerenter=e=>{
   if(e.pointerType==='mouse'){
    clearTimeout(previewTimer)
    previewTimer=setTimeout(preview,115)
   }
  }
  card.onpointerleave=()=>clearTimeout(previewTimer)
  card.onfocus=preview
 })
}
function sceneTitle(id){
 const index=games.findIndex(g=>g.id===id)
 const caption=$('#sceneTitle')
 for(const card of $('#launch').children)card.classList.toggle('lit',card.dataset.set===id)
 caption.innerHTML='<em>0'+(index+1)+' &nbsp; / &nbsp; 05</em><strong>'+games[index].name+'</strong><span>'+games[index].deadline+'</span>'
 if(!quietMotion.matches&&document.body.classList.contains('intro')){
  caption.getAnimations().forEach(a=>a.cancel())
  caption.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})
 }
}

// One tick per simulated minute. The lead is derived from the same snapshots
// as the comparison bars, including time spent on manual exceptions.
function leadDial(g){
 const ticks=Array.from({length:60},(_,i)=>'<path transform="rotate('+i*6+' 100 100)" d="M100 6v'+(i%5?4:10)+'" stroke-width="'+(i%5?1:2)+'"/>').join('')
 return '<div class="dial" aria-hidden="true"><svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="99" stroke="#ffffff38"/><g stroke="#fff2d697">'+ticks+'</g><circle cx="100" cy="100" r="79" stroke="#ffffff28"/><circle id="elapsedArc" cx="100" cy="100" r="79" stroke="currentColor" stroke-width="2.5" transform="rotate(-90 100 100)" pathLength="60" stroke-dasharray="60" stroke-dashoffset="60"/><circle id="dialPin" fill="currentColor" cx="100" cy="21" r="4"/></svg><div><small>vs. by hand</small><strong id="ahead">+0</strong><span id="dialUnit">'+g.unit+' '+rounds[g.id].done+'</span></div></div>'
}
function dialFrame(m,lead){
 $('#elapsedArc').setAttribute('stroke-dashoffset',60-m)
 $('#dialPin').setAttribute('transform','rotate('+6*m+' 100 100)')
 const counter=$('#ahead')
 const label='+'+lead
 if(counter.textContent!==label){
  counter.textContent=label
  const r=rounds[game.id]
  $('#dialUnit').textContent=(lead===1?r.unit.toLowerCase():game.unit)+' '+r.done
  if(!quietMotion.matches)counter.animate([{color:'#fff'},{color:'var(--accent)'}],{duration:95})
 }
}
function revealImpact(){
 if(quietMotion.matches||motionPreference.matches)return
 const number=panel.querySelector('h1 span')
 // Roll into the final value without announcing intermediate results.
 const value=number.textContent
 panel.querySelector('h1').setAttribute('aria-label',panel.querySelector('h1').textContent)
 number.innerHTML=[...value].map((digit,i)=>{
  const sequence=Array.from({length:5},(_,k)=>(Number(digit)+6+k)%10)
  return '<i aria-hidden="true"><b style="animation-delay:'+(90+i*85)+'ms">'+sequence.join('<br>')+'</b></i>'
 }).join('')
 const last=number.lastElementChild.firstElementChild
 const settle=()=>{number.textContent=value}
 last.addEventListener('animationend',settle,{once:true})
 last.addEventListener('animationcancel',settle,{once:true})
}

;
// cinema.js
if(location.hash)document.body.classList.remove('intro')
function openTitle(){
 rememberRound()
 history.replaceState(null,'',location.pathname+location.search)
 document.body.classList.add('intro')
 restart()
 drawLaunch()
 $('#launch button').focus({preventScroll:true})
}
let sceneRequest=0
function setWorld(id){
 clearTimeout(previewTimer)
 if(document.body.dataset.world===id)return
 const request=++sceneRequest
 document.body.dataset.world=id
 sceneTitle(id)
 mix.scene(id)
 const backdrop=$('#set')
 const plate=new Image()
 plate.decoding='async'
 plate.alt=''
 plate.className='plate'
 plate.fetchPriority='high'
 plate.onload=()=>{
  if(request!==sceneRequest)return
  const old=backdrop.querySelector(".plate")
  if(old){
   plate.classList.add('arriving')
   backdrop.querySelectorAll('.outgoing').forEach(el=>el.remove())
   old.classList.replace("plate","outgoing")
   if(quietMotion.matches)old.remove()
   else old.animate([{opacity:1},{opacity:0}],{duration:480,easing:"ease-in-out",fill:"forwards"}).finished.then(()=>old.remove(),()=>old.remove())
  }
  backdrop.prepend(plate)
  liveScene.load(id)
  if(old&&!quietMotion.matches)$('#motion').animate([{opacity:0},{opacity:1}],{duration:440})
 }
 plate.onerror=()=>{
  if(request!==sceneRequest)return
  if(!plate.src.includes('/thumbs/'))plate.src='thumbs/'+id+'.webp'
  else backdrop.querySelector('.plate')?.remove()
 }
 plate.src='sets/'+id+'.webp'
 const weather=$('#atmos')
 weather.replaceChildren()
 const rain=id==='support'||id==='insurance'
 for(let j=0;j<(rain?68:36);j++){
  const mote=document.createElement('i')
  mote.style.cssText=`left:${id==='insurance'?75+Math.random()*24:Math.random()*(rain?61:97)}%;top:${rain?12+Math.random()*30:Math.random()*96}%;animation-delay:-${Math.random()*9}s;animation-duration:${rain?.55+Math.random():5+Math.random()*7}s`
  weather.append(mote)
 }
}

;
// crew.js
// 24 poses per full stride. Distance changes with projected height.
const crew=(()=>{
 const actors=new Map()
 let actor,phase=0,id
 function load(scene){
  id=scene;phase=scene==='shipping'?5.9:scene==='agency'?1.6:.65
  const asset=({insurance:'support',property:'agency'})[id]||id
  if(!actors.has(asset)){
   const image=new Image()
   image.src='crew/'+asset+'.webp'
   actors.set(asset,image)
  }
  actor=actors.get(asset)
 }
 function draw(c,dt){
  if(!actor?.naturalWidth)return
  const depot=id==='shipping',loft=id==='agency'
  const loop=depot?18:loft?16:14
  phase=(phase+dt*(depot?.94:1.03))%loop
  const f=Math.floor(phase*24)%24
  let x,y,h
  if(id==='insurance'){
   x=85+phase*47;y=130;h=77
   if(x>393)return
  }else if(id==='property'){
   x=138+phase*59;y=189;h=97
   if(x>352)return
  }else if(depot){
   x=-58+1050*Math.expm1(.055*phase)
   if(x>740)return
   y=350+.366*x;h=103+.098*x
  }else if(loft){
   x=169+53*phase;y=114-.014*x;h=87
   if(x>635)return
  }else{
   x=662+56*phase;y=242+.026*(x-670);h=92
   if(x>880)return
  }
  c.save()
  if(id==='insurance'){
   c.beginPath();c.rect(130,38,236,91);c.clip()
   c.beginPath();c.rect(0,0,836,471)
   for(const y of [101,109,118])c.rect(125,y,250,2)
   c.clip('evenodd')
   c.filter='brightness(58%)'
  }else if(id==='property'){
   c.beginPath();c.rect(174,71,124,119);c.clip()
   c.beginPath();c.rect(0,0,836,471)
   c.rect(174,150,126,40);c.rect(194,72,6,78);c.rect(274,72,6,78)
   c.clip('evenodd')
   c.filter='brightness(66%)'
  }else if(loft){
   // Behind the tree, mezzanine handrail, balusters and stairwell.
   c.beginPath()
   c.moveTo(240,1);c.lineTo(600,1);c.lineTo(600,109);c.lineTo(268,109)
   c.lineTo(260,80);c.lineTo(243,66);c.closePath();c.clip()
   c.beginPath();c.rect(0,0,836,471)
   c.rect(236,82,367,2.5)
   for(const post of [272,328,382,438,489,554])c.rect(post,84.5,2,24.5)
   c.clip('evenodd')
   // The walking path runs between the display tables and the rail.
   c.beginPath();c.rect(0,0,836,471);c.rect(220,80,52,40);c.clip("evenodd")
   if(x<206||x>623){c.restore();return}
  }else if(!depot){
   c.beginPath();c.rect(704,106,132,149)
   for(const post of [730,803,823])c.rect(post,108,3,145)
   c.clip('evenodd')
   c.filter='brightness(73%)'
  }
  c.save();c.translate(x,y-2);c.scale(h*.34,h*.069)
  const shade=c.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'#140802ca');shade.addColorStop(1,'#160b0200')
  c.fillStyle=shade;c.fillRect(-1,-1,2,2);c.restore()
  const sprite=()=>c.drawImage(actor,(f%6)*168,Math.floor(f/6)*224,168,224,-h*.375,-h*.953,h*.75,h)
  c.translate(x,y)
  if(depot){
   c.save();c.transform(1,0,-.27,-.38,0,0);c.globalAlpha=.19;sprite();c.restore()
  }
  sprite();c.restore()
 }
 return {draw,load}
})()

;
// motion.js
// Coordinates follow the perspective of each 836 x 470.5 scene.
const liveScene=(()=>{
 const canvas=$('#motion'),c=canvas.getContext('2d'),signal=$('#signal')
 const compact=matchMedia('(max-width: 800px)')
 let suspended=false
 let world,frame,previous=0,time=0,travel=0,burst=-10,racing=false,count=-1,hold=false
 const tau=Math.PI*2
 function resizeCanvas(){
  const scale=compact.matches?1:2
  canvas.width=836*scale
  canvas.height=471*scale
  c.setTransform(scale,0,0,scale,0,0)
  sync()
 }
 function glow(x,y,r,color,strength){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'transparent')
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=strength
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
 }
 function poly(fill,...points){
  c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath()
  c.fillStyle=fill;c.fill()
 }
 // Project a rolling track with variable width into the loading bay.
 const track=[[678,185,12],[645,201,17],[615,218,21],[602,241,24],[613,261,26],[622,282,29],[617,303,31],[594,323,35],[588,343,36],[602,365,39],[633,388,42]]
 function station(p){
  const i=Math.min(9,Math.floor(p)),u=p-i,a=track[Math.max(0,i-1)],b=track[i],d=track[i+1],e=track[Math.min(i+2,10)]
  return b.map((v,j)=>v+(d[j]-a[j])*u/2+(2*a[j]-5*v+4*d[j]-e[j])*u*u/2+(3*(v-d[j])+e[j]-a[j])*u*u*u/2)
 }
 function depot(dt,active){
  c.save()
  c.beginPath();c.moveTo(672,175);c.lineTo(672,287);c.lineTo(613,321);c.lineTo(613,410);c.lineTo(520,410);c.lineTo(520,175);c.clip()
  travel=(travel+dt*(racing?(hold?.7:choice===0?3.7:1.75):active?2.2:.6))%12
  for(let i=0;i<90;i++){
   const [x,y,w]=station(i/9),[X,Y,W]=station((i+1)/9)
   const edge=(k,l,color)=>poly(color,[x+w*k,y],[x+w*l,y],[X+W*l,Y+.35],[X+W*k,Y+.35])
   edge(-1,1,'#302825');edge(-1,-.93,'#91745b');edge(.92,1,'#544945')
   edge(-.99,-.975,'#ffc891');edge(.94,.966,'#ddc4a1')
  }
  for(let i=0;i<58;i++){
   const p=(i/58*10+travel%(10/58))%10,[x,y,w]=station(p)
   const g=c.createLinearGradient(x-w,y,x+w,y)
   g.addColorStop(0,'#514944');g.addColorStop(.38,'#bca390');g.addColorStop(.72,'#827268');g.addColorStop(1,'#443c37')
   c.fillStyle=g;c.fillRect(x-w*.91,y,w*1.82,1.95)
   c.fillStyle='#ffe1bd88';c.fillRect(x-w*.91,y,1.82*w,.5)
  }
  for(let i=0;i<8;i++){
   const p=i*1.5+travel%1.5
   if(p>=10)break
   const [x,y,w]=station(p)
   c.save();c.translate(x,y);c.scale(w/32,w/32)
   c.shadowColor='#130900ba';c.shadowBlur=9;c.shadowOffsetY=7
   poly('#3f2719',[-14,-9],[16,-7],[11,2],[-14,0])
   c.shadowColor='transparent'
   poly('#985732',[-14,-18],[9,-15],[9,2],[-14,0])
   poly('#64371f',[9,-15],[16,-23],[16,-6],[9,2])
   poly('#d89357',[-14,-18],[-7,-26],[16,-23],[9,-15])
   poly('#ffca87',[-5,-17],[2,-25],[6,-24.5],[-1,-16.5])
   poly('#c69160',[-5,-17],[-1,-16.5],[-1,-10],[-5,-10])
   poly('#fff1d1',[2,-19],[5,-23],[13,-22],[10,-18])
   c.restore()
  }
  c.restore()
  glow(813,389,13,'#ff1706',.45+.25*Math.sin(time*3))
  glow(418,280,20,'#a0daff',active?.65:.1)
  const color=hold?'#ff8539':'#76ffcf'
  for(let i=0;i<8;i++){
   const [x,y,w]=station(2+i*.84)
   glow(x-w,y,6,color,active?.85:.12)
  }
 }
 function office(active){
  const support=world==='support'
  const screens=support?[[426,250,29,33],[462,245,29,32],[169,216,35,26],[301,210,17,19],[633,217,23,27]]:[[419,196,18,17]]
  screens.forEach(([x,y,w,h],i)=>{
   c.save();c.transform(1,-.12,.03,1,x,y)
   c.fillStyle=support?'#1b343fee':'#373331ee';c.fillRect(0,0,w,h)
   for(let j=0;j<5;j++){
    const f=(time*(racing?3:.65)+i+j)%5
    c.fillStyle=f<1?(hold?'#ffc066':'#84ffe0'):'#c8ddef77'
    c.fillRect(2,2+j*h/5,w*(.5+.31*Math.sin(j+2)**2),h/12)
   }
   c.restore()
   glow(x+w/2,y+h/2,w*1.5,hold?'#ff9142':'#82dcff',active?.52:.18+.07*Math.sin(i+time*2))
  })
  if(support){
   // Traffic passing behind the rain-streaked windows.
   for(const x of [114,248,391,544]){
    const pos=x+(time*17+x)%79
    glow(pos,168+8*Math.sin(x),6,'#ffba74',.53)
    glow(pos+4,168+8*Math.sin(x),5,'#ffc991',.45)
   }
  }else{
   glow(710,108,118,'#ffc369',.23+.08*Math.sin(time*.8))
   for(let i=0;i<8;i++){
    const t=(time*.15+i*.43)%1
    c.save();c.translate(680+i*19+10*Math.sin(13*t+i),200*t);c.rotate(8*t+i)
    c.fillStyle='#ffcd78';c.globalAlpha=.85*Math.sin(Math.PI*t)
    c.beginPath();c.ellipse(0,0,3.4,1.4*Math.abs(Math.sin(18*t)),0,0,tau);c.fill();c.restore()
   }
  }
 }
 // A transfer ends at the staff station when a job needs human review.
 function transfer(){
  const points={insurance:[[375,225],[467,160],[574,265]],property:[[467,148],[519,104],[549,141]],shipping:[[417,280],[541,166],[611,250]],support:[[186,222],[350,113],[444,252]],agency:[[430,202],[536,136],[550,289]]}[world]
  const [a,b,d]=hold?points.slice().reverse():points
  const at=t=>a.map((v,i)=>v*(1-t)**2+2*b[i]*t*(1-t)+d[i]*t*t)
  const t=racing?(time-burst)%1:(time-burst)/1.15
  if(t<0||t>=1)return
  const color=hold?'#ffc275':'#a3ffde'
  c.save();c.globalAlpha=Math.min(1,8*t,8*(1-t))
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d)
  c.strokeStyle=color+'88';c.lineWidth=.85;c.setLineDash([2,3]);c.stroke()
  for(let i=0;i<18;i++)glow(...at(Math.max(0,t-i*.006)),3,color,.55-i*.03)
  glow(...at(t),10,color,.85)
  c.restore()
 }
 function draw(now){
  frame=0
  if(!world||quietMotion.matches||document.hidden||suspended)return
  frame=requestAnimationFrame(draw)
  if(now-previous<(racing?38:compact.matches?82:54))return
  const dt=Math.min(.08,(now-previous)/1000);previous=now;time+=dt
  const active=racing||time-burst<1.15
  if(world==="shipping")c.clearRect(0,146,836,325)
  else c.clearRect(75,0,761,355)
  if(world==='shipping')depot(dt,active)
  else if(world==='insurance'){
   glow(490,248,36,'#ffb359',.12+.04*Math.sin(time))
   glow(374,222,21,hold?'#ff9843':'#82dcff',active?.58:.09)
   for(const [x,y] of [[690,185],[730,190],[821,212]]){
    const light=.33+.24*Math.sin(time*1.6+x)
    glow(x,y,9,x===690?'#cceeff':'#ff4730',light)
    glow(x,y+13,10,'#ff6e48',light*.4)
   }
  }else if(world==='property'){
   glow(803,21,94,'#ffda8c',.21+.09*Math.sin(time))
   glow(547,140,17,hold?'#ff9843':'#89ffea',active?.8:.12)
   c.save();c.transform(1,.055,-.1,1,445,134)
   for(let k=0;k<7;k++){
    const selectedRow=k===Math.floor(time*(active?4:.6))%7
    c.fillStyle=selectedRow?(hold?'#ed9e54':'#75c8bd'):'#ffffff4a'
    c.fillRect(0,6+4*k,20,2.5)
   }
   c.restore()
  }else office(active)
  crew.draw(c,dt)
  if(active)transfer()
 }
 function sync(){
  cancelAnimationFrame(frame);c.clearRect(0,0,836,471);draw(performance.now())
 }
 document.addEventListener('visibilitychange',sync)
 compact.addEventListener('change',resizeCanvas)
 resizeCanvas()
 function status(label,warn=false){
  hold=warn
  signal.style.setProperty('--lamp',warn?'#ffb467':'#93f8cc')
  signal.textContent=label
 }
 return {
  pause(value){suspended=value;sync()},
  load(id){if(!quietMotion.matches)crew.load(id);world=id;sync()},
  effects(){if(world&&!quietMotion.matches)crew.load(world);sync()},
  step(i){
   mix.pace(false)
   racing=false
   burst=i?time:-10
   const messages={insurance:['File prepared','Check address','Address confirmed','File corrected','Agent notified'],property:['Request logged','Check access','Access confirmed','Request logged','Visit booked'],shipping:['Label printed','Check postcode','Address confirmed','Label printed','Tracking sent'],support:['Sent to billing','Check payment','Two charges found','Specialist assigned','Reply sent'],agency:['File saved','Check project','Project confirmed','File saved','Receipt sent']}
   status(i?messages[game.id][i-1]:'',i===2)
  },
  start(){mix.pace(true);burst=time;racing=true;count=-1},
  update(n,next){
   if(n===count)return
   count=n
   mix.update(n,!!next?.review)
   const activeStep=steps[game.id][choice]
   status(next?.review?'Staff review':next?activeStep+' · Automated':'All work finished',!!next?.review)
  },
  finish(){mix.pace(false);racing=false;burst=-10;status('')}
 }
})()
