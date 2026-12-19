const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('gear44:'))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('lv:h.l}))','lv:h.l,gear44:[...h.has],first42:h.first42||0,last42:h.last42||0}))')
 if(file.endsWith('.html')){
 edit('2.5D · 43</title>','2.5D · 44</title>')
 edit('function resultPanel(){',`
let build44=false,pick44=-1
function reset44(){build44=false;pick44=-1}
function choices44(h){
 return [10,20].map((lv,i)=>{
  const key=i?h.last42:h.first42
  return key?choices42[lv][key-1][0]:h.lv<lv?'잠김':'미선택'
 })
}
function row44(h,x,y,index,active){
 const gear=h.gear44||[]
 if(active)box(x+12,y+6,5,54,'#0f8578',3)
 for(let n=0;n<6;n++){
  const id=gear[n],cx=x+207+n*39
  if(id==null){dot(cx,y+33,16,'#49362226');continue}
  c.save();c.translate(cx,y+33);c.scale(.54,.54)
  badgeItem(Math.floor(id/10),id%10,0,0);c.restore()
 }
 choices44(h).forEach((word,n)=>{
  const on=word!=='잠김'&&word!=='미선택'
  box(x+427,y+5+n*29,109,26,on?(n?'#236554':'#774097'):'#685e56',9)
  label((n?'20  ':'10  ')+word,x+481,y+18+n*29,16,'white')
 })
 zone(x+10,y,538,66,()=>{pick44=index})
}
function details44(h){
 const gear=h.gear44||[]
 const who=live?h.name:heroes[h.id]
 const title=(h.mvp?'MVP  ·  ':'')+who+(h.me?' (나)':'')+'   ·   '+gear.length+'/6'
 label(title,225,523,Math.min(20,320/title.length),'#ffdf81')
 label('영웅을 눌러 장비 보기',527,523,17,'#bdebe8')
 if(!gear.length)label('장착한 장비 없음',358,583,21,'white')
 gear.forEach((id,n)=>{
  const x=156+n%3*201,y=562+Math.floor(n/3)*42
  const group=Math.floor(id/10),k=id%10
  c.save();c.translate(x-76,y);c.scale(.53,.53);badgeItem(group,k,0,0);c.restore()
  label(items[group][k][0],x+17,y,18,k>=6?'#ffdf81':'white')
 })
}
function resultPanel(){`)
 edit('pageRound=rounds.length;rounds.push','reset44();pageRound=rounds.length;rounds.push')
 edit('pageRound=rounds.length-1;won=', 'reset44();pageRound=rounds.length-1;won=')
 edit('box(43,38,287,72,\'#13283ec9\',22)',`const all44=R.sides.flat()
 const selected44=pick44>=0&&all44[pick44]?pick44:Math.max(0,all44.findIndex(h=>h.me))
 box(43,15,287,118,'#13283ee8',20)
 ;['전투 기록','장비·각성'].forEach((name,n)=>{
  const x=49+n*139,on=Number(build44)===n
  box(x,70,136,56,on?'#ffdb87':'#34526d',15)
  label(name,x+68,98,20,on?ink:'white')
  zone(x,68,136,61,()=>{build44=!!n})
 })`)
 edit("+'초',186,74,22,cream)", "+'초',186,42,20,cream)")
 edit(";['영웅','처치','피해량','사망'].forEach",`if(build44){
  label('영웅',x+123,236,18,'#ffdfa6')
  label('장착 장비',x+304,236,18,'#ffdfa6')
  label('각성',x+481,236,18,'#ffdfa6')
 }else ['영웅','처치','피해량','사망'].forEach`)
 edit('const maxDamage=Math.max(1,...R.sides.flat().map(v=>v.damage))','if(!build44){const maxDamage=Math.max(1,...R.sides.flat().map(v=>v.damage))')
 edit('maxDamage*progress,6,color,3)','maxDamage*progress,6,color,3)}')
 edit('if(h.mvp){box(x+181',`if(build44){
  if(h.mvp){box(x+21,y+43,50,21,'#913f26',8);label('MVP',x+46,y+54,14,'white')}
  const index=all44.indexOf(h)
  row44(h,x,y,index,index===selected44);return
 }
 if(h.mvp){box(x+181`)
 edit('if(stars.length){','if(build44)details44(all44[selected44])\n else if(stars.length){')
 }
 fs.writeFileSync(file,s)
}
