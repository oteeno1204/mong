function paintV(h){
 const s=h.v2
 if(!s||h.dead)return
 c.save()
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
 case 0:return '검 길이 '+Math.round(reachV(h))
 case 3:return '화살 '+countV(h)+'발'
 case 4:return s.hunt>t?'연사':s.aim?'조준':'저격'
 case 5:return '도탄 '+(1+Math.floor(h.l/4))
 case 9:return '방어 '+Math.round(defV(h))
 case 16:return s.dragon?'용 '+rankV(h)+'단계':'소환'
 default:return ''
 }
}
function trialsV(){
 c.drawImage(landscape(),0,0,1200,660);box(0,0,1200,660,'#0b3238bb',0)
 label('몽글대전   ·   V2 전투 연습',600,63,38,'#fff3c9')
 label('레벨 6  ·  스킬 4개 개방  ·  5,000G  ·  AI 대전',600,114,21,cream)
 ;[0,3,4,5,9,16].forEach((id,i)=>{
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
   if(id===3){p.has.add(0);p.atk+=24;p.has.add(1)}
  })
 })
 board51('랜덤 대전으로',405,541,390,65,()=>{reset();mode='random52'})
}
