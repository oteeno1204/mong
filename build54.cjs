const fs=require('fs'),code=fs.readFileSync('identity54.js','utf8')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function cast54('))continue
 function edit(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 edit('function tick53(h,a,dt){',code+'\nfunction tick53(h,a,dt){')
 edit('\n petsTick53(h,a,dt)','\n tick54(h,a);petsTick53(h,a,dt)')
 edit('h.deaths++;h.pets53','h.deaths++;h.art54=null;h.pets53')
 edit('if(m.hp<=0){h.kill++;','if(m.hp<=0){relay54(a,h,m);h.kill++;')
 edit('\nperform53(h,a,k,m,v)\n','\ncast54(h,a,k,m,v)\n')
 edit(' const near=manual||nearest(h,a.m)||h',' if(h.id===12&&!k&&h.art54?.until>t)return h.art54\n const near=manual||nearest(h,a.m)||h')
 edit('  if(!target||d(h,target)>360||d(o,h)>370){',`  if(o.fixed){
   if(target&&d(o,target)<o.fixed&&o.at<=t){o.at=t+(h.pact53>t?.45:.85);o.bite=t;trace53(h,o,target,o.type);hit(a,h,target,o.value)}
   continue
  }
  if(!target||(!(o.command>t)&&(d(h,target)>360||d(o,h)>370))){`)
 edit('function titleOf(id,k){',`for(const [id,k,name,desc] of [
 [15,0,'별자리','별 둘을 배치해 사이의 적 타격'],[15,2,'별의계약','별 배치와 사격 가속'],[15,3,'은하진','별 4개 배치 후 둘은 추적'],
 [16,0,'눈꽃키우기','16초 안에 재소환해 성장'],[16,3,'겨울여왕','최대 성장과 가속, 아군 보호'],
 [17,1,'사냥지시','화염 덫에 늑대 집결'],[17,3,'야수행진','지정 지점에 늑대 넷 돌격'],
 [12,0,'그림자귀환','순간이동 후 2.8초 내 복귀 가능'],
 [26,1,'그물포탑','그물과 자동 포탑 설치'],[24,0,'삼연산탄','최대 3연사, 다른 기술로 장전']
])Object.assign(book53[id][k],{name,desc})
function titleOf(id,k){`)
 if(file.endsWith('html')){
 edit('2.5D · 53</title>','2.5D · 54</title>')
 edit('c.translate(o.x,o.y);c.globalAlpha*=cap((o.end-t)', 'c.translate(o.x,o.y);if(o.rank)c.scale(.9+o.rank*.22,.9+o.rank*.22);c.globalAlpha*=cap((o.end-t)')
 edit('   for(const o of h.zones53||[]){',`   const s=h.art54,stars=(h.pets53||[]).filter(o=>o.fixed)
   if(h.id===15&&stars.length===2){const [u,w]=stars;stroke(u.x,u.y,w.x,w.y,'#e8972a88',10);stroke(u.x,u.y,w.x,w.y,'#fff6a2',3)}
   if(s?.until>t&&[1,12,32].includes(h.id)){
    stroke(h.x,h.y,s.x,s.y,h.id===32?'#409743':'#ceaeff',4)
    if(h.id===32){for(let i=0;i<10;i++)twinkle(s.x+(h.x-s.x)*i/10,s.y+(h.y-s.y)*i/10,6,'#f599be')}
    else{c.save();c.globalAlpha*=.52;doll(h,s.x,s.y);c.restore()}
   }
   for(const o of h.zones53||[]){`)
 edit('radar28(b)\nif(!p.dead',`radar28(b)
if(!p.dead&&shop<0&&mode==='play'){
 const s=p.art54||{},tip=tips54[p.id],count=p.id===3?Math.floor((s.n||0)/90)+'/4':p.id===4?t-(s.stop||0)>=1.5?'준비':'조준':p.id===16?(p.pets53?.[0]?.rank||0)+'/4':p.id===24?(3-(s.n||0))+'발':s.until>t?Math.ceil(s.until-t)+'초':''
 box(10,80,305,32,'#163a3fdf',12);label(tip,145,96,Math.min(16,248/tip.length),'#fff6d2');label(count,289,96,14,'#ffe376')
}
if(!p.dead`)
 edit("else c.arc(scope==='지점'?d(p,o):0","else c.arc(scope==='지점'||(scope==='소환'&&(p.id===15||p.id===17&&k===3))?d(p,o):0")
 }
 fs.writeFileSync(file,s)
}
