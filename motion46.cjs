const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function strike46('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 45</title>','2.5D · 46</title>')
edit('const rims45=[]',`
// Weapon highlights in the actor's local coordinate system, per 100 units.
const tips46=[
 [30,-42],[31,-21],[22,11],[32,-9],[36,2],[36,-24],
 [27,-25],[23,-15],[29,-17],[-19,-35],[-23,-33],[-16,-38],
 [27,-10],[30,-18],[13,-4],[26,-12],[22,-31],[24,26],
 [21,-24],[32,-15],[23,-24],[20,-31],[27,-13],[28,-10],
 [24,-8],[37,5],[20,-3],[25,-1],[24,-9],[28,-12],
 [24,-32],[28,-5],[-18,2],[25,-29],[23,-34],[22,-7]
]
const pose46=[
 [0,-.58,1,.72,.26,-.09,0],[0,.58,1,.46,-.12,.03,0],
 [0,.45,.83,-.56,-.35,.08,0],[0,-.28,.93,1,.3,.06,0],
 [0,-.4,1,-.3,.7,.09,0],[0,.7,.83,-.17,-.42,.07,0],
 [0,-.65,-.31,1,.39,.08,0],[0,.5,1,-.35,-.18,.12,0],
 [0,-.12,1,.32,.06,-.07,0],[0,-.51,1,-.32,.56,.1,0],
 [0,-.26,.74,1,.2,-.13,0],[0,.9,.27,-.81,-.27,.1,0]
]
function shine46(id,size,phase){
 const [tx,ty]=tips46[id],unit=size/100
 const pulse=phase>=0?Math.sin(Math.PI*phase)**2:Math.max(0,Math.cos(t*2.8+id*3.7))**12*.55
 if(pulse<.04)return
 const x=tx*unit,y=(ty-43)*unit,r=unit*(3+9*pulse)
 c.save();c.globalAlpha*=pulse
 dot(x,y,r,jobColors[Math.floor(id/3)]+'88')
 twinkle(x,y,r*1.25,'#fffadd')
 dot(x,y,r*.32,'white')
 c.restore()
}
const rims45=[]`)
edit('poseCurve(phase,[-.03,-.65,1,.66,.18,-.09,0])','poseCurve(phase,pose46[j])')
edit('c.drawImage(sprite,L,top,W,H,-w/2,-h,w,h)','c.drawImage(sprite,L,top,W,H,-w/2,-h,w,h)\n if(mine||phase>=0)shine46(id,size,phase)')
edit('function doll(h,x,y){',`
function strike46(h,phase,dir,x,y){
 const j=Math.floor(h.id/3),v=h.id%3,hue=jobColors[j],ivory='#fffadd'
 const contact=[.34,.31,.4,.42,.32,.41,.5,.4,.29,.32,.45,.38][j]
 const q=cap((phase-contact+.14)/.29,0,1),u=cap((phase-contact)/.53,0,1)
 const f=1-(1-u)**3
 c.save();c.translate(x,y);c.rotate(dir)
 c.lineCap='round'
 c.globalAlpha*=(h===p?1:.7)*Math.min(1,phase*6)*(1-u)
 if(v===1)c.scale(1,-1)
 function ray(x,y,X,Y,w){
  stroke(x,y,X,Y,hue,w);stroke(x,y,X,Y,ivory,w*.37)
 }
 function cut(radius,start,end){
  const head=start+(end-start)*q
  for(let n=0;n<7;n++){
   const a=head-1.33+n*.19
   if(a<start-.2)continue
   arc(radius,a,a+.21,hue,1+n*.83);arc(radius+1,a,a+.21,ivory,.55+n*.3)
  }
  twinkle(radius*Math.cos(head),radius*Math.sin(head),6*(1-u),ivory)
 }
 function orbit(count,r,angle){
  for(let i=0;i<count;i++){
   let a=i*TAU/count+angle,X=r*Math.cos(a),Y=r*Math.sin(a)
   dot(X,Y,3.3,hue);twinkle(X,Y,3.2,ivory)
  }
 }
 switch(j){
 case 0:cut(37,-1.25,1.28);if(v===1)cut(27,-1.35,1.08);break
 case 1:{
  const pull=13*Math.sin(Math.PI*q)
  if(v!==1)for(let n of [-1,1])stroke(19-pull,0,24,n*17,'#fffde8',1.3)
  ray(9-pull+f*28,0,32-pull+f*34,0,3)
  for(let n of [-1,1])stroke(25+f*35-pull,n*4,32+f*34-pull,0,ivory,2)
  break}
 case 2:c.translate(28+f*19,-4);orbit(6,14-9*q+f*11,phase*4);dot(0,0,5+q*4,hue);twinkle(0,0,4+q*7,ivory);break
 case 3:for(let n=0;n<2;n++){const r=23+q*9+f*12+n*6;arc(r,-.57,.57,hue,4);arc(r,-.57,.57,ivory,1.5)}break
 case 4:for(let n of [-1,1]){let r=cap((phase-(n>0?.13:.39))*5,0,1);if(r>0)ray(17,-15*n,17+30*r,n*(-15+30*r),4)}break
 case 5:c.translate(29+f*11,0);orbit(3,17-q*8+u*12,phase*6);arc(12,-phase*4,3-phase*4,hue,2);break
 case 6:cut(42,-1.65,1.05);if(u>0)for(let n of [-1,0,1])ray(30,12,33+18*f,12+15*n*f,4);break
 case 7:c.translate(28+f*16,0);for(let n=0;n<3;n++){c.rotate(TAU/3);arc(14-8*q+f*7,-phase*5,1.4-phase*5,hue,4)}twinkle(0,0,9,ivory);break
 case 8:if(u>0){twinkle(32,0,15*(1-u),ivory);ray(35+f*10,0,41+f*24,0,4);dot(19-f*13,-17*Math.sin(Math.PI*u),2.2,'#ffcd61')}break
 case 9:for(let n of [-1,1]){let z=cap((phase-(n<0?.18:.43))*6,0,1);if(z>0){ray(17,n*9,22+20*z,n*6,6);arc(24+20*z,n*.17-.24,n*.17+.24,ivory,2)}}break
 case 10:for(let i=0;i<5;i++){let a=i*TAU/5+phase*2;c.save();c.translate(30+f*9,0);c.rotate(a);dot(6+q*9,0,4,'#95dc4e');dot(8+q*9,-1,2,'#fffec7');c.restore()}break
 case 11:for(let i=0;i<4;i++){let a=Math.max(0,q-i*.14);dot(21+a*34,-18*Math.sin(a*Math.PI)+i,5-i,hue);dot(20+a*34,-18*Math.sin(a*Math.PI)+i-1,1.6,ivory)}break
 }
 c.restore()
}
function doll(h,x,y){`)
edit('let recoil=Math.sin(Math.PI*cap((t-(h.sting',`if(attack){
 const j=Math.floor(h.id/3)
 if(j===6||j===3)lunge=profile[0]*poseCurve(s,[0,-.2,-.32,1,.55,.09,0])
 if(j===4||j===9)lunge=profile[0]*poseCurve(s,[0,-.27,1,.23,.72,.18,0])
 if(j===1||j===8)lunge=profile[0]*poseCurve(s,[0,.15,1,.48,.1,-.09,0])
 if(h.i===2)lift=profile[1]*poseCurve(s,[0,.44,.92,1,.68,.22,0])
 }
 let recoil=Math.sin(Math.PI*cap((t-(h.sting`)
const at=s.indexOf(' if(attack&&s<.75){')
edit(s.slice(at,s.indexOf(' c.save();c.translate(x+lunge*dx',at)),'')
edit('attack?s:-1,h===p)\n c.restore()',`attack?s:-1,h===p)
 c.restore()
 if(attack)strike46(h,s,dir,x+lunge*dx,y-5+lunge*dy-lift)`)
fs.writeFileSync(file,s)
