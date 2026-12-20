function signature38(id,u,angle,col,X,Y){
 const job=Math.floor(id/3),v=id%3,icon=art11[id].icon
 const q=1-(1-u)**3,r=42+36*q,w='#fffbe1',z=Math.sin(Math.PI*u)
 const stamp=(x,y,s=1,b=0,hue=col)=>glyph11(icon,x,y,s,b,hue)
 const each=(n,fn)=>{for(let i=0;i<n;i++){c.save();fn(i,i*TAU/n);c.restore()}}
 const ray=(x,y,X,Y,d=5)=>{stroke(x,y,X,Y,col,d);stroke(x,y,X,Y,w,d*.33)}
 c.save();c.globalAlpha*=Math.min(1,u*12,(1-u)*3)
 switch(job){
 case 0:
  c.rotate(angle)
  each([1,4,3][v],(i,b)=>{
   c.rotate(v===0?0:v===1?b+q*4:(i-1)*.63)
   const x=v===1?54:130*q-28
   c.translate(x,0);c.scale(.5,1)
   slash19(52,-1.38,2.76,col,12);slash19(55,-1.26,2.52,w,3)
   twinkle(52,0,10*z,w)
  });break
 case 1:
  if(v===0)each(7,i=>{const x=(i-3)*24,y=-110+((u*2+i*.37)%1)*155;ray(x+13,y-32,x,y,3);stamp(x,y,.8,1.95)})
  if(v===1){c.translate(X,Y);c.rotate(q*1.57);arc(50-27*q,0,TAU,w,2);each(4,(_,b)=>{c.rotate(b);ray(38-23*q,0,62-27*q,0)})}
  if(v===2)each(3,(i,b)=>{c.rotate(b);const x=100*q-50,y=-69+Math.abs(x)*.9;ray(-50,-24,0,-69,3);ray(0,-69,50,-24,3);jewel(x,y,8,w,col)})
  break
 case 2:
  if(!v)each(5,(i,b)=>{const x=Math.cos(b)*49,y=Math.sin(b)*23-117*(1-q);ray(x+19,y-43,x,y,6);light34(x,y,20,col);stamp(x,y,.85)})
  if(v===1)each(8,(i,b)=>{c.rotate(b);shard34(0,-r,18+24*z,0);twinkle(0,-r,5,w)})
  if(v===2)each(3,i=>{const x=(i-1)*49,y=-112+9*Math.sin(u*28+i);ray(x,y,x-14,y+49);ray(x-14,y+49,x+8,y+44);ray(x+8,y+44,x*.55,0);twinkle(x*.55,0,9,w)})
  break
 case 3:
  if(!v)each(6,(i,b)=>{const a=b+u*1.2;stamp(r*Math.cos(a),r*.52*Math.sin(a),1.25)})
  if(v===1)each(2,i=>{c.scale(i?1:-1,1);each(5,j=>{c.translate(28,-8+j*5);c.rotate(-.8*q+j*.12);c.scale(1,.19);dot(33,0,36-j*3,w);dot(31,3,26-j*3,col)})})
  if(v===2){c.rotate(angle);each(4,i=>{const x=q*116-i*25;for(const d of [-1,1])ray(x-25,d*42,x,d*20)})}
  break
 case 4:
  each(v===1?2:6,(i,b)=>{c.rotate(b+(v===1?.78:q*1.8));const x=98-65*q
   if(v===2){dot(x,0,8*z,col);dot(x-2,-3,2,w)}
   else{ray(x+28,0,x,0);stamp(x,0,1.12,Math.PI)}
  });break
 case 5:
  each(3,(i,b)=>{const a=b+.45+q*.7,x=Math.cos(a)*r,y=Math.sin(a)*r*.57+8
   c.translate(x,y);c.save();c.scale(1,.4);arc(24*z,0,TAU,col,5);arc(20*z,0,TAU,w,2);c.restore()
   light34(0,-20*q,23,col);stamp(0,-34*q,1.25)
  });break
 case 6:
  c.scale(1,.62);each(7,(i,b)=>{c.rotate(b);const x=r*(1+i%2*.27);stroke(22,0,x*.72,9,'#612c36',8);ray(22,0,x*.72,9,4);ray(x*.72,9,x,-8,3)
   c.scale(1,1.6);stamp(x,-8-29*z,.85,b+u*3)
  });break
 case 7:
  each(6,(i,b)=>{const a=b+q*2,x=Math.cos(a)*r,y=Math.sin(a)*r*.48+28-q*76
   if(v===1)stroke(x,y,Math.cos(a+TAU/6)*r,Math.sin(a+TAU/6)*r*.48+28-q*76,col,3)
   else for(let j=1;j<=4;j++)dot(x+Math.sin(j+u*6)*4,y+j*5,6-j,col+'91')
   stamp(x,y,1.1)
  });break
 case 8:
  c.rotate(angle)
  each(5,i=>{const x=28+((u*2+i*.23)%1)*103,y=(i-2)*17
   if(v===0){ray(x-23,y,x,y,3);stamp(x,y,.8)}
   if(v===1){c.translate(32+i*23,y*.6);const f=cap(u*2-i*.19,0,1);c.globalAlpha*=1-f;arc(3+30*f,0,TAU,col,5);twinkle(0,0,15,w)}
   if(v===2){ray(x-20,y-9,x,y,3);ray(x,y,x-18,y+9,3)}
  });break
 case 9:
  if(v===1){each(8,(i,b)=>{c.rotate(b+u*2);ray(94-65*q,0,115-62*q,0,3)});light34(0,0,52*z,col)}
  else{c.rotate(angle);each(v?3:6,i=>{const x=29+((u*3+i*.34)%1)*65,y=(i-(v?1:2.5))*17
   if(v){c.translate(x,0);c.scale(.4,1);arc(43,0,TAU,col,5)}
   else{ray(x-20,y,x,y,4);stamp(x,y,.86)}
  })}
  break
 case 10:
  each(v===1?4:7,(i,b)=>{const d=i%2?1:-1,x=v===1?d*45:Math.cos(b)*r,y=v===1?40-i*32:Math.sin(b)*28
   if(v!==1){c.beginPath();c.moveTo(0,22);c.quadraticCurveTo(x*.8,42,x*q,y-32*q);c.strokeStyle='#41793c';c.lineWidth=4;c.stroke()}
   stamp(x*q,y-32*q,z*1.2,d*.46)
  });break
 case 11:
  each(8,(i,b)=>{const x=Math.cos(b)*r,y=Math.sin(b)*36
   if(!v){c.translate((i-3.5)*22,((u+i*.31)%1)*148-111);c.scale(.3+.7*Math.abs(Math.cos(u*12+i)),1);jewel(0,0,9,'#fff397','#e58a19')}
   if(v===1){c.rotate(b+u*2);arc(r,b*.01,.58,i%2?'#ff6278':'#58cbff',6);twinkle(r,0,5,w)}
   if(v===2){c.translate(x,y-58*q);dot(0,0,10*z,col+'86');arc(10*z,0,TAU,w,1.5);twinkle(-4,-3,3,w)}
  });break
 }
 c.restore()
}
module.exports=s=>{
 const a='if(f.mine&&!danger&&!quiet34()&&!(id===6&&(k===0||k===3)))aura34(id,k,u,col,angle)'
 if(s.split(a).length!==2)throw Error('cast11')
 return s.replace('function cast11(',signature38.toString()+'\nfunction cast11(').replace(a,`if(f.mine&&!danger&&!quiet34()){
 if(ult)signature38(id,u,angle,col,f.X-X,f.Y-Y)
 else if(!(id===6&&k===0))aura34(id,k,u,col,angle)
 }`)
}
