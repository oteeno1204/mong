const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function guard40('))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit("items[2].push(",`
items[0].push(['새싹 목걸이','직접 처치 시 생명력 회복',750],['달곰 방패','내 HP 40% 이하일 때 피해 감소',1100],['불꽃 송곳니','내 HP 50% 이하일 때 피해 증가',1500],['왕관 파쇄기','보스에게 주는 피해 증가',1800])
items[1].push(['이슬 귀걸이','직접 처치 시 마나 회복',700],['별사냥 부적','정예·거대 몬스터 피해 증가',1100],['혜성의 서','궁극기 직접 피해 증가',1650],['새벽 수정구','첫 번째 스킬 직접 피해 증가',1500])
function guard40(h){return h.has.has(5)&&h.hp<=h.H*.4?.78:1}
function power40(h,m){
 return (h.has.has(6)&&h.hp<=h.H*.5?1.24:1)*(m.g===3&&h.has.has(7)?1.4:
 (m.g===1||m.g===2)&&h.has.has(15)?1.25:1)
}
function skill40(h,k){return k===3&&h.has.has(16)?1.45:k===0&&h.has.has(17)?1.32:1}
function recover40(h){
 if(h.dead)return
 if(h.has.has(4))h.hp=Math.min(h.H,h.hp+6)
 if(h.has.has(14))h.mp=Math.min(h.M,h.mp+4)
}
items[2].push(`)
 edit('if(m.weak>t)v*=1.25','v*=power40(h,m);if(m.weak>t)v*=1.25')
 edit('h.kill++;trigger35','h.kill++;recover40(h);trigger35')
 edit('hero.hp-=hero.H*.12','hero.hp-=guard40(hero)*hero.H*.12')
 edit('h.hp-=1.30','h.hp-=guard40(h)*1.30')
 edit('(h.has.has(10)?1.28:1),r=', '(h.has.has(10)?1.28:1)*skill40(h,k),r=')
 edit('[[2,0,1,3],[1,0,3,2],[10,11,12,13]][h.i].find','[[2,0,1,3,5,6],[1,0,3,2,4,7],[10,11,12,13,14,17]][h.i].find')
 if(file==='game.cjs'){
 edit('k<0||k>13','k<0||k>17')
 edit("op==='buy'&&k<4","op==='buy'&&k<items[j].length")
 }else{
 edit('2.5D · 39</title>','2.5D · 40</title>')
 edit('const iconPaths=',`shopArt[0].push('M0 15L-3 3Q-18 3 -16 -13Q-3 -13 0 -3Q3 -13 16 -13Q18 3 3 3Z','M0 -16L15 -10V1Q14 12 0 17Q-14 12 -15 1V-10Z','M-12 -14L12 -10Q14 7 -9 17Q-2 2 -12 -14Z','M-5 16V-3H-16V-15H16V-3H5V16Z')
shopArt[1].push('M0 -16Q23 12 0 16Q-23 12 0 -16Z','M0 -17L5 -6L17 -4L8 4L11 16L0 10L-11 16L-8 4L-17 -4L-5 -6Z','M-16 -13L0 -9L16 -13V12L0 16L-16 12Z','M0 -16A13 13 0 1 1 -.1 -16M-9 15H9L6 10H-6Z')
const iconPaths=`)
 edit("'#70d99d']","'#70d99d','#56c686','#83aaff','#ff6436','#ffb82e']")
 edit("'#6fe8e2']","'#6fe8e2','#59dcff','#f99cec','#ae8cff','#ff996d']")
 edit('twinkle(15,-14,4,', "if(k>=4)twinkle(0,-3,7,k>=6?'#a74119':'#305494');twinkle(15,-14,4,")
 edit('const picks39=',`let page40=0
const extra40=[[5,16],[7,17],[4,16],[5,17],[6,15],[4,14],[6,16],[5,14],[7,15],[6,17],[5,14],[4,17]]
const picks39=`)
 edit('case 0:return \'공격력',`case 4:return '처치당 HP  0 → +6'
 case 5:return '받는 피해  100 → 78%'
 case 6:return '주는 피해  100 → 124%'
 case 7:return '보스 피해  100 → 140%'
 case 14:return '처치당 MP  0 → +4'
 case 15:return '정예·거대 피해  100 → 125%'
 case 16:return '궁극기 피해  100 → 145%'
 case 17:return '첫 스킬 피해  100 → 132%'
 case 0:return '공격력`)
 edit('const rank=cost>=900','const rank=cost>=1500?3:cost>=900')
 edit("'#773d9c'][rank]","'#773d9c','#af470c'][rank]")
 edit("'일반','희귀','영웅'","'일반','희귀','영웅','전설'")
 edit('rec=!owned&&picks39[job].includes(id)','rec=!owned&&(picks39[job].includes(id)||extra40[job].includes(id))')
 edit('shop=j;receiptEnd=0;bag=false','shop=j;receiptEnd=0;page40=0;bag=false')
 edit('let ids=bag?[...p.has]:items[j].map((_,k)=>j*10+k)',`let ids=bag?[...p.has]:items[j].map((_,k)=>j*10+k)
 if(!bag&&j<2)ids=ids.slice(page40*4,page40*4+4)`)
 edit("if(receiptEnd>t){box(298,590,604,41,",`if(!bag&&j<2){
 for(let n=0;n<2;n++){
 const x=174+n*194
 box(x,586,186,46,page40===n?'#ffdf92':'#234569',14)
 label(n?'특수 · 전설':'기본 장비',x+93,609,20,page40===n?'#58350c':'#fff7da')
 zone(x,584,186,50,()=>{page40=n;sale=-1})
 }
 label(receiptEnd>t?receipt:'개인 골드 사용  ·  전투 진행 중',796,609,18,'#ffefbe')
 }else if(receiptEnd>t){box(298,590,604,41,`)
 }
 fs.writeFileSync(file,s)
}
