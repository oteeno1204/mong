function stage36(){
let show36=true
function ceremony36(R,age,final){
 const stars=R.sides.flat().filter(h=>h.mvp),gold='#ffdf89',fmt=n=>n.toLocaleString('ko-KR')
 const list=final?rounds:[R],rise=1-Math.pow(1-cap(age*1.7,0,1),3)
 const duration=list.reduce((a,r)=>a+r.time,0)
 const clock=Math.floor(duration/60)+'분 '+duration%60+'초'
 for(let j=0;j<2;j++){
  const x=j?813:37,mid=x+175,col=j?'#ffb39f':'#78f1cf',rows=list.flatMap(r=>r.sides[j])
  panel50(x,160,350,312)
  box(x+10,170,330,66,j?'#983f4a':'#126965',16)
  figure(live?j^sideNo:j,0,x+52,203,51)
  label(j?'상대 팀':'우리 팀',mid,203,26,'white')
  if(R.win===j)twinkle(x+296,202,17,gold)
  ;['처치','피해량','사망'].forEach((v,i)=>{
   const n=rows.reduce((a,h)=>a+h[['kill','damage','deaths'][i]],0),y=276+i*70
   label(v,x+66,y,21,cream)
   label(fmt(n),x+232,y,i===0?32:24,i===0?col:'white')
   if(i<2)stroke(x+26,y+35,x+324,y+35,'#ffffff30',2)
  })
 }
 panel50(402,145,396,337)
 const glow=c.createRadialGradient(600,298,4,600,298,165)
 glow.addColorStop(0,'#fff2a6ba');glow.addColorStop(1,'#ffba3200')
 dot(600,298,165,glow)
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8+age*.16
  stroke(600+65*Math.cos(a),298+65*Math.sin(a),600+114*Math.cos(a),298+114*Math.sin(a),'#fff8ce30',6)
 }
 box(465,158,270,43,'#994027',19)
 label(stars.length>1?'공동 MVP':stars.length?'라운드 MVP':R.win===2?'무승부':'MVP 없음',600,180,23,gold)
 const group=stars.length?stars:R.sides.map(a=>a[0])
 group.forEach((h,i)=>{
  const w=350/group.length,x=600+(i-(group.length-1)/2)*w,y=333+34*(1-rise)
  box(x-Math.min(79,w*.46),y,Math.min(158,w*.92),23,'#b76b35',10)
  box(x-Math.min(79,w*.46),y,Math.min(158,w*.92),12,gold,6)
  const size=Math.min(w*.87,130)
  if(!stars.length)figure(live?i^sideNo:i,0,x,y-58,100);else actor(h.id,x,y-size*.46+3*Math.sin(age*3+i),size)
  const name=(live?h.name:heroes[h.id])+(h.me?' · 나':'')
  if(stars.length)label(name,x,389,Math.min(24,(w-10)/name.length),cream)
 })
 for(let i=0;i<8;i++)twinkle(600+159*Math.cos(i*.785+age*.4),290+75*Math.sin(i*.785+age*.4),6+3*Math.sin(age*4+i),gold)
 if(!stars.length)label('이번 라운드 수상자가 없어요',600,392,21,cream)
 label(stars.length?stars[0].kill+' 처치  ·  '+fmt(stars[0].damage)+' 피해  ·  '+stars[0].deaths+' 사망':'먼저 2승을 거두면 최종 승리!',600,438,18,gold)
 panel50(38,495,640,141)
 label((final?'전체 경기 합계':'이번 라운드')+'   ·   '+clock,358,531,23,cream)
 const start=Math.max(0,rounds.length-5)
 rounds.slice(start).forEach((r,i)=>{
  const x=358+(i-(rounds.length-start-1)/2)*119
  box(x-55,562,110,49,['#16796b','#a4454a','#516786'][r.win],15)
  label((start+i+1)+'R '+['승','패','무'][r.win],x,587,21,'white')
 })
}
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const code=stage36.toString()
 edit('function resultPanel(){',code.slice(code.indexOf('{')+1,-1)+'\nfunction resultPanel(){')
 edit('function reset44(){','function reset44(){show36=true;')
 edit('pageRound=i;resultTime','show36=false;pageRound=i;resultTime')
 edit('box(43,15,287,118',`if(lastRound){
 box(43,15,287,118,'#13283ee8',20)
 ;['시상식','기록','장비'].forEach((v,i)=>{
 const x=49+i*92,on=(show36?0:build44?2:1)===i
 box(x,70,89,56,on?'#ffdb87':'#34526d',15)
 label(v,x+45,98,20,on?ink:'white')
 zone(x,68,89,61,()=>{show36=i===0;build44=i===2})
 })
 label((pageRound+1)+'라운드   ·   '+Math.floor(R.time/60)+'분 '+R.time%60+'초',186,42,20,cream)
 }else{
 box(43,15,287,118`)
 edit('if(rounds.length>1){\n for(let dir','}\n if(rounds.length>1){\n for(let dir')
 edit('R.sides.forEach((rows,j)=>{','if(show36&&lastRound)ceremony36(R,age,end);else{\n R.sides.forEach((rows,j)=>{')
 edit('if(live){\n enamel(702','}\n if(live){\n enamel(702')
 return s
}
