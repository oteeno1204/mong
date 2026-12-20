function visuals23(){
function action23(id,u,prep){
 const pose=pose19(id,u,prep)
 if(prep)return pose
 const job=Math.floor(id/3),hand=id%3===1?-1:1
 const beat=(start,end)=>Math.sin(Math.PI*cap((u-start)/(end-start),0,1))**2
 const push=beat(.05,.58),recover=beat(.36,.94),hang=beat(.04,.96)
 let x=0,y=0,r=0
 switch(job){
 case 0:x=6*push-2*recover;r=.09*push-.08*recover;break
 case 1:x=-6*push+2*recover;y=3*recover;r=-.07*push;break
 case 2:y=8*hang;r=-.1*push+.06*recover;break
 case 3:x=4*push;y=-4*push;r=.07*push;break
 case 4:x=10*beat(0,.44)-4*recover;y=4*recover;r=.14*push;break
 case 5:y=4*hang;r=hand*.12*(push-recover);break
 case 6:y=6*beat(0,.34)-5*beat(.34,.66);r=-.15*beat(0,.32)+.14*beat(.29,.69);break
 case 7:y=6*recover;r=-.12*hang;break
 case 8:x=-8*beat(0,.35);r=-.14*beat(0,.35)+.05*recover;break
 case 9:x=5*push+8*beat(.38,.78);r=.1*push+.12*beat(.38,.78);break
 case 10:y=5*hang;x=4*push;r=.08*hand*recover;break
 case 11:r=-.13*beat(0,.27)+.11*push;y=4*push;break
 }
 pose.reach+=x;pose.lift+=y;pose.tilt+=r
 return pose
}
function seal23(id,k,u,col,angle){
 if(u<=0||u>=.88)return
 const j=Math.floor(id/3),v=u/.88,q=1-(1-v)**3,ult=k===3
 const n=ult?5:3,R=(ult?75:49)*(.62+.38*q),white='#fffcd6'
 const sign=id%3===1?-1:1,spin=sign*(v*1.9+k*.78)
 const icon=art11[id].icon
 c.save();c.globalAlpha*=Math.min(1,v*9,(1-v)*2)
 const ray=(x,y,X,Y,w)=>{stroke(x,y,X,Y,col,w);stroke(x,y,X,Y,white,w*.36)}
 const mark=(x,y,a=0,s=.6)=>glyph11(icon,x,y,s,a,col)
 switch(j){
 case 0:
 c.rotate(angle);c.scale(1,sign)
 for(let i=0;i<(ult?3:2);i++){
 const a=-2.4+q*2.9-i*.49,r=R-i*8
 slash19(r,a-1.9,2,col,10);slash19(r-1,a-1.7,1.8,white,3)
 twinkle(r*Math.cos(a),r*Math.sin(a),5,white)}
 break
 case 1:
 c.rotate(angle)
 for(let i=0;i<n;i++){
 c.save();c.rotate((i-(n-1)/2)*.3)
 const x=R*(.68+.62*q)
 ray(x-21,0,x,0,4);for(let d of [-1,1])ray(x-7,d*5,x,0,3)
 c.restore()}
 break
 case 2:
 for(let i=0;i<n;i++){
 const a=i*TAU/n+spin
 slash19(R,a-.86,.86,col,6);mark(R*Math.cos(a),R*Math.sin(a),a+.8,.72)}
 break
 case 3:
 c.rotate(angle)
 for(let i=-2;i<=2;i++){
 const a=i*.45,r=R+(1-q)*14
 arc(r,a-.19,a+.19,col,7);arc(r+2,a-.19,a+.19,white,2)
 if(i%2===0)mark(r*Math.cos(a),r*Math.sin(a),-angle,.82)}
 break
 case 4:
 c.rotate(angle)
 for(let d of [-1,1]){
 c.save();c.translate(R*.68,0);c.rotate(d*.94)
 ray(-25*q,-2,27*q,2,5);mark(29*q,2,1.57,.6);c.restore()}
 break
 case 5:
 for(let i=0;i<n;i++){
 const a=i*TAU/n+k*.6,x=R*Math.cos(a),y=R*.58*Math.sin(a)+14
 c.save();c.translate(x,y);c.scale(1,.41);arc(13*q,0,TAU,col,4);arc(10*q,0,TAU,white,2);c.restore()
 mark(x,y-24*q,0,.85*q)}
 break
 case 6:
 c.rotate(angle)
 for(let i=0;i<n;i++){
 c.save();c.rotate((i-(n-1)/2)*.44)
 const x=R*.54
 ray(x,0,x+q*13,-7,5);ray(x+q*13,-7,x+q*30,4,4)
 dot(x+q*35,4,3,col);c.restore()}
 break
 case 7:
 for(let i=0;i<n;i++){
 const x=(i-(n-1)/2)*25,y=-R*q+10*Math.sin(i+spin)
 c.beginPath();c.moveTo(x,14);c.quadraticCurveTo(x+21,y+21,x,y)
 c.lineWidth=3;c.strokeStyle=col;c.stroke();mark(x,y,.2*Math.sin(i+spin),.76)}
 break
 case 8:
 c.rotate(angle)
 for(let i=0;i<4;i++){
 c.rotate(TAU/4);arc(R,-.27,.27,col,4);ray(R-8,0,R+9,0,3)}
 for(let i=0;i<n;i++){const x=R*.72+i*5,y=12*q+i*6-31*Math.sin(v*Math.PI);mark(x,y,i+v*7,.47)}
 break
 case 9:
 c.rotate(angle)
 for(let i=0;i<n;i++){
 const b=cap(v*2-i/n,0,1),x=R*(.54+.62*b),y=(i-(n-1)/2)*13
 if(b>0&&b<1){ray(x-12,y,x,y,4);mark(x,y,1.5,.7)}}
 break
 case 10:
 for(let d of [-1,1]){
 c.beginPath();c.moveTo(d*16,23);c.quadraticCurveTo(d*R,21,d*R*.79,23-R*q);c.strokeStyle='#368049';c.lineWidth=3;c.stroke()
 for(let i=1;i<=3;i++){const b=i/3;mark(d*(16+(R*.79-16)*b*(2-b)),23-b*b*R*q,d*b,.65*q)}}
 break
 case 11:
 for(let i=0;i<n+1;i++){
 const x=R*Math.cos(i*2.4+k),y=20-q*(32+(i%3)*19),r=4+i%3*3
 arcAt(x,y,r);if(i%2===0)mark(x,y,spin,.52)
 }
 break
 }
 function arcAt(x,y,r){c.save();c.translate(x,y);arc(r,0,TAU,col,2);dot(-r*.4,-r*.4,1.7,white);c.restore()}
 c.restore()
}
}
module.exports=s=>{
 const code=visuals23.toString()
 function change(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const start=s.indexOf('function signature19('),end=s.indexOf('function beat12(',start)
 if(start<0||end<start)throw Error('signature')
 s=s.slice(0,start)+code.slice(code.indexOf('{')+1,-1)+s.slice(end)
 change('attack?pose19(h.id,s,b12.prep)','attack?action23(h.id,s,b12.prep)')
 change('signature19(id,k,u,col)','seal23(id,k,u,col,angle)')
 change('if(ult){c.save();c.scale(1,.64);for(let i=0;i<3;i++)arc(42+28*q','if(ult&&(!f.mine||danger)){c.save();c.scale(1,.64);for(let i=0;i<3;i++)arc(42+28*q')
 return s
}
