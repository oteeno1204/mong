const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
function block(a,b,to){const n=s.indexOf(a),m=s.indexOf(b,n);if(n<0||m<0)throw Error(a);edit(s.slice(n,m),to)}
edit('2.5D · 29</title>','2.5D · 30</title>')
block(" box(0,529,770"," if(!panel)return",`
 box(-12,521,1224,160,'#703d2b',34);box(-10,526,1220,160,'#ffcd78',30);box(-8,532,1216,160,'#fff1d2',27)
 ;['몬스터 도감','마을 사람들','아이템 도감','게임 방법'].forEach((name,n)=>{
 const x=75+142*n
 if(n)stroke(x-71,553,x-71,635,'#e5c593',2)
 if(!n)figure(0,0,x,571,59)
 if(n===1)npc(4,x,572,67)
 if(n===2)badgeItem(2,0,x,572)
 if(n===3){jewel(x,572,29,'#ffda74','#c35625');label('?',x,572,36,'#fff9dc')}
 label(name,x,628,20,'#653a28')
 zone(x-68,534,136,124,()=>{menuSound();if(n===0)guide=true;else if(n===1)guide=2;else panel=n===2?'items':'rules'})
 })
 for(let j=0;j<2;j++){
 const x=585+j*304
 box(x,549,291,100,j?'#2d477c':'#155f55',27)
 let g=c.createLinearGradient(0,542,0,639)
 g.addColorStop(0,j?'#7297ee':'#5fd8b7');g.addColorStop(1,j?'#3453a5':'#148672')
 box(x,542,291,99,g,27)
 box(x+4,546,283,42,'#ffffff19',23)
 stroke(x+27,548,x+257,548,'#ffffff80',3)
 jewel(x+47,591,32,'#fff6d0','#edb366')
 if(!j)actor(0,x+47,591,62)
 else{actor(3,x+36,590,45);actor(6,x+57,593,45)}
 label(j?'친구 대전':'혼자 대전',x+176,579,29,'#fffdf4')
 label(j?'방 만들기 · 코드 입장':'AI '+levels[aiLevel]+'  ·  3 대 3',x+176,615,18,'#fff4c0')
 zone(x,542,291,107,()=>{if(!j)return leaveHome();menuSound();roomError='';mode='room'})
 }
`)
block(" label(mode==='roomPick'?'친구 대기실", " btn('전체 화면'",`
 label(mode==='roomPick'?'친구 대전   ·   영웅 선택':'혼자 대전   ·   '+(rounds.length+1)+'라운드',357,42,24,'#fff6d8')
 if(mode!=='roomPick'&&!rounds.length)btn('AI 난이도   '+levels[aiLevel]+'  ›',544,15,254,52,()=>{menuSound();aiLevel=(aiLevel+1)%3},'#22665d',21)
 else label('AI   '+levels[mode==='roomPick'?(roomData?.level??1):aiLevel],664,42,20,'#ffe7a1')
`)
block(' let h=job*3+n,x=320',' skillMenu(id,i)',`
 const h=job*3+n,x=320+n*290,sel=choice===n,X=x+137
 const hue=['#ffa958','#6ad7b8','#bca2fb'][n],base=['#9a4b25','#17665c','#624192'][n]
 const sec=performance.now()/1000
 box(x,100,274,326,'#101e2e99',23)
 box(x,96,274,326,sel?'#ffc448':'#7d9d9c',23)
 let sky=c.createLinearGradient(0,100,0,324)
 sky.addColorStop(0,hue);sky.addColorStop(.78,'#fff7d9');sky.addColorStop(1,'#ffdca3')
 box(x+5,101,264,314,sky,19)
 c.save();c.translate(X,211)
 for(let j=0;j<11;j++){c.rotate(TAU/11);arc(96,.04,.41,'#ffffff73',3)}
 c.restore()
 for(let j=0;j<6;j++){
 let a=j*TAU/6+.23
 twinkle(X+Math.cos(a)*108,211+Math.sin(a)*71,sel?6+2*Math.sin(sec*3+j):4,'#fffbe1')}
 c.save();c.translate(X,292);c.scale(1,.21)
 dot(0,18,98,base);dot(0,0,98,'#fff7cf');dot(0,0,88,hue);c.restore()
 shade(X,292,60)
 actor(h,X,211+(sel?2*Math.sin(sec*2.8):0),sel?196:179)
 box(x+12,108,79,30,base,14);label(['근접','원거리','마법'][i],x+52,123,16,'white')
 if(sel){dot(x+244,123,19,'#fff5c2');dot(x+244,123,16,'#177562');label('✓',x+244,122,23,'white')}
 box(x+5,309,264,108,sel?'#fff3d4':'#203b51',17)
 label(heroes[h],X,330,25,sel?base:'white')
 label(titleOf(h,focusSkill),X,361,20,sel?ink:'#ffdf8a')
 let effect=focusSkill?hints[kits[h][focusSkill-1][1]]:[talents[job],'둔화 1.5초 추가','추가 타격 25%'][n]
 label(effect,X,393,Math.min(17,239/effect.length),sel?'#594337':'#e0f6ee')
 zone(x,96,274,326,()=>{if(choice!==n)menuSound();choice=n})
 }
`)
edit("box(320,434,854,145,cream)","box(320,434,854,145,'#fff4d9')")
edit("()=>focusSkill=k,k===focusSkill?mint:'#806349',19","()=>{focusSkill=k;menuSound()},k===focusSkill?'#197365':'#425873',19")
edit("label(shape+'  ·  '+desc,747,519,21,ink)","label(heroes[id]+'  ·  '+shape+'  ·  '+desc,747,519,20,ink)")
edit("label('체력 '+baseHP(id)+'     공격력 '+baseAttack(id)+'     사거리 '+[67,214,190][i],297,604,20,'#ffde91')",`box(18,588,754,61,'#102f40e8',18)
 label('체력 '+baseHP(id)+'     공격력 '+baseAttack(id)+'     사거리 '+[67,214,190][i],395,605,20,'#ffde91')`)
edit("label('200마리를 넘기면 10초 안에 199마리 이하로 줄이세요',297,635,16,'white')","label('스킬을 눌러 세 영웅의 효과를 비교해 보세요',395,633,17,'#d1f5ee')")
fs.writeFileSync(file,s)
