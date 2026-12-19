const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function field45('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 44</title>','2.5D · 45</title>')
edit('function actor(id,x,y,size,left=false,run=0,phase=-1){',`
const rims45=[]
function rim45(id,sprite,L,top,W,H){
 if(rims45[id])return rims45[id]
 const v=document.createElement('canvas');v.width=160;v.height=160
 const g=v.getContext('2d')
 for(let i=0;i<12;i++)g.drawImage(sprite,L,top,W,H,8+5*Math.cos(i*TAU/12),8+5*Math.sin(i*TAU/12),144,144)
 g.globalCompositeOperation='source-in';g.fillStyle='#fffdd3';g.fillRect(0,0,160,160)
 return rims45[id]=v
}
function actor(id,x,y,size,left=false,run=0,phase=-1,mine=false){`)
edit('c.drawImage(sprite,L,top,W,H,-w/2,-h,w,h)',`if(mine)c.drawImage(rim45(id,sprite,L,top,W,H),-w/2-w/18,-h-h/18,w*10/9,h*10/9)
 c.drawImage(sprite,L,top,W,H,-w/2,-h,w,h)`)
edit('actor(h.id,0,0,size,flip,stride*Math.cos(step),attack?s:-1)',`
 const lean=attack?0:stride*Math.cos(travel)*.075
 c.rotate(lean)
 actor(h.id,0,0,size,flip,stride*Math.cos(step),attack?s:-1,h===p)`)
edit('const hop=run?(bunny?Math.max(0,Math.sin(w)):Math.abs(Math.sin(w))):0',`
 const beat=Math.sin(w),hop=run?(bunny?Math.sqrt(Math.max(0,beat))*(.88+.12*Math.sin(w*.5)):Math.abs(beat)*(.83+.17*Math.cos(w))):0
 const land=run&&bunny?Math.max(0,-beat)*Math.max(0,-Math.cos(w))*2:0`)
edit('const stretch=(bunny?.09:.04)*hop','const stretch=-.09*land+(bunny?.09:.04)*hop')
edit('if(y>p.y&&Math.abs(x-p.x)<26&&y-p.y<36&&!p.dead)c.globalAlpha=.63',`if(!p.dead&&y>=p.y-14&&y-p.y<27+13*scales[m.g]&&Math.abs(x-p.x)<20+13*scales[m.g])c.globalAlpha=m.g===3?.66:.43`)
edit(' return meadow\n}',`
 // Static patches of shade, sunlit blades and wildflowers.
 for(let i=0;i<78;i++){
  const x=60+next()*1080,y=131+next()*385
  if(Math.hypot(x-600,y-325)<118)continue
  wash(x,y,67,32,'#08756b31')
  for(let j=0;j<8;j++){
   const X=x+next()*55-28,Y=y+next()*25-13
   for(let n=-1;n<=1;n++){
    const h=3+next()*5
    beam(X,Y,X+n*4+2,Y-h,2,'#4986458c')
    beam(X+n*2+1,Y-h*.55,X+n*4+2,Y-h,1.3,'#e5f989cf')
   }
   if(j<3&&i%3===0){
    oval(X+1,Y-1,5,2,'#40603977')
    for(let n=0;n<5;n++)oval(X+3*Math.cos(n*TAU/5),Y-5+2.5*Math.sin(n*TAU/5),2,2,i%2?'#ffbfd5':'#fffbe2')
    oval(X,Y-5,1.9,1.9,'#ffad24')
   }
  }
 }
 return meadow
}`)
edit('function battlefield(a){',`
function field45(a){
 if(a.m.length>=150||a.mark33)return
 c.save()
 for(let i=0;i<5;i++){
  const x=210+i*246+23*Math.sin(t*.34+i),y=290+83*Math.sin(i*2+t*.25)
  if(Math.abs(cx-x)>450)continue
  const light=c.createLinearGradient(x-80,y,x+90,y+68)
  light.addColorStop(0,'#fffaab00');light.addColorStop(.55,'#ffffbd30');light.addColorStop(1,'#fffaab00')
  c.fillStyle=light;c.fillRect(x-200,76,400,480)
  const X=x+38*Math.sin(t*1.35+i),Y=y+23*Math.cos(t*1.9+i)
  c.save();c.translate(X,Y);c.rotate(.6*Math.sin(t*2+i))
  const wing=1.3+3.2*Math.abs(Math.cos(t*9+i))
  for(let j of [-1,1]){
   dot(j*wing,-2,wing,i%2?'#ffafd9':'#fff7a2');dot(j*wing*.8,2,wing*.7,'#fffbea')
  }
  stroke(0,-3,0,3,'#6a4949',1.3);c.restore()
 }
 c.restore()
}
function feet45(h,x,y){
 const mine=h===p,moving=h.walk>t,dir=h.travel||0
 c.save();c.translate(x,y+19)
 if(moving){
  c.save();c.rotate(dir)
  for(let i=0;i<4;i++){
   const f=(((h.steps||0)/76+i/4)%1)
   c.globalAlpha=(1-f)*.77
   const X=-13-f*55,Y=i%2?6:-6
   c.fillStyle='#67491e8c';c.beginPath();c.ellipse(X,Y,5,2.6,0,0,TAU);c.fill()
   dot(X+1,Y-2-f*6,1.3+f*2,'#fff2b9')
  }
  c.restore()
 }
 c.scale(1,.48)
 if(mine){
  dot(0,0,27,'#00586365')
  arc(27,0,TAU,'#075058',5);arc(27,0,TAU,'#adfff1',2)
  for(let j=0;j<3;j++){
   const a=j*TAU/3+t*1.7
   arc(30,a,a+.65,'#fff4a1',3)
  }
  if(moving){
   c.rotate(Math.atan2(Math.sin(dir)/.48,Math.cos(dir)))
   for(const [col,w] of [['#215663',8],['#fffba7',4]]){
    stroke(32,-9,42,0,col,w);stroke(42,0,32,9,col,w)
   }
  }
 }else arc(23,0,TAU,'#77dfff',2)
 c.restore()
}
function battlefield(a){`)
edit('sanctuary();pulse33(a,false)','field45(a);sanctuary();pulse33(a,false)')
const start=s.indexOf('c.save();c.translate(x,y+19);c.scale(1,.48);c.beginPath()')
edit(s.slice(start,s.indexOf('c.save();stand(x,y+19)',start)),'feet45(h,x,y)\n ')
edit("dot(0,0,14,'#8d1938');label('!',0,0,21,'#fffddb')",`if(p.dead||Math.abs(p.x-m.x)>42||Math.abs(p.y-m.y)>68){
   dot(0,0,14,'#8d1938');label('!',0,0,21,'#fffddb')
  }`)
edit("if(end===210)stroke(0,0,end*u,0,'#ffed94',4)","if(end===210)stroke(182,0,182+28*u,0,'#ffed94',4)")
edit('if(m.g!==3&&(m.g===2||m.hp<m.H&&t<m.bump+1.1))','if(m.g!==3&&(m.g===2||m.hp<m.H&&t<m.bump+(a.m.length>=150?.45:1.1)))')
fs.writeFileSync(file,s)
