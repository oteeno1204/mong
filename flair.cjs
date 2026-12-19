const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
if(s.includes('function crest38('))return
function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 37</title>','2.5D · 38</title>')
edit('function renderFX(f){',`
function crest38(hero,hue,u,size){
 const job=Math.floor(hero/3),v=hero%3,w='#fffbe7'
 c.save();c.scale(size,size);c.lineCap='round'
 c.rotate((v-1)*.24)
 const ray=(a,b,x,y)=>{stroke(a,b,x,y,hue,5);stroke(a,b,x,y,w,1.8)}
 const ring=(r,a,b)=>{arc(r,a,b,hue,5);arc(r,a,b,w,1.6)}
 switch(job){
 case 0:c.rotate(u*2);ring(16,-2,.45);twinkle(15,6,6,w);break
 case 1:ray(-19,0,17,0);for(let n of [-1,1])ray(8,n*7,17,0);break
 case 2:c.rotate(u*2);twinkle(0,0,21,hue);twinkle(0,0,13,w);break
 case 3:for(let n of [-1,1]){ray(0,-15,n*13,-9);ray(n*13,-9,n*10,8);ray(n*10,8,0,16)}break
 case 4:ray(-12,-14,12,14);ray(-14,10,14,-10);break
 case 5:for(let n=0;n<3;n++){c.rotate(TAU/3);ring(14,0,1.3);dot(14,0,4,w)}break
 case 6:ray(7,-17,-7,1);ray(-7,1,6,0);ray(6,0,-6,17);break
 case 7:ring(14,.6,5.7);dot(1,0,6,hue);dot(2,-1,3,w);break
 case 8:ring(12,0,TAU);for(let n=0;n<4;n++){c.rotate(TAU/4);ray(8,0,18,0)}break
 case 9:ring(10+u*8,-1.4,1.4);ring(5+u*6,-1.4,1.4);break
 case 10:for(let n=0;n<5;n++){c.rotate(TAU/5);c.beginPath();c.ellipse(10,0,8,4,0,0,TAU);c.fillStyle=hue;c.fill()}dot(0,0,5,w);break
 case 11:for(let [x,y,r] of [[-6,4,9],[9,-6,6],[-6,-12,3]]){dot(x,y,r,hue);dot(x-1,y-2,r*.45,w)}break
 }
 c.restore()
}
function flare38(f,u,q){
 const v=f.hero%3,ult=f.k===3,n=ult?6:3+v
 const reach=(ult?62:28+f.k*6)*q
 c.save();c.translate(f.x,f.y);c.rotate(f.angle)
 c.globalAlpha*=f.mine?.94:.45
 for(let i=0;i<n;i++){
  c.save();c.rotate(TAU*i/n+(v===0?-u:v===1?u:0))
  c.translate(reach,0)
  if(v===0)stroke(-10,0,0,0,spellTint(f),3)
  if(v===1)arc(4,0,TAU,spellTint(f),2)
  if(v===2)twinkle(0,0,6,spellTint(f))
  twinkle(0,0,3,'#fffce1');c.restore()
 }
 c.translate(12+q*16,0)
 crest38(f.hero,spellTint(f),u,(ult?1.35:.88)*(.65+.35*q))
 c.restore()
}
function renderFX(f){`)
edit('let local=k<0||','if(f.mine||k===3)flare38(f,u,q)\n let local=k<0||')
edit('pops.push({x,y,angle:m.angle','pops.push({hero:h.id,x,y,angle:m.angle')
edit('if(o.show||o.kill){\n arc','if(o.show){c.save();c.translate(8+q*13,0);crest38(o.hero,o.hue,q,(o.kill?1.12:.8)*(.72+q*.55));c.restore()}\n if(o.show||o.kill){\n arc')
edit('for(let f of fx)if(!f.mine){c.save();c.globalAlpha=.55;renderFX(f);c.restore()}\n for(let f of fx)if(f.mine)renderFX(f)',`c.save()
 if(a.mark33)c.globalAlpha*=.52
 for(let f of fx)if(!f.mine){c.save();c.globalAlpha*=.55;renderFX(f);c.restore()}
 for(let f of fx)if(f.mine)renderFX(f)
 c.restore()`)
edit('let f=hz(seq[k])',`let f=hz(seq[k])
 const variant=id%3
 if([0,3,4,6,9].includes(j))tone(bus,at+.025,150+variant*35,49,.13,.085,'sine')
 else if(j===1||j===8)air(bus,at+.04,4200,760,.085,.1)
 else tone(bus,at+.07,f*1.5,f*(2+variant*.25),.2,.047,'sine')`)
fs.writeFileSync(file,s)
