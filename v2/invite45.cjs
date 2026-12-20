function invitation45(){
 function parse45(raw){
  let code=String(raw||'').trim()
  if(/^https?:\/\//i.test(code)){
   try{
    const url=new URL(code)
    if(url.origin!==location.origin)return ''
    code=url.searchParams.get('room')||''
   }catch{return ''}
  }
  return /^[a-f0-9]{8}$/i.test(code)?code.toUpperCase():''
 }
 const link45=parse45(inviteCode)
 inviteCode=link45
 let press45=null,feedback45='',feedbackEnd45=0
 function notify45(message){feedback45=message;feedbackEnd45=Date.now()+2400}
 async function share45(code,copy){
  const url=location.origin+'/?room='+encodeURIComponent(code)
  const nav=window.navigator||{}
  if(!copy&&nav.share){
   try{await nav.share({title:'몽글대전',text:'몽글대전에서 같이 놀자!  방 코드 '+code,url});return}
   catch(e){if(e.name==='AbortError')return}
  }
  try{await nav.clipboard.writeText(url);notify45('초대 링크를 복사했어. 친구에게 붙여넣어 줘!')}
  catch{prompt('아래 초대 링크를 복사해 주세요',url)}
 }
 function release45(e){
  const hit=press45
  if(!hit||hit.id!==e.pointerId)return
  press45=null
  if(mode!=='room'||hit.code!==roomData?.code)return
  const [x,y]=point(e)
  if(x>=hit.x&&x<=hit.x+hit.w&&y>=24&&y<=84)share45(hit.code,hit.copy)
 }
 function inviteButton45(copy,x,w){
  const fn=(a,b,id)=>{press45={id,x,w,copy,code:roomData.code}}
  btn(copy?'링크 복사':'친구 초대',x,24,w,60,fn,copy?'#28556b':'#117565',21)
 }
 function enterRoom(create,direct=false){
  if(netBusy||pending44.size)return
  let code=link45
  if(!create&&!direct){
   const raw=prompt('방 코드 8자리 또는 초대 링크를 붙여넣어 주세요',inviteCode)
   if(raw===null)return
   code=parse45(raw)
  }
  if(!create&&!code){roomError='방 코드 8자리 또는 초대 링크를 확인해 주세요';return}
  const name=prompt('닉네임을 입력해 주세요 (1~8자)',roomName)?.trim()
  if(!name)return
  roomName=name;inviteCode=create?'':code
  syncRoom(create?'create':'join')
 }
}
module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 function cut(a,b,code){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<i)throw Error(a);s=s.slice(0,i)+code+'\n'+s.slice(j)}
 const code=invitation45.toString()
 edit('const hosted=location.protocol.startsWith',code.slice(code.indexOf('{')+1,-1).replace('const link45','let link45')+'\nconst hosted=location.protocol.startsWith')
 cut('function enterRoom(create){','function drawRoom(){','')
 edit("if(data.left){inviteCode='';history.replaceState(null,'',location.pathname)}",`if(data.left||data.expired){inviteCode=link45='';history.replaceState(null,'',location.pathname)}`)
 edit("if(hosted){\n btn('방 만들기'",`if(hosted&&link45){
  actor(0,270,204,112);actor(4,930,204,112,true)
  box(242,293,716,89,'#102f44',18)
  label('초대 코드  '+link45,421,337,25,'#ffdf95')
  btn('초대받은 방 입장  ›',600,300,347,73,()=>enterRoom(false,true),mint,25)
  btn('다른 코드 입력',259,404,215,57,()=>enterRoom(false),'#375570',19)
  btn('새 방 만들기',486,404,195,57,()=>enterRoom(true),'#375570',19)
  label(netBusy?'연결 중…':'닉네임만 입력하면 돼요',823,432,18,cream)
 }else if(hosted){
 btn('방 만들기'`)
 edit("label('2~6명 모두 준비하면 시작할 수 있어요. 빈자리는 AI가 채워요.',600,492,18,'#a9e6dc')",`label((hosted&&link45&&roomError)||'2~6명 모두 준비하면 시작할 수 있어요. 빈자리는 AI가 채워요.',600,495,18,roomError?'#ffe497':'#a9e6dc')`)
 edit("label('초대 코드   '+roomData.code,550,52,31,cream)",`label('방 코드  '+roomData.code,355,53,25,cream)
 inviteButton45(true,513,158)`)
 edit("levels[roomData.level??1],758,24,185,60","levels[roomData.level??1],687,24,218,60")
 cut("btn('초대 링크',967","for(let team=0;team<2;team++){","inviteButton45(false,922,248)")
 edit("label(roomError||(Date.now()-lastSync>5000?",`label((Date.now()<feedbackEnd45?feedback45:'')||roomError||(Date.now()-lastSync>5000?`)
 edit("cvs.onpointerup=e=>{if(aim","cvs.onpointerup=e=>{release45(e);if(aim")
 edit("cvs.onlostpointercapture=e=>{if(aim","cvs.onlostpointercapture=e=>{if(press45?.id===e.pointerId)press45=null;if(aim")
 return s
}
