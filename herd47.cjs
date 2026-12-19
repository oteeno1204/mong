const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function rush47('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 46</title>','2.5D · 47</title>')
edit('function wool(m,x,y,size){',`
function rush47(m,x,y,k,age,face){
 if(!(age>=0&&age<1))return
 const f=cap((age-.18)/.82,0,1),r=14*k+9+f*11
 c.save();c.translate(x,y);c.rotate(face)
 c.globalAlpha*=Math.sin(Math.PI*f)
 if(m.side){
  for(const j of [-1,1]){
   stroke(r-18,8*j,r-3,5*j,'#e9648e',3)
   stroke(r-16,8*j,r-3,5*j,'#fff2e3',1.5)
  }
 }else{
  arc(r,-.49,.49,'#ba6725',3.5)
  arc(r+1,-.47,.47,'#ffefb4',2)
 }
 if(m.g>=2)arc(r+5,-.32,.32,rankInk[m.g],2)
 c.restore()
}
function trim47(m,w){
 const g=m.g
 if(!g)return
 c.save();c.scale(w/100,w/100)
 if(g===1){
  for(let i=0;i<4;i++){
   const u=(t*1.45+i*.25+m.r)%1
   const x=(i%2?1:-1)*(42+4*Math.sin(u*6+i)),y=23-62*u
   c.save();c.globalAlpha*=Math.sin(Math.PI*u)
   dot(x,y,6,'#f14816');twinkle(x,y,6,'#ffef87');c.restore()
  }
 }else if(g===2){
  const x=m.side?9:17,y=m.side?15:14
  twinkle(x,y,3+5*Math.max(0,Math.sin(t*3+m.r))**6,'#fff9ae')
 }else{
  const x=m.side?0:7,y=m.side?-35:-37
  for(let n of [-1,1])twinkle(x+n*13,y+n*3,3+4*Math.sin(t*4+n)**4,'#fff8aa')
  twinkle(x+4,5,3+3*Math.sin(t*3)**6,'#fffbd6')
 }
 c.restore()
}
function wool(m,x,y,size){`)
edit('const age=(t-(m.ram??-2))/.33,thrust=age>=0&&age<1?poseCurve(age,[0,12,8,-2,0]):0',`
 const age=(t-(m.ram??-2))/(.34+.035*m.g),active=age>=0&&age<1&&!(m.lock>t)
 const thrust=active?poseCurve(age,bunny?[0,-2,8,15,8,-1,0]:[0,-3,12,13,5,-2,0])*Math.sqrt(k):0
 const jump=active?poseCurve(age,bunny?[0,-2,10,13,2,-2,0]:[0,-3,-2,1,2,0,0])*Math.sqrt(k):0`)
edit('force=kick*8/Math.sqrt(k)','force=kick*(bunny?10:8)/k')
edit('const lift=hop*(bunny?11:4)+8*Math.sin(Math.PI*birth)+force*.7','const lift=(active?jump:hop*(bunny?11:4))+8*Math.sin(Math.PI*birth)+force*.7')
edit('groundHalo(m,k,x,y)\n c.save();c.translate(x+dx',`groundHalo(m,k,x,y)
 if(active)rush47(m,x+dx,y+dy-jump,k,age,face)
 c.save();c.translate(x+dx`)
edit('const sway=run?', 'const sway=active?(bunny?.012*jump:-.009*thrust)*Math.cos(face):run?')
edit('c.rotate(sway+dx*.017+kick*.18*Math.cos(a))','c.rotate(sway+dx*(bunny?.008:.022)+kick*.18*Math.cos(a)/Math.sqrt(k))')
edit('c.scale((m.left?-1:1)*(1-stretch*.65),1+stretch)','c.scale(((active?Math.cos(face)<0:m.left)?-1:1)*(1-stretch*.65),1+stretch)')
edit('creature(m.side,m.g,0,0,size*.73*k*(.6+.4*birth))',`const width47=size*.73*k*(.6+.4*birth)
 creature(m.side,m.g,0,0,width47)
 if(m.g)trim47(m,width47)`)
edit("if(kick>.24){c.globalAlpha*=kick;c.rotate(-.65);twinkle(8*k,-5*k,9,'#fff6aa');twinkle(8*k,-5*k,5,'white')}",`if(kick>.24){
 c.globalAlpha*=kick;c.rotate(-.65)
 twinkle(8*k,-5*k,10,rankInk[m.g]);twinkle(8*k,-5*k,6,'white')
 if(m.g)for(let i of [-1,1])stroke(7*k,i*5,11*k,i*10,'#fff2b2',2)
 }`)
edit('if(u<.48){\n c.save();c.rotate(Math.cos(a)*u*1.4);c.scale(o.left?-1:1,1)',`if(o.g===3&&u>.12){
  c.save();c.translate(0,-21-26*q+u*u*29);c.rotate(.42*Math.sin(6*u))
  c.scale(1-u*.55,1-u*.55)
  c.beginPath();c.moveTo(-11,6);c.lineTo(-14,-8);c.lineTo(-6,-2);c.lineTo(0,-13);c.lineTo(6,-2);c.lineTo(14,-8);c.lineTo(11,6);c.closePath()
  c.fillStyle='#ffc541';c.fill();c.strokeStyle='#8e491c';c.lineWidth=1.6;c.stroke()
  dot(0,0,3,'#e94d53');twinkle(-10,-6,5,'white');c.restore()
 }
 if(u<.48){
 c.save();c.rotate(Math.cos(a)*u*(o.side?1.85:1.1));c.scale(o.left?-1:1,1)`)
edit("else{dot(x,y,(1-u)*7,o.side?'#ffd7ea':'#ffe3b6');dot(x-1,y-1,(1-u)*5,'#fffaf1')}",`else if(o.side){
  const z=1-u
  dot(x-2*z,y,3.5*z,'#ff91b5');dot(x+2*z,y,3.5*z,'#ff91b5')
  c.beginPath();c.moveTo(x-5*z,y);c.lineTo(x,y+7*z);c.lineTo(x+5*z,y);c.fillStyle='#ff91b5';c.fill()
  dot(x-2*z,y-z,1.5*z,'white')
 }else{
  const z=1-u
  dot(x,y,7*z,'#f4ca96');dot(x-3*z,y-z,4*z,'#fffdf3');dot(x+2*z,y-z,5*z,'#fffdf3');dot(x,y-4*z,4*z,'#fffdf3')
 }`)
fs.writeFileSync(file,s)
