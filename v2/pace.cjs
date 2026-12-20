// Spawn budget is shared by local play and the room simulation.
function pacing(){
function phase9(time=t){return time>=80?2:time>=45?1:0}
function rate(q=0,count=0,warning=false,time=t){
 const phase=phase9(time)
 const base=phase===0?4:phase===1?5:Math.min(22,7+2*Math.floor((time-80)/25))
 if(warning)return phase===2?Math.ceil(base*.65):2
 const room=count<110?8:count<150?6:count<180?4:3
 const surge=count<180?Math.min(18,Math.max(0,Math.floor((q-400)/50))):0
 return base+surge+Math.min(room,Math.floor(q/42))
}
function scale9(time=t){
 const x=Math.min(1,time/45),y=Math.max(0,Math.min(1,(time-45)/35)),z=Math.max(0,(time-80)/60)
 return Math.round(240+55*x+90*y+140*z)
}
function damage9(time=t){
 return Math.min(85,4.5+Math.min(time,45)/90+Math.max(0,Math.min(45,time-45))/30+Math.max(0,time-80)/30)
}
function pressure9(a){
 if(a.m.length>200&&a.clock===null)a.clock=t+10
 if(a.m.length<200)a.clock=null
}
}
module.exports=function pace(s,ui){
 function edit(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 const start=s.indexOf('function rate(q=0){')
 edit(s.slice(start,s.indexOf('\n}',start)+2),pacing.toString().slice(pacing.toString().indexOf('{')+1,-1))
 edit('spawn(a,20)','spawn(a,16)')
 edit('dt*rate(a.q)','dt*rate(a.q,a.m.length,a.clock!==null)')
 edit('if(a.m.length>200&&a.clock===null)a.clock=t+10;if(a.m.length<200)a.clock=null','pressure9(a)')
 const curve='[240,280,345,420,500,590,690,800,920,1050,1200,1380,1580,1800,2060,2360]'
 edit('let k=Math.min(15,Math.floor(t/60)),base=Math.round('+curve+'[k])','const base=scale9()')
 edit(curve+'[Math.min(15,Math.floor(t/60))]','scale9()')
 edit('[5,6,7,8,10,12,15,18,22,27,33,40,48,58,70,85][Math.min(15,Math.floor(t/60))]','damage9()')
 if(ui){
  edit("label('대기 '+a.q+' · 초당 '+rate(a.q),378,54,16,'#fff0bb')","label('대기 '+a.q+' · 최대 '+rate(a.q,a.m.length,a.clock!=null)+'/초',394,54,14,'#fff0bb')")
  edit("label(String(Math.floor(t/60)).padStart(2,'0')+' : '+String(Math.floor(t%60)).padStart(2,'0'),558,54,18,'white')",`label(['초반','중반','후반'][phase9()]+'  '+String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0'),558,54,17,['#bdffcf','#ffe596','#ffac91'][phase9()])`)
 }
 return s
}
