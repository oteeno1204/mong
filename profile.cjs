const fs=require('node:fs'),file='Mongle-2.5D-v23.html'
let s=fs.readFileSync(file,'utf8')
function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
function block(a,b,to){const n=s.indexOf(a),m=s.indexOf(b,n);if(n<0||m<0)throw Error(a);edit(s.slice(n,m),to)}
edit('2.5D · 31</title>','2.5D · 32</title>')
block('let catalogTab=0,record=', 'function award31',`
let catalogTab=0,filter32=0,page32=0,problem32='',offline32=false
const key32='mongle.profile32'
function blank32(){return {w:0,l:0,h:{}}}
function load32(){
 try{
 const a=JSON.parse(localStorage.getItem(key32))
 if(a&&a.stats?.length===2&&Array.isArray(a.seen))return a
 }catch{}
 const a={name:'곰히',id:0,stats:[blank32(),blank32()],seen:[]}
 try{
 let old=JSON.parse(localStorage.getItem('mongle.results'))
 if(Array.isArray(old)&&old.length===2&&old.every(n=>Number.isSafeInteger(n)&&n>=0)){
 a.stats[0].w=old[0];a.stats[0].l=old[1]
 }
 }catch{}
 return a
}
let profile32=load32()
function persist32(){
 try{localStorage.setItem(key32,JSON.stringify(profile32));offline32=false}
 catch{offline32=true}
}
function sync32(){if(!offline32)profile32=load32()}
function saveResult(matchId){
 if(won>1||Math.max(...score)<2)return
 sync32()
 if(live&&(!matchId||profile32.seen.includes(matchId)))return
 const data=profile32.stats[live?1:0]
 if(live)profile32.seen=[matchId,...profile32.seen].slice(0,100)
 data[won?'l':'w']++
 for(let r of rounds){
 const h=r.sides[0].find(v=>v.me)
 if(!h)continue
 let row=data.h[h.id]??={n:0,w:0,l:0,k:0,d:0,m:0}
 row.n++;row.w+=Number(r.win===0);row.l+=Number(r.win===1)
 row.k+=h.kill;row.d+=h.deaths;row.m+=Number(!!h.mvp)
 }
 persist32()
}
function rename32(){
 let name=prompt('프로필 이름 · 한글, 영문, 숫자, 밑줄 1~8자',profile32.name)
 if(name===null)return
 name=name.trim()
 if(!/^[가-힣a-zA-Z0-9_]{1,8}$/.test(name)){problem32='한글, 영문, 숫자, 밑줄로 1~8자를 입력해 주세요';return}
 sync32();profile32.name=name;roomName=name;problem32='';persist32()
}
function percent32(w,l){return w+l?(100*w/(w+l)).toFixed(1).replace(/\\.0$/,'')+'%':'—'}
function show32(){
 const stats=filter32?[profile32.stats[filter32-1]]:profile32.stats
 const rows=heroes.map((name,id)=>{
 let x={name,id,n:0,w:0,l:0,k:0,d:0,m:0}
 for(const a of stats)for(let key of ['n','w','l','k','d','m'])x[key]+=a.h[id]?.[key]||0
 return x
 }).sort((a,b)=>b.n-a.n||b.w-a.w||a.id-b.id)
 const sum=k=>stats.reduce((v,a)=>v+a[k],0),total=k=>rows.reduce((v,a)=>v+a[k],0),w=sum('w'),l=sum('l')
 const panelColor='#16334b'
 enamel(61,21,1078,612);zone(61,21,1078,612,()=>{})
 jewel(137,94,50,'#fffad1','#d9974b');actor(profile32.id,137,92,95)
 label(profile32.name,297,68,Math.min(28,190/profile32.name.length),cream)
 btn('이름 변경',213,97,168,46,rename32,'#356586',18)
 ;['전체','혼자 대전','친구 대전'].forEach((name,i)=>btn(name,433+199*i,59,182,64,()=>{filter32=i;page32=0;problem32='';menuSound()},filter32===i?cream:'#3a5874',22))
 btn('×',1042,53,70,70,()=>panel='',cream,30)
 box(88,156,1024,100,'#fff2d4',20)
 const nums=[w+l+'경기',w+'승  '+l+'패',percent32(w,l),total('k').toLocaleString('ko-KR'),total('m')+'회']
 ;['완료 경기','전적','경기 승률','처치','라운드 MVP'].forEach((name,i)=>{
 let x=190+i*205
 if(i)stroke(x-102,175,x-102,238,'#e5c398',2)
 label(name,x,184,18,'#775236')
 label(nums[i],x,222,Math.min(28,178/nums[i].length),i===2?'#067a69':ink)
 })
 label('영웅별 기록',193,290,23,cream)
 label('영웅을 누르면 대표 영웅으로 설정돼요',654,290,18,'#bce7df')
 btn('‹',889,266,60,49,()=>page32=(page32+8)%9,cream,25)
 label((page32+1)+' / 9',1000,291,19,cream)
 btn('›',1051,266,60,49,()=>page32=(page32+1)%9,cream,25)
 const cols=[231,435,594,745,885,1034]
 ;['영웅','라운드','승률','처치','사망','MVP'].forEach((v,i)=>label(v,cols[i],337,18,'#ffe3a6'))
 rows.slice(page32*4,page32*4+4).forEach((r,i)=>{
 const y=354+i*55,selected=r.id===profile32.id
 box(88,y,1024,51,selected?'#b9f0dc':i%2?'#e8f2f6':'#fff7e9',12)
 actor(r.id,127,y+25,47)
 label(r.name,221,y+25,21,panelColor)
 if(selected){box(282,y+10,56,31,'#126e61',10);label('대표',310,y+26,16,'white')}
 ;[r.n,percent32(r.w,r.l),r.k.toLocaleString('ko-KR'),r.d,r.m].forEach((v,n)=>label(v,cols[n+1],y+25,20,n===1?'#136854':panelColor))
 zone(88,y,261,51,()=>{sync32();profile32.id=r.id;persist32();menuSound()})
 })
 label(offline32?'저장 불가 · 현재 탭에서만 기록돼요':problem32||'이 브라우저에 저장   ·   처치와 영웅 기록은 V32부터   ·   무승부는 승률에서 제외',600,602,17,'#e0edf6')
}
`)
edit(" zone(5,0,212,98,()=>{menuSound();panel='record'})",`
 box(8,7,239,88,'#854629',34);box(10,8,235,82,'#ffedbd',33)
 jewel(54,48,35,'#ffe5a3','#f3ab63');actor(profile32.id,54,46,70)
 label(profile32.name,162,34,Math.min(22,137/profile32.name.length),ink)
 label('내 전적  ›',162,66,17,'#8d4526')
 zone(8,7,239,88,()=>{sync32();menuSound();panel='record';page32=filter32=0;problem32=''})`)
edit(" let catalog=panel==='items'"," if(panel==='record'){show32();return}\n let catalog=panel==='items'")
block(" }else if(panel==='record'){"," }else{\n shops.forEach", "")
edit("live?tag:'곰히'","live?tag:profile32.name")
edit('tag.length*11+10):34','tag.length*11+10):Math.max(34,profile32.name.length*11+10)')
edit("roomError='',roomName=''","roomError='',roomName=profile32.name")
edit("won=rounds[pageRound].win;beep","won=rounds[pageRound].win;saveResult(g.matchId);beep")
fs.writeFileSync(file,s)
s=fs.readFileSync('game.cjs','utf8')
if(!s.includes('const matchId=')){
 edit('let prep31=0;', "const matchId=require('node:crypto').randomUUID();let prep31=0;")
 edit('return {ready31:prep31/30','return {matchId,ready31:prep31/30')
 fs.writeFileSync('game.cjs',s)
}
