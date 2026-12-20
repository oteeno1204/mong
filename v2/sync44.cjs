function install44(){
 const original44=module.exports
 module.exports=function(...args){
  const game=original44(...args),match=require('node:crypto').randomUUID()
  const accepted=new WeakMap()
  let epoch
  return {...game,
   snapshot(member,since){
    const state=game.snapshot(member,since)
    epoch=state.epoch
    return {...state,stream44:match,packet44:accepted.get(member)||0}
   },
   input(member,d){
    if(d.stream44!=null){
     if(d.stream44!==match||d.epoch!==epoch||!Number.isSafeInteger(d.packet44)||d.packet44<=(accepted.get(member)||0))return
     accepted.set(member,d.packet44)
    }else if(accepted.has(member))return
    return game.input(member,d)
   }
  }
 }
}
function network44(){
 let stream44=null,packet44=0,abort44=null,retry44=0,fail44=0
 let pending44=new Set()
 function wake44(){
  if(!roomData)return
  forgetInputs()
  abort44?.abort()
  if(document.hidden)return
  retry44=fail44=0
  roomQueue=roomQueue.then(()=>roomData&&!document.hidden?requestRoom('poll'):undefined)
 }
 document.addEventListener('visibilitychange',wake44)
 window.addEventListener?.('online',wake44)
 function syncRoom(op,extra={}){
  if(op==='poll'&&(netBusy||pending44.size||Date.now()<retry44))return
  if(pending44.has(op))return roomQueue
  pending44.add(op)
  roomQueue=roomQueue.then(()=>requestRoom(op,extra)).finally(()=>pending44.delete(op))
  return roomQueue
 }
}
module.exports=(s,client=true)=>{
 if(!client)return s+'\n;('+install44.toString()+')()\n'
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit("document.addEventListener('visibilitychange',()=>{if(live&&document.hidden)forgetInputs()})",'')
 const code=network44.toString(),i=s.indexOf('function syncRoom(op,'),j=s.indexOf('async function requestRoom',i)
 if(i<0||j<i)throw Error('room')
 s=s.slice(0,i)+code.slice(code.indexOf('{')+1,-1)+'\n'+s.slice(j)
 edit("if(outbox.length<16)outbox.push",`if(document.hidden||Date.now()-lastSync>2000){say('연결 복구 후 다시 눌러 주세요');return}
 if(outbox.length>=16){say('명령 처리 중이에요');return}
 outbox.push`)
 edit('let fresh=!live||period!==g.epoch',`const changed44=stream44!==(g.stream44||null)
 if(!changed44&&live&&g.epoch<period)return
 if(changed44){forgetInputs();sendNo=seenEvent=packet44=0;stream44=g.stream44||null}
 packet44=Math.max(packet44,g.packet44||0)
 let fresh=changed44||!live||period!==g.epoch`)
 edit('function clearLive(){','function clearLive(){stream44=null;packet44=0;')
 edit('const sentAt=Date.now()',`if(op==='poll'){
  if(document.hidden)return
  extra=live?controls():{}
  if(live&&stream44){extra.stream44=stream44;extra.packet44=++packet44}
 }
 const sentAt=Date.now()`)
 edit('timer=setTimeout(()=>abort.abort(),5000)',`timer=setTimeout(()=>abort.abort(),op==='poll'&&live?Math.min(5000,1500+fail44*800):5000)
 if(op==='poll')abort44=abort`)
 edit('let data=await r.json()',`if(!r.ok)throw Error('room response')
 let data=await r.json()
 if(abort.signal.aborted)throw Error('expired poll')
 fail44=retry44=0`)
 edit("if(op!=='poll'||roomError.startsWith('연결 확인'))roomError=''","if(!data.error&&(op!=='poll'||roomError.startsWith('연결 확인')))roomError=''")
 edit("}catch{roomError='연결 확인 중 · 서버와 인터넷 연결을 확인해 주세요'",`}catch{
 if(op==='poll'&&!document.hidden){
  retry44=Date.now()+Math.min(1800,100*2**Math.min(5,fail44++))
  if(Date.now()-lastSync>2000)forgetInputs()
 }
 roomError='연결 확인 중 · 서버와 인터넷 연결을 확인해 주세요'`)
 edit('finally{clearTimeout(timer);netBusy=false}',"finally{if(abort44===abort)abort44=null;clearTimeout(timer);netBusy=false}")
 edit("syncRoom('poll',live?controls():{})","syncRoom('poll')")
 return s
}
