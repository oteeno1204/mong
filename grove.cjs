const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 28</title>','2.5D · 29</title>')
edit(' let pink=false',`
 // Bake light, verge and undergrowth once in world coordinates.
 let noise=3743
 const next=()=>((noise=noise*16807%2147483647)/2147483647)
 function wash(x,y,w,h,tone){
 g.save();g.translate(x,y);g.scale(w,h)
 let a=g.createRadialGradient(0,0,0,0,0,1)
 a.addColorStop(0,tone);a.addColorStop(1,tone.slice(0,7)+'00')
 oval(0,0,1,1,a);g.restore()
 }
 for(let x=-30;x<1280;x+=80){
 wash(x,77,125,83,'#11593585');wash(x,567,116,68,'#24653c77')
 }
 for(let y=90;y<590;y+=80)for(let x of [8,1196])wash(x,y,82,130,'#18593887')
 for(let i=0;i<65;i++){
 let x=next()*1200,y=90+next()*440
 wash(x,y,62+next()*80,30+next()*45,i%3?'#216f4727':'#fff4784a')
 }
 for(let i=0;i<30;i++){
 const x=i*47-43,y=78+next()*31
 for(let j=0;j<8;j++)oval(x+next()*49,y+next()*30,11+next()*12,7+next()*10,'#16493813')
 }
 let pink=false`)
edit(' for(let i=0;i<260;i++)',`
 function pebble(x,y,r){
 oval(x+1,y+2,r*1.1,r*.59,'#3d53354a')
 oval(x,y,r,r*.57,'#857c65');oval(x-.6,y-1.7,r*.96,r*.53,'#c4bc96')
 oval(x-r*.24,y-r*.39,r*.46,r*.12,'#fff0c6')
 }
 function caplet(x,y,r){
 oval(x+1,y+1,r,r*.4,'#334e3355');beam(x,y,x,y-r,4,'#fff2ce')
 oval(x,y-r,r,r*.69,'#b83e2f');oval(x-.5,y-r-1,r*.93,r*.62,'#f96744')
 for(let j of [-1,1])oval(x+j*r*.39,y-r*1.22,1.3,1.1,'#fff7da')
 }
 function garden(x,y){
 wash(x,y,46,23,'#15604364')
 for(let i=0;i<16;i++){
 let u=x+next()*48-24,v=y+next()*13-6
 for(let n=-1;n<=1;n++){
 let h=3+next()*5
 beam(u,v,u+n*3,v-h,2,'#33744299');beam(u,v-1,u+n*3,v-h-1,1.3,'#d3ed70')
 }
 if(i%3===0)flower(u,v-6)
 }
 }
 const old=seed
 for(let i=0;i<23;i++){
 const x=42+i*51,y=i%2?105:534
 if(places.some(([u,v])=>Math.hypot(u-x,v-y)<83))continue
 garden(x,y)
 if(i%3===0){pebble(x-16,y,10);pebble(x-6,y+3,5)}
 else if(i%3===1){caplet(x+6,y,7);caplet(x+14,y+3,4)}
 }
 for(let x of [33,1165])for(let y of [216,300,378,485]){
 garden(x,y);pebble(x,y,8);caplet(x-7,y+5,5)
 }
 for(let [x,y] of [[315,296],[820,159],[513,466],[942,327],[438,136],[726,500],[228,391],[1005,219]]){
 garden(x,y);pebble(x-14,y+3,6)
 }
 seed=old
 for(let i=0;i<260;i++)`)
edit("let h=v+rand()*9-4;g.globalAlpha=.75;oval(u,h+1,7,4,'#af824a');oval(u,h,7,4,'#ffe3ab')",`let h=v+rand()*9-4;g.globalAlpha=.78
 let w=6+next()*5
 g.save();g.translate(u,h);g.rotate((next()-.5)*.53)
 oval(0,1.6,w,4.6,'#9d733f');oval(0,0,w,4.5,'#f9d697');oval(-1,-1,w*.8,2.8,'#ffe6b5')
 oval(w+3,5,2.1,1.4,'#ffedbb');g.restore()`)
edit(' for(let i=0;i<42;i++){\n let x=(i*353+t*7)%1328-64',` for(let i=0;i<(a.m.length>120?14:32);i++){
 let x=(i*353+t*7)%1328-64`)
edit(' sanctuary()\n let layers',` // Petals stay below combatants, names and skill effects.
 if(a.m.length<150){
 for(let i=0;i<18;i++){
 const age=(t*.078+i*.618)%1,x=(i*273+age*135)%1250-25+12*Math.sin(7*age+i),y=92+age*432
 if(Math.abs(x-cx)>335||Math.abs(y-cy)>236||Math.hypot(x-600,y-325)<105)continue
 c.save();c.translate(x,y);c.globalAlpha=.78*Math.sin(age*Math.PI)
 c.rotate(age*8+i);c.scale(1,.42+.48*Math.abs(Math.cos(t*2+i)))
 dot(-1,0,2.6,i%3?'#ffb2be':'#fff3be');dot(1,0,1.9,'#fff0da');c.restore()
 }}
 sanctuary()
 let layers`)
fs.writeFileSync(file,s)
