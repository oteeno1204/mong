// node v2/winrate.cjs game.cjs 0 12 — each block pairs six draws with side swaps.
const fs=require('fs'),mod={},math=Object.create(Math)
let seed,order
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const src=fs.readFileSync(process.argv[2]||'game.cjs','utf8')
.replace('pool.splice(Math.floor(Math.random()*pool.length),1)[0]','order()[n]')
.replace('return {step,input,snapshot}','return {step,heroes,teams,winner:()=>won,done:()=>mode==="result"}')
new Function('module','require','Math','order',src)(mod,require,math,()=>order)
const seats=Array.from({length:6},(_,i)=>({name:'AI·'+i,bot:true,team:+(i>=3)}))
const assert=require('node:assert/strict')
for(let block=Number(process.argv[3]||0);block<Number(process.argv[4]||12);block++){
 seed=91037+block*37957
 const ids=Array.from({length:36},(_,i)=>i)
 for(let i=35;i>0;i--){const j=Math.floor(math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 for(let j=0;j<6;j++)for(let swap=0;swap<2;swap++){
  const key=block*6+j
  order=Array.from({length:6},(_,i)=>ids[j*6+(i+swap*3)%6])
  seed=20309+key*8191
  const g=mod.exports(seats),hs=g.teams.flatMap(a=>a.h)
  assert.deepEqual(hs.map(h=>h.id),order)
  for(let i=0;i<90;i++)g.step()
  let ticks=0
  while(!g.done()&&ticks<14400){g.step();ticks++}
  assert(g.done()&&[0,1,2].includes(g.winner()))
  console.log([key,swap,g.winner(),ticks,...order,...hs.map(h=>h.kill),...hs.map(h=>h.deaths)].join(','))
 }
}
