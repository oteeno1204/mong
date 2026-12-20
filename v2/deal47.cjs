function intro31(){
 buttons=[]
 const n=Math.ceil(ready31),age=cap(3-ready31,0,3)
 if(n!==lastBeat31){lastBeat31=n;beep(n===1?760:490)}
 const round=live?period:rounds.length+1
 const ease=u=>1-(1-cap(u,0,1))**3
 const spread=ease(age/.39),opened=age>=.52
 const gold='#ffdf91',paper='#fff9de'
 const allies=teams[0].h.filter(h=>h!==p)
 c.save()
 box(0,0,1200,660,'#071b32d9',0)
 const light=c.createRadialGradient(600,290,20,600,290,555)
 light.addColorStop(0,'#258e8f95');light.addColorStop(1,'#18475900')
 box(0,0,1200,660,light,0)
 for(const d of [-1,1]){
  stroke(600+d*172,51,600+d*357,51,'#eed59b87',2)
  twinkle(600+d*172,51,8,gold)
 }
 label(round+'라운드    '+score[0]+'  :  '+score[1]+'    2승 선취',600,51,24,paper)
 c.save();c.translate(1098,86)
 dot(0,0,48,'#102637');arc(42,0,TAU,'#365361',5)
 arc(42,-Math.PI/2,-Math.PI/2+TAU*ready31/3,gold,5)
 label(n,0,0,44,paper);c.restore()
 function card(h,side){
  if(!h)return
  const mine=!side,id=h.id,col=art11[id].color
  const reveal=mine?.52:side<0?.71:.83
  const flip=cap((age-reveal+.17)/.34,0,1)
  const face=flip>=.5,burst=cap((age-reveal)/.62,0,1)
  const pulse=Math.sin(Math.PI*burst)
  c.save()
  c.translate(600+side*301*spread,282+Math.abs(side)*29+92*(1-spread)-7*pulse)
  c.rotate(side*spread*.095)
  const size=(mine?1:.8)*(.74+.26*spread)*(1+.048*pulse)
  c.scale(size,size)
  if(face&&burst<1){
   c.save();c.globalAlpha*=1-burst
   for(let i=0;i<16;i++){
    const a=i*TAU/16,r=1+ease(burst)*.39
    twinkle(Math.cos(a)*147*r,Math.sin(a)*180*r,5+4*(i%2),i%2?gold:paper)
   }
   c.restore()
  }
  c.scale(Math.max(.008,Math.abs(Math.cos(flip*Math.PI))),1)
  box(-143,-175,286,366,'#02142670',30)
  box(-144,-183,288,365,'#101e38',26)
  box(-141,-181,282,358,glaze42(-181,358,mine?'#fff8bd':'#cef7ea',mine?'#ffce64':'#77cbb9',mine?'#bc7431':'#41898a'),24)
  box(-135,-175,270,346,'#172e43',19)
  c.save();c.beginPath();c.roundRect(-131,-171,262,338,16);c.clip()
  box(-132,-172,264,340,glaze42(-172,340,'#16334b',mine?'#20645e':'#21445e','#0a2039'),0)
  if(!face){
   for(let i=-6;i<=6;i++){
    stroke(i*60-171,-171,i*60+171,171,'#e5fff411',2)
    stroke(i*60+171,-171,i*60-171,171,'#e5fff411',2)
   }
   c.save();c.rotate(Math.PI/4)
   for(const [r,tint] of [[80,gold],[76,'#0e3349'],[68,'#c49d60'],[66,'#195761']])box(-r,-r,2*r,2*r,tint,17)
   c.restore()
   label('?',0,-4,102,paper);sprig50(0,126,1.45)
  }else{
   const glow=c.createRadialGradient(0,-9,0,0,-9,156)
   glow.addColorStop(0,col);glow.addColorStop(1,col+'00')
   dot(0,-9,156,glow)
   c.save();c.rotate(age*.13)
   for(let i=0;i<14;i++){
    c.rotate(TAU/14);c.beginPath();c.moveTo(0,0);c.lineTo(211,-16);c.lineTo(211,16);c.fillStyle='#fff9d91d';c.fill()
   }
   c.restore()
   box(-132,98,264,74,'#091f34dd',0)
   shade(0,83,61)
   actor(id,0,-7+2*Math.sin(age*4+side),204,side>0,0,-1,mine)
   for(let i=0;i<6;i++){
    const a=i*TAU/6+age*.32
    twinkle(111*Math.cos(a),104*Math.sin(a),4+2*Math.sin(age*6+i),paper)
   }
   const sweep=-230+460*cap((age-reveal-.14)/.38,0,1)
   if(Math.abs(sweep)<220){
    c.save();c.transform(1,0,-.31,1,sweep,0)
    box(-13,-190,26,380,'#fffde838',0);box(20,-190,6,380,'#ffffee30',0);c.restore()
   }
   label(heroes[id],0,133,38,paper)
  }
  c.restore()
  for(let d of [-1,1])twinkle(111*d,-149,8,mine?gold:'#9aedd6')
  box(-91,-165,182,39,mine?gold:'#a3ebde',18)
  label(mine?'내 영웅':live?h.name.slice(0,8):'우리 팀',0,-145,21,'#133441')
  if(face){
   box(-71,79,142,33,'#0e293c',16)
   label(jobs[Math.floor(id/3)],0,95,21,mine?gold:'#c0fff2')
  }
  c.restore()
 }
 card(allies[0],-1);card(allies[1],1);card(p,0)
 plate42(161,488,878,81)
 if(opened){
  const [name,,tip]=kitsV2[p.id]
  label(name,300,527,Math.min(29,217/name.length),gold)
  stroke(432,505,432,550,'#f8d89994',2)
  label(tip,729,528,Math.min(25,550/tip.length),paper)
 }else label('이번 라운드의 영웅은?',600,528,27,gold)
 label('200마리를 넘으면 10초 안에 199마리 이하로 줄이세요',600,612,22,paper)
 c.restore()
}
module.exports=s=>{
 const i=s.indexOf('function intro31(){'),j=s.indexOf('function decide(h,a,m,dist,R,level)',i)
 if(i<0||j<i)throw Error('round intro')
 return s.slice(0,i)+intro31.toString()+'\n'+s.slice(j)
}
