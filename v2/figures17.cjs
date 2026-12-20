const fs=require('fs')
module.exports=function figures17(s){
 const data=fs.readFileSync(__dirname+'/trio17.b64','utf8').trim()
 function edit(find,to){
  if(s.split(find).length!==2)throw Error(find)
  s=s.replace(find,()=>to)
 }
 edit('const minis=[]',`const minis=[]
const trio17=new Image()
trio17.src='data:image/webp;base64,${data}'
const featured17=id=>id===0||id===3||id===6`)
 edit('function battleFig(id){',`function battleFig(id){
 if(featured17(id)&&trio17.width===768){
  return {sprite:trio17,L:id/3*256,top:0,W:256,H:300}
 }`)
 edit('Promise.all([village.decode()', 'Promise.all([trio17.decode().catch(()=>{}),village.decode()')
 edit('[30,-42],[31,-21],[22,11],[32,-9]', '[38,-37],[31,-21],[22,11],[39,-10]')
 edit('[27,-25],[23,-15]', '[28,-21],[23,-15]')
 // The new figures already carry a weapon. Keep the attack trail and contact spark.
 edit('hand12(h,b12,dir,X,Y)','if(!featured17(h.id)||!trio17.width)hand12(h,b12,dir,X,Y)')
 edit("dot(x,y,r,jobColors[Math.floor(id/3)]+'88')","dot(x,y,r,(id===6?'#44dffe':jobColors[Math.floor(id/3)])+'88')")
 edit("hue=jobColors[j],ivory=", "hue=h.id===6?'#42dffa':jobColors[j],ivory=")
 edit("col=hues53[o.kind]||color","col=hues53[o.kind]||(id===6?'#42dffa':color)")
 return s
}
