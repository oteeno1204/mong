// Paint from replicated cast and hit events only. Never consume the simulation RNG.
function library11(){
const art11=[
 'ff972c blade sweep lance rise cleave',
 'b997ff twin mirror warp orbit dance',
 '42eaff edge dash dash focus dance',
 '58ec92 arrow volley rise orbit volley',
 'ffbe4d scope aim scan focus hunt',
 '39d8fa comet bolt fork orbit spiral',
 'ff6638 flame cast focus orbit cast',
 '72eaff ice fan wall burst snow',
 'ffdd36 bolt shock stake focus storm',
 'ffc348 guard pulse armor orbit dome',
 '68ffb3 cross grace rise orbit wings',
 '7db5ff spear dash rise armor gallop',
 'db82ff knife warp fade target dance',
 'f55367 axe execute bind rise axeFall',
 '99ea33 fang sting orbit burst plague',
 'ffb32a flag summon summon volley army',
 'ff702a scale summon feed fan wings',
 'ff9352 claw summon warp sting beast',
 'ff4655 tear burst rise armor blaze',
 'df3b75 heart siphon drain focus crown',
 'f7b35d rock quake gulp armor quake',
 '9eeacc skull summon burst armor army',
 'c48bff link bind pulse target web',
 '88f5ff ghost release siphon rise parade',
 'fda448 bullet chill rise armor volley',
 'fe6042 bomb burst target orbit fuse',
 '58dbff gear build build recall grid',
 'ff9750 fist dash jab focus fists',
 '60faff orb beam focus rise cast',
 'ed9852 hook bind throw spin throw',
 '79f671 leaf grow rain bloom tree',
 'ffc85b paw bear cat eagle beast',
 'ff6596 rose rise scent venom garden',
 'ffd74d coin target bank hire money',
 '68c6ff magnet north south invert poles',
 'c497ff flask brew roll mix jackpot'
].map(row=>{const [color,icon,...actions]=row.split(' ');return {color:'#'+color,icon,actions}})
const shapes11={
 blade:'M-2 10V5H-6V3H-2V-6L0-11L3-6V3H6V5H2V10Z',
 arrow:'M0-11L6-2L1-4V6L4 3V8L0 11L-4 8V3L-1 6V-4L-6-2Z',
 bolt:'M1-11L-8 2H-1L-4 11L8-3H2L6-11Z',
 flame:'M-5 8Q-12 2-5-5L-4 0Q1-5-1-11Q11-3 6 6Q2 12-5 8Z',
 guard:'M0-10L9-6L7 4L0 11L-7 4L-9-6Z',
 cross:'M-3-10H3V-3H10V3H3V10H-3V3H-10V-3H-3Z',
 spear:'M0-13L5-3L1-1V11H-1V-1L-5-3Z',
 knife:'M-3 9L0 4L-4 2L-2 0Q-3-7 6-11Q3-5 5 1L7 3L3 4L1 10Z',
 axe:'M-1 10V-4L-8 0Q-11-5-8-10L0-7L8-10Q11-5 8 0L1-4V10Z',
 fang:'M-7-8Q-4-11 7-7Q6 7-5 10Q1 2-7-8Z',
 flag:'M-6 10V-10H-4Q2-11 9-6L3-3L8 1Q1-2-4 1V10Z',
 scale:'M-9-5L0-10L9-5L7 3L0 10L-7 3Z',
 tear:'M0-11Q-14 5 0 10Q14 5 0-11Z',
 heart:'M0-5C-8-14-17-2 0 10C17-2 8-14 0-5Z',
 rock:'M-10 2L-6-7L3-9L10-2L6 8L-4 9Z',
 skull:'M-5 9V5C-15-1-7-11 0-10C7-11 15-1 5 5V9Z',
 ghost:'M-9 9V-2C-9-13 9-13 9-2V9L4 5L0 9L-4 5Z',
 bullet:'M-4 9V-4Q0-14 4-4V9Z',
 fist:'M-8 2V-5L-5-8L7-7L9-4L7 5L3 9H-5Z',
 hook:'M-1-10H1V2Q1 11 7 4L4 3L9-2Q12 11 2 10L-1 5Z',
 leaf:'M-7 8Q-11-6 8-10Q11 6-7 8Z',
 flask:'M-4-10H4V-7H2V-3L9 6Q10 9 6 9H-6Q-10 9-9 6L-2-3V-7H-4Z'
}
const paths11=Object.fromEntries(Object.entries(shapes11).map(([k,v])=>[k,new Path2D(v)]))
function glyph11(name,x,y,size,angle,col){
 const white='#fffee1',ink='#382042'
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);c.lineJoin=c.lineCap='round'
 const wheel=(n,fn)=>{for(let j=0;j<n;j++){c.rotate(TAU/n);fn()}}
 if(paths11[name]){
  c.lineWidth=2.5;c.strokeStyle=ink;c.stroke(paths11[name]);c.fillStyle=col;c.fill(paths11[name])
  if(name==='ghost'||name==='skull'){for(const i of [-3,3])dot(i,-2,2.2,ink)}
  else if(name==='flask'){stroke(-4,5,4,5,white,2);dot(1,2,1.6,white)}
  else if(name==='leaf')stroke(-6,7,4,-5,white,1.7)
  else twinkle(-1,-3,3.9,white)
 }else switch(name){
 case 'twin':case 'edge':case 'claw':
  for(const j of name==='claw'?[-6,0,6]:[-4,4]){
   c.beginPath();c.moveTo(j-3,11);c.quadraticCurveTo(j+9,-4,j-1,-12);c.lineTo(j+1,0);c.fillStyle=col;c.fill();stroke(j+1,-1,j-2,7,white,1.6)
  }break
 case 'scope':arc(8,0,TAU,col,2);wheel(4,()=>stroke(4,0,12,0,white,2));dot(0,0,2,col);break
 case 'ice':wheel(6,()=>{stroke(0,0,11,0,col,3);stroke(6,0,9,-3,white,1.5);stroke(6,0,9,3,white,1.5)});dot(0,0,3,white);break
 case 'rose':wheel(5,()=>dot(6,0,4.6,col));dot(0,0,4,'#ffda67');twinkle(0,-1,3,white);break
 case 'paw':dot(0,4,6,col);for(let j=-1;j<=1;j++)dot(j*6,-6+Math.abs(j)*2,2.8,col);break
 case 'gear':wheel(8,()=>stroke(6,0,10,0,col,4));arc(6,0,TAU,white,3);break
 case 'link':for(const j of [-1,1]){c.save();c.translate(0,j*4);c.scale(.66,1);arc(6,0,TAU,col,3);c.restore()}break
 case 'magnet':arc(7,0,Math.PI,white,5);for(const j of [-1,1])stroke(7*j,0,7*j,-8,j>0?'#ff405b':'#4698ff',5);break
 case 'bomb':dot(0,2,8,ink);arc(8,0,TAU,col,2);stroke(0,-6,4,-10,'#edaa57',3);twinkle(5,-10,5,white);break
 case 'coin':dot(0,0,10,'#a15c21');dot(0,-1,9,col);arc(7,0,TAU,white,1);stroke(0,-5,0,4,'#bf7320',3);break
 case 'comet':stroke(-9,7,2,-2,col,6);twinkle(3,-3,8,white);break
 case 'orb':dot(0,0,11,col+'77');dot(0,0,7,col);dot(0,0,4,white);break
 default:twinkle(0,0,9,col)
 }
 c.restore()
}
function ray11(x,y,X,Y,col,w,jag=false){
 const dx=X-x,dy=Y-y,l=Math.hypot(dx,dy)||1
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.lineJoin='round'
 c.beginPath();c.moveTo(0,0)
 if(jag)for(let i=1;i<7;i++)c.lineTo(l*i/7,(i%2?1:-1)*Math.min(10,l*.1)*(1+.3*Math.sin(48*t+i)))
 c.lineTo(l,0)
 for(const [a,b] of [[w*2,col+'50'],[w,col],[w*.36,'#ffffe5']]){c.lineWidth=a;c.strokeStyle=b;c.stroke()}
 c.restore()
}
function cast11(f,u,q,L){
 const id=f.hero,k=f.k,ult=k===3,{icon,color,actions}=art11[id],a=f.beast11&&k<3?['warp','dash','burst'][k]:actions[k]
 const white='#fffddd',col=a==='north'?'#ff5365':a==='chill'?'#71efff':a==='venom'?'#a9ef44':color
 const aim=(f.beast11?beastV:book53[id])[k].type,point=['blast','meteor','aid','shot','blink'].includes(aim)&&a!=='dash'
 const h=teams[0].h.find(o=>o.id===id),o=id===16&&k===2&&h?.v2?.dragon
 const x=o?o.x:f.x,y=o?o.y:f.y,X=point?f.X:x,Y=point?f.Y:y
 const angle=f.X===x&&f.Y===y&&h?.flip?Math.PI:Math.atan2(f.Y-y,f.X-x),R=ult?71:47,n=ult?7:4
 const glyph=(x,y,s=1,r=0,i=icon,tint=col)=>glyph11(i,x,y,s,r,tint)
 const repeat=(num,fn)=>{for(let i=0;i<num;i++)fn(i,TAU*i/num)}
 c.save();c.translate(X,Y-7);c.lineCap='round';c.lineJoin='round'
 if(!f.mine)c.globalAlpha*=.69
 if(ult){c.save();c.scale(1,.64);for(let i=0;i<3;i++)arc(42+28*q,u+i*TAU/3,u+i*TAU/3+1.55,col+'af',3);c.restore()}
 switch(a){
 case 'sweep':case 'dance':case 'spin':case 'spiral':case 'storm':
  repeat(a==='sweep'?2:4,(i,w)=>{const r=(a==='sweep'?88:57)*(1-.25*i/4),b=w+q*5
   arc(r,b-1.55,b,col+'66',14);arc(r,b-1.15,b,white,3)
   glyph(r*Math.cos(b),r*Math.sin(b),1.15,b+Math.PI/2)
  });break
 case 'dash':case 'lance':case 'cleave':case 'beam':case 'throw':case 'bolt':case 'fan':case 'north':{
  const len=a==='cleave'?1300:a==='lance'?370:a==='beam'?(f.beam11||180):a==='dash'?(id===11?205:158):a==='throw'?(ult?470:360):a==='bolt'?230:id===16?220:215
  c.rotate(angle)
  const count=a==='fan'||a==='north'?7:1
  for(let i=0;i<count;i++){
   c.save();c.rotate((i-(count-1)/2)*.21)
   const d=len*Math.min(1,q*1.65)
   ray11(a==='dash'?0:12,0,d,0,col,a==='beam'||a==='cleave'?18:count>1?3:7)
   glyph(d,0,count>1?.77:1.35,Math.PI/2)
   if(count===1)for(let j=1;j<6;j++)twinkle(d*j/6,(j%2?1:-1)*12*(1-u),5,white)
   c.restore()
  }break}
 case 'shock':case 'bind':case 'drain':case 'sting':case 'jab':case 'web':case 'gulp':case 'hire':
  ray11(f.x-X,f.y-Y,0,0,col,4,a==='shock')
  for(let i=0;i<4;i++){
   let d=(u+i/4)%1;if(a!=='drain'&&a!=='gulp')d=1-d
   glyph((f.x-X)*d,(f.y-Y)*d,.76,angle+1.57)
  }
  twinkle(0,0,15*(1-u),white);break
 case 'quake':case 'burst':case 'plague':case 'pulse':case 'blaze':case 'fuse':case 'snow':
  repeat(ult?10:7,(i,w)=>{const r=(18+q*(i%2?65:44))
   if(a==='quake'){c.save();c.rotate(w);stroke(13,0,r*.55,6,'#804430',5);stroke(r*.55,6,r,-4,'#ffcb78',3);c.restore()}
   glyph(Math.cos(w)*r,Math.sin(w)*r-(a==='quake'?22:10)*Math.sin(Math.PI*u),1-u*.55,w+q)
  })
  arc((a==='pulse'?195:78)*q,0,TAU,col+'aa',4);break
 case 'target':case 'aim':case 'scan':case 'hunt':case 'execute':case 'axeFall':case 'bank':
  glyph(0,-45+q*36,1.6,0)
  repeat(4,(i,w)=>{const r=49-q*24;arc(r,w+.14,w+1.35,col,4);twinkle(Math.cos(w)*r,Math.sin(w)*r,5,white)})
  break
 case 'garden':case 'tree':case 'bloom':case 'grow':{
  const vine=id===32
  repeat(vine?3:5,(i,w)=>{
   c.save();c.rotate(w+.32)
   const len=(ult?93:50)*Math.min(1,q*1.5),amp=vine?18:8
   c.beginPath();c.moveTo(15,0);c.bezierCurveTo(len*.35,-amp,len*.65,amp,len,0)
   c.strokeStyle='#216644';c.lineWidth=5;c.stroke();c.strokeStyle='#b5fa69';c.lineWidth=2;c.stroke()
   for(let j=0;j<3;j++){
    const r=(.45+.25*j)*len,y=(j%2?1:-1)*7
    glyph(r,y,.64,1,'leaf','#99e54f')
    if(vine&&j!==1)glyph(r,y-7,(j+2)*.27,u*2,'rose',j?'#ff527f':'#ff9dbf')
   }
   if(!vine)glyph(len,-8,1,1)
   c.restore()
  })
  break}
 case 'army':case 'summon':{
  if(id===15){
   for(const j of [-3,-2,-1,1,2,3]){
    const x=j*25,y=Math.abs(j)*14-34*q
    stroke(x,y+7,x,y-19,'#694430',3)
    glyph(x+4,y-24,.9,.02,'flag',j%2?'#ffb136':'#fe7051')
    glyph(x,y+6,.9,0,'guard','#63b8ed')
    twinkle(x-3,y,4,white)
   }
  }else if(id===21){
   repeat(ult?6:3,(i,w)=>{
    const x=R*Math.cos(w),y=R*.68*Math.sin(w),lift=32*cap(q*1.5-i*.08,0,1)
    c.save();c.translate(x,y);c.scale(1,.44);dot(0,0,19,'#282145ba');arc(18,0,TAU,col,2);c.restore()
    for(const j of [-1,1])stroke(x+j*9,y,x+j*6,y-lift,'#76dabb90',4)
    glyph(x,y-lift,.95+.17*Math.sin(6*u+i),Math.sin(i+u)*.24)
   })
  }else{
   c.save();c.scale(1,.55);arc(52,-Math.PI/2,-Math.PI/2+q*TAU,col,5)
   repeat(6,(i,w)=>glyph(Math.cos(w)*48,Math.sin(w)*48,.68,w));c.restore()
  }break}
 case 'money':{
  for(let i=0;i<12;i++){
   const x=((i*71)%189)-94,d=(u*1.6+i*.31)%1,y=-83+138*d
   stroke(x,y-18,x,y,'#fff3a886',2);c.save();c.translate(x,y)
   c.scale(.34+.66*Math.abs(Math.cos(i+13*u)),1);glyph(0,0,.96,0);c.restore()
   if(d>.85)twinkle(x,y,7,white)
  }break}
 case 'build':case 'recall':case 'rain':case 'wall':case 'jackpot':{
  if(a==='wall'&&Math.abs(f.X-x)>=Math.abs(f.Y-y))c.rotate(Math.PI/2)
  const down=['rain','recall'].includes(a)
  repeat(ult?9:5,(i,w)=>{
   const d=(i*.37+u)%1,xx=a==='wall'?(i-2)*35:Math.cos(w)*R,yy=a==='wall'?0:Math.sin(w)*R*.55
   const z=(down?1-d:d)*(ult?72:45)
   stroke(xx,yy,xx,yy-z,col+'99',3)
   glyph(xx,yy-z,.75+Math.sin(d*Math.PI)*.32,(i%3-1)*.25,a==='rain'?'tear':icon,a==='rain'?'#61d9ff':col)
  });break}
 case 'warp':case 'mirror':case 'fade':case 'fork':case 'fists':case 'volley':case 'release':case 'parade':
  repeat(n,(i,w)=>{const b=a==='volley'||a==='fists'?angle+(i-(n-1)/2)*.23:w+u
   const r=20+q*(a==='fade'?-17:R)
   stroke(Math.cos(b)*(r-20),Math.sin(b)*(r-20),Math.cos(b)*r,Math.sin(b)*r,col,5)
   glyph(Math.cos(b)*r,Math.sin(b)*r,1,b+1.57)
  });break
 case 'gallop':case 'armor':case 'dome':case 'beast':case 'bear':case 'cat':case 'eagle':case 'wings':case 'crown':
  for(const j of [-1,1]){
   c.save();c.scale(j,1)
   for(let i=0;i<4;i++){
    const b=-.77+i*.36,r=24+q*(ult?44:26)-i*4
    arc(r,b,b+.34,col+'aa',8)
    glyph(Math.cos(b)*r,Math.sin(b)*r,.87,b+.4,a==='cat'?'claw':a==='eagle'?'leaf':icon)
   }c.restore()
  }break
 case 'cast':case 'focus':case 'stake':case 'grace':case 'feed':case 'brew':case 'mix':case 'roll':case 'chill':
  repeat(n,(i,w)=>{const b=w+q*2,r=55-34*q
   glyph(Math.cos(b)*r,Math.sin(b)*r,.75,b,a==='chill'?'ice':icon)})
  glyph(0,-16-q*22,1.38,Math.sin(u*8)*.19);break
 case 'south':case 'invert':case 'poles':
  for(const sign of [-1,1]){
   const r=22+Math.sin(u*Math.PI)*36,ang=u*Math.PI*2+(sign===1?0:Math.PI)
   arc(r,ang-1.8,ang,sign>0?'#ff4458':'#3296ff',5)
   glyph(r*Math.cos(ang),r*Math.sin(ang),1.25,ang)
  }break
 case 'rise':case 'orbit':case 'scent':case 'venom':case 'siphon':case 'grid':
  repeat(n,(i,w)=>{const b=w+u*4,r=R*(a==='siphon'?1-.65*q:.85)
   glyph(Math.cos(b)*r,Math.sin(b)*r*.67+(a==='rise'?-42*q:0),.95,.21*Math.sin(b))
   twinkle(Math.cos(b-.22)*r,Math.sin(b-.22)*r*.67,4,white)
  });break
 default:throw Error('Unknown skill motif '+a)
 }
 c.restore()
}
}
function hits11(){
function trail11(h,o){
 const id=h.id,{icon,color}=art11[id],col=hues53[o.kind]||color
 const u=cap(1-(o.end-t)/.24,0,1),x=o.x,y=o.y-9,X=o.X,Y=o.Y-7
 const dx=X-x,dy=Y-y,L=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)
 if(o.kind==='pop'){
  c.translate(x,y);arc(9+56*u,0,TAU,'#ff9945',6)
  for(let i=0;i<6;i++){c.rotate(TAU/6);twinkle(12+48*u,0,10*(1-u),'#fff9bb')}return
 }
 if(id===8||id===34){ray11(x,y,X,Y,id===8?color:col,4,true);twinkle(X,Y,9,white11);return}
 if(L<5){twinkle(X,Y,7,col);return}
 c.translate(x,y);c.rotate(angle)
 if(id===19||id===22){
  stroke(0,0,L,0,col+'cc',2.5)
  for(let i=0;i<3;i++)glyph11(id===19?'tear':'link',L*((1-u+i/3)%1),0,.63,1.57,col)
 }else if([0,1,2,9,11,12,13,17,18,20,27,29,31].includes(id)&&L<132){
  c.translate(L-14,0)
  const b=u*2.1-1.35
  arc(22,b-.8,b+.9,col,6);arc(24,b-.6,b+.8,white11,2)
  if(id===17||id===31)glyph11('claw',15,0,.84,.24,col)
 }else{
  const head=L*Math.min(1,.67+u*3.1),tail=Math.max(0,head-Math.min(L,58))
  stroke(tail,0,head,0,col+'bb',5);stroke(tail,0,head,0,white11,1.8)
  glyph11(icon,head,0,.73,Math.PI/2,col)
 }
}
const white11='#fffce0'
function hit11(o,u){
 const {color,icon}=art11[o.hero],hard=[0,9,11,13,19,20,27,29].includes(o.hero)
 const size=(hard?1.35:1)*(o.kill?1.18:1)
 c.save();c.translate(o.x,o.y-6);c.rotate(o.angle);c.globalAlpha*=1-u
 c.scale(size,size)
 const r=6+u*21
 if(hard)arc(r,-1.35,1.35,color,4*(1-u)+1)
 for(let i=-2;i<=2;i++){
  c.save();c.rotate(i*.53+(o.hero%3-1)*.13)
  const x=r*(i%2?.7:1)
  stroke(x,0,x+12*(1-u),0,color,3.6)
  stroke(x,0,x+8*(1-u),0,white11,1.6);c.restore()
 }
 if(o.show||o.kill)glyph11(icon,r,0,1.04-.54*u,-o.angle,color)
 twinkle(0,0,13*(1-u),white11);c.restore()
}
function sound11(id,at){
 const heavy=[0,9,11,13,19,20,27,29].includes(id),arcane=[6,7,8,10,16,21,22,23,28,34,35].includes(id)
 if(heavy){tone(fxBus,at,151,46,.16,.21);air(fxBus,at,1200,175,.105,.19)}
 else if(arcane){tone(fxBus,at,520+id*7,290,.12,.088,'triangle');tone(fxBus,at+.012,965+id*15,635,.17,.051)}
 else{air(fxBus,at,3200+id*35,600,.093,.18);tone(fxBus,at+.008,295+id*8,86,.095,.13,'triangle')}
}
}
module.exports=function effects(s,client){
 const body=f=>f.toString().slice(f.toString().indexOf('{')+1,-1)
 function edit(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 function cut(x,y,z){const i=s.indexOf(x),j=s.indexOf(y,i);if(i<0||j<0)throw Error(x);edit(s.slice(i,j),z)}
 edit('impact(h,m,v*(a.armor>t?.7:1))','impact(h,m,actualV)')
 edit('X:line.x,Y:line.y,angle,color,life,end:t+life','X:line.x,Y:line.y,angle,color,life,beast11:h.id===17&&h.v2?.fused>t||undefined,beam11:h.id===28&&k===0?180+280*chargeV(h):undefined,end:t+life')
 if(!client)return s
 edit('function renderFX(f){',body(library11)+'\n'+body(hits11)+'\nfunction renderFX(f){')
 edit('if(f.mine||k===3)flare38(f,u,q)',"if(f.hero!=null&&(f.mine||k===3||teams[0].m.length<130))cast11(f,u,q,L)")
 edit("function spellTint(f){","function spellTint(f){if(art11[f.hero])return art11[f.hero].color")
 edit('paintV(h,a);for(const o of h.lines53||[]){',`paintV(h,a)
   const lines=h.lines53||[],limit=h===p?(a.m.length>130?6:10):a.m.length>130?2:5
   for(let i=Math.max(0,lines.length-limit);i<lines.length;i++){
    const o=lines[i]`)
 cut('    const hue=hues53[o.kind]||color','    c.restore()','    trail11(h,o)\n')
 cut(' if(q<1){\n c.save();c.translate(x,y);c.globalAlpha=(1-q)**2',' if(o.show&&(Math.abs(x-p.x)',` if(q<1&&(o.show||o.kill||pops.length<12))hit11(o,q)
`)
 edit('c.save();c.globalAlpha=Math.min(1,(1-u)*4)','c.save();c.globalAlpha*=Math.min(1,(1-u)*4)*(teams[0].mark33?.42:1)')
 edit('if(h!==p||pops.length>=32)return','if(h!==p||pops.length>=(teams[0].m.length>130?15:24))return')
 edit('if(!a.side&&fx.length<70&&v>15)','if(!a.side&&h!==p&&fx.length<24&&v>15)')
 edit('if(a.mark33)c.globalAlpha*=.52','if(a.mark33)c.globalAlpha*=.34;else if(a.m.length>130)c.globalAlpha*=.79')
 edit('if(k<0){accent25(f,u,q,L);','if(k<0){if(f.mine||teams[0].m.length<130)accent25(f,u,q,L);')
 edit('function strikeSound(i,kill,at){','function strikeSound(id,kill,at){')
 edit('strikeSound(h.i,kill,audio.currentTime)','strikeSound(h.id,kill,audio.currentTime)')
 cut(' air(fxBus,at,[3900,5200,1800]', ' if(kill&&at>=downAfter)', ' sound11(id,at)\n }\n')
 return s
}
