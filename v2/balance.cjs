function balance13(){
function phase9(time=t){return time>=250?2:time>=100?1:0}
function rate(q=0,count=0,warning=false,time=t){
 const late=Math.max(0,time-250)
 const base=4+Math.min(4,Math.floor(time/60))+Math.min(26,Math.floor(late/8))
 const bonus=Math.min(3,Math.floor(q/170))
 // Slow arrivals as the field fills. Keep processing the queue even during a rescue.
 const target=65+Math.min(180,time*.28+late*.7)
 const room=cap((target+34-count)/54,0,1)
 const floor=.55+Math.min(1.1,time/225)+Math.min(24,Math.pow(late/31,2))
 if(warning)return Math.max(.6,Math.round(floor*7)/10)
 return Math.round((floor+Math.max(0,base+bonus-floor)*room)*10)/10
}
function scale9(time=t){
 return Math.round(240+time*1.6+Math.max(0,time-200)*1.6+Math.max(0,time-280)*3)
}
function damage9(time=t){
 return 4.2+time*.012+Math.max(0,time-248)*.07
}
const power13=[.79,1.24,.78,1,.94,1.15,.94,.91,1,.98,1.23,.87,1.32,1.12,1.22,1.15,1,1.31,1.12,1.37,.92,.99,1.14,1.23,1.16,.68,1.28,1.17,1.17,.83,.87,1.17,.81,1.28,1.04,1.12]
const speed13=[1,1.16,1,1,1,1.1,1,1,1,1,1.2,1,1.22,1.15,1.13,1.14,1,1.2,1.1,1.21,1,1,1.05,1.14,1.08,1,1.15,1.13,1.18,1,1,1.15,1,1.17,1,1.15]
const armor13=[1,.94,.97,1,.86,.93,1,1,1,1,1,.94,1,.8,.89,.9,1,.86,.91,1,.97,.98,.9,.94,1,1,1,.95,1,.86,.86,.95,.83,.96,.87,.92]
const late13=[.81,1.12,.97,.65,.95,1.08,.69,.76,1.12,.55,1.45,.96,1.2,1.18,1.03,1.04,.71,.77,1.22,1.22,.96,.95,1.2,1.27,.86,.7,1.04,1.15,.91,.65,.88,1.11,.71,1.27,1.18,1.24]
function crowd13(h,m,v){
 if(h.frame13!==t){h.frame13=t;h.depth13=0}
 const factor=1+(late13[h.id]-1)*cap((t-5)/85,0,1)
 if(v<=15||m.g===3||v===5*m.hp)return factor
 const n=++h.depth13
 return factor*(n<=4?1:n<=9?.78:.52)
}
}
module.exports=function balance(s,client){
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const start=s.indexOf('function phase9(')
 edit(s.slice(start,s.indexOf('function pressure9(',start)),balance13.toString().slice(balance13.toString().indexOf('{')+1,-1))
 edit('v*=bonus7(h,m)*power40(h,m)','v*=crowd13(h,m,v)*bonus7(h,m)*power40(h,m)')
 edit('h.aa=t+(h.aa-t)/pace8[h.id]','h.aa=t+(h.aa-t)/pace8[h.id]/speed13[h.id]')
 edit('function baseAttack(id){return [','function baseAttack(id){return Math.round(power13[id]*[')
 edit('84,74,77,77][Math.floor(id/3)]}','84,74,77,77][Math.floor(id/3)])}')
 edit('guard8[h.id]*','guard8[h.id]*armor13[h.id]*')
 edit('strong?5.4:2.85','strong?5.8:3.34')
 edit('s.pairAt=t+.1','s.pairAt=t+.08')
 edit('strong?68:22','strong?68:31')
 edit('h.atk*.72+defV(h)*2.1)*(1+(h.eq7?.f||0)/100)*(s.absolute','h.atk*.65+defV(h)*1.75)*(1+(h.eq7?.f||0)/100)*(s.absolute')
 edit('v+h.H*.024','v+h.H*.04')
 edit('s.post>t&&t-s.still>.45?1.55:1','s.post>t&&t-s.still>.45?1.43:1')
 edit("case 21:dealV(a,h,h,m,v*1.45","case 21:dealV(a,h,h,m,v*2.12")
 edit("const remains=s.corpses.splice(0)","const remains=s.corpses.splice(0,5),struck=new Set()")
 edit("if(b.hp>0&&d(o,b)<85)dealV(a,h,o,b,2.65*v,'ghost')","if(b.hp>0&&d(o,b)<85&&!struck.has(b)){struck.add(b);dealV(a,h,o,b,2.55*v,'ghost')}")
 s=s.replaceAll("남은 시체를 모두 폭발시킴","시체 최대 5구 폭발 · 적마다 1회 피해")
 if(client){
  edit("a.q+' · 최대 '+rate","a.q+' · '+rate")
  edit("조이스틱으로 이동해요. 가까운 적은 자동으로 공격해요.","조이스틱 이동 · 자동 공격 · 약 5분 전투 (4분 10초부터 후반)")
 }
 return s
}
