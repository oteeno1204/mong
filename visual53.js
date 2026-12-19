const hues53={star:'#ffcc44',snow:'#51d9ff',wolf:'#ff6631',ghost:'#ad89f7',heal:'#5effab'}
function familiar53(o){
 const tint=hues53[o.type],wolf=o.type==='wolf',u=cap((t-(o.bite??-5))/.27,0,1)
 c.save();c.translate(o.x,o.y);c.globalAlpha*=cap((o.end-t)*3,0,1)
 c.save();c.scale(1,.35);dot(0,9,14,'#18353973');c.restore()
 c.scale(o.flip?-1:1,1);c.translate(5*Math.sin(Math.PI*u),-11+(wolf?2:4)*Math.sin(t*(wolf?12:5)+o.ang))
 c.lineWidth=1.8;c.strokeStyle='#452b47';c.lineJoin='round'
 function poly(coords,fill){
  c.beginPath();for(let [x,y] of coords)c.lineTo(x,y);c.closePath();c.fillStyle=fill;c.fill();c.stroke()
 }
 if(wolf){
  c.save();c.rotate(.18*Math.sin(t*9))
  poly([[-5,0],[-14,-2],[-22,-14],[-24,-4],[-18,5],[-5,8]],'#ff9536')
  c.restore()
  for(let x of [-8,6])dot(x,9,3.7,'#6a3b38')
  poly([[-12,2],[-10,-8],[-11,-17],[-2,-11],[6,-10],[12,-17],[13,-4],[16,2],[11,8],[0,10],[-10,7]],tint)
  poly([[-6,3],[1,1],[6,4],[13,0],[16,3],[11,8],[0,9]],'#fff6c7')
  dot(8,3,2,'#543438')
 }else{
  if(o.type==='ghost')poly([[-12,2],[-14,14],[-5,10],[0,15],[6,10],[13,14],[11,0]],tint)
  else for(const sign of [-1,1]){
   c.save();c.scale(sign,1);c.rotate(Math.sin(t*12)*.2)
   poly([[6,1],[20,-9],[18,0],[12,5],[8,6]],'#fffbdf');c.restore()
  }
  jewel(0,0,12,'#fffde3',tint);arc(12,0,TAU,'#493354',1.5)
  if(o.type==='star')twinkle(0,-12,8,'#fff890')
  if(o.type==='snow')for(let i=0;i<3;i++){const a=i*TAU/6;stroke(-6*Math.cos(a),-12-6*Math.sin(a),6*Math.cos(a),-12+6*Math.sin(a),'#efffff',2)}
  if(o.type==='ghost')twinkle(0,-10,5,'#ab51df')
 }
 for(const x of [0,9]){dot(x,-2,2.1,'#392637');dot(x+.5,-2.7,.67,'white')}
 if(!wolf){dot(-4,2,1.8,'#fc928b');arc(3,.4,1.6,'#442339',1.2)}
 c.restore()
}
function effects53(a,front){
 for(const h of a.h){
  if(h.dead)continue
  c.save();c.globalAlpha*=a.mark33?.42:h===p?.96:.68
  const color=jobColors[Math.floor(h.id/3)]
  if(!front){
   for(const o of h.zones53||[]){
    if(t>=o.end||o.type==='rush'||o.type==='volley')continue
    const tint=o.type==='spring'?'#3eafff':['grove','tree'].includes(o.type)?'#40cc82':color
    c.save();c.translate(o.x,o.y)
    const r=o.type==='wave'?o.r*Math.min(1,(o.n+(t-o.next+o.step)/o.step)/3):o.r
    dot(0,0,r,tint+'2d');arc(r,0,TAU,tint,2)
    if(o.type==='trap'){arc(44,0,TAU,'#fff0ae',2);twinkle(0,0,13,tint)}
    if(o.type==='meteor'){dot(0,-Math.max(0,o.next-t)*185,16,'#ffac48');arc(r*cap((o.next-t)/.65,0,1),0,TAU,'#fff6b2',3)}
    if(o.type==='tree'){stroke(0,0,0,-28,'#985421',10);for(let x of [-14,14,0])jewel(x,x?-26:-42,17,'#cff077','#328751')}
    for(let i=0;i<7;i++){
     const ang=i*TAU/7+t*(o.type==='whirl'?6:1),R=r*(o.type==='vortex'?1-((t+i*.14)%1):.81)
     const x=R*Math.cos(ang),y=R*Math.sin(ang)
     if(o.type==='whirl'||o.type==='vortex')arc(R,ang,ang+.6,'#fff5d7',3)
     else twinkle(x,y,4,'#fffadc')
    }
    c.restore()
   }
  }else{
   for(const o of h.lines53||[]){
    if(t>=o.end)continue
    c.save();c.globalAlpha*=cap((o.end-t)/.24,0,1)
    const hue=hues53[o.kind]||color
    if(o.kind==='pop'){c.translate(o.x,o.y);arc(12+(.24-o.end+t)*205,0,TAU,hue,6)}
    else{stroke(o.x,o.y-8,o.X,o.Y-5,hue,4);stroke(o.x,o.y-8,o.X,o.Y-5,'#fff9d2',1.4);twinkle(o.X,o.Y-5,8,hue)}
    c.restore()
   }
   for(const o of h.pets53||[])familiar53(o)
   if(h.counter53>t){c.save();c.translate(h.x,h.y-7);arc(34,0,TAU,'#ffe49a',3);c.restore()}
  }
  c.restore()
 }
}
function preview(){
 const q=aim,k=q.k,ability=book53[p.id][k],type=ability.type,scope=scope53(type),bad=cancelled(q)
 const m=pick53(p,teams[0],k,target(q)),o=m||p,r=range53(p,k)
 const color=bad||!m?'#da3446':'#126457'
 c.save();world();c.translate(p.x,p.y);c.rotate(Math.atan2(o.y-p.y,o.x-p.x));c.beginPath()
 if(scope==='방향'){
  if(type==='line'||type==='dash'){const w=type==='dash'?36:25;c.rect(0,-w,r,w*2)}
  else{const a=Math.atan((type==='fan'?.84:.57)+16/r);c.moveTo(0,0);c.arc(0,0,r,-a,a);c.closePath()}
 }else if(scope==='표적'&&m)c.arc(d(p,o),0,24,0,TAU)
 else c.arc(scope==='지점'?d(p,o):0,0,!m?r:type==='harvest'?275:area53[type]||42,0,TAU)
 c.fillStyle=color+'35';c.fill();c.strokeStyle=color;c.lineWidth=3;c.setLineDash([9,4]);c.stroke();c.restore()
 dot(1143,341,51,bad?'#ab2332':'#a63446cf');label('취소',1143,341,22,'white')
 box(305,135,590,42,color);label(bad?'손을 떼면 취소':!m?'사거리 안에 대상이 없어요':ability.name+'  ·  '+ability.desc,600,156,19,'white')
}
