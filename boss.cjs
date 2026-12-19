const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function slam33('))continue
 const local=file.endsWith('.html')
 function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const fall=s.match(/if\(h.hp<=0\)\{if\(a.side&&h===a.h\[0\]\).*$/m)[0].slice(0,-1)
 edit(fall,'fall33(a,h)')
 edit('function tick(dt){',`
const radius33=84,wind33=1.8
function fall33(a,h){${fall}}
function slam33(a,m,h){
 let mark=a.mark33
 if(mark&&mark.id===m.boss33){
  if(m.lock>t||m.hp<=0){a.mark33=null;return false}
  if(t<mark.at)return true
  a.mark33=null
  a.wave33={x:mark.x,y:mark.y,at:t}
  m.ram=t;m.face=Math.atan2(mark.y-m.y,mark.x-m.x);m.aa=t+1
  for(let hero of a.h){
   if(hero.dead||hero.safe>t||d(hero,mark)>radius33)continue
   hero.hp-=hero.H*.12*100/(100+hero.def)
   hero.sting=t;hero.away=Math.atan2(hero.y-mark.y,hero.x-mark.x)
   if(hero===p)hurtEnd=t+.17
   fall33(a,hero)
  }
  return true
 }
 if(!mark&&h&&m.hp>0&&!(m.lock>t)&&t>=(a.next33||0)&&d(m,h)<=185){
  m.boss33=(a.id33||0)+1;a.id33=m.boss33
  a.mark33={x:h.x,y:h.y,at:t+wind33,id:m.boss33}
  a.next33=t+9
  return true
 }
 return false
}
function tick(dt){`)
 edit('if(m.lock>t)continue;let h=nearest(m,a.h);if(!h||m.hp<=0)continue',`let h=nearest(m,a.h)
 if(m.g===3&&slam33(a,m,h))continue
 if(m.lock>t||!h||m.hp<=0)continue`)
 edit('a.m=a.m.filter(m=>m.hp>0)',`a.m=a.m.filter(m=>m.hp>0)
 if(a.mark33&&!a.m.some(m=>m.boss33===a.mark33.id))a.mark33=null
 if(a.wave33&&t-a.wave33.at>.48)a.wave33=null`)
 edit(' const enemy=teams[1-a.side],slot=a.h.indexOf(h)',`
 const danger=a.mark33
 if(danger&&d(h,danger)<radius33+9&&danger.at-t<[.66,1.26,1.65][level]){
  let dir=Math.atan2(h.y-danger.y,h.x-danger.x)
  for(let turn of [0,1,-1,2,-2,Math.PI]){
   const dest={x:cap(danger.x+Math.cos(dir+turn)*113,36,1164),y:cap(danger.y+Math.sin(dir+turn)*113,103,514)}
   if(d(dest,danger)>radius33+10){h.goal=dest;return}
  }
 }
 const enemy=teams[1-a.side],slot=a.h.indexOf(h)`)
 if(!local){
  edit('let pack=a=>({side:a.side,q:a.q','let pack=a=>({mark33:a.mark33,wave33:a.wave33,side:a.side,q:a.q')
 }else{
 edit('2.5D · 32</title>','2.5D · 33</title>')
 edit('function battlefield(a){',`
function pulse33(a,front){
 const m=a.mark33
 if(m){
 const left=cap(m.at-t,0,wind33),progress=1-left/wind33
 const risk=!p.dead&&d(p,m)<=radius33
 c.save();c.translate(m.x,m.y)
 if(!front){
 dot(0,0,radius33,'#bf243e54')
 dot(0,0,radius33*progress,'#ff632b4a')
 for(let j=0;j<16;j++){
 c.rotate(TAU/16);stroke(75,0,83,0,'#fff5cb',2)
 }
 }else{
 arc(radius33,0,TAU,'#9e2134',5)
 arc(radius33,-Math.PI/2,-Math.PI/2+TAU*progress,'#ffef96',4)
 for(let j=0;j<4;j++){
 c.rotate(TAU/4)
 const r=radius33+7+3*Math.sin(t*12)
 stroke(r,-5,r+5,0,'#fff5bc',2);stroke(r+5,0,r,5,'#fff5bc',2)
 }
 }
 c.restore()
 if(front&&risk){
 box(419,145,362,50,'#9f2034f5',22)
 label((a.side?'토끼':'양')+' 보스  ·  원 밖으로!  '+(Math.ceil(left*10)/10).toFixed(1)+'초',600,170,21,'#fff8cc')
 }
 }
 if(!front&&a.wave33){
 const w=a.wave33,u=cap((t-w.at)/.48,0,1)
 c.save();c.translate(w.x,w.y);c.globalAlpha=1-u
 dot(0,0,radius33,'#ff952670')
 arc(radius33*(1-(1-u)**3),0,TAU,'#fff4b7',6)
 for(let j=0;j<14;j++){c.rotate(TAU/14);const r=30+u*54;stroke(r-14,0,r,0,'#ffdd8c',3);dot(r,0,4*(1-u),'#fff7cc')}
 c.restore()
 }
}
function battlefield(a){`)
 edit(' sanctuary()\n let layers',' sanctuary();pulse33(a,false)\n let layers')
 edit('if(front&&risk){','if(front&&risk){c.save();c.setTransform(1.5,0,0,1.5,0,0);')
 edit("600,170,21,'#fff8cc')","600,170,21,'#fff8cc');c.restore()")
 edit(' impacts()\n for(let i=0;i<(a.m.length',' impacts();pulse33(a,true)\n for(let i=0;i<(a.m.length')
 edit('if(superFX&&shop<0', 'if(superFX&&!a.mark33&&shop<0')
 edit('각 진영 누적 생성 순서 기준    /    12번째마다 정예    ·    40번째마다 거대    ·    120번째마다 보스 우선','12번째 정예  ·  40번째 거대  ·  120번째 보스 우선    /    보스의 붉은 원은 1.8초 안에 피하세요')
 }
 fs.writeFileSync(file,s)
}
