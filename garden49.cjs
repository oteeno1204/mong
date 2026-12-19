const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function pond49('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 48</title>','2.5D · 49</title>')
edit('for(let [x,y] of places){\n for(let i=0;i<46;i++){',`
 // Keep the four approaches free of scenery above the ground plane.
 for(let [x,y] of places){
  g.save();g.beginPath()
  for(let i=0;i<=87;i++){
   const f=i/100,u=x+(600-x)*f,v=y+(325-y)*f+Math.sin(8*f)*14
   if(i===0)g.moveTo(u,v);else g.lineTo(u,v)
  }
  g.lineCap='round';g.lineJoin='round'
  for(const [w,col] of [[38,'#7786383a'],[31,'#e7bb6c61'],[23,'#ffe09a7d']]){
   g.lineWidth=w;g.strokeStyle=col;g.stroke()
  }
  g.restore()
  for(let i=0;i<46;i++){`)
edit("g.globalAlpha=.22;oval(u,v,18+rand()*5,12,'#edc774')","g.globalAlpha=.15;oval(u,v,18+rand()*5,12,'#edc774')")
edit('let h=v+rand()*9-4;g.globalAlpha=.78','let h=v+rand()*9-4;g.globalAlpha=.92')
edit('function rail(x,y,X,Y){',`
 function pond49(x,y,sign){
  g.save();g.translate(x,y);g.scale(sign,1)
  const pool=g.createLinearGradient(-41,-74,26,63)
  pool.addColorStop(0,'#175d76');pool.addColorStop(.46,'#2498ac');pool.addColorStop(.86,'#62dbcd');pool.addColorStop(1,'#bbf5cf')
  oval(0,3,48,119,'#446a36');oval(0,1,45,114,'#d3b979')
  oval(0,0,42,109,'#286e6e');oval(0,2,40,105,pool)
  for(let i=0;i<45;i++){
   let a=i*TAU/45,X=43*Math.cos(a),Y=107*Math.sin(a)
   if(i%5===0)leaf(X,Y,9);else pebble(X,Y,5+i%4)
  }
  for(let i=0;i<20;i++){
   let X=Math.sin(i*39)*21,Y=-81+i*8.2
   beam(X,Y,X+4+i%8,Y,1.5,'#b9fff995')
  }
  for(let [X,Y] of [[9,-63],[-8,-48],[16,42],[-6,62],[21,24]]){
   oval(X,Y+2,10,7,'#106758');oval(X,Y,10,7,'#88cf4c')
   beam(X,Y,X+8,Y-4,1,'#caef69')
   if(X>0){
    for(let j=-2;j<=2;j++)oval(X+j*2.5,Y-4+Math.abs(j)*1.5,2.7,4,j%2?'#ff86ae':'#ffe4e5')
    oval(X,Y-3,2,2,'#ffbd40')
   }
  }
  for(let i of [-1,1])for(let j=0;j<6;j++){
   let X=22+j*2,Y=i*66+Math.sin(j*3)*7
   beam(X,Y,X+j-3,Y-10-j*2,2,'#66a73d')
   if(j%2===0)beam(X+j-3,Y-10-j*2,X+j-3,Y-16-j*2,4,'#a86439')
  }
  g.restore()
 }
 pink=false
 pond49(-34,304,1);pond49(1234,333,-1)
 function rail(x,y,X,Y){`)
edit(' return meadow\n}',`
 function bed49(x,y,tint){
  wash(x,y,70,25,'#125f4675')
  for(let i=0;i<35;i++){
   const X=x+next()*108-54,Y=y+next()*16-6+4*Math.sin((X-x)/16)
   const r=2.3+next()*2.9
   beam(X,Y+5,X-1,Y,1.8,'#377942')
   oval(X+2,Y+3,4,2,'#6ba82e')
   const petal=i%4?tint:'#fff8c9'
   for(let j=0;j<5;j++)oval(X+r*.68*Math.cos(j*TAU/5),Y+r*.58*Math.sin(j*TAU/5),r*.58,r*.55,petal)
   oval(X,Y,r*.48,r*.44,'#ffba37');oval(X-1,Y-1,1,1,'#fff2be')
  }
 }
 const beds=['#ff9879','#bcacff','#ffcd51','#ff9bcb']
 for(let j=0;j<4;j++){
  const [x,y]=places[j],dir=x<600?1:-1
  bed49(x+dir*91,y<300?110:517,beds[j])
  for(let n=0;n<4;n++){
   const f=.19+n*.155,X=x+(600-x)*f,Y=y+(325-y)*f+Math.sin(f*8)*14+(n%2?22:-22)
   for(let k=0;k<4;k++){
    let u=X+k*5,v=Y+Math.sin(k*2+n)*3
    oval(u,v,4,2,'#548c36');oval(u,v-2,3.4,3,k%2?beds[j]:'#fffce5');oval(u,v-3,1.4,1.4,'#ffae37')
   }
  }
 }
 for(let x of [416,780]){
  bed49(x,107,'#ffe681');bed49(x,519,'#ffa1a6')
 }
 for(let y of [86,554])for(let x of [306,600,894]){
  wash(x,y-30,46,51,'#fff694a8')
  beam(x,y,x,y-49,9,'#824225');beam(x-1,y-1,x-1,y-48,4,'#e5a75c')
  oval(x,y-38,11,13,'#8f492e');oval(x,y-39,9,11,'#ffb438')
  oval(x-1,y-40,7,8,'#fff7ae');oval(x-3,y-43,3,3,'white')
  oval(x,y-50,14,4,'#82382b');oval(x,y-53,10,5,'#c85739');oval(x,y-58,4,3,'#ffd780')
  for(let d of [-1,1]){leaf(x+d*8,y,7);flower(x+d*8,y-4)}
 }
 return meadow
}`)
edit('function field45(a){',`
function ripples49(){
 for(const [x,y] of [[-30,304],[1230,333]]){
  if(sx(x)<-100||sx(x)>1300)continue
  c.save();c.translate(x,y);c.scale(1,.53)
  for(let n=0;n<2;n++){
   let u=(t*.58+n*.5)%1
   c.globalAlpha=.74*(1-u);arc(6+u*22,0,TAU,'#defff6',1.9)
  }
  c.restore()
  for(let n=0;n<3;n++)twinkle(x+14*Math.sin(t+n*4),y-38+n*42,2+1.7*Math.sin(t*3+n),'#fffed4')
 }
}
function field45(a){
 ripples49()`)
fs.writeFileSync(file,s)
