const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function compare39('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 38</title>','2.5D · 39</title>')
edit('function market(){',`
const picks39=[
 [0,2,12],[1,3,12],[3,10,13],[2,0,12],
 [0,1,12],[2,11,12],[1,2,10],[2,10,11],
 [1,0,10],[0,1,13],[2,11,12],[3,10,12]
]
function compare39(id,h){
 const pair=(a,b)=>a+' → '+(h.has.has(id)?a:b)
 switch(id){
 case 0:return '공격력  '+pair(h.atk,h.atk+24)
 case 1:{
 const rate=[1,isBow(h)?1.65:1.45,h.id<9?1.12:1][h.i]
 const mod=1+h.l*.01+(h.has.has(1)?.25:0)
 return '기본 공속  '+pair((rate*mod).toFixed(2),(rate*(mod+.25)).toFixed(2))+'회/초'
 }
 case 2:return 'HP '+pair(h.H,h.H+350)+'   방어 '+pair(h.def,h.def+15)
 case 3:return '기본 이동 속도  '+pair(100,120)+'%'
 case 10:return '스킬 직접 피해 배율  '+pair(100,128)+'%'
 case 11:{
 const regen=h.i===2?1.4:1
 return '기본 마나 회복  '+pair(regen,(regen+.7).toFixed(1))+'%/초'
 }
 case 12:return '궁극기 대기 시간  '+pair(35,28)+'초'
 case 13:return '궁극기 마나  '+pair(costTable[h.i][3],costTable[h.i][3]*.8)
 }
}
function gear39(id,x,y,name,desc,cost,bag,h){
 const rank=cost>=900?2:cost>=600?1:0
 const hue=['#246852','#2159a1','#773d9c'][rank],owned=h.has.has(id)
 const job=Math.floor(h.id/3),rec=!owned&&picks39[job].includes(id)
 box(x+92,y+9,58,30,hue,10)
 label(['일반','희귀','영웅'][rank],x+121,y+24,16,'white')
 label(name,x+(rec?224:276),y+24,22,'#352643')
 if(rec){
 box(x+298,y+9,118,30,'#ffe09a',10)
 label(jobs[job]+' 추천',x+357,y+24,16,'#743712')
 }
 if(owned||bag)label(desc,x+253,y+54,18,'#514338')
 else{
 label(desc,x+253,y+50,16,'#64513c')
 label(compare39(id,h),x+253,y+73,18,'#126049')
 }
}
function market(){`)
edit("label(name,x+246,y+25,24,tones[group])\n label(live&&sideNo?desc.replaceAll('토끼','양'):desc,x+246,y+59,18,'#5a4c40')",`if(group<2)gear39(id,x,y,name,desc,cost,bag,p)
 else{
 label(name,x+246,y+25,24,tones[group])
 label(live&&sideNo?desc.replaceAll('토끼','양'):desc,x+246,y+59,18,'#5a4c40')
 }`)
edit('구매 즉시 장착   ·   같은 장비는 하나만 착용','현재 → 장착 후   ·   일시 효과 제외   ·   구매 즉시 장착')
fs.writeFileSync(file,s)
