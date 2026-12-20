function ui25(){
function mystery25(x,y,size,a,purple){
 c.save();c.translate(x,y);c.rotate(a);c.scale(size,size)
 panel50(-51,-73,102,146,true)
 const g=c.createLinearGradient(0,-67,0,68)
 g.addColorStop(0,purple?'#ab7bdc':'#43baa0');g.addColorStop(1,purple?'#3b2d6d':'#123c50')
 box(-44,-65,88,129,g,13)
 for(let d of [-1,1]){
  twinkle(31*d,49*d,5,'#fff3a7')
  twinkle(29*d,-47*d,3,'#ffe9ab')
 }
 c.save();c.rotate(Math.PI/4);box(-30,-30,60,60,'#ffe5a4',10)
 box(-28,-28,56,56,purple?'#563884':'#15655f',9);c.restore()
 label('?',0,-2,48,'#fff7c4');sprig50(0,51,.8)
 c.restore()
}
function lobbyDeck25(sec){
 const x=1001
 panel50(814,466,374,66)
 label('매 라운드  ·  영웅 36명 중 1명',x,496,22,'#ffe9a3')
 panel50(9,522,550,130)
 ;['몬스터 도감','마을 사람들','아이템 도감','게임 방법'].forEach((name,n)=>{
 const x=79+136*n
 if(n)stroke(x-68,548,x-68,626,'#ffffff33',1)
 const y=569+2*Math.sin(sec*2+n)
 jewel(x,y,32,'#fff4cb','#d89746')
 if(!n)figure(0,0,x,y,57)
 if(n===1)npc(4,x,y,64)
 if(n===2)badgeItem(2,0,x,y)
 if(n===3){jewel(x,y,28,'#fecc64','#c35625');label('?',x,y,35,'#fff9dc')}
 label(name,x,622,19,'#fff5cf')
 zone(x-66,529,132,118,()=>{menuSound();if(n===0)guide=true;else if(n===1)guide=2;else panel=n===2?'items':'rules'})
 })
 for(let j=0;j<2;j++){
 const x=j?904:570,w=j?285:324
 panel50(x,524,w,128,true)
 const g=c.createLinearGradient(0,528,0,645)
 g.addColorStop(0,j?'#8192e9':'#ffb437');g.addColorStop(.5,j?'#546bc9':'#f57622');g.addColorStop(1,j?'#33488a':'#bc4021')
 box(x+6,530,w-12,115,g,14)
 if(!j){
 for(let i=-1;i<=1;i++)mystery25(x+55+19*i,586+6*Math.abs(i)+2*Math.sin(sec*2),.48,i*.32,i===1)
 twinkle(x+86,549,5+2*Math.sin(sec*3),'#fffac3')
 }else{actor(3,x+38,586,57);actor(6,x+68,590,58)}
 const cx=x+w/2+29
 label(j?'친구 대전':'랜덤 대전',cx,570,31,'#612c35')
 label(j?'친구 대전':'랜덤 대전',cx,568,31,'#ffffed')
 label(j?'방 만들기 · 코드 입장':'AI와 3 대 3',cx,610,19,'#fffbd8')
 label('›',x+w-23,585,34,'#fff5bf')
 zone(x,524,w,128,()=>{if(!j)return leaveHome();menuSound();roomError='';mode='room'})
 }
 board51('영웅 연습',17,451,159,59,()=>{menuSound();mode='trialV'},'#22665d',21)
}
function room52(){
 const sec=performance.now()/1000
 c.drawImage(landscape(),0,0,1200,660);box(0,0,1200,660,'#0d243bd9',0)
 board51('‹ 로비',24,20,142,56,home)
 board51('영웅 연습',1010,20,160,56,()=>mode='trialV')
 panel50(188,30,824,600)
 label('랜덤 영웅 대전',600,91,40,'#fff2b8')
 label('매 라운드 36명 중 한 명이 자동으로 정해져요',600,143,22,'#ebffec')
 for(let i=0;i<6;i++){
 const d=i%3-1,x=600+(i<3?-203:203)+99*d
 mystery25(x,273+Math.abs(d)*12+5*Math.sin(sec*2+i),d?.88:1.04,d*.13,i>=3)
 }
 label('VS',600,275,35,'#ffe393')
 label('우리 팀',397,392,22,'#a9ffda');label('상대 팀',803,392,22,'#eed1ff')
 label('6명 모두 다른 영웅으로 출전해요   ·   2라운드 선승',600,434,20,cream)
 board51('영웅 도감',268,461,312,57,()=>{mode='pick';focusSkill=0})
 board51('AI 난이도  ·  '+levels[aiLevel]+'  ›',594,461,338,57,()=>{aiLevel=(aiLevel+1)%3;menuSound()})
 board51('대전 시작  ›',268,533,664,74,()=>{menuSound();start()},'#bd5026',29)
}
function intro31(){
 buttons=[]
 const n=Math.ceil(ready31),phase=n-ready31,age=cap(3-ready31,0,3)
 if(n!==lastBeat31){lastBeat31=n;beep(n===1?760:490)}
 const id=p.id,job=Math.floor(id/3),color=art11[id].color
 box(0,0,1200,660,'#081e32ba',0)
 label((live?period:rounds.length+1)+'라운드     '+score[0]+'  :  '+score[1]+'     2승 선취',600,68,27,'#fff4cd')
 const ease=1-(1-cap(age/.38,0,1))**3
 c.save();c.translate(0,24*(1-ease))
 panel50(163,120,874,370)
 c.save();c.beginPath();c.roundRect(169,126,862,357,14);c.clip()
 const glow=c.createRadialGradient(355,297,15,355,297,222)
 glow.addColorStop(0,color);glow.addColorStop(1,color+'00')
 dot(355,297,222,glow)
 c.translate(355,294);c.rotate(age*.12)
 for(let i=0;i<14;i++){c.rotate(TAU/14);c.beginPath();c.moveTo(0,0);c.lineTo(170,-16);c.lineTo(170,16);c.fillStyle='#fffbd91f';c.fill()}
 c.restore()
 const flip=cap(age/.42,0,1)
 c.save();c.translate(352,294);c.scale(Math.max(.01,Math.abs(Math.cos(Math.PI*flip))),1)
 if(flip<.5)mystery25(0,0,1.65,0,false)
 else actor(id,0,3*Math.sin(age*4),241,false,.26*Math.sin(age*4),-1,true)
 c.restore()
 for(let i=0;i<10;i++){
 const a=i*TAU/10+age*.26
 twinkle(352+134*Math.cos(a),294+122*Math.sin(a),4+2*Math.sin(age*5+i),'#ffed99')
 }
 box(270,425,164,40,'#112f3e',18);label('내 영웅',352,445,21,'#ffeb98')
 const cx=743
 box(671,161,144,41,'#102937',19);label(jobs[job],cx,181,23,'#ffe197')
 label(heroes[id],cx,249,52,'#fff9d4')
 stroke(529,293,957,293,'#fff0b556',2)
 const title=kitsV2[id][0],tip=kitsV2[id][2]
 label(title,cx,336,29,'#ffdc8c')
 label(tip,cx,385,Math.min(25,490/tip.length),'#fffdf4')
 for(let j=0;j<3;j++){
 const h=teams[0].h[j],x=534+j*148
 actor(h.id,x,447,45)
 label(h===p?'나':live&&h.name&&!h.name.startsWith('AI·')?h.name.slice(0,4):heroes[h.id],x+59,447,18,h===p?'#ffde79':cream)
 }
 c.restore()
 c.save();c.translate(1000,134)
 dot(0,0,51,'#11263a');arc(46,0,TAU,'#54777a',6)
 arc(46,-Math.PI/2,-Math.PI/2+TAU*(1-phase),'#ffde75',6)
 label(n,0,0,49,'#fff2b2');c.restore()
 label('200마리를 넘으면 10초 안에 199마리 이하로 줄이세요',600,563,23,'#fff9df')
}
}
module.exports=s=>{
 function cut(a,b,v){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<i)throw Error(a);s=s.slice(0,i)+v+'\n'+s.slice(j)}
 cut('function room52(){','function decide(',ui25.toString().split('{').slice(1).join('{').slice(0,-1))
 cut('function intro31(){\n buttons=[]\n const n=Math.ceil(ready31),phase=n-ready31\n','function finishRound(){','')
 cut(' panel50(2,521,1196,138)',' if(!panel)return',' lobbyDeck25(sec)')
 return s.replace("let mode='trialV',teams","let mode='home',teams")
}
