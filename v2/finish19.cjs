// Client-only choreography. No timer, hitbox, or damage changes.
function choreography19(){
// travel, lift, forward lean (radians), time of strongest impulse
const motion19=[
[14,5,.19,.22],[16,7,.16,.18],[21,3,.13,.16],[-6,3,-.12,.15],[-4,1,-.08,.12],[-8,6,-.13,.19],
[4,10,.08,.27],[2,8,.06,.29],[5,5,.14,.17],[10,2,.18,.27],[2,7,.06,.32],[20,4,.14,.2],
[18,6,.2,.14],[12,9,.24,.29],[9,4,.11,.13],[6,4,.15,.24],[3,8,.09,.26],[15,5,.13,.2],
[14,8,.23,.26],[13,7,.19,.23],[10,12,.25,.33],[2,6,.11,.24],[4,9,.08,.27],[1,11,.05,.3],
[-7,2,-.14,.11],[6,6,.16,.23],[-5,2,-.09,.14],[17,3,.18,.13],[5,8,.1,.22],[15,5,.22,.24],
[3,7,.07,.26],[16,6,.21,.2],[5,9,.09,.3],[7,4,.13,.18],[3,3,-.09,.16],[8,7,.2,.24]]
function pose19(id,u,prep){
 const [step,height,lean,at]=motion19[id]
 const q=cap(u/at,0,1),v=cap((u-at)/(1-at),0,1)
 const snap=q*(2-q),settle=(1-v)**2*(1-1.4*v)
 const drive=snap*settle,wind=prep?prep*prep:(1-q)**2
 const heavy=[9,13,18,19,20,29].includes(id)
 const jump=heavy?Math.sin(Math.PI*q)*(1-prep):Math.sin(Math.PI*Math.pow(u,.72))
 const follow=([1,12,27,31].includes(id)?Math.sin(Math.PI*cap((u-.32)*3,0,1))*.55:0)
 return {reach:step*(drive+follow)-wind*(heavy?7:4),lift:height*jump-2*wind,
  tilt:lean*(drive+follow*.6)-wind*(heavy?.21:.09),land:prep?0:v,heavy}
}
function floor19(h,b,x,y,dir){
 if(b.land<=0||b.land>=.78||teams[0].mark33||h!==p&&teams[0].m.length>=100)return
 const u=b.land/.78,q=1-(1-u)**2
 c.save();c.translate(x,y+21);c.rotate(dir);c.globalAlpha*=(1-u)*(h===p?.82:.5)
 if(b.heavy){
  c.save();c.scale(1,.44);arc(9+q*33,-1.7,1.7,'#fff4ba',2.5*(1-u)+.4);c.restore()
 }
 const n=b.heavy?6:3
 for(let i=0;i<n;i++){
  const sign=i%2?1:-1,side=sign*(3+i*2),xx=(b.heavy?1:-1)*q*(9+i*4)
  dot(xx,side*q-7*Math.sin(u*Math.PI),(.9+i%3)*(.6+q),i%2?'#ffeab3':'#fffadf')
 }
 c.restore()
}
// A luminous wedge narrows along the curved path of the blade.
function slash19(r,start,sweep,col,w){
 c.beginPath()
 for(let i=0;i<=15;i++){const a=start+sweep*i/15;c.lineTo(r*Math.cos(a),r*Math.sin(a))}
 for(let i=15;i>=0;i--){const a=start+sweep*i/15,R=r-w*Math.sin(Math.PI*i/15);c.lineTo(R*Math.cos(a),R*Math.sin(a))}
 c.closePath();c.fillStyle=col;c.fill()
}
function signature19(id,k,u,col){
 const job=Math.floor(id/3),ultimate=k===3
 if(u>.85)return
 const q=1-(1-u)**3,v=u/.85,r=(ultimate?84:49)*(.34+.66*q)
 const phase=id%3*.9+u*2.4,fade=Math.sin(Math.PI*Math.sqrt(v))
 c.save();c.globalAlpha*=fade
 if(job===0||job===4||job===6||job===9){
  const count=ultimate?3:id%3===1?2:1
  for(let i=0;i<count;i++){
   c.save();c.rotate(i*TAU/count+phase+k*1.4);c.scale(1,job===4?.55:.78)
   slash19(r,-2.2,2.5,col+'cc',ultimate?12:6)
   slash19(r-1,-2,2.3,'#ffffdf',3)
   twinkle(r,0,5,'#fff9c1');c.restore()
  }
 }else if(job===1||job===8){
  for(let i=-1;i<=1;i++){
   const a=phase+i*2.094
   arc(r,a,a+1.1,col,2);arc(r-4,a,a+.32,'#fffbd3',1.4)
   const x=Math.cos(a),y=Math.sin(a);stroke(x*(r-6),y*(r-6),x*(r+5),y*(r+5),'#fffde7',2)
  }
 }else{
  c.scale(1,.53)
  const n=ultimate?8:5
  for(let i=0;i<n;i++){
   const a=TAU*i/n-phase*.42,X=r*Math.cos(a),Y=r*Math.sin(a)
   const b=a+TAU/n
   stroke(X,Y,r*Math.cos(b),r*Math.sin(b),col+'b0',1.8)
   c.save();c.translate(X,Y);c.rotate(a);c.fillStyle=col;c.beginPath()
   c.moveTo(-6,0);c.lineTo(0,-4);c.lineTo(8,0);c.lineTo(0,4);c.closePath();c.fill()
   dot(0,0,2,'#ffffee');c.restore()
  }
 }
 c.restore()
}
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const src=choreography19.toString()
 edit('function beat12(h){',src.slice(src.indexOf('{')+1,-1)+'\nfunction beat12(h){')
 edit('const lunge=attack?b12.reach:0,lift=attack?b12.lift:0','const pose=attack?pose19(h.id,s,b12.prep):null,lunge=pose?.reach||0,lift=pose?.lift||0')
 edit('const lean=attack?-.11*b12.wind*dx:', 'const lean=attack?pose.tilt*dx:')
 edit('shade(x+4+lunge*dx*.62','if(pose)floor19(h,pose,x+lunge*dx,y+lunge*dy,dir)\n shade(x+4+lunge*dx*.62')
 edit("if(!f.mine)c.globalAlpha*=.69",`const danger=teams[0].mark33||teams[0].clock!=null
 if(!f.mine)c.globalAlpha*=danger?.27:teams[0].m.length>=120?.4:.66
 if(danger&&f.mine)c.globalAlpha*=.78
 if(f.mine&&!danger&&(ult||teams[0].m.length<120))signature19(id,k,u,col)`)
 edit('const head=L*Math.min(1,.67+u*3.1),tail=Math.max(0,head-Math.min(L,58))',`const head=L*Math.min(1,.26+u*2.6),tail=Math.max(0,head-Math.min(L,58))
  if(h===p&&!teams[0].mark33){
   const n=id===5?3:1
   for(let j=0;j<n;j++){
    const off=j===0?0:j===1?-7:7
    stroke(tail,off,head,off,col+'45',j?3:10)
    twinkle(head,off,j?3:6,white11)
   }
  }`)
 return s
}
