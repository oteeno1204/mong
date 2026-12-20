function shopArt41(j,close,quiet){
 const col=['#ff8032','#67dfff','#aff14c','#dd83ff'][j],wave=Math.sin(t*2.6+j)
 // Light the lantern painted on the awning.
 light34(-29,-8,11+wave*1.6,col)
 c.save();c.translate(31,15)
 c.save();c.scale(1,.38);dot(1,3,13,'#36203981');c.restore()
 box(-10,-6,20,10,'#4a2928',3);box(-9,-6,18,8,'#995332',2)
 box(-10,-8,20,5,'#643127',2);box(-9,-7,18,3,'#ffc66b',2)
 box(-6,-6,9,1,'#fff1b0',1)
 const y=-16+wave*1.5
 light34(0,y,close?18:13,col)
 if(j===0){
  for(let i=-1;i<=1;i++){
   c.save();c.translate(i*4,-10);c.rotate(i*.28+.12*Math.sin(t*7));c.scale(.67,.8+.18*Math.sin(t*8+i*2))
   c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-6,-6,1,-14);c.quadraticCurveTo(2,-9,5,-4);c.quadraticCurveTo(7,4,-5,0);c.fillStyle='#ff6622';c.fill()
   dot(0,-3,3.5,'#ffdb45');dot(0,-2,2,'#fff5a4');c.restore()
  }
  box(-9,-11,18,4,'#482c36',2);box(-8,-10,16,1,'#cf8a69',1)
 }else if(j===1){
  c.translate(0,y-3);c.rotate(.14*wave)
  for(const d of [-1,1]){
   c.beginPath();c.moveTo(0,-10);c.lineTo(6*d,0);c.lineTo(0,9);c.closePath()
   c.strokeStyle='#28376b';c.lineWidth=2;c.stroke();c.fillStyle=d<0?'#95ffff':'#3876f2';c.fill()
  }
  stroke(-4,0,0,-6,'#fff',1.5);twinkle(3,-4,3,'white')
 }else if(j===2){
  glyph11('flask',0,-15,.85,.09*wave,'#8bef48')
  for(let i=0;i<3;i++){let q=(t*.86+i/3)%1;dot(4*Math.sin(i+q*4),-23-q*12,2*(1-q),'#e7ffad')}
 }else{
  jewel(0,y-2,7,'#fbadff','#5e127c')
  c.translate(0,y-2);c.rotate(-.52+wave*.13);c.scale(1,.38)
  arc(10,0,Math.PI,'#ffe09c',2);twinkle(9,3,3,'#fffbda')
 }
 c.restore()
 if(!quiet){
  for(let i=0;i<3;i++){
   const v=(t*.66+i/3)%1
   c.save();c.globalAlpha*=Math.sin(v*Math.PI)
   const x=30+6*Math.sin(5*v+i),Y=-11-v*24
   if(j===0)dot(x,Y,1.6,'#ffdc62')
   else if(j!==2)twinkle(x,Y,2.5,col)
   c.restore()
  }
  if(close){
   const u=t*.72%1
   c.save();c.globalAlpha*=Math.sin(u*Math.PI);twinkle(46*u-23,-35+3*Math.sin(u*TAU),5,'#fff6c3');c.restore()
  }
 }
}
function wings41(y,active){
 if(!active)return
 const hp=p.hp<p.H,mp=p.mp<p.M
 const glow=hp&&mp?'#85ffea':hp?'#adff86':'#75caff'
 const phase=.5+.5*Math.sin(t*3.7)
 c.save();c.translate(0,y+6)
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.translate(12,0);c.rotate(-.13-.21*phase)
  for(let i=3;i>=0;i--){
   c.save();c.translate(1,i*2);c.rotate(i*.24)
   const w=31-4*i
   c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(w*.63,-5,w,-18);c.quadraticCurveTo(w-3,3,0,5);c.closePath()
   c.strokeStyle='#aa7833';c.lineWidth=2;c.stroke()
   const g=c.createLinearGradient(0,-12,4,4)
   g.addColorStop(0,'#fffbd9');g.addColorStop(.6,'#fffffa');g.addColorStop(1,glow)
   c.fillStyle=g;c.fill();c.restore()
  }
  c.restore()
 }
 c.restore()
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const i=s.indexOf('function trinket24(j){'),k=s.indexOf('function spring24(',i)
 if(i<0||k<i)throw Error('vendor')
 s=s.slice(0,i)+shopArt41.toString()+'\n'+wings41.toString()+'\n'+s.slice(k)
 edit('npc(5+j,0,-10,80);trinket24(j)',`const close=!p.dead&&near(j)<95,quiet=teams[0].m.length>=130||teams[0].mark33||teams[0].clock
 npc(5+j,0,-10,80)`)
 edit('npc(j,0,1+Math.sin(t*2.2+j)*.85,39)',`c.translate(0,close?-1:1);c.rotate(close?.04*Math.sin(t*4):0)
 npc(j,0,Math.sin(t*2.2+j)*.85,close?42:39)`)
 edit('twinkle(26,-1,2.2+Math.sin(t*3+j),\x27#fff7bb\x27)', 'shopArt41(j,close,quiet)')
 edit('npc(4,0,y,65);',`wings41(y,active)
 npc(4,0,y,65)
 if(active){
  const tint=p.hp>=p.H?'#7ce9ff':'#baff95'
  light34(20,y-18,13,tint)
  twinkle(0,y-37,4+Math.sin(t*4),'#fffad4')
 }
 `)
 return s
}
