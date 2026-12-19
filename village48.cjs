const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function shopLabel48('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 47</title>','2.5D · 48</title>')
edit('function stall(j,x,y){',`
function shopLabel48(j,x,y,close){
 c.save();c.translate(x,y-61)
 const hue=close?'#ffe890':tones[j]
 box(-38,-10,76,20,'#432943',9);box(-37,-9,74,18,hue,8)
 label(close?shops[j]+' ›':shops[j],0,0,12,close?'#643511':'#fffce4')
 c.restore()
}
function crest48(j){
 c.save();c.translate(0,-36)
 dot(0,1,11,'#582e33');dot(0,0,10,'#ffe393');dot(0,0,8.6,tones[j])
 c.lineCap='round'
 if(!j){
  c.rotate(.6);stroke(0,-3,0,6,'#ffca69',3);box(-6,-6,12,6,'#fbf6db',1)
 }else if(j===1){
  twinkle(0,0,7,'#fffbe4');dot(0,0,2,'#7defff')
 }else if(j===2){
  dot(0,2,5,'#f8ffff');box(-2,-5,4,6,'#fbfffa',1);box(-3,-6,6,2,'#ffdd80',1);dot(0,3,3,'#57d994')
 }else{
  dot(-1,0,6,'#ffdb84');dot(2,-2,5,tones[j]);twinkle(4,1,3,'white')
 }
 c.restore()
}
function goods48(j,x){
 c.save();c.translate(x,6)
 if(j===0){
  for(let n=0;n<2;n++){box(-6+n*2,1-n*4,11,4,n?'#ffd04c':'#a2c9de',1);stroke(-4+n*2,2-n*4,3+n*2,2-n*4,'#fff4cd',1)}
 }else if(j===1){
  c.translate(0,Math.sin(t*3+x)*1.6)
  c.beginPath();c.moveTo(0,-11);c.lineTo(5,-3);c.lineTo(0,4);c.lineTo(-5,-3);c.closePath();c.fillStyle=x<0?'#57eeff':'#e59fff';c.fill()
  stroke(0,-9,-2,-3,'white',1.4);stroke(-2,-3,0,2,'#fff9ce',1)
 }else if(j===2){
  box(-2,-7,4,6,'#cbffff',1);box(-3,-9,6,3,'#da9140',1)
  jewel(0,0,5,'#fffddd',x<0?'#ff3770':'#108ef9')
  for(let i=0;i<2;i++){const u=(t*1.1+i*.5)%1;dot(Math.sin(u*6)*2,-10-u*8,1.3*(1-u),'#baffeb')}
 }else{
  box(-6,2,12,3,'#bd7022',1);jewel(0,-2,5,'#ffc0ff','#8028d8');twinkle(0,-2,2+Math.sin(t*5+x),'white')
 }
 c.restore()
}
function stall(j,x,y){`)
edit('npc(j,0,-1,47)',`c.save();c.translate(0,13);c.rotate(.036*Math.sin(t*2+j));npc(j,0,-14-Math.sin(t*2.6+j)*1.1,47);c.restore()
`)
edit("box(-33,-47,66,4,colors[1],2)","box(-33,-47,66,4,colors[1],2);crest48(j)")
edit("for(let u of [-25,25]){jewel(u,7,5,'#fff',colors[0]);box(u-2,0,4,4,'#fdc564',1)}",`for(let u of [-25,25])goods48(j,u)
 const phase=(t*1.2+j*.3)%1
 if(j===0)for(let n=0;n<3;n++)twinkle(12+n*3,4-phase*(11+n*3),2.6*(1-phase),'#ffdd60')
 else twinkle(25,-4,2+1.4*Math.sin(t*4+j),'#fffdd1')`)
const tag=s.indexOf('tags.push(()=>{box(x-35,y-63')
edit(s.slice(tag,s.indexOf('\n',tag)),'tags.push(()=>shopLabel48(j,x,y,close))')
edit('function sanctuary(){',`
function needs48(h){return h.hp<h.H||h.mp<h.M}
function heal48(h){
 if(h.dead||d(h,center)>=94||!needs48(h))return
 c.save();c.translate(h.x,h.y)
 const life=h.hp<h.H,mana=h.mp<h.M
 for(let i=0;i<4;i++){
  const u=(t*.95+i*.25)%1
  const x=(i%2?1:-1)*(25+3*Math.sin(u*5)),y=17-51*u
  c.globalAlpha=Math.sin(u*Math.PI)
  const blue=mana&&(!life||i%2)
  if(blue){dot(x,y,4,'#1668ab');twinkle(x,y,5,'#a8faff')}
  else for(let [col,w] of [['#178967',5],['#dcffab',2.6]]){
   stroke(x-3,y,x+3,y,col,w);stroke(x,y-3,x,y+3,col,w)
  }
 }
 c.restore()
}
function sanctuary(){`)
edit("let active=!p.dead&&d(p,center)<94\n c.save();c.translate(600,325)", "let active=!p.dead&&d(p,center)<94&&needs48(p)\n c.save();c.translate(600,325)")
const at=s.indexOf('function healer(){')
edit(s.slice(at,s.indexOf('\n}',at)+2),`function healer(){
 const inside=!p.dead&&d(p,center)<94,active=inside&&needs48(p)
 c.save();c.translate(600,325)
 const y=-14-1.4*Math.sin(t*2.4)
 c.save();c.translate(0,y-32);c.scale(1,.34)
 arc(15,0,TAU,'#de9032',5);arc(15,0,TAU,'#fffcc2',3)
 c.restore()
 if(active){
  const shine=c.createRadialGradient(0,-14,5,0,-14,52)
  shine.addColorStop(0,'#fff7aebe');shine.addColorStop(1,'#ffde6700')
  dot(0,-14,52,shine)
  for(let i=0;i<5;i++){
   const u=(t*.67+i*.2)%1
   twinkle(Math.sin(i*9+u)*34,-u*49,4*Math.sin(u*Math.PI),'#fffbd2')
  }
 }
 npc(4,0,y,65);twinkle(20,y-21,active?6+2*Math.sin(t*6):3,'#ffffda')
 box(-40,24,80,21,'#155247',10)
 label(!inside?'세레나 +':!active?'회복 완료':p.mp>=p.M?'HP 회복':p.hp>=p.H?'MP 회복':'HP·MP 회복',0,34,12,'#fff9cd')
 c.restore()
}`)
edit('doll(h,x,y);c.restore()}])','doll(h,x,y);c.restore();heal48(h)}])')
edit('sy(y)-65*zy,80*z,115*zy','sy(y)-71*zy,80*z,121*zy')
fs.writeFileSync(file,s)
