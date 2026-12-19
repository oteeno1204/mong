const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function board51('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
function section(a,b,fn){
 const i=s.indexOf(a),j=s.indexOf(b,i)
 if(i<0||j<0)throw Error(a)
 const src=s.slice(i,j);edit(src,fn(src))
}
edit('2.5D · 50</title>','2.5D · 51</title>')
edit('function choose(){',`
function board51(text,x,y,w,h,fn,col=cream,n=19){
 const light=col===cream
 panel50(x,y,w,h,light)
 if(!light&&col!=='#22665d')box(x+5,y+5,w-10,h-11,col,14)
 label(text,x+w/2,y+h/2,Math.min(n,(w-17)/text.length),light?'#60351f':'#fff8d8')
 zone(x,y,w,h,fn)
}
function hill51(x,hue,base,n){
 c.save();c.beginPath();c.roundRect(x+5,101,264,314,18);c.clip()
 const X=x+137
 dot(X+66,158,34,'#fff9d274')
 for(let i=0;i<3;i++){
  const a=x+22+i*113,b=160+Math.sin(i*9+n)*21
  dot(a,b,12,'#fffdf585');dot(a+13,b-5,16,'#fffdf585');dot(a+27,b,10,'#fffdf585')
 }
 for(let i=0;i<2;i++){
  const a=x+(i?252:22)
  dot(a,402+i*10,180,i?'#75b583':'#9dc77d')
  dot(a,427+i*10,171,i?'#abd77b':'#cee58c')
 }
 for(let i=0;i<12;i++){
  const a=x+15+i*22,b=279+12*Math.sin(i*1.82)
  if(i>2&&i<9)continue
  sprig50(a,b,.76)
  for(let j=0;j<5;j++)dot(a+4*Math.cos(j*TAU/5),b-5+4*Math.sin(j*TAU/5),3,i%2?'#fffce9':'#ffb7b7')
  dot(a,b-5,2.6,'#ffb338')
 }
 c.restore()
}
function choose(){`)
section('function choose(){','function start(i,id=',a=>a.replaceAll('btn(','board51(')
 .replace('#102e38cc','#0e352fba')
 .replace("box(16,96,288,483,'#132d40db',22)","panel50(16,96,288,483)")
 .replace("box(x,y,131,68,sel?'#ffda83':'#34556a',15)","box(x,y+2,131,68,'#153739',15);box(x,y,131,68,sel?'#ffe397':'#427369',15);if(sel)sprig50(x+118,y+13,.76)")
 .replace('actor(j*3,x','actor(j*3+(sel?choice:0),x')
 .replace("sel?'#ffc448':'#7d9d9c'","sel?'#ffce55':'#754931'")
 .replace('box(x+5,101,264,314,sky,19)',"box(x+5,101,264,314,sky,19);hill51(x,hue,base,n)")
 .replace("sel?'#fff3d4':'#203b51'","sel?'#ffefc5':'#16433e'")
 .replace("box(18,588,754,61,'#102f40e8',18)","panel50(18,586,754,65)")
 .replace("395,633,17","395,631,17")
 .replace("mint,24);else board51","'#197460',24);else board51"))
edit("choose();btn('몬스터 도감',820","choose();board51('몬스터 도감',820")
edit("box(320,434,854,145,'#fff4d9')","panel50(320,434,854,145,true);box(326,440,842,131,'#fff3d7',13)")
edit("k===focusSkill?'#197365':k===4?'#794884':'#425873'","k===focusSkill?'#126550':k===4?'#744781':'#54685b'")
edit("box(8,7,239,88,'#854629',34);box(10,8,235,82,'#ffedbd',33)","panel50(8,7,239,88);sprig50(231,82,1)")
edit("137/profile32.name.length),ink)","137/profile32.name.length),'#fff6cc')")
edit("162,66,17,'#8d4526'","162,66,18,'#ffdf88'")
edit("box(-12,521,1224,160,'#703d2b',34);box(-10,526,1220,160,'#ffcd78',30);box(-8,532,1216,160,'#fff1d2',27)",`panel50(2,521,1196,138)
 sprig50(17,530,1.2);sprig50(1181,530,1.2)`)
edit("if(n)stroke(x-71,553,x-71,635,'#e5c593',2)",`if(n)stroke(x-71,552,x-71,630,'#96be99',1.5)
 dot(x,574,34,'#153b39');jewel(x,571,32,'#fff7d2','#edc37b')`)
edit("label(name,x,628,20,'#653a28')","label(name,x,626,20,'#fff2c4')")
section(' box(x,549,291,100,',' zone(x,542,291,107',()=>`
 panel50(x,541,291,103,true)
 const grad=c.createLinearGradient(0,548,0,635)
 grad.addColorStop(0,j?'#728adc':'#37ac85');grad.addColorStop(1,j?'#344d97':'#11604e')
 box(x+6,547,279,90,grad,14)
 dot(x+48,592,35,'#fff0bb');jewel(x+48,592,31,'#fff5d9','#efac62')
 if(!j)actor(profile32.id,x+48,591,63)
 else{actor(3,x+37,590,46);actor(6,x+60,593,47)}
 label(j?'친구 대전':'혼자 대전',x+172,577,29,'#fffdf4')
 label(j?'방 만들기 · 코드 입장':'AI '+levels[aiLevel]+'  ·  3 대 3',x+171,614,18,'#ffefb0')
 stroke(x+261,582,x+269,592,'#ffe7a1',4);stroke(x+269,592,x+261,602,'#ffe7a1',4)
`)
edit("enamel(155,top,890,660-2*top)","panel50(155,top,890,660-2*top)")
section(' let y=210+k*96','\n })',()=>`
 const x=171+k%2*432,y=204+Math.floor(k/2)*101
 box(x,y,426,94,'#ffedc8',15)
 badgeItem(catalogTab,k,x+44,y+47)
 label(name,x+172,y+28,21,ink)
 label(price+' G',x+350,y+28,20,tones[catalogTab])
 label(desc,x+249,y+63,Math.min(18,328/desc.length),'#523e34')
`)
fs.writeFileSync(file,s)
