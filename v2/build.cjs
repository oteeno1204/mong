const fs=require('fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function basicV('))continue
 function edit(x,y){if(s.split(x).length!==2)throw Error(x.slice(0,99));s=s.replace(x,()=>y)}
 function cut(x,y,z){let i=s.indexOf(x),j=s.indexOf(y,i);if(i<0||j<0)throw Error(x);edit(s.slice(i,j),z)}
 edit('function trigger35(h,a,action){',fs.readFileSync('v2/combat.js','utf8')+'\nfunction trigger35(h,a,action){\n if(kitsV2[h.id])return 1')
 edit('function range53(h,k){','function range53(h,k){\n if(h.id===1&&k===1)return 380; if(h.id===0&&k===3)return 1300')
 edit('  const target=nearest(o,a.m)','  const target=(h.id===15&&a.m.find(b=>b.focusV>t&&b.hp>0))||nearest(o,a.m)')
 edit('R=[67,214,190][h.i],dist=m?', 'R=reachV(h),dist=m?')
 edit('\ncast54(h,a,k,m,v)\n','\ncastV(h,a,k,m,v)\n')
 cut('if(isBow(h))arrow(a,h,m,v);','for(const h of a.h)tick53(h,a,dt)','basicV(h,a,m,v)}\n}\n')
 edit('for(const h of a.h)tick53(h,a,dt)','for(const h of a.h){tickV(h,a,dt);tick53(h,a,dt)}')
 edit('let h=nearest(m,a.h)\n','let h=(m.tauntV>t&&a.h.find(o=>o.id===9&&!o.dead))||nearest(m,a.h)\n')
 edit('m.aa=t+2;if(h.counter53','m.aa=t+2;if(h.id===9&&!(h.safe>t))reflectV(a,h,m);if(h.counter53')
 edit('h.hp-=guard40(h)*1.30','h.hp-=(h.v2?.absolute>t?.1:1)*guard40(h)*1.30')
 edit('100/(100+h.def)\nfall33','100/(100+defV(h))\nfall33')
 edit('h.deaths++;h.art54=null;', 'h.deaths++;const food=h.v2?.food||0;h.v2=null;stateV(h).food=food;h.art54=null;')
 edit('function pick53(h,a,k,manual){','function pick53(h,a,k,manual){\n if(!allowV(h,a,k))return null')
 edit('cost=costTable[i][k]*(h.has.has(13)?.8:1),fail=', 'cost=costV(h,k),fail=')
 edit('h.mp>=costTable[h.i][k]','h.mp>=costV(h,k)')
 edit('let heal=d(h,center)<94;', 'const priorHpV=h.hp;let heal=d(h,center)<94;')
 edit('if(m&&dist<=R&&t>=h.aa&&m.hp>0){','shareV(h,a,h.hp-priorHpV);if(m&&dist<=R&&t>=h.aa&&m.hp>0){')
 edit('let grid=new Map()\nfor(let m of a.m){if(m.hp<=0)continue','let grid=new Map(),iceWallV=a.h.find(o=>!o.dead&&o.v2?.wall?.end>t)?.v2.wall\nfor(let m of a.m){if(m.hp<=0)continue;const oldVX=m.x,oldVY=m.y')
 edit('grid.set(key,m)}','grid.set(key,m);if(iceWallV)blockV(m,oldVX,oldVY,iceWallV)}')
 if(file.endsWith('.cjs'))edit('...(b.gold41?[1]:[])','...(b.iceV>t?[b.gold41?1:0,b.iceV]:b.gold41?[1]:[])')
 if(file.endsWith('html')){
  edit('angle,flash,gold41])=>({gold41,side:', 'angle,flash,gold41,iceV])=>({gold41,iceV,side:')
  edit("!m?'사거리 안에 대상이 없어요':ability.name","!m?(!allowV(p,teams[0],k)?needV(p):'사거리 안에 대상이 없어요'):ability.name")

  s=s.replaceAll('p.mp<costTable[p.i][k]*(p.has.has(13)?.8:1)','p.mp<costV(p,k)')
  edit('if(!pick53(p,teams[0],k,manual))','if(!allowV(p,teams[0],k)){say(needV(p));return}if(!pick53(p,teams[0],k,manual))')
  edit("!m?'대상이 없어요':''","!m?(!allowV(h,a,k)?needV(h):'대상이 없어요'):''")

  edit("btn('계속하기',785,469,", "if(!live)btn('V2 연습 영웅 변경',458,549,284,51,()=>{reset();panel='';mode='trialV'},'#246575',18);btn('계속하기',785,469,")
  edit('c.save();world();c.translate(p.x,p.y);c.rotate(Math.atan2(o.y-p.y,o.x-p.x));c.beginPath()',`const breath=p.id===16&&k===2,origin=breath&&p.v2?.dragon||p
 c.save();world();c.translate(origin.x,origin.y);c.rotate(Math.atan2(o.y-origin.y,o.x-origin.x));c.beginPath()`)
  edit("const w=type==='dash'?36:25;c.rect(0,-w,r,w*2)","const w=p.id===0&&k===3?72:type==='dash'?36:25;c.rect(0,-w,r,w*2)")
  edit("else{const a=Math.atan((type==='fan'?", "else if(p.id===7&&!k){c.moveTo(0,0);c.arc(0,0,215,-Math.acos(.78),Math.acos(.78));c.closePath()}else if(breath){c.moveTo(0,0);c.arc(0,0,220,-Math.acos(.78),Math.acos(.78));c.closePath()}else{const a=Math.atan((type==='fan'?")
  edit('2.5D · 54</title>','V2 · 전투 연습</title>')
  edit('function describe35(id){','function describe35(id){\n if(kitsV2[id])return [kitsV2[id][1],kitsV2[id][0],kitsV2[id][2]]')
  edit('function draw(){buttons=[];',fs.readFileSync('v2/visual.js','utf8')+"\nfunction draw(){buttons=[];if(mode==='trialV'){trialsV();return}")
  edit("let mode='home',teams","let mode='trialV',teams")
  edit("label('랜덤 영웅 대전',","board51('V2 연습',1010,20,160,56,()=>mode='trialV');label('랜덤 영웅 대전',")
  edit('   for(const o of h.lines53||[]){','   paintV(h);for(const o of h.lines53||[]){')
  edit('count=p.id===3?Math.floor','count=kitsV2[p.id]?badgeV(p):p.id===3?Math.floor')
  edit("label(tip,145,96,Math.min(16,248/tip.length)","label(tip,127,96,Math.min(16,215/tip.length)")
  edit("label(count,289,96,14,","label(count,275,96,14,")
  edit("else c.arc(scope==='지점'||(scope==='소환'","else if(p.id===9&&!k||p.id===0&&!k)c.arc(0,0,p.id===9?195:reachV(p)*1.42,0,TAU)\n else c.arc(scope==='지점'||(scope==='소환'")
  edit("else if(p.id===9&&!k||p.id===0&&!k)", "else if(p.id===7&&k===1){const angle=Math.atan2(o.y-p.y,o.x-p.x),wide=Math.abs(o.x-p.x)<Math.abs(o.y-p.y);c.translate(d(p,o),0);c.rotate(-angle);c.rect(wide?-88:-11,wide?-11:-88,wide?176:22,wide?22:176)}else if(p.id===6&&(k===0||k===3))c.arc(d(p,o),0,k?165:80,0,TAU);else if(p.id===9&&!k||p.id===0&&!k)")
 }
 fs.writeFileSync(file,s)
}
