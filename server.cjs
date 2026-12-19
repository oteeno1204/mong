const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto')
const html=fs.readFileSync(__dirname+'/Mongle-2.5D-v23.html')
const rooms=new Map(),port=Number(process.env.PORT||8080)
function clearReady(list){for(const m of list)m.ready=false}
function launch(list){
 const seats=list.slice()
 for(let team=0;team<2;team++){
  const group=seats.filter(m=>m.team===team)
  while(group.length<3){
   const hero=[0,3,6].find(id=>!group.some(m=>Math.floor(m.hero/3)===id/3))
   const bot={team,hero,bot:true,name:'AI·'+['카일','릴리아','루나'][hero/3]+(team+1)}
   group.push(bot);seats.push(bot)
  }
 }
 return game(seats)
}
const game=require('./game.cjs')
setInterval(()=>{
 for(let list of rooms.values())if(list.game){
 try{if(list.game.step())continue}catch(e){console.error(e)}
 list.game=null;clearReady(list)
 }
},1000/30).unref()
function prune(){
 for(const [code,list] of rooms){
  for(let i=list.length-1;i>=0;i--)if(Date.now()-list[i].seen>45000){list[i].bot=true;list.splice(i,1);clearReady(list)}
  if(!list.length)rooms.delete(code)
 }
}
setInterval(prune,5000).unref()
function room(d){
 prune()
 let code=d.code,token=d.token
 if(d.op==='create'){
  if(rooms.size>=100)return {error:'잠시 후 다시 시도해 주세요'}
  do{code=crypto.randomBytes(4).toString('hex').toUpperCase()}while(rooms.has(code))
  rooms.set(code,[])
 }
 const list=rooms.get(code)
 if(!list)return {expired:true,error:'방이 없거나 만료됐어요'}
 let me=list.find(m=>m.token===token)
 if(!me&&['create','join'].includes(d.op)){
  if(list.game)return {error:'이미 전투 중인 방이에요'}
  const name=String(d.name||'').trim()
  if(!/^[가-힣a-zA-Z0-9_]{1,8}$/.test(name))return {error:'한글, 영문, 숫자, 밑줄 1~8자로 입력해 주세요'}
  if(list.length>=6)return {error:'이미 6명이 모였어요'}
  if(list.some(m=>m.name===name))return {error:'이미 사용 중인 이름이에요'}
  token=crypto.randomBytes(24).toString('hex')
  const team=list.filter(m=>m.team===0).length>list.length/2?1:0
  me={token,name,team,hero:0,ready:false};list.push(me);clearReady(list)
 }
 if(!me)return {expired:true,error:'연결 시간이 지났어요. 다시 입장해 주세요'}
 me.seen=Date.now()
 if(d.op==='leave'){
  me.bot=true;list.splice(list.indexOf(me),1);clearReady(list)
  if(!list.length)rooms.delete(code)
  return {left:true}
 }
 if(d.op==='launch'&&list[0]===me&&list.length>=2&&list.every(m=>m.ready)&&!list.game)list.game=launch(list)
 if(list.game){
 if(d.op==='poll')list.game.input(me,d)
 }else{
 if(d.op==='switch'){
  if(list.filter(m=>m.team!==me.team).length>=3)return {error:'상대 팀에 빈자리가 없어요'}
  me.team=1-me.team;clearReady(list)
 }
 if(d.op==='hero'&&Number.isInteger(d.hero)&&d.hero>=0&&d.hero<36){me.hero=d.hero;me.ready=false}
 if(d.op==='ready')me.ready=!me.ready
 }
 return {game:list.game?.snapshot(me,Number(d.since)||0),code,token,all:list.length>=2&&list.every(m=>m.ready),members:list.map(({token:t,seen,...v},i)=>({...v,me:t===token,host:i===0}))}
}
http.createServer(async(req,res)=>{
 if(req.url==='/health'&&req.method==='GET')return res.end('ok')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('Referrer-Policy','no-referrer')
 if(req.headers['sec-fetch-site']==='cross-site'&&req.method==='POST'){res.writeHead(403);return res.end()}
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET'&&req.url.split('?')[0]==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(html)}
 if(req.method!=='POST'||req.url!=='/room'||req.headers['content-type']!=='application/json'){res.writeHead(404);return res.end()}
 try{
  let body=''
  req.setEncoding('utf8')
  for await(const chunk of req){body+=chunk;if(body.length>2048)throw Error()}
  res.setHeader('Content-Type','application/json');const data=JSON.stringify(room(JSON.parse(body)))
  if(data.length>1800&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
   res.setHeader('Content-Encoding','gzip')
   require('node:zlib').gzip(data,{level:1},(err,out)=>err?res.destroy():res.end(out))
  }else res.end(data)
 }catch{res.writeHead(400);res.end()}
}).listen(port,'0.0.0.0',()=>{
 try{for(const v of Object.values(os.networkInterfaces()).flat())if(v.family==='IPv4')console.log('http://'+v.address+':'+port)}catch{console.log('http://localhost:'+port)}
})
