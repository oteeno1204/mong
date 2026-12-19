// Shared simulation. Never put actor references in a hero's replicated state.
const kitsV2={
 30:['씨앗탄','자연성장','씨앗을 키워 식물 군락 만들기','식인식물|blast|일반 적을 삼키는 식물 심기','물주기|blast|주변 씨앗의 성장을 3초 단축','비료|blast|근처 식물의 수명과 공격 속도 증가','세계수|self|모든 식물 즉시 성장 및 강화'],
 31:['야생공격','야생본능','다른 모습으로 변신하면 체력 회복','곰 변신|self|방어력이 높은 근접 강타','표범 변신|self|빠른 발과 연속 발톱 공격','독수리 변신|self|날아다니며 먼 적에게 깃털 발사','키메라|self|12초간 세 동물의 장점 결합'],
 32:['장미채찍','가시길','달리며 가시를 깔고 적 유인','질주|self|5초간 이동 속도 증가','유혹의향기|self|6초간 주변 적의 시선을 끌기','맹독가시|self|8초간 가시가 지속 중독 부여','장미정원|self|12초간 가시길 유지'],
 33:['황금코인','자본의힘','보유 500G마다 피해 6% 증가','황금변환|shot|표식이 있는 적 처치 시 추가 골드','투자|self|500G 투자 · 12초 뒤 650G 회수','매수|shot|150G로 일반 적을 12초간 고용','돈의비|self|보유 골드에 비례한 동전 탄막'],
 34:['자석탄','자력','반대 극을 만나게 해 충돌 유도','N극 방출|fan|전방의 적에게 N극 부여','S극 방출|blast|지정 위치에 S극 부여','극성반전|blast|선택 범위 안의 극성을 뒤집음','초전자석|self|8초간 전장 전체의 자력 강화'],
 35:['수상한약병','행운','약병을 눌러 사용 · 두 병은 농축','제조|self|무작위 물약 한 병 제조','재추첨|self|마지막 물약의 효과를 다시 뽑기','농축|self|마지막 두 병을 모아 등급 상승','대성공|self|최고 등급 물약 세 병 제조'],

 24:['기관총','예열','멈춰서 연사하고 과열 전에 냉각','냉각|self|열과 과열 대기시간 제거','철갑탄|self|7초간 관통탄으로 변경','거치대|self|6초간 고정 사격 · 다시 눌러 해제','무한탄창|self|10초간 과열 없이 최대 연사'],
 25:['점착탄','불안정화약','최대 5초 숙성 후 직접 기폭','기폭|self|부착한 폭탄을 모두 터뜨림','시한폭탄|shot|3초 뒤 자동 폭발하는 대형 폭탄','화약전달|self|10초간 처치된 적의 폭탄 이전','연쇄폭발|self|10초간 폭발에 맞은 적에게 추가 폭탄'],
 26:['렌치','기술개발','같은 포탑에 다시 설치해 강화','기관포탑|blast|자동 사격 · 같은 위치 강화 500G부터','미사일포탑|blast|추적 포격 · 같은 위치 강화 500G부터','회수|blast|포탑 회수 후 같은 종류로 재배치','전력과부하|self|10초간 포탑 사격 속도 3배'],
 27:['연속권','콤보','2초 안에 이어 때려 최대 100콤보','돌진권|blink|접근하면서 콤보 연결','연타|shot|한 적을 빠르게 8번 공격','호흡조절|self|10초간 콤보 유지 시간을 5초로','백열권|self|콤보를 써서 최대 100번 연속 공격'],
 28:['기탄','기축적','1번을 누르고 충전한 뒤 놓기','기공파|line|최대 2초 충전 · 사거리와 위력 증가','명상|self|기 5칸 즉시 회복','기폭주|self|8초간 이동하면서 충전 가능','원기옥|blast|모은 기를 모두 소모해 대형 구체 발사'],
 29:['강타','충돌피해','잡은 적을 조준해 던지거나 회전','잡기|shot|근처 일반 적을 최대 8초간 들어 올림','던지기|line|붙잡은 적을 던져 다른 적과 충돌','자이언트스윙|self|잡은 적을 3초간 휘두르며 이동','인간볼링|line|거대 적까지 집어 던져 연쇄 충돌'],

 18:['난도질','광기','체력이 낮을수록 빠르고 강해짐','피의대가|self|현재 체력 25%로 8초간 공격 강화','광폭화|self|6초간 이동과 공격 가속','생존본능|self|12초 안에 치명상 한 번 방지','불사|self|6초간 체력 1 아래로 내려가지 않음'],
 19:['흡혈도끼','혈액변환','최대 체력에 비례해 공격 강화','피의갈증|self|6초간 흡혈량 대폭 증가','생명강탈|shot|공격 후 10초간 최대 체력 흡수','혈액저장|self|10초간 초과 흡혈을 보호막으로','혈의여왕|self|12초간 최대 체력과 흡혈 강화'],
 20:['거대망치','성장','20마리마다 몸집과 사거리 증가','밟기|ring|몸집에 따라 발밑을 강타','포식|shot|일반 적을 삼켜 성장 5 추가','거인의피부|self|8초간 몸집에 비례해 방어 강화','초거대화|self|10초간 이동하며 적을 밟음'],
 21:['죽음의손길','사령술','처치한 자리에 8초간 시체 유지','부활|self|시체 하나를 해골 병사로','시체폭발|self|남은 시체를 모두 폭발시킴','뼈갑옷|self|병사 하나를 방어막으로 전환','망자의군단|self|시체를 최대 15기까지 부활'],
 22:['저주의눈','운명공유','연결된 적끼리 피해 일부 공유','영혼사슬|shot|선택한 적 주위 최대 6명 연결','고통증폭|self|8초간 공유 피해 증가','사형선고|shot|연결된 적 한 명에게 강타','운명의장난|shot|최대 25명을 하나로 연결'],
 23:['혼령탄','영혼저장','처치당 영혼 하나, 최대 100개','영혼방출|self|영혼 5개로 추적탄 5발','영혼흡수|self|영혼 5개로 체력과 마나 회복','혼령강화|self|10초간 보유 영혼으로 평타 강화','백귀야행|self|영혼을 전부 추적탄으로 방출'],

 11:['기마창','충돌','달려서 적과 충돌할수록 강해짐','돌진|dash|전방의 적을 꿰뚫고 돌파','가속|self|6초간 이동 속도 상승','강철마갑|self|충돌 강화와 이동 중 피해 감소','무쌍질주|self|10초간 적을 밀어내며 질주'],
 12:['암습','살의','처치 후 다음 적 뒤로 이동','그림자습격|blink|적 뒤로 이동해 치명타','은신|self|3초간 적의 추적 해제','죽음의표식|shot|표식이 걸린 적 처치 시 마나 회복','죽음의춤|self|7초간 자동 추적 암살'],
 13:['단두검','처형','약한 일반 몬스터를 즉시 처형','심판|shot|최대 체력 비례 피해','족쇄|shot|체력 높은 적을 묶고 약화','숙련된 집행|self|처형 기준 강화와 약자 즉결','최후의심판|self|8초간 처형 기준 55%'],
 14:['독침','전염','중독된 적 사망 시 독 전달','맹독주입|shot|집중 독 3중첩 주입','잠복독|self|지속시간과 최대 중첩 증가','독성폭발|self|남은 독 피해 즉시 정산','역병|self|10초간 사망 시 4명에게 전염'],
 15:['지휘봉','징집','12마리 처치마다 병사 추가','검사 소환|self|근접 병사 둘 소환','궁수 소환|self|원거리 궁수 둘 소환','총공격|self|8초간 모든 병사 공격 가속','왕의군대|self|현재 군단을 10초간 복제'],
 17:['야수의창','유대','늑대와 가까우면 함께 가속','불늑대|self|동료 소환 또는 곁으로 호출','위치교환|self|늑대와 즉시 자리 교환','물어오기|shot|늑대가 적을 물어 내 앞으로','야수합체|self|12초간 변신하고 기술 교체'],

 1:['쌍검','잔상','평타 6회마다 분신 생성','그림자분신|self|12초 동안 함께 싸우는 분신','자리바꾸기|blast|분신과 위치 교환 후 회복','동기화|self|6초간 분신이 내 공격 복제','천영난무|self|분신 8명이 각자 적을 추적'],
 2:['쾌검','납도','달려서 검기 충전 후 발도','발도|dash|검기를 모두 써서 직선 돌파','보법|dash|순간이동하며 검기 보충','정신집중|self|6초간 이동 충전량 3배','무한발도|self|7초간 검기 소모 없이 연속 발도'],
 6:['마력탄','대마법','마나를 쓸수록 다음 마법 강화','화염구|blast|지정 지점에 폭발과 화상','마력집중|self|3초간 멈춰서 마나 회복','영창단축|self|다음 공격 마법 즉시 발동','메테오|meteor|2.5초 영창 후 운석 낙하'],
 7:['얼음조각','동결','냉기 3중첩 후 쇄빙','냉기분사|fan|2초간 전방에 냉기 분사','얼음벽|blast|5초간 적을 막는 얼음벽','쇄빙|self|얼린 적만 깨뜨려 큰 피해','빙하기|self|전장 전체 일반 몬스터 빙결'],
 8:['전격','과전류','적 25마리마다 번개 전이 +1','번개사슬|shot|가까운 적을 따라 번개 전이','피뢰침|blast|멀리 떨어진 무리로 전이 연결','축전|self|8초간 전이마다 마나 회복','천벌|shot|최대 50마리 연쇄 타격'],
 10:['성스러운 망치','신성변환','실제 회복량으로 추적탄 생성','치유|aid|체력 비율이 가장 낮은 아군 회복','축복|self|8초간 평타 치유량 증가','생명공유|self|받는 회복의 35%를 동료에게 전달','천사의강림|aid|10초간 전원 치유와 신성탄 강화'],

 0:['대검베기','검의 숙련','5레벨마다 검 길이 +12%','회전베기|ring|주변을 한 바퀴 베기','검기방출|line|전방 관통 검기','거대한 검|self|8초간 사거리와 피해 증가','천지일섬|line|전장을 가로지르는 참격'],
 3:['멀티샷','장비공명','장비당 화살 +1, 최대 7발','속사|self|5초간 공격 속도 +80%','강화화살|self|8초간 추가 화살 피해 강화','관통촉|self|7초간 두 적 추가 관통','천개의 화살|self|10초간 화살 수 두 배'],
 4:['대형화살','연속저격','처치 시 최대 4회 즉시 재사격','정조준|self|다음 탄환 피해 3배','약점탐색|self|8초간 약한 적 우선 조준','고정사격|self|8초간 정지 시 사거리·피해 증가','사냥의시간|self|8초간 연속 저격 제한 해제'],
 5:['도탄화살','탄성','4레벨마다 도탄 +1회','반사화살|line|벽에 튕기는 화살 발사','분열촉|self|8초간 마지막 도탄에서 두 갈래','가속|self|8초간 도탄마다 속도·피해 증가','당구장|self|8초간 벽과 적 사이를 연속 반사'],
 9:['방패치기','가시갑옷','맞으면 방어력 비례 반사','도발|ring|주변 적을 5초간 유인','철벽|self|6초간 방어력 두 배','응징|self|8초간 반사 피해 일부 흡혈','절대방어|self|8초간 피해 90% 감소·반사 3배'],
 16:['마력전달','성장','용의 처치와 먹이로 4단계 성장','드래곤 소환|self|드래곤 소환 또는 곁으로 호출','먹이주기|self|마나로 성장 경험치 획득','브레스|fan|용이 지정 방향에 불을 뿜음','고대의힘|self|15초 동안 고대룡으로 변신']
}
for(const [id,kit] of Object.entries(kitsV2)){
 book53[id]=kit.slice(3).map(cell=>{const [name,type,desc]=cell.split('|');return {name,type,desc,fx:''}})
 tips54[id]=kit[0]+' · '+kit[2]
}
function stateV(h){return h.v2??={x:h.x,y:h.y,still:t,food:0,series:0,shots:[],heat:0,combo:0}}
function countV(h){return (1+Math.min(6,h.has.size))*(h.v2?.double>t?2:1)}
function rankV(h){const s=stateV(h);return s.ancient>t?4:1+[6,20,45].filter(n=>s.food>=n).length}
function defV(h){return (h.id===31&&[1,4].includes(formV(h))?55:0)+h.def*(h.v2?.iron>t?2:1)+(h.v2?.hide>t?sizeV(h)*40:0)}
function reachV(h){
 const s=stateV(h)
 if(h.id===0)return 85*(1+.12*Math.floor(h.l/5))*(s.great>t?1.65:1)
 if(h.id===4)return s.post>t&&t-s.still>.45?390:280
 if(h.id===24&&s.mount>t)return 340
 if(h.id===31)return [70,93,75,280,280][formV(h)]
 if(h.id===32)return 170
 if(h.id===20)return 72*sizeV(h)
 return [67,214,190][h.i]
}
function arcV(origin,point,b,r,cos){
 const dx=point.x-origin.x,dy=point.y-origin.y
 return d(origin,b)<=r&&(dx*(b.x-origin.x)+dy*(b.y-origin.y))>=cos*Math.hypot(dx,dy)*d(origin,b)
}
function dealV(a,h,from,b,v,kind='hit'){
 if(!b||b.hp<=0)return false
 trace53(h,from,b,kind);hit(a,h,b,v)
 return b.hp<=0
}
function pierceV(a,h,origin,m,r,w,v,limit=Infinity){
 const D=d(origin,m)||1,end={x:origin.x+(m.x-origin.x)*r/D,y:origin.y+(m.y-origin.y)*r/D}
 trace53(h,origin,end)
 for(const b of a.m.filter(b=>b.hp>0&&between54(b,origin,end,w)).sort((x,y)=>d(x,origin)-d(y,origin)).slice(0,limit))hit(a,h,b,v)
}
function ricochetV(h,a,o,v,n){
 const seen=new Set(),s=stateV(h)
 let b=o,from=h
 for(let j=0;j<n&&b;j++){
  seen.add(b);dealV(a,h,from,b,v)
  from=b;b=nearest(from,a.m.filter(x=>!seen.has(x)&&d(x,from)<155))
 }
}
function arrowV(h,m,v,wall=false){
 const s=stateV(h),D=d(h,m)||1
 if(s.shots.length>=12)s.shots.shift()
 s.shots.push({x:h.x,y:h.y,dx:D===1?1:(m.x-h.x)/D,dy:(m.y-h.y)/D,v,left:wall?5:2+Math.floor(h.l/4),walls:wall?3:0,end:t+(wall?4:2),speed:520,wait:0})
}
function flyV(h,a,s,dt){
 for(const o of s.shots){
  if(o.end<=t)continue
  const steps=Math.ceil(o.speed*dt/10)
  for(let j=0;j<steps;j++){
   o.x+=o.dx*o.speed*dt/steps;o.y+=o.dy*o.speed*dt/steps
   if(o.x<36||o.x>1164||o.y<103||o.y>514){
    if(o.walls--<=0){o.end=0;break}
    if(o.x<36||o.x>1164)o.dx*=-1
    if(o.y<103||o.y>514)o.dy*=-1
    o.x=cap(o.x,36,1164);o.y=cap(o.y,103,514)
   }
   if(t<o.wait)continue
   const b=nearest(o,a.m)
   if(!b||d(o,b)>15)continue
   dealV(a,h,o,b,o.v);o.wait=t+.055
   const targets=a.m.filter(z=>z!==b&&z.hp>0&&d(z,b)<195).sort((x,y)=>d(x,b)-d(y,b))
   if(--o.left<=0||(!targets.length&&!o.walls)){
    if(s.split>t)for(const z of targets.slice(0,2))dealV(a,h,b,z,o.v*.65)
    o.end=0;break
   }
   if(s.accel>t){o.speed=Math.min(930,o.speed*1.15);o.v*=1.12}
   const z=targets[0]
   if(z){const D=d(o,z)||1;o.dx=(z.x-o.x)/D;o.dy=(z.y-o.y)/D}
   else o.wait=t+.15
  }
 }
 s.shots=s.shots.filter(o=>o.end>t)
}
function basicV(h,a,m,v){
 const s=stateV(h),id=h.id,near=(o,r)=>a.m.filter(b=>b.hp>0&&d(o,b)<=r)
 const strike=(b,power=1)=>dealV(a,h,h,b,v*power)
 const rate=x=>{h.aa=t+(h.aa-t)/x}
 const weakest=()=>near(h,reachV(h)).sort((x,y)=>x.hp-y.hp)[0]||m
 effect(a,h,15,['#fff093','#fdfad9','#fd8444'][h.i],m)
 switch(id){
 case 0:for(const b of near(h,reachV(h)))if(arcV(h,m,b,reachV(h),.18))strike(b,s.great>t?1.55:1);break
 case 1:
  s.hits=(s.hits||0)+1
  if(s.hits%6===0)cloneV(h,1,6,.54)
  if(s.sync>t)for(const o of s.copies||[])dealV(a,h,o,m,v*.5)
  strike(m,.68);(m.echoes??=[]).push({at:t+.14,h,v:v*.68});break
 case 2:rate(1.75);strike(m,.84);break
 case 3:{
  if(s.rapid>t)rate(1.8)
  const targets=near(h,reachV(h)).sort((x,y)=>d(h,x)-d(h,y)).slice(0,countV(h))
  for(const [i,b] of targets.entries()){
   const dmg=v*(i===0||s.reinforce>t?1:.57)
   if(s.pierce>t)pierceV(a,h,h,b,330,15,dmg,3)
   else dealV(a,h,h,b,dmg)
  }break}
 case 4:{
  rate(.49)
  const shot=s.aim?3*(s.focus||1):1;s.aim=false
  let target=s.weak>t?weakest():m
  const capShots=s.hunt>t?a.m.length:5
  for(let j=0;j<capShots&&target;j++){
   if(!strike(target,2.65*(j?1:shot)*(s.post>t&&t-s.still>.45?1.55:1)))break
   target=s.weak>t?weakest():nearest(h,a.m)
   if(!target||d(h,target)>reachV(h))break
  }break}
 case 5:arrowV(h,m,v*.87,s.pool>t);break
 case 6: strike(m,1.5);break
 case 7: coldV(m,1);strike(m);break
 case 8:lightningV(h,a,m,v*.81,3+Math.floor(a.m.length/25));break
 case 9:strike(m,1+defV(h)/55);break
 case 10:{strike(m);const b=nearest(h,a.h.filter(o=>o!==h&&!o.dead&&o.hp<o.H))||h;healV(h,a,b,v*(s.bless>t?.85:.24));break}
 case 11:pierceV(a,h,h,m,104,14,v,3);break
 case 12:strike(m,(m.x-h.x)*(m.left?-1:1)>0?2:1);break
 case 13:{
  const b=near(h,reachV(h)).sort((x,y)=>x.hp/x.H-y.hp/y.H)[0]||m
  strike(b,1.35);finishV(h,a,b);break}
 case 14:poisonV(h,m,1);strike(m,.88);break
 case 15:for(const b of a.m)if(b.focusV)b.focusV=0
  m.focusV=t+1.3;strike(m,.8);break
 case 16:if(s.dragon)s.dragon.at-=.13;strike(m,s.dragon?.53:1);break
 case 17:
  if(s.fused>t){rate(1.85);strike(m,2.1)}
  else{if(s.wolf&&d(h,s.wolf)<95)rate(1.4);strike(m,s.wolf&&d(m,s.wolf)<40?1.9:1)}
  break
 case 18:case 19:case 20:case 21:case 22:case 23:fourthBasicV(h,a,m,v);break
 case 24:case 25:case 26:case 27:case 28:case 29:fifthBasicV(h,a,m,v);break
 case 30:case 31:case 32:case 33:case 34:case 35:sixthBasicV(h,a,m,v);break

 }
}
function castV(h,a,k,m,v){
 const s=stateV(h),id=h.id,amp=1+.08*(h.lv[k]-1)
 if(!kitsV2[id])return cast54(h,a,k,m,v)
 effect(a,h,110,cols[k],m,k)
 if(id>=30)return sixthCastV(h,a,k,m,v,amp)
 if(id>=24&&id<=29)return fifthCastV(h,a,k,m,v,amp)
 if(id>=18&&id<=23)return fourthCastV(h,a,k,m,v,amp)
 if([11,12,13,14,15,17].includes(id))return thirdCastV(h,a,k,m,v,amp)
 if([1,2,6,7,8,10].includes(id))return secondCastV(h,a,k,m,v,amp)
 switch(id){
 case 0:
  if(k===0)for(const b of a.m){if(b.hp>0&&d(b,h)<reachV(h)*1.42)dealV(a,h,h,b,v*2.7)}
  if(k===1||k===3)pierceV(a,h,h,m,k===3?1300:370,k===3?72:27,v*(k===3?10:3.7)*(s.great>t?1.55:1))
  if(k===2)s.great=t+8*amp
  break
 case 3:s[['rapid','reinforce','pierce','double'][k]]=t+[5,8,7,10][k]*amp;break
 case 4:if(!k){s.aim=true;h.aa=t;s.focus=amp}else s[['','weak','post','hunt'][k]]=t+8*amp;break
 case 5:if(!k)arrowV(h,m,v*2,true);else s[['','split','accel','pool'][k]]=t+8*amp;break
 case 9:if(!k){for(const b of a.m)if(d(h,b)<195)b.tauntV=t+5*amp}
  else s[['','iron','drain','absolute'][k]]=t+[0,6,8,8][k]*amp
  break
 case 16:{
  const o=s.dragon??={x:h.x,y:h.y,at:t}
  if(!k){o.x=h.x;o.y=h.y;o.power=amp}
  if(k===1)s.food+=3+h.lv[k]
  if(k===2){trace53(h,o,m,'wolf');for(const b of a.m)if(b.hp>0&&arcV(o,m,b,220,.78)){b.burn=t+3;b.owner=h;dealV(a,h,o,b,v*(2+rankV(h)), 'wolf')}}
  if(k===3)s.ancient=t+15*amp
  break}
 }
}
function tickV(h,a,dt){
 if(h.dead)return
 const s=stateV(h)
 secondTickV(h,a,s,dt)
 thirdTickV(h,a,s,dt)
 if(h.id>=18&&h.id<=23)fourthTickV(h,a,s,dt)
 if(h.id>=30)sixthTickV(h,a,s,dt)
 if(h.id>=24&&h.id<=29)fifthTickV(h,a,s,dt)
 if(d(s,h)>.05){s.still=t;s.x=h.x;s.y=h.y}
 if(s.shots.length)flyV(h,a,s,dt)

 const o=s.dragon
 if(!o)return
 const rank=rankV(h),b=nearest(o,a.m)
 if(!b||d(h,b)>330||d(o,h)>340)move(o,h.x+32-o.x,h.y-32-o.y,230*dt)
 else if(d(o,b)>116)move(o,b.x-o.x,b.y-o.y,216*dt)
 else if(t>=o.at){
  o.at=t+.86-.09*rank;o.flip=b.x<o.x
  if(dealV(a,h,o,b,h.atk*(o.power||1)*(.92+rank*.45),'wolf'))s.food++
 }
}
function reflectV(a,h,m){
 const s=stateV(h),before=m.hp
 dealV(a,h,h,m,(h.atk*.72+defV(h)*2.1)*(s.absolute>t?3:1))
 if(s.drain>t)h.hp=Math.min(h.H,h.hp+(before-Math.max(0,m.hp))*.085)
}

function cloneV(h,count,duration,power){
 const list=stateV(h).copies??=[]
 for(let i=0;i<count;i++){
  const angle=i*2*Math.PI/count+t
  list.push({x:cap(h.x+39*Math.cos(angle),36,1164),y:cap(h.y+39*Math.sin(angle),103,514),end:t+duration,at:t+.1,power})
 }
 if(list.length>12)list.splice(0,list.length-12)
}
function coldV(b,n){
 if(b.hp<=0)return
 b.chill=t+3;b.coldV=(b.coldV||0)+n
 if(b.coldV>=3){b.coldV=0;b.iceV=t+(b.g===3?.5:3);b.lock=Math.max(b.lock||0,b.iceV)}
}
function lightningV(h,a,m,v,count){
 let s=stateV(h),from=h,b=m,used=new Set(),rods=(s.rods||[]).filter(o=>o.end>t)
 while(b&&used.size<count){
  used.add(b);dealV(a,h,from,b,v,'snow')
  if(s.cell>t&&used.size>1)h.mp=Math.min(h.M,h.mp+2)
  from=b
  const pool=a.m.filter(x=>x.hp>0&&!used.has(x))
  b=nearest(from,pool)
  if(b&&d(from,b)>155){
   b=null
   const rod=rods.find(o=>d(from,o)<215&&pool.some(z=>d(o,z)<215))
   if(rod){trace53(h,from,rod,'snow');rods=rods.filter(o=>o!==rod);from=rod;b=nearest(rod,pool)}
  }
 }
}
function healV(h,a,b,n){
 if(!b||b.dead||h.dead)return
 const amount=Math.min(n,b.H-b.hp)
 if(amount<=0)return
 b.hp+=amount
 trace53(h,h,b,'heal')
 const s=stateV(h)
 s.light=Math.min(h.atk*8,(s.light||0)+amount*(s.angel>t?2.2:1.15))
 if(b===h)shareV(h,a,amount)
}
function shareV(h,a,n){
 if(h.id===10&&h.v2?.share>t&&n>0)for(const b of a.h)if(b!==h)healV(h,a,b,n*.35)
}
function allowV(h,a,k){
 const s=h.v2||{}
 if(h.id>=30)return sixthReadyV(h,a,k)
 if(h.id>=24&&h.id<=29)return fifthReadyV(h,a,k)
 if(h.id>=18&&h.id<=23)return canFourthV(h,a,k)
 if(h.id===14&&k===2)return a.m.some(b=>b.hp>0&&b.toxV?.end>t)
 if(h.id===15){
  const n=s.army?.filter(o=>!o.end).length||0
  return k<2?n<12:n>0
 }
 if(h.id===17&&k&&!(s.fused>t)&&!s.wolf)return false
 if(h.id===1&&k===1)return s.copies?.some(o=>o.end>t)
 if(h.id===6&&s.spell&&k!==2)return false
 if(h.id===7&&k===2)return a.m.some(b=>b.hp>0&&b.iceV>t)
 return true
}
function costV(h,k){
 if(h.id===35&&h.v2?.freeBrew>t)return 0
 if(h.id===24&&k===2&&h.v2?.mount>t||h.id===26&&k===2)return 0
 if(h.id===23&&k===1)return 0
 if(h.id===6&&k===1||h.id===2&&k===0&&h.v2?.free>t)return 0
 return costTable[h.i][k]*(h.has.has(13)?.8:1)
}
function impactV(h,a,s){
 const o=s.spell
 if(!o)return
 for(const b of a.m)if(b.hp>0&&d(o,b)<o.r){
  dealV(a,h,o,b,o.v,'wolf');b.owner=h;b.burn=t+4
 }
 trace53(h,o,o,'pop');s.spell=null
}
function secondCastV(h,a,k,m,v,amp){
 const s=stateV(h)
 switch(h.id){
 case 1:
  if(!k)cloneV(h,1,12,.75*amp)
  if(k===1){
   const o=s.copies.filter(z=>z.end>t).sort((u,w)=>d(u,m)-d(w,m))[0]
   const x=h.x,y=h.y;trace53(h,h,o);h.x=o.x;h.y=o.y;o.x=x;o.y=y;h.goal=null;h.hp=Math.min(h.H,h.hp+h.H*.14*amp)
  }
  if(k===2)s.sync=t+6*amp
  if(k===3)cloneV(h,8,8*amp,.62)
  break
 case 2:{
  if(k===2){s.focusMove=t+6*amp;break}
  if(k===3){s.free=t+7;h.cd[0]=t;s.energy=100;break}
  const dx=m.x-h.x,dy=m.y-h.y,D=d(h,m)||1
  if(!k){
   pierceV(a,h,h,m,158,36,v*(1.7+(s.energy||0)*.055))
   if(s.free>t){h.cd[0]=t+.42;h.lastCD[0]=.42}else s.energy=0
  }else{s.energy=Math.min(100,(s.energy||0)+40*amp);trace53(h,h,m)}
  move(h,dx,dy,k?Math.min(158,D):158);h.goal=null;s.x=h.x;s.y=h.y
  break}
 case 6:
  if(k===1){s.channel=t+3;s.rest=amp;s.cx=h.x;s.cy=h.y}
  if(k===2){if(s.spell)impactV(h,a,s);else s.instant=true}
  if(k===0||k===3){
   const delay=s.instant?0:k?2.5:.35
   s.spell={x:m.x,y:m.y,r:k?165:80,v:v*(k?13:3.1)*(1+Math.min(.9,(s.mana||0)/230)),at:t+delay,delay}
   s.instant=false;s.mana=0
   if(!delay)impactV(h,a,s)
  }
  s.mana=(s.mana||0)+costV(h,k)
  break
 case 7:
  if(!k)s.jet={dx:m.x-h.x,dy:m.y-h.y,next:t,end:t+2,v}
  if(k===1)s.wall={x:m.x,y:m.y,vertical:Math.abs(m.x-h.x)>=Math.abs(m.y-h.y),end:t+5*amp}
  if(k===2)for(const b of a.m)if(b.hp>0&&b.iceV>t){if(b.lock===b.iceV)b.lock=0;b.iceV=0;b.chill=0;dealV(a,h,h,b,v*6.5,'snow')}
  if(k===3)for(const b of a.m)if(!b.g)coldV(b,3)
  break
 case 8:
  if(k===1){const list=s.rods??=[];list.push({x:m.x,y:m.y,end:t+18*amp});if(list.length>3)list.shift()}
  else if(k===2)s.cell=t+8*amp
  else lightningV(h,a,m,v*(k?4:2.2),k?50:6+Math.floor(a.m.length/25))
  break
 case 10:
  if(!k){const b=a.h.filter(z=>!z.dead).sort((x,y)=>x.hp/x.H-y.hp/y.H)[0];healV(h,a,b,b.H*.21*amp)}
  if(k===1)s.bless=t+8*amp
  if(k===2)s.share=t+8*amp
  if(k===3){s.angel=t+10;s.pulse=t;s.grace=amp}
  break
 }
}
function secondTickV(h,a,s,dt){
 if(s.copies){
  s.copies=s.copies.filter(o=>o.end>t)
  const taken=new Set()
  for(const o of s.copies){
   const b=nearest(o,a.m.filter(z=>!taken.has(z)&&d(z,h)<355))||nearest(h,a.m)
   if(!b||d(b,h)>355){move(o,h.x-o.x,h.y-o.y,dt*200);continue}
   taken.add(b);o.flip=b.x<o.x
   if(d(o,b)>48)move(o,b.x-o.x,b.y-o.y,dt*230)
   else if(o.at<=t){o.at=t+.8;dealV(a,h,o,b,h.atk*o.power)}
  }
 }
 if(h.id===2)s.energy=Math.min(100,(s.energy||0)+Math.min(350*dt,d(s,h))*(s.focusMove>t?1.2:.4))
 if(s.channel>t){
  if(Math.hypot(h.x-s.cx,h.y-s.cy)>3)s.channel=0
  else h.mp=Math.min(h.M,h.mp+dt*h.M*.18*s.rest)
 }
 if(s.spell&&s.spell.at<=t)impactV(h,a,s)
 const j=s.jet
 if(j&&j.end>t&&j.next<=t){
  j.next=t+.37
  for(const b of a.m)if(b.hp>0&&arcV(h,{x:h.x+j.dx,y:h.y+j.dy},b,215,.78)){coldV(b,1);dealV(a,h,h,b,j.v*.42,'snow')}
 }
 if(h.id===10){
  if(s.angel>t&&s.pulse<=t){s.pulse=t+1;for(const b of a.h)healV(h,a,b,b.H*.038*s.grace)}
  if(s.light>0&&!(s.fire>t)){
   const b=nearest(h,a.m)
   if(b&&d(h,b)<360){
    const value=Math.min(h.atk*3,s.light);s.light-=value;s.fire=t+.22
    trace53(h,h,b,'star');(b.echoes??=[]).push({at:t+d(b,h)/550,h,v:value})
   }
  }
 }
}
function blockV(m,oldX,oldY,wall){
 if(!wall||m.g===3)return
 const axis=wall.vertical?'x':'y',other=wall.vertical?'y':'x'
 if(Math.abs(m[other]-wall[other])>88||Math.abs(m[axis]-wall[axis])>11)return
 m[axis]=cap(wall[axis]+((wall.vertical?oldX:oldY)<wall[axis]?-11:11),wall.vertical?36:103,wall.vertical?1164:514)
}

// Alpha 3: keep all persistent actor state serializable for the room server.
const beastV=[
 {name:'송곳니',type:'blink',desc:'적에게 뛰어들어 체력 흡수'},
 {name:'야수질주',type:'dash',desc:'전방을 가르며 돌파'},
 {name:'포효',type:'ring',desc:'주변 적을 밀치고 기절'},
 book53[17][3]
]
function skillV(h,k){
 if(h.id===24&&k===2&&h.v2?.mount>t)return {name:'거치 해제',type:'self',desc:'다시 이동 가능'}
 return h.id===17&&h.v2?.fused>t?beastV[k]:book53[h.id][k]}
function thresholdV(h){const s=stateV(h);return s.verdict>t?.55:.15+Math.min(.20,(h.lv[2]||0)*.04)}
function finishV(h,a,b){
 if(b.hp>0&&!b.g&&b.hp<=b.H*thresholdV(h))dealV(a,h,h,b,b.hp*5)
}
function behindV(h,b){
 trace53(h,h,b);h.x=cap(b.x+(b.left?1:-1)*24,36,1164);h.y=b.y;h.goal=null;h.flip=h.x>b.x
}
function recruitV(h,bow,power,life=0){
 const list=stateV(h).army??=[]
 if(list.filter(o=>!!o.end===!!life).length>=12)return
 const ang=list.length*2.4
 list.push({bow,power,end:life?t+life:0,at:t+.15,x:cap(h.x+34*Math.cos(ang),36,1164),y:cap(h.y+34*Math.sin(ang),103,514)})
}
function poisonV(h,b,n,depth=2){
 const long=stateV(h).venom>t
 b.toxV={depth,count:Math.min(long?7:4,n+(b.toxV?.end>t?b.toxV.count:0)),end:t+(long?8:5),at:t+.5}
}
function spreadV(a,h,m){
 const q=m.toxV
 if(!q||q.depth<=0||q.end<t)return
 const candidates=a.m.filter(b=>b.hp>0&&!(b.toxV?.end>t)&&d(b,m)<155)
 candidates.sort((x,y)=>d(m,x)-d(m,y))
 for(const b of candidates.slice(0,stateV(h).plague>t?4:1)){
  trace53(h,m,b,'toxin');poisonV(h,b,Math.min(3,q.count),q.depth-1)
 }
}
function slainV(a,h,m){
 if(h.id===33&&m.coinV>t)h.gold+=65
 if(m.bombV?.length){
  const owner=a.h.find(z=>z.id===25&&!z.dead&&z.v2?.pass>t)
  if(owner){
   const b=nearest(m,a.m)
   if(b&&d(m,b)<225){b.bombV=[...(b.bombV||[]),...m.bombV].slice(-8);trace53(owner,m,b,'wolf')}
  }
  m.bombV=[]
 }
 if(!h.dead){
  if(h.id===12){
   if(m.markV>t)h.mp=Math.min(h.M,h.mp+45)
   const b=nearest(h,a.m)
   if(b&&d(b,h)<205)behindV(h,b)
  }
  if(h.id===21)corpseV(h,m)
  if(h.id===23)stateV(h).souls=Math.min(100,(h.v2.souls||0)+1)
  if(h.id===15&&(h.kill+1)%12===0)recruitV(h,false,.42)
 }
 if(m.toxV){
  const owner=a.h.find(z=>z.id===14&&!z.dead)
  if(owner)spreadV(a,owner,m)
 }
}
function rideV(h,a,s,dist,charged){
 if(dist<.01){s.miles=0;return}
 s.miles=Math.min(320,(s.miles||0)+dist)
 const power=(.68+s.miles/240)*(s.plate>t?1.6:1)*(charged?2:1)
 for(const b of a.m){
  if(b.hp<=0||b.struckV>t||(!between54(b,s,h,33)&&d(b,h)>33))continue
  b.struckV=t+.6
  dealV(a,h,h,b,h.atk*power)
  if(s.rush>t)move(b,b.x-h.x,b.y-h.y,70)
 }
}
function dashV(h,m,length){
 const D=d(h,m)
 const dx=D?(m.x-h.x)/D:h.flip?-1:1,dy=D?(m.y-h.y)/D:0
 move(h,dx*length,dy*length,length)
}
function thirdCastV(h,a,k,m,v,amp){
 const s=stateV(h)
 switch(h.id){
 case 11:
  if(!k){
   s.x=h.x;s.y=h.y;dashV(h,m,205);h.goal=null
   rideV(h,a,s,d(s,h),true);trace53(h,s,h);s.x=h.x;s.y=h.y
  }
  if(k===1){s.accelStart=t;s.boost=t+6*amp}
  if(k===2)s.plate=t+7*amp
  if(k===3)s.rush=t+10*amp
  break
 case 12:
  if(!k){behindV(h,m);dealV(a,h,h,m,5*v)}
  if(k===1)s.hidden=t+3*amp
  if(k===2){m.markV=t+7;m.weak=t+7;dealV(a,h,h,m,v*2.5)}
  if(k===3){s.dance=t+7;s.nextDance=t;s.blade=v}
  break
 case 13:
  if(!k){dealV(a,h,h,m,2*v+Math.min(v*4,m.H*.3));finishV(h,a,m)}
  if(k===1){m.lock=t+(m.g===3?.6:3*amp);m.weak=t+5*amp;dealV(a,h,h,m,v*1.8);finishV(h,a,m)}
  if(k===2)for(const b of a.m)if(d(h,b)<175)finishV(h,a,b)
  if(k===3)s.verdict=t+8
  break
 case 14:
  if(!k){poisonV(h,m,3);dealV(a,h,h,m,2*v,'toxin')}
  if(k===1){s.venom=t+10*amp;for(const b of a.m)if(b.toxV?.end>t)b.toxV.end=Math.max(t+8,b.toxV.end)}
  if(k===2){
   const doses=a.m.filter(b=>b.hp>0&&b.toxV?.end>t)
   for(const b of doses){
    const q=b.toxV
    dealV(a,h,h,b,v*.34*q.count*(q.end-t),'toxin')
    delete b.toxV
   }
  }
  if(k===3)s.plague=t+10*amp
  break
 case 15:
  if(k<2)for(let i=0;i<2;i++)recruitV(h,k===1,(k?.36:.49)*amp)
  if(k===2)s.orders=t+8*amp
  if(k===3)for(const o of s.army.filter(z=>!z.end))recruitV(h,o.bow,o.power,10*amp)
  break
 case 17:
  if(s.fused>t){
   if(!k){behindV(h,m);const before=m.hp;dealV(a,h,h,m,v*5,'wolf');h.hp=Math.min(h.H,h.hp+(before-Math.max(0,m.hp))*.25)}
   if(k===1){pierceV(a,h,h,m,158,36,4*v);dashV(h,m,158);h.goal=null}
   if(k===2)for(const b of a.m)if(b.hp>0&&d(h,b)<110){move(b,b.x-h.x,b.y-h.y,68);b.lock=t+(b.g===3?.4:2);dealV(a,h,h,b,v*3)}
   return
  }
  if(!k)s.wolf={x:h.x,y:h.y,at:t,power:amp}
  if(k===1){
   const o=s.wolf,x=h.x,y=h.y;trace53(h,h,o,'wolf');h.x=o.x;h.y=o.y;o.x=x;o.y=y;h.goal=null
  }
  if(k===2){for(const b of a.m)b.fetchV=0;m.fetchV=t+3;s.fetchPower=v}
  if(k===3){s.fused=t+12*amp;for(let i=0;i<3;i++)h.cd[i]=t;for(const b of a.m)b.fetchV=0}
 }
}
function thirdTickV(h,a,s,dt){
 if(h.id===11){const dist=d(h,s);if(dist/dt>120)rideV(h,a,s,dist,dist>dt*205);else s.miles=0}
 if(h.id===12&&s.dance>t&&s.nextDance<=t){
  const b=nearest(h,a.m)
  if(b&&d(h,b)<250){behindV(h,b);dealV(a,h,h,b,s.blade*2.15);s.nextDance=t+.27}
 }
 if(h.id===14)for(const b of a.m){
  const q=b.toxV
  if(!q||b.hp<=0)continue
  if(q.end<t){delete b.toxV;continue}
  if(q.at<=t){q.at=t+.5;dealV(a,h,h,b,h.atk*.17*q.count,'toxin')}
 }
 if(s.army){
  s.army=s.army.filter(o=>!o.end||o.end>t)
  const focus=a.m.find(b=>b.hp>0&&b.focusV>t)
  for(let i=0;i<s.army.length;i++){
   const o=s.army[i]
   for(let j=0;j<i;j++){
    const mate=s.army[j],gap=d(o,mate)
    if(gap<20)move(o,o.x-mate.x||.01,o.y-mate.y||.01,Math.min(20-gap,dt*80))
   }
   const b=focus||nearest(o,a.m)
   if(!b||d(b,h)>360){move(o,h.x-o.x,h.y-o.y,dt*175);continue}
   o.flip=b.x<o.x
   if(d(o,b)>(o.bow?165:35))move(o,b.x-o.x,b.y-o.y,dt*178)
   else if(o.at<=t){o.at=t+(s.orders>t?.48:.93);dealV(a,h,o,b,h.atk*o.power,o.bow?'star':'hit')}
  }
 }
 if(s.wolf){
  const o=s.wolf
  if(s.fused>t){o.x=h.x;o.y=h.y;return}
  const b=a.m.find(z=>z.hp>0&&z.fetchV>t)||nearest(o,a.m)
  if(!b||d(b,h)>365){move(o,h.x-o.x,h.y-o.y,dt*245);return}
  o.flip=b.x<o.x
  if(d(o,b)>28)move(o,b.x-o.x,b.y-o.y,dt*276)
  else if(b.fetchV>t){
   b.fetchV=0
   if(b.g!==3){move(b,h.x-b.x,h.y-b.y,Math.max(0,d(b,h)-28));o.x=b.x;o.y=b.y}
   dealV(a,h,o,b,s.fetchPower*3.3,'wolf')
  }else if(o.at<=t){
   o.at=t+(d(h,o)<95?.42:.64);o.bite=t;dealV(a,h,o,b,h.atk*o.power,'wolf')
  }
 }
}
function rideSpeedV(h){
 const s=h.v2
 if(h.id===31)return [1,.94,1.55,1.28,1.55][formV(h)]
 if(h.id!==11||!s)return 1
 return s.rush>t?2.25:s.boost>t?1.2+Math.min(.7,(t-s.accelStart)*.27):1
}

// Alpha 4. Temporary health bonuses are tracked separately from level and item gains.
function sizeV(h){
 const s=h.v2||{}
 return Math.min(2.2,1+.12*Math.floor((h.kill+(s.feast||0))/20))*(s.giant>t?1.45:1)
}
function expireHealthV(h,death=false){
 const s=h.v2
 if(!s?.health)return
 for(const [key,o] of Object.entries(s.health))if(death||o.end<=t){
  h.H-=o.value;h.hp=Math.min(h.hp,h.H);delete s.health[key]
 }
}
function bonusHealthV(h,key,value,seconds){
 const s=stateV(h),pool=s.health??={}
 const gain=value-(pool[key]?.value||0)
 h.H+=gain;h.hp=Math.min(h.H,h.hp+Math.max(0,gain))
 pool[key]={value,end:t+seconds}
}
function woundV(h,damage){
 const s=h.v2
 if(s?.barrier>0){
  const absorbed=Math.min(damage,s.barrier)
  s.barrier-=absorbed;damage-=absorbed
 }
 h.hp-=damage
 if(h.id!==18||h.hp>0)return
 if(s?.immortal>t)h.hp=1
 else if(s?.survive>t){s.survive=0;h.hp=1;h.safe=t+.8}
}
function drainV(h,damage){
 const s=stateV(h),gain=damage*(.1+(s.thirst>t?.24:0)+(s.queen>t?.18:0))
 if(s.bank>t)s.barrier=Math.min(.42*h.H,(s.barrier||0)+Math.max(0,h.hp+gain-h.H))
 h.hp=Math.min(h.H,h.hp+gain)
}
function corpseV(h,m){
 const list=stateV(h).corpses??=[]
 list.push({x:m.x,y:m.y,end:t+8})
 if(list.length>40)list.shift()
}
function markNetworkV(a,m,count){
 const list=a.m.filter(o=>o.hp>0).sort((x,y)=>d(m,x)-d(m,y))
 for(const [i,b] of list.entries())b.linkV=i<count?t+10:0
}
function shareDamageV(a,m,amount){
 if(!(m.linkV>t))return
 const owner=a.h.find(h=>h.id===22&&!h.dead)
 if(!owner)return
 const s=stateV(owner),targets=a.m.filter(b=>b!==m&&b.hp>0&&b.linkV>t)
 const v=amount*(s.amp>t?.58:.30)
 for(const b of targets){
  trace53(owner,m,b,'ghost')
  hit(a,owner,b,v,true)
 }
}
function fourthBasicV(h,a,m,v){
 const s=stateV(h)
 switch(h.id){
 case 18:{
  const rage=2-h.hp/h.H
  h.aa=t+(h.aa-t)/(rage*(s.frenzy>t?1.65:1))
  dealV(a,h,h,m,v*rage*(s.paid>t?1.65:1));break}
 case 19:{
  const hp=m.hp
  dealV(a,h,h,m,v+h.H*.024)
  drainV(h,hp-Math.max(0,m.hp));break}
 case 20:
  for(const b of a.m)if(b.hp>0&&d(b,m)<reachV(h)*.7)dealV(a,h,h,b,v*1.1)
  break
 case 21:dealV(a,h,h,m,v*1.45,'ghost');break
 case 22:
  if(!(m.linkV>t)&&a.m.filter(b=>b.linkV>t&&b.hp>0).length<6)m.linkV=t+5
  dealV(a,h,h,m,v*1.18,'ghost');break
 case 23:
  (m.echoes??=[]).push({at:t+d(m,h)/490,h,v:v*1.52*(s.hoard>t?1+(s.souls||0)*.022:1)})
  trace53(h,h,m,'ghost');break
 }
}
function canFourthV(h,a,k){
 const s=h.v2||{}
 if(h.id===18&&!k)return h.hp>1
 if(h.id===20&&k===1)return a.m.some(b=>b.hp>0&&!b.g&&d(h,b)<=range53(h,k))
 if(h.id===21){
  if(k===2)return s.bones?.some(b=>b.end>t)
  return s.corpses?.some(b=>b.end>t)&&(k===1||!(s.bones?.length>=15))
 }
 if(h.id===22&&k===2)return a.m.some(b=>b.hp>0&&b.linkV>t&&d(h,b)<=range53(h,k))
 if(h.id===23)return (s.souls||0)>=(k<2?5:1)&&(k===1||k===2||a.m.some(b=>b.hp>0))
 return true
}
function fourthCastV(h,a,k,m,v,amp){
 const s=stateV(h)
 switch(h.id){
 case 18:
  if(!k){h.hp=Math.max(1,h.hp*.75);s.paid=t+8*amp}
  if(k===1){s.frenzy=t+6*amp;h.sprint=s.frenzy}
  if(k===2)s.survive=t+12*amp
  if(k===3)s.immortal=t+6
  break
 case 19:
  if(!k)s.thirst=t+6*amp
  if(k===1){
   const hp=m.hp;dealV(a,h,h,m,3.8*v,'wolf')
   const amount=hp-Math.max(m.hp,0)
   bonusHealthV(h,'steal',Math.ceil(Math.min(h.H*.2,amount)),10);drainV(h,amount)
  }
  if(k===2)s.bank=t+10*amp
  if(k===3){
   s.queen=t+12
   const base=h.H-Object.values(s.health||{}).reduce((n,o)=>n+o.value,0)
   bonusHealthV(h,'queen',Math.round(base*.45*amp),12)
  }
  break
 case 20:
  if(!k)for(const b of a.m){if(b.hp>0&&d(h,b)<=reachV(h)*1.2)dealV(a,h,h,b,2.35*v*sizeV(h))}
  if(k===1&&m.hp>0&&!m.g&&dealV(a,h,h,m,5*m.hp))s.feast=(s.feast||0)+5
  if(k===2){s.hide=t+8*amp}
  if(k===3)s.giant=t+10*amp
  break
 case 21:{
  const bones=s.bones??=[]
  s.corpses=(s.corpses||[]).filter(o=>o.end>t)
  if(k===2){bones.shift();s.barrier=Math.min(h.H*.65,(s.barrier||0)+h.H*.26*amp);break}
  if(k===1){
   const remains=s.corpses.splice(0)
   for(const o of remains){
    trace53(h,o,o,'pop')
    for(const b of a.m)if(b.hp>0&&d(o,b)<85)dealV(a,h,o,b,2.65*v,'ghost')
   }
   break
  }
  for(const o of s.corpses.splice(0,k===3?15-bones.length:1))
   bones.push({x:o.x,y:o.y,at:t+.15,end:t+20,power:amp})
  break}
 case 22:
  if(k===0||k===3)markNetworkV(a,m,k?25:6)
  if(k===1)s.amp=t+8*amp
  if(k===2)dealV(a,h,h,m,7*v,'ghost')
  break
 case 23:
  if(k===1){
   s.souls-=5;h.hp=Math.min(h.H,h.hp+h.H*.23*amp);h.mp=Math.min(h.M,h.mp+h.M*.32*amp)
  }else if(k===2)s.hoard=t+10*amp
  else{
   const n=k===3?s.souls:5;s.souls-=n
   const queue=s.volley??=[]
   for(let i=0;i<n;i++)queue.push(v*(k===3?1.55:1.35))
   s.nextSoul=t
  }
  break
 }
}
function fourthTickV(h,a,s,dt){
 if(h.id===19)expireHealthV(h)
 if(h.id===20&&s.giant>t&&d(h,s)>.2){
  for(const b of a.m)if(b.hp>0&&d(h,b)<40*sizeV(h)&&!(b.footV>t)){
   b.footV=t+.6;dealV(a,h,h,b,h.atk*1.75)
  }
 }
 if(h.id===21){
  if(s.corpses)s.corpses=s.corpses.filter(o=>o.end>t)
  if(s.bones){
   s.bones=s.bones.filter(o=>o.end>t)
   for(const o of s.bones){
    const b=nearest(o,a.m)
    if(!b||d(h,b)>390){move(o,h.x-o.x,h.y-o.y,dt*195);continue}
    o.flip=b.x<o.x
    if(d(o,b)>33)move(o,b.x-o.x,b.y-o.y,dt*200)
    else if(o.at<=t){o.at=t+.85;dealV(a,h,o,b,h.atk*.54*o.power,'ghost')}
   }
  }
 }
 if(h.id===23&&s.volley?.length&&s.nextSoul<=t){
  const pool=a.m.filter(b=>b.hp>0).sort((x,y)=>d(h,x)-d(h,y))
  if(pool.length){
   const b=pool[s.volley.length%Math.min(12,pool.length)]
   s.nextSoul=t+.04;dealV(a,h,h,b,s.volley.shift(),'ghost')
  }
 }
}

// Alpha 5. Cooldowns and aim timing use the same simulation clock in both modes.
function chargingV(h){return h.id===28&&h.v2?.charging!=null&&t-h.v2.charging<5}
function chargeV(h){return chargingV(h)?cap((t-h.v2.charging)/2,0,1):0}
function beginChargeV(h){
 if(h.id===28&&!h.dead&&h.cd[0]<=t&&!chargingV(h)&&h.mp>=costV(h,0))stateV(h).charging=t
}
function rootedV(h){
 const s=h.v2
 return h.id===24&&s?.mount>t||chargingV(h)&&!(s.flow>t)
}
function fifthRangeV(h,k){
 if(h.id===34&&!k)return 230
 if(h.id===28&&!k)return 180+280*chargeV(h)
 if(h.id===29)return [115,360,85,470][k]
 if(h.id===26)return 255
 if(h.id===27&&k===1)return 110
}
function closestTowerV(s,m){
 return (s.towers||[]).filter(o=>d(o,m)<38).sort((x,y)=>d(x,m)-d(y,m))[0]
}
function aimFifthV(h,a,k,manual){
 if(h.id===30&&(k===1||k===2)){
  const plants=(h.v2?.garden||[]).filter(o=>o.end>t)
  const aim=point53(h,k,manual||plants.at(-1)||h)
  return plants.some(o=>d(o,aim)<=140)?aim:null
 }
 const s=h.v2||{}
 if(h.id===26&&k<3){
  // A tap only places a free tower. Dragging onto a tower explicitly buys an upgrade.
  const auto=k===2?(s.towers||[]).slice().sort((x,y)=>d(x,h)-d(y,h))[0]:
   [[-65,0],[65,0],[0,-65],[0,65],[-65,-65],[65,65],[-65,65],[65,-65]]
   .map(([dx,dy])=>point53(h,k,{x:h.x+dx,y:h.y+dy})).find(z=>!closestTowerV(s,z))
  const o=point53(h,k,manual||auto||h),tower=closestTowerV(s,o)
  if(k===2)return tower||null
  if(tower){
   if(!manual)return null
   if(tower.kind!==k||tower.level>=3||h.gold<tower.level*500)return null
   return tower
  }
  const count=(s.towers?.length||0)+(s.reserve?.length||0)
  return count<5||s.reserve?.some(o=>o.kind===k)?o:null
 }
 if(h.id===29){
  const held=a.m.find(b=>b.hp>0&&b.heldV)
  if(!k)return nearest(manual||h,a.m.filter(b=>b.hp>0&&!b.g&&d(h,b)<=115))
  if(k===1||k===3){
   const other=a.m.filter(b=>b!==held&&b.hp>0)
   const point=manual&&manual!==held?manual:nearest(h,other)
   return point||{x:h.x+(h.flip?-1:1)*100,y:h.y}
  }
 }
}
function fifthReadyV(h,a,k){
 const s=h.v2||{}
 if(h.id===25&&!k)return a.m.some(b=>b.hp>0&&b.bombV?.length)
 if(h.id===26&&k===3)return !!s.towers?.length
 if(h.id===27&&k===3)return s.combo>0&&a.m.some(b=>b.hp>0&&d(b,h)<185)
 if(h.id===28&&k===3)return s.ki>0
 if(h.id===29){
  const held=a.m.some(b=>b.hp>0&&b.heldV)
  if(!k)return !held
  if(k===3)return held||a.m.some(b=>b.hp>0&&b.g!==3&&d(h,b)<175)
  return held
 }
 return true
}
function attachV(b,v,delay=0,child=false){
 const list=b.bombV??=[]
 if(list.length>=8)list.shift()
 list.push({v,born:t,at:delay?t+delay:0,child})
}
function popV(a,h,b,bombs){
 if(!bombs.length)return
 const s=stateV(h)
 const value=bombs.reduce((sum,o)=>sum+o.v*(1+.24*Math.min(5,t-o.born)),0)
 trace53(h,b,b,'pop')
 for(const z of a.m)if(z.hp>0&&d(z,b)<(bombs.some(o=>o.at&&!o.child)?95:68)){
  dealV(a,h,b,z,value*(z===b?1:.6),'wolf')
  if(z.hp>0&&s.chain>t&&bombs.some(o=>!o.child)&&!z.bombV?.some(o=>o.child))attachV(z,h.atk*1.3,.6,true)
 }
}
function comboV(s,n=1){
 s.combo=Math.min(100,(s.untilCombo>t?s.combo:0)+n)
 s.untilCombo=t+(s.breathe>t?5:2)
}
function fifthBasicV(h,a,m,v){
 const s=stateV(h)
 switch(h.id){
 case 24:{
  if(s.over>t){h.aa=s.over;return}
  const rate=s.infinite>t?5:Math.min(5,2+(t-s.still)*.65)
  h.aa=t+(h.aa-t)/rate
  const power=v*.49*(s.mount>t?1.55:1)
  if(s.armor>t)pierceV(a,h,h,m,reachV(h)+75,15,power*1.15,4)
  else dealV(a,h,h,m,power)
  if(!(s.infinite>t)){
   s.heat=Math.min(100,s.heat+10)
   if(s.heat>=100){s.over=t+1.6;h.aa=s.over}
  }
  break}
 case 25:attachV(m,v*1.8);trace53(h,h,m,'wolf');break
 case 26:{
  const o=closestTowerV(s,h)
  if(o)o.at-=.35
  dealV(a,h,h,m,v*1.2);break}
 case 27:
  h.aa=t+(h.aa-t)*.5;comboV(s)
  dealV(a,h,h,m,v*(.65+Math.min(40,s.combo)*.026));break
 case 28:s.ki=Math.min(10,(s.ki||0)+1);dealV(a,h,h,m,v*1.1,'snow');break
 case 29:
  if(m.heldV||m.flightV)return
  if(m.g!==3)move(m,m.x-h.x,m.y-h.y,38)
  dealV(a,h,h,m,v)
  for(const b of a.m)if(b!==m&&b.hp>0&&d(b,m)<26)dealV(a,h,m,b,v*.8)
  break
 }
}
function fifthCastV(h,a,k,m,v,amp){
 const s=stateV(h)
 switch(h.id){
 case 24:
  if(!k||k===3){s.heat=0;s.over=0;h.aa=t}
  if(k===1)s.armor=t+7*amp
  if(k===2){
   if(s.mount>t){s.mount=0;h.cd[2]=t+8;h.lastCD[2]=8}
   else{s.mount=t+6*amp;h.goal=null;h.cd[2]=t+.35;h.lastCD[2]=.35}
  }
  if(k===3)s.infinite=t+10*amp
  break
 case 25:
  if(!k){
   const targets=a.m.filter(b=>b.hp>0&&b.bombV?.length).map(b=>[b,b.bombV.splice(0)])
   for(const [b,list] of targets)popV(a,h,b,list.map(o=>({...o,v:o.v*amp})))
  }
  if(k===1)attachV(m,v*3.6,3)
  if(k===2)s.pass=t+10*amp
  if(k===3)s.chain=t+10*amp
  break
 case 26:{
  const towers=s.towers??=[],reserve=s.reserve??=[]
  if(k===3){s.boostTower=t+10*amp;break}
  if(k===2){
   towers.splice(towers.indexOf(m),1);reserve.push(m);h.cd[m.kind]=t
   break
  }
  if(towers.includes(m)){
   h.gold-=m.level*500;m.level++;m.at=t;trace53(h,h,m,'star')
  }else{
   const i=reserve.findIndex(o=>o.kind===k)
   const tower=i<0?{kind:k,level:1}:reserve.splice(i,1)[0]
   towers.push({...tower,x:m.x,y:m.y,at:t+.15})
  }
  break}
 case 27:
  if(!k){move(h,m.x-h.x,m.y-h.y,Math.max(0,d(h,m)-27));h.goal=null;comboV(s);dealV(a,h,h,m,v*2.5)}
  if(k===1){for(const z of a.m)z.fistV=false;m.fistV=true;s.flurry={n:8,v:v*.77,at:t}}
  if(k===2){s.breathe=t+10*amp;if(s.combo)s.untilCombo=t+5}
  if(k===3){s.finisher={n:s.combo,v:v*.94,at:t};s.combo=0}
  break
 case 28:
  if(!k){
   const q=chargeV(h);s.charging=null
   pierceV(a,h,h,m,180+280*q,15+46*q,v*(1.65+4.85*q))
  }
  if(k===1)s.ki=Math.min(10,(s.ki||0)+5)
  if(k===2)s.flow=t+8*amp
  if(k===3){
   s.orb={x:h.x,y:h.y,tx:m.x,ty:m.y,r:55+s.ki*10,power:v*(2+s.ki*1.25)}
   s.ki=0
  }
  break
 case 29:{
  let b=a.m.find(z=>z.hp>0&&z.heldV)
  if(!k){m.heldV=true;s.hold=t+8;s.spin=0;break}
  if(k===2){s.spin=t+3;s.hold=Math.max(s.hold,s.spin+.4);s.spinPower=v;break}
  if(!b)b=nearest(h,a.m.filter(z=>z.hp>0&&z.g!==3&&d(h,z)<175))
  if(!b)break
  const len=d(h,m),dx=len?(m.x-h.x)/len:(h.flip?-1:1),dy=len?(m.y-h.y)/len:0
  b.heldV=false;b.x=h.x;b.y=h.y;s.hold=0;s.spin=0
  b.flightV={dx,dy,remain:k===3?470:360,power:v*(k===3?6:3.5),serial:++serial53,big:k===3}
  break}
 }
}
function fifthTickV(h,a,s,dt){
 if(h.id===24){
  s.heat=Math.max(0,s.heat-dt*(s.over>t?65:11))
  if(s.mount&&s.mount<=t){s.mount=0;h.cd[2]=t+8;h.lastCD[2]=8}
 }
 if(h.id===25)for(const b of a.m)if(b.hp>0&&b.bombV?.some(o=>o.at&&o.at<=t)){
  const bombs=b.bombV.filter(o=>o.at&&o.at<=t)
  b.bombV=b.bombV.filter(o=>!o.at||o.at>t)
  popV(a,h,b,bombs)
 }
 if(h.id===26)for(const o of s.towers||[]){
  if(o.at>t)continue
  const b=nearest(o,a.m)
  if(!b||d(b,o)>(o.kind?265:170))continue
  o.angle=Math.atan2(b.y-o.y,b.x-o.x)
  o.at=t+(o.kind?1.65:.46)/(s.boostTower>t?3:1)
  const v=h.atk*(1+.5*(o.level-1))*(1+.1*(h.lv[o.kind]-1))
  if(o.kind){
   trace53(h,o,b,'wolf');(b.echoes??=[]).push({at:t+d(o,b)/580,h,v:v*2.15})
  }else dealV(a,h,o,b,v*.52,'star')
 }
 if(h.id===27){
  if(s.untilCombo<=t)s.combo=0
  for(const key of ['flurry','finisher']){
   const f=s[key],ult=key==='finisher'
   if(!f||t<f.at)continue
   const b=ult?nearest(h,a.m):a.m.find(z=>z.hp>0&&z.fistV)
   if(!b||d(b,h)>(ult?185:125)){s[key]=null;continue}
   if(!ult)comboV(s)
   dealV(a,h,h,b,f.v,'wolf');f.at=t+(ult?.033:.085)
   if(!--f.n)s[key]=null
  }
 }
 if(h.id===28){
  if(s.charging!=null&&!chargingV(h))s.charging=null
  const o=s.orb
  if(o){
   const target={x:o.tx,y:o.ty};move(o,target.x-o.x,target.y-o.y,dt*320)
   if(d(o,target)<1){
    trace53(h,o,o,'pop')
    for(const b of a.m)if(b.hp>0&&d(b,o)<o.r)dealV(a,h,o,b,o.power,'snow')
    s.orb=null
   }
  }
 }
 if(h.id===29){
  const held=a.m.find(b=>b.heldV&&b.hp>0)
  if(!held)s.hold=0
  for(const b of a.m){
   if(b.hp<=0)continue
   if(b.heldV){
    if(s.hold<=t){b.heldV=false;continue}
    const spin=s.spin>t
    b.x=cap(h.x+(spin?Math.cos(t*10)*66:0),36,1164)
    b.y=cap(h.y+(spin?Math.sin(t*10)*66:-55),103,514)
    if(spin)for(const z of a.m)if(z!==b&&z.hp>0&&d(z,b)<39&&!(z.spentV>t)){
     z.spentV=t+.46;dealV(a,h,b,z,s.spinPower*1.6)
    }
   }
   const f=b.flightV
   if(!f)continue
   const length=Math.min(dt*620,f.remain),x=b.x,y=b.y
   move(b,f.dx*length,f.dy*length,length);f.remain-=length
   for(const z of a.m)if(z!==b&&z.hp>0&&z.struckBallV!==f.serial&&d(z,b)<(f.big?58:36)){
    z.struckBallV=f.serial;dealV(a,h,b,z,f.power)
    if(f.big&&z.g!==3)move(z,f.dx*80,f.dy*80,80)
   }
   if(f.remain<=0||Math.hypot(b.x-x,b.y-y)<.01){b.flightV=null;dealV(a,h,h,b,f.power)}
  }
 }
}

// Alpha 6. Each player owns their garden, trail, investment and bottles.
const formsV=['사람','곰','표범','독수리','키메라']
const brewsV=['화염','빙결','복제','거대화','마나','황금']
const shadesV=['#f76539','#5ec5ff','#c98aff','#ff9fb9','#7be3b9','#ffd45e']
function formV(h){const s=h.v2;return s?.chimera>t?4:s?.form||0}
function capitalV(h){return Math.min(20,Math.floor(h.gold/500))}
function growV(h,o,mouth){
 const list=stateV(h).garden??=[]
 if(list.length>=14){
  const i=list.findIndex(z=>!z.mouth)
  if(i<0&&!mouth)return
  list.splice(i<0?0:i,1)
 }
 list.push({x:o.x,y:o.y,mouth,ready:t+(mouth?2:4),end:t+22,at:t})
}
function brewV(s,grade,avoid=-1){
 const bag=s.bag??=[]
 if(bag.length>=6)return
 if(!grade){
  const roll=Math.random()+(s.luck||0)*.12
  grade=roll>.94?3:roll>.62?2:1
  s.luck=grade===1?(s.luck||0)+1:0
 }
 const n=Math.floor(Math.random()*(avoid<0?6:5))
 bag.push({kind:n>=avoid&&avoid>=0?n+1:n,grade,id:s.seq=(s.seq||0)+1})
}
function useBrewV(h,a,i,id){
 if(h.id!==35||h.dead||mode!=='play'||!Number.isInteger(i))return false
 const s=stateV(h),o=s.bag?.[i]
 if(!o||o.id!==id||s.drink>t)return false
 const n=o.grade
 s.bag.splice(i,1);s.drink=t+.35;s.lastBrew=o.kind;s.brewFlash=t+1
 switch(o.kind){
 case 0:for(const b of a.m)if(b.hp>0&&d(h,b)<160+25*n){b.owner=h;b.burn=t+4;dealV(a,h,h,b,h.atk*(1.5+n),'wolf')}break
 case 1:for(const b of a.m)if(b.hp>0&&d(h,b)<220+35*n)b.lock=Math.max(b.lock||0,t+(b.g===3?.5:1+n));break
 case 2:cloneV(h,n,7,.7);break
 case 3:s.large=t+4+2*n;break
 case 4:h.mp=Math.min(h.M,h.mp+h.M*.22*n);s.freeBrew=t+2*n;break
 case 5:h.gold+=125*n;break
 }
 return true
}
function sixthReadyV(h,a,k){
 const s=h.v2||{}
 switch(h.id){
 case 30:return !k||s.garden?.some(o=>o.end>t)
 case 31:return k===3||formV(h)!==k+1&&formV(h)!==4
 case 33:return k===1?h.gold>=500&&!s.invest:k===2?h.gold>=150:true
 case 35:{
  const n=s.bag?.length||0
  return [n<6,n>0,n>=2,n<=3][k]
 }
 default:return true
 }
}
function sixthBasicV(h,a,m,v){
 const s=stateV(h)
 switch(h.id){
 case 30:
  if(Math.random()<.25)growV(h,m,false)
  dealV(a,h,h,m,v,'heal');break
 case 31:{
  const f=formV(h)
  if(f===2||f===4)h.aa=t+(h.aa-t)/1.95
  if(f===3||f===4)trace53(h,h,m,'snow')
  dealV(a,h,h,m,v*[1,2.05,.9,1.3,2.05][f])
  break}
 case 32:
  if(m.g!==3)move(m,h.x-m.x,h.y-m.y,Math.min(42,Math.max(0,d(h,m)-38)))
  dealV(a,h,h,m,v,'heal');break
 case 33:dealV(a,h,h,m,v*(1+capitalV(h)*.06),'star');break
 case 34:
  s.pole=!s.pole
  setPoleV(m,s.pole?1:-1)
  dealV(a,h,h,m,v,m.poleV===1?'wolf':'snow');break
 case 35:resolveSkill(a,h,m,v*(s.large>t?2.1:1.16),['freeze','burn','mark','echo'][Math.floor(Math.random()*4)],m,0,0);break
 }
}
function setPoleV(b,sign){b.poleV=sign;b.magnetEndV=t+7}
function sixthCastV(h,a,k,m,v,amp){
 const s=stateV(h)
 switch(h.id){
 case 30:
  if(!k)growV(h,m,true)
  else for(const o of s.garden)if(k===3||d(o,m)<=140){
   if(k===1)o.ready-=3*amp
   if(k===2){o.fed=t+9*amp;o.end+=6}
   if(k===3){o.ready=t;o.tree=t+10*amp;o.end=Math.max(o.end,o.tree)}
   trace53(h,h,o,'heal')
  }
  break
 case 31:
  h.hp=Math.min(h.H,h.hp+h.H*.075*amp)
  if(k===3)s.chimera=t+12*amp
  else s.form=k+1
  break
 case 32:
  if(!k)h.sprint=t+5*amp
  if(k===1)s.scent=t+6*amp
  if(k===2)s.thornPoison=t+8*amp
  if(k===3){s.rose=t+12*amp;for(const o of s.path||[])o.end=Math.max(o.end,s.rose)}
  break
 case 33:
  if(!k){m.coinV=t+7;dealV(a,h,h,m,3*v*(1+capitalV(h)*.06),'star')}
  if(k===1){h.gold-=500;s.invest=t+12}
  if(k===2){
   h.gold-=150
   ;(s.hired??=[]).push({x:m.x,y:m.y,end:t+12*amp,at:t,g:0,left:m.left,r:m.r||0,born:t-1,side:a.side})
   m.hp=0
  }
  if(k===3){s.coins=8+capitalV(h);s.coinPower=v*1.45;s.coinAt=t}
  break
 case 34:
  if(k===3){s.magnet=t+8*amp;break}
  for(const b of a.m)if(b.hp>0&&(k?d(m,b)<=105:arcV(h,m,b,230,.65))){
   if(k===2&&!(b.magnetEndV>t))continue
   setPoleV(b,k===2?-b.poleV:k?-1:1)
   trace53(h,h,b,b.poleV===1?'wolf':'snow')
  }
  break
 case 35:
  if(!k)brewV(s)
  if(k===1){const o=s.bag.pop();brewV(s,o.grade,o.kind)}
  if(k===2){const [x,y]=s.bag.splice(-2);brewV(s,Math.min(3,1+Math.max(x.grade,y.grade)))}
  if(k===3)for(let i=0;i<3;i++)brewV(s,3)
  break
 }
}
function tickGardenV(h,a,s){
 s.garden=s.garden.filter(o=>o.end>t)
 for(const o of s.garden){
  if(o.ready>t||o.at>t)continue
  const b=nearest(o,a.m)
  if(!b||d(o,b)>(o.mouth?95:165)){o.at=t+.18;continue}
  o.at=t+(o.mouth?2.65:1.1)*(o.fed>t?.62:1)*(o.tree>t?.65:1)
  const bite=o.mouth&&!b.g
  dealV(a,h,o,b,bite?b.hp*5:h.atk*(o.mouth?1.5:.68)*(o.tree>t?2:1),'heal')
 }
}
function tickTrailV(h,a,s){
 const list=s.path??=[]
 if(d(s,h)>.1&&(!list.length||d(h,list.at(-1))>=15)){
  list.push({x:h.x,y:h.y,end:Math.max(t+5,s.rose||0)})
  if(list.length>230)list.shift()
 }
 if(s.pathAt>t)return
 s.pathAt=t+.16;s.path=list.filter(o=>o.end>t)
 for(const b of a.m)if(b.hp>0){
  if(s.scent>t&&d(b,h)<245&&b.g!==3)b.lureV=t+.4
  if(!(b.briarV>t)&&s.path.some(o=>Math.abs(o.x-b.x)<26&&d(o,b)<26)){
   b.briarV=t+.54
   if(s.thornPoison>t){b.burn=t+4;b.owner=h}
   hit(a,h,b,h.atk*1.15)
  }
 }
}
function tickPolesV(h,a,s){
 if(s.pairAt>t)return
 s.pairAt=t+.1
 const strong=s.magnet>t,neg=[]
 for(const b of a.m){
  if(!(b.magnetEndV>t))b.poleV=0
  if(b.hp>0&&b.poleV===-1)neg.push(b)
 }
 for(const b of a.m){
  if(!neg.length)break
  if(b.hp<=0||b.poleV!==1)continue
  const z=nearest(b,neg)
  if(!z||(!strong&&d(z,b)>245))continue
  neg.splice(neg.indexOf(z),1)
  const step=Math.min(d(z,b)*.5,strong?68:22),dx=z.x-b.x,dy=z.y-b.y
  if(b.g!==3)move(b,dx,dy,step)
  if(z.g!==3)move(z,-dx,-dy,step)
  trace53(h,b,z,'snow')
  if(d(z,b)<33){
   b.poleV=z.poleV=0;b.magnetEndV=z.magnetEndV=0
   for(const o of [b,z])dealV(a,h,o,o,h.atk*(strong?5.4:2.85),'pop')
  }
 }
}
function sixthTickV(h,a,s,dt){
 if(h.id===30&&s.garden)tickGardenV(h,a,s)
 if(h.id===32)tickTrailV(h,a,s)
 if(h.id===33){
  if(s.coins>0&&s.coinAt<=t){
   const b=nearest(h,a.m)
   if(b){s.coins--;s.coinAt=t+.08;dealV(a,h,h,b,s.coinPower,'star')}
  }
  if(s.hired){
   s.hired=s.hired.filter(o=>o.end>t)
   for(const o of s.hired){
    const b=nearest(o,a.m)
    if(!b)continue
    o.left=b.x<o.x
    if(d(o,b)>34)move(o,b.x-o.x,b.y-o.y,dt*185)
    else if(o.at<=t){o.at=t+.7;dealV(a,h,o,b,h.atk*.95,'star')}
   }
  }
 }
 if(h.id===34)tickPolesV(h,a,s)
 if(h.id===35&&s.bag?.length&&isCPU(h)&&!(s.autoAt>t)){
  s.autoAt=t+2.5;useBrewV(h,a,0,s.bag[0].id)
 }
}
