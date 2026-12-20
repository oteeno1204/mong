const assert=require('node:assert/strict'),fs=require('node:fs')
const mod={}
new Function('module','require',fs.readFileSync('game.cjs','utf8').replace('return {step,input,snapshot}','return {step,input,snapshot,slam33,threat37,flush10,extras10,coldV,phase9,scale9,damage9,rate,healV,resist14,curve15,send14,pressure9,spawn,get sides(){return teams},get now(){return t},items,places,itemId7,slot7,group7,bonus7,formV,defV,useBrewV,brewV,setPoleV,beginChargeV,chargeV,rootedV,cast,hit,corpseV,sizeV,woundV,basicV,reflectV,rankV,tickV,reachV,skillV,thresholdV,hero,types,fall33,advance(dt){t+=dt},get a(){return teams[0]}}'))(mod,require)
const seats=Array.from({length:6},(_,i)=>({name:'p'+i,team:i%2,seen:Date.now()}))
function trial(id){
 const g=mod.exports(seats)
 for(let i=0;i<91;i++)g.step()
 const a=g.a,h=a.h[0]=g.hero(0)
 Object.assign(h,g.hero(g.types[Math.floor(id/3)]),{id,name:'p0',x:500,y:300,lv:[3,3,3,1],mp:1000,hp:1500,H:2000,l:6})
 while(a.m.length<20)a.m.push({})
 a.m=a.m.map((b,i)=>Object.assign({},{x:535+i*2,y:300+i%2,hp:10000,H:10000,born:-2,g:0}))
 return {g,a,h,b:a.m[0],fire:()=>g.basicV(h,a,a.m.find(b=>b.hp>0),100),cast:k=>g.cast(h,k,a),run:n=>{for(let i=0;i<n;i++){g.advance(1/30);g.tickV(h,a,1/30)}}}
}
for(let id=0;id<36;id++){
 const {a,h,fire,cast,run,g}=trial(id)
 fire();run(20)
 if(id===23)h.v2.souls=20
 if(id===33)h.gold=2000
 if(id===35)h.v2.bag=[{kind:1,grade:1,id:0}]
 for(const k of id===29?[0,2,1,3]:[0,1,2,3]){if(id===21&&k!==2)g.corpseV(h,h);cast(k);assert(h.cd[k]>0,id+' '+k);run(18)}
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
 h.hp-=300;cast(0)
 const restored=h.H*.21*1.16*.59
 assert(Math.abs(h.hp-(h.H-300+restored))<1e-8)
 assert(Math.abs(h.v2.light-Math.min(restored*2.2,h.atk*8))<1e-8)
 run(1);assert(a.m.some(o=>o.echoes?.length))
}
console.log('Alpha 2 hero checks passed')
{
 const {b,h,cast}=trial(11)
 cast(0);assert(b.hp<10000);assert.equal(h.x,705)
}
{
 const {a,b,h,fire,cast}=trial(12)
 b.hp=1;a.m[1].left=false;fire();assert.equal(h.kill,1);assert.equal(h.x,a.m[1].x-24)
 cast(1);assert(h.v2.hidden>0)
}
for(const grade of [0,1,2,3]){
 const {b,h,g,fire,cast}=trial(13)
 b.g=grade;b.hp=5000;cast(3);assert.equal(g.thresholdV(h),.55)
 fire();assert.equal(b.hp<=0,grade===0)
}
{
 const {a,h,b,fire,cast,g}=trial(14)
 const mp=h.mp;cast(2);assert.equal(h.mp,mp)
 cast(3);b.hp=1;fire()
 assert.equal(a.m.filter(o=>o.hp>0&&o.toxV).length,4)
 const z=a.m.find(o=>o.hp>0&&o.toxV);cast(2);assert(z.hp<10000&&!z.toxV)
 JSON.stringify(g.snapshot(seats[0],0))
}
{
 const {a,h,cast,run,g,fire}=trial(15)
 h.kill=11;a.m[0].hp=1;fire();assert.equal(h.v2.army.length,1)
 cast(0);cast(1);assert.equal(h.v2.army.filter(o=>o.bow).length,2)
 cast(3);assert.equal(h.v2.army.length,10);run(400);assert.equal(h.v2.army.length,5)
 h.hp=0;g.fall33(a,h);assert(!h.v2.army)
}
{
 const {b,h,cast,run,g}=trial(17)
 cast(1);assert.equal(h.cd[1],0)
 cast(0);h.v2.wolf.x=410;cast(1);assert.equal(h.x,410)
 cast(2);run(30);assert(b.x<450)
 cast(3);assert.equal(g.skillV(h,0).name,'송곳니')
 run(460);assert.equal(g.skillV(h,0).name,'불늑대')
}
console.log('Alpha 3 hero checks passed')
{
 const {g,h,cast,run}=trial(18)
 cast(0);assert.equal(h.hp,1125)
 cast(2);g.woundV(h,3000);assert.equal(h.hp,1);assert.equal(h.v2.survive,0)
 cast(3);g.woundV(h,3000);assert.equal(h.hp,1)
 run(190);g.woundV(h,3000);assert(h.hp<=0)
}
{
 const {g,h,cast,fire,run}=trial(19)
 h.hp=h.H;cast(2);fire();assert(h.v2.barrier>0)
 g.woundV(h,1);assert.equal(h.hp,h.H)
 cast(1);cast(3);assert(h.H>2900)
 h.H+=55;run(390);assert.equal(h.H,2055);assert(h.hp<=h.H)
}
{
 const {g,h,a,cast}=trial(20)
 for(const b of a.m)b.g=3
 cast(1);assert.equal(h.cd[1],0)
 h.kill=19;a.m[1].g=0;cast(1);assert(a.m[1].hp<=0&&a.m[0].hp>0)
 assert(g.sizeV(h)>1);h.kill=1000;assert.equal(g.sizeV(h),2.2)
}
{
 const {g,h,a,cast,run}=trial(21)
 cast(0);assert.equal(h.cd[0],0)
 g.hit(a,h,a.m[0],50000);assert.equal(h.v2.corpses.length,1)
 cast(0);assert.equal(h.v2.bones.length,1);cast(2);assert(h.v2.barrier>0)
 g.corpseV(h,h);run(250);assert.equal(h.v2.corpses.length,0)
 for(let i=0;i<20;i++)g.corpseV(h,h)
 cast(3);assert.equal(h.v2.bones.length,15);assert.equal(h.v2.corpses.length,5)
 cast(1);assert.equal(h.v2.corpses.length,0)
}
{
 const {g,a,h,b,cast}=trial(22)
 cast(0);g.hit(a,h,b,100)
 assert.equal(b.hp,9900);assert.equal(a.m[1].hp,9970);assert.equal(a.m[6].hp,10000)
 cast(1);g.hit(a,h,b,100);assert.equal(a.m[1].hp,9912)
 cast(3);assert.equal(a.m.filter(z=>z.linkV>0).length,20)
}
{
 const {g,a,h,b,cast,run}=trial(23)
 cast(0);assert.equal(h.cd[0],0)
 g.hit(a,h,b,50000);assert.equal(h.v2.souls,1)
 h.v2.souls=99;g.hit(a,h,a.m[1],50000);g.hit(a,h,a.m[2],50000);assert.equal(h.v2.souls,100)
 cast(0);assert.equal(h.v2.souls,95);cast(3);assert.equal(h.v2.souls,0)
 assert.equal(h.v2.volley.length,100);run(220);assert.equal(h.v2.volley.length,0)
}
console.log('Alpha 4 hero checks passed')
{
 const {h,fire,cast,g,run}=trial(24)
 for(let i=0;i<10;i++)fire()
 assert.equal(h.v2.heat,100);cast(0);assert.equal(h.v2.heat,0)
 cast(2);assert(g.rootedV(h));run(15);cast(2);assert(!g.rootedV(h))
 cast(3);for(let i=0;i<20;i++)fire();assert.equal(h.v2.heat,0)
}
{
 const {a,h,cast,fire,run,g,b}=trial(25)
 cast(0);assert.equal(h.cd[0],0)
 fire();assert.equal(b.hp,10000);run(150);assert.equal(b.hp,10000)
 cast(3);cast(0);const hp=b.hp;assert(hp<9600);run(30);assert(b.hp<hp)
 cast(2);fire();g.hit(a,h,b,50000);assert(a.m.some(z=>z.hp>0&&z.bombV?.length))
}
{
 const {a,b,h,g,cast,run}=trial(26)
 h.gold=2000
 const place=(k,x)=>g.cast(h,k,a,{x,y:300})
 place(0,445);run(130);assert(b.hp<10000)
 place(0,445);assert.equal(h.gold,1500);assert.equal(h.v2.towers[0].level,2)
 place(2,445);assert.equal(h.v2.towers.length,0)
 place(0,580);assert.equal(h.v2.towers[0].level,2);assert.equal(h.gold,1500)
 for(const x of [380,440,500,640]){run(130);place(0,x)}
 assert.equal(h.v2.towers.length,5)
 run(130);place(0,700);assert.equal(h.v2.towers.length,5)
 h.hp=0;g.fall33(a,h);assert.equal(h.v2.towers.length,5)
}
{
 const {h,b,fire,cast,run}=trial(27)
 fire();run(70);assert.equal(h.v2.combo,0)
 cast(1);run(31);assert.equal(h.v2.combo,8)
 cast(2);run(90);assert.equal(h.v2.combo,8)
 const hp=b.hp;cast(3);assert.equal(h.v2.combo,0);run(15);assert(b.hp<hp)
}
{
 const {g,h,a,b,cast,run}=trial(28)
 g.beginChargeV(h);assert(g.rootedV(h));run(61);assert.equal(g.chargeV(h),1)
 a.m[1].x=850;cast(0);assert(!g.rootedV(h));assert(a.m[1].hp<10000)
 cast(1);assert.equal(h.v2.ki,5);cast(3);run(25);assert(!h.v2.orb&&h.v2.ki===0)
 run(130);cast(2);g.beginChargeV(h);assert(!g.rootedV(h))
}
{
 const {a,h,g,b,cast,run}=trial(29)
 cast(1);assert.equal(h.cd[1],0)
 cast(0);run(5);assert(b.heldV&&b.y<h.y)
 cast(2);run(5);assert(b.heldV);a.m[1].x=650
 g.cast(h,1,a,{x:900,y:300});run(25)
 assert(!b.heldV&&b.x>800&&a.m[1].hp<10000)
 for(const z of a.m)z.g=3
 cast(3);assert.equal(h.cd[3],0)
 a.m[2].g=2;cast(3);assert(a.m[2].flightV.big)
}
console.log('Alpha 5 hero checks passed')
{
 const {h,b,cast,run}=trial(30)
 cast(0);assert(h.v2.garden[0].ready>1);cast(1);run(1);assert(b.hp<=0);assert.equal(h.kill,1)
}
{
 const {g,h,cast,run}=trial(31)
 cast(0);assert(g.defV(h)>50);cast(1);assert.equal(g.formV(h),2);cast(2);assert.equal(g.reachV(h),280)
 cast(3);assert.equal(g.formV(h),4);run(500);assert.equal(g.formV(h),3)
}
{
 const {h,b,cast,run}=trial(32)
 run(1);h.x+=35;run(8);assert(b.hp<10000);cast(3);run(180);assert(h.v2.path.length>0);run(450);assert(!h.v2.path.length)
}
{
 const {g,h,b,cast}=trial(33)
 h.gold=1500;cast(1);assert.equal(h.gold,1000);cast(2);assert.equal(h.gold,850);assert(b.hp<=0&&!h.kill)
 g.advance(12.1);g.step();assert.equal(h.gold,1500);g.step();assert.equal(h.gold,1500)
}
{
 const {g,h,a,b,run}=trial(34)
 a.m.length=2;b.x=550;a.m[1].x=710
 g.cast(h,0,a,{x:600,y:300});g.cast(h,1,a,{x:710,y:300})
 assert.equal(b.poleV,1);assert.equal(a.m[1].poleV,-1);run(30);assert(!b.poleV&&b.hp<10000&&a.m[1].hp<10000)
}
{
 const {g,h,a,cast}=trial(35)
 cast(0);const bag=h.v2.bag,orig=bag[0];cast(1);assert.notEqual(bag[0].kind,orig.kind)
 g.brewV(h.v2,1);cast(2);assert.equal(bag.length,1);assert(bag[0].grade>=2)
 cast(3);assert.equal(bag.length,4);const id=bag[0].id
 assert(g.useBrewV(h,a,0,id));assert(!g.useBrewV(h,a,0,id));assert.equal(bag.length,3)
}
console.log('Alpha 6 hero checks passed')
{
 const {g}=trial(0),rows=g.items.flat()
 assert.deepEqual(g.items.map(x=>x.length),[44,44,6,6])
 assert.equal(new Set(rows.map(x=>x[0])).size,100)
 const seen=new Set()
 for(const [j,list] of g.items.entries())for(const [k,row] of list.entries()){
  const {g,h}=trial(9),id=g.itemId7(j,k)
  assert(!seen.has(id));seen.add(id);assert.equal(g.slot7(id),k);assert.equal(g.group7(id),j)
  assert(!row[1].includes('undefined'))
  let no=0
  const action=(op,k)=>g.input(seats[0],{epoch:1,actions:[{no:++no,op,j,k}]})
  h.gold=5000;h.mp=10
  const atk=h.atk,def=h.def
  action('buy',k);assert.equal(h.gold,5000)
  ;[h.x,h.y]=g.places[j]
  h.dead=1;action('buy',k);assert.equal(h.gold,5000);h.dead=0
  action('buy',k);assert.equal(h.gold,5000-row[2],row[0])
  if(j>=2)continue
  assert(h.has.has(id));action('buy',k);assert.equal(h.gold,5000-row[2])
  if(k>=8)assert.deepEqual(h.eq7,row[3])
  action('sell',id);assert.equal(h.gold,5000-Math.ceil(row[2]/2))
  assert.equal(h.atk,atk);assert.equal(h.def,def);assert(!h.has.size);assert.deepEqual(h.eq7,{})
 }
}
{
 const {g,h,b}=trial(3)
 let no=0
 const send=(op,k)=>g.input(seats[0],{epoch:1,actions:[{no:++no,op,k,j:1}]})
 h.gold=50000;send('forge',0);assert.equal(h.gold,50000)
 ;[h.x,h.y]=g.places[1]
 for(let i=37;i<=43;i++)send('buy',i)
 assert.equal(h.has.size,6);assert(!h.has.has(243))
 g.advance(1);const gold=h.gold,before=g.bonus7(h,b)
 send('forge',0);send('forge',0);assert.equal(h.gold,gold-1000)
 assert(Math.abs(g.bonus7(h,b)-before-.18)<1e-6)
 g.advance(31);assert.equal(g.bonus7(h,b),before)
 send('forge',0);assert.equal(h.gold,gold-2000)
}
console.log('Alpha 7: all 100 purchases, 88 resales, capacity and forge checks passed')
{
 const {h,a,fire,cast}=trial(0)
 fire();assert.equal(a.m.filter(m=>m.hp<10000).length,5)
 for(const m of a.m)m.hp=10000
 cast(2);fire();assert.equal(a.m.filter(m=>m.hp<10000).length,9)
}
{
 const {h,a,fire}=trial(20)
 fire();assert.equal(a.m.filter(m=>m.hp<10000).length,4)
 for(const m of a.m)m.hp=10000
 h.kill=250;fire();assert.equal(a.m.filter(m=>m.hp<10000).length,5)
}
{
 const {g,h,a,b,cast}=trial(33)
 const gold=h.gold
 cast(0);g.hit(a,h,b,50000)
 assert.equal(h.gold-gold,42)
}
console.log('Alpha 8 cleave, growth and bounty checks passed')
{
 const g=mod.exports(seats)
 assert.deepEqual(g.sides.map(a=>a.m.length),[16,16])
 assert.deepEqual([0,59.9,60,120,180,240,250,258,298].map(t=>g.rate(0,0,false,t)),[4,4,5,6,7,8,8,9,14])
 assert.deepEqual([0,99.9,100,249.9,250].map(t=>g.phase9(t)),[0,0,1,1,2])
 assert(g.rate(500,201,true,300)>0)
 for(const time of [0,45,80,105,240]){
  assert(g.rate(200,80,false,time)>g.rate(0,80,false,time))
  assert(g.rate(500,180,false,time)<g.rate(500,80,false,time))
  assert(g.rate(500,201,true,time)<=g.rate(0,201,false,time))
  if(time>=45)assert(g.rate(500,201,true,time)<g.rate(0,201,false,time))
  assert(g.scale9(time+1)>=g.scale9(time)&&g.damage9(time+1)>=g.damage9(time))
  for(const a of g.sides)g.spawn(a,120)
  assert.deepEqual(...g.sides.map(a=>a.m.map(m=>[m.g,m.H,m.hp])))
  g.advance(30)
 }
 const a=g.sides[0]
 a.m.length=200;g.pressure9(a);assert.equal(a.clock,null)
 a.m.push({});g.pressure9(a);const limit=g.now+10;assert.equal(a.clock,limit)
 g.advance(9.9);a.m.length=200;g.pressure9(a);assert.equal(a.clock,limit)
 a.m.length=199;g.pressure9(a);assert.equal(a.clock,null)
 g.spawn(a,2);g.pressure9(a);assert.equal(a.clock,g.now+10)
}
console.log('Alpha 9 phases, queue, both factions and overload checks passed')
{
 const {g,a,h}=trial(0)
 a.m=[];a.serial=39;g.spawn(a,9)
 const shield=a.m[0],split=a.m[8]
 assert(shield.shell10>0&&split.split10)
 const packed=JSON.parse(JSON.stringify(g.snapshot(seats[0],0))).sides[0].m
 assert(packed[0][28]>0&&packed[8][27])
 g.hit(a,h,shield,100);assert.equal(shield.H-shield.hp,40)
 g.coldV(shield,3);g.hit(a,h,shield,100);assert.equal(shield.shell10,0);assert.equal(shield.H-shield.hp,140)
 g.hit(a,h,split,1e6);g.flush10(a)
 assert.equal(a.m.filter(m=>m.mini10).length,2);assert.equal(a.serial,48)
 const baby=a.m.at(-1);g.hit(a,h,baby,1e6);g.flush10(a);assert.equal(a.m.length,11)
 a.serial=47;g.spawn(a,1);const frozen=a.m.at(-1);g.coldV(frozen,3);g.hit(a,h,frozen,1e6);g.flush10(a)
 assert.equal(a.m.length,12)
 a.m.length=159;g.extras10(a,h,2);g.flush10(a);assert.equal(a.m.length,159)
 a.m.length=0;a.clock=3;g.extras10(a,h,4);g.flush10(a);assert(!a.m.length)
}
{
 const {g,a,h}=trial(0)
 a.m=[];a.serial=119;g.spawn(a,1)
 const boss=a.m[0];Object.assign(boss,{x:400,y:300})
 assert(g.slam33(a,boss,h));assert.equal(a.mark33.kind,3)
 assert(g.threat37(h,a.mark33));assert(!g.threat37({x:500,y:354},a.mark33))
 const hp=h.hp;g.advance(1.81);g.slam33(a,boss,h);assert.equal(h.hp,hp)
 const ally=a.h[1];ally.x=550;ally.y=354;const safe=ally.hp
 for(let n=0;n<11;n++){g.advance(1/30);g.slam33(a,boss,h)}
 assert.equal(boss.x,675);assert.equal(ally.hp,safe);assert(Math.abs(hp-h.hp-280/1.15)<.01)
 a.next33=0;g.slam33(a,boss,h);assert.equal(a.mark33.kind,4)
 g.advance(1.81);g.slam33(a,boss,h);g.flush10(a);assert.equal(a.m.length,5)
 a.id33=1;a.next33=0;g.slam33(a,boss,h);g.coldV(boss,3);g.slam33(a,boss,h)
 assert(!a.mark33);g.advance(2);g.flush10(a);assert.equal(a.m.length,5)
}
 {const g=mod.exports(seats);assert(g.rate(900,100,false,100)>g.rate(400,100,false,100));assert.equal(g.rate(900,201,true,100),g.rate(0,201,true,100))}
console.log('Alpha 10 shield, split, summon, interruption and rush checks passed')
{
 const {g,a,h}=trial(0)
 a.m=[];a.serial=39;g.spawn(a,1)
 const b=a.m[0]
 const since=g.snapshot(seats[0],0).seq
 g.hit(a,h,b,100)
 const hit=g.snapshot(seats[0],0).events.find(e=>e.no>since&&e.hit&&e.by===h.name)
 assert.equal(hit.v,40)
 g.hit(a,h,b,1e6)
 const last=g.snapshot(seats[0],0).events.filter(e=>e.hit&&e.by===h.name).at(-1)
 assert.equal(last.v,b.H-40)
}
{
 const {g,h,cast}=trial(28)
 g.beginChargeV(h);g.advance(1);cast(0)
 const beam=g.snapshot(seats[0],0).events.find(e=>e.beam11&&e.k===0&&e.by===h.name)
 assert(Math.abs(beam.beam11-320)<.001)
}
console.log('Alpha 11 damage numbers and charge event checks passed')
{
 const {g,h,a,b}=trial(0)
 b.side=a.side;b.mini10=true
 const start=g.snapshot(seats[0],0).seq
 g.hit(a,h,b,50000)
 const hit=g.snapshot(seats[0],start).events.find(e=>e.hit&&e.dead)
 assert(hit.mini10&&hit.by===h.name)
}
console.log('Alpha 12 miniature departure check passed')
{
 function blast(count){
  const {g,h,b,cast}=trial(21)
  for(let i=0;i<count;i++)g.corpseV(h,h)
  cast(1)
  assert.equal(h.v2.corpses.length,Math.max(0,count-5))
  assert(b.hp<10000)
  return b.hp
 }
 assert.equal(blast(1),blast(8))
 const g=mod.exports(seats)
 for(let i=0;i<91;i++)g.step()
 g.advance(300)
 g.step()
 assert(g.now>300&&g.sides.every(a=>a.m.length<200))
}
console.log('Alpha 13 pacing and overlapping corpse explosion checks passed')
{
 const g=mod.exports(seats)
 for(const a of g.sides){
  for(let i=0;i<48;i++)g.send14(a)
  assert.equal(a.q,96)
  const original=a.m.map(m=>m.H)
  g.send14(a)
  assert.equal(a.q,96)
  assert.equal(a.m.filter(m=>m.reinforced===1).length,2)
  a.m.forEach((m,i)=>{
   assert.equal(m.hp,m.H)
   assert.equal(m.H,original[i]+(m.reinforced?Math.ceil(original[i]*.025):0))
   if(m.g)assert(!m.reinforced)
  })
  a.m=[]
  g.send14(a)
  assert.equal(a.q,98)
  g.spawn(a,5)
  g.send14(a)
  assert.equal(a.q,96)
  assert.equal(a.m.reduce((n,m)=>n+(m.reinforced||0),0),4)
 }
}
console.log('Alpha 14 mirrored overflow and empty field checks passed')
{
 const g=mod.exports(seats),h=g.hero(0)
 for(const time of [0,5,23,50,100,125,205,250,265,300]){
  g.advance(time-g.now)
  for(let id=0;id<36;id++){
   h.id=id;h.kill=0
   const normal=g.curve15(h,{g:0}),elite=g.curve15(h,{g:1})
   assert.equal(g.curve15(h,{g:3}),1)
   h.kill=800
   assert.equal(g.curve15(h,{g:1}),elite)
   const ahead=g.curve15(h,{g:0})
   assert(normal<=1.445&&ahead>=.555-Number.EPSILON&&normal>=ahead)
   if(time<=5)assert.equal(normal,1)
   else assert(normal>elite&&elite>ahead)
  }
 }
}
console.log('Alpha 15 growth, boss exclusion and damage bounds passed')
{
 const {g,h,a}=trial(10),ally=a.h[1]
 ally.hp=ally.H-120
 g.healV(h,a,ally,100)
 assert.equal(ally.hp,ally.H-26)
 g.healV(h,a,ally,100)
 assert.equal(ally.hp,ally.H)
 g.advance(55)
 for(const [id,expected] of [[3,.95*.96],[4,.89*.89],[18,.8*.84],[22,.96*.84],[9,1.09*1.05]]){
  h.id=id
  assert(Math.abs(g.resist14(h)-expected)<1e-8)
 }
}
console.log('Alpha 16 support and survival checks passed')
