const fs=require('fs')
function orchard(){
function npc(j,x,y,h){
 const side=village.naturalWidth/3||village.width/3
 if(!side)return
 c.drawImage(village,j%3*side,Math.floor(j/3)*side,side,side,x-h/2,y-h/2,h,h)
}
function stall(j,x,y){
 c.save();c.translate(x,y);shade(3,23,43)
 npc(5+j,0,-10,80)
 // Keep the merchant behind the front counter, even while bobbing.
 c.save();c.beginPath();c.rect(-24,-21,48,25);c.clip()
 npc(j,0,1+Math.sin(t*2.2+j)*.85,39)
 c.restore()
 twinkle(26,-1,2.2+Math.sin(t*3+j),'#fff7bb')
 c.restore()
}
function landscape(){
 if(meadow)return meadow
 const v=document.createElement('canvas');v.width=2656;v.height=1318
 const g=v.getContext('2d')
 g.scale(2,2);g.translate(64,26);g.drawImage(lawn,-64,-26,1328,659)
 g.fillStyle='#04624724';g.fillRect(-64,-26,1328,659)
 function oval(x,y,w,h,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
 let seed=17451
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 // A quiet apron around each shop, and worn stones leading out of the square.
 for(const [x,y] of places){
  for(let i=0;i<9;i++){
   const u=.09+i*.074,px=x+(center.x-x)*u,py=y+(center.y-y)*u+12*Math.sin(u*8)+(i%2?4:-4)
   const w=9-i*.45
   g.globalAlpha=.46-.032*i
   oval(px,py+1,w,w*.65,'#846034');oval(px,py,w,w*.65,'#ffdb92')
  }
  g.globalAlpha=1
  oval(x,y+18,48,16,'#6a59303f')
  for(let i=0;i<8;i++)oval(x+41*Math.cos(i*TAU/8),y+17+12*Math.sin(i*TAU/8),7,5,'#f7db9eaa')
 }
 for(let i=0;i<155;i++){
  const x=rand()*1130+34,y=rand()*432+92
  if(Math.hypot(x-center.x,y-center.y)<117)continue
  for(let j=0;j<3;j++){
   const u=x+rand()*14,b=y+rand()*10
   oval(u,b+1,2.4,1.6,'#44823977')
   if(i%3)oval(u,b,1.6,1.2,'#faffad96')
   else{
    for(let k=0;k<5;k++)oval(u+Math.cos(k*TAU/5)*2,b+Math.sin(k*TAU/5)*2,1.6,1.5,i%2?'#fffde8':'#ffb4a8')
    oval(u,b,1.4,1.4,'#ffba2d')
   }
  }
 }
 g.translate(center.x,center.y)
 oval(1,6,60,45,'#34533760')
 for(let i=0;i<20;i++){
  const a=i*TAU/20
  g.save();g.translate(52*Math.cos(a),39*Math.sin(a));g.rotate(a)
  for(const [dy,col] of [[3,'#aa783e'],[0,i%2?'#ffe9b3':'#fff7d7']]){
   g.fillStyle=col;g.beginPath();g.roundRect(-7,dy-7,14,14,4);g.fill()
  }
  g.restore()
 }
 const water=g.createRadialGradient(0,0,9,0,0,50)
 water.addColorStop(0,'#9cfff5');water.addColorStop(1,'#1096a2')
 oval(0,0,49,36,'#da9940');oval(0,0,47,34,water)
 for(let i=0;i<16;i++){const a=rand()*TAU;oval(38*Math.cos(a),27*Math.sin(a),3,1,'#ffffff94')}
 oval(0,3,24,18,'#13656b');oval(0,0,24,18,'#ffe4a0');oval(0,-2,21,15,'#fff8dd')
 return meadow=v
}
}
module.exports=s=>{
 function asset(key,n){return Array.from({length:n},(_,i)=>fs.readFileSync(__dirname+'/'+key+'20-0'+i,'utf8').trim()).join('')}
 const code=orchard.toString()
 function cut(a,b,out){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a);s=s.slice(0,i)+out+'\n'+s.slice(j)}
 const part=(a,b)=>code.slice(code.indexOf(a),b?code.indexOf(b):code.lastIndexOf('}'))
 cut('village.src=','function villagers()', 'village.src="data:image/webp;base64,'+asset('town',3)+'"\n'+part('function npc(','function stall('))
 cut('const lawn=new Image','let cx=600','const lawn=new Image; lawn.src="data:image/webp;base64,'+asset('meadow',4)+'"')
 cut('function landscape()', 'function shopLabel48',part('function landscape('))
 cut('function crest48(', 'function needs48',part('function stall(','function landscape('))
 cut('function ripples49()', 'function field45(a)','')
 return s.replace(' ripples49()','').replace(',npcCache=[]','')
}
