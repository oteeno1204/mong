const fs=require('node:fs'),path='Mongle-2.5D-v23.html'
let s=fs.readFileSync(path,'utf8')
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 25</title>','2.5D · 26</title>')
const art=`
const rankInk=['#fff4df','#ff6239','#af80ff','#ffce47']
function rankBadge(m){
 const g=m.g,k=scales[g],x=m.x,y=m.y-20*k
 if(!g||(!p.dead&&Math.abs(p.x-x)<35&&Math.abs(p.y-35-y)<36&&g<3))return
 c.save();c.translate(x,y)
 if(g===3){
  box(-35,-14,70,24,'#5a2739',9)
  box(-33,-12,66,20,'#922f40',8)
  label('보스',10,-2,13,'#fff4c2')
  c.translate(-19,-2)
  c.beginPath();c.moveTo(-6,5)
  for(let [i,j] of [[-8,-5],[-3,0],[0,-8],[3,0],[8,-5],[6,5]])c.lineTo(i,j)
  c.closePath();c.fillStyle=rankInk[g];c.fill()
  twinkle(0,-7,3+Math.sin(t*6),'white')
  c.translate(19,2);bar(-34,6,68,7,m.hp/m.H,'#ffbd38')
 }else{
  c.rotate(Math.PI/4)
  box(-7,-7,14,14,'#452443',3);box(-5,-5,10,10,rankInk[g],2)
  c.rotate(-Math.PI/4)
  if(g===1)twinkle(0,0,4,'white')
  else for(let j of [-2,2]){stroke(-3,j,0,j-2,'white',1.5);stroke(0,j-2,3,j,'white',1.5)}
 }
 c.restore()
}
function groundHalo(m,k){
 const g=m.g,age=t-m.born
 if(g<2&&age>.34)return
 c.save();c.translate(m.x,m.y+12*k);c.scale(1,.36)
 if(g>=2){
  const r=k*18
  arc(r,0,TAU,'#53273b80',4)
  arc(r,0,TAU,rankInk[g],2)
  c.rotate(t*(g===3?1.6:-.85))
  for(let i=0;i<6;i++){c.rotate(TAU/6);arc(r+3,0,.28,'#fffce3',2.5)}
 }
 if(age>=0&&age<.34){c.globalAlpha*=1-age/.34;arc(k*(9+age*51),0,TAU,rankInk[g],2)}
 c.restore()
}
function wool(m,x,y,size){
 const k=scales[m.g],bunny=!!m.side,run=m.run>t&&!(m.lock>t)
 const w=(m.gait||0)*(bunny?1.32:1.08)/Math.sqrt(k)+m.r
 const hop=run?(bunny?Math.max(0,Math.sin(w)):Math.abs(Math.sin(w))):0
 const age=(t-(m.ram??-2))/.33,thrust=age>=0&&age<1?poseCurve(age,[0,12,8,-2,0]):0
 const birth=cap((t-m.born)/.32,0,1),kick=Math.sin(Math.PI*cap((m.bump-t||0)/.16,0,1))
 const a=m.angle||0,face=m.face||0,force=kick*8/Math.sqrt(k)
 const dx=Math.cos(face)*thrust,dy=Math.sin(face)*thrust
 const lift=hop*(bunny?11:4)+8*Math.sin(Math.PI*birth)+force*.7
 const breath=m.lock>t?0:Math.sin(t*3+m.r)
 groundHalo(m,k)
 c.save();c.translate(x+dx*.65,y+12*k+dy*.65);c.scale(1,.32)
 dot(0,0,13*k-lift*.25,'#30402955');c.restore()
 c.save();c.translate(x+dx+force*Math.cos(a),y+dy-lift+force*Math.sin(a))
 c.globalAlpha*=.35+.65*birth
 const sway=run?(bunny?-.12*Math.cos(w)*hop:.105*Math.cos(w)):.025*breath
 c.rotate(sway+dx*.017+kick*.18*Math.cos(a))
 const stretch=(bunny?.09:.04)*hop-.13*kick-.07*thrust/12+.018*breath
 c.scale((m.left?-1:1)*(1-stretch*.65),1+stretch)
 creature(m.side,m.g,0,0,size*.73*k*(.6+.4*birth))
 if(kick>.24){c.globalAlpha*=kick;c.rotate(-.65);twinkle(8*k,-5*k,9,'#fff6aa');twinkle(8*k,-5*k,5,'white')}
 c.restore()
}
`
edit(s.slice(s.indexOf('function wool('),s.indexOf('function poseCurve(')),art)
edit('let layers=[[340,healer]],tags=[]','let layers=[[340,healer]],tags=[],ranked=[]')
edit('let s=45,x=m.x,y=m.y','let s=45,x=m.x,y=m.y;if(m.g)ranked.push(m)')
edit(s.slice(s.indexOf(' if(m.g>0&&Math.hypot'),s.indexOf(' places.forEach(([x,y],j)=>{let close')), `
 if(m.g!==3&&(m.g===2||m.hp<m.H&&t<m.bump+1.1))bar(x-11*scales[m.g],y+16*scales[m.g],22*scales[m.g],6,m.hp/m.H,rankInk[m.g])}])}
`)
edit('for(let paint of tags)paint()', 'for(let m of ranked.sort((a,b)=>a.g-b.g))rankBadge(m);for(let paint of tags)paint()')
edit('function vanish(o){','function fadeTime(o){return [.44,.5,.57,.72][o.g]}\nfunction vanish(o){')
edit('(t-o.at)/.44','(t-o.at)/fadeTime(o)')
s=s.replaceAll('t-o.at<.44','t-o.at<fadeTime(o)')
edit('c.globalAlpha=(1-u)*.88',`c.globalAlpha=(1-u)*.88
 if(o.g){arc((9+q*25)*Math.sqrt(k),0,TAU,rankInk[o.g],3*(1-u))
 for(let j=0;j<o.g*3;j++){
 const b=j*TAU/(o.g*3)+u,dist=(12+q*26)*Math.sqrt(k)
 twinkle(Math.cos(b)*dist,Math.sin(b)*dist*.68-18*u,6*(1-u),rankInk[o.g])
 }}
`)
edit('if(departures.length>=36)departures.shift()', 'if(departures.length>=36){let idx=departures.findIndex(o=>!o.g);departures.splice(Math.max(0,idx),1)}')
edit('if(e.dead&&departures.length<36)departures.push', 'if(e.dead&&e.g&&departures.length>=36)departures.splice(Math.max(0,departures.findIndex(o=>!o.g)),1);if(e.dead&&departures.length<36)departures.push')
fs.writeFileSync(path,s)
