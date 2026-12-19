const fs=require('fs')
const table=[
 ['검의 리듬','attack',4,'strike',24],['달의 걸음','cast',2,'speed',2],['꽃잎 숨결','kill',10,'hp',3],
 ['바람깃','attack',5,'strike',20],['서리 호흡','cast',3,'hp',3],['불씨 장전','kill',12,'mana',4],
 ['잔불 회수','kill',15,'mana',3],['얼음 장막','cast',4,'shield',0.6],['유성 궤도','attack',5,'cool',0.4],
 ['굳은 맹세','attack',7,'shield',0.7],['성광의 손길','cast',4,'team',2],['성벽 수리','kill',12,'hp',4],
 ['그림자 칼날','attack',3,'strike',18],['서리 추적','kill',12,'speed',2],['독니 연계','cast',3,'rapid',3],
 ['별빛 교감','attack',5,'mana',4],['눈꽃 가호','kill',16,'shield',0.6],['정령의 박동','cast',3,'cool',0.5],
 ['거친 숨결','attack',6,'hp',3],['겨울 포효','kill',14,'rapid',3],['용암 파쇄','attack',5,'strike',32],
 ['영혼 등불','kill',14,'team',1],['망각의 베일','attack',6,'shield',0.5],['혼불 수집','cast',4,'mana',6],
 ['정밀 탄환','attack',6,'strike',30],['연막 기동','cast',3,'speed',3],['고속 장전','kill',16,'cool',0.5],
 ['연환권','attack',4,'rapid',2],['빙하 호흡','cast',3,'hp',4],['홍련 발차기','attack',6,'strike',36],
 ['숲의 축복','attack',7,'team',1.5],['새벽 이슬','kill',12,'mana',5],['가시 방패','cast',4,'shield',0.7],
 ['비상 약병','attack',6,'hp',4],['냉각 촉매','cast',4,'cool',0.8],['가속 시약','kill',15,'rapid',4]
]
const common=`
const perks35=${JSON.stringify(table)}
function trigger35(h,a,action){
 const [,kind,n,what,v]=perks35[h.id]
 if(h.dead||action!==kind)return 1
 h.count35=((h.count35||0)+1)%n
 if(h.count35)return 1
 h.glow35=t+1.1
 if(what==='strike')return 1+v/100
 if(what==='hp')h.hp=Math.min(h.H,h.hp+h.H*v/100)
 if(what==='mana')h.mp=Math.min(h.M,h.mp+h.M*v/100)
 if(what==='team')for(let mate of a.h)if(!mate.dead)mate.hp=Math.min(mate.H,mate.hp+mate.H*v/100)
 if(what==='rapid')h.rapid35=t+v
 if(what==='speed')h.haste35=t+v
 if(what==='shield')h.safe=Math.max(h.safe||0,t+v)
 if(what==='cool')h.cd[0]=Math.max(t,h.cd[0]-v)
 return 1
}
`
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function trigger35('))continue
 function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function special(h,a,b,v){',common+'function special(h,a,b,v){')
 edit('h.kill++;if(m.g===3)','h.kill++;trigger35(h,a,"kill");if(m.g===3)')
 edit('h.mp-=cost;if(h===p','h.mp-=cost;trigger35(h,a,"cast");if(h===p')
 edit('h.aa=t+1/([1,isBow(h)',"const strike35=trigger35(h,a,'attack');h.aa=t+1/([1,isBow(h)")
 edit('let v=h.atk*(h.buff>t?1.3:1);if(isBow(h))','let v=h.atk*(h.buff>t?1.3:1)*strike35;if(isBow(h))')
 edit('+(h.fast>t?.6:0)','+(h.rapid35>t?.15:0)+(h.fast>t?.6:0)')
 s=s.replaceAll('(h.sprint>t?1.6:1)','(h.sprint>t?1.6:1)*(h.haste35>t?1.15:1)')
 if(file.endsWith('.html')){
 edit('2.5D · 34</title>','2.5D · 35</title>')
 edit('function skillMenu(id,i){',`
function describe35(id){
 const [name,kind,n,what,v]=perks35[id]
 let when={attack:'평타 '+n+'회',cast:'스킬 '+n+'회',kill:n+'마리 처치'}[kind]
 let buff={strike:'해당 평타 피해 +'+v+'%',hp:'체력 '+v+'% 회복',mana:'마나 '+v+'% 회복',team:'아군 전체 체력 '+v+'% 회복',rapid:v+'초간 공격 속도 +15%',speed:v+'초간 이동 속도 +15%',shield:v+'초간 무적',cool:'첫 스킬 대기 −'+v+'초'}[what]
 return [name,when+'마다',buff]
}
function skillMenu(id,i){`)
 edit(" for(let k=0;k<4;k++)btn((k===3?'★ ':'')+titleOf(id,k),330+211*k,442,201,50,()=>{focusSkill=k;menuSound()},k===focusSkill?'#197365':'#425873',19)",`
 for(let k=0;k<5;k++){
 let title=k===4?'★ 패시브':(k===3?'★ ':'')+titleOf(id,k)
 btn(title,330+169*k,442,159,50,()=>{focusSkill=k;menuSound()},k===focusSkill?'#197365':k===4?'#794884':'#425873',Math.min(19,146/title.length))
 }
 if(focusSkill===4){
 const [name,when,buff]=describe35(id)
 label(heroes[id]+'  ·  '+name+'   /   '+when+' '+buff,747,520,20,ink)
 label('레벨 1부터 자동 발동   ·   마나 소모 없음',747,554,17,mint)
 return
 }`)
 edit('label(titleOf(h,focusSkill),X,361,20,sel?ink:',"label(focusSkill===4?describe35(h)[0]:titleOf(h,focusSkill),X,361,20,sel?ink:")
 edit('let effect=focusSkill?hints',"let effect=focusSkill===4?describe35(h)[1]+' · '+describe35(h)[2]:focusSkill?hints")
 edit("'스킬을 눌러 세 영웅의 효과를 비교해 보세요'", "focusSkill===4?'패시브는 네 개의 스킬과 별개로 발동해요':'패시브  ·  '+perks35[id][0]+'   /   '+describe35(id)[1]+' '+describe35(id)[2]")
 edit('label(effect,X,393,Math.min(17,239/effect.length),sel?',"if(focusSkill===4){let [,cond,buff]=describe35(h);label(cond,X,381,15,sel?base:'#b7e4ed');label(buff,X,401,Math.min(17,236/buff.length),sel?ink:cream)}else label(effect,X,393,Math.min(17,239/effect.length),sel?")
 edit('let y=live?132:103',`let y=live?132:103
 if(p.glow35>t||p.haste35>t||p.rapid35>t){
 const [name,,buff]=describe35(p.id)
 box(12,y-15,244,47,'#472956eb',13)
 label('★ '+name,134,y,16,'#ffe999')
 label(buff,134,y+20,14,'#fff7ec');y+=53
 }`)
 edit('if(h.spirit>t){let u=x+33',`if(h.glow35>t){
 let phase=cap(1-(h.glow35-t)/1.1,0,1)
 c.save();c.globalAlpha=1-phase
 for(let n=0;n<5;n++)twinkle(x+29*Math.cos(n*TAU/5+phase),y-14+16*Math.sin(n*TAU/5+phase)-phase*26,5,'#fff3a9')
 c.restore()}
 if(h.spirit>t){let u=x+33`)
 }
 fs.writeFileSync(file,s)
}
