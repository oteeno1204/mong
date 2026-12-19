const tips54=`검풍 · 회전 후 검기로 두 번 베기
월영 · 첫 베기 자리에 다음 기술로 추가타
꽃씨 · 검으로 심고 다른 기술로 피우기
깃털 · 이동 거리가 쌓이면 추가 화살
저격 · 1.5초 멈추면 빙결 관통탄
불씨 · 불붙은 적을 관통해 폭발
화로 · 장벽에 화염구를 쏴 즉시 폭발
쇄빙 · 느려진 적을 눈송이로 얼리기
축전 · 충전진 안에서 번개 두 갈래
방벽 · 방어 중 돌진하면 아군 보호
기적 · 실제 치유량을 빛의 창에 저장
벽꿍 · 경계로 밀면 기절과 추가 피해
귀환 · 순간이동 후 다시 눌러 복귀
사슬 · 갈고리 후 두 번 베면 참수 단축
역병 · 중독된 적이 죽으면 독 전파
별자리 · 정령 둘 사이로 적 유인
육성 · 같은 눈꽃 정령을 4단계까지 강화
사냥 · 덫을 찍어 무리 돌격 지시
혈기 · 체력 소모 후 강타로 회수
동상 · 둔화된 적에게 도끼를 던져 흡혈
단조 · 망치 낙하 전에 충격으로 재타격
수확 · 망령 수에 따라 사슬 추가
징수 · 낙인을 생명전이로 거둬 치유
제물 · 망령을 터뜨려 마력 회수
실린더 · 산탄 3발 후 다른 기술로 장전
기폭 · 폭발탄으로 연막탄 원격 폭파
포대 · 그물 위에 자동 포탑 설치
연권 · 돌진 직후 밀치면 벽력권
호흡 · 끌어모은 수만큼 운기 회복
급소 · 점혈한 적에게 연각으로 마무리
정원 · 새싹에 샘을 겹쳐 나무 키우기
투척 · 당긴 적을 포효로 내던지기
울타리 · 장미와 내 사이에 가시 설치
처방 · 회복약을 받은 아군이 폭탄 발사
자력 · 자석 중심에 냉기약을 던져 압축
배합 · 수면 덫과 폭발약으로 마나 환급`.split('\n')
function mem54(h){return h.art54??={n:0,x:h.x,y:h.y,until:0}}
function between54(b,u,w,width){
 const dx=w.x-u.x,dy=w.y-u.y,l=dx*dx+dy*dy
 if(l<1)return false
 const f=((b.x-u.x)*dx+(b.y-u.y)*dy)/l
 return f>=0&&f<=1&&Math.abs((b.y-u.y)*dx-(b.x-u.x)*dy)<width*Math.sqrt(l)
}
function tick54(h,a){
 const s=mem54(h)
 if(h.id===3||h.id===4){
  const delta=d(h,s)
  if(h.id===3)s.n=Math.min(360,s.n+delta)
  else if(delta>.1)s.stop=t
  s.x=h.x;s.y=h.y
 }
 if(h.id===32&&s.until>t&&!(s.at>t)){
  s.at=t+.5
  for(const b of a.m)if(b.hp>0&&between54(b,h,s,18)){b.chill=t+1;hit(a,h,b,s.v*.65)}
 }
 if(h.id===15){
  const stars=(h.pets53||[]).filter(o=>o.fixed&&o.end>t)
  if(stars.length===2&&!(s.at>t)){
   s.at=t+.45
   for(const b of a.m)if(b.hp>0&&between54(b,...stars,20))hit(a,h,b,stars[0].value*.85)
  }
 }
}
function cast54(h,a,k,m,v){
 const id=h.id,s=mem54(h),pets=()=>h.pets53||[],zones=()=>h.zones53||[]
 const enemies=(o,r)=>a.m.filter(b=>b.hp>0&&d(b,o)<=r)
 const zap=(o,b,power)=>{if(b?.hp>0){trace53(h,o,b);hit(a,h,b,v*power)}}
 const mark=(o,secs)=>Object.assign(s,{x:o.x,y:o.y,until:t+secs,v})
 const heal=(o,x)=>{o.hp=Math.min(o.H,o.hp+x)}
 const add=(type,o,r,life,num=1)=>{
  pet53(h,type,k,v,num,life)
  for(const b of pets().slice(-num))Object.assign(b,{x:o.x,y:o.y,fixed:r})
 }
 const extra=(type,o,fx='-',power=1)=>{
  ;(h.zones53??=[]).push({type,x:o.x,y:o.y,r:area53[type],fx,v:v*power,n:0,max:type==='tree'?10:1,step:1,k,next:t+.32,end:t+10})
 }
 const own=()=>effect(a,h,30,cols[k],m,k)
 const normal=()=>perform53(h,a,k,m,v)
 switch(id){
 case 0:
  if(!k)mark(h,6)
  if(k===1&&s.until>t){
   const f=370/(d(h,m)||1),end={x:h.x+(m.x-h.x)*f,y:h.y+(m.y-h.y)*f}
   for(const b of a.m)if(b.hp>0&&between54(b,h,end,31))(b.echoes??=[]).push({at:t+.48,h,v:v*2.6})
   s.until=0
  }break
 case 1:
  if(!k)mark(h,6)
  else if(s.until>t){trace53(h,s,h);for(const b of enemies(s,118))zap(s,b,k===3?5:2.5);s.until=0}break
 case 2:
  if(!k)for(const b of enemies(h,174))b.seed54=t+7
  else for(const b of enemies(h,254))if(b.seed54>t){b.seed54=0;zap(h,b,2);heal(h,h.H*.004)}break
 case 3:
  if(!k){for(const b of enemies(h,340).sort((x,y)=>d(y,h)-d(x,h)).slice(0,Math.floor(s.n/90)))zap(h,b,2.3);s.n=0}break
 case 4:
  if(!k&&t-(s.stop||0)>=1.5){
   for(const b of enemies(h,340))if(b===m||between54(b,h,m,18)){b.lock=t+1.5;zap(h,b,3)}
   s.stop=t
  }break
 case 5:
  if(k===1)for(const b of enemies(h,370).filter(b=>b.burn>t&&between54(b,h,{x:h.x+(m.x-h.x)*370/(d(h,m)||1),y:h.y+(m.y-h.y)*370/(d(h,m)||1)},30)).slice(0,4)){b.burn=0;extra('meteor',b,'burn',.5)}break
 case 6:
  if(!k)for(const o of zones())if(o.type==='field'&&d(o,m)<110){for(const b of enemies(o,110))zap(o,b,4);o.end=0}break
 case 7:
  if(!k){const old=enemies(h,173).filter(b=>b.chill>t);normal();for(const b of old)if(b.chill===t+4){b.lock=t+2;zap(h,b,2)}return}break
 case 8:
  if(k!==2&&zones().some(o=>o.type==='spring'&&d(h,o)<126)){
   const b=enemies(h,296).sort((x,y)=>d(y,m)-d(x,m))[0]
   if(b)perform53(h,a,k,b,v*.65)
  }break
 case 9:if(k===1&&h.safe>t)grant(h,a,'shield');break
 case 10:{
  const hp=a.h.reduce((n,b)=>n+b.hp,0)
  if(k===1){v+=Math.min(s.n*.26,v*1.5);s.n=0}
  normal();s.n+=Math.max(0,a.h.reduce((n,b)=>n+b.hp,0)-hp);return}
 case 11:
  if(!k||k===3){const old=enemies(k?m:h,174).map(b=>[b,b.x,b.y]);normal()
   for(const [b,x,y] of old)if((x!==b.x||y!==b.y)&&(b.x===36||b.x===1164||b.y===103||b.y===514)){b.lock=t+2;zap(h,b,4)}return}break
 case 12:
  if(!k){if(s.until>t){trace53(h,h,s);h.x=s.x;h.y=s.y;h.goal=null;s.until=0;h.safe=t+.6;return}
   mark(h,2.8);h.cd[0]=t+.35}break
 case 13:
  if(k===1)m.hook54=t+5
  if(!k&&enemies(h,132).some(b=>b.hook54>t))h.cd[3]=Math.max(t,h.cd[3]-7)
  break
 case 14:if(k<2){const old=enemies(h,550);normal();for(const b of old)if(b.owner===h&&b.burn===t+5)b.poison54=2;return}break
 case 15:
  if(!k||k===2||k===3){
   own()
   if(k===2)h.pact53=t+6
   const count=k===3?4:1
   for(let j=0;j<count;j++){
    const angle=j*Math.PI/2
    add('star',{x:cap(m.x+(count>1?95*Math.cos(angle):0),36,1164),y:cap(m.y+(count>1?95*Math.sin(angle):0),103,514)},190,14)
   }
   for(const o of pets().slice(0,-2))o.fixed=0
   return
  }break
 case 16:
  if(!k||k===3){
   own();let o=pets()[0]
   if(!o){add('snow',h,0,16);o=pets()[0]}
   s.n=k===3?4:Math.min(4,(o.rank||0)+1)
   Object.assign(o,{rank:s.n,value:v*(.92+.55*(s.n-1)),end:t+16})
   if(k===3){grant(h,a,'shield');h.pact53=t+10}
   return
  }break
 case 17:
  normal()
  if(k===1||k===3){if(!pets().length)add('wolf',h,0,8)
   for(const o of pets()){trace53(h,o,m);o.x=m.x;o.y=m.y;o.at=t;o.command=t+3}
  }return
 case 18:
  if(!k){const blood=Math.min(h.H*.065,h.hp-1);h.hp-=blood;s.n=Math.min(h.H*.25,s.n+blood);v*=1.5}
  if(k===3){heal(h,s.n*1.6);s.n=0}break
 case 19:if(k===1){const old=enemies(h,500).filter(b=>b.chill>t);normal();heal(h,h.H*.025*old.filter(b=>b.chill===t+4).length);return}break
 case 20:if(k===1)for(const o of zones().slice())if(o.type==="meteor"&&o.k===0&&o.next>t)extra('meteor',o,'bind',.75);break
 case 21:if(k===1)for(const o of pets()){let b=nearest(o,a.m);if(b&&d(b,o)<215){b.lock=t+1.5;zap(o,b,2.5)}}break
 case 22:if(k===2){const marked=enemies(h,300).filter(b=>b.weak>t).slice(0,6);for(const b of marked){b.weak=0;zap(b,b,2)}for(const b of a.h)if(!b.dead)heal(b,b.H*.018*marked.length)}break
 case 23:if(k===1){for(const o of pets()){extra('meteor',o,'burn',.8);h.mp=Math.min(h.M,h.mp+25)}h.pets53=[]}break
 case 24:if(!k){s.n++;if(s.n<3)h.cd[0]=t+.56;else s.n=0}else{s.n=0;h.cd[0]=t}break
 case 25:if(k===1)for(const o of zones())if(o.type==='trap'){o.next=t;o.type='meteor';o.r=124;o.fx='bind';o.v=v*1.4}break
 case 26:if(k===1)add('star',m,180,9);break
 case 27:if(!k)mark(h,2);else if(k===1&&s.until>t){for(const b of enemies(h,110)){b.lock=t+1;zap(h,b,2.8)}s.until=0}break
 case 28:if(k===1)s.n=Math.min(8,enemies(h,110).length)
  if(k===2){for(const b of a.h)if(!b.dead)heal(b,b.H*.018*s.n);s.n=0}break
 case 29:if(k===1)m.press54=t+5
  if(!k)for(const b of enemies(h,132))if(b.press54>t){b.press54=0;zap(h,b,8);h.cd[1]=t}break
 case 30:if(!k||k===2)for(const o of zones())if(o.type===(k?'grove':'spring')&&d(o,m)<112){extra('tree',m);break}break
 case 31:if(!k)m.ball54=t+5
  if(k===1)for(const b of enemies(h,110))if(b.ball54>t){const start={x:b.x,y:b.y};move(b,b.x-h.x,b.y-h.y,200);trace53(h,start,b);for(const z of enemies(h,315))if(b===z||between54(z,start,b,36))zap(start,z,4);b.ball54=0}break
 case 32:if(!k)mark(m,8);break
 case 33:if(!k){const ally=a.h.filter(b=>!b.dead).sort((x,y)=>x.hp/x.H-y.hp/y.H)[0],b=nearest(ally,a.m);if(b&&d(ally,b)<340){trace53(h,ally,b);extra('meteor',b,'slow')}}break
 case 34:if(!k)for(const o of zones())if(o.type==='vortex'&&d(m,o)<95){for(const b of enemies(o,115)){move(b,o.x-b.x,o.y-b.y,100);b.lock=t+1.8;zap(o,b,2)}o.end=0}break
 case 35:if(!k)for(const o of zones())if(o.type==='trap'&&d(m,o)<95){o.end=0;for(const b of a.h)if(!b.dead)b.mp=Math.min(b.M,b.mp+b.M*.1);v*=1.7}break
 }
 normal()
}
function relay54(a,h,m){
 if(h.id===14&&m.poison54&&m.burn>t&&m.owner===h){
  const b=nearest(m,a.m.filter(z=>!(z.burn>t)&&d(m,z)<160))
  if(b){trace53(h,m,b);b.poison54=m.poison54-1;b.burn=t+5;b.owner=h;b.weak=t+3}
 }
}
