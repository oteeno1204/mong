const fs=require('node:fs'),path='Mongle-2.5D-v23.html'
let s=fs.readFileSync(path,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
edit('2.5D · 26</title>','2.5D · 27</title>')
edit(s.slice(s.indexOf('function route('),s.indexOf('let meadow',s.indexOf('function route('))),'')
edit(' if(shop<0&&!aim)markers()','')
edit(' if(b.wind&&shop<0&&!aim)zone(332,83,536,43,()=>route(2,...places[2]))','')
edit('else route(j,x,y)',"else say('상인 가까이에서 눌러 주세요')")
edit('모서리 상인에게 이동한 뒤 다시 터치','모서리 상인 가까이에서 상인을 터치')
edit('function badgeItem(j,k,x,y){',`
const iconPaths=shopArt.map(row=>row.map(icon=>new Path2D(icon||'M-6 -15H6V-10H4V-6A11 11 0 1 1 -4 -6V-10H-6Z')))
function badgeItem(j,k,x,y){`)
edit(s.slice(s.indexOf(' dot(0,2,29,',s.indexOf('function badgeItem')),s.indexOf('function market()')),`
 dot(0,2,32,'#89542c');dot(0,0,32,'#fff2ad')
 jewel(0,0,29,accent,tones[j]);arc(26,-2.7,-.65,'#ffffff88',2)
 const shape=iconPaths[j][k]
 c.lineJoin='round';c.lineCap='round';c.scale(1.17,1.17)
 c.save();c.translate(0,2);c.fillStyle='#2d183a80';c.fill(shape);c.restore()
 let metal=c.createLinearGradient(-9,-15,8,14)
 metal.addColorStop(0,'white');metal.addColorStop(.43,'#fff6d3');metal.addColorStop(.47,accent);metal.addColorStop(1,'#fef1ba')
 c.strokeStyle='#362344';c.lineWidth=3;c.stroke(shape);c.fillStyle=metal;c.fill(shape)
 if(j===0){
 if(k===0){stroke(-7,1,2,10,'#9c501e',3);stroke(0,1,12,-12,'white',2);dot(-3,6,3,'#259cd0')}
 if(k===1){box(-8,6,16,6,'#93422c',2);dot(0,9,2,'#ffef8d')}
 if(k===2){stroke(-7,-6,0,1,'#9c5127',2);stroke(7,-6,0,1,'#9c5127',2);dot(0,2,4,'#d64c31')}
 if(k===3){stroke(-9,10,13,10,'#574132',3);for(let n=0;n<3;n++)stroke(-8,-10+n*4,1,-8+n*4,'#287555',2)}
 }else if(j===1){
 if(k<2){let X=k?0:6,Y=k?-10:-7;dot(X,Y,6,'#5b35b3');twinkle(X,Y,5,'#b9ffff')}
 if(k===2){stroke(-5,-8,5,-8,'#bb6325',3);stroke(0,-5,0,8,'#c87329',1.6);stroke(-5,10,5,10,'#a54321',3)}
 if(k===3){for(let i of [-6,6]){stroke(i,-5,0,13,'#187390',1.5);stroke(i,-5,0,-14,'white',1.5)}stroke(-11,-5,11,-5,'#257b97',1.5)}
 }else if(j===2){
 if(k<3){box(-6,-16,12,5,'#9c562a',2);dot(0,4,9,['#d83351','#2474d7','#f16c17'][k])
 if(k===0){stroke(-4,4,4,4,'white',2.5);stroke(0,0,0,8,'white',2.5)}
 if(k===1)twinkle(0,4,7,'#c7ffff')
 if(k===2){stroke(2,-2,-3,4,'white',2);stroke(-3,4,3,4,'white',2);stroke(3,4,-2,10,'white',2)}
 dot(-5,-1,1.8,'white')
 }else{stroke(-10,6,10,6,'#c67828',3);twinkle(0,-1,6,'white')}
 }else{
 if(!k){dot(0,2,5,tones[j]);stroke(-2,0,-4,-6,tones[j],3);stroke(2,0,4,-6,tones[j],3)}
 if(k===1)flame(0,6,7)
 if(k===2){stroke(0,-11,0,10,tones[j],2);twinkle(0,-2,7,'white')}
 if(k===3)stroke(-15,0,-7,0,'white',2)
 }
 twinkle(15,-14,4,'white');c.restore()
}
`)
edit('badgeItem(group,k,x+47,y+(bag?53:46))',`const fresh=receiptEnd>t&&receipt.startsWith(name+' 적용')
 if(fresh){box(x,y,425,bag?110:167,'#53dfa9',17);box(x+4,y+4,417,bag?102:159,'#eafff3',14)}
 badgeItem(group,k,x+48,y+(bag?54:45))
 if(fresh){
 let phase=cap((2-receiptEnd+t)/.68,0,1)
 if(phase<1)for(let n=0;n<7;n++){
 const angle=n*TAU/7+phase
 twinkle(x+48+Math.cos(angle)*(28+18*phase),y+(bag?54:45)+Math.sin(angle)*(28+15*phase),6*(1-phase),'#ffa620')
 }}
`)
edit('label(name,x+224,y+26,22,ink)',"label(name,x+246,y+25,24,tones[group])")
edit('desc,x+224,y+58,18,', 'desc,x+246,y+59,18,')
edit("zone(x,y,425,110,()=>sell(id))","")
edit('x+99,y+73,308,34,()=>sell(id)', 'x+94,y+71,320,38,()=>sell(id)')
edit("label(cost+' G',x+82,y+121,23,'#985410')",`box(x+13,y+94,139,53,'#ffe5ac',15)
 jewel(x+36,y+120,14,'#fffbbc','#e48b14');label('G',x+36,y+120,15,'#884017')
 label(cost,x+98,y+121,23,p.gold<cost?'#b03428':'#774418')`)
edit("btn(why||action,x+166,y+89,241,61,()=>buy(j,k),why?'#756f67':color,20)",`if(why){const owned=why==='장착 중';box(x+166,y+91,241,61,owned?'#23765e':'#605b67',17);label(owned?'✓  장착 중':why,x+286,y+121,19,'white')}
 else btn(action,x+166,y+89,241,61,()=>buy(j,k),color,21)`)
edit("label(bag?'판매 시 구매가의 50% 환급",`if(receiptEnd>t){box(298,590,604,41,'#145748',15);label(receipt,600,611,20,'#fff2b1')}
 else label(bag?'판매 시 구매가의 50% 환급`)
edit('receiptEnd>t?receipt:bag?', 'bag?')
if(s.includes('route(')||s.includes('markers('))throw Error('NPC route remains')
fs.writeFileSync(path,s)
