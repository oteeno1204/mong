const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function awaken42('))continue
 const local=file.endsWith('.html')
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function guard40(h){return h.has.has(5)&&h.hp<=h.H*.4?.78:1}',`
function stage42(h){
 if(h.l>=10&&!h.first42)return 10
 if(h.l>=20&&!h.last42)return 20
 return 0
}
function awaken42(h,stage,choice){
 if(mode!=='play'||h.dead||h.hp<=0||![10,20].includes(stage)||stage42(h)!==stage||![1,2].includes(choice))return false
 h[stage===10?'first42':'last42']=choice
 return true
}
function guard40(h){return (h.first42===2?.85:1)*(h.has.has(5)&&h.hp<=h.H*.4?.78:1)}`)
 edit('return (h.has.has(6)&&','return (h.first42===1?1.12:1)*(h.has.has(6)&&')
 edit('function skill40(h,k){return k===3&&h.has.has(16)?1.45:k===0&&h.has.has(17)?1.32:1}', 'function skill40(h,k){return (h.last42===1?1.22:1)*(k===3&&h.has.has(16)?1.45:k===0&&h.has.has(17)?1.32:1)}')
 edit('if(h.has.has(4))h.hp=', 'if(h.last42===2)h.hp=Math.min(h.H,h.hp+12)\n if(h.has.has(4))h.hp=')
 edit('function decide(h,a,m,dist,R,level){',`function decide(h,a,m,dist,R,level){
 const tier42=stage42(h)
 if(tier42&&${local?'h!==p':"pilot(h)==='bot'"})awaken42(h,tier42,h.hp<h.H*.55||h.i===0&&tier42===10?2:1)`)
 if(!local){
 edit("if(op==='learn'&&k<4)learn(h,k)","if(op==='learn'&&k<4)learn(h,k)\n if(op==='awaken')awaken42(h,j,k)")
 }else{
 edit('2.5D · 41</title>','2.5D · 42</title>')
 edit('ready31=3;lastBeat31=0','open42=0;ready31=3;lastBeat31=0')
 edit('live=true;period=g.epoch','open42=0;live=true;period=g.epoch')
 edit('function draw(){buttons=[];',`
let open42=0
const choices42={
 10:[['맹공','모든 피해 +12%'],['수호','받는 피해 −15%']],
 20:[['집중','스킬 직접 피해 +22%'],['생명','직접 처치 시 HP +12']]
}
function hud42(){
 if(mode!=='play'||shop>=0||p.dead||aim||p.l<10){open42=0;return}
 const stage=stage42(p)
 if(open42!==stage)open42=0
 const first=p.first42?choices42[10][p.first42-1][0]:''
 const last=p.last42?choices42[20][p.last42-1][0]:''
 if(!stage){
  box(176,520,202,37,'#202c48df',14)
  label('각성   '+first+(last?'  ·  '+last:''),277,539,18,'#ffe592')
  return
 }
 btn(open42?'접기':'★  Lv.'+stage+' 각성',176,500,202,54,()=>{open42=open42?0:stage},open42?'#405578':'#923ba0',21)
 if(!open42)return
 box(164,250,394,239,'#18233af5',20)
 zone(164,250,394,239,()=>{})
 label(stage+'레벨 각성'+(first?'   ·   1차 '+first:''),361,277,22,'#ffdf8a')
 label('이번 라운드 동안 하나만 적용',361,303,16,'#e4ecff')
 choices42[stage].forEach(([name,info],i)=>{
  const y=323+i*77
  box(178,y,366,66,i?'#176450':'#753998',15)
  label(name,235,y+33,22,'#fff4ba')
  label(info,411,y+33,19,'white')
  zone(178,y,366,66,()=>{
   if(p.dead||stage42(p)!==stage||open42!==stage)return
   open42=0
   if(live)sendMove('awaken',i+1,null,stage)
   else if(awaken42(p,stage,i+1))say(name+' 각성 · '+info)
  })
 })
}
function draw(){buttons=[];`)
 edit("if(mode!=='play'){buttons=[];box(0,0,1200,660,", "hud42()\nif(mode!=='play'){buttons=[];box(0,0,1200,660,")
 }
 fs.writeFileSync(file,s)
}
