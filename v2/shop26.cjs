function shopUI26(){
const grades26=['일반','희귀','영웅','전설']
const colors26=['#29785d','#2569ae','#8346aa','#b55315']
const lights26=['#95edb8','#8ddcff','#e7adff','#ffd56a']
let filter26=0
function grade26(cost){return cost>=1500?3:cost>=900?2:cost>=600?1:0}
function list26(j){
 const job=Math.floor(p.id/3)
 const all=items[j].map(([name,desc,cost,,theme],k)=>{
 const id=itemId7(j,k)
 const rec=k>=8?theme===fav7(p,j):picks39[job].includes(id)||extra40[job].includes(id)
 return {id,k,name,desc,cost,rec,rank:grade26(cost)}
 }).sort((a,b)=>a.cost-b.cost||Number(b.rec)-Number(a.rec)||a.k-b.k)
 return [all,all.filter(o=>o.rec),...grades26.map((_,i)=>all.filter(o=>o.rank===i))]
}
function gem26(x,y,r,col){
 c.save();c.translate(x,y);c.rotate(Math.PI/4)
 box(-r,-r,r*2,r*2,col,3);box(-r+2,-r+2,r,r,'#ffffff94',2);c.restore()
}
function card26(j,o,x,y){
 const {id,k,name,desc,cost,rec,rank}=o,why=reason(j,k,p,teams[1]),owned=p.has.has(id)
 const col=colors26[rank],light=lights26[rank],fresh=receiptEnd>t&&receipt.startsWith(name+' 적용')
 box(x,y+3,425,167,'#071b27',16)
 box(x,y,425,167,fresh?'#66ffd2':light,16)
 box(x+3,y+3,419,161,owned?'#e0f4e4':'#fff5df',14)
 box(x+4,y+4,417,38,col,12)
 gem26(x+20,y+23,7,light);label(grades26[rank],x+51,y+23,17,'white')
 label(name,x+205,y+22,Math.min(21,232/name.length),'#fffce8')
 if(rec){box(x+344,y+9,68,27,'#ffdf80',10);label('추천',x+378,y+22,17,'#653414')}
 dot(x+49,y+83,36,col);badgeItem(j,k,x+49,y+82)
 if(fresh){
 const v=cap((t+2-receiptEnd)/.9,0,1)
 for(let i=0;i<8;i++){const a=i*TAU/8+v;twinkle(x+49+37*Math.cos(a),y+82+34*Math.sin(a),7*(1-v),'#ffb21b')}
 }
 label(desc,x+254,y+62,Math.min(19,313/desc.length),'#38283a')
 const info=owned?'착용 효과 적용 중':compare39(id,p)
 label(info,x+254,y+89,Math.min(17,311/info.length),'#11614f')
 jewel(x+31,y+139,14,'#fffcbd','#efac29');label('G',x+31,y+139,15,'#8d4e14')
 label(cost.toLocaleString('en-US'),x+98,y+139,22,cost>p.gold&&!owned?'#a93431':'#624023')
 if(why){
 box(x+162,y+109,251,49,owned?'#206451':'#605968',14)
 label(owned?'장착 중':why,x+287,y+134,19,'#ffffff')
 }else{
 box(x+162,y+112,251,49,'#0c4e46',14)
 const g=c.createLinearGradient(0,y+108,0,y+157)
 g.addColorStop(0,'#269578');g.addColorStop(1,'#116353')
 box(x+162,y+108,251,49,g,14)
 label('구매 · 장착',x+287,y+133,21,'#fff9cf')
 zone(x+162,y+106,251,56,()=>buy(j,k))
 }
}
function equipment26(j){
 const lists=list26(j),rows=lists[filter26],last=Math.max(1,Math.ceil(rows.length/4))
 page40=cap(page40,0,last-1)
 const a=teams[0],b=teams[1]
 zone(0,0,1200,660,()=>shop=-1);box(0,0,1200,660,'#061a30a3',0)
 zone(60,85,1080,560,()=>{})
 panel50(60,85,1080,560)
 box(71,96,1058,80,tones[j],15)
 npc(j,120,136,74)
 label(shops[j],243,121,26,cream);label(npcNames[j],243,153,17,'#ffeaac')
 box(374,108,224,56,'#102d3c',17)
 jewel(409,136,17,'#fffbac','#ea9716');label('G',409,136,17,'#8e4b0e')
 label(p.gold.toLocaleString('en-US'),505,136,25,'#ffdf77')
 board51('보유 장비   '+p.has.size+'/6',668,107,261,58,()=>{bag=true;sale=-1},cream,21)
 board51('×',1043,105,74,62,()=>shop=-1,cream,32)
 bar(82,193,160,13,p.hp/p.H,'#64e981');bar(252,193,127,13,p.mp/p.M,'#47c8ff')
 const alert=a.clock?'위험! '+a.m.length+'마리 · '+Math.ceil(a.clock-t)+'초 남음':a.warn43?warning43(a):b.wind?'상대 주문까지 '+Math.ceil(b.wind-t)+'초':''
 label(alert||(p.has.size===6?'장비가 가득 찼어요. 보유 장비에서 판매하세요':'현재 → 장착 후   ·   구매 즉시 장착   ·   전투 진행 중'),749,200,18,alert?'#ffcd9b':'#f3edce')
 const names=['전체','추천',...grades26]
 names.forEach((name,i)=>{
 const y=221+i*60,active=i===filter26,col=i<2?'#ffe28a':lights26[i-2]
 box(77,y,174,53,active?col:'#0c2734',13)
 if(!active)gem26(97,y+26,7,col)
 label(name,145,y+26,21,active?'#122933':col)
 box(188,y+10,52,33,active?'#ffffff91':'#23434c',11)
 label(lists[i].length,214,y+26,18,active?'#263235':'#fff8da')
 zone(77,y,174,53,()=>{filter26=i;page40=0;sale=-1})
 })
 rows.slice(page40*4,page40*4+4).forEach((o,i)=>card26(j,o,263+i%2*434,222+Math.floor(i/2)*178))
 const msg=receiptEnd>t?receipt:filter26===1?heroes[p.id]+' 추천 장비  ·  낮은 가격순':'낮은 가격순   ·   보유 장비에서 별빛 강화'
 label(msg,376,605,Math.min(19,564/msg.length),'#ffe59d')
 board51('‹',792,578,91,55,()=>page40=(page40+last-1)%last,cream,31)
 label((page40+1)+' / '+last,956,605,21,cream)
 board51('›',1028,578,91,55,()=>page40=(page40+1)%last,cream,31)
}
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const code=shopUI26.toString()
 edit('function market(){',code.slice(code.indexOf('{')+1,-1)+'\nfunction market(){\n if(!bag&&shop>=0&&shop<2)return equipment26(shop)')
 edit('receiptEnd=0;page40=0;bag=false','receiptEnd=0;filter26=0;page40=0;bag=false')
 edit('const rank=cost>=1500?3:cost>=900?2:cost>=600?1:0','const rank=grade26(cost)')
 edit("const hue=['#246852','#2159a1','#773d9c','#af470c'][rank]","const hue=colors26[rank]")
 edit("label(['일반','희귀','영웅','전설'][rank]","label(grades26[rank]")
 edit("if(receiptEnd>t)label(receipt,600,609,19,cream)","if(receiptEnd>t){label(receipt,600,609,19,cream);if(p.forge7>t)for(let i=0;i<6;i++)twinkle(368+i*92,581,4+2*Math.sin(t*6+i),'#ffdb63')}")
 return s
}
