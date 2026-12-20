module.exports=s=>{
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function doll(h,x,y){',`// Step distance, vertical excursion, lateral weight shift, body lean
const gait39=[[26,4,1.7,.074],[27,4.8,1.5,.065],[23,2.6,1,.032],[24,2.9,2.4,.048],[31,3.6,1.3,.125],[24,3.3,1.4,.05],[29,5.3,2.6,.091],[23,2.1,1.1,.03],[26,3.7,1.6,.077],[30,5.6,1.7,.112],[25,4.6,1.9,.057],[23,4.2,2.1,.062]]
function pace39(id){return gait39[Math.floor(id/3)][0]*[1,.95,1.055][id%3]}
function doll(h,x,y){`)
 edit('const step=(h.steps||0)/8.6,dir=h.dir||0,stride=cap(((h.walk??-1)-t+.095)/.12,0,1),bounce=Math.sin(step)**2*stride',`const job39=Math.floor(h.id/3),[,height39,sway39,lean39]=gait39[job39]
 const step=(h.steps||0)*Math.PI/pace39(h.id),dir=h.dir||0
 const fade39=cap(((h.walk??-1)-t+.105)/.17,0,1),stride=fade39*fade39*(3-2*fade39)
 const wave39=Math.sin(step),weight39=stride*(attack?.28:1)
 const bounce=wave39**2*weight39,shift39=wave39*sway39*weight39
 const plant39=Math.max(0,1-4*wave39**2)*weight39`)
 edit('c.save();c.translate(x+lunge*dx-Math.sin(travel)*Math.sin(step)*1.8*stride,y-9+lunge*dy-lift-bounce*5.3-(1-stride)*Math.sin(t*3+h.i)*1.5)',`const breath39=attack?0:(1-stride)*Math.sin(t*3+h.i)*1.35
 c.save();c.translate(x+lunge*dx-Math.sin(travel)*shift39,y-9+lunge*dy-lift-bounce*height39+Math.cos(travel)*shift39*.43-breath39)`)
 edit('const lean=attack?pose.tilt*dx:stride*Math.cos(travel)*.075',`const lean=attack?pose.tilt*dx:stride*Math.cos(travel)*lean39+weight39*.022*Math.sin(step-.4)
 const press39=plant39*.033-bounce*.018+(b12.prep||0)*.04
 c.translate(0,size*.43);c.scale(1+press39*.6,1-press39);c.translate(0,-size*.43)`)
 edit('size,flip,stride*Math.cos(step),attack?s:-1','size,flip,weight39*.56*Math.sin(step-.27),attack&&!b12.prep?s:-1')
 edit('const f=(((h.steps||0)/76+i/4)%1)','const f=(((h.steps||0)/(4*pace39(h.id))+i/4)%1)')
 edit('const X=-13-f*55,Y=i%2?6:-6','const X=-4-f*pace39(h.id)*4,Y=i%2?5:-5')
 edit('h.swing=t;h.dir=angle;h.flip=dx<0','h.swing=t;h.basic39=k<0;h.dir=angle;h.flip=dx<0')
 edit('const u=cap(age/duration,0,1),type=styles12[h.id]',`const raw39=cap(age/duration,0,1),type=styles12[h.id]
 const basic39=live?fx.some(f=>f.hero===h.id&&f.k===-1&&Math.abs(f.end-f.life-h.swing)<.025):h.basic39
 const at39=contact33[Math.floor(h.id/3)]
 const u=basic39&&age>=0?Math.max(raw39,at39+(1-at39/.60)*raw39):raw39`)
 edit('if(prep)return pose\n const job=Math.floor(id/3)',`if(prep){
  const back=[7,4,3,6,5,3,10,3,2,6,4,5][Math.floor(id/3)]
  const wind=prep*prep*(3-2*prep)
  return {reach:-back*wind,lift:-.32*back*wind,tilt:-.017*back*wind,land:0,heavy:pose.heavy}
 }
 const job=Math.floor(id/3)`)
 edit('if(pose)floor19(h,pose','if(pose&&!b12.prep)floor19(h,pose')
 edit("Math.min(window,gap-duration||window)","Math.min(window,Math.max(.01,gap-duration)||window)")
 return s
}
