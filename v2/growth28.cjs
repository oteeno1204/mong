function growth28(){
let prev28=null,burst28=null,skill28=[]
function track28(){
 const state={id:p.id,l:p.l,lv:p.lv.slice(),pts:p.pts,first:p.first42,last:p.last42,round:live?period:rounds.length,t}
 const old=prev28;prev28=state
 if(!old||ready31>0||old.id!==state.id||old.round!==state.round||old.t>t||old.l>p.l){
  burst28=null;skill28=[];return
 }
 const flash=(text,sub,color,kind)=>{burst28={text,sub,color,kind,at:t}}
 if(state.l>old.l){
 const full=old.lv.reduce((a,b)=>a+b,0)===18
 const delta=state.l-old.l
 flash('레벨 '+state.l,full?'추가 최대 HP +'+100*delta:'스킬 포인트 +'+delta,'#ffdf76',0)
 }
 for(let k=0;k<4;k++)if(state.lv[k]>old.lv[k]){
  const value=state.lv[k],color=k===3?'#ffce66':'#82efff'
  skill28[k]={at:t,color}
  const extra=state.lv.reduce((a,b)=>a+b,0)===18&&old.pts>1?'  ·  추가 HP +'+100*(old.pts-1):''
  flash(skillV(p,k).name,(old.lv[k]?'강화  Lv.'+old.lv[k]+' → '+value:'습득  Lv.'+value)+extra,color,1)
  beep(k===3?1080:940)
 }
 for(const [key,level] of [['first',10],['last',20]])if(state[key]&&!old[key]){
  const [name,info]=choices42[level][state[key]-1]
  flash(name+' 각성',info,state[key]===1?'#e2aeff':'#8affca',2)
  beep(1200)
 }
}
function show28(a){
 if(mode!=='play'||shop>=0||p.dead||scouting)return
 for(let k=0;k<4;k++){
 const fx=skill28[k]
 if(!fx)continue
 const u=(t-fx.at)/.9
 if(u<0||u>=1)continue
 c.save();c.translate(651+153*k,596);c.globalAlpha=1-u
 arc(57+6*u,0,TAU,fx.color,4)
 for(let i=0;i<7;i++){
 const r=56+12*u,w=i*TAU/7+u*1.2
 twinkle(r*Math.cos(w),r*Math.sin(w),6*(1-u),'#fffcbd')
 }
 c.restore()
 }
 if(!burst28||a.clock||a.mark33||a.warn43||aim||open42||teams[1].wind)return
 const {text,sub,color,kind,at}=burst28,u=(t-at)/(kind===2?2:1.55)
 if(u<0||u>=1)return
 const v=Math.min(1,u*2),fade=Math.min(1,(1-u)*5)
 const x=sx(p.x),y=sy(p.y)
 c.save();c.translate(x,y+23*zy);c.globalAlpha=(1-v)*.92
 if(kind!==1&&v<1){
  c.save();c.scale(1,.42)
  arc(32+48*Math.sqrt(v),0,TAU,color,5)
  for(let i=0;i<6;i++)arc(36+33*v,i*TAU/6+v,i*TAU/6+.7+v,'#fffde1',3)
  c.restore()
  for(let i=0;i<12;i++){
   const dx=(i%2?1:-1)*(27+(i*13)%31+v*16),dy=-v*(65+i*5)
   stroke(dx,dy,dx,dy+18*(1-v),color,2)
   twinkle(dx,dy,3+i%4,'#fffde7')
  }
 }
 c.restore()
 const w=cap(64+text.length*21+sub.length*17,300,536)
 c.save();c.translate(600,161+8*(1-u*5)**2*(u<.2?1:0));c.globalAlpha=fade
 box(-w/2,-23,w,46,color,22);box(-w/2+2,-21,w-4,42,'#10293af7',20)
 twinkle(-w/2+22,0,9,color)
 const left=-w/2+39,span=text.length*21
 label(text,left+span/2,0,21,color)
 label(sub,(left+span+w/2-9)/2,0,Math.min(18,(w-58-span)/sub.length),'#fffce5')
 c.restore()
}
function hud42(){
 if(mode!=='play'||shop>=0||p.dead||aim||p.l<10||scouting){open42=0;return}
 const stage=stage42(p),y=p.id===35?423:500
 if(open42!==stage)open42=0
 const first=p.first42?choices42[10][p.first42-1][0]:''
 const last=p.last42?choices42[20][p.last42-1][0]:''
 if(!stage){
  box(176,y+14,211,40,'#142d40ed',16);label(first+'  ·  '+last,282,y+34,19,'#ffea98')
  return
 }
 board51(open42?'접기':(stage===10?'1차':'2차')+' 각성 선택',176,y,211,55,()=>{open42=open42?0:stage},open42?'#35546b':'#673e94',21)
 if(!open42){twinkle(199,y+27,7+2*Math.sin(t*5),'#ffe99b');return}
 const top=y-252
 panel50(164,top,394,241)
 zone(164,top,394,241,()=>{})
 label('Lv.'+stage+'  '+(stage===10?'첫 번째 각성':'두 번째 각성'),361,top+30,24,'#ffdf8a')
 label((first?first+' 유지  ·  ':'')+'이번 라운드 동안 하나 선택',361,top+59,17,'#d9fff0')
 choices42[stage].forEach(([name,info],i)=>{
  const Y=top+77+i*77,col=i?'#99ffd7':'#efc1ff'
  box(178,Y,366,68,col,15);box(180,Y+2,362,64,i?'#14594f':'#533479',14)
  jewel(214,Y+34,24,'#ffe39a','#a26b3c')
  glyph11(stage===10?(i?'guard':'blade'):(i?'heart':'bolt'),214,Y+34,1.33,0,col)
  label(name,278,Y+34,22,'#fff4ba');label(info,424,Y+34,Math.min(19,211/info.length),'white')
  zone(178,Y,366,68,()=>{
   if(p.dead||stage42(p)!==stage||open42!==stage)return
   open42=0
   if(live)sendMove('awaken',i+1,null,stage)
   else awaken42(p,stage,i+1)
  })
 })
}
}
module.exports=s=>{
 const a=s.indexOf('function hud42(){'),b=s.indexOf('function paintV(',a),code=growth28.toString()
 if(a<0||b<a)throw Error('hud42')
 s=s.slice(0,a)+code.slice(code.indexOf('{')+1,-1)+s.slice(b)
 function edit(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 edit("say('레벨 '+b.l+'  ·  + 버튼으로 스킬 강화');beep(820)","beep(820)")
 edit('if(ready31>0){intro31();return}',"track28();if(ready31>0){intro31();return}")
 edit('\nhud42()\n','\nshow28(a);hud42()\n')
 edit("panel50(x+20,469,102,55,true)\n label(lv?'＋ 강화':'＋ 습득',x+71,496,19,'#783615')",`panel50(x+14,469,114,55,true)
 box(x+19,474,104,44,k===3?'#8e481d':lv?'#1a625b':'#4257a2',14)
 label(lv?'Lv.'+lv+' → '+(lv+1):'＋ 습득',x+71,496,18,'#fff9dc')
 twinkle(x+23,474,5+Math.sin(t*5),'#fff7a3')`)
 edit('zone(x+20,469,102,55,()=>learn(p,k))','zone(x+14,469,114,55,()=>learn(p,k))')
 return s
}
