const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function drop34('))continue
 function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function tick(dt){',`
function drop34(a,h,m){
 h.gold+=100;h.bounty34=t+2.2
 const order=a.order34||0;a.order34=order+1
 ;(a.loot34??=[]).push({x:m.x,y:m.y,k:order%3,at:t})
}
function collect34(a){
 if(!a.loot34?.length)return
 a.loot34=a.loot34.filter(o=>{
  if(t-o.at>=12)return false
  if(t-o.at<.45)return true
  const h=nearest(o,a.h)
  if(!h||d(o,h)>35)return true
  ;(h.buff34??=[0,0,0])[o.k]=t+10
  return false
 })
}
function tick(dt){`)
 edit('h.kill++;if(h.drain','h.kill++;if(m.g===3)drop34(a,h,m);if(h.drain')
 edit('if(a.wave33&&t-a.wave33.at>.48)a.wave33=null','if(a.wave33&&t-a.wave33.at>.48)a.wave33=null;collect34(a)')
 edit('(h.fast>t?.6:0)','(h.fast>t?.6:0)+(h.buff34?.[0]>t?.2:0)')
 edit('(heal?.032:.002)','((heal?.032:.002)+(h.buff34?.[1]>t?.02:0))')
 edit('(.01+(heal?.02:0)','(.01+(h.buff34?.[2]>t?.03:0)+(heal?.02:0)')
 edit(' if(h.retreat||h.dead||a.m.length>=165',`
 if(!h.retreat&&!h.dead&&a.loot34?.length){
  let prize=a.loot34.find(o=>t-o.at>=2&&t-o.at<11.8&&d(o,h)<170&&nearest(o,a.h)===h&&(!danger||d(danger,o)>radius33+12))
  if(prize){h.goal={x:prize.x,y:prize.y};return}
 }
 if(h.retreat||h.dead||a.m.length>=165`)
 if(file==='game.cjs'){
 edit('let pack=a=>({mark33:', 'let pack=a=>({loot34:a.loot34,mark33:')
 }else{
 edit('2.5D · 33</title>','2.5D · 34</title>')
 edit('function battlefield(a){',`
const lootNames=['바람 깃털','생명 열매','달빛 수정'],ink34=['#ffce54','#77eb92','#77dfff']
function gem34(k,x,y,r){
 c.save();c.translate(x,y);c.scale(r/20,r/20)
 dot(0,2,20,'#4b303c');jewel(0,0,20,'#fffacd','#e5a12a')
 jewel(0,0,17,ink34[k],['#bb5215','#137552','#2544a5'][k])
 c.fillStyle='#fffbe4'
 if(k===0){
 c.fill(new Path2D('M-9 10 Q-9 -9 10 -12 L8 -4 L3 -2 L7 -2 Q4 7 -6 7Z'))
 stroke(-10,12,6,-7,'#d07614',1.5)
 }else if(k===1){
 dot(0,2,10,'#ea535b');stroke(-3,-7,4,-11,'#cbf983',4)
 stroke(-4,2,4,2,'white',3);stroke(0,-2,0,6,'white',3)
 }else{
 c.fill(new Path2D('M0 -13 L9 -3 L0 12 L-9 -3Z'))
 c.fillStyle='#64cffe';c.fill(new Path2D('M0 -9 L6 -3 L0 8Z'))
 }
 twinkle(11,-12,5,'white');c.restore()
}
function prizes34(a){
 for(const o of a.loot34||[]){
 const age=t-o.at
 if(age>=12)continue
 const y=o.y-17-3*Math.sin(5*age)-10*Math.sin(Math.PI*cap(age/.45,0,1))
 c.save();c.translate(o.x,o.y);c.scale(1,.52);arc(31,0,TAU,'#fff6c5',2.5);c.restore()
 gem34(o.k,o.x,y,16)
 const near=d(o,p)<160
 if(near||age<2){
 box(o.x-46,y-38,92,19,'#172a40ea',8)
 label(lootNames[o.k]+' '+Math.ceil(12-age)+'초',o.x,y-28,11,age>9?'#ff9686':ink34[o.k])
 }
 }
}
function lootHud34(){
 let y=live?132:103
 if(p.bounty34>t){box(12,y-15,218,32,'#54352af2',13);label('보스 처치  +100 G',121,y,18,'#ffe389');y+=37}
 for(let k=0;k<3;k++){
 const left=(p.buff34?.[k]||0)-t
 if(left<=0)continue
 box(12,y-15,232,33,'#15314cec',13);gem34(k,30,y,14)
 label(['공속 +20%','초당 체력 +2%','초당 마나 +3%'][k]+'   '+Math.ceil(left)+'초',141,y,17,ink34[k]);y+=37
 }
}
function battlefield(a){`)
 edit('impacts();pulse33(a,true)','impacts();prizes34(a);pulse33(a,true)')
 edit('if(a.clock||p.dead||t<until){','if(!p.dead&&shop<0&&mode==="play")lootHud34()\nif(a.clock||p.dead||t<until){')
 edit('양과 토끼 모두 처치하면 상대에게 2마리 예약  ·  어떤 등급이든 1마리로 계산','보스 처치 +100 G  ·  12초 안에 아이템에 다가가면 10초간 공속·체력 회복·마나 회복 중 하나 적용')
 }
 fs.writeFileSync(file,s)
}
