const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
function block(a,b,to){const n=s.indexOf(a),m=s.indexOf(b,n);if(n<0||m<0)throw Error(a);edit(s.slice(n,m),to)}
const award=`function award31(sides,winner){
 if(winner===2)return
 const team=sides[winner],top=team.slice().sort((a,b)=>b.kill-a.kill||b.damage-a.damage||a.deaths-b.deaths)[0]
 for(const h of team)h.mvp=!!(top.kill||top.damage)&&h.kill===top.kill&&h.damage===top.damage&&h.deaths===top.deaths
}
`
edit('2.5D · 30</title>','2.5D · 31</title>')
edit('let rounds=[],pageRound=0,resultTime=0',award+`
let rounds=[],pageRound=0,resultTime=0,ready31=0,lastBeat31=0
function intro31(){
 buttons=[]
 const n=Math.ceil(ready31),phase=n-ready31
 if(n!==lastBeat31){lastBeat31=n;beep(n===1?760:490)}
 box(0,0,1200,660,'#10243883',0)
 enamel(358,130,484,76)
 label((live?period:rounds.length+1)+'라운드    ·    '+score[0]+'  :  '+score[1]+'    ·    2승 선취',600,168,25,cream)
 c.save();c.translate(600,315)
 const pulse=1+.12*(1-phase)**4;c.scale(pulse,pulse)
 dot(0,5,86,'#12364299');dot(0,0,84,'#17354a');arc(78,0,TAU,'#40617c',7)
 arc(78,-Math.PI/2,-Math.PI/2+TAU*(1-phase),'#ffda73',8)
 label(n,0,1,98,'#fff3b5');c.restore()
 for(let j=0;j<3;j++){
 const h=teams[0].h[j],x=600+(j-1)*204
 box(x-95,432,190,99,h===p?'#ffde84':'#163950ee',23)
 actor(h.id,x,453,72)
 label(h===p?'나 · '+heroes[h.id]:h.name||heroes[h.id],x,506,19,h===p?ink:cream)
 }
 label('201마리부터 10초 이내에 199마리 이하로 줄이세요',600,583,20,'white')
}
`)
edit('function start(i,id=i*3){','function start(i,id=i*3){ready31=3;lastBeat31=0;aim=null;cameraTime=-1;')
edit('let [a,b]=teams;battlefield(a);',`let [a,b]=teams;battlefield(a);
if(ready31>0){intro31();return}
if(lastBeat31){lastBeat31=0;beep(1080)}
if(t<.72&&!p.dead&&!a.clock){c.save();c.globalAlpha=cap((.72-t)*4,0,1);box(480,140,240,58,'#165c52ee',22);label('전투 시작!',600,169,29,'#ffeca4');c.restore()}`)
edit('t=g.t;score=flip(g.score);','ready31=g.ready31||0;t=g.t;score=flip(g.score);')
edit('live=false;period=seenEvent','ready31=0;live=false;period=seenEvent')
edit('function controls(){','function controls(){if(ready31>0)return {epoch:period,since:seenEvent};')
edit('function frame(now){pump();','function frame(now){pump();if(!live&&mode==="play"&&ready31>0){ready31=Math.max(0,ready31-Math.max(0,now-last)/1000);last=now;}')
edit('cvs.onpointerdown=e=>{e.preventDefault();','cvs.onpointerdown=e=>{e.preventDefault();if(ready31>0&&mode==="play")return;')
edit('window.onkeydown=e=>{unlockSound();','window.onkeydown=e=>{if(ready31>0&&mode==="play")return;unlockSound();')
block(' let best=won<2?sides[won]', ' pageRound=rounds.length;', ' award31(sides,won)\n')
block(' if(win<2){\n let top=sides[win]', ' return {...r,sides,win,points:', '')
edit("label('Lv.'+h.lv,x+123,y+46,16,'#665043')","label((live?heroes[h.id]+'  ':'')+'Lv.'+h.lv+(live&&h.me?' · 나':''),x+123,y+46,15,'#665043')")
edit("label('우리 팀    '+R.points[0]+'   :   '+R.points[1]+'    상대 팀',600,111,26,cream)",`
 label(R.points[0]+'   :   '+R.points[1],600,110,29,'white')
 for(let j=0;j<2;j++){
 const x=j?784:416
 label(j?'상대 팀':'우리 팀',x,110,21,cream)
 for(let n=0;n<2;n++){
 const u=x+(j?-1:1)*(58+n*31)
 dot(u,110,13,'#0f263c');dot(u,110,10,n<R.points[j]?'#fac64d':'#47647b')
 if(n<R.points[j])twinkle(u,110,8,'#fff9bb')
 }}
`)
edit('let y=255+72*i','let y=255+72*i;let progress=cap((age-i*.075)*3.7,0,1);y+=7*(1-progress)')
edit('actor(h.id,x+45,y+33,56)',`actor(h.id,x+45,y+33,56)
 const maxDamage=Math.max(1,...R.sides.flat().map(v=>v.damage))
 box(x+345,y+51,124,6,'#d3be9a',3)
 if(h.damage&&progress)box(x+345,y+51,124*h.damage/maxDamage*progress,6,color,3)`)
block(" label('라운드 MVP는 승리 팀", '\n}\nlet live=false,period=',`
 const stars=R.sides.flat().filter(h=>h.mvp)
 enamel(38,495,640,141)
 if(stars.length){
 const hero=stars[Math.floor(age/2.4)%stars.length]
 jewel(121,565,54,'#fffad9','#da873c');actor(hero.id,121,562,99)
 for(let n=0;n<5;n++)twinkle(120+58*Math.cos(n*1.32+age*.5),564+49*Math.sin(n*1.32+age*.5),5,'#fff3b5')
 label((stars.length>1?'공동 MVP  ':'라운드 MVP  ')+(live?hero.name:heroes[hero.id])+(hero.me?' · 나':''),423,531,26,'#ffdf81')
 label(hero.kill+' 처치   ·   '+hero.damage.toLocaleString('ko-KR')+' 피해   ·   '+hero.deaths+' 사망',423,571,20,'white')
 label('승리 팀에서 처치 수 → 피해량 → 적은 사망 순',423,608,16,'#c2e6ee')
 }else{
 label(R.win===2?'무승부 · 양 팀 동시 한도 초과':'이번 라운드 MVP 없음',358,548,24,cream)
 label('먼저 2승을 거둔 팀이 최종 승리해요',358,593,20,'#c2e6ee')
 }
 if(live){
 enamel(702,495,459,141)
 label((end?'대기실로':'다음 라운드까지')+'   '+Math.max(0,remaining)+'초',931,549,26,cream)
 bar(742,586,379,15,cap(remaining/(end?30:9),0,1),'#63e9c6')
 return
 }
 if(end)btn('로비로',703,524,153,88,()=>{reset();home()},cream,23)
 btn(end?'다시 플레이  ›':'다음 라운드  ›',end?872:704,524,end?289:457,88,()=>{if(end)reset();else mode='pick'},mint,26)`)
fs.writeFileSync(file,s)
s=fs.readFileSync('game.cjs','utf8')
if(!s.includes('function award31')){
 edit('function resetRound(){',award+'let prep31=0;function resetRound(){prep31=90;')
 edit('function step(){','function step(){if(prep31>0){prep31--;return true}')
 edit("if(mode!=='play'||d.epoch!==epoch)return","if(prep31>0||mode!=='play'||d.epoch!==epoch)return")
 edit('return {epoch,t,mode,score,history','return {ready31:prep31/30,epoch,t,mode,score,history')
 edit(' at=Date.now()+(score.includes(2)', ' award31(history[history.length-1].sides,won);at=Date.now()+(score.includes(2)')
 fs.writeFileSync('game.cjs',s)
}
s=fs.readFileSync('check.cjs','utf8')
if(s.includes('setTimeout(r,400)')){
 edit('setTimeout(r,400)','setTimeout(r,3600)')
 edit('for(let i=0;i<1800;i++)game.step()',`for(let i=0;i<90;i++){
 assert.equal(game.snapshot(members[0],0).t,0)
 game.input(members[0],{epoch:1,actions:[{op:'cast',k:0,no:1}]})
 game.step()
 }
 assert.equal(game.snapshot(members[0],0).sides[0].h[0].cd[0],0)
 for(let i=0;i<1800;i++)game.step()`)
 fs.writeFileSync('check.cjs',s)
}
