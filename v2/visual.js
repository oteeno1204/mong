function paintV(h,a){
 const s=h.v2
 if(!s||h.dead)return
 c.save()
 if(s.towers)for(const o of s.towers){
  c.save();c.translate(o.x,o.y)
  dot(0,5,17,'#21344083');box(-16,-9,32,17,'#37384d',5)
  box(-13,-12,26,14,o.kind?'#e96641':'#408cb0',4)
  c.save();c.translate(0,-10);c.rotate(o.angle||0)
  stroke(0,0,20,0,'#29334b',10);stroke(0,-1,19,-1,'#c4d8ea',5)
  if(o.kind)dot(18,0,5,'#ff8c3e')
  c.restore();jewel(0,-10,10,'#fff5aa',o.kind?'#c24d1e':'#22668c')
  for(let i=0;i<o.level;i++)twinkle((i-(o.level-1)/2)*9,7,4,'#fff197')
  if(s.boostTower>t)arc(22,t*5,t*5+5,'#ffe569',3)
  c.restore()
 }
 if(s.mount>t){stroke(h.x-24,h.y+15,h.x+24,h.y+15,'#493323',7);dot(h.x-23,h.y+12,6,'#e4ba56');dot(h.x+23,h.y+12,6,'#e4ba56')}
 if(s.orb){const o=s.orb;dot(o.x,o.y,o.r*.41,'#1ddaff74');jewel(o.x,o.y,o.r*.3,'#fefffa','#398fe9')}
 if(chargingV(h)){
  const q=chargeV(h)
  jewel(h.x+20,h.y-16,7+q*18,'#fffbd4','#16bfea')
  c.save();c.translate(h.x,h.y);arc(37,-Math.PI/2,-Math.PI/2+TAU*q,'#ffe971',4);c.restore()
 }
 if(s.hold>t){
  const b=a.m.find(b=>b.heldV)
  if(b)stroke(h.x,h.y-20,b.x,b.y,'#ffe477',4)
 }
 if(s.immortal>t||s.survive>t||s.barrier>0||s.queen>t){
  c.save();c.translate(h.x,h.y-6)
  arc(36,0,TAU,s.immortal>t?'#ffcf42':s.barrier>0?'#84ecff':'#ff7396',3)
  for(let j=0;j<4;j++)twinkle(36*Math.cos(t*2+j*TAU/4),36*Math.sin(t*2+j*TAU/4),4,'#fff2c6')
  c.restore()
 }
 for(const o of s.corpses||[]){
  c.save();c.globalAlpha*=cap(o.end-t,0,1)
  dot(o.x,o.y,11,'#472458a8');stroke(o.x-5,o.y-4,o.x+5,o.y+4,'#fff0ce',3)
  stroke(o.x+5,o.y-4,o.x-5,o.y+4,'#fff0ce',3);c.restore()
 }
 for(const o of s.bones||[]){
  c.save();c.translate(o.x,o.y+Math.sin(t*6+o.x)*2)
  dot(0,5,10,'#512674');stroke(-5,1,5,1,'#fff0cf',2);stroke(-4,5,4,5,'#fff0cf',2)
  stroke(9,5,14,-8,'#ceeaff',3);stroke(7,1,13,3,'#ffa53a',3)
  dot(0,-8,10,'#482d5a');dot(0,-8,8.5,'#fff1d0')
  for(const i of [-3,3])dot(i,-8,2.4,'#361f54')
  c.restore()
 }
 if(h.id===22){
  let last
  for(const b of a.m)if(b.hp>0&&b.linkV>t){
   if(last)stroke(last.x,last.y-8,b.x,b.y-8,s.amp>t?'#ff4dc7':'#6434c3',2.5)
   dot(b.x,b.y-8,4,'#f9b3ff');last=b
  }
 }
 if(h.id===23&&s.souls)for(let i=0;i<Math.ceil(s.souls/10);i++){
  const u=t*1.65+i*TAU/Math.ceil(s.souls/10)
  jewel(h.x+35*Math.cos(u),h.y-6+20*Math.sin(u),5,'#ddffff','#5930aa')
 }
 if(s.army)for(const o of s.army){
  c.save();c.globalAlpha*=o.end?.56:1
  dot(o.x,o.y+5,10,'#17375777')
  actor(o.bow?3:0,o.x,o.y-5,30,o.flip,1,t)
  dot(o.x,o.y+7,3,o.bow?'#ffce60':'#64e8fa');c.restore()
 }
 if(s.wolf){
  if(s.fused>t){
   c.save();c.translate(h.x,h.y-24)
   for(const sign of [-1,1]){
    c.save();c.scale(sign,1);c.fillStyle='#ff712b';c.strokeStyle='#723017';c.lineWidth=2
    c.beginPath();c.moveTo(7,-3);c.lineTo(22,-20);c.lineTo(19,1);c.closePath();c.fill();c.stroke()
    for(let i=0;i<3;i++)stroke(18+i*4,16,25+i*4,29,'#ffe676',2)
    c.restore()
   }
   c.translate(0,22);arc(31,0,TAU,'#ff813d',3);c.restore()
  }else familiar53({...s.wolf,type:'wolf',ang:0,end:t+2,rank:2})
 }
 if(h.id===11&&h.walk>t){
  c.save();c.translate(h.x,h.y);c.rotate(h.travel||0)
  for(let j=-1;j<=1;j++)stroke(-15,j*10,-32-(s.miles||0)/8,j*12,s.rush>t?'#ffde5c':'#e6fff3',3)
  c.restore()
 }
 if(s.copies)for(const o of s.copies){
  c.save();c.globalAlpha*=.63;dot(o.x,o.y+13,11,'#7372fb');actor(1,o.x,o.y-7,46,o.flip,1,t);c.restore()
 }
 if(s.spell){
  const o=s.spell,f=cap((o.at-t)/o.delay,0,1)
  c.save();c.translate(o.x,o.y);dot(0,0,o.r,'#ef582833')
  arc(o.r,0,TAU,'#ffe89d',3);arc(o.r*f,0,TAU,'#ff9745',4)
  stroke(24*f,-200*f,0,-115*f,'#ffbc61',12);jewel(0,-115*f,18,'#fff494','#df4020');c.restore()
 }
 if(s.channel>t||s.angel>t||s.free>t||s.cell>t){
  c.save();c.translate(h.x,h.y);arc(34,t*3,t*3+5.4,s.angel>t?'#fff2a1':'#69edff',4);c.restore()
 }
 if(s.wall?.end>t){
  const o=s.wall;c.save();c.translate(o.x,o.y);if(o.vertical)c.rotate(Math.PI/2)
  for(let i=-4;i<=4;i++){box(i*19-10,-11,20,22,'#a6f4ff',5);stroke(i*19-7,6,i*19+6,-6,'#5298d6',3)}
  c.restore()
 }
 if(s.rods)for(const o of s.rods)if(o.end>t){
  stroke(o.x,o.y,o.x,o.y-36,'#174891',6);jewel(o.x,o.y-37,9,'#fcffbb','#56dffa');twinkle(o.x,o.y-38,7,'white')
 }
 for(const o of s.shots||[]){stroke(o.x,o.y,o.x-o.dx*26,o.y-o.dy*26,'#cc422b',5);dot(o.x,o.y,5,'#ffed6e')}
 if(s.dragon){
  const o=s.dragon,r=rankV(h),flap=Math.sin(t*9)*5
  c.save();c.translate(o.x,o.y-22+Math.sin(t*5)*3);c.scale((o.flip?-1:1)*(.66+.18*r),.66+.18*r)
  const body=['','#71e4cc','#6bcaff','#9e97ff','#ffb454'][r],edge='#273959'
  const polygon=(fill,...pts)=>{c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=2;c.stroke()}
  polygon(body,[-8,6],[-30,1],[-23,12],[0,15])
  polygon('#a2ebff',[-2,2],[-23,-20+flap],[-25,-4+flap],[-17,-6+flap],[-11,4])
  dot(0,5,14,edge);dot(0,5,12,body);dot(2,9,6,'#fff5b7')
  polygon('#ffdf71',[0,-14],[-5,-28],[10,-17])
  dot(8,-7,15,edge);dot(8,-7,13,body);dot(14,-8,4,edge);dot(15,-10,1.5,'white')
  dot(19,-2,5,body);dot(20,-3,1.2,edge);dot(6,-2,2.5,'#ff9491');dot(15,-11,1,'white');dot(5,-15,3,'#ffffff77')
  c.restore()
 }
 if(s.absolute>t||s.iron>t){c.translate(h.x,h.y-10);arc(34,0,TAU,s.absolute>t?'#fff17a':'#93eaff',4)}
 c.restore()
}
function badgeV(h){
 const s=h.v2||{}
 switch(h.id){
 case 24:return s.over>t?'과열':s.infinite>t?'무한':'열 '+Math.round(s.heat||0)
 case 25:return '폭탄 '+teams[0].m.reduce((n,b)=>n+(b.bombV?.length||0),0)
 case 26:return '포탑 '+(s.towers?.length||0)+'/5'
 case 27:return (s.combo||0)+'타'
 case 28:return '기 '+(s.ki||0)+'/10'
 case 29:return s.hold>t?'잡기 '+Math.ceil(s.hold-t):'대기'
 case 18:return s.immortal>t?'불사':s.survive>t?'생존':'+'+Math.round(100*(1-h.hp/h.H))+'%'
 case 19:return s.barrier>0?'막 '+Math.ceil(s.barrier):'흡혈'
 case 20:return sizeV(h).toFixed(2)+'배'
 case 21:return '뼈 '+(s.bones?.length||0)+'/'+(s.corpses?.length||0)
 case 22:return '연결 '+teams[0].m.filter(b=>b.linkV>t).length
 case 23:return '영혼 '+(s.souls||0)
 case 11:return s.rush>t?'질주':Math.floor((s.miles||0)/3.2)+'%'
 case 12:return s.hidden>t?'은신':s.dance>t?'난무':'암습'
 case 13:return Math.round(thresholdV(h)*100)+'%'
 case 14:return '독 '+teams[0].m.filter(b=>b.toxV?.end>t).length
 case 15:return '병사 '+(s.army?.length||0)
 case 17:return s.fused>t?'합체 '+Math.ceil(s.fused-t):!s.wolf?'소환':d(h,s.wolf)<95?'협공':'추적'
 case 1:return '분신 '+(s.copies?.length||0)
 case 2:return s.free>t?'무한':Math.floor(s.energy||0)+'%'
 case 6:return s.instant?'즉시':s.spell?'영창':s.channel>t?'회복':'+'+Math.floor(Math.min(.9,(s.mana||0)/230)*100)+'%'
 case 7:return '빙결 '+teams[0].m.filter(b=>b.iceV>t).length
 case 8:return '전이 '+(2+Math.floor(teams[0].m.length/25))
 case 10:return s.angel>t?'강림':'빛 '+Math.round(s.light||0)
 case 0:return '검 길이 '+Math.round(reachV(h))
 case 3:return '화살 '+countV(h)+'발'
 case 4:return s.hunt>t?'연사':s.aim?'조준':'저격'
 case 5:return '도탄 '+(1+Math.floor(h.l/4))
 case 9:return '방어 '+Math.round(defV(h))
 case 16:return s.dragon?'용 '+rankV(h)+'단계':'소환'
 default:return ''
 }
}
let trialPageV=0
function needV(h){return h.id===25?'먼저 평타로 폭탄을 붙여요':h.id===26?'포탑 위치·종류·단계와 골드를 확인해요':h.id===27?'근처 적에게 콤보를 쌓아요':h.id===28?'먼저 기를 모아요':h.id===29?'잡은 적이나 근처 대상을 확인해요':h.id===18?'체력이 더 필요해요':h.id===20?'근처에 일반 몬스터가 필요해요':h.id===21?'시체 또는 해골 병사가 필요해요':h.id===22?'먼저 적을 연결해요':h.id===23?'영혼 또는 공격할 적이 부족해요':h.id===17?'불늑대를 먼저 소환해요':h.id===14?'독을 먼저 묻혀요':h.id===15?'병력이 없거나 정원이 찼어요':h.id===1?'먼저 분신을 소환해요':h.id===7?'먼저 냉기 3중첩으로 얼려요':'영창 중이에요'}
function trialsV(){
 c.drawImage(landscape(),0,0,1200,660);box(0,0,1200,660,'#0b3238bb',0)
 label('몽글대전   ·   V2 전투 연습',600,63,38,'#fff3c9')
 label('레벨 6  ·  스킬 4개 개방  ·  5,000G  ·  AI 대전',600,114,21,cream)
 ;[[24,25,26,27,28,29],[18,19,20,21,22,23],[11,12,13,14,15,17],[1,2,6,7,8,10],[0,3,4,5,9,16]][trialPageV].forEach((id,i)=>{
  const x=76+i%3*356,y=150+Math.floor(i/3)*184
  panel50(x,y,335,166);actor(id,x+54,y+68,82)
  label(heroes[id],x+208,y+36,26,'#fff5c0');label(kitsV2[id][0],x+208,y+74,21,'#a0ffda')
  label(kitsV2[id][2],x+167,y+129,17,cream)
  zone(x,y,335,166,()=>{
   reset();start()
   const all=teams.flatMap(a=>a.h),other=all.find(o=>o.id===id)
   if(other&&other!==p)Object.assign(other,hero(p.i),{id:p.id,hp:baseHP(p.id),H:baseHP(p.id),atk:baseAttack(p.id)})
   Object.assign(p,hero(types[Math.floor(id/3)]),{id,hp:baseHP(id),H:baseHP(id),atk:baseAttack(id),l:6,lv:[2,2,1,1],gold:5000})
   p.H+=5*[95,65,55][p.i];p.hp=p.H;p.M+=110;p.mp=p.M;p.atk+=5*growth36[Math.floor(id/3)]
   if(id===26)say('포탑을 끌어서 배치 · 같은 자리에 놓으면 강화')
   if(id===28)say('1번을 누른 채 조준하고 손을 떼면 발사')
   if(id===29){Object.assign(teams[0].m[0],{x:p.x+72,y:p.y,g:0});say('1번으로 잡고 2번을 끌어 던져요')}
   if(id===21){for(let j=0;j<5;j++)corpseV(p,{x:p.x+(j-2)*42,y:p.y-65+20*(j%2)});say('연습용 시체 5개 · 부활 또는 폭발을 선택해요')}
   if(id===23){stateV(p).souls=30;say('연습용 영혼 30개 · 방출하거나 저장해 강화해요')}
   if(id===20){stateV(p).feast=15;say('연습 성장 15 · 포식 한 번으로 몸집이 커져요')}
   if(id===10){teams[0].h[0].hp*=.55;say('치유 연습 · 다친 아군을 회복해 신성탄을 날려 보세요')}
   if(id===3){p.has.add(0);p.atk+=24;p.has.add(1)}
  })
 })
 board51('‹',118,541,90,65,()=>trialPageV=(trialPageV+4)%5,'#307568',27)
 label('연습 영웅   '+(trialPageV+1)+' / 5',354,574,24,'#fff3d2')
 board51('›',500,541,90,65,()=>trialPageV=(trialPageV+1)%5,'#307568',27)
 board51('랜덤 대전으로',611,541,370,65,()=>{reset();mode='random52'})
}
function clearChargeV(q){
 if(!q||q.k!==0||p?.id!==28)return
 if(live)sendMove('cancelCharge',0)
 if(p.v2)p.v2.charging=null
}
function aimCaptionV(h,k,m,skill){
 if(h.id===28&&!k)return '기공파  ·  '+Math.round(chargeV(h)*100)+'%  ·  놓으면 발사'
 if(h.id===26&&k<2){
  if(m.level)return skill.name+'  ·  '+(m.level+1)+'단계 강화  ·  '+m.level*500+'G'
  return skill.name+(h.v2?.reserve?.some(o=>o.kind===k)?'  ·  회수한 포탑 재배치':'  ·  새 포탑 설치')
 }
 return skill.name+'  ·  '+skill.desc
}
