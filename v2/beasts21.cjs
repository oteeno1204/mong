const fs=require('fs')
function poses21(){
function figure(side,g,x,y,w,pose=0){
 const i=side*4+g+pose*8
 if(!skins[i]){
  const v=document.createElement('canvas');v.width=v.height=192
  v.getContext('2d').drawImage(figures[side*4+g],192*pose,0,192,192,0,0,192,192)
  skins[i]=v
 }
 c.drawImage(skins[i],x-w/2,y-w/2,w,w)
}
function stride21(bunny,w,run,active,age){
 if(active){
  if(age<.18||age>=.68&&age<.85)return 1
  return age<.68?2:0
 }
 if(!run)return 0
 const cycle=((w/TAU)%1+1)%1
 if(bunny)return cycle<.48?2:cycle<.61||cycle>.83?1:0
 return cycle<.18||cycle>.78?1:cycle<.58?2:0
}
function dust21(x,y,width,u,bunny){
 if(u<=0||u>=1||teams[0].m.length>125||teams[0].mark33)return
 c.save();c.globalAlpha*=.63*(1-u)
 for(let j of [-1,1]){
  const X=x+j*width*(.23+.31*u),Y=y+width*.38-u*5
  dot(X,Y,1+width*.046,bunny?'#fff7dc':'#f2cc84')
  dot(X+j*3,Y-3,1.2,'#fff7dc')
 }
 c.restore()
}
}
module.exports=s=>{
 const pages=Array.from({length:8},(_,i)=>fs.readFileSync(__dirname+'/beasts21-'+i+'.b64','utf8').trim())
 function cut(a,b,next){
  const i=s.indexOf(a),j=s.indexOf(b,i+1)
  if(i<0||j<=i)throw Error(a)
  s=s.slice(0,i)+next+'\n'+s.slice(j)
 }
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const code=poses21.toString()
 cut('const figures=[new Image','const scales=[1,1.3',`const figures=${JSON.stringify(pages)}.map(data=>{const img=new Image();img.src='data:image/webp;base64,'+data;return img})`)
 cut('function figure(side,g,x,y,w){','function creature(',code.slice(code.indexOf('{')+1,-1))
 edit('function creature(side,g,x,y,w){','function creature(side,g,x,y,w,pose=0){')
 edit(' figure(side,g,x,y,w)',' figure(side,g,x,y,w,pose)')
 edit('function glint12(m,w,age){','function glint12(m,w,age,pose){')
 edit('const i=m.side*4+m.g,v=skins[i]','const i=m.side*4+m.g+8*pose,v=skins[i]')
 edit('const w=(m.gait||0)*(bunny?1.32:1.08)/Math.sqrt(k)+m.r','const w=(m.gait||0)*(bunny?1.16:1.35)/Math.sqrt(k)+(m.r||0)')
 edit('const breath=m.lock>t?0:Math.sin(t*3+m.r)',`const breath=m.lock>t?0:Math.sin(t*3+(m.r||0))
 const pose=stride21(bunny,w,run,active,age)
 if(active) dust21(x+dx,y+dy,size*.73*k,(age-.65)/.33,bunny)
 else if(run&&bunny&&beat<0&&Math.cos(w)<0)dust21(x,y,size*.73*k,-beat*1.6,true)`)
 edit('hop*(bunny?11:4)','hop*(bunny?12:2.6)')
 edit('creature(m.side,m.g,0,0,width47);glint12(m,width47,elapsed)','creature(m.side,m.g,0,0,width47,pose);glint12(m,width47,elapsed,pose)')
 return s
}
