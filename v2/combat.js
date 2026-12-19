// Shared simulation. Never put actor references in a hero's replicated state.
const kitsV2={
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
function defV(h){return h.def*(h.v2?.iron>t?2:1)}
function reachV(h){
 const s=stateV(h)
 if(h.id===0)return 85*(1+.12*Math.floor(h.l/5))*(s.great>t?1.65:1)
 if(h.id===4)return s.post>t&&t-s.still>.45?390:280
 if(h.id===20)return 72+Math.min(85,Math.floor(h.kill/20)*9)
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
 case 1:strike(m,.68);(m.echoes??=[]).push({at:t+.14,h,v:v*.68});break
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
 case 7: m.coldV=(m.coldV||0)+1;if(m.coldV===3){m.lock=t+2;m.coldV=0}strike(m);break
 case 8:ricochetV(h,a,m,v*.81,3+Math.floor(a.m.length/25));break
 case 9:strike(m,1+defV(h)/55);break
 case 10:{strike(m);const b=nearest(h,a.h.filter(o=>o!==h&&!o.dead&&o.hp<o.H))||h;b.hp=Math.min(b.H,b.hp+v*.15);break}
 case 11:pierceV(a,h,h,m,104,14,v,3);break
 case 12:strike(m,(m.x-h.x)*(m.left?-1:1)>0?2:1);break
 case 13:{const b=weakest();if(!b.g&&b.hp<=.15*b.H)dealV(a,h,h,b,b.hp*5);else strike(b,1.35);break}
 case 14: m.owner=h;m.burn=t+5;m.poison54=2;strike(m,.88);break
 case 15:for(const o of h.pets53||[])if(!o.fixed)o.command=t+.5; m.focusV=t+1;strike(m,.8);break
 case 16:if(s.dragon)s.dragon.at-=.13;strike(m,s.dragon?.53:1);break
 case 17:strike(m,(h.pets53||[]).some(o=>d(o,m)<40)?1.9:1);break
 case 18:rate(2-h.hp/h.H);strike(m,2-h.hp/h.H);break
 case 19:{const damage=Math.min(m.hp,v+h.H*.024);dealV(a,h,h,m,v+h.H*.024);h.hp=Math.min(h.H,h.hp+.1*damage);break}
 case 20:for(const b of near(m,reachV(h)*.7))strike(b,1.1);break
 case 21:if(strike(m))pet53(h,'ghost',0,v*.52,1,4);break
 case 22:m.curseV=t+4;strike(m);for(const b of near(h,280).filter(b=>b!==m&&b.curseV>t).slice(0,5))strike(b,.4);break
 case 23:(m.echoes??=[]).push({at:t+d(m,h)/490,h,v:v*1.52});trace53(h,h,m,'ghost');break
 case 24:if(s.over>t){h.aa=s.over;break}rate(Math.min(5,2+(t-s.still)*.65));strike(m,.49);s.heat+=10;if(s.heat>=100){s.over=t+1.35;s.heat=0}break
 case 25:(m.echoes??=[]).push({at:t+1.25,h,v:v*1.8});trace53(h,h,m,'wolf');break
 case 26:strike(m,1.2);for(const o of h.pets53||[])if(o.fixed&&d(h,o)<100)o.at-=.45;break
 case 27:rate(2);s.combo=s.last>t-2?Math.min(25,s.combo+1):1;s.last=t;strike(m,.6+s.combo*.027);break
 case 28:s.ki=Math.min(10,(s.ki||0)+1);strike(m,1.1);break
 case 29:move(m,m.x-h.x,m.y-h.y,38);strike(m);for(const b of near(m,26))if(b!==m)strike(b,.8);break
 case 30:if(Math.random()<.22){pet53(h,'star',0,v*.55,1,5);Object.assign(h.pets53.at(-1),{fixed:115,x:m.x,y:m.y})}strike(m);break
 case 31:rate(h.drain>t?2:1);strike(m,h.drain>t?.85:1.33);break
 case 32:move(m,h.x-m.x,h.y-m.y,36);strike(m);break
 case 33:strike(m,1+Math.min(1.2,Math.floor(h.gold/500)*.06));break
 case 34:{s.pole=!s.pole;m.poleV=s.pole?1:-1;const b=nearest(m,near(m,180).filter(z=>z.poleV===-m.poleV));if(b){move(b,m.x-b.x,m.y-b.y,150);strike(b);strike(m,.7)}strike(m);break}
 case 35:resolveSkill(a,h,m,v*1.16,['freeze','burn','mark','echo'][Math.floor(Math.random()*4)],m,0,0);break
 }
}
function castV(h,a,k,m,v){
 const s=stateV(h),id=h.id,amp=1+.08*(h.lv[k]-1)
 if(!kitsV2[id])return cast54(h,a,k,m,v)
 effect(a,h,110,cols[k],m,k)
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
 if(d(s,h)>.05){s.still=t;s.x=h.x;s.y=h.y}
 if(s.shots.length)flyV(h,a,s,dt)
 if(h.id===24)s.heat=Math.max(0,s.heat-dt*11)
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
