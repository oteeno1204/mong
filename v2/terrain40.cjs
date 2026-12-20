function terrain40(g,oval){
 let seed=471
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function wash(x,y,w,h,col){
  g.save();g.translate(x,y);g.scale(w,h)
  const grad=g.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00')
  oval(0,0,1,1,grad);g.restore()
 }
 for(let i=0;i<37;i++)wash(1200*rnd(),70+462*rnd(),95+rnd()*120,48+rnd()*65,i%3?'#00585436':'#fff37045')
 const cliff=x=>550+9*Math.sin(x/72)+5*Math.sin(x/29)
 const stream=g.createLinearGradient(0,545,0,633)
 stream.addColorStop(0,'#12465e');stream.addColorStop(.55,'#1aa3b1');stream.addColorStop(1,'#62deda')
 g.fillStyle=stream;g.fillRect(-64,549,1328,86)
 for(let i=0;i<245;i++){
  const x=rnd()*1328-64,y=572+rnd()*62
  oval(x,y,2+rnd()*14,.5+rnd()*1.3,i%3?'#aafff781':'#10658855')
  if(i%13===0){oval(x,y,12,6,'#126754');oval(x,y-2,11,5,'#86ca39');oval(x-3,y-4,5,1,'#cbef59')}
 }
 function brick(x,y,w,h,col,r){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()
 }
 for(const top of [true,false]){
  let x=-68
  while(x<1266){
   const w=26+rnd()*35,y=top?30+Math.sin(x/41)*7:cliff(x),h=27+10*rnd()
   if(top)wash(x+w/2+12,y+37,67,49,'#00473992')
   else oval(x+w/2,y+31,w*.73,10,'#9dfff8a6')
   brick(x-2,y-10,w+5,h+12,'#474657',9)
   brick(x,y-11,w,h+8,'#896053',7)
   brick(x+3,y-6,w*.5,h-1,'#af7952',6)
   brick(x+5,y+7,w*.14,h*.4,'#d79e69',4)
   brick(x-3,y-11,w+7,24,'#386d35',10)
   brick(x-3,y-14,w+7,22,'#77ac23',10)
   brick(x-2,y-13,w+4,18,'#c2e937',9)
   oval(x+w/2,y-10,w*.63,12,'#6ac623')
   for(let i=0;i<8;i++){
    const u=x+w*rnd(),v=y-6+rnd()*8
    oval(u,v,4,2,'#a5dc31')
    if(i===1)for(let k=0;k<4;k++){
     oval(u+Math.sin(k)*3,v+8+k*4,3,5,'#226535')
     oval(u+Math.sin(k)*3-1,v+7+k*4,2.5,3,k%2?'#74c429':'#a3da36')
    }
   }
   x+=w
  }
 }
 function shrub(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s)
  wash(12,10,55,27,'#003d48b3')
  const shrubSeed=rnd()*TAU
  for(let i=0;i<13;i++){
   const a=i*2.4+shrubSeed,r=24*(1-i/13),u=Math.cos(a)*r,v=Math.sin(a)*r*.6-i*1.2
   const fill=g.createRadialGradient(u-4,v-6,1,u,v,14)
   fill.addColorStop(0,i>7?'#d4f354':'#92d92b');fill.addColorStop(.6,i>7?'#63bb26':'#359e30');fill.addColorStop(1,'#126139')
   oval(u,v,14,12,fill);oval(u-5,v-6,3,1.7,'#e6ff8c99')
  }
  for(let i=0;i<58;i++){
   const a=i*2.4+shrubSeed,r=30*Math.sqrt(1-i/58),u=Math.cos(a)*r,v=Math.sin(a)*r*.62-8
   g.save();g.translate(u,v);g.rotate(a+.5*Math.sin(i))
   const tone=v<-10?['#70cb21','#94d829','#54b93a']:['#22982b','#309f3a','#5dbd1a']
   oval(1,1,7,3.6,'#07533377');oval(0,0,7,3.5,tone[i%3]);oval(1,-1,4.8,1,'#d5fa7280');g.restore()
  }
  const bloom=['#ff9d94','#fffde7','#fed464','#f5b4ff'][Math.floor(rnd()*4)]
  for(let i=0;i<3;i++){
   const u=Math.cos(shrubSeed+2*i)*19,v=Math.sin(shrubSeed+2*i)*11-7
   oval(u+1,v+2,6,5,'#164c3866')
   for(let k=0;k<5;k++)oval(u+3*Math.cos(k*TAU/5),v+3*Math.sin(k*TAU/5),2.5,2.5,bloom)
   oval(u,v,2.1,2.1,'#ffad1c')
  }
  g.restore()
 }
 for(let x=-60;x<1290;x+=35+rnd()*26){
  shrub(x,8+rnd()*25,.83+rnd()*.76)
  if(rnd()<.42)shrub(x,cliff(x)-7,.45+rnd()*.45)
 }
 for(let d of [-1,1])for(let y=26;y<547;y+=34+rnd()*30)shrub(600+d*(605+22*rnd()),y,.8+rnd()*.62)
 places.forEach(([x,y],j)=>{
  const dx=600-x,dy=325-y
  wash(x+7,y+26,92,54,'#1c423ab8')
  for(let i=0;i<86;i++){
   const u=i/102,px=x+dx*u,py=y+16+dy*u+Math.sin(u*8+j)*12
   wash(px,py,25,17+3*Math.sin(u*20),'#e6ad573b')
   if(i%3===1)oval(px,py+(rnd()-.5)*23,1+rnd()*2,1,'#ac80366a')
  }
 })
 wash(605,343,115,81,'#17482bc9')
 for(let i=0;i<28;i++){
  const a=i*TAU/28
  g.save();g.translate(600+71*Math.cos(a),325+54*Math.sin(a));g.rotate(Math.atan2(54*Math.cos(a),-71*Math.sin(a)))
  brick(-7,-6,15,12,'#997446',3);brick(-7,-7,15,11,i%7?'#e5c595':'#ffc459',3)
  brick(-6,-6,13,2,'#fff1bc',1);g.restore()
 }
}
module.exports=s=>{
 const key='const petals=[\x27#ff9265\x27'
 if(s.split(key).length!==2)throw Error('meadow')
 return s.replace('function field45(a){',`function field45(a){
 if(cy>345&&a.m.length<130&&!a.mark33&&!a.clock){
  for(let j=0;j<26;j++){
   const x=j*51+8*Math.sin(t+j),y=594+(j*11)%34
   if(Math.abs(cx-x)>380)continue
   const k=Math.max(0,Math.sin(t*2.1+j*13.1))
   if(k>.1)twinkle(x,y,4*k,'#e1ffff')
  }
 }`).replace('function landscape(){' ,terrain40.toString()+'\nfunction landscape(){').replace(key,'terrain40(g,oval)\n '+key)
}
