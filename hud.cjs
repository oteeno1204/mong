const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
function block(a,b,to){const n=s.indexOf(a),m=s.indexOf(b,n);if(n<0||m<0)throw Error(a);edit(s.slice(n,m),to)}
edit('2.5D · 27</title>','2.5D · 28</title>')
edit('function draw(){buttons=[];',`
function meter28(x,y,w,h,value,max,top,bottom,txt){
 const ratio=cap(value/max,0,1)
 box(x,y,w,h,'#0b2037',h/2)
 const g=c.createLinearGradient(x,y,x,y+h)
 g.addColorStop(0,top);g.addColorStop(1,bottom)
 if(ratio>0)box(x+2,y+2,(w-4)*ratio,h-4,g,h/2)
 c.save();c.font='bold '+(h-5)+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#102135cc'
 c.strokeText(txt,x+w/2,y+h/2+1);c.fillStyle='#fff';c.fillText(txt,x+w/2,y+h/2+1);c.restore()
}
function radar28(b){
 enamel(920,7,270,68)
 box(928,13,115,56,'#76b8ab',11);box(930,15,111,52,'#144958',9)
 c.save();c.translate(934,19)
 for(let x of [26,52,78])stroke(x,0,x,44,'#ffffff22',1)
 stroke(0,22,103,22,'#ffffff22',1)
 const px=o=>cap((o.x-36)*.091,1,102),py=o=>cap((o.y-103)*.106,1,43)
 for(let m of b.m)if(m.g<2)dot(px(m),py(m),m.g?2.1:1.55,m.g?'#ff9c65':'#ddfff4bc')
 for(let m of b.m)if(m.g>=2){
  let x=px(m),y=py(m)
  if(m.g===3){dot(x,y,5,'#6d3e1a');twinkle(x,y,6,'#ffdf4e')}
  else dot(x,y,3,'#d59cff')
 }
 for(let h of b.h)if(!h.dead){
  let x=px(h),y=py(h)
  dot(x,y,4.5,'#fff4df');dot(x,y,3.2,'#cb294a')
 }
 c.restore()
 figure(b.side,0,1064,28,29)
 label(b.m.length+' / 200',1131,28,19,b.m.length>=180?'#ff987b':'white')
 const msg=b.clock?'위기 '+Math.max(0,Math.ceil(b.clock-t))+'초':scouting?'관전 닫기 ×':stateLine(b)||'상대 관전 ›'
 label(msg,1117,54,Math.min(17,134/msg.length),b.clock?'#ffae89':'#ffe3a3')
}
function draw(){buttons=[];`)
block('enamel(9,7,266,68)','enamel(281,7,193,68)',`enamel(9,7,266,68)
const critical=!p.dead&&p.hp<=p.H*.25
jewel(42,41,28,'#ffefbd','#d28a40');actor(p.id,42,40,53)
if(critical){c.save();c.translate(42,41);arc(28,0,TAU,'#ff684e',3+Math.sin(t*7));c.restore()}
label(heroes[p.id]+' Lv.'+p.l,124,21,16,'white')
jewel(191,21,9,'#fff59f','#ffac10');label('G',191,21,12,'#945300');label(p.gold,232,21,16,'#ffdf76')
meter28(75,31,191,20,p.hp,p.H,critical?'#ff9273':'#80ef97',critical?'#cc3042':'#139960',Math.ceil(p.hp)+' / '+p.H)
meter28(75,51,191,18,p.mp,p.M,'#61d9ff','#3475dc',Math.floor(p.mp)+' / '+p.M)
`)
block('enamel(920,7,270,68);box(929','if(a.clock||p.dead||t<until)',`radar28(b)
`)
edit("bar(x-22,top,44,7,h.hp/h.H,h===p?'#72ea54':'#6bc9fb')",`if(h===p){
 bar(x-30,top,60,10,h.hp/h.H,h.hp/h.H<=.25?'#ff6351':'#87ff82')
 bar(x-30,top+9,60,7,h.mp/h.M,'#56ccff')
 }else bar(x-22,top,44,7,h.hp/h.H,'#6bc9fb')`)
block('enamel(164,568,395,80)','for(let k=0;k<4;k++){let x=580',`enamel(164,568,395,80)
label('처치 '+p.kill,231,591,18,cream)
label('장비 '+p.has.size+'/6',358,591,18,cream)
label('스킬 P '+p.pts,487,591,18,p.pts?'#ffdf62':cream)
meter28(177,610,369,26,p.l>=25?1:p.xp,p.l>=25?1:40*(p.l+1),'#ffe06b','#d7891d',p.l>=25?'최고 레벨':'경험치  '+p.xp+' / '+40*(p.l+1))
`)
block(" dot(0,4,57,'#38222080')",'if(p.dead||mode!=="play"||shop>=0)aim=null',` const usable=ready&&!low&&!p.dead,remain=Math.max(0,p.cd[k]-t)
 dot(0,3,57,'#162336aa')
 jewel(0,0,56,'#fffde9',usable?'#e69c36':'#776e71')
 jewel(0,0,51,hi,lo);glyph(k)
 if(!usable)dot(0,0,51,lv?'#101d36ac':'#101d36c9')
 if(usable){
 arc(52,-2.55,-.7,'#fffad5',3)
 if(aim?.k===k)arc(57,0,TAU,'#9effec',4)
 }else if(remain>0){
  const progress=cap(1-remain/(p.lastCD?.[k]||[4,7,14,35][k]),0,1)
  arc(52,-Math.PI/2,-Math.PI/2+TAU*progress,'#76ffec',5)
  label(remain<=1?(Math.ceil(remain*10)/10).toFixed(1):Math.ceil(remain),0,-10,30,'white')
 }else if(!lv){
  c.save();c.translate(0,-9);arc(9,Math.PI,TAU,'#ffe7b6',4)
  box(-14,-2,28,19,'#ffe7b6',5);dot(0,5,3,'#394361');c.restore()
 }else if(low){box(-40,-26,80,26,'#102746',12);label('마나 부족',0,-13,16,'#8de9ff')}
 const title=titleOf(p.id,k)
 box(-59,16,118,29,'#102341f5',12)
 label(title,0,30,Math.min(18,110/title.length),'white')
 const badge=lv?'Lv.'+lv:k===3&&p.l<6?'Lv.6':'잠김'
 box(17,-53,51,24,'#13293f',11);label(badge,42,-41,15,lv?'#ffe4a3':'#cedae7')
 c.restore()
 zone(x+6,537,130,123,(xx,yy,id)=>beginAim(k,xx,yy,id))
 if(!p.dead&&p.pts&&lv<(k===3?Math.min(3,Math.floor((p.l-1)/5)):Math.min(5,Math.ceil(p.l/2))))
 btn(lv?'＋ 강화':'＋ 습득',x+20,469,102,55,()=>learn(p,k),'#b85616',18)}
`)
edit('function groundHalo(m,k){','function groundHalo(m,k,x,y){')
edit('c.translate(m.x,m.y+12*k)','c.translate(x,y+12*k)')
edit(' groundHalo(m,k)',' groundHalo(m,k,x,y)')
edit("+'초  ·  눌러서 연금술사로'","+'초'")
edit('if(mode===\'play\'&&shop<0&&!a.clock&&!p.dead&&(b.wind||stateLine(a)))',"if(mode==='play'&&shop<0&&!a.clock&&!p.dead&&t>=until&&(b.wind||stateLine(a)))")
fs.writeFileSync(file,s)
