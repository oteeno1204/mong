const fs=require('node:fs')
const deal=`
function deal52(){
 const pool=Array.from({length:36},(_,id)=>id)
 return Array.from({length:6},(_,n)=>{
  const id=pool.splice(Math.floor(Math.random()*pool.length),1)[0],h=hero(types[Math.floor(id/3)])
  return Object.assign(h,{id,hp:baseHP(id),H:baseHP(id),atk:baseAttack(id),x:440+n%3*160,y:n%3===1?394:312})
 })
}
`
for(const file of ['game.cjs','server.cjs','Mongle-2.5D-v23.html','check.cjs']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('/* random52 */'))continue
 function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 function cut(a,b,v){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);edit(s.slice(i,j),v)}
 if(file==='server.cjs'){
 cut('   const hero=[0,3,6]', '   group.push(bot)',"   const bot={team,bot:true,name:'AI·'+(team*3+group.length+1)}\n")
 edit('me={token,name,team,hero:0,ready:false}','me={token,name,team,ready:false}')
 cut(" if(d.op==='hero'"," if(d.op==='ready'","")
 }else if(file==='game.cjs'){
 edit('function resetRound(){prep31=90;',deal+'function resetRound(){prep31=90;const drawn=deal52();')
 cut(' let id=m.hero,h=hero(', '\n })\n}', ' return Object.assign(drawn[a.side*3+j],{name:m.name})')
 }else if(file==='check.cjs'){
 edit('assert.equal(heroes.length,6)',`assert.equal(heroes.length,6)
 assert.equal(new Set(heroes.map(h=>h.id)).size,6)
 assert(heroes.every(h=>Number.isInteger(h.id)&&h.id>=0&&h.id<36))`)
 }else{
 edit('2.5D · 51</title>','2.5D · 52</title>')
 edit('function start(i,id=i*3){',deal+'function start(){')
 cut('p=teams[0].h[i];p.id=id;', 'for(let a of teams)spawn(a,20)', 'const drawn=deal52();for(let a of teams)a.h=drawn.slice(3*a.side,3*a.side+3);p=teams[0].h[1];')
 edit("function leaveHome(){menuSound();panel='';mode='pick';guide=false}",`function leaveHome(){menuSound();panel='';mode='random52';guide=false}
function room52(){
 c.drawImage(landscape(),0,0,1200,660)
 box(0,0,1200,660,'#123534b9',0)
 board51('‹ 로비',24,20,142,56,home)
 panel50(217,49,766,559)
 label('랜덤 영웅 대전',600,110,38,'#fff3cb')
 label('매 라운드 36명 중 1명 자동 배정',600,160,24,'#ffe099')
 for(let n=-2.5;n<=2.5;n++){
  const x=600+119*n,y=275+5*n*n
  c.save();c.translate(x,y);c.rotate(n*.09)
  panel50(-56,-82,112,164,true)
  box(-47,-72,94,143,n<0?'#30655e':'#783f88',14)
  twinkle(-32,-54,6,'#ffda78');twinkle(32,52,6,'#ffda78')
  label('?',0,0,66,'#fff2ad');c.restore()
 }
 label('나와 AI 5명 모두 다른 영웅으로 출전해요',600,407,21,cream)
 board51('영웅 도감',306,440,265,56,()=>{mode='pick';focusSkill=0})
 board51('AI 난이도  ·  '+levels[aiLevel]+'  ›',585,440,309,56,()=>{aiLevel=(aiLevel+1)%3;menuSound()})
 board51('랜덤 대전 시작  ›',306,510,588,68,()=>{menuSound();start()},'#ae4826',26)
}`)
 edit("function draw(){buttons=[];", "function draw(){buttons=[];if(mode==='random52'){room52();return}")
 edit("board51('‹  로비',18,15,163,52,home)","board51('‹  뒤로',18,15,163,52,()=>mode='random52')")
 edit("mode==='roomPick'?'친구 대전   ·   영웅 선택':'혼자 대전   ·   '+(rounds.length+1)+'라운드'","'영웅 도감  ·  36명'")
 cut(" if(mode==='roomPick')board51(heroes[id]",'\n c.restore()',` board51('도감 닫기',790,589,384,56,()=>mode=mode==='roomPick'?'room':'random52','#197460',24)`)
 s=s.replaceAll('영웅 선택  ›','영웅 도감  ›')
 edit("'AI '+levels[aiLevel]+'  ·  3 대 3'","'랜덤 영웅  ·  3 대 3'")
 edit("if(end)reset();else mode='pick'","if(end)reset();start()")
 edit('3 대 3   ·   팀 편성과 영웅 선택','3 대 3   ·   매 라운드 영웅 랜덤 배정')
 edit('actor(m.hero,x+64,y+40,78)',"jewel(x+64,y+40,30,'#4c9186','#125451');label('?',x+64,y+40,36,cream)")
 edit("+heroes[m.hero],x+228", "+'랜덤 배정',x+228")
 edit("btn('영웅 선택',360,549,412,75,()=>{job=Math.floor(me.hero/3);choice=me.hero%3;focusSkill=0;mode='roomPick'},cream,24)","btn('영웅 도감',360,549,412,75,()=>{focusSkill=0;mode='roomPick'},cream,24)")
 edit("enamel(358,130,484,76)", "panel50(358,130,484,76);box(353,65,494,55,'#163a37f5',19);label('내 영웅  ·  '+heroes[p.id]+'   /   '+jobs[Math.floor(p.id/3)],600,92,26,'#ffdf85')")
 edit("h===p?'나 · '+heroes[h.id]:h.name||heroes[h.id]", "h===p?'나 · '+heroes[h.id]:heroes[h.id]+(live&&!h.name.startsWith('AI·')?' · '+h.name.slice(0,4):'')")
 }
 fs.writeFileSync(file,file.endsWith('.html')?s.replace('</script>','/* random52 */</script>'):s+'\n/* random52 */\n')
}
