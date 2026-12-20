// Rows in hero ID order. Keep fixed skill costs and execution thresholds intact.
module.exports=function tune(s){
 const pace=[1,1.72,1,1,1,1,1,1,1,1,2.12,1,2,1.45,1.43,1,1.55,1.92,1.28,2.34,1,1,1.28,1.9,1.3,1,1,1.56,2.21,1,1,1.85,1,2.1,1,1.6]
 const basic=[0.72,1.48,0.92,1,0.86,1,1,1,0.86,1,1.95,1,1.85,1.25,1.18,1,1.46,1.33,1.2,1.85,0.68,1,1.19,1.75,1.55,1,1,1.21,1.75,1,0.95,1.83,1,1.87,1,1.35]
 const guard=[1,0.9,1,1,1,1,1,1,1,1,0.72,1,1,1,0.85,1,0.86,0.87,0.73,1,1,1,1,1,1,1,1,0.8,0.62,1,1,1,1,0.92,1,1]
 function patch(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 patch('function basicV(h,a,m,v){',`const pace8=[${pace}],basic8=[${basic}],guard8=[${guard}]
function basicV(h,a,m,v){
 h.aa=t+(h.aa-t)/pace8[h.id]
 v*=basic8[h.id];`)
 patch('function guard40(h){return ','function guard40(h){return guard8[h.id]*')
 patch('for(const b of a.m)if(b.hp>0&&d(b,m)<reachV(h)*.7)dealV(a,h,h,b,v*1.1)',`for(const b of a.m.filter(z=>z.hp>0&&d(z,m)<reachV(h)*.7)
   .sort((x,y)=>d(x,m)-d(y,m)).slice(0,3+Math.floor(sizeV(h))))dealV(a,h,h,b,v*1.1)`)
 patch('2.35*v*sizeV(h)','1.34*v*Math.sqrt(sizeV(h))')
 patch('b.footV=t+.6','b.footV=t+1.4')
 patch('b.struckV=t+.6','b.struckV=t+1.15')
 patch('b.briarV=t+.54','b.briarV=t+1.04')
 patch(' dealV(a,h,h,m,(h.atk*.72+defV(h)*2.1)',' dealV(a,h,h,m,.49*(h.atk*.72+defV(h)*2.1)')
 patch('o.at=t+.85;dealV(a,h,o,b,h.atk*.54','o.at=t+.96;dealV(a,h,o,b,h.atk*.49')
 patch("value*(z===b?1:.6)","value*(z===b?1:.27)")
 patch("const power=(.68+s.miles/240)","const power=(.48+s.miles/365)")
 patch("if(!kitsV2[id])return cast54","v*=({0:.52,2:.88,6:.7,7:.93,8:.87,12:1.22,28:1.2,29:.66})[id]??1; if(!kitsV2[id])return cast54")
 patch("h.atk*1.75)\n  }","h.atk*1.1)\n  }")
 patch("m.coinV>t)h.gold+=65","m.coinV>t)h.gold+=30")
 patch("attachV(z,h.atk*1.3,.6,true)","attachV(z,h.atk*.96,.6,true)")
 patch("case 0:for(const b of near(h,reachV(h)))if(arcV(h,m,b,reachV(h),.18))strike(b,s.great>t?1.55:1);break",`case 0:{
  const limit=s.great>t?9:5
  const targets=near(h,reachV(h)).filter(b=>arcV(h,m,b,reachV(h),.18))
  for(const b of targets.sort((x,y)=>d(x,h)-d(y,h)).slice(0,limit))strike(b,s.great>t?1.55:1)
  break}`)
 patch("s.dragon.at-=.13","s.dragon.at-=.23")
 patch("(.92+rank*.45)","(1.25+rank*.52)")
 patch("h.atk*(o.mouth?1.5:.68)","h.atk*(o.mouth?1.35:.59)")
 patch("rate(.49)","rate(.46)")
 return s
}
