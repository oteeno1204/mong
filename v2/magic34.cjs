function magic34(){
function quiet34(){
 const a=teams[0]
 return !!(a.clock||a.mark33||a.warn43||a.m.length>=130)
}
function light34(x,y,r,col){
 if(r<1)return
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col+'ae');g.addColorStop(.38,col+'58');g.addColorStop(1,col+'00')
 dot(x,y,r,g)
}
function shard34(x,y,h,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(h/20,h/20)
 c.beginPath();c.moveTo(-6,0);c.lineTo(-4,-13);c.lineTo(1,-21);c.lineTo(6,-10);c.lineTo(5,1);c.closePath()
 c.lineWidth=2;c.strokeStyle='#2256ba';c.stroke();c.fillStyle='#37caff';c.fill()
 c.beginPath();c.moveTo(-5,-1);c.lineTo(1,-21);c.lineTo(2,-6);c.closePath();c.fillStyle='#c1feff';c.fill()
 stroke(-3,-12,1,-20,'#ffffff',1.8);c.restore()
}
function arcBolt34(o){
 const x=o.X-o.x,y=o.Y-o.y,L=Math.hypot(x,y)
 if(L<2)return
 c.save();c.translate(o.x,o.y-5);c.rotate(Math.atan2(y,x))
 const n=Math.max(3,Math.min(14,Math.ceil(L/12))),z=Math.floor(t*24)+o.x*.3
 c.beginPath();c.moveTo(0,0)
 for(let i=1;i<n;i++)c.lineTo(L*i/n,Math.sin(z+i*14.8)*(i%2?10:6))
 c.lineTo(L,0);c.lineJoin='round'
 for(const [w,col] of [[10,'#6739f36a'],[5,'#8552fc'],[3,'#ffdf21'],[1.6,'#fffde3']]){
 c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 twinkle(L,0,8,'#ffffc8');c.restore()
}
function falling34(o,f){
 const big=o.r>100,R=big?23:13
 c.save();c.translate(f*55,-f*(big?159:81));c.rotate(.34)
 light34(0,0,R*2.4,'#ff9220')
 for(let i=-2;i<=2;i++){
 const x=i*R*.33,H=R*(2.5+Math.cos(t*20+i)*.5-.25*Math.abs(i))
 c.beginPath();c.moveTo(x-R*.42,0);c.quadraticCurveTo(x-R*.7,-H*.54,x+5,-H);c.quadraticCurveTo(x+1,-H*.4,x+R*.43,0)
 c.fillStyle=i%2?'#ff6228':'#ffb217';c.fill()
 }
 jewel(0,0,R,'#fff574','#ef3010');dot(-R*.22,-R*.16,R*.6,'#fff5b0')
 for(let i=0;i<3;i++)slash19(R*.88,i*TAU/3+t*6,1.5,'#ff8422',4)
 c.restore()
}
function fireImpact34(o){
 const u=cap(1-(o.end-t)/.24,0,1),r=(o.radius34||80)*(1-(1-u)**3)
 c.save();c.translate(o.x,o.y);light34(0,0,r,'#ff941b')
 arc(r,0,TAU,'#ff6519',6);arc(r*.98,0,TAU,'#fff287',2)
 for(let i=0;i<12;i++){
 const a=i*TAU/12,x=Math.cos(a)*r*.86,y=Math.sin(a)*r*.86
 c.save();c.translate(x,y);c.rotate(a+1.57)
 const h=(1-u)*(i%2?23:35)
 c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-12,-h*.6,2,-h);c.quadraticCurveTo(3,-h*.42,8,0);c.fillStyle='#ff6920';c.fill()
 twinkle(0,-h*.32,8,'#fff19c');c.restore()
 }
 c.restore()
}
function frost34(h,j){
 c.save();c.translate(h.x,h.y-6);c.rotate(Math.atan2(j.dy,j.dx))
 const age=2+t-j.end
 for(let i=0;i<13;i++){
 const u=(age*2.7+i*.381)%1,r=22+187*u,a=Math.sin(i*13.7)*.72
 c.save();c.rotate(a);c.globalAlpha*=Math.sin(Math.PI*u)*.91
 stroke(r-20,0,r,0,'#89fcffad',4);shard34(r,0,9+i%4*2,Math.PI/2)
 c.restore()
 }
 c.restore()
}
function aura34(id,k,u,col,angle){
 const job=Math.floor(id/3),ult=k===3,v=cap(u/.9,0,1),q=1-(1-v)**3
 if(v>=1)return
 c.save();c.globalAlpha*=Math.min(v*10,1,(1-v)*3)
 if(job===0||job===4||job===6){
 c.rotate(angle);c.scale(1,id===0&&k===0?.84:.7)
 const n=id===0&&k===0?2:1
 for(let i=0;i<n;i++){
 const a=-3.1+q*3.9+i*Math.PI,r=(ult?88:61)*(.7+.3*q)
 slash19(r+5,a-2.6,2.72,col+'66',24)
 slash19(r,a-2.4,2.55,col,15)
 slash19(r-1,a-2.14,2.24,'#ffffeb',6)
 for(let m=0;m<5;m++){
 const b=a-m*.32,d=r+4+Math.sin(m*7)*9
 twinkle(d*Math.cos(b),d*Math.sin(b),5-m*.6,'#fffdd8')
 }
 }
 }else if(job===5||job===7){
 const r=(ult?67:46)*(.6+.4*q)
 c.translate(0,15);c.scale(1,.49)
 light34(0,0,r*1.4,col)
 arc(r,0,TAU,col,5);arc(r-3,0,TAU,'#fff7d1',1.6)
 for(let i=0;i<6;i++){
 const a=i*TAU/6+v*1.8,b=a+2*TAU/6
 stroke(r*Math.cos(a),r*Math.sin(a),r*Math.cos(b),r*Math.sin(b),'#fffde5c0',1.4)
 arc(r+6,a,a+.62,col,3);gem26(r*Math.cos(a),r*Math.sin(a),4,'#fff6b7')
 }
 c.scale(1,1/.49)
 for(let i=0;i<6;i++){
 const a=i*TAU/6+v*1.8,x=r*Math.cos(a),y=r*.49*Math.sin(a)
 stroke(x,y,x,y-35*v,col+'99',3);twinkle(x,y-35*v,5,'#fffbd1')
 }
 }else if(job===2){
 const n=ult?10:6
 for(let i=0;i<n;i++){
 const a=TAU*i/n+q*1.4,r=(ult?64:42)*(.5+.5*q),x=r*Math.cos(a),y=r*Math.sin(a)*.72
 if(id===7)shard34(x,y,15+5*Math.sin(a),a+1.57)
 else if(id===8)arcBolt34({x:x*.6,y:y*.6,X:x,Y:y})
 else{light34(x,y,17,col);flame(x,y,7*(1-v)+3)}
 }
 }else{
 seal23(id,k,u,col,angle)
 if(ult)for(let i=0;i<5;i++){
 const a=i*TAU/5+q,r=40+44*q
 light34(r*Math.cos(a),r*Math.sin(a)*.65,17,col)
 }
 }
 c.restore()
}
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const code=magic34.toString()
 edit('function cast11(f,u,q,L){',code.slice(code.indexOf('{')+1,-1)+'\nfunction cast11(f,u,q,L){')
 edit('if(f.mine&&!danger&&(ult||teams[0].m.length<120))seal23(id,k,u,col,angle)',`if(f.mine&&!danger&&!quiet34()&&!(id===6&&(k===0||k===3)))aura34(id,k,u,col,angle)
 if(id===6&&(k===0||k===3)){c.restore();return}`)
 edit("trace53(h,o,o,'pop');s.spell=null","trace53(h,o,o,'pop');h.lines53[h.lines53.length-1].radius34=o.r;s.spell=null")
 edit('    trail11(h,o)',`    if(h.id===6&&o.kind==='pop'&&!quiet34())fireImpact34(o)
    else if(h.id===8&&o.kind==='snow'&&!quiet34())arcBolt34(o)
    else trail11(h,o)`)
 edit("stroke(24*f,-200*f,0,-115*f,'#ffbc61',12);jewel(0,-115*f,18,'#fff494','#df4020');c.restore()",`if(!quiet34())falling34(o,f)
  else jewel(0,-80*f,12,'#fff494','#df4020')
  c.restore()`)
 edit("if(s.wall?.end>t){\n  const o=s.wall;c.save();",`if(s.jet?.end>t&&!quiet34())frost34(h,s.jet)
 if(s.wall?.end>t){
  const o=s.wall;c.save();`)
 edit("for(let i=-4;i<=4;i++){box(i*19-10,-11,20,22,'#a6f4ff',5);stroke(i*19-7,6,i*19+6,-6,'#5298d6',3)}",`stroke(-85,5,85,5,'#2462acaa',12)
  for(let i=-4;i<=4;i++){shard34(i*19,8,30+(i%2?6:0),i*.055);if(!quiet34())twinkle(i*19,-16,3+2*Math.sin(i+t*6),'#ffffff')}`)
 return s
}
