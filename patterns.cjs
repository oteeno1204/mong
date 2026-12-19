const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function threat37('))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function slam33(a,m,h){',`
function shape37(time,n){
 return time<45?0:time<90?n%2:[2,1,0][n%3]
}
function threat37(h,m,pad=0){
 if(!m.kind)return d(h,m)<=radius33+pad
 const x=Math.abs(h.x-m.x),y=Math.abs(h.y-m.y)
 return (x<=210+pad&&y<=44+pad)||(m.kind===2&&y<=210+pad&&x<=44+pad)
}
function slam33(a,m,h){`)
 edit('a.mark33={x:h.x','a.mark33={kind:shape37(t,m.boss33),x:h.x')
 edit('a.next33=t+9','a.next33=t+(t>=90?7.5:9)')
 edit('a.wave33={x:mark.x,y:mark.y,at:t}','a.wave33={...mark,at:t}')
 edit('d(hero,mark)>radius33','!threat37(hero,mark)')
 edit('d(h,danger)<radius33+9','threat37(h,danger,9)')
 edit('let dir=Math.atan2(h.y-danger.y,h.x-danger.x)',`
  if(danger.kind){
   let best=null
   for(const x of [h.x,danger.x-70,danger.x+70,danger.x-236,danger.x+236])
   for(const y of [h.y,danger.y-70,danger.y+70,danger.y-236,danger.y+236]){
    const goal={x:cap(x,36,1164),y:cap(y,103,514)}
    if(!threat37(goal,danger,15)&&(!best||d(h,goal)<d(h,best)))best=goal
   }
   if(best){h.goal=best;return}
  }
  let dir=Math.atan2(h.y-danger.y,h.x-danger.x)`)
 if(file.endsWith('.html')){
 edit('2.5D · 36</title>','2.5D · 37</title>')
 edit('보스의 붉은 원은 1.8초 안에 피하세요','보스 경고 1.8초  ·  45초부터 가로, 90초부터 십자 추가')
 edit('function pulse33(a,front){',`
function lane37(m,front,u,impact){
 c.save();c.translate(m.x,m.y)
 c.beginPath();c.rect(-210,-44,420,88)
 if(m.kind===2)c.rect(-44,-210,88,420)
 c.clip()
 if(!front){
  c.globalAlpha=impact?1-u:1
  c.fillStyle=impact?'#fff2ab':'#c11548a6';c.fillRect(-210,-210,420,420)
  c.fillStyle=impact?'#ff931d':'#ffae4570'
  c.fillRect(-210*u,-44,420*u,88)
  if(m.kind===2)c.fillRect(-44,-210*u,88,420*u)
 }else{
  for(let j=0;j<4;j++){
   const end=m.kind===2||j%2===0?210:44
   const half=m.kind===2||j%2===0?44:210
   if(m.kind===2){
    stroke(44,-44,210,-44,'#ffeaa9',6);stroke(44,44,210,44,'#ffeaa9',6)
   }
   stroke(end,-half,end,half,'#fff4bb',6)
   if(end===210)stroke(0,0,end*u,0,'#ffed94',4)
   c.rotate(Math.PI/2)
  }
  dot(0,0,14,'#8d1938');label('!',0,0,21,'#fffddb')
 }
 c.restore()
}
function pulse33(a,front){`)
 edit('const risk=!p.dead&&d(p,m)<=radius33','const risk=!p.dead&&threat37(p,m)\n if(m.kind)lane37(m,front,progress,false);else{')
 edit('if(front&&risk){','}\n if(front&&risk){')
 edit("' 보스  ·  원 밖으로!  '","' 보스  ·  '+(m.kind===2?'대각선으로!':m.kind?'위아래로!':'원 밖으로!')+'  '")
 edit('c.save();c.translate(w.x,w.y);c.globalAlpha=1-u','if(w.kind)return lane37(w,false,u,true)\n c.save();c.translate(w.x,w.y);c.globalAlpha=1-u')
 }
 fs.writeFileSync(file,s)
}
