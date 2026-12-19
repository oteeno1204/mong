const pets53=['star','snow','wolf','ghost','pact','swarm']
const support53=['self','aid','ward','mend']
const grounds53=['field','trap','vortex','meteor','rain','grove','tree','spring','whirl','wave']
const area53={ring:110,whirl:103,fan:173,twin:132,blast:84,field:108,trap:76,vortex:112,meteor:110,rain:135,grove:120,tree:166,spring:126,wave:168,ward:95}
function range53(h,k){
 const {type}=book53[h.id][k]
 if(type==='dash')return 158
 if(type==='line')return 370
 if(type==='blink'||type==='rush')return 210
 if(type==='fan'||type==='twin')return h.i===1?278:area53[type]
 return h.i===0?174:h.i===1?340:296
}
function scope53(type){
 if(pets53.includes(type))return '소환'
 if(support53.includes(type))return type==='self'||type==='ward'?'자신':'아군'
 if(['ring','whirl','wave','harvest'].includes(type))return '주변'
 if(['dash','fan','line','twin'].includes(type))return '방향'
 if(grounds53.includes(type)||type==='blast')return '지점'
 return '표적'
}
function point53(h,k,m){
 const r=range53(h,k),D=d(h,m)||1,f=Math.min(1,r/D)
 return {x:cap(h.x+(m.x-h.x)*f,36,1164),y:cap(h.y+(m.y-h.y)*f,103,514)}
}
function pick53(h,a,k,manual){
 const {type}=book53[h.id][k],scope=scope53(type)
 if(scope==='아군'||scope==='자신'||scope==='주변')return h
 const near=manual||nearest(h,a.m)||h
 if(scope!=='표적')return point53(h,k,near)
 const candidates=a.m.filter(b=>b.hp>0&&d(h,b)<=range53(h,k)&&(type!=='reap'||b.hp>0))
 if(type==='hunt'||type==='reap')return candidates.sort((x,y)=>x.hp-y.hp)[0]
 return nearest(near,candidates)
}
function trace53(h,from,to,kind='hit'){
 const list=h.lines53??=[]
 list.push({x:from.x,y:from.y,X:to.x,Y:to.y,kind,end:t+.24})
 if(list.length>14)list.shift()
}
function pet53(h,type,k,value,count,duration){
 const list=h.pets53??=[]
 for(let i=0;i<count;i++){
  const ang=TAU*(list.length*.382)
  list.push({type,k,value,x:cap(h.x+Math.cos(ang)*31,36,1164),y:cap(h.y+Math.sin(ang)*31,103,514),end:t+duration,at:t+.16+i*.06,ang})
 }
 if(list.length>6)list.splice(0,list.length-6)
}
function petsTick53(h,a,dt){
 if(!h.pets53?.length)return
 for(const o of h.pets53){
  if(t>=o.end)continue
  const wolf=o.type==='wolf',ghost=o.type==='ghost',reach=wolf?31:ghost?68:148
  const target=nearest(o,a.m)
  if(!target||d(h,target)>360||d(o,h)>370){
   move(o,h.x-o.x+36*Math.cos(o.ang+t),h.y-o.y+36*Math.sin(o.ang+t),dt*240)
   continue
  }
  const D=d(o,target)
  o.flip=target.x<o.x
  if(D>reach)move(o,target.x-o.x,target.y-o.y,dt*(wolf?264:196))
  else{
   const x=target.x+Math.cos(o.ang)*reach*.68,y=target.y+Math.sin(o.ang)*reach*.68
   move(o,x-o.x,y-o.y,dt*79)
   if(o.at>t)continue
   o.at=t+(wolf?.48:.7)*(h.pact53>t?.63:1)
   o.bite=t
   trace53(h,o,target,o.type)
   if(o.type==='snow')target.chill=t+1.4
   hit(a,h,target,o.value)
  }
 }
 h.pets53=h.pets53.filter(o=>o.end>t)
}
function pulse53(h,a,o){
 const {type,fx,v,k}=o
 if(type==='whirl'||type==='wave'){o.x=h.x;o.y=h.y}
 if(type==='trap'&&!a.m.some(b=>b.hp>0&&d(o,b)<=44))return
 if(type==='rush'||type==='volley'){
  const b=type==='rush'?a.m.filter(z=>z.hp>0&&d(h,z)<160).sort((x,y)=>x.hp-y.hp)[0]:a.m.find(z=>z.focus53===o.tag&&z.hp>0)
  if(!b||d(h,b)>range53(h,k)+75){o.end=0;return}
  if(type==='rush')move(h,b.x-h.x,b.y-h.y,Math.max(0,d(h,b)-25))
  trace53(h,h,b);resolveSkill(a,h,b,v*2.05,fx,b,0,0)
 }else{
  const pos=type==='rain'?{x:o.x+60*Math.cos(o.n*2.4),y:o.y+60*Math.sin(o.n*2.4)}:o
  const r=type==='rain'?75:type==='wave'?56*(o.n+1):o.r
  if(['tree','grove','spring'].includes(type)){
   for(const mate of a.h)if(!mate.dead&&d(o,mate)<=r){
    if(type==='spring')mate.mp=Math.min(mate.M,mate.mp+.035*mate.M)
    else mate.hp=Math.min(mate.H,mate.hp+mate.H*(type==='tree'?.024:.014))
   }
  }
  if(!['tree','spring'].includes(type)){
   const factor={whirl:1.45,wave:3.4,grove:k===3?1.1:.52,trap:4.8,field:k===3?1.52:.76,vortex:k===3?1.45:.65,meteor:k===3?12:4.2,rain:3.7}[type]
   for(const b of a.m)if(b.hp>0&&d(pos,b)<=r){
    resolveSkill(a,h,b,v*factor,fx,pos,b.x-pos.x,b.y-pos.y)
   }
  }
  if(['meteor','trap','rain','wave'].includes(type))trace53(h,pos,pos,'pop')
 }
 o.n++;o.next=t+o.step
 if(o.n>=o.max)o.end=0
}
function tick53(h,a,dt){
 if(h.dead){h.pets53=[];h.zones53=[];h.lines53=[];return}
 petsTick53(h,a,dt)
 if(h.zones53?.length){
  for(const o of h.zones53)if(o.end>t&&o.next<=t)pulse53(h,a,o)
  h.zones53=h.zones53.filter(o=>o.end>t)
 }
 if(h.lines53?.length)h.lines53=h.lines53.filter(l=>l.end>t)
}
let serial53=0
function perform53(h,a,k,m,v){
 const {type,fx}=book53[h.id][k],range=range53(h,k)
 const r=area53[type]||32,dx=m.x-h.x,dy=m.y-h.y,D=Math.hypot(dx,dy),ux=D?dx/D:1,uy=D?dy/D:0
 const enemies=()=>a.m.filter(b=>b.hp>0)
 const burst=(b,power,origin=h,focus=m)=>{
  trace53(h,origin,b)
  resolveSkill(a,h,b,v*power,fx,focus,b.x-h.x,b.y-h.y)
 }
 effect(a,h,r,cols[k],m,k)
 if(h.prime&&!support53.includes(type)&&type!=='pact'){v*=1.5;h.prime=false}
 if(pets53.includes(type)){
  const species=h.id===15?'star':h.id===16?'snow':h.id===17?'wolf':'ghost'
  if(type==='swarm'||type==='pact')grant(h,a,fx)
  if(type==='pact')h.pact53=t+6
  const count=type==='swarm'?4:type==='ghost'&&k===2?2:1
  pet53(h,species,k,v*(species==='wolf'?.79:species==='snow'?.86:1.02)*(k===3?1.25:1),count,k===3?10:8)
  return
 }
 if(support53.includes(type)){
  if(type==='mend'){
   const mate=a.h.filter(o=>!o.dead).sort((x,y)=>x.hp/x.H-y.hp/y.H)[0]
   mate.hp=Math.min(mate.H,mate.hp+mate.H*(.12+.02*h.lv[k]))
   trace53(h,h,mate,'heal')
  }else grant(h,a,fx)
  if(type==='ward'){h.counter53=t+2;h.power53=v;h.retal53=0}
  return
 }
 if(grounds53.includes(type)||type==='volley'||type==='rush'){
  if(['shield','team'].includes(fx))grant(h,a,fx)
  const [max,step,delay]=({meteor:[1,0,.65],trap:[1,0,.18],rain:[8,.26,.18],wave:[3,.36,0],whirl:[6,.32,0],grove:[6,1,0],spring:[6,1,0],tree:[10,1,0],rush:[9,.15,0],volley:[9,.13,0]})[type]||[6,.62,0]
  const tag=++serial53
  if(type==='volley')m.focus53=tag
  const o={x:m.x,y:m.y,k,r,type,fx,v,n:0,max,step,tag,next:t+delay,end:t+(type==='trap'?9:delay+max*step+.1)}
  ;(h.zones53??=[]).push(o)
  if(!delay)pulse53(h,a,o)
  return
 }
 if(type==='chain'){
  const used=new Set()
  let b=m,from=h
  for(let n=0;b&&n<[4,5,6,12][k];n++){
   used.add(b);burst(b,k===3?7.2:2.8,from);from=b
   b=nearest(from,enemies().filter(z=>!used.has(z)&&d(from,z)<155))
  }
  return
 }
 if(type==='blink'||type==='shot'||type==='hook'||type==='hunt'||type==='reap'||type==='siphon'){
  if(type==='blink'){trace53(h,h,m);move(h,dx,dy,Math.max(0,D-22));h.goal=null}
  if(type==='hook')move(m,-dx,-dy,Math.max(0,D-30))
  if(type==='siphon'){
   grant(h,a,fx);h.hp=Math.min(h.H,h.hp+h.H*.1)
  }
  burst(m,[5.8,8,9,21][k],h,h)
  if(type==='reap'&&m.hp<=0)pet53(h,'ghost',k,v,1,7)
  return
 }
 const origin=type==='blast'?m:h
 for(const b of enemies()){
  const x=b.x-h.x,y=b.y-h.y,u=x*ux+y*uy,w=Math.abs(x*uy-y*ux)
  const ok=type==='harvest'?b.hp<=b.H*.5&&d(h,b)<275:
   type==='line'||type==='dash'?u>=-8&&u<=range&&w<(type==='dash'?36:25):
   type==='fan'||type==='twin'?u>=0&&w<=16+u*(type==='fan'?.84:.57)&&d(h,b)<=range:d(origin,b)<=r
  if(!ok)continue
  burst(b,type==='twin'?1.95:k===3?8:k===1?3.55:2.45,h,type==='ring'?h:m)
  if(type==='twin'&&b.hp>0)(b.echoes??=[]).push({at:t+.19,h,v:v*1.95})
 }
 if(type==='dash'){
  if(fx==='dash')grant(h,a,fx)
  move(h,ux*range,uy*range,range);h.goal=null
 }
}
