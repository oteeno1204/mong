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
 for(const k of [0,1,2,3]){cast(k);assert(h.cd[k]>0,id+' '+k);run(18)}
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
{
 const {h,fire,cast,run}=trial(1)
 cast(1);assert.equal(h.cd[1],0)
 for(let i=0;i<6;i++)fire()
 assert.equal(h.v2.copies.length,1)
 const x=h.v2.copies[0].x
 cast(1);assert.equal(h.x,x)
 cast(3);assert.equal(h.v2.copies.length,9)
 run(260);assert.equal(h.v2.copies.length,0)
}
{
 const {h,cast,run}=trial(2)
 run(1);for(let i=0;i<50;i++){h.x+=5;run(1)}
 assert.equal(h.v2.energy,100)
 cast(0);assert.equal(h.v2.energy,0)
 cast(3);const mp=h.mp;cast(0);assert.equal(h.mp,mp);assert.equal(h.v2.energy,100)
}
{
 const {h,b,cast,run}=trial(6)
 cast(3);run(60);assert.equal(b.hp,10000);cast(2);assert(b.hp<10000)
 h.mp=0;cast(1);run(12);assert(h.mp>0);const mp=h.mp;h.x+=12;run(10);assert.equal(h.mp,mp)
}
{
 const {h,b,cast,run}=trial(7)
 const mp=h.mp;cast(2);assert.equal(h.mp,mp);assert.equal(h.cd[2],0)
 cast(0);run(30);assert(b.iceV>1);const hp=b.hp;cast(2);assert.equal(b.iceV,0);assert(b.hp<hp)
}
{
 const {h,a,b,g,cast}=trial(8)
 h.mp=h.M;a.m.length=2;const z=a.m[1];z.x=876
 g.cast(h,1,a,{x:710,y:300});cast(2);const mp=h.mp;cast(0)
 assert(b.hp<10000&&z.hp<10000);assert.equal(h.mp,mp-48)
}
{
 const {a,h,cast,run}=trial(10)
 for(const o of a.h)o.hp=o.H
 cast(3);run(1);assert(!h.v2.light&&!h.v2.fire)
 h.hp-=300;cast(0);assert.equal(h.hp,h.H);assert.equal(h.v2.light,Math.min(660,h.atk*8))
 run(1);assert(a.m.some(o=>o.echoes?.length))
}
console.log('Alpha 2 hero checks passed')
