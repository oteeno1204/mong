// Movement is visual only. The server's swing, attack-ready and impact times drive the poses.
function motion12(){
const styles12='sword twin draw bow sniper bow wand wand wand shield wand spear twin axe dart flag wand spear axe axe hammer wand wand wand gun gun tool fist orb fist wand paw thorn coin magnet flask'.split(' ')
function beat12(h){
 const age=t-(h.swing??-9),gap=h.aa-h.swing
 const duration=Math.max(.105,Math.min(motion25(h.id)[3],gap>0?gap*.83:.33))
 const u=cap(age/duration,0,1),type=styles12[h.id]
 const heavy=['axe','hammer','shield'].includes(type)
 const ranged=['bow','sniper','gun','dart','flask','coin'].includes(type)
 const cast=['wand','orb','magnet','thorn','flag'].includes(type)
 const window=heavy?.17:ranged?.13:.1
 let prep=0
 if(u>=1&&h.aa>t&&h.aa-t<window&&!(h.v2?.over>t)){
  const field=teams.find(a=>a.h.includes(h)),m=field&&nearest(h,field.m)
  if(m&&d(h,m)<reachV(h.v2?h:{...h,v2:{}})+8)prep=cap(1-(h.aa-t)/Math.min(window,gap-duration||window),0,1)
 }
 const drive=poseCurve(u,heavy?[0,.63,1,.73,.32,.05,-.07,0]:[0,1,.87,.4,.09,-.06,0])
 const wind=prep||poseCurve(u,[1,.25,0,0,0,0,0])
 const hop=poseCurve(u,[0,.64,1,.77,.3,.04,0])
 const reach=(ranged?-8:cast?3:heavy?13:type==='spear'?18:15)*drive-(ranged?3:6)*wind
 const lift=(cast?11:heavy?8:ranged?3:5)*hop-3*wind
 return {type,heavy,ranged,cast,u,prep,drive,wind,hop,reach,lift,active:age>=0&&(u<1||prep>0)}
}
function hand12(h,b,dir,x,y){
 const {type,u,drive,wind,heavy,cast,prep}=b
 const {color,icon}=art11[h.id],white='#fffbd6',dark='#442942'
 const flip=Math.cos(dir)<0?-1:1
 c.save();c.translate(x,y);c.rotate(dir);c.scale(1,flip)
 c.lineJoin=c.lineCap='round'
 c.globalAlpha*=(h===p?1:.69)*(prep?prep:cap((1-u)*3,0,1))*(teams[0].mark33?.48:1)
 const shaft=(x,y,X,Y,w)=>{stroke(x,y,X,Y,dark,w+2);stroke(x,y,X,Y,color,w);stroke(x,y,X,Y,white,w*.36)}
 const grip=(x,y)=>{dot(x,y,5,dark);dot(x,y,3.6,'#ffcc94')}
 const flash=(x,y)=>twinkle(x,y,Math.max(0,drive)*9,white)
 if(type==='bow'||type==='sniper'){
  const l=type==='sniper'?25:19,r=22+3*drive,string=r-3-15*wind
  for(const j of [-1,1]){
   stroke(string,0,r-7,l*j,white,1.3)
   shaft(r-7,l*j,r,10*j,3);shaft(r,10*j,r+1,0,3)
  }
  grip(r+1,0)
  if(wind>.06){shaft(string,0,string+28,0,1.6);glyph11('arrow',string+27,0,.65,Math.PI/2,color)}
  flash(r+4,0)
 }else if(type==='fist'||type==='paw'){
  for(const j of [-1,1]){
   const punch=prep?0:Math.sin(Math.PI*cap((u-(j===1?.26:0))/.44,0,1))
   const x=13+24*punch,y=j*(10-4*punch)
   shaft(8,j*9,x,y,6);glyph11(type,x,y,.82+.32*punch,1.57,color)
   if(punch>.6)arc(x+9,-.22,.22,white,2)
  }
 }else if(type==='gun'||type==='tool'||type==='spear'||type==='dart'){
  const tip=type==='spear'?38+13*drive:32-6*drive
  shaft(11,4,tip,0,type==='gun'?6:3);grip(16,3)
  if(type==='gun'){
   flash(tip+4,0)
   if(!prep){c.save();c.translate(18-15*u,-19*Math.sin(u*3));c.rotate(7*u);shaft(-2,0,2,0,2);c.restore()}
  }else glyph11(icon,tip,0,.84,1.57,color)
 }else if(cast||type==='coin'||type==='flask'){
  const tip=27+6*drive,high=-7-13*wind
  if(cast&&type!=='orb'){shaft(11,14,tip,high,3);grip(17,7)}
  glyph11(icon,tip,high,.7+.46*wind,-dir*flip,color)
  for(let i=0;i<3;i++){
   const w=t*11+i*TAU/3,r=7+9*drive
   twinkle(tip+Math.cos(w)*r,high+Math.sin(w)*r,3,white)
  }
 }else if(type==='shield'){
  glyph11('guard',19+11*drive,2,1.47,-.22+drive*.2,color);flash(33,0)
 }else{
  for(let j=0;j<(type==='twin'?2:1);j++){
   const swing=prep?0:cap((u-j*.22)/.49,0,1),angle=(j?-1:1)*(-1.28+2.4*(1-(1-swing)**2))
   c.save();c.translate(12,j?-6:6);c.rotate(angle)
   const len=heavy?26:21
   shaft(0,0,len,0,heavy?4:3);grip(1,0)
   if(type==='hammer'){box(len-6,-13,14,26,dark,3);box(len-4,-11,10,22,color,2);stroke(len,-9,len,9,white,3)}
   else glyph11(type==='axe'?'axe':type==='draw'?'knife':'blade',len,0,heavy?1.12:.91,1.57,color)
   flash(len+6,0);c.restore()
  }
 }
 c.restore()
}
const masks12=[]
function glint12(m,w,age){
 if(age<0||age>.078)return
 const i=m.side*4+m.g,v=skins[i]
 if(!v)return
 if(!masks12[i]){
  const layer=document.createElement('canvas');layer.width=v.width;layer.height=v.height
  const g=layer.getContext('2d');g.drawImage(v,0,0);g.globalCompositeOperation='source-in'
  g.fillStyle='#fffbdd';g.fillRect(0,0,v.width,v.height);masks12[i]=layer
 }
 const height=w*v.height/v.width
 c.save();c.globalAlpha*=(1-age/.078)*(m.g?.43:.57)
 c.drawImage(masks12[i],-w/2,-height/2,w,height);c.restore()
}
function fadeTime(o){return [.46,.55,.63,.85][o.g]}
function vanish(o){
 const u=cap((t-o.at)/fadeTime(o),0,1),q=1-(1-u)**3,k=scales[o.g]*(o.mini10?.7:1)
 const side=o.side,a=o.dir,sign=Math.cos(a)<0?-1:1,rank=o.g,hue=rankInk[rank]
 const crowded=departures.length>13||teams[0].m.length>135,warning=teams[0].mark33
 const dx=Math.cos(a)*q*18/Math.sqrt(k),dy=Math.sin(a)*q*13
 c.save();c.translate(o.x+dx,o.y+dy)
 c.globalAlpha*=(warning?.48:1)*cap((1-u)*2.5,0,1)
 const rise=(side?28:18)*Math.sin(Math.PI*cap(u/.75,0,1))*Math.sqrt(k)
 if(u<.64){
  c.save();c.scale(1,.31);dot(0,32*k,Math.max(0,13*k*(1-u*1.45)),'#24392945');c.restore()
  const size=33*k*cap(1-Math.pow(u/.64,2),0,1)
  c.save();c.translate(0,-rise);c.rotate(sign*(side?1.75:1.04)*u)
  c.scale(o.left?-1:1,1);figure(side,rank,0,0,size);c.restore()
 }
 if(rank){
  c.save();c.scale(1,.58);arc((8+46*q)*Math.sqrt(k),0,TAU,hue,3*(1-u)+.1);c.restore()
 }
 const burst=cap((u-.13)/.87,0,1)
 if(burst>0){
  const count=rank===3?10:crowded?3:6
  for(let i=0;i<count;i++){
   const w=(o.r||0)+TAU*i/count,r=(10+32*(1-(1-burst)**3))*Math.sqrt(k)
   const x=r*Math.cos(w),y=r*Math.sin(w)*.52-12-19*burst+21*burst*burst,s=(1-burst)*Math.sqrt(k)
   if(i%2)twinkle(x,y,s*6,hue)
   else if(side)glyph11('heart',x,y,s*.58,Math.sin(w)*.5,'#ff92b5')
   else{dot(x,y,7*s,'#d4b795');dot(x-3*s,y,4*s,'#fff9ec');dot(x+3*s,y,4*s,'#fffef4');dot(x,y-3*s,5*s,'white')}
  }
 }
 if(rank===3){
  c.save();c.translate(sign*32*u,-37-55*Math.sin(u*Math.PI)+40*u*u);c.rotate(sign*2.5*u)
  c.beginPath();c.moveTo(-13,7);for(const [x,y] of [[-16,-9],[-7,-3],[0,-16],[7,-3],[16,-9],[13,7]])c.lineTo(x,y)
  c.closePath();c.fillStyle='#ffd453';c.fill();c.lineWidth=2;c.strokeStyle='#864027';c.stroke()
  dot(0,1,4,'#f22c55');twinkle(-10,-7,6,'white');c.restore()
 }
 c.restore()
}
}
module.exports=function motion(s,client){
 function edit(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 function cut(x,y,z){const i=s.indexOf(x),j=s.indexOf(y,i);if(i<0||j<0)throw Error(x);edit(s.slice(i,j),z)}
 if(!client){
  edit('event(m.side,{hit:true,','event(m.side,{hit:true,mini10:m.mini10,')
  return s
 }
 edit('departures.push({x:m.x,y:m.y,g:m.g,','departures.push({mini10:m.mini10,x:m.x,y:m.y,g:m.g,')
 const src=motion12.toString()
 cut('function fadeTime(o){','const rankInk=',src.slice(src.indexOf('{')+1,-1))
 cut(' let age=t-(h.swing??-5),variant=h.id%3',' let recoil=Math.sin',` const b12=beat12(h),attack=b12.active,s=b12.u,size=h===p?68:60
 const step=(h.steps||0)/8.6,dir=h.dir||0,stride=cap(((h.walk??-1)-t+.095)/.12,0,1),bounce=Math.sin(step)**2*stride
 const lunge=attack?b12.reach:0,lift=attack?b12.lift:0
`)
 edit('const lean=attack?0:stride*Math.cos(travel)*.075','const lean=attack?-.11*b12.wind*dx:stride*Math.cos(travel)*.075')
 edit('if(attack)strike46(h,s,dir,x+lunge*dx,y-5+lunge*dy-lift)',`if(attack){
  const X=x+lunge*dx,Y=y-5+lunge*dy-lift
  if(!b12.prep&&!teams[0].mark33&&(h===p||teams[0].m.length<120))strike46(h,s,dir,X,Y)
  hand12(h,b12,dir,X,Y)
 }`)
 edit('const birth=cap((t-m.born)/.32,0,1),kick=Math.sin(Math.PI*cap((m.bump-t||0)/.16,0,1))',`const birth=cap((t-m.born)/.32,0,1),elapsed=t-(m.bump??-9)+.16
 const kick=elapsed<0?0:poseCurve(elapsed/.21,[.16,1,.78,.36,.06,0,0])`)
 edit('force=kick*(bunny?10:8)/k','force=kick*(bunny?12:9)/k*(m.lock>t?.22:1)')
 edit('creature(m.side,m.g,0,0,width47)','creature(m.side,m.g,0,0,width47);glint12(m,width47,elapsed)')
 edit('if(h.id===31&&formV(h))animalV(h,x,y);else doll(h,x,y);',`if(h.id===31&&formV(h)){
  const b=beat12(h),a=h.dir||0,X=x+b.reach*Math.cos(a),Y=y+b.reach*Math.sin(a)-b.lift
  animalV(h,X,Y)
  if(b.active)hand12(h,{...b,type:formV(h)===3?'dart':'paw'},a,X,Y)
 }else doll(h,x,y);`)
 return s
}
