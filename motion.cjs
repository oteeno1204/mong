const fs=require('fs'),path='Mongle-2.5D-v23.html'
let src=fs.readFileSync(path,'utf8')
function edit(a,b){if(src.split(a).length!==2)throw Error(a);src=src.replace(a,()=>b)}
edit('2.5D · 24</title>','2.5D · 25</title>')
edit('function doll(h,x,y){',`
// Reach, hop, lean and duration by profession. No changes to hit times.
const poses25=[[15,5,.24,.31],[-7,3,-.15,.29],[4,10,-.12,.38],[10,3,.16,.36],[19,7,.31,.25],[3,8,-.09,.4],[14,12,.36,.39],[2,6,-.17,.42],[-10,2,-.21,.24],[17,6,.27,.26],[5,9,.11,.37],[-3,7,-.14,.34]]
function motion25(id){return poses25[Math.floor(id/3)]}
function doll(h,x,y){`)
edit('s=age/[.31,.28,.37][h.i],attack=s<1','variant=h.id%3,profile=motion25(h.id),s=age/(profile[3]*[1,.92,1.08][variant]),attack=s>=0&&s<1')
edit('let lunge=attack?poseCurve(s,[[0,-4,14,10,4,1,0],[0,2,-8,-5,-2,0,0],[0,-2,5,4,2,1,0]][h.i]):0',`let lunge=attack?profile[0]*poseCurve(s,[[0,-.28,1,.71,.25,.06,0],[0,-.18,1,.24,.52,.08,0],[0,-.43,.42,1,.53,.12,0]][variant]):0`)
edit('let lift=attack?poseCurve(s,[0,-2,[5,2,9][h.i],4,2,0,0]):0','let lift=attack?profile[1]*poseCurve(s,[0,-.14,.84,1,.42,.08,0]):0')
edit('strike*[.23,-.14,-.115][style]','strike*motion25(id)[2]*[1,.84,1.14][id%3]')
edit('function renderFX(f){',`
function accent25(f,u,q,L){
 const job=Math.floor(f.hero/3),variant=f.hero%3,hue=spellTint(f),white='#fffbe4'
 c.save();c.translate(f.x,f.y);c.rotate(f.angle);c.globalAlpha*=f.mine?1:.57
 if(f.k<0){
 if(f.i===0){
 const sweep=variant===1?-1:1
 c.scale(1,sweep)
 if(job===9||job===3){
 for(let n=0;n<(job===9?2:1);n++){
 let x=22+q*32-n*12
 stroke(x-18,n*8,x,n*8,hue,7);arc(x,-.45,.45,white,3)
 }
 }else{
 for(let j=0;j<(job===4?2:1);j++){
 c.save();c.translate(0,j*13-4)
 c.rotate(-1.6+q*2.9-j*.55)
 for(let n=0;n<8;n++){
 const r=job===6?58:48
 arc(r,-1.36+n*.17,-1.18+n*.17,hue,(n+1)*(job===6?1.45:.85))
 }
 arc(job===6?61:51,-.86,.04,white,2);c.restore()
 }
 }
 }else if(job===8){
 stroke(14,0,q*L,0,'#ffae46',4);stroke(14,0,q*L,0,white,1.6)
 twinkle(25,0,13*(1-u),white)
 }else if(job===1){
 bolt(q*L,0,0,hue)
 for(let j of [-1,1])stroke(q*L-22,j*4,q*L-33,j*9,hue,3)
 }else{
 let lift=job===11?Math.sin(q*Math.PI)*35:0
 for(let n=4;n>=0;n--){
 let v=Math.max(0,q-.045*n)
 dot(v*L,-(job===11?Math.sin(v*Math.PI)*35:0),8-n,hue)
 }
 c.translate(q*L,-lift);c.rotate(u*5)
 if(job===2)twinkle(0,0,12,white)
 if(job===5){dot(-3,0,2,white);dot(3,0,2,white)}
 if(job===7)arc(11,0,4,white,2)
 if(job===10){for(let j=0;j<4;j++){c.rotate(Math.PI/2);dot(8,0,3,white)}}
 if(job===11){dot(0,0,5,white);stroke(0,-5,0,-12,hue,5)}
 }
 }else{
 const n=variant+3,rad=19+q*17
 c.rotate((variant===1?-1:1)*u*3)
 c.globalAlpha*=1-u
 for(let j=0;j<n;j++){
 c.rotate(TAU/n)
 arc(rad,0,TAU/n*.66,hue,4)
 twinkle(rad,0,f.k===3?7:4,white)
 }
 }
 c.restore()
}
function renderFX(f){`)
edit(' let local=k<0||',' accent25(f,u,q,L)\n if(k<0){c.restore();return}\n let local=k<0||')
src=src.replace(/ if\(k<0\)\{c.rotate\(angle\)[\s\S]*?\}else if\(id===1\|\|id===4\|\|id===5\)/,' if(id===1||id===4||id===5)')
edit('for(let f of fx)renderFX(f)',`for(let f of fx)if(!f.mine){c.save();c.globalAlpha=.55;renderFX(f);c.restore()}
 for(let f of fx)if(f.mine)renderFX(f)`)
edit('c.lineCap=\'round\';c.globalAlpha=Math.min(1,3*(1-u))',"c.lineCap='round';c.globalAlpha*=Math.min(1,3*(1-u))")
edit('pops.push({x,y,show,kill','pops.push({x,y,angle:m.angle,hue:jobColors[Math.floor(h.id/3)],show,kill')
edit('dot(0,0,12+q*10,\'#ffcc5588\')',`c.rotate(o.angle||0)
 dot(0,0,12+q*10,o.hue+'88')
 if(o.show||o.kill){
 arc(5+q*24,-1.4,1.4,o.hue,4)
 for(let j=-1;j<=1;j++){
 let a=j*.55,reach=(o.kill?36:24)*q
 stroke(5,0,Math.cos(a)*reach,Math.sin(a)*reach,o.hue,3)
 }
 }`)
fs.writeFileSync(path,src)
