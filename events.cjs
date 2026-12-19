const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function festival41('))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function tick(dt){let prev=t;t+=dt',`
function award41(a,h){
 const e=a.event41
 if(!e||e.winner||e.end<=t||h.dead||h.hp<=0||e.type===2)return
 h.gold+=e.type===0?220:150
 e.winner=h.name||'영웅';e.end=t+2.4
}
function chest41(a){
 const e=a.event41
 if(e?.type!==1||e.winner||e.end<=t)return
 const h=nearest(e,a.h)
 if(h&&d(e,h)<=40)award41(a,h)
}
function festival41(){
 const state=teams[0]
 if(t>=(state.next41??30)){
  if(!state.deck41?.length){
   const deck=[0,1,2]
   for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(deck[0]===state.last41)deck.reverse()
   state.deck41=deck
  }
  const type=state.last41=state.deck41.shift()
  state.next41=(state.next41??30)+40
  const x=140+Math.random()*920,y=155+Math.random()*305
  for(const a of teams){
   a.event41={type,x,y,start:t,end:t+[16,14,10][type]}
   if(type===0){
    const H=4*monsterHP([240,280,345,420,500,590,690,800,920,1050,1200,1380,1580,1800,2060,2360][Math.min(15,Math.floor(t/60))],0)
    a.m.push({side:a.side,g:0,x,y,H,hp:H,aa:t+1.2,born:t,r:Math.random()*6.28,gold41:true})
   }
  }
 }
 for(const a of teams)if(a.event41&&t>=a.event41.end){
  if(a.event41.type===0)for(const m of a.m)if(m.gold41)m.gold41=false
  a.event41=null
 }
}
function tick(dt){let prev=t;t+=dt;festival41()`)
 edit('h.kill++;recover40(h);','h.kill++;if(m.gold41&&a.event41?.type===0)award41(a,h);recover40(h);')
 edit('dt*(a.haste>t?1.45:1)','dt*(a.event41?.type===2?1.25:1)*(a.haste>t?1.45:1)')
 edit(';collect34(a)',';collect34(a);chest41(a)')
 edit('if(!h.retreat&&!h.dead&&a.loot34?.length)',`const chest=a.event41
 if(chest?.type===1&&!chest.winner&&t-chest.start>=3&&!h.retreat&&!danger&&a.m.length<165&&nearest(chest,a.h)===h){
  h.goal={x:chest.x,y:chest.y};return
 }
 if(!h.retreat&&!h.dead&&a.loot34?.length)`)
 if(file==='game.cjs'){
 edit('let pack=a=>({loot34:', 'let pack=a=>({event41:a.event41,loot34:')
 edit('b.angle,b.flash])','b.angle,b.flash,...(b.gold41?[1]:[])])')
 }else{
 edit('2.5D · 40</title>','2.5D · 41</title>')
 edit('angle,flash])=>({side:a.side','angle,flash,gold41])=>({gold41,side:a.side')
 edit('function prizes34(a){',`
function token41(a){
 const e=a.event41
 if(!e||e.winner||e.end<=t||e.type===2)return
 const o=e.type===0?a.m.find(m=>m.gold41):e
 if(!o)return
 c.save();c.translate(o.x,o.y)
 const bob=3*Math.sin(5*t)
 c.save();c.scale(1,.56);arc(e.type===0?21:40,0,TAU,'#81521e',5);arc(e.type===0?21:40,0,TAU,'#ffe765',3);c.restore()
 c.translate(0,bob)
 if(e.type===1){
 box(-23,-32,46,35,'#713323',7);box(-20,-29,40,29,'#f6ae33',5)
 box(-16,-26,32,23,'#c15830',4);box(-21,-17,42,4,'#ffe68a',1)
 box(-5,-19,10,12,'#fff089',2);dot(0,-14,2,'#613716')
 }else{
 dot(0,-10,14,'#ffcf4766')
 c.beginPath();c.moveTo(-13,-24);c.lineTo(-16,-39);c.lineTo(-6,-33);c.lineTo(0,-44);c.lineTo(6,-33);c.lineTo(16,-39);c.lineTo(13,-24);c.closePath()
 c.lineWidth=3;c.strokeStyle='#814321';c.stroke();c.fillStyle='#ffda3c';c.fill();dot(0,-31,3,'#ef4931')
 }
 twinkle(21,-32,6+bob,'#fff9b4');twinkle(-21,-21,5-bob,'#fff9b4')
 c.restore()
}
function banner41(a){
 const e=a.event41
 if(!e||t>=e.end||a.clock||p.dead||t<until||shop>=0||a.mark33||aim)return
 const text=e.winner?e.winner.slice(0,12)+'  +'+(e.type===0?220:150)+' G':
 ['황금 몬스터  ·  왕관 처치 +220 G','보물상자  ·  가까이 가면 +150 G','대폭주  ·  몬스터 이동 속도 +25%'][e.type]+'   '+Math.ceil(e.end-t)+'초'
 box(332,85,536,42,e.type===2?'#912e31':'#41305c',16)
 label(text,600,106,19,'#fff09c')
}
function prizes34(a){`)
 edit('impacts();prizes34(a);pulse33','impacts();prizes34(a);token41(a);pulse33')
 edit("if(mode==='play'&&shop<0&&!a.clock&&!p.dead&&t>=until&&(b.wind||stateLine(a))", "if(mode==='play'&&!b.wind&&!stateLine(a))banner41(a)\nif(mode==='play'&&shop<0&&!a.clock&&!p.dead&&t>=until&&(b.wind||stateLine(a))")
 }
 fs.writeFileSync(file,s)
}
