module.exports=s=>{
 function add(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 add('m.bump=t+.16;m.angle=Math.atan2(m.y-h.y,m.x-h.x)\n if(h===p&&audio)',`m.trail37=Math.min(m.H,Math.max(m.hp+v,(m.bump||0)>t?m.trail37||0:0))
 m.bump=t+.16;m.angle=Math.atan2(m.y-h.y,m.x-h.x)
 if(h===p&&audio)`)
 add('bar(x-11*scales[m.g],y+16*scales[m.g],22*scales[m.g],6,m.hp/m.H,rankInk[m.g])',`{
 const w=24*scales[m.g],Y=y+16*scales[m.g],X=x-w/2
 const rem=cap(((m.bump||0)+.22-t)/.26,0,1)
 const trail=m.hp+Math.max(0,(m.trail37||0)-m.hp)*rem
 bar(X,Y,w,7,trail/m.H,'#fff1b7')
 if(m.hp>0)box(X+2,Y+2,(w-4)*cap(m.hp/m.H,0,1),3,rankInk[m.g],2)
 }`)
 add(' if(q<.63&&!teams[0].mark33',` if(q<.85&&o.show&&!teams[0].mark33&&!teams[0].clock&&pops.length<13){
 c.save();c.translate(x,y-4);c.rotate(o.angle);c.globalAlpha*=1-q/.85
 const r=(o.rank?19:12)+q*19
 for(const d of [-1,1]){
 c.save();c.rotate(d*.52)
 stroke(r-10,0,r,0,o.hue,4);stroke(r-7,0,r+2,0,'#fffce1',2);c.restore()
 }
 c.restore()
 }
 if(q<.63&&!teams[0].mark33`)
 add(' if(rank&&!warning)burst29',` if(!warning&&!teams[0].clock&&(!crowded||rank===3)&&burst>0){
 const z=1-(1-burst)**2
 c.save();c.globalAlpha*=(1-burst)**1.5
 for(let j=-1;j<=1;j++){
 const bend=(j*18+sign*6)*Math.sqrt(k)
 const X=v=>bend*Math.sin(v*2.2),Y=v=>-rise*.4-8-(j?34:52)*v*Math.sqrt(k)
 const v=Math.max(0,z-.21)
 c.beginPath();c.moveTo(X(v),Y(v));c.quadraticCurveTo(X((v+z)/2),Y((v+z)/2),X(z),Y(z))
 c.strokeStyle=side?'#ffd1f0':'#c2faff';c.lineWidth=2;c.stroke()
 twinkle(X(z),Y(z),j?4:6,'#fffac1')
 }
 c.restore()
 }
 if(rank&&!warning)burst29`)
 add(' const q=1-(1-u)**3,r=24+37*q',` const q=1-(1-u)**3,r=24+37*q
 c.save();c.globalAlpha*=Math.sin(Math.PI*u)**.6
 for(let d of [-1,1]){
 c.save();c.scale(d,1);c.translate(38+18*q,0)
 const h=82*q
 stroke(0,3,0,-h-4,'#76353a',4)
 const wave=5*Math.sin(u*12)
 c.beginPath();c.moveTo(1,-h);c.lineTo(26,-h+wave);c.lineTo(19,-h+15+wave);c.lineTo(26,-h+31+wave);c.lineTo(1,-h+31);c.closePath()
 c.fillStyle=m.side?'#ad3365':'#583b94';c.fill();c.strokeStyle='#ffce67';c.lineWidth=2;c.stroke()
 gem26(10,-h+15+wave*.4,5,'#fff6a6');twinkle(0,-h-5,6,'#fff5a8');c.restore()
 }
 c.restore()`)
 add(' const width47=size*.73*k*(.6+.4*birth)',` if(m.g===3&&birth<1&&!teams[0].mark33&&!teams[0].clock){
 const land=Math.sin(birth*Math.PI)
 c.translate(0,-26*land);c.scale(1-.12*land,1+.2*land)
 }
 const width47=size*.73*k*(.6+.4*birth)`)
 return s
}
