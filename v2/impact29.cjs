function impactArt29(){
let bossAt29=-1,last29=-1,sound29=0
function entry29(m){
 const u=(t-m.born)/1.12
 if(u<0||u>=1||teams[0].mark33||teams[0].clock)return
 c.save();c.translate(m.x,m.y+19)
 const q=1-(1-u)**3,r=24+37*q
 c.globalAlpha*=Math.min(1,(1-u)*2.4)
 c.save();c.scale(1,.47)
 dot(0,0,r,'#96363470');arc(r,0,TAU,'#733040',5)
 arc(r,0,TAU,'#ffdf74',2.5)
 for(let i=0;i<8;i++){
 const a=i*TAU/8+u
 arc(r-7,a,a+.5,'#ffefab',3)
 gem26(r*Math.cos(a),r*Math.sin(a),4,'#fff5bc')
 }
 c.restore()
 for(let i=0;i<8;i++){
 const a=i*TAU/8+.25,x=r*Math.cos(a),y=.45*r*Math.sin(a),h=(35+12*(i%3))*Math.sin(Math.PI*q)
 const g=c.createLinearGradient(x,y,x,y-h-1)
 g.addColorStop(0,'#ffad34aa');g.addColorStop(1,'#fff8bb00')
 box(x-3,y-h,6,h,g,2);twinkle(x,y-h,4,'#fff7a9')
 }
 c.restore()
}
function arrival29(a){
 if(t<last29)bossAt29=-1
 last29=t
 if(mode!=='play'||shop>=0||scouting||p.dead||a.clock||a.mark33||a.warn43||aim||open42||teams[1].wind)return
 let m
 for(const o of a.m)if(o.g===3&&o.hp>0&&t>=o.born&&t-o.born<2.1&&(!m||o.born>m.born))m=o
 if(!m)return
 const age=t-m.born
 if(bossAt29!==m.born){
 bossAt29=m.born
 if(fxBus&&!muted&&age<.6)chime([50,57,62,69],audio.currentTime,.095,.086)
 }
 const X=sx(m.x),Y=sy(m.y),outside=X<45||X>1155||Y<132||Y>535
 const a0=Math.atan2(Y-sy(p.y),X-sx(p.x))
 c.save();c.globalAlpha*=cap((2.1-age)*3,0,1)
 c.translate(1045,122-10*(1-cap(age*5,0,1))**3)
 box(-136,-33,272,66,'#4d2739',20);box(-134,-31,268,62,'#ffd068',18)
 box(-131,-28,262,56,'#842e41',16)
 figure(a.side,3,-102,0,54)
 label((a.side?'토끼':'양')+' 보스 등장',-3,0,22,'#fff2c9')
 if(outside){
 c.translate(98,0);c.rotate(a0)
 dot(0,0,20,'#4b2035');stroke(-10,0,10,0,'#ffda77',4)
 for(const d of [-1,1])stroke(0,10*d,11,0,'#ffda77',4)
 }else twinkle(99,0,10+Math.sin(age*8)*3,'#ffe582')
 c.restore()
}
function burst29(o,u,crowded){
 const g=o.g,q=1-(1-u)**3
 if(!g||u<=0||u>=1)return
 const n=(crowded?4:7)+(g===3?3:0)
 c.save();c.globalAlpha*=Math.min(1,3*(1-u))
 if(g===2){
 c.save();c.scale(1,.47)
 for(let i=0;i<7;i++){
 c.rotate(TAU/7)
 stroke(19,0,24+30*q,7,'#633e60',3)
 stroke(24+30*q,7,29+35*q,0,'#ffeeaa',2)
 }
 c.restore()
 }
 for(let i=0;i<n;i++){
 const a=TAU*i/n+(o.r||0),r=(g===3?72:g===2?53:37)*q
 const x=r*Math.cos(a),y=r*Math.sin(a)*.56
 c.save();c.translate(x,y)
 if(g===1){
 c.translate(0,-u*42);c.rotate(.34*Math.sin(i+u*6));c.scale(1-u,1-u)
 c.beginPath();c.moveTo(0,-17);c.bezierCurveTo(14,1,4,9,0,8);c.bezierCurveTo(-10,6,-6,-4,0,-17)
 c.fillStyle='#e54820';c.fill();dot(0,1,4,'#ffdb4d');dot(0,2,2,'#fff6ac')
 }else if(g===2){
 c.translate(0,-Math.sin(u*Math.PI)*(19+i%3*9));c.rotate(a+u*6)
 box(-5,-8,11,17,'#493253',3);box(-4,-7,9,13,'#ab86de',2)
 stroke(-3,-6,3,-6,'#fff7eb',2);dot(0,3,2,'#ffc872')
 }else{
 c.rotate(a);stroke(-17,0,3,0,'#ffb62b',4);stroke(-13,0,3,0,'#fff7c9',2)
 twinkle(4,0,8*(1-u)+2,'#fff6a9')
 }
 c.restore()
 }
 c.restore()
}
function finish29(rank){
 if(!rank||!fxBus||muted)return
 const at=audio.currentTime
 if(rank!==3&&at<sound29)return
 sound29=at+.22
 if(rank===2)tone(fxBus,at,195,65,.16,.11)
 chime([[],[76,83],[55,62],[67,71,74,79,86]][rank],at+.015,.063,.085)
}
}
module.exports=s=>{
 const code=impactArt29.toString()
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function vanish(o){',code.slice(code.indexOf('{')+1,-1)+'\nfunction vanish(o){')
 edit('if(burst>0){\n  const count=rank===3?10:crowded?3:6','if(rank&&!warning)burst29(o,burst,crowded)\n if(burst>0){\n  const count=rank?(crowded?2:4):crowded?3:6')
 edit('let s=45,x=m.x,y=m.y;if(m.g)ranked.push(m)','let s=45,x=m.x,y=m.y;if(m.g===3)entry29(m);if(m.g)ranked.push(m)')
 edit('show28(a);hud42()','arrival29(a);show28(a);hud42()')
 edit('if(h===p&&audio)strikeSound(h.id,kill,audio.currentTime)','if(h===p&&audio){strikeSound(h.id,kill,audio.currentTime);if(kill)finish29(m.g)}')
 edit('pops.push({hero:h.id,x,y,angle:m.angle','pops.push({rank:m.g||0,hero:h.id,x,y,angle:m.angle')
 edit('if(q<1&&(o.show||o.kill||pops.length<12))hit11(o,q)',`if(q<1&&(o.show||o.kill||pops.length<12)){
 hit11(o,q)
 if(q<.63&&!teams[0].mark33&&(!teams[0].clock||o.rank)&&pops.length<16){
 c.save();c.translate(x,y-5);c.rotate(o.angle+.47)
 c.globalAlpha*=1-q/.63
 const w=(o.kill?19:11)+o.rank*3
 stroke(-w,0,w,0,rankInk[o.rank],5);stroke(-w,0,w,0,'#fffcec',2)
 twinkle(0,0,w*.64,'#fff7bc');c.restore()
 }
 }`)
 return s
}
