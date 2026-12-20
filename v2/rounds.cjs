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
  let tick=0,peak=0,recover=0,first=0,empty=0
  const samples=[]
  while(tick<30*300&&!game.done()){
   const clocks=game.teams.map(a=>a.clock)
   game.step();tick++
   if(tick%900===0)samples.push(Math.max(...game.teams.map(a=>a.m.length)))
   if(game.teams.every(a=>!a.q&&!a.m.length))empty++
   for(const a of game.teams){
    if(!first&&a.clock)first=tick
    if(clocks[a.side]&&!a.clock)recover++
    peak=Math.max(peak,a.q)
   }
  }
  console.log([r,j,Math.round(tick/30),Math.round(first/30),peak,recover,empty,Number(game.done()),...samples].join(','))
 }
}
