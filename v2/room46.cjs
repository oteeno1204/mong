function party46(me){
 const people=roomData.members,total=people.length,ready=people.filter(m=>m.ready).length
 const waiting=people.filter(m=>!m.ready)
 for(let team=0;team<2;team++){
  const x=32+team*576,group=people.filter(m=>m.team===team),bots=3-group.length
  const hue=team?'#a6474d':'#117366'
  plate42(x,107,560,353)
  box(x+8,115,544,61,hue,12)
  figure(team,0,x+47,145,48)
  label(team?'토끼 팀':'양 팀',x+132,145,24,'#fffbdb')
  if(me.team===team){box(x+194,130,75,30,'#ffe196',13);label('내 팀',x+231,145,17,'#593821')}
  label('참가 '+group.length+'명   ·   AI '+bots+'명',x+427,145,20,'#fff6ce')
  for(let k=0;k<3;k++){
   const m=group[k],y=185+k*88
   box(x+13,y,534,81,m?(m.me?'#ffe2a0':'#fff4dd'):'#244455',13)
   if(!m){
    box(x+31,y+20,76,40,'#163345',11);label('AI',x+69,y+40,21,'#acdeda')
    label('빈자리',x+186,y+40,21,'#e4f3ef')
    label('시작하면 AI가 참가해요',x+392,y+40,17,'#b9d7df')
    continue
   }
   jewel(x+58,y+41,29,'#ffecb9','#ac7736');dot(x+58,y+41,25,hue)
   label('?',x+58,y+41,30,'#fff7c7')
   if(m.host){
    c.save();c.translate(x+39,y+20);c.rotate(-.42)
    c.beginPath();c.moveTo(-11,6);c.lineTo(-14,-7);c.lineTo(-5,-2);c.lineTo(0,-11);c.lineTo(6,-2);c.lineTo(14,-7);c.lineTo(11,6);c.closePath()
    c.fillStyle='#ffd35c';c.fill();c.strokeStyle='#85562f';c.lineWidth=2;c.stroke();dot(0,0,2.5,'#fb7142');c.restore()
   }
   label(m.name,x+229,y+27,23,ink)
   label((m.host?'방장  ·  ':'')+(m.me?'나  ·  ':'')+'랜덤 영웅',x+229,y+56,17,'#365557')
   box(x+380,y+16,150,49,m.ready?'#087360':'#6b5b50',15)
   if(m.ready){
    stroke(x+395,y+40,x+402,y+47,'#adffd1',3)
    stroke(x+402,y+47,x+414,y+33,'#adffd1',3)
   }
   label(m.ready?'준비 완료':'대기 중',x+(m.ready?467:455),y+40,19,'white')
  }
 }
 const warn=Date.now()-lastSync>5000?'서버 응답 대기 중':roomError
 const hint=total<2?'친구를 초대해 주세요. 2명부터 시작할 수 있어요.':
  roomData.all?(me.host?'모두 준비됐어요. 전투를 시작해 주세요!':'모두 준비됐어요. 방장이 시작하면 입장해요.'):
  !me.ready?'준비가 되면 오른쪽 아래 준비 완료를 눌러 주세요.':
  waiting.length===1?waiting[0].name+' 님의 준비를 기다리고 있어요.':waiting.length+'명의 준비를 기다리고 있어요.'
 box(35,471,1130,63,'#0e293ce8',19)
 label('준비  '+ready+' / '+total,117,502,22,'#fff2b9')
 for(let i=0;i<6;i++){
  box(203+i*29,493,23,18,i>=total?'#314753':i<ready?'#66e9bf':'#ffbd65',6)
 }
 stroke(395,485,395,519,'#81aca9',1.5)
 label('AI '+(6-total)+'명',467,502,21,'#b7e8ff')
 stroke(541,485,541,519,'#81aca9',1.5)
 const msg=warn||(Date.now()<feedbackEnd45?feedback45:hint)
 label(msg,851,502,Math.min(20,563/msg.length),warn?'#ffc0ae':'#fff8dd')
}
module.exports=s=>{
 const a=s.indexOf('for(let team=0;team<2;team++){',s.indexOf('inviteButton45(false,922,248)'))
 const b=s.indexOf("btn('팀 이동',",a)
 if(a<0||b<a)throw Error('lobby')
 return (s.slice(0,a)+'party46(me)\n '+s.slice(b)).replace('function drawRoom(){',party46.toString()+'\nfunction drawRoom(){')
 .replace("else roomError='방장이 AI 난이도를 정해요'","else notify45('방장이 AI 난이도를 정해요')")
}
