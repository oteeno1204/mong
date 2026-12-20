const fs=require('fs')
function cartoon30(){
const celCache30=new Map()
function cel30(key,src,x,y,w,h){
 if(celCache30.has(key))return celCache30.get(key)
 const v=document.createElement('canvas')
 v.width=w;v.height=h
 const g=v.getContext('2d')
 g.drawImage(src,x,y,w,h,0,0,w,h)
 const frame=g.getImageData(0,0,w,h),data=frame.data
 for(let i=0;i<data.length;i+=4){
 if(!data[i+3])continue
 const l=.27*data[i]+.61*data[i+1]+.12*data[i+2]
 const f=l<82?1.02:l<155?1.08:1.105
 for(let ch=0;ch<3;ch++)data[i+ch]=l*f+(data[i+ch]-l)*1.28-7+(ch===2&&l<110?13:0)
 }
 g.putImageData(frame,0,0)
 const out=document.createElement('canvas');out.width=w;out.height=h
 const ctx=out.getContext('2d'),r=w*.012
 for(let i=0;i<8;i++)ctx.drawImage(v,r*Math.cos(i*TAU/8),r*Math.sin(i*TAU/8))
 ctx.globalCompositeOperation='source-in';ctx.fillStyle='#101636e8';ctx.fillRect(0,0,w,h)
 ctx.globalCompositeOperation='source-over';ctx.drawImage(v,0,0)
 celCache30.set(key,out)
 return out
}
function panel50(x,y,w,h,light=false){
 const g=c.createLinearGradient(0,y,0,y+h)
 g.addColorStop(0,light?'#fffeb1':'#1673bb')
 g.addColorStop(.19,light?'#ffeb38':'#084889')
 g.addColorStop(.55,light?'#ffca0b':'#042d59')
 g.addColorStop(1,light?'#f38c03':'#001837')
 box(x,y+3,w,h,'#08153799',18);box(x,y,w,h,'#201938',18)
 box(x+2,y+1,w-4,h-4,'#d67c05',16);box(x+2,y+1,w-4,h-7,'#ffe25d',16)
 box(x+4,y+4,w-8,h-10,g,14)
 stroke(x+16,y+3,x+w-16,y+3,'#fffac5',1.8)
 stroke(x+16,y+h-6,x+w-16,y+h-6,'#ffa011',2)
}
}
module.exports=s=>{
 const code=cartoon30.toString()
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const i=s.indexOf('function panel50('),j=s.indexOf('function sprig50(',i)
 if(i<0||j<i)throw Error('panel')
 s=s.slice(0,i)+code.slice(code.indexOf('{')+1,-1)+s.slice(j)
 edit('c.drawImage(sprite,L,top,W,H,-w/2,-h,w,h)',"c.drawImage(cel30('hero'+id,sprite,L,top,W,H),-w/2,-h,w,h)")
 edit('skins[i]=v',"skins[i]=cel30('pet'+i,v,0,0,192,192)")
 edit('c.drawImage(village,j%3*side,Math.floor(j/3)*side,side,side,x-h/2,y-h/2,h,h)',"c.drawImage(cel30('npc'+j,village,j%3*side,Math.floor(j/3)*side,side,side),x-h/2,y-h/2,h,h)")
 edit("dot(0,0,13*k-lift*.25,'#30402955')","dot(5*k,3*k,Math.max(1,15*k-lift*.25),'#00285783');dot(0,0,10*k,'#0021426a')")
 edit('dot(0,0,1.5,g);c.restore()','dot(.25,.12,1.25,"#00215c68");dot(0,0,1.5,g);c.restore()')
 edit("dot(0,3,69,'#44302680');dot(0,0,67,'#ffdfa4e0')","dot(0,3,69,'#161234');jewel(0,0,68,'#fff68e','#f99708')")
 edit("dot(0,0,63,'#092941bb')","jewel(0,0,63,'#1367cf','#001943')")
 edit("active?'#ffe57c':'#f6ffdddc'","active?'#ffffea':'#ffda45'")
 edit("jewel(0,-2,24,'#8af1bb','#278e7c');sprig50(0,4,1.38)","jewel(0,-2,26,'#04ff9c','#008557');sprig50(0,4,1.52)")
 edit("usable?'#143e45':'#213042'","usable?'#032e65':'#151f3e'")
 edit("usable?'#ffe49a':'#90a9be'","usable?'#ffe039':'#90a9be'")
 edit("usable?'#b16c32':'#4a5969'","usable?'#f99e00':'#4a5969'")
 edit("50,22,'#174447'","50,22,'#072a61'")
 edit("critical?'#ff9273':'#80ef97',critical?'#cc3042':'#139960'","critical?'#ff9273':'#92ff13',critical?'#cc3042':'#00bc28'")
 edit("'#61d9ff','#3475dc'","'#26daff','#0054ff'")
 edit("g.fillStyle='#04624724'","g.fillStyle='#00696921'")
 edit('const r=6+u*21','const r=7+u*23')
 edit("arc(27,0,TAU,'#075058',5);arc(27,0,TAU,'#adfff1',2)","arc(28,0,TAU,'#032969',7);arc(28,0,TAU,'#00efff',4);arc(29,0,TAU,'#ecffff',1.8)")
 edit("arc(30,a,a+.65,'#fff4a1',3)","arc(32,a,a+.68,'#25faff',2.3)")
 edit("g.translate(center.x,center.y)",`for(let i=0;i<109;i++){
 const x=27+rand()*1140,y=54+rand()*492
 if(Math.hypot(x-600,y-325)<113||places.some(([a,b])=>Math.hypot(x-a,y-b)<67))continue
 g.save();g.translate(x,y);const s=.4+rand()*.7;g.scale(s,s)
 oval(3,1,10,3,'#004d6161')
 for(let j=-2;j<=2;j++){
 g.save();g.rotate(j*.5);const h=9+rand()*7
 g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(-5,-h*.72,2,-h);g.lineTo(2,0)
 const green=g.createLinearGradient(0,0,0,-h)
 green.addColorStop(0,'#087c46');green.addColorStop(.7,'#8dda17');green.addColorStop(1,'#ecff68')
 g.fillStyle=green;g.fill();g.restore()
 }
 g.restore()
 }
 g.translate(center.x,center.y)`)
 const grass=fs.readdirSync(__dirname).filter(n=>/^meadow30-\d+$/.test(n)).sort().map(n=>fs.readFileSync(__dirname+'/'+n,'utf8').trim()).join('')
 if(grass)s=s.replace(/lawn.src="data:image\/webp;base64,[^"]+"/,'lawn.src="data:image/webp;base64,'+grass+'"')
 return s
}
