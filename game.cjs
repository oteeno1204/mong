module.exports=function game(list){
let fxBus=null,departures=[],pops=[],chain,chainEnd,hurtEnd;function beep(){}function saveResult(){}
const names=['카일','릴리아','루나'],skills=[['회전베기','대지 가르기','전투 함성','검의 폭풍'],['다중 사격','바람 화살','집중 사격','화살비'],['화염구','불의 장벽','불길 확산','메테오']],cols=['#e98839','#359d77','#8e69ce','#d54b62'],places=[[110,154],[1070,165],[193,452],[1080,430]],shops=['대장장이','마법 상점','연금술사','흑마법사'],items=[
[['강철 대검','공격력 +24',750],['사냥 장갑','공격 속도 +25%',500],['수호 갑옷','생명력 +350 · 방어 +15',900]],
[['별의 지팡이','스킬 직접 피해 +28%',800],['마나 반지','매초 마나 +0.7%',400],['모래시계','스킬 대기 시간 −20%',1050]],
[['체력 물약','즉시 생명력 50% 회복',150],['마나 물약','즉시 마나 50% 회복',120],['광폭 물약','15초간 공격 속도 +60%',350]],
[['번식 주문서','상대편 토끼 15마리 추가',700],['광기의 저주','15초간 토끼 공격력 +50%',500],['강철의 저주','12초간 토끼 피해 감소 30%',800]]]
let mode='home',teams,p,t=0,score=[0,0],fx=[],buttons=[],shop=-1,notice='',until=0,joy=null,keys={},last=0,speed=1,won,audio,muted=false
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),cap=(x,l,h)=>Math.max(l,Math.min(h,x)),center={x:600,y:325}
function say(s){notice=s;until=t+2}
const jobs='검사 궁수 마법사 기사 암살자 소환사 광전사 사령술사 총잡이 무투가 드루이드 연금술사'.split(' ')
const heroes='카일 유진 하린 릴리아 로빈 미아 루나 엘리 제이드 레온 아리아 가렌 세라 카인 린 노아 아이린 루크 브록 프레야 타이탄 모르간 벨라 데릭 잭 루비 빅터 진 소연 무진 에린 펜릭 세실 피오나 오스카 멜리'.split(' ')
const spells='회전베기 쌍월참 꽃잎검 다중사격 빙결시위 불꽃살 화염구 눈송이 별똥불 방패진 성광진 철벽진 그림자참 서리날 독니 별의정령 눈꽃정령 불의정령 분노폭발 겨울도끼 용암망치 영혼수확 망각의눈 혼불 산탄 연막탄 폭렬탄 비룡권 빙화장 화염각 새싹무리 서리덩굴 장미가시 회복약 냉기약 폭발약'.split(' ')
const types=[0,1,2,0,0,2,0,2,1,0,2,2]
const talents=['주변을 크게 베어 공격','평타 최대 4마리 관통 · 넓은 부채꼴 사격','범위 피해와 화상','2초간 피해를 막음','체력 절반 이하 적에 2배 피해','정령이 4초간 주변 적을 공격','잃은 체력에 비례해 피해 증가','처치당 체력 2% 회복','피해 +35% · 평타 폭발','주변 적을 밀어냄','아군 전체 체력 4% 회복','내 마나 8 회복']
const kits=`대지가르기:push 전투함성:team 검의폭풍:burst
달빛흡인:pull 잔상보법:swift 쌍월난무:echo
낙화검기:mark 꽃잎장막:guard 만개:heal
바람화살:push 집중사격:swift 화살비:burst
덫화살:bind 매의눈:power 빙하비:freeze
불씨화살:burn 불꽃걸음:dash 유성우:echo
불의장벽:burn 불길확산:mark 메테오:burst
눈보라:slow 빙결감옥:bind 영구동토:freeze
뇌전구:echo 충전진:mana 천둥폭풍:pull
방패밀기:push 강철수비:guard 성채수호:shield
빛의창:mark 치유기도:heal 여명찬가:team
창끝포박:bind 선봉질주:dash 천군강림:burst
급소베기:execute 은신:guard 그림자춤:echo
갈고리:pull 질풍보:dash 참수:execute
독침:burn 흡혈술:drain 독무:mark
별소용돌이:pull 별의계약:spirit 별무리:echo
서리꽃:bind 정령의샘:heal 겨울숲:shield
화염덫:burn 야수의포효:team 야수행진:spirit
도끼회수:pull 광전태세:power 파괴의일격:rage
서리도끼:slow 피의계약:drain 빙하분쇄:freeze
망치충격:bind 불굴:guard 대지붕괴:push
영혼사슬:bind 망령소환:spirit 영혼흡수:drain
저주낙인:mark 생명전이:heal 망각의밤:execute
혼불폭발:burn 마력갈취:mana 황천문:pull
관통탄:mark 속사:swift 결투:execute
폭발탄:echo 과충전:power 융단폭격:burn
그물탄:bind 지휘명령:team 함포사격:push
철산고:push 기합:power 백열난타:echo
연화장:pull 운기조식:heal 얼음연꽃:freeze
점혈:bind 금강신체:guard 일격필살:execute
뿌리감옥:bind 숲의샘:mana 생명의나무:heal
곰의포효:push 야성:drain 맹수폭주:rage
가시덩굴:mark 봄의축복:team 꽃의성역:shield
점착폭탄:slow 재생약:heal 연쇄폭발:echo
자석탄:pull 증폭장치:power 강철폭풍:burst
수면가루:bind 별빛물약:mana 무지개빛:team`.split('\n').map(row=>row.split(' ').map(v=>v.split(':')))
const hints={push:'적을 밀어냄',pull:'적을 한곳에 모음',team:'아군 전체 기본 공격 강화 5초',burst:'피해 25% 증가',swift:'공격 속도 추가 상승 6초',echo:'0.4초 뒤 35% 추가 피해',mark:'4초간 받는 피해 25% 증가',guard:'자신 무적 2초',heal:'아군 전체 체력 8% 회복',bind:'이동과 공격 봉쇄 1.5초',power:'다음 스킬 피해 50% 증가',freeze:'이동과 공격 봉쇄 3초',burn:'5초간 지속 피해',dash:'이동 속도 60% 증가 5초',slow:'이동 속도 55% 감소 4초',mana:'아군 전체 마나 12% 회복',shield:'아군 전체 무적 3초',execute:'체력 절반 이하에 2배 피해',drain:'6초간 처치마다 체력 2% 회복',spirit:'정령이 7초간 자동 공격',rage:'잃은 체력에 따라 최대 2배 피해'}
const costTable=[[30,45,50,100],[30,40,55,110],[50,80,70,200]]
function titleOf(id,k){return k?kits[id][k-1][0]:spells[id]}
function grant(h,a,f){
 for(let o of a.h)if(!o.dead){
 if(f==='heal')o.hp=Math.min(o.H,o.hp+o.H*.08)
 if(f==='mana')o.mp=Math.min(o.M,o.mp+o.M*.12)
 if(f==='shield')o.safe=Math.max(o.safe||0,t+3)
 if(f==='team')o.buff=Math.max(o.buff||0,t+5)
 }
 if(f==='dash')h.sprint=t+5
 if(f==='guard')h.safe=Math.max(h.safe||0,t+2)
 if(f==='swift')h.fast=Math.max(h.fast||0,t+6)
 if(f==='power')h.prime=true
 if(f==='drain')h.drain=t+6
 if(f==='spirit'){h.spirit=t+7;h.pulse=t}
}
function resolveSkill(a,h,b,v,f,o,dx,dy){
 if(f==='push')move(b,dx,dy,70)
 if(f==='pull')move(b,o.x-b.x,o.y-b.y,92)
 if(f==='freeze'||f==='bind')b.lock=Math.max(b.lock||0,t+(f==='freeze'?3:1.5))
 if(f==='slow')b.chill=t+4
 if(f==='burn'){b.burn=t+5;b.owner=h}
 if(f==='execute'&&b.hp<=b.H*.5)v*=2
 if(f==='rage')v*=2-h.hp/h.H
 if(f==='burst')v*=1.25
 hit(a,h,b,v)
 if(f==='mark')b.weak=t+4
 if(f==='echo'&&b.hp>0)(b.echoes??=[]).push({at:t+.4,h,v:v*.35})
}

function special(h,a,b,v){
 let j=Math.floor(h.id/3),n=h.id%3
 if(n===1)b.chill=t+1.5
 if(j===4&&b.hp<=b.H*.5)v*=2
 if(j===6)v*=2-h.hp/h.H
 if(j===8)v*=1.35
 if(j===9)move(b,b.x-h.x,b.y-h.y,43)
 hit(a,h,b,v)
 if(n===2&&b.hp>0)hit(a,h,b,v*.25)
 if(j===7&&b.hp<=0)h.hp=Math.min(h.H,h.hp+h.H*.02)
}

function baseHP(id){return [1200,850,780,1150,1150,720,1150,720,920,1200,720,720][Math.floor(id/3)]}
function baseAttack(id){return [76,88,72,68,69,72,69,75,82,76,72,68][Math.floor(id/3)]}
function isGunner(h){return h.id>=24&&h.id<=26}
function hero(i){let hp=baseHP(i*3),mp=[320,350,650][i];return {id:i*3,i,x:440+i*160,y:i===1?394:312,hp,mp,H:hp,M:mp,atk:baseAttack(i*3),def:[15,6,4][i],gold:500,l:1,xp:0,kill:0,damage:0,deaths:0,dead:0,cd:[0,0,0,0],lv:[1,0,0,0],pts:0,aa:0,buff:0,has:new Set,fast:0}}
function start(i,id=i*3){scouting=false;departures=[];pops=[];chain=chainEnd=hurtEnd=0;t=0;mode='play';shop=-1;fx=[];joy=null;keys={};teams=[0,1].map(side=>({side,serial:0,h:[0,1,2].map(hero),m:[],q:0,acc:0,clock:null,armor:0,rage:0,ban:0,wind:0,next:40,order:1,ward:0,haste:0}));p=teams[0].h[i];p.id=id;p.hp=p.H=baseHP(id);p.atk=baseAttack(id);for(let a of teams)spawn(a,30);say('스킬 탭은 자동 조준  ·  길게 눌러 범위 확인')}
function rate(){return [4,5,8,11,14,17,20,23,26,29,32,35][Math.floor(t/60)]||38+5*(Math.floor(t/60)-12)}
function tier(num){return num%120===0?3:num%40===0?2:num%12===0?1:0}
function monsterHP(base,g){return Math.round(base*[420,650,1100,2500][g]/240)}
function spawn(a,n){
 let k=Math.min(15,Math.floor(t/60)),base=Math.round([240,280,345,420,500,590,690,800,920,1050,1200,1380,1580,1800,2060,2360][k])
 while(n--){
 let g=tier(++a.serial),H=monsterHP(base,g)
 a.m.push({g,side:a.side,x:45+Math.random()*1110,y:108+Math.random()*400,H,hp:H,aa:t+1.2,born:t,r:Math.random()*6.28})
 }}
let scouting=false,guide=false
function move(o,x,y,s){let oldX=o.x,oldY=o.y;let f=Math.min(1,s/(Math.hypot(x,y)||1));o.x=cap(o.x+x*f,36,1164);o.y=cap(o.y+y*f,103,514);if(o.lv){
 let dx=o.x-oldX,dy=o.y-oldY,len=Math.hypot(dx,dy)
 if(len>.01){o.walk=t+.065;o.travel=Math.atan2(dy,dx);o.steps=(o.steps||0)+len}
}if(Math.abs(x)>1)o.flip=x<0}
function nearest(h,list){let z,D=Infinity;for(let m of list)if(m.hp>0&&!m.dead){let v=d(h,m);if(v<D){D=v;z=m}}return z}
const TAU=2*Math.PI
const isBow=h=>h.id>=3&&h.id<=5
const spread=bow=>bow?[320,274,18]:[280,178,10]
function arrow(a,h,m,v){
 let ang=Math.atan2(m.y-h.y,m.x-h.x),dx=Math.cos(ang),dy=Math.sin(ang),first=d(h,m)
 let list=[]
 for(let b of a.m){
 if(b===m||b.hp<=0)continue
 let x=b.x-h.x,y=b.y-h.y,u=x*dx+y*dy
 if(u>=first&&u<=280&&Math.abs(x*dy-y*dx)<=29)list.push({u,b})
 }
 list.sort((l,r)=>l.u-r.u)
 let len=list.length>=3?list[2].u:280
 effect(a,h,15,'#fdfad9',{x:h.x+dx*len,y:h.y+dy*len})
 hit(a,h,m,v)
 for(let target of list.slice(0,3))hit(a,h,target.b,v*.9)
}
function effect(a,h,r,color,line,k=-1){
 
 let i=h.i,dx=line.x-h.x,dy=line.y-h.y,angle=Math.atan2(dy,dx)
 h.swing=t;h.dir=angle;h.flip=dx<0
 let life=k<0?.26:k===3?1.05:.55
 event(a.side,{by:h.name,hero:h.id,mine:h===p,bow:isBow(h),i,k,r,x:h.x,y:h.y,X:line.x,Y:line.y,angle,color,life,end:t+life})
}

function hit(a,h,m,v){if(m.hp<=0)return;if(m.weak>t)v*=1.25;let dealt=v*(a.armor>t?.7:1);h.damage+=Math.min(m.hp,dealt);m.hp-=dealt;if(m.hp<=0&&(!a.side||scouting)){
 if(departures.length>=36)departures.shift()
 departures.push({x:m.x,y:m.y,g:m.g,side:a.side,left:m.left,at:t,dir:Math.atan2(m.y-h.y,m.x-h.x),r:m.r})
}
if(a.side&&v>15){m.bump=t+.16;m.angle=Math.atan2(m.y-h.y,m.x-h.x)}
impact(h,m,v*(a.armor>t?.7:1));if(v>15)m.flash=t+.1;if(!a.side&&fx.length<70&&v>15)fx.push({spark:true,x:m.x,y:m.y,life:.21,end:t+.21});if(m.hp<=0){h.kill++;if(h.drain>t&&!h.dead)h.hp=Math.min(h.H,h.hp+.02*h.H);teams[1-a.side].q+=2;for(let b of a.h){b.gold+=b===h?12:3;if(b!==h)continue;b.xp+=10;if(b.l<25&&b.xp>=40*(b.l+1)){b.xp-=40*(b.l+1);b.l++;b.pts++;b.H+=[95,65,55][b.i];b.M+=22;b.atk+=7;b.hp=Math.min(b.H,b.hp+b.H*.2);b.mp=Math.min(b.M,b.mp+b.M*.2);if(b.lv.reduce((a,b)=>a+b,0)===18){b.pts--;b.H+=100;b.hp+=100}if(b===p){say('레벨 '+b.l+'  ·  + 버튼으로 스킬 강화');beep(820)}}}}}
function learn(h,k){if(!h.pts||h.lv[k]>=(k===3?Math.min(3,Math.floor((h.l-1)/5)):Math.min(5,Math.ceil(h.l/2))))return false;h.pts--;h.lv[k]++;if(h.lv.reduce((a,b)=>a+b,0)===18){h.H+=100*h.pts;h.hp+=100*h.pts;h.pts=0}return true}
let aim=null
function cast(h,k,a,manual){if(!h||h.dead||mode!=='play')return;let i=h.i,m=manual||nearest(h,a.m),cost=costTable[i][k]*(h.has.has(13)?.8:1),fail=!h.lv[k]?'먼저 + 로 스킬을 배워요':h.cd[k]>t?'아직 준비 중':h.mp<cost?'마나 부족 · 중앙에서 회복하세요':!m?'대상이 없어요':''
if(fail){if(h===p)say(fail);return}
h.lastCD??=[];h.lastCD[k]=[4,7,14,35][k]*(h.has.has(12)?.8:1);h.cd[k]=t+h.lastCD[k];h.mp-=cost;if(h===p&&audio)skillSound(h.id,k,audio.currentTime)
let v=h.atk*(1+.2*(h.lv[k]-1))*(h.has.has(10)?1.28:1),r=[110,145,180,230][k],o=i===0?h:m
let f=k?kits[h.id][k-1][1]:''
if(h.prime&&!(k===2&&i!==2)){v*=1.5;h.prime=false}
if(k)grant(h,a,f)
if(h===p&&f)say(titleOf(h.id,k)+' · '+hints[f])
if(k===2&&i!==2){h.buff=t+8;effect(a,h,50,'#ffdc37',m,k);return}
if(k===0){
 let j=Math.floor(h.id/3)
 if(j===3)h.safe=Math.max(h.safe||0,t+2)
 if(j===5){h.spirit=t+4;h.pulse=t}
 if(j===10)for(let ally of a.h)if(!ally.dead)ally.hp=Math.min(ally.H,ally.hp+.04*ally.H)
 if(j===11)h.mp=Math.min(h.M,h.mp+8)
 }
 effect(a,h,r,cols[k],m,k);let dx=m.x-h.x,dy=m.y-h.y;if(!dx&&!dy)dx=1;let D=Math.hypot(dx,dy)
let [range,edge,baseWidth]=spread(isBow(h));for(let b of a.m){let u=((b.x-h.x)*dx+(b.y-h.y)*dy)/D,w=Math.abs((b.x-h.x)*dy-(b.y-h.y)*dx)/D
let ok=k===1&&i!==2?u>=0&&u<370&&w<55:i===1&&k===0?u>0&&u<range&&w<(edge-baseWidth)*u/range+baseWidth:d(b,o)<r
if(ok){if(!k)special(h,a,b,v*[1.95,2.2,1.77,1.8,1.8,1.7,1.8,1.77,1.85,1.95,1.7,1.62][Math.floor(h.id/3)]);else resolveSkill(a,h,b,v*[[1.8,2.4,0,9],[1.65,2,0,10],[1.85,4,2.5,10]][i][k],f,o,i===0&&k===3?b.x-h.x:dx,i===0&&k===3?b.y-h.y:dy);if(i===2&&b.hp>0&&f!=='burn'&&!(b.burn>t+3)){b.burn=t+3;b.owner=h}}}
}
function near(j){return Math.hypot(p.x-places[j][0],p.y-places[j][1])}
items[0].push(['바람 장화','이동 속도 +20%',500])
items[1].push(['별빛 수정','스킬 마나 소모 −20%',600])
items[2].push(['정화의 종','저주 해제 · 12초간 방해 차단',350])
items[3].push(['질주의 저주','15초간 토끼 이동 속도 +45%',500])
let bag=false,sale=-1,receipt='',receiptEnd=0
const tones=['#a34c2d','#3769a2','#34784c','#723f92']
function reason(j,k,h,target){
 let id=j*10+k
 if(h.has.has(id))return '장착 중'
 if(j<2&&h.has.size>=6)return '장비 가득'
 if(j===3&&target.ward>t)return '보호 '+Math.ceil(target.ward-t)+'초'
 if(j===3&&target.ban>t)return Math.ceil(target.ban-t)+'초 대기'
 if(j===2){
 if(k===0&&h.hp>=h.H||k===1&&h.mp>=h.M)return '가득 참'
 let end=[0,0,h.fast,teams.find(z=>z.h.includes(p)).ward][k]
 if(end>t)return Math.ceil(end-t)+'초 유지'
 }
 return h.gold<items[j][k][2]?'부족 '+(items[j][k][2]-h.gold)+' G':''
}
function hex(a,k){
 a.ban=t+10
 if(k===0)spawn(a,15)
 if(k===1)a.rage=t+15
 if(k===2)a.armor=t+12
 if(k===3)a.haste=t+15
}
function sell(id){
 if(shop<0||mode!=='play'||p.dead||near(shop)>102||!p.has.has(id))return
 if(sale!==id){sale=id;return}
 p.has.delete(id);p.gold+=Math.floor(items[Math.floor(id/10)][id%10][2]/2)
 if(id===0)p.atk-=24
 if(id===2){p.H-=350;p.hp=Math.max(1,p.hp*p.H/(p.H+350));p.def-=15}
 receipt='판매 완료   +'+Math.floor(items[Math.floor(id/10)][id%10][2]/2)+' G';receiptEnd=t+2;sale=-1;beep(570)
}
function buy(j,k){if(mode!=="play"||shop!==j||p.dead||near(j)>102)return;let [name,info,cost]=items[j][k],id=j*10+k,a=teams[1-teams.findIndex(z=>z.h.includes(p))];if(reason(j,k,p,a))return;p.gold-=cost;if(j<2)p.has.add(id);if(id===0)p.atk+=24;if(id===2){p.hp*=1+350/p.H;p.H+=350;p.def+=15}
if(j===2){if(k===0)p.hp=Math.min(p.H,p.hp+.5*p.H);if(k===1)p.mp=Math.min(p.M,p.mp+.5*p.M);if(k===2)p.fast=t+15}
if(j===3)hex(a,k)
if(id===23){let z=teams.find(z=>z.h.includes(p));z.ward=t+12;z.rage=z.armor=z.haste=0;if(a.wind){a.wind=0;a.next=t+25}}
receipt=name+' 적용   −'+cost+' G';receiptEnd=t+2;beep(900)}
const seatsByName=new Map(list.map(m=>[m.name,m]))
function pilot(h){
 const seat=seatsByName.get(h.name)
 if(seat.bot)return seat.name.startsWith('AI·')?'bot':'left'
 return seat.seen&&Date.now()-seat.seen>5000?'away':'human'
}
function botTurn(h,a,m,dist,R){
 if(pilot(h)==='human')return
 if(h.nextBot>t)return
 h.nextBot=t+.23
 if(h.pts)for(const k of [3,1,2,0])if(learn(h,k))break
 h.retreat=h.hp<h.H*(h.retreat?.78:.33)||h.mp<25
 h.goal=h.retreat?center:m&&dist>R*.88?{x:m.x,y:m.y}:null
 if(m&&dist<R+30)for(const k of [3,2,1,0]){
  if(h.lv[k]&&t>=h.cd[k]&&h.mp>=costTable[h.i][k]){cast(h,k,a);break}
 }
}
function tick(dt){let prev=t;t+=dt
for(let a of teams){
a.delta=dt;if(a.side&&a.h[0].dead)a.wind=0;
if(a.q){a.acc+=dt*rate();let n=Math.min(a.q,Math.floor(a.acc+1e-9));a.acc-=n;a.q-=n;spawn(a,n)}else a.acc=0
for(let h of a.h){
if(Math.floor(prev/10)<Math.floor(t/10))h.gold+=30
if(h.dead){if(t<h.dead)continue;Object.assign(h,{hp:h.H,mp:h.M,x:550,y:381,dead:0,rise:t,sting:-2,safe:t+3})}
let m=nearest(h,a.m),R=[67,214,190][h.i],dist=m?d(h,m):999
if(h.spirit>t&&m&&dist<250&&t>=h.pulse){h.pulse=t+.8;hit(a,h,m,h.atk*.65);fx.push({spark:true,x:m.x,y:m.y,life:.25,end:t+.25})}
 botTurn(h,a,m,dist,R)
 let x=h.keep>t?h.mx:0,y=h.keep>t?h.my:0
if(x||y){move(h,x*300,y*300,dt*163*(h.has.has(3)?1.2:1)*(h.sprint>t?1.6:1));h.goal=null}else if(h.goal)move(h,h.goal.x-h.x,h.goal.y-h.y,dt*155*(h.has.has(3)?1.2:1)*(h.sprint>t?1.6:1))
let heal=d(h,center)<94;h.hp=Math.min(h.H,h.hp+dt*h.H*(heal?.032:.002));h.mp=Math.min(h.M,h.mp+dt*h.M*(.01+(heal?.02:0)+(h.has.has(11)?.007:0)))
if(m&&dist<=R&&t>=h.aa&&m.hp>0){h.aa=t+1/([1,isBow(h)?1.65:1.45,.9][h.i]*(1+(h.has.has(1)?.25:0)+(h.fast>t?.6:0)+(h.buff>t?.45:0)+.01*h.l));let v=h.atk*(h.buff>t?1.3:1);if(isBow(h))arrow(a,h,m,v);else{effect(a,h,15,['#fff093','#fdfad9','#fd8444'][h.i],m);hit(a,h,m,v)}if(isGunner(h)){
 if(!a.side)fx.push({blast:true,x:m.x,y:m.y,life:.22,end:t+.22})
 for(let b of a.m)if(b!==m&&d(b,m)<52)hit(a,h,b,.55*v)
}
if(h.i===0)for(let b of a.m)if(b!==m&&d(b,m)<48)hit(a,h,b,(h.id<3||h.id>=27?.52:.4)*v)}
}
let grid=new Map()
for(let m of a.m){if(m.hp<=0)continue
if(m.echoes){for(let e of m.echoes)if(e.at<=t)hit(a,e.h,m,e.v);m.echoes=m.echoes.filter(e=>e.at>t)}
if(m.hp<=0||t-m.born<.7)continue
if(m.burn>t)hit(a,m.owner,m,m.owner.atk*.25*dt)
if(m.lock>t)continue;let h=nearest(m,a.h);if(!h||m.hp<=0)continue
let D=d(m,h);if(D>29){if(!a.side||scouting){m.run=t+.06;m.gait=(m.gait||0)+dt*(10+Math.min(5,t/60));if(Math.abs(h.x-m.x)>2)m.left=h.x<m.x}move(m,h.x-m.x,h.y-m.y,dt*(a.haste>t?1.45:1)*(m.chill>t?.45:1)*(40+Math.min(36,t/22)))}
if(D<58&&m.aa<=t){m.aa=t+2;if(!a.side||scouting){m.ram=t;m.face=Math.atan2(h.y-m.y,h.x-m.x);if(!(h.safe>t)&&t-(h.sting??-2)>.24){h.sting=t;h.away=m.face+Math.PI}}if(h===p&&!(h.safe>t))hurtEnd=t+.17;if(!(h.safe>t))h.hp-=1.07*1.15*[5,6,7,8,10,12,15,18,22,27,33,40,48,58,70,85][Math.min(15,Math.floor(t/60))]*(a.rage>t?1.5:1)*100/(100+h.def)
if(h.hp<=0){if(a.side&&h===a.h[0])a.wind=0;h.hp=0;h.deaths++;h.fell=t;h.dead=t+(h.l===25?30:5+3*Math.floor((h.l-1)/3));h.goal=null;h.mx=h.my=0}}
let key=Math.floor(m.x/23)+64*Math.floor(m.y/23),b=grid.get(key);if(b){let ang=Math.atan2(m.y-b.y,m.x-b.x);move(m,Math.cos(ang)*50,Math.sin(ang)*50,dt*65)}grid.set(key,m)}
a.m=a.m.filter(m=>m.hp>0)
if(a.m.length>200&&a.clock===null)a.clock=t+10;if(a.m.length<200)a.clock=null
}
let [A,B]=teams;if((A.clock||Infinity)<=t||(B.clock||Infinity)<=t){let dif=(A.clock||Infinity)-(B.clock||Infinity)||B.m.length-A.m.length;won=dif>0?0:dif<0?1:2;if(won<2)score[won]++;mode='result';finishRound();saveResult();joy=null;if(fxBus&&!muted)chime(won===0?[62,66,69,74,78,81,86]:[67,66,61,57],audio.currentTime,.124)}
departures=departures.filter(o=>t-o.at<.44);pops=pops.filter(o=>t-o.at<.62);if(p?.dead)chain=0;fx=fx.filter(f=>f.end>t)}
let epoch=0,at=0,seq=0,events=[],history=[]
function resetRound(){
 start(0);p=null;epoch++;scouting=true;events=[]
 for(let a of teams)a.h=list.filter(m=>m.team===a.side).map((m,j)=>{
 let id=m.hero,h=hero(types[Math.floor(id/3)])
 return Object.assign(h,{id,name:m.name,hp:baseHP(id),H:baseHP(id),atk:baseAttack(id),x:440+j*160,y:j===1?394:312})
 })
}
function event(side,data){events.push({side,no:++seq,...data});if(events.length>110)events.shift()}
function impact(h,m,v){let dead=m.hp<=0;if(v>15||dead){m.bump=t+.16;m.angle=Math.atan2(m.y-h.y,m.x-h.x);event(m.side,{hit:true,x:m.x,y:m.y,v,dead,g:m.g,by:h.name})}}
function finishRound(){
 history.push({sides:teams.map(a=>a.h.map(h=>({name:h.name,id:h.id,kill:h.kill,deaths:h.deaths,damage:Math.round(h.damage),lv:h.l}))),win:won,points:score.slice(),time:Math.floor(t)})
 at=Date.now()+(score.includes(2)?30000:9000)
}
function step(){
 if(mode==='result'){if(Date.now()>=at){if(score.includes(2))return false;resetRound()}}
 else tick(1/30)
 return true
}
function input(m,d){
 if(mode!=='play'||d.epoch!==epoch)return
 let a=teams[m.team],h=a.h.find(h=>h.name===m.name)
 if(!h||h.dead)return
 let x=Number.isFinite(d.x)?d.x:0,y=Number.isFinite(d.y)?d.y:0,L=Math.max(1,Math.hypot(x,y))
 if(h.nextBot){h.nextBot=0;h.goal=null}
 h.mx=x/L;h.my=y/L;h.keep=t+.35
 for(let cmd of (Array.isArray(d.actions)?d.actions:[]).slice(0,8)){
 if(!cmd||!Number.isSafeInteger(cmd.no)||cmd.no<= (h.ack||0))continue
 h.ack=cmd.no
 let {op,k,j}=cmd,point=Number.isFinite(cmd.x)&&Number.isFinite(cmd.y)?{x:cap(cmd.x,-1200,2400),y:cap(cmd.y,-660,1320)}:null
 if(op==='goal'&&point)h.goal={x:cap(point.x,36,1164),y:cap(point.y,103,514)}
 if(op==='stop')h.goal=null
 if(!Number.isInteger(k)||k<0||k>13)continue
 if(op==='cast'&&k<4)cast(h,k,a,point)
 if(op==='learn'&&k<4)learn(h,k)
 if((op==='buy'||op==='sell')&&Number.isInteger(j)&&j>=0&&j<4){
 p=h;shop=j;sale=k;receipt=''
 if(op==='buy'&&k<4)buy(j,k)
 if(op==='sell')sell(k)
 if(receipt)event(a.side,{forName:h.name,receipt})
 p=null;shop=-1
 }
 }
}
function snapshot(m,since){
 const side=m.team
 let pack=a=>({side:a.side,q:a.q,clock:a.clock,ward:a.ward,rage:a.rage,armor:a.armor,haste:a.haste,ban:a.ban,
 h:a.h.map(h=>({...h,pilot:pilot(h),has:[...h.has]})),m:a.m.map(b=>[b.g,Math.round(b.x),Math.round(b.y),Math.ceil(b.hp),b.H,b.born,b.r,b.left,b.run,b.gait,b.ram,b.face,b.lock,b.chill,b.weak,b.bump,b.angle,b.flash])})
 return {epoch,t,mode,score,history,left:Math.ceil((at-Date.now())/1000),sides:teams.map(pack),events:events.filter(e=>e.side===side&&e.no>since&&(!e.forName||e.forName===m.name)),seq}
}
resetRound()
return {step,input,snapshot}
}
