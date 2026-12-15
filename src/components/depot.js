// The warehouse excerpt uses the game's 836 × 471 coordinate system.
export function createDepot(canvas,sheet){
 const c=canvas.getContext('2d')
 const choice=0,racing=false,hold=false
 let travel=0,time=0
// 24 poses per full stride. Distance changes with projected height.
const crew=(()=>{
 const actors=new Map()
 let actor,phase=0,id
 function load(scene){
  id=scene;phase=scene==='shipping'?5.9:scene==='agency'?1.6:.65
  const asset=({insurance:'support',property:'agency'})[id]||id
  if(!actors.has(asset)){
   const image=new Image()
   image.src=sheet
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

 crew.load('shipping')
 c.setTransform(canvas.width/836,0,0,canvas.height/471,0,0)
 return dt=>{
  time+=dt
  c.clearRect(0,146,836,325)
  depot(dt,true)
  crew.draw(c,dt)
 }
}
