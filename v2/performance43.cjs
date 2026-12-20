function helpers43(){
 // Limit resolution changes to sustained frame pressure. Logical coordinates stay 1200x660.
 let scale43=1.5,slow43=0,fast43=0,stamp43=0
 function adapt43(now){
  const ms=now-stamp43;stamp43=now
  let target=scale43
  if(mode!=="play"){slow43=fast43=0;target=1.5}
  else if(ms>0&&ms<180){
   slow43=ms>24?slow43+ms:Math.max(0,slow43-ms*2)
   fast43=teams[0]?.m.length>=110?0:ms<19?fast43+ms:Math.max(0,fast43-ms*5)
   if(slow43>780)target=Math.max(1,scale43-.25)
   if(fast43>5500&&teams[0]?.m.length<110)target=Math.min(1.5,scale43+.25)
  }
  if(target===scale43)return
  slow43=fast43=0;scale43=target
  cvs.width=1200*target;cvs.height=660*target
  c.setTransform(target,0,0,target,0,0)
 }
 // Bake each common walk frame with its footprint, once per facing.
 const frames43=[]
 function walker43(m,x,y){
  const run=m.run>t&&!(m.lock>t),rabbit=m.side===1
  const w=(m.gait||0)*(rabbit?1.16:1.35)+(m.r||0)
  const pose=stride21(rabbit,w,run,false,1)
  const key=(m.side*3+pose)*2+(m.left?1:0)
  let v=frames43[key]
  if(!v){
   v=document.createElement('canvas');v.width=104;v.height=120
   const g=v.getContext('2d')
   g.scale(104/34,104/34)
   const i=m.side*4+8*pose
   if(!skins[i]){
    const src=document.createElement('canvas');src.width=src.height=192
    src.getContext('2d').drawImage(figures[m.side*4],pose*192,0,192,192,0,0,192,192)
    skins[i]=cel30('pet'+i,src,0,0,192,192)
   }
   const jump=run&&rabbit&&pose===2?5:0
   g.fillStyle='#00284ba1';g.beginPath();g.ellipse(18,30+jump,14,4,0,0,TAU);g.fill()
   if(m.left){g.translate(34,0);g.scale(-1,1)}
   g.drawImage(skins[i],.575,.575,32.85,32.85)
   frames43[key]=v
  }
  const lift=run?(rabbit?Math.max(0,Math.sin(w))*9:Math.abs(Math.sin(w))*2.3):0
  const s=1+cap((y+12-cy)/220,-1,1)*.105
  c.drawImage(v,x-17*s,y+12-(29+lift)*s*1.15,34*s,34*120/104*s*1.15)
 }
 function target43(m,heroes){
  let best,min=Infinity
  for(const h of heroes){
   if(h.dead||!(h.hp>0)||h.v2?.hidden>t)continue
   const dist=d(m,h)
   if(dist<min){best=h;min=dist}
  }
  return best
 }
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const code=helpers43.toString()
 edit('function frame(now){pump();', 'function frame(now){adapt43(now);pump();')
 edit('function battlefield(a){',code.slice(code.indexOf('{')+1,-1)+'\nfunction battlefield(a){')
 s=s.replaceAll('c.setTransform(1.5,0,0,1.5,0,0)','c.setTransform(scale43,0,0,scale43,0,0)')
 edit('nearest(m,a.h.filter(z=>!(z.v2?.hidden>t)))','target43(m,a.h)')
 edit('c.save();stand(x,y+12)\n if(!p.dead',`const simple43=a.m.length>=125&&!m.g&&!m.mini10&&t-m.born>.35&&!(m.bump>t-.07)&&!(m.ram>t-.35)&&!(m.lock>t)&&Math.abs(x-p.x)+Math.abs(y-p.y)>76
 if(simple43)walker43(m,x,y)
 else{
 c.save();stand(x,y+12)
 if(!p.dead`)
 edit('s);c.restore();badge10(m,x,y);','s);c.restore()}badge10(m,x,y);')
 edit('layers.push([y+22,()=>{stall(j,x,y)}]);tags.push(()=>shopLabel48(j,x,y,close))','if(sx(x)>-120&&sx(x)<1320&&sy(y)>-90&&sy(y)<800){layers.push([y+22,()=>{stall(j,x,y)}]);tags.push(()=>shopLabel48(j,x,y,close))}')
 edit('field45(a);sanctuary();effects53(a,false);pulse33(a,false)\n let layers=[[340,healer]]','const spring43=Math.abs(sx(600)-600)<810&&Math.abs(sy(325)-330)<505\n field45(a);if(spring43)sanctuary();effects53(a,false);pulse33(a,false)\n let layers=spring43?[[340,healer]]:[]')
 return s
}
