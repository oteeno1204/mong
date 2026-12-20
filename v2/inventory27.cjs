function icons27(){
const art27=[
'sword frost glove leaf armor gem boot gust chain sprout shield moon tooth fire hammer crown needle gem glove cross axe rock sword star twin moon hammer sun bow leaf arrow leaf wheel wind eye gold crossbow star bow bolt buckle gem shield thorn helm gem armor star heart rock crown thorn boot fire case gust boot wing mane gust cape gem tooth gust ring drop tooth moon axe drop belt gem heart gem sickle moon target arrow spear fork cape eye knife drop spear crown sword moon',
'staff star ring gem hour sand crystal star chain drop charm star book star orb sun pen drop tablet moon snow frost cup drop ink star well loop flute sprout bell heart cradle sprout stamp star nest fire orb wing scroll fire bag star book bolt crystal fire crown star staff sun leaf sprout bell cross chain cross cup wing drop sun wings star chain sand eye snow rock sound lens moon weight star crown clock charm coin bag coin compass arrow book coin stamp crown chest gem',
'flask cross flask drop flask bolt bell star drop leaf flag star',
'scroll sprout skull fire helm bolt boot bolt mist drop seal skull'
].map(row=>row.split(' '))
const shapes27={
sword:'M-14 18L-9 7 -16 0 -11 -3 -6 0 10 -18 19 -19 18 -10 1 6 4 12 0 15 -6 10Z',
glove:'M-13 17L-14 4 -19 -5 -16 -9 -10 -4 -11 -14 -6 -15 -4 -8 -4 -18 1 -18 3 -9 5 -16 10 -14 10 -5 14 -10 18 -7 15 4 10 17Z',
armor:'M-7 -16Q0 -5 7 -16L20 -9 17 0 12 -2 10 16 0 19 -10 16 -12 -2 -17 0 -20 -9Z',
boot:'M-6 -18H15L12 6 16 15H-17Q-23 8 -12 5L-5 1Z',
chain:'M-17 -14Q0 13 17 -14Q16 -3 5 2L11 10 0 20 -11 10 -5 2Q-16 -3 -17 -14Z',
shield:'M0 -19L17 -12 15 6Q13 14 0 20Q-13 14 -15 6L-17 -12Z',
tooth:'M-16 -10Q-3 -22 16 -15Q20 10 -13 19Q0 5 -16 -10Z',
hammer:'M-17 14L-2 -4 -12 -12 -3 -20 20 1 11 11 3 2 -12 19Z',
needle:'M-17 18L-8 3 -15 -4 -11 -6 -5 -2 19 -19 1 5 5 12 1 14 -5 9Z',
axe:'M-16 17L-2 -6 -10 -13 -4 -20 4 -12Q16 -13 19 5L7 13 5 -2 -11 20Z',
twin:'M-17 17Q-15 -14 10 -19L-7 6ZM-7 18L18 -12Q18 10 -7 18Z',
bow:'M-18 15Q-20 -22 17 -17L9 -10Q-10 -11 -11 9ZM-16 15L17 -17 15 -12 -12 17Z',
arrow:'M-19 18L-16 7 -10 6 5 -9 1 -13 19 -19 14 -1 10 -5 -5 10 -6 16Z',
wheel:'M0 0L-8 -18 7 -16 0 0 18 -8 16 7 0 0 8 18 -7 16 0 0 -18 8 -16 -7Z',
eye:'M-20 0Q0 -27 20 0Q0 27 -20 0Z',
crossbow:'M-19 14L10 -14 15 -9 -14 19ZM-11 -16Q15 -17 16 11L10 6Q7 -9 -7 -10Z',
buckle:'M-19 -10H19V10H-19ZM-11 -5V5H11V-5Z',
helm:'M-16 13V-3Q-16 -19 0 -19Q16 -19 16 -3V14L6 18 9 3 3 6 0 15 -3 6 -9 3 -6 18Z',
heart:'M0 18L-16 2C-26 -12 -9 -23 0 -11C9 -23 26 -12 16 2Z',
crown:'M-15 13L-20 -12 -8 -4 0 -19 8 -4 20 -12 15 13Z',
case:'M-19 18L2 -10 10 -3ZM-4 -13L1 -17 16 -2 12 2ZM6 -11L14 -19 19 -14 11 -6Z',
mane:'M-18 12Q-14 -14 8 -18L3 -10 18 -12 9 -3 18 0 3 5 10 10 -11 17Z',
cape:'M-8 -14Q0 -22 8 -14L19 16 5 11 -5 17 -20 11Z',
ring:'M-15 3A15 15 0 1 0 15 3A15 15 0 1 0 -15 3M-9 3A9 9 0 1 1 9 3A9 9 0 1 1 -9 3M-10 -13L0 -20 10 -13 0 -6Z',
belt:'M-20 -7L-8 -5 0 -14 8 -5 20 -7V8L9 7 0 16 -9 7 -20 8Z',
sickle:'M-17 18L-4 -3 -16 -4Q3 -29 19 -6Q7 -10 1 -3L-12 20Z',
target:'M-18 0A18 18 0 1 0 18 0A18 18 0 1 0 -18 0M-12 0A12 12 0 1 1 12 0A12 12 0 1 1 -12 0',
spear:'M-18 16L3 -8 -3 -10 19 -19 11 4 8 -3 -14 19Z',
knife:'M-16 18L-11 7 -18 1 -14 -2 -7 0Q4 -1 18 -19Q17 -2 0 7L4 13 -1 16 -7 11Z',
staff:'M-17 16L4 -8Q0 -20 12 -18Q25 -11 10 -4L-13 20Z',
hour:'M-14 -17H14Q13 -6 4 0Q13 6 14 17H-14Q-13 6 -4 0Q-13 -6 -14 -17Z',
crystal:'M0 -21L14 -8 10 11 0 20 -10 11 -14 -8Z',
charm:'M-11 -17H11L15 8 5 10 0 20 -5 10 -15 8Z',
book:'M-16 -13L9 -19 17 11 -10 18 -16 13Z',
orb:'M-15 -2A15 15 0 1 0 15 -2A15 15 0 1 0 -15 -2M-9 11H9L16 17H-16Z',
pen:'M-16 19L-8 -7 5 -16 18 -18 14 -5 5 -4 9 -2 -2 6Z',
tablet:'M-13 16V-8Q0 -28 13 -8V16Z',
snow:'M0 -20L5 -8 17 -11 10 0 17 11 5 8 0 20 -5 8 -17 11 -10 0 -17 -11 -5 -8Z',
cup:'M-15 -15H15Q14 3 3 5V12L12 17H-12L-3 12V5Q-14 3 -15 -15Z',
ink:'M-9 -16H9V-6L16 0V15H-16V0L-9 -6Z',
well:'M-19 -6Q0 -18 19 -6L15 11Q0 20 -15 11ZM-12 -5Q0 2 12 -5Q0 -10 -12 -5Z',
flute:'M-19 12L10 -18 17 -11 -12 19Z',
bell:'M-18 10Q-11 5 -12 -6Q0 -24 12 -6Q11 5 18 10ZM-5 11Q0 23 5 11Z',
cradle:'M-19 -12Q0 9 19 -12Q12 17 0 12Q-12 17 -19 -12Z',
stamp:'M-14 16V5H-6L-10 -10Q0 -23 10 -10L6 5H14V16Z',
nest:'M-19 -5L-9 -1 -6 -10 1 -3 13 -11 11 -2 19 -5Q15 16 0 15Q-15 16 -19 -5Z',
scroll:'M-17 -16H12Q22 -11 13 -7V12Q13 17 7 17H-15Q-22 13 -13 6V-8Q-21 -10 -17 -16Z',
bag:'M-10 -18H10L5 -9Q26 15 7 17H-7Q-26 15 -5 -9Z',
leaf:'M-14 15Q-21 -13 17 -18Q21 14 -14 15Z',
drop:'M0 -20Q29 15 0 18Q-29 15 0 -20Z',
wings:'M0 13Q-20 11 -20 -15L-3 -5 0 5 3 -5 20 -15Q20 11 0 13Z',
rock:'M-19 4L-9 -14 8 -16 19 0 8 14 -13 13Z',
lens:'M-16 -5A12 12 0 1 0 8 -5A12 12 0 1 0 -16 -5M2 6L8 0 19 13 13 19Z',
weight:'M-3 -20H3V-5L14 5 0 20 -14 5 -3 -5Z',
compass:'M0 -20L6 -12 17 -9 15 1 17 10 6 13 0 20 -6 13 -17 10 -15 1 -17 -9 -6 -12Z',
chest:'M-18 14V-8Q-17 -15 -11 -15H11Q17 -15 18 -8V14Z',
flask:'M-8 -18H8V-7C28 12 9 18 0 18C-9 18 -28 12 -8 -7Z',
flag:'M-15 19V-18L17 -14 11 -6 17 2 -10 0V19Z',
skull:'M-14 4Q-21 -17 0 -17Q21 -17 14 4L9 7 7 16H-7L-9 7Z',
mist:'M-18 4Q-23 -8 -10 -8Q0 -24 9 -7Q25 -9 17 5ZM-13 11H11L6 16H-16Z',
seal:'M0 -20L6 -13 16 -13 14 -4 20 4 10 9 7 18 0 14 -7 18 -10 9 -20 4 -14 -4 -16 -13 -6 -13Z'
}
const cache27=[]
function badgeItem(j,k,x,y){
 const index=j*50+k
 if(!cache27[index]){
 const v=document.createElement('canvas');v.width=v.height=144
 const g=v.getContext('2d'),[shape,motif]=art27[j].slice(2*k,2*k+2)
 g.translate(72,72);g.scale(2,2);g.lineJoin=g.lineCap='round'
 const color=j===2?['#ff4658','#38c7ff','#f6932f','#ffd46d','#61edcb','#e83e69'][k]:j===3?['#ca75fc','#ff455f','#99bcdf','#49d6eb','#a286f5','#e157b3'][k]:['#81dfff','#ffa442','#82c8e9','#68ebbb','#a3ef56','#b793fc','#ff5442','#ffd36a','#8cdaff','#ff826e','#ed9757','#76caff','#af99ff','#ffc33e','#96e887','#ffb352','#66e4af','#ffe361','#b574fa','#7392ff','#8faac5','#dab58c','#fa9337','#9ce4fe','#54d192','#ef6789','#ffa237','#6fd5fc','#96ffe6','#48dbba','#97a5ff','#89eff4','#ff405f','#f59f8f','#ff6459','#cb834a','#f33260','#fa7165','#ec8c43','#b2e6ff','#6eb5fe','#c482f9','#ffbc49','#9371ed'][(k+j*9)%44]
 const circle=(a,b,r,col)=>{g.beginPath();g.arc(a,b,r,0,TAU);g.fillStyle=col;g.fill()}
 const line=(a,b,X,Y,w,col)=>{g.beginPath();g.moveTo(a,b);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 const paint=(path,col,w=2)=>{g.strokeStyle='#321f39';g.lineWidth=w;g.stroke(path);g.fillStyle=col;g.fill(path,'evenodd')}
 const border=j<2?lights26[grade26(items[j][k][2])]:'#ffe5ad'
 circle(0,1,33,'#362237');circle(0,0,32,border);circle(0,0,29,'#14203b')
 const bg=g.createRadialGradient(0,8,3,0,0,29);bg.addColorStop(0,color);bg.addColorStop(1,'#20243f')
 circle(0,0,27,bg)
 const path=new Path2D(shapes27[shape])
 const metal=g.createLinearGradient(-9,-16,10,18)
 ;['#fffde6',color,'#fff4ce',color,'#7a4356'].forEach((v,i)=>metal.addColorStop([0,.32,.4,.48,1][i],v))
 g.save();g.translate(0,2);paint(path,'#422837',3);g.restore();paint(path,metal)
 g.save();g.clip(path,'evenodd')
 line(-17,9,9,-17,2,'#ffffff9c')
 if(['chest','book','scroll','glove','belt','boot','flask','bag','ink','stamp','hour'].includes(shape))for(let h of [-8,8])line(-18,h,18,h,2,'#663a48')
 if(shape==='skull')for(let d of [-1,1])circle(6*d,-2,4,'#321c3e')
 g.restore()
 let mx=['sword','staff','arrow','spear','hammer','needle','axe','case','flute','knife','pen'].includes(shape)?9:0
 let my=mx?-9:shape==='ring'?-12:['chain','weight','flask','bag'].includes(shape)?7:0
 g.translate(mx,my);g.scale(.62,.62)
 const patterns={cross:'M-4 -12H4V-4H12V4H4V12H-4V4H-12V-4H-4Z',bolt:'M2 -14L-10 2H-2L-5 14 11 -3H3L9 -14Z',moon:'M4 -12A12 12 0 1 0 10 9Q-7 6 4 -12Z',fire:'M0 -15Q20 9 0 13Q-14 12 -10 -5L-5 0Z',sprout:'M0 11V0Q-15 0 -13 -10Q-1 -10 0 0Q1 -12 13 -11Q13 0 2 1V11Z',gem:'M0 -11L9 0 0 11 -9 0Z',gust:'M-12 -6H12L7 -1H-12ZM-9 3H8L2 9H-9Z',star:'M0 -14L4 -4 14 -3 7 4 9 14 0 9 -9 14 -7 4 -14 -3 -4 -4Z'}
 const accent=['cross','drop','bolt','fire'].includes(motif)&&j!==2?'#ff5869':motif==='sprout'?'#92f766':'#ffe37c'
 if(patterns[motif])paint(new Path2D(patterns[motif]),accent,3)
 else if(shapes27[motif]){g.save();g.scale(.63,.63);paint(new Path2D(shapes27[motif]),accent,4);g.restore()}
 else{circle(0,0,10,'#41243e');circle(0,0,7,accent);circle(0,0,4,color)}
 circle(-2,-3,2,'white')
 g.setTransform(2,0,0,2,72,72)
 line(15,-18,23,-18,2,'#fff');line(19,-23,19,-13,2,'#fff')
 cache27[index]=v
 }
 c.drawImage(cache27[index],x-36,y-36,72,72)
}
function inventory27(){
 const ids=[...p.has],j=shop,a=teams[0],b=teams[1],active=p.forge7>t
 zone(0,0,1200,660,()=>shop=-1);box(0,0,1200,660,'#091b34ad',0)
 zone(60,85,1080,560,()=>{});panel50(60,85,1080,560)
 actor(p.id,121,132,72)
 label('보유 장비   '+ids.length+' / 6',281,130,26,'#fff5ce')
 box(446,106,206,52,'#0b2739',18)
 label(p.gold.toLocaleString('en-US')+' G',549,132,24,'#ffdc80')
 board51('상품 보기',755,101,232,61,()=>{bag=false;sale=-1},cream,22)
 board51('×',1044,101,70,61,()=>{shop=-1;sale=-1},cream,30)
 bar(86,180,152,12,p.hp/p.H,'#68ed95');bar(252,180,128,12,p.mp/p.M,'#68cbff')
 const danger=a.clock?'위험! '+a.m.length+'마리 · '+Math.ceil(a.clock-t)+'초 남음':a.warn43?warning43(a):b.wind?'상대 주문까지 '+Math.ceil(b.wind-t)+'초':''
 label(danger||'장비 효과는 착용 즉시 적용돼요   ·   판매 시 구매가의 50% 환급',742,185,18,danger?'#ffba83':'#d2f5eb')
 for(let i=0;i<6;i++){
 const x=80+i%3*350,y=209+Math.floor(i/3)*159,id=ids[i]
 if(id==null){
 box(x,y,340,148,'#102d3a',16)
 gem26(x+170,y+53,11,'#537380');label('빈 장비 칸  '+(i+1),x+170,y+95,19,'#a2bcc1');continue
 }
 const group=group7(id),k=slot7(id),[name,desc,cost]=items[group][k],r=grade26(cost),confirm=sale===id
 box(x,y,340,148,confirm?'#ff8163':lights26[r],16)
 box(x+3,y+3,334,142,'#fff5de',14)
 box(x+6,y+6,328,44,colors26[r],11)
 label(name,x+132,y+28,Math.min(22,220/name.length),'#fffbea')
 label(grades26[r],x+292,y+28,17,'white')
 badgeItem(group,k,x+47,y+97)
 c.save();c.font='bold 17px "Noto Sans CJK KR",sans-serif'
 const pieces=desc.split(' · ')
 if(c.measureText(desc).width>237&&pieces.length>1){
 const last=pieces.pop()
 label(pieces.join(' · '),x+208,y+61,16,'#332941');label(last,x+208,y+80,16,'#332941')
 }else label(desc,x+208,y+72,Math.min(18,17*235/c.measureText(desc).width),'#332941')
 c.restore()
 const price=Math.floor(cost/2)
 btn((confirm?'판매 확정':'판매')+'   +'+price.toLocaleString('en-US')+' G',x+89,y+92,237,44,()=>sell(id),confirm?'#b53031':'#375365',18)
 }
 const pending=ids.includes(sale)
 const msg=pending?items[group7(sale)][slot7(sale)][0]+' 판매를 한 번 더 눌러 확정하세요':receiptEnd>t?receipt:active?'별빛 강화 적용 중  ·  피해 +18%':j<2?'별빛 강화   ·   30초 동안 피해 +18%':'별빛 강화는 대장장이와 마법 상점에서 가능해요'
 label(msg,403,574,Math.min(21,600/msg.length),pending?'#ffbd87':'#fff1bf')
 if(active)bar(116,605,568,10,cap((p.forge7-t)/30,0,1),'#ffda67')
 if(active||j<2){
 const ok=!active&&p.gold>=1000&&!pending
 board51(active?'강화 중   '+Math.ceil(p.forge7-t)+'초':pending?'판매 선택 중':ok?'별빛 강화    1,000 G':(1000-p.gold)+' G 부족',736,545,380,70,()=>{if(ok){if(live)sendMove('forge',0,null,shop);else forge7()}},ok?cream:'#385162',22)
 }else label('강화 불가',924,576,21,'#bad1de')
}
}
module.exports=s=>{
 const i=s.indexOf('function badgeItem('),j=s.indexOf('let page40=0',i)
 const source=icons27.toString()
 if(i<0||j<i||!s.includes('function market(){'))throw Error('inventory')
 return (s.slice(0,i)+source.slice(source.indexOf('{')+1,-1)+s.slice(j)).replace('function market(){','function market(){\n if(bag)return inventory27()')
}
