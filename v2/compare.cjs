// Seeded six-player server rounds. Same schedule across builds, every seat twice per 12 runs.
const fs=require('fs'),mod={},math=Object.create(Math)
let seed,order
math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const src=fs.readFileSync(process.argv[2]||'game.cjs','utf8')
.replace('pool.splice(Math.floor(Math.random()*pool.length),1)[0]','order()[n]')
.replace('return {step,input,snapshot}','return {step,heroes,teams,done:()=>mode==="result"}')
new Function('module','require','Math','order',src)(mod,require,math,()=>order)
const seats=Array.from({length:6},(_,i)=>({name:'AI·'+i,bot:true,team:+(i>=3)}))
for(let r=+process.argv[3]||0;r<(+process.argv[4]||12);r++){
 seed=31013+Math.floor(r/6)*291
 const pool=Array.from({length:36},(_,i)=>i)
 for(let i=35;i;i--){const j=Math.floor(math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 for(let j=0;j<6;j++){
  order=Array.from({length:6},(_,i)=>pool[(i+r)%6*6+(j+i*r)%6])
  seed=87873+r*3001+j*113
  const game=mod.exports(seats),hs=game.teams.flatMap(a=>a.h)
  for(let i=0;i<90;i++)game.step()
  for(const h of hs){
   let gold=h.gold;h.earned=h.alive=0
   Object.defineProperty(h,'gold',{get(){return gold},set(n){if(n>gold)h.earned+=n-gold-(n-gold===650&&h.id===33?500:0);gold=n}})
  }
  let ticks=0,peak=0
  const phases=new Map(hs.map(h=>[h,[]]))
  while(ticks<14400&&!game.done()){
   game.step();ticks++;peak=Math.max(peak,...game.teams.map(a=>a.q))
   for(const h of hs)if(!h.dead)h.alive++
   if(ticks===3000||ticks===7500)for(const h of hs)phases.get(h).push(h.kill,h.alive,h.l)
  }
  for(const h of hs)console.log([r,j,h.id,game.heroes[h.id],ticks,h.kill,h.alive,h.earned,h.deaths,Math.round(h.damage),peak,h.l,Number(game.done()),h.has.size,...phases.get(h)].join(','))
 }
}
