const fs=require('node:fs')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('function resolve43('))continue
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function reason(j,k,h,target){',`
items[3].push(['고갈의 안개','8초 뒤 15초간 초당 마나 회복 −60%',550],['쇠약의 인장','8초 뒤 12초간 영웅 피해량 −20%',700])
items[2].push(['맑은 이슬','아군 고갈 해제 · 20초간 고갈 면역',180],['용기의 깃발','아군 쇠약 해제 · 20초간 쇠약 면역',220])
function immune43(a,k){return k===4?a.dew43:a.flag43}
function resolve43(a){
 const e=a.warn43
 if(!e||t<e.at)return
 a.warn43=null
 if(a.ward>t||immune43(a,e.k)>t)return
 if(e.k===4)a.dry43=t+15
 else a.weak43=t+12
}
function counter43(a,k){
 if(k===4){a.dew43=t+20;a.dry43=0}
 else{a.flag43=t+20;a.weak43=0}
 if(a.warn43?.k===k)a.warn43=null
}
function reason(j,k,h,target){
 if(j===3&&k>=4&&immune43(target,k)>t)return '상대 면역'
 if(j===3&&k>=4&&(k===4?target.dry43:target.weak43)>t)return '이미 발동 중'
 if(j===2&&k>=4){
  const own=teams.find(a=>a.h.includes(h))
  if(immune43(own,k)>t)return '면역 유지 중'
  if(own.ward>t)return '정화의 종 유지 중'
 }`)
 edit('a.ban=t+10','a.ban=t+10\n if(k>=4)a.warn43={k,at:t+8}')
 edit('if(id===23){let z=',`if(id===24||id===25)counter43(teams.find(a=>a.h.includes(p)),k)
if(id===23){let z=`)
 edit('z.ward=t+12;', 'z.ward=t+12;z.warn43=null;z.dry43=z.weak43=0;')
 edit('a.delta=dt;if(a.side','resolve43(a);a.delta=dt;if(a.side')
 edit('h.mp+dt*h.M*((', 'h.mp+dt*h.M*(a.dry43>t?.4:1)*((')
 edit('v*=power40(h,m);','v*=power40(h,m)*(a.weak43>t?.8:1);')
 edit('[1,3,2,0][(a.order-1)%4]','[1,4,3,5,2,0][(a.order-1)%6]')
 if(file==='game.cjs'){
 edit('let pack=a=>({event41:', 'let pack=a=>({warn43:a.warn43,dry43:a.dry43,weak43:a.weak43,dew43:a.dew43,flag43:a.flag43,event41:')
 }else{
 edit('2.5D · 42</title>','2.5D · 43</title>')
 edit('const iconPaths=',`shopArt[2].push('M0 -16Q22 10 0 16Q-22 10 0 -16Z','M-12 16V-16L15 -10L-8 3V16Z')
shopArt[3].push('M-14 9Q-22 -4 -9 -6Q0 -22 10 -6Q24 -4 14 9Z','M0 -17L15 0L0 17L-15 0Z')
const iconPaths=`)
 edit("'#ffd77d'],['#ef99d2'", "'#ffd77d','#51e4fb','#ff9552'],['#ef99d2'")
 edit("'#6eeee8']][j][k]", "'#6eeee8','#ab8dff','#ed5999']][j][k]")
 edit("}else{stroke(-10,6,10,6,'#c67828'", "}else if(k===3){stroke(-10,6,10,6,'#c67828'")
 edit("['haste','질주']].filter", "['haste','질주'],['dry43','고갈'],['weak43','쇠약'],['dew43','이슬'],['flag43','깃발']].filter")
 edit("if(!bag&&j<2)ids=ids.slice", "if(!bag)ids=ids.slice")
 edit('if(!bag&&j<2){\n for(let n=0;', 'if(!bag){\n for(let n=0;')
 edit("label(n?'특수 · 전설':'기본 장비',", "label(j===3?(n?'예고 저주':'즉시 주문'):j===2?(n?'저주 대응':'물약 · 정화'):(n?'특수 · 전설':'기본 장비'),")
 edit("if(id==null){box(x,y,425,110,",`if(id==null&&!bag){
  if(i===2){
   box(x,y+8,859,137,'#243451',17)
   label(j===3?'발동 8초 전 상대에게 경고가 표시돼요':'예고 중에 사용하면 해당 저주를 취소해요',600,y+42,22,'#ffe09a')
   label('고갈의 안개 → 맑은 이슬     ·     쇠약의 인장 → 용기의 깃발',600,y+79,19,'white')
   label(j===3?'상대가 막아도 골드는 소모돼요':'정화의 종은 두 저주를 모두 해제하고 12초간 보호해요',600,y+112,17,'#aceddc')
  }
  continue
 }
 if(id==null){box(x,y,425,110,`)
 edit("j<2?'구매 · 장착':j===2?'구매 · 사용':'주문 발동'", "j<2?'구매 · 장착':j===2?'구매 · 사용':k>=4?'저주 예고':'주문 발동'")
 edit('function stateLine(a){',`function warning43(a){
 const e=a.warn43
 return e?items[3][e.k][0]+'  '+Math.max(0,Math.ceil(e.at-t))+'초 후  ·  연금술사 → '+items[2][e.k][0]:''
}
function stateLine(a){`)
 edit("초 남음':b.wind?", "초 남음':a.warn43?warning43(a):b.wind?")
 edit("if(mode==='play'&&!b.wind&&!stateLine(a))banner41(a)", "if(mode==='play'&&!b.wind&&!a.warn43&&!stateLine(a))banner41(a)")
 edit("t>=until&&(b.wind||stateLine(a))", "(a.warn43||t>=until&&(b.wind||stateLine(a)))")
 edit("let msg=b.wind?", "let msg=a.warn43?warning43(a):b.wind?")
 edit("label(msg,600,105,18,'white')","label(msg,600,105,Math.min(18,485/msg.length),'white')")
 edit('765,206,17,\'#fff2c5\'','765,206,16,\'#fff2c5\'')
 }
 fs.writeFileSync(file,s)
}
