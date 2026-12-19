const assert=require('node:assert/strict'),fs=require('node:fs')
const mod={}
new Function('module','require',fs.readFileSync('game.cjs','utf8').replace('return {step,input,snapshot}','return {step,input,snapshot,cast,basicV,reflectV,rankV,tickV,reachV,hero,types,fall33,advance(dt){t+=dt},get a(){return teams[0]}}'))(mod,require)
const seats=Array.from({length:6},(_,i)=>({name:'p'+i,team:i%2,seen:Date.now()}))
function trial(id){
 const g=mod.exports(seats)
 for(let i=0;i<91;i++)g.step()
 const a=g.a,h=a.h[0]
 Object.assign(h,g.hero(g.types[Math.floor(id/3)]),{id,name:'p0',x:500,y:300,lv:[3,3,3,1],mp:1000,hp:1500,H:2000,l:6})
 a.m.forEach((b,i)=>Object.assign(b,{x:535+i*2,y:300+i%2,hp:10000,H:10000,born:-2,g:0}))
 return {g,a,h,b:a.m[0],fire:()=>g.basicV(h,a,a.m.find(b=>b.hp>0),100),cast:k=>g.cast(h,k,a),run:n=>{for(let i=0;i<n;i++){g.advance(1/30);g.tickV(h,a,1/30)}}}
}
for(let id=0;id<36;id++){
 const {a,h,fire,cast,run,g}=trial(id)
 fire();run(20)
 for(const k of [0,1,2,3]){cast(k);assert(h.cd[k]>0,id+' '+k);run(5)}
 assert(a.m.every(b=>Number.isFinite(b.hp+b.x+b.y)))
 JSON.stringify(g.snapshot(seats[0],0))
}
for(const n of [0,2,6]){
 const {h,a,fire}=trial(3);h.has=new Set(Array.from({length:n},(_,i)=>i));fire()
 assert.equal(a.m.filter(b=>b.hp<10000).length,n+1)
}
{
 const {a,fire,cast}=trial(4);for(const b of a.m)b.hp=1
 fire();assert.equal(a.m.filter(b=>b.hp<=0).length,5)
 cast(3);fire();assert(a.m.every(b=>b.hp<=0))
}
{
 const {b,h,fire,run}=trial(5);fire();assert.equal(b.hp,10000);run(4);assert(b.hp<10000)
}
{
 const {a,b,h,g,cast}=trial(9)
 g.reflectV(a,h,b);const first=10000-b.hp;cast(1);const hp=b.hp;g.reflectV(a,h,b);assert(hp-b.hp>first)
}
{
 const {a,h,g,cast,run}=trial(16)
 cast(0);assert.equal(g.rankV(h),1);cast(1);assert.equal(g.rankV(h),2);cast(3);assert.equal(g.rankV(h),4)
 run(500);assert.equal(g.rankV(h),2);h.hp=0;g.fall33(a,h);assert.equal(g.rankV(h),2);assert(!h.v2.dragon)
}
{
 const {g,h,cast}=trial(0);const range=g.reachV(h);cast(2);assert(g.reachV(h)>range)
}
console.log('V2 combat checks passed')
