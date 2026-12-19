const fs=require('fs')
const shared=`
function decide(h,a,m,dist,R,level){
 if(h.nextBot>t)return
 h.nextBot=t+[.92,.44,.22][level]
 const enemy=teams[1-a.side],slot=a.h.indexOf(h)
 h.retreat=h.hp<h.H*(h.retreat?.72:[.24,.32,.39][level])||h.mp<20
 h.goal=h.retreat?center:m&&dist>R*[.74,.85,.78][h.i]?{x:m.x,y:m.y}:null
 if(!h.retreat&&h.i&&m&&dist<55&&level>0){
  const away=95/Math.max(1,dist)
  h.goal={x:cap(h.x+(h.x-m.x)*away,36,1164),y:cap(h.y+(h.y-m.y)*away,103,514)}
 }
 if(m&&dist<R+26){
  const order=level===0?[0,1,2,3]:[[2,0,1,3],[2,1,0,3],[1,0,2,3]][h.i].slice()
  if(level&&a.m.length>20)order.unshift(3)
  for(let k of order)if(h.lv[k]&&t>=h.cd[k]&&h.mp>=costTable[h.i][k]&&(k!==3||a.m.length>12)){cast(h,k,a);break}
 }
 if(h.retreat||h.dead||a.m.length>=165||t<(h.visitAt??(10+slot*6)))return
 const gear=[[2,0,1,3],[1,0,3,2],[10,11,12,13]][h.i].find(id=>!h.has.has(id))
 let id=gear
 if(t>=a.next&&h.has.size&&a.h.find(b=>!b.dead&&b.has.size&&b.gold>=500&&b.hp>b.H*.4&&b!==p&&isCPU(b))===h){
  const k=level===2&&enemy.m.length>=175&&h.gold>=700?0:[1,3,2,0][(a.order-1)%4]
  if(!reason(3,k,h,enemy))id=30+k
 }
 if(id==null)return
 const j=Math.floor(id/10),k=id%10
 if(reason(j,k,h,enemy))return
 const [x,y]=places[j]
 if(Math.hypot(h.x-x,h.y-y)>90){h.goal={x,y};return}
 h.goal=null
 h.gold-=items[j][k][2]
 if(j===3){
  hex(enemy,k);a.next=t+[60,45,30][level];a.order++;h.curses=(h.curses||0)+1
 }else{
  h.has.add(id)
  if(id===0)h.atk+=24
  if(id===2){h.hp*=1+350/h.H;h.H+=350;h.def+=15}
 }
 h.visitAt=t+[24,16,10][level]
}
`
function edit(file,fn){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('/* AI24 */'))return
 fn((a,b)=>{if(typeof a==='string'?!s.includes(a):!a.test(s))throw Error(String(a));s=s.replace(a,()=>b)})
 fs.writeFileSync(file,s)
}
edit('game.cjs',r=>{
 r('function game(list){','function game(list,level=1){ /* AI24 */')
 r(/function botTurn[\s\S]*?(?=function tick)/,shared+`
 function isCPU(h){return pilot(h)!=='human'}
 function botTurn(h,a,m,dist,R){
 if(!isCPU(h))return
 if(h.pts)for(const k of [3,1,2,0])if(learn(h,k))break
 decide(h,a,m,dist,R,level)
 }
 `)
})
edit('server.cjs',r=>{
 r('return game(seats)','return game(seats,list.level??1) /* AI24 */')
 r("if(d.op==='switch'){",`if(d.op==='level'&&me===list[0]&&[0,1,2].includes(d.level)){list.level=d.level;clearReady(list)}
 if(d.op==='switch'){`)
 r('return {game:list.game','return {level:list.level??1,game:list.game')
})
edit('Mongle-2.5D-v23.html',r=>{
 r('23.2</title>','24</title>')
 r('function lobby(){',shared+`
 /* AI24 */
 function isCPU(h){return h!==p}
 let aiLevel=1
 const levels=['쉬움','보통','어려움']
 function lobby(){`)
 r("btn('친구 대기실',903",`btn('AI 난이도  ·  '+levels[aiLevel],903,282,255,61,()=>aiLevel=(aiLevel+1)%3,'#395786',21)
 btn('친구 대기실',903`)
 r("btn('초대 링크',967",`btn('AI · '+levels[roomData.level??1],758,24,185,60,()=>{if(me.host)syncRoom('level',{level:((roomData.level??1)+1)%3});else roomError='방장이 AI 난이도를 정해요'},'#395786',20)
 btn('초대 링크',967`)
 r(/\}else\{let z=h.hp<h.H\*\.27[\s\S]*?(?=let heal=d\(h,center)/,`}else{
 decide(h,a,m,dist,R,aiLevel)
 if(h.goal)move(h,h.goal.x-h.x,h.goal.y-h.y,dt*155*(h.has.has(3)?1.2:1)*(h.sprint>t?1.6:1))
 }
 `)
})
