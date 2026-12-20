function garden24(){
 function tile(x,y,w,h,color){
  g.save();g.translate(x,y);g.rotate((rand()-.5)*.31)
  for(const [dy,col] of [[2,'#927342'],[0,color],[-1,'#fff8d6a0']]){
   g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-h/2+dy,w,dy===-1?3:h,3);g.fill()
  }
  g.restore()
 }
 function tuft(x,y,color){
  oval(x+2,y+2,12,6,'#285a3066')
  for(let i=0;i<7;i++){
   const a=i*2.4,u=x+7*Math.cos(a),v=y+4*Math.sin(a)
   oval(u,v,5,4,'#34773c');oval(u-1,v-2,4,3,i%2?'#83bf38':'#58ae45')
   oval(u-2,v-3,2,1,'#c2ec68')
  }
  for(let i=0;i<3;i++){
   const u=x-6+i*6,v=y-4+(i===1?-4:0)
   oval(u,v+1,4,4,'#35653477')
   for(let k=0;k<5;k++)oval(u+Math.cos(k*TAU/5)*2.6,v+Math.sin(k*TAU/5)*2.6,2,2,i===1?'#fffde9':color)
   oval(u,v,1.8,1.8,'#ffad21')
  }
 }
 const petals=['#ff9265','#93eaff','#ffca57','#e3aaff']
 places.forEach(([x,y],j)=>{
  const dx=600-x,dy=325-y,count=Math.floor((Math.hypot(dx,dy)-117)/19)
  for(let i=0;i<count;i++){
   const u=(i+2)/(count+2)*.8,px=x+dx*u,py=y+16+dy*u+Math.sin(u*8+j)*12
   g.globalAlpha=.26+.41*(1-i/count)
   oval(px,py,20,14,'#efcd8044')
   tile(px,py+(i%2?4:-4),14+rand()*5,10+rand()*4,i%3?'#eac889':'#ffda94')
   if(i%3===0)tile(px-3,py+10,8,6,'#f6d79b')
   g.globalAlpha=1
   if(i===3||i===count-4)tuft(px,py+(i===3?24:-23),petals[j])
  }
  oval(x+3,y+22,54,23,'#43392155')
  oval(x,y+18,51,23,'#b08351')
  for(let i=0;i<16;i++){
   const a=i*TAU/16
   tile(x+45*Math.cos(a),y+18+18*Math.sin(a),17,10,i%2?'#f6cf85':'#ffe5ae')
  }
  for(let d of [-1,1]){
   tuft(x+d*44,y+12,petals[j]);tuft(x+d*33,y+28,petals[j])
  }
 })
 for(let i=0;i<12;i++){
  const x=44+rand()*1110,y=i%2?528+rand()*20:45+rand()*20
  tuft(x,y,petals[i%4])
 }
 for(let i=0;i<4;i++){
  const a=Math.PI/4+i*Math.PI/2
  for(let j=-1;j<=1;j++)tuft(600+Math.cos(a+j*.17)*106,325+Math.sin(a+j*.17)*106,'#ffabb8')
 }
}
function gardenLive24(){
function trinket24(j){
 const color=['#ff9241','#7de6ff','#aafa76','#dd8cff'][j]
 for(let d of [-1,1]){
  c.save();c.translate(d*33,-12);c.rotate(.09*Math.sin(t*2+j+d))
  stroke(0,-6,0,5,'#623932',1.6)
  box(-5,3,10,13,'#6b382b',3);box(-4,5,8,9,color,3)
  box(-2,5,3,7,'#fffbc4',2);dot(0,17,1.6,'#ffc354')
  c.restore()
 }
 for(let i=0;i<3;i++){
  const v=(t*.62+i/3)%1
  c.save();c.globalAlpha*=Math.sin(v*Math.PI)
  const x=28+6*Math.sin(5*v+i),y=-27-v*24
  if(j===0){dot(x,y,3+4*v,'#fff6e890');dot(x-1,y-2,2,'#ffffff99')}
  if(j===1)twinkle(x,y,4,color)
  if(j===2){c.translate(x,y);arc(2+v*2,0,TAU,'#d8ffab',1);dot(-1,-1,1,'#fff')}
  if(j===3){c.translate(x,y);c.rotate(v*3);arc(4,0,4.5,color,2)}
  c.restore()
 }
}
function spring24(active){
 for(let d of [-1,1]){
  c.save();c.translate(39*d,3);c.scale(d,1)
  for(let i=0;i<5;i++){
   const v=(i/5+t*1.25)%1
   dot(-11*v,-3-18*v*(1-v),1.5,'#f4ffff')
  }
  c.save();c.scale(1,.48);dot(0,0,9,'#197558');dot(0,-2,8,'#76c948');c.restore()
  for(let i=-2;i<=2;i++){
   c.save();c.rotate(i*.56);c.beginPath();c.ellipse(0,-5,2.8,6,0,0,TAU)
   c.fillStyle=i%2?'#ff88ac':'#ffe3df';c.fill();c.restore()
  }
  dot(0,-4,2.4,'#ffcc53');c.restore()
 }
 for(let i=0;i<4;i++){
  const a=i*TAU/4
  c.save();c.rotate(a);c.translate(0,-94)
  c.rotate(Math.PI/4);box(-5,-5,10,10,'#ae7633',2);box(-4,-4,8,8,'#ffe8a2',2)
  box(-2.7,-2.7,5.4,5.4,active?'#fff':'#29bda9',1);c.restore()
 }
}
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const body=f=>f.toString().slice(f.toString().indexOf('{')+1,-1)
 const i=s.indexOf(' // A quiet apron'),j=s.indexOf(' for(let i=0;i<155;i++)',i)
 if(i<0||j<i)throw Error('meadow')
 s=s.slice(0,i)+body(garden24)+s.slice(j)
 edit('function shopLabel48(',body(gardenLive24)+'\nfunction shopLabel48(')
 edit("box(-38,-10,76,20,'#432943',9);box(-37,-9,74,18,hue,8)",`box(-39,-10,78,22,'#522f26',10);box(-38,-10,76,20,'#ffe29a',9);box(-36,-8.5,72,17,hue,8)
 for(let d of [-1,1])dot(d*32,0,1.5,close?'#a76a30':'#fff4af')`)
 edit('npc(5+j,0,-10,80)','npc(5+j,0,-10,80);trinket24(j)')
 edit('dot(94*Math.cos(w),94*Math.sin(w),2.4', 'c.globalAlpha=1;dot(94*Math.cos(w),94*Math.sin(w),2.4')
 edit('c.restore()}\nfunction healer(){','c.globalAlpha=1;spring24(active);c.restore()}\nfunction healer(){')
 edit('oval(1,6,60,45',`oval(4,9,64,47,'#28564955')
 oval(0,6,60,45,'#976a39')
 oval(0,2,60,45,'#e1ad59')
 oval(1,6,60,45`)
 return s
}
