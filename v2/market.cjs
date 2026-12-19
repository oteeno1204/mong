// Shared code is injected into both simulations after the original 28 items.
function shared(){
function itemId7(j,k){return k<8?j*10+k:100+j*100+k}
function group7(id){return id<100?Math.floor(id/10):Math.floor(id/100)-1}
function slot7(id){return id<100?id%10:id%100}
const labels7={a:'공격',d:'방어',s:'공속',r:'사거리',b:'평타',m:'이속',h:'처치 HP',p:'처치 MP',v:'HP 재생/초',n:'MP 재생/초',l:'흡혈',f:'반사 위력',e:'정예 이상',x:'체력 30%↓ 적',w:'체력 80%↑ 적',c:'쿨감',u:'궁극기 피해',k:'스킬 피해',z:'마나 절약',o:'소환·설치 피해',g:'처치 골드',i:'피해 감소',q:'내 HP 절반↓ 피해',t:'정지 시 피해',y:'이동 중 피해'}
const stock7=[
 ['송곳검 a13 b8','결투 장갑 s18 b7','바위 쪼개기 a20 e18','별철 대검 a32 b12','달빛 쌍날 s30 b21','새벽 파쇄자 a44 e33'],
 ['깃털 시위 r24 s10','참새깃 화살 w19 b7','바람개비 s25 m8','매의 눈 r44 t22','유성 쇠뇌 b30 r30','천둥 활시위 s40 w35'],
 ['철갑 버클 d12 v4','고슴도치 방패 f35 d10','수호자 투구 i8 h5','거울 갑옷 f60 i7','산맥 심장 d28 v16','가시 왕관 f90 d23'],
 ['여우 장화 m12 y6','돌풍 검집 y16 a10','흰사슴 신발 m17 h5','바람갈기 y27 s18','유랑 망토 m20 i10','질풍 송곳니 y45 a28'],
 ['진홍 반지 l3 a8','늑대 이빨 q22 s10','피의 도끼 l5 b13','불굴 허리띠 q35 d15','루비 심장 l7 i7','붉은 달낫 q48 l6'],
 ['사냥 표식 x17 a8','은빛 작살 e22 r14','추적자 망토 x27 m9','약탈자 단검 x34 g2','왕실 사냥창 e45 s15','황혼 처형검 x60 b18'],
 ['물방울 펜 p3 k8','초승달 석판 n4 z6','서리 결정 c8 p5','푸른 원천 n8 k20','은하수 잉크 z16 c10','무한의 샘 n13 u38'],
 ['초록 피리 o20 n2','유대 방울 o26 s9','숲의 요람 o32 v6','지휘관 인장 o42 a15','정령의 둥지 o53 c7','용의 보주 o68 i7'],
 ['불씨 양피지 k12 w6','혜성 가루 u22 p2','벼락 마도서 k20 c5','용암 수정 w32 k15','별똥별 관 u48 n6','해오름 지팡이 k36 u30'],
 ['새싹 브로치 v6 p2','성가의 종 h9 n3','기도 목걸이 v10 d9','순백의 성배 h15 c7','여명의 눈물 v17 i8','천사의 날개 h23 v14'],
 ['모래 펜던트 t16 r10','빙하의 눈 w20 c4','잔향의 돌 t24 n5','밤하늘 렌즈 t32 r30','운명의 추 c14 x23','시간의 왕관 t42 k26'],
 ['동전 부적 g2 h3','행운 주머니 g3 p2','금빛 나침반 g4 m8','황금 장부 g5 e17','상단의 인장 g6 c7','왕실 금고 g8 a24']
]
const theme7=['검술','사격','수호','기동','흡혈','추격','마나','소환','폭발','회복','시간','재물']
for(const [f,rows] of stock7.entries())for(const [i,row] of rows.entries()){
 const parts=row.split(' '),keys=parts.splice(-2),name=parts.join(' '),stats={},desc=keys.map(key=>{
  const k=key[0],v=stats[k]=Number(key.slice(1))
  return labels7[k]+' +'+v+('adrhpvng'.includes(k)?'':'%')
 }).join(' · ')
 items[+(f>=6)].push([name,desc,[450,700,1000,1450,2050,2800][i],stats,f])
}
const style7=[0,1,3,1,10,1,6,8,8,2,9,3,3,5,5,7,7,7,4,4,0,7,10,8,10,8,7,0,6,2,7,4,3,11,1,6]
function fav7(h,j){
 const f=style7[h.id]
 return j?(f>=6?f:[8,10,9,6,9,8][f]):(f<6?f:[1,0,5,2,1,5][f-6])
}
function rebuild7(h){
 const next={}
 for(const id of h.has){
  const row=items[group7(id)][slot7(id)]
  for(const [key,n] of Object.entries(row[3]||{}))next[key]=(next[key]||0)+n
 }
 h.atk+=(next.a||0)-(h.eq7?.a||0)
 h.def+=(next.d||0)-(h.eq7?.d||0)
 h.eq7=next
}
function bonus7(h,m){
 const z=h.eq7||{}
 return 1+((m.g?z.e||0:0)+(m.hp<=m.H*.3?z.x||0:m.hp>=m.H*.8?z.w||0:0)+(h.hp<=h.H*.5?z.q||0:0)+((t-(h.v2?.still||0)>.4?z.t:z.y)||0)+(h.forge7>t?18:0))/100
}
function forge7(){
 if(mode!=='play'||shop<0||shop>1||p.dead||near(shop)>102||p.gold<1000||p.forge7>t)return
 p.gold-=1000;p.forge7=t+30
 receipt='별빛 강화 적용 · 30초간 피해 +18%';receiptEnd=t+2;beep(900)
}
}
function ui(){
let cat7=0
function book7(){
 const j=catalogTab,last=Math.ceil(items[j].length/8)
 if(last>1){
  btn('‹',181,61,68,51,()=>cat7=(cat7+last-1)%last,cream,30)
  label((cat7+1)+' / '+last,296,87,21,cream)
  btn('›',342,61,68,51,()=>cat7=(cat7+1)%last,cream,30)
 }
}
function tabs7(j){
 const last=Math.ceil(items[j].length/4)
 btn('‹',172,584,75,49,()=>page40=(page40+last-1)%last,cream,27)
 label((page40+1)+' / '+last,311,609,20,cream)
 btn('›',375,584,75,49,()=>page40=(page40+1)%last,cream,27)
 btn('추천',462,584,93,49,()=>page40=0,mint,18)
 if(receiptEnd>t)label(receipt,791,609,18,cream)
 else label('보유 장비에서 별빛 강화 가능',791,609,18,cream)
}
function bag7(){
 if(receiptEnd>t)label(receipt,600,609,19,cream)
 else{
  label('30초간 피해 +18%  ·  중첩 불가',382,610,19,cream)
  const active=p.forge7>t
  btn(active?'강화 중  '+Math.ceil(p.forge7-t)+'초':'별빛 강화   1,000 G',613,584,403,48,()=>{
   if(!active&&p.gold>=1000){if(live)sendMove('forge',0,null,shop);else forge7()}
  },active||p.gold<1000?'#596276':mint,20)
 }
}
}
module.exports=function marketBuild(s,client){
 const body=f=>f.toString().slice(f.toString().indexOf('{')+1,-1)
 function sub(x,y){if(!s.includes(x))throw Error(x);s=s.replaceAll(x,()=>y)}
 sub('function reason(j,k,h,target){',body(shared)+'\nfunction reason(j,k,h,target){')
 sub('id=j*10+k','id=itemId7(j,k)')
 sub('Math.floor(id/10),k=id%10','group7(id),k=slot7(id)')
 sub('items[Math.floor(id/10)][id%10]','items[group7(id)][slot7(id)]')
 sub('p.has.delete(id);','p.has.delete(id);rebuild7(p);')
 sub('if(j<2)p.has.add(id);','if(j<2){p.has.add(id);rebuild7(p)}')
 sub('h.has.add(id)\n','h.has.add(id);rebuild7(h)\n')
 sub('let id=gear\n',`let id=gear
 if(h.has.size===2||h.has.size===4){
  const f=style7[h.id],j=+(f>=6),k=8+(f%6)*6+(h.has.size===2?1:3)
  if(!h.has.has(itemId7(j,k))&&h.gold>=items[j][k][2])id=itemId7(j,k)
 }
 if(h.has.size>=6)id=null
`)
 sub('function reachV(h){','function reachV(h){return reachBase7(h)+(h.eq7?.r||0)}\nfunction reachBase7(h){')
 sub('function basicV(h,a,m,v){','function basicV(h,a,m,v){v*=1+(h.eq7?.b||0)/100;')
 sub('trace53(h,from,b,kind);hit(a,h,b,v)',`if(from!==h&&h.eq7?.o&&from.g==null&&!h.v2?.shots?.includes(from))v*=1+h.eq7.o/100
 trace53(h,from,b,kind);hit(a,h,b,v)`)
 sub('if(h.id===9&&!(h.safe>t))reflectV(a,h,m);','if(!(h.safe>t)){if(h.id===9)reflectV(a,h,m);else if(h.eq7?.f)dealV(a,h,h,m,(h.atk*.72+defV(h)*2.1)*h.eq7.f/100)}')
 sub('defV(h)*2.1)*','defV(h)*2.1)*(1+(h.eq7?.f||0)/100)*')
 sub('function guard40(h){return ','function guard40(h){return (1-Math.min(.65,(h.eq7?.i||0)/100))*')
 sub('v*=power40(h,m)','v*=bonus7(h,m)*power40(h,m)')
 sub('m.hp-=dealt;','m.hp-=dealt;if(!h.dead&&h.eq7?.l)h.hp=Math.min(h.H,h.hp+actualV*h.eq7.l/100);')
 sub('function recover40(h){','function recover40(h){if(h.eq7&&!h.dead){h.gold+=h.eq7.g||0;h.hp=Math.min(h.H,h.hp+(h.eq7.h||0));h.mp=Math.min(h.M,h.mp+(h.eq7.p||0))}')
 sub('const priorHpV=h.hp;',`const priorHpV=h.hp;if(h.eq7){h.hp=Math.min(h.H,h.hp+dt*(h.eq7.v||0));h.mp=Math.min(h.M,h.mp+dt*(h.eq7.n||0))}`)
 sub('*(h.has.has(3)?1.2:1)','*(1+(h.eq7?.m||0)/100)*(h.has.has(3)?1.2:1)')
 sub('(1+(h.has.has(1)?.25:0)','(1+(h.eq7?.s||0)/100+(h.has.has(1)?.25:0)')
 sub('costTable[h.i][k]*','costTable[h.i][k]*(1-(h.eq7?.z||0)/100)*')
 sub('*(h.has.has(12)?.8:1)','*(1-(h.eq7?.c||0)/100)*(h.has.has(12)?.8:1)')
 sub('*skill40(h,k)','*(1+((h.eq7?.k||0)+(k===3?h.eq7?.u||0:0))/100)*skill40(h,k)')
 if(!client){
  sub('k<0||k>17',"k<0||k>(op==='buy'?43:op==='sell'?243:17)")
  sub("if((op==='buy'||op==='sell')","if((op==='buy'||op==='sell'||op==='forge')")
  sub("if(op==='sell')sell(k)","if(op==='sell')sell(k);if(op==='forge')forge7()")
  return s
 }
 sub("items:'아이템 도감'","items:'아이템 도감 · 100종'")
 sub("const mod=1+h.l*.01+", "const mod=1+h.l*.01+(h.eq7?.s||0)/100+")
 sub("label(name,x+(rec?224:276),y+24,22","label(name,x+(rec?224:276),y+24,Math.min(22,135/name.length)")
 sub('function market(){',body(ui)+'\nfunction market(){')
 sub('Math.floor(id/10),id%10','group7(id),slot7(id)')
 sub('function badgeItem(j,k,x,y){',`function badgeItem(j,k,x,y){
 if(k>=8){const f=items[j][k][4],rank=(k-8)%6
  badgeItem(j,[0,1,5,3,6,7,0,4,7,1,2,3][f],x,y)
  dot(x+21,y+20,13,'#2b344f');label(rank+1,x+21,y+20,16,'#ffe498');return
 }`)
 sub('const pair=(a,b)=>',`if(id>=100){
  const row=items[group7(id)][slot7(id)],key=Object.keys(row[3])[0]
  const now=key==='a'?h.atk:key==='d'?h.def:h.eq7?.[key]||0
  return h.has.size>=6?'장비를 하나 판매해 주세요':theme7[row[4]]+' · '+labels7[key]+' '+now+' → '+(now+row[3][key])+('adrhpvng'.includes(key)?'':'%')
 }
 const pair=(a,b)=>`)
 sub('rec=!owned&&(picks39','rec=!owned&&(id>=100?items[group7(id)][slot7(id)][4]===fav7(h,group7(id)):picks39')
 sub("jobs[job]+' 추천'","'영웅 추천'")
 sub("label(desc,x+253,y+54,18","label(desc,x+253,y+54,Math.min(18,306/desc.length)")
 sub("label(desc,x+253,y+50,16","label(desc,x+253,y+50,Math.min(16,306/desc.length)")
 sub('items[j].map((_,k)=>j*10+k)',`items[j].map((_,k)=>itemId7(j,k))
 if(!bag&&j<2){
  const best=fav7(p,j),priority=id=>items[j][slot7(id)][4]===best?0:1
  ids.sort((a,b)=>priority(a)-priority(b))
 }`)
 sub("label(compare39(id,h),x+253,y+73,18","label(compare39(id,h),x+253,y+73,16")
 sub('if(!bag){\n for(let n=0;n<2;n++){','if(j<2){if(bag)bag7();else tabs7(j)}else if(!bag){\n for(let n=0;n<2;n++){')
 sub('()=>catalogTab=j','()=>{catalogTab=j;cat7=0}')
 sub('items[catalogTab].forEach(([name,desc,price],k)=>{','book7();items[catalogTab].slice(cat7*8,cat7*8+8).forEach(([name,desc,price],k)=>{')
 sub('badgeItem(catalogTab,k,','badgeItem(catalogTab,k+cat7*8,')
 return s
}
