const assert=require('node:assert/strict')
const cp=require('node:child_process')
const child=cp.spawn(process.execPath,['server.cjs'],{env:{...process.env,PORT:'18085'},stdio:['ignore','pipe','inherit']})
async function run(){
async function send(op,m={},extra={}){
 let res=await fetch('http://127.0.0.1:18085/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,code:m.code,token:m.token,...extra})})
 return res.json()
}
for(let n=2;n<=6;n++){
 let a=[await send('create',{},{name:'p0'})]
 for(let i=1;i<n;i++)a.push(await send('join',{code:a[0].code},{name:'p'+i}))
 for(let m of a)await send('ready',m)
 assert(!(await send('launch',a[1])).game)
 let data=await send('launch',a[0])
 let heroes=data.game.sides.flatMap(s=>s.h)
 assert.equal(heroes.length,6)
 assert.equal(heroes.filter(h=>h.name.startsWith('AI')).length,6-n)
 assert((await send('join',{code:a[0].code},{name:'extra'})).error)
 await send('leave',a[0])
 await new Promise(r=>setTimeout(r,400))
 let g=(await send('poll',a[1])).game
 assert(g.sides[0].h[0].nextBot)
 assert.equal(g.sides[0].h[0].pilot,'left')
 if(n===2){await new Promise(r=>setTimeout(r,5250));let back=await send('resume',a[1]);assert.equal(back.game.sides[1].h[0].pilot,'human');assert.equal(back.game.sides[1].h[1].pilot,'bot')}
 console.log(n,'ok')
 for(let m of a.slice(1))await send('leave',m)
}
let members=Array.from({length:6},(_,i)=>({team:i%2,hero:Math.floor(i/2)*3,name:'p'+i,seen:Date.now()-6000}))
let game=require('./game.cjs')(members)
for(let i=0;i<1800;i++)game.step()
let snap=()=>game.snapshot(members[0],0).sides.flatMap(s=>s.h)
console.log(snap().map(h=>[h.kill,h.l]))
assert(snap().every(h=>h.kill>0))
assert.equal(snap()[0].pilot,"away")
members[0].seen=Date.now()
game.input(members[0],{epoch:1,x:1})
assert.equal(snap()[0].pilot,"human")
if(!snap()[0].dead)assert(!snap()[0].nextBot)
}
child.stdout.once('data',()=>run().finally(()=>child.kill()))
