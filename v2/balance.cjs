function balance13(){
function send14(a){
 a.q+=2
 // Reinforce a living monster for each overflow slot, never discard a send.
 while(a.q>96){
  let best=null
  for(const m of a.m)if(m.hp>0&&m.g===0&&(!best||(m.reinforced||0)<(best.reinforced||0))){
   best=m
   if(!m.reinforced)break
  }
  if(!best)break
  if(!best.reinforced)best.boost14=Math.ceil(best.H*.025)
  best.reinforced=(best.reinforced||0)+1
  best.hp+=best.boost14;best.H+=best.boost14
  a.q--
 }
}
// Values above one increase damage taken. Only normal attacks during combat
// and monster abilities that use guard40 receive the survival adjustment.
const exposure16=[1,.98,1,.96,.89,.97,1.03,1.04,1,1.05,1.08,.99,.98,.925,1,1,1.015,.935,.84,1,1,.96,.84,.98,1,1,.96,1,1,1.03,1,1,1,1,1.04,1]
const output16=[1,1.01,1,1.01,1.015,1.01,.98,.975,1,.99,1,1,1.01,1.03,1,1,.99,1.025,1.06,1,1,1.015,1.065,1.02,1,1,1.015,1,1,.985,1,1,1,1,.96,1]
function resist14(h){
 const n=[.84,.99,.96,.95,.89,.93,.75,1.13,.94,1.09,1.38,.96,1.04,.88,1,.97,.91,.85,.8,1.48,.87,.94,.96,.94,.9,1,.96,.92,1,.93,.74,1,.69,.97,.9,1][h.id]
 return 1+(n*exposure16[h.id]-1)*cap((t-15)/35,0,1)
}
function phase9(time=t){return time>=250?2:time>=100?1:0}
function rate(q=0,count=0,warning=false,time=t){
 const late=Math.max(0,time-250)
 const base=4+Math.min(4,Math.floor(time/60))+Math.min(26,Math.floor(late/8))
 const bonus=Math.min(3,q<75?0:1+Math.floor((q-75)/180))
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
const late13=[.81,1.12,.97,.65,.95,1.08,.69,.76,1.12,.55,1.45,.96,1.2,1.18,1.03,.99,.71,.77,1.22,1.22,1.02,.99,1.2,1.27,.86,.67,1.04,1.15,.89,.68,.88,1.11,.71,1.27,1.18,1.24]
// Hero order matches the roster. Interpolate rather than jumping at phase boundaries.
const opening15=[0.054, -0.071, 0.154, 0.108, 0.0, -0.085, 0.023, 0.116, 0.042, 0.119, -0.015, 0.039, -0.077, 0.009, -0.029, -0.042, 0.012, -0.007, -0.112, -0.05, 0.097, 0.029, -0.097, -0.136, -0.012, 0.116, -0.082, -0.051, 0.021, 0.138, -0.16, -0.076, 0.089, -0.08, 0.008, -0.0]
const middle15=[-0.05, 0.021, -0.101, -0.098, 0.03, 0.049, -0.038, -0.103, 0.033, 0.038, 0.062, -0.115, 0.026, -0.015, -0.004, 0.002, -0.054, 0.027, 0.037, 0.078, -0.04, -0.057, 0.081, 0.072, 0.041, -0.074, 0.048, 0.017, -0.035, -0.115, -0.058, 0.042, -0.083, 0.069, -0.044, 0.001]
const finish15=[-0.046, 0.074, -0.2, -0.155, 0, 0.149, -0.135, -0.2, 0.052, -0.176, 0.127, -0.066, 0.091, -0.133, 0.134, 0.136, -0.088, -0.035, 0.158, 0.147, -0.148, 0.124, 0.155, 0.2, 0.076, -0.2, 0.16, 0.138, -0.101, -0.2, 0.143, 0.097, -0.198, 0.101, -0.122, -0.013]
function curve15(h,m){
 if(t<=5||m.g===3)return 1
 const id=h.id
 const early=opening15[id],mid=middle15[id],end=finish15[id]
 const blend=early+(mid-early)*cap((t-35)/60,0,1)+(end-mid)*cap((t-200)/45,0,1)
 const target=.82*Math.min(t,100)+1.32*cap(t-100,0,150)+1.14*Math.max(0,t-250)
 const gap=cap((target-h.kill)/(24+.14*t),-1,1)
 return 1+cap((t-5)/18,0,1)*(blend+output16[id]-1+(m.g===0?gap*.22:0))
}
function crowd13(h,m,v){
 if(h.frame13!==t){h.frame13=t;h.depth13=0}
 const factor=1+(late13[h.id]-1)*cap((t-5)/85,0,1)
 if(v<=15||m.g===3||v===5*m.hp)return factor
 const n=++h.depth13
 return factor*curve15(h,m)*(n<=4?1:n<=9?.78:.52)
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
 edit("const amount=Math.min(n,b.H-b.hp)","const amount=Math.min(h.id===10?n*(b===h?.59:.94):n,b.H-b.hp)")
 edit("gain=damage*(.1+","gain=damage*.6*(.1+")
 edit("sting:-2,safe:t+3","sting:-2,safe:t+3+Math.min(3,Math.max(0,h.deaths-3)*.6)")
 edit('teams[1-a.side].q+=2','send14(teams[1-a.side])')
 edit('guard8[h.id]*','guard8[h.id]*armor13[h.id]*resist14(h)*')
 edit('strong?5.4:2.85','strong?5.8:3.34')
 edit('s.pairAt=t+.1','s.pairAt=t+.08')
 edit('strong?68:22','strong?68:31')
 edit('h.atk*.72+defV(h)*2.1)*(1+(h.eq7?.f||0)/100)*(s.absolute','h.atk*.62+defV(h)*1.65)*(1+(h.eq7?.f||0)/100)*(s.absolute')
 edit('v+h.H*.024','v+h.H*.04')
 edit('s.post>t&&t-s.still>.45?1.55:1','s.post>t&&t-s.still>.45?1.43:1')
 edit("case 21:dealV(a,h,h,m,v*1.45","case 21:dealV(a,h,h,m,v*2.12")
 edit("const remains=s.corpses.splice(0)","const remains=s.corpses.splice(0,5),struck=new Set()")
 edit("if(b.hp>0&&d(o,b)<85)dealV(a,h,o,b,2.65*v,'ghost')","if(b.hp>0&&d(o,b)<85&&!struck.has(b)){struck.add(b);dealV(a,h,o,b,2.55*v,'ghost')}")
 s=s.replaceAll("남은 시체를 모두 폭발시킴","시체 최대 5구 폭발 · 적마다 1회 피해")
 if(client){
  edit("받는 회복의 35%를 동료에게 전달","받은 회복량의 32.9%를 동료에게 전달")
  edit("'].forEach((v,i)=>label(v,600,220+54*i,21,i===3?", "', '시간대별 목표보다 적게 잡으면 일반 몬스터에게 주는 피해가 늘고, 많이 잡으면 줄어요.'].forEach((v,i)=>label(v,600,216+46*i,i===6?18:21,i===3?")
  edit("양을 한 마리 잡으면 상대 진영에 토끼 두 마리가 예약돼요.","처치당 상대에게 2마리 예약 · 대기 96 초과분은 일반 몬스터 체력 강화")
  edit("한 마리 처치마다 상대에게 두 마리 예약","처치당 2마리 예약 · 96 초과 시 적 일반 몬스터 체력 강화")
  edit("label('대기 '+a.q","label((a.q>=96?'강화 ':'대기 ')+a.q")
  edit("a.q+' · 최대 '+rate","a.q+' · '+rate")
  edit("조이스틱으로 이동해요. 가까운 적은 자동으로 공격해요.","조이스틱 이동 · 자동 공격 · 약 5분 전투 (4분 10초부터 후반)")
 }
 return s
}
