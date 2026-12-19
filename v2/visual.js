function paintV(h){
 const s=h.v2
 if(!s||h.dead)return
 c.save()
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
function needV(h){return h.id===1?'먼저 분신을 소환해요':h.id===7?'먼저 냉기 3중첩으로 얼려요':'영창 중이에요'}
function trialsV(){
 c.drawImage(landscape(),0,0,1200,660);box(0,0,1200,660,'#0b3238bb',0)
 label('몽글대전   ·   V2 전투 연습',600,63,38,'#fff3c9')
 label('레벨 6  ·  스킬 4개 개방  ·  5,000G  ·  AI 대전',600,114,21,cream)
 ;(trialPageV?[0,3,4,5,9,16]:[1,2,6,7,8,10]).forEach((id,i)=>{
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
   if(id===10){teams[0].h[0].hp*=.55;say('치유 연습 · 다친 아군을 회복해 신성탄을 날려 보세요')}
   if(id===3){p.has.add(0);p.atk+=24;p.has.add(1)}
  })
 })
 board51(trialPageV?'신규 영웅 6명  ›':'기존 영웅 6명  ›',219,541,370,65,()=>{trialPageV=1-trialPageV},'#307568',23)
 board51('랜덤 대전으로',611,541,370,65,()=>{reset();mode='random52'})
}
