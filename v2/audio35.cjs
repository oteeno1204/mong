function mix35(){
const pulse35=30/128
const chords35=[
[48,55,60,64],[43,55,59,62],[45,52,60,64],[41,53,57,60],
[40,52,55,59],[45,52,57,60],[38,53,57,62],[43,53,59,62],
[41,53,57,60],[43,55,59,62],[40,52,55,59],[45,52,57,60],
[38,53,57,62],[43,55,59,62],[48,55,60,64],[43,53,59,62]]
const melody35=[
[76,0,79,81,0,79,76,72],[74,0,0,71,74,0,79,0],[81,0,84,0,83,81,79,76],[77,0,0,76,0,74,72,0],
[71,0,76,79,0,76,74,0],[72,0,76,81,0,79,76,0],[77,0,76,74,0,72,69,72],[71,0,74,0,79,0,0,0],
[81,0,79,77,0,76,77,0],[79,0,83,0,0,79,74,0],[76,0,79,83,0,81,79,76],[84,0,0,83,81,0,0,0],
[81,0,77,74,0,77,76,74],[71,74,0,79,0,77,74,71],[72,0,0,0,76,0,79,0],[74,0,0,0,0,67,71,74],
[72,0,76,0,79,0,84,83],[83,0,0,79,74,0,71,0],[69,72,76,0,81,0,76,0],[77,0,81,0,0,76,72,0],
[79,0,0,76,71,0,74,76],[81,0,84,0,0,83,79,76],[77,0,0,74,69,0,72,74],[79,0,0,0,77,76,74,0],
[72,77,81,0,84,0,81,0],[83,0,79,0,74,0,79,0],[76,0,79,0,83,0,79,76],[81,0,0,79,76,0,72,0],
[74,77,0,81,0,77,74,72],[71,0,74,77,79,0,83,0],[84,0,0,0,79,0,76,0],[74,0,0,71,0,72,74,0]]
const samples35=new Map()
let warning35,score35,alert35='',swing35=0,quietUntil35=0
function note35(bus,at,kind,key,volume,length,pan=0){
 const root=[60,72,72,42,60,72][kind],base=hz(root)
 if(!samples35.has(kind)){
 const sr=audio.sampleRate,b=audio.createBuffer(1,Math.ceil(sr*1.65),sr),out=b.getChannelData(0)
 let seed=239
 for(let i=0;i<out.length;i++){
 const u=i/sr,s=Math.sin,e=Math.exp
 seed=seed*16807%2147483647
 const noise=seed/1073741824-1,x=2*Math.PI*base*u
 let y
 if(kind===0)y=(s(x)+.45*s(2.003*x)*e(-6*u)+.29*s(3*x)*e(-9*u)+noise*.08*e(-83*u))*e(-5*u)
 if(kind===1){const v=x+.17*s(32*u);y=(s(v)+.18*s(2*v)+.055*s(3*v)+noise*.02)*e(-1.6*u)}
 if(kind===2)y=(s(x)+.42*s(2.71*x)*e(-3*u)+.16*s(5.4*x)*e(-7*u))*e(-3*u)
 if(kind===3)y=(s(x)+.45*s(2*x)+.26*s(3*x)*e(-9*u))*e(-3*u)
 if(kind===4)y=(s(x*.996)+s(x*1.004)+.36*s(x*2)+.21*s(x*3))*.5*e(-1.2*u)
 if(kind===5)y=(s(x)+.6*s(x*3.98)*e(-16*u)+.4*s(x*6.15)*e(-30*u))*e(-11*u)
 out[i]=y*.72
 }
 samples35.set(kind,b)
 }
 const o=audio.createBufferSource(),g=audio.createGain(),panner=audio.createStereoPanner()
 panner.pan.value=pan;o.buffer=samples35.get(kind)
 const rate=hz(key)/base,d=Math.min(length,1.62/rate)
 o.playbackRate.value=rate
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(volume,at+Math.min(d*.25,kind===4?.085:kind===1?.026:.004))
 g.gain.setValueAtTime(volume,at+d*.65);g.gain.linearRampToValueAtTime(0,at+d)
 o.connect(g);g.connect(panner);panner.connect(bus);o.start(at);o.stop(at+d+.01)
}
function musicStep(idx,at,phase=phase9()){
 const n=idx%8,bar=Math.floor(idx/8)%32,ch=chords35[bar%16],row=melody35[bar],key=row[n],bus=musicBus
 const when=at+(n%2?.014:0)
 if(!n||n===4){
 note35(bus,at,3,ch[0]+(n?7:0),.235,.42)
 tone(bus,at,154,46,.25,.15)
 }
 if(n===2||n===6){
 air(bus,at,2350,1120,.145,.14);tone(bus,at,362,178,.12,.072)
 note35(bus,at,5,64+n,.05,.12,-.25)
 }
 if(n%2)air(bus,when,7900,4500,.09,.052)
 if(n%2||phase>0)note35(bus,when,0,ch[[1,2,3,1,2,3,2,1][n]],n%2?.094:.05,.39,n%4===1?-.46:.36)
 if(!n&&phase>0)for(let i=1;i<=3;i++)note35(bus,at,4,ch[i],.043,1.52,(i-2)*.55)
 if(key){
 let steps=1;while(n+steps<8&&!row[n+steps])steps++
 const lead=bar<8||bar>=24?0:1
 note35(bus,when,lead,key-(lead?0:12),lead?.124:.19,steps*pulse35*.96,-.09)
 if(!n||steps>1||phase===2)note35(bus,when+.01,2,key,.064,.61,.32)
 if(steps>1)note35(bus,when+.346,lead,key-(lead?0:12),.03,.3,.45)
 }
 if(phase===2){
 if(n===3||n===7)tone(bus,at,164,67,.15,.09)
 if(n%2===0)note35(bus,at,0,ch[3-n/2%3]+12,.075,.22,-.55)
 }
}
function alarm35(kind,at){
 if(muted||!warning35)return
 quietUntil35=at+.72
 for(const [bus,low,high] of [[score35,.28,1],[fxBus,.31,1]]){
 bus.gain.cancelScheduledValues(at)
 bus.gain.setTargetAtTime(low,at,.012)
 bus.gain.setTargetAtTime(high,at+.55,.12)
 }
 const notes=kind===1?[67,62,67]:kind===2?[79,79]:[50,57,62,69]
 notes.forEach((key,i)=>{
 const a=at+.116*i
 note35(warning35,a,2,key,.21,.38)
 tone(warning35,a,hz(key)/2,hz(key)/2,.25,.105,'triangle')
 })
}
function watch35(){
 if(mode!=='play'||ready31>0||!teams?.[0]||document.hidden){alert35='';return}
 const a=teams[0],mark=a.mark33
 const left=a.clock!=null?Math.ceil(a.clock-t):0
 const tag=left>0?'limit'+(left>3?'start':left):mark?'slam'+mark.id+'-'+mark.at:''
 if(tag&&tag!==alert35)alarm35(left?2:1,audio.currentTime)
 alert35=tag
}
function sound11(id,at){
 const job=Math.floor(id/3),v=1+(id%3-1)*.075+((swing35++%3)-1)*.024,b=fxBus
 const tap=(f,e,d,g,type='sine')=>tone(b,at,f*v,e*v,d,g,type,.002)
 const rush=(f,e,d,g)=>air(b,at,f*v,e*v,d,g)
 const ping=(k,g=.11)=>note35(b,at+.008,5,k+id%3,g,.18)
 switch(job){
 case 0:rush(5800,540,.15,.31);tap(304,69,.14,.145);ping(86);break
 case 1:tap(970,254,.12,.11,'triangle');rush(7800,1100,.1,.18);ping(69);break
 case 2:
 if(id===6){rush(1060,166,.26,.42);tap(180,54,.19,.16)}
 if(id===7){ping(91,.14);note35(b,at+.039,2,96,.063,.23,.24)}
 if(id===8){tap(1840,103,.084,.095,'sawtooth');rush(6600,1340,.093,.25)}
 break
 case 3:tap(208,58,.2,.19);ping(76,.17);rush(2450,309,.13,.19);break
 case 4:rush(8500,1240,.1,.32);tap(680,198,.08,.092,'triangle');break
 case 5:ping(73);note35(b,at+.032,0,67,.13,.2);break
 case 6:tap(176,42,.28,.23);rush(1480,225,.19,.31);ping(60,.16);break
 case 7:tap(373,109,.26,.134,'triangle');rush(460,1900,.18,.18);break
 case 8:tap(274,53,.15,.18);rush(4680,240,.157,.48);ping(82,.08);break
 case 9:tap(208,59,.149,.245);rush(1560,380,.116,.28);break
 case 10:ping(78);rush(960,4900,.178,.17);tap(502,845,.13,.07);break
 case 11:tap(410,1280,.118,.124);tone(b,at+.041,626,1430,.096,.062);break
 }
}
}
module.exports=s=>{
 const code=mix35.toString()
 function cut(a,b,v){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<i)throw Error(a);s=s.slice(0,i)+v+'\n'+s.slice(j)}
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 cut('function sound11(id,at){','function renderFX(f){','')
 cut('const harmony=[','function pump(){',code.slice(code.indexOf('{')+1,-1))
 edit('musicBus.connect(limiter);fxBus.connect(limiter)',`warning35=audio.createGain();score35=audio.createGain()
 musicBus.connect(score35);score35.connect(limiter);fxBus.connect(limiter);warning35.connect(limiter)`)
 edit('let now=audio.currentTime,on=', 'watch35();let now=audio.currentTime,on=')
 edit('beat=(beat+1)%128;nextBeat+=.25','beat=(beat+1)%256;nextBeat+=pulse35')
 edit('if(fxBus)fxBus.gain.setTargetAtTime(muted?0:1,audio.currentTime,.012)',`if(fxBus){const now=audio.currentTime
 for(const bus of [fxBus,warning35]){bus.gain.cancelScheduledValues(now);bus.gain.setTargetAtTime(muted?0:1,now,.012)}
 }`)
 edit('if(fxBus&&!muted&&age<.6)chime([50,57,62,69],audio.currentTime,.095,.086)','if(fxBus&&!muted&&age<.6&&audio.currentTime>quietUntil35)alarm35(0,audio.currentTime)')
 edit('hitAfter=at+.105','hitAfter=at+(teams?.[0]?.m.length>=130?.16:.112)')
 edit("if(!musicOff){musicBus.gain.cancelScheduledValues(at)","if(!musicOff&&playing){musicBus.gain.cancelScheduledValues(at)")
 edit("let j=Math.floor(id/3),seq=calls[j],bus=fxBus","let j=Math.floor(id/3),seq=calls[j],bus=fxBus\n sound11(id,at);hitAfter=at+.12")
 return s
}
