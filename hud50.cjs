const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function panel50('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 49</title>','2.5D · 50</title>')
edit('function meter28(',`
function panel50(x,y,w,h,light=false){
 const g=c.createLinearGradient(0,y,0,y+h)
 g.addColorStop(0,light?'#fff6cc':'#367469')
 g.addColorStop(1,light?'#edbb70':'#143c41')
 box(x,y+3,w,h,'#482822bc',19)
 box(x,y,w,h,'#713b23',19)
 box(x+2,y+2,w-4,h-4,'#e8a55c',17)
 box(x+3,y+2,w-6,h-7,'#ffe8a4',16)
 box(x+5,y+5,w-10,h-11,g,14)
}
function sprig50(x,y,r){
 c.save();c.translate(x,y);c.scale(r,r)
 for(let i of [-1,1]){
  c.save();c.rotate(i*.83)
  c.beginPath();c.ellipse(0,-6,4,8,0,0,TAU);c.fillStyle='#4c8e42';c.fill()
  c.beginPath();c.ellipse(-1,-7,2.8,6,0,0,TAU);c.fillStyle='#bfea70';c.fill()
  c.restore()
 }
 dot(0,0,4,'#ffc04b');dot(-1,-1,2,'#fffcd6');c.restore()
}
function stick50(){
 c.save();c.translate(79,580)
 dot(0,3,69,'#44302680');dot(0,0,67,'#ffdfa4e0')
 dot(0,0,63,'#16483eb5');arc(60,0,TAU,'#ffffff52',1.5)
 const X=joy?joy.x*33:0,Y=joy?joy.y*33:0
 for(let i=0;i<4;i++){
  c.save();const a=i*TAU/4;c.rotate(a)
  const active=X*Math.sin(a)-Y*Math.cos(a)>14
  c.fillStyle=active?'#ffe57c':'#f6ffdddc'
  c.beginPath();c.moveTo(-10,-43);c.lineTo(0,-56);c.lineTo(10,-43);c.lineTo(0,-46);c.closePath();c.fill();c.restore()
 }
 c.translate(X,Y)
 dot(0,4,32,'#18333388');jewel(0,0,32,'#fffbd7','#c98344');dot(0,-2,28,'#fff2be')
 jewel(0,-2,24,'#8af1bb','#278e7c');sprig50(0,4,1.38)
 c.restore()
}
function meter28(`)
for(const pos of ['9,7,266,68','281,7,193,68','480,7,157,68','920,7,270,68','164,568,395,80'])edit('enamel('+pos+')','panel50('+pos+')')
edit('enamel(x,7,w,68);label(name,x+w/2,40,20,cream)',`panel50(x,7,w,68,true)
 if(x===728){for(let dx of [-9,3])box(x+w/2+dx,27,7,25,'#74401f',3)}
 else label(name,x+w/2,40,22,'#613724')`)
edit("jewel(42,41,28,'#ffefbd','#d28a40');actor(p.id,42,40,53)",`dot(41,40,28,'#fff3c1');jewel(41,40,25,'#fff4b7','#c57d37');actor(p.id,41,40,52);sprig50(22,61,.85)`)
edit("label(heroes[p.id]+' Lv.'+p.l,124,21,16,'white')","label(heroes[p.id]+' Lv.'+p.l,123,20,17,'#fff6d1')")
edit("p.gold,232,21,16,","p.gold,230,20,17,")
edit("box(x,y,w,h,'#0b2037',h/2)","box(x,y,w,h,'#102b31',h/2)")
edit("c.font='bold '+(h-5)+'px sans-serif'","c.font='bold '+(h<21?16:19)+'px sans-serif'")
edit("label(a.m.length+' / 200',395,28,22,a.m.length>=180?'#ff937c':'white')",`if(a.m.length>=180)box(331,16,132,26,'#a22e29',11)
 label(a.m.length+' / 200',396,29,22,'#fffbe4')`)
edit("380,56,15,'#ffe0a7'", "378,54,16,'#fff0bb'")
edit("label(score.join('   :   '),558,27,23,'#ffe797')",`label(score.join('  :  '),558,28,23,'#ffeb9c')
 for(let sign of [-1,1])twinkle(558+sign*51,27,7,'#ffda7c')`)
edit("558,55,17,'white'","558,54,18,'white'")
edit("box(928,13,115,56,'#76b8ab',11);box(930,15,111,52,'#144958',9)", "box(928,14,115,53,'#87bfa0',11);box(930,16,111,49,'#123c40',9)")
const a=s.lastIndexOf('c.save();c.translate(79,580)')
edit(s.slice(a,s.indexOf('zone(0,505',a)), 'stick50()\n')
edit("label('처치 '+p.kill,231,591,18,cream)",`for(const x of [297,421])stroke(x,584,x,602,'#fff4b56b',2)
label('처치 '+p.kill,231,592,19,cream)`)
edit('358,591,18,cream','358,592,19,cream')
edit('487,591,18,p.pts','487,592,19,p.pts')
edit("dot(0,3,57,'#162336aa')",`dot(0,3,59,'#522c20cb')
 dot(0,0,58,'#76432c')`)
edit("jewel(0,0,51,hi,lo);glyph(k)",`jewel(0,0,50,hi,lo)
 arc(46,-2.7,-.55,'#fffff17a',3)
 for(let i of [-1,1])twinkle(i*37,-5,4,'#ffffd899')
 glyph(k)`)
edit("if(usable){\n arc(52",`if(usable){
 if(k===3){twinkle(-37,-36,6+2*Math.sin(t*4),'#fff6ac');twinkle(40,5,5,'#fff2cf')}
 arc(52`)
edit("arc(52,-Math.PI/2,-Math.PI/2+TAU*progress,'#76ffec',5)",`arc(52,-Math.PI/2,-Math.PI/2+TAU*progress,'#76ffec',6)
 dot(0,-11,24,'#0b233aed')`)
edit("0,-10,30,'white'", "0,-10,32,'white'")
edit("box(-59,16,118,29,'#102341f5',12)\n label(title,0,30,Math.min(18,110/title.length),'white')",`box(-62,13,124,34,'#673c2a',12)
 box(-60,15,120,29,usable?'#ffecb6':'#27444a',10)
 label(title,0,30,Math.min(20,112/title.length),usable?'#522d1c':'#fffae4')`)
edit("box(17,-53,51,24,'#13293f',11);label(badge,42,-41,15,lv?'#ffe4a3':'#cedae7')",`box(12,-55,54,26,'#72472f',12);box(14,-53,50,22,'#174447',10);label(badge,39,-42,16,lv?'#fff1ad':'#f1f3f6')`)
edit("btn(lv?'＋ 강화':'＋ 습득',x+20,469,102,55,()=>learn(p,k),'#b85616',18)",`{
 panel50(x+20,469,102,55,true)
 label(lv?'＋ 강화':'＋ 습득',x+71,496,19,'#783615')
 zone(x+20,469,102,55,()=>learn(p,k))
 }`)
fs.writeFileSync(file,s)
