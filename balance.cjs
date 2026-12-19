const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('const growth36='))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function baseHP(id){',`const growth36=[5,5,10,6,5,9,5,10,8,5,9,10]
const splash36=[0,0,.65,0,0,.42,0,.57,0,0,.5,.57]
function baseHP(id){`)
 edit('[1200,850,780,1150,1150,720,1150,720,920,1200,720,720]','[1200,950,805,1150,1190,720,1150,780,920,1200,720,795]')
 edit('[76,88,72,68,69,72,69,75,82,76,72,68]','[74,80,75,79,64,76,67,83,84,74,77,77]')
 edit('b.atk+=7','b.atk+=growth36[Math.floor(b.id/3)]')
 edit('(.01+(h.buff34','((h.i===2?.014:.01)+(h.buff34')
 edit('1.65:1.45,.9','1.65:1.45,h.id<9?1.12:1')
 edit('if(isGunner(h)){',`
 if(h.i===2){
 const splash=v*splash36[Math.floor(h.id/3)]
 for(const b of a.m)if(b!==m&&b.hp>0&&d(b,m)<62)hit(a,h,b,splash)
 }
 if(isGunner(h)){`)
 edit('h.id<3||h.id>=27?.52:.4','h.id<3||h.id>=27?.43:.35')
 if(file.endsWith('.html')){
 edit('2.5D · 35</title>','2.5D · 36</title>')
 edit("+'     사거리 '+[67,214,190][i]", "+' (+ '+growth36[job]+'/레벨)    사거리 '+[67,214,190][i]+(i===2?'   평타 범위 피해 '+Math.round(splash36[job]*100)+'%':'')")
 }
 fs.writeFileSync(file,s)
}
