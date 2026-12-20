function art42(){
 function glaze42(y,h,a,b,d){
  const g=c.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(.46,b);g.addColorStop(1,d)
  return g
 }
 function plate42(x,y,w,h,light=false){
  box(x,y+3,w,h,'#12283973',17)
  box(x,y,w,h,'#132439',17)
  box(x+2,y+1,w-4,h-4,glaze42(y,h,'#fff3be','#ecb66a','#b2763b'),15)
  box(x+4,y+3,w-8,h-8,light?glaze42(y,h,'#fff3bf','#ffda86','#e99e49'):glaze42(y,h,'#27606a','#153b4c','#0d263b'),13)
  stroke(x+16,y+5,x+w-16,y+5,light?'#ffffdd':'#98ffe52e',2)
 }
 function coin42(){
  const txt=Math.floor(p.gold).toLocaleString('en-US')
  box(167,11,100,20,'#0a2636',10)
  jewel(178,21,9,'#fff898','#e79022')
  dot(178,21,6,'#db7a18');twinkle(178,21,5,'#fff592')
  c.save();c.fillStyle='#ffe59a';c.font='900 16px sans-serif';c.textAlign='right';c.textBaseline='middle'
  c.fillText(txt,260,21.5,70);c.restore()
 }
 function stick50(){
  c.save();c.translate(79,580)
  const X=joy?joy.x*33:0,Y=joy?joy.y*33:0
  dot(0,3,70,'#11213796');dot(0,0,69,'#16273e')
  dot(0,0,67,glaze42(-67,134,'#fff6c7','#e0be75','#b67d43'))
  dot(0,0,64,'#0b2436');dot(0,0,61,glaze42(-60,120,'#214b54','#112d40','#1c5559'))
  arc(58,0,TAU,'#8ffbe32b',2);arc(39,0,TAU,'#8ffbe22b',2)
  for(let i=0;i<8;i++){
   c.save();c.rotate(i*TAU/8)
   if(i%2)dot(0,-51,2,'#bee6d599')
   else{
    c.beginPath();c.moveTo(-10,-43);c.lineTo(0,-55);c.lineTo(10,-43);c.lineTo(0,-47);c.closePath()
    c.fillStyle=X*Math.sin(i*TAU/8)-Y*Math.cos(i*TAU/8)>14?'#86ffe5':'#ffe5ab';c.fill()
   }
   c.restore()
  }
  if(Math.hypot(X,Y)>3){
   const a=Math.atan2(Y,X)
   arc(65,a-.55,a+.55,'#40e7c2',6);arc(66,a-.37,a+.37,'#eafff1',2)
  }
  c.translate(X,Y)
  dot(0,4,33,'#081a2cad');jewel(0,0,32,'#fffdd7','#b27840')
  dot(0,0,28,'#124357');jewel(0,-1,26,'#60f7d0','#026568')
  arc(23,-2.75,-.69,'#d5fff3a3',2)
  c.save();c.translate(0,4);c.scale(1.48,1.48)
  for(let i of [-1,1]){
   c.save();c.rotate(i*.78);c.beginPath();c.ellipse(0,-6,3.5,7.7,0,0,TAU)
   c.fillStyle='#fff5bd';c.fill();stroke(0,-3,0,-9,'#d5a65c',1);c.restore()
  }
  dot(0,2,3,'#ffda79');c.restore();c.restore()
 }
 function rim42(k,usable,low,lv){
  const ult=k===3,aiming=aim?.k===k
  dot(0,4,60,'#1023389c');dot(0,0,60,'#0c2533')
  dot(0,0,58,usable?glaze42(-58,116,'#fff7c7',ult?'#ffa745':'#e0b467','#9d602f'):'#728591')
  dot(0,0,54,'#112737')
  if(usable&&ult){
   for(let i of [-1,1]){
    c.save();c.scale(i,1);c.translate(55,-5)
    for(let j=0;j<3;j++){
     c.beginPath();c.moveTo(0,j*7);c.lineTo(13-j*3,-9+j*9);c.lineTo(1,j*7+6);c.closePath()
     c.strokeStyle='#854925';c.lineWidth=2;c.stroke();c.fillStyle='#ffdf88';c.fill()
    }
    c.restore()
   }
  }
  if(low&&lv&&!usable&&p.cd[k]<=t)arc(56,-2.6,-.54,'#67dfff',4)
  if(aiming&&usable)arc(59,0,TAU,'#5affd9',4)
 }
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 function span(a,b,str){let i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<i)throw Error(a);s=s.slice(0,i)+str+'\n'+s.slice(j)}
 let code=art42.toString()
 span('function stick50(){','function meter28(',code.slice(code.indexOf('{')+1,-1))
 for(const args of ['9,7,266,68','281,7,193,68','480,7,157,68','x,7,w,68,true','920,7,270,68','164,568,395,80'])edit('panel50('+args+')','plate42('+args+')')
 span("label(heroes[p.id]+' Lv.'+p.l,123","meter28(75,31",`const name42=heroes[p.id]+' Lv.'+p.l
 label(name42,119,21,Math.min(16,146/name42.length),'#fff8db')
 coin42()`)
 edit("box(x,y,w,h,'#102b31',h/2)","box(x,y,w,h,'#071d30',h/2);box(x+2,y+2,w-4,h-4,'#274451',h/2)")
 edit("c.strokeStyle='#102135cc'","c.strokeStyle='#071c31';c.lineWidth=3.5")
 edit("'#92ff13'","'#68f8ad'")
 edit("'#00bc28'","'#069661'")
 edit("'#26daff','#0054ff'","'#6ee8ff','#2071d8'")
 span("dot(0,4,59,'#352338a8')","if(skillArt22.naturalWidth)",'rim42(k,usable,low,lv)')
 edit("arc(51,0,TAU,usable?'#ffe039':'#90a9be',2)","arc(51,0,TAU,usable?(k===3?'#ffce5b':'#8aeed5'):'#90a9be',2)")
 edit("if(aim?.k===k)arc(57,0,TAU,'#9effec',4)","if(aim?.k===k)arc(56,0,TAU,'#eaffff',2)")
 edit("usable?'#032e65':'#151f3e'","usable?(k===3?'#6e3827':'#113949'):'#1c3040'")
 edit("box(12,-55,54,26,'#72472f',12);box(14,-53,50,22,'#072a61',10);label(badge,39,-42,16,lv?'#fff1ad':'#f1f3f6')",`box(12,-55,54,26,'#102337',12);box(13,-54,52,24,usable?'#ffe2a0':'#899fab',11)
 box(15,-52,48,20,usable&&k===3?'#804321':'#143443',10)
 label(badge,39,-42,16,lv?'#fff1be':'#f1f3f6')`)
 edit("panel50(x+14,469,114,55,true)","plate42(x+14,469,114,55,true)")
 return s
}
