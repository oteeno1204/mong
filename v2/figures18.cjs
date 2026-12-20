const fs=require('fs')
module.exports=function figures18(s){
 const pages=Array.from({length:11},(_,i)=>fs.readFileSync(__dirname+'/crew18-'+i+'.b64','utf8').trim())
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 edit('function battleFig(id){',`const pages18=${JSON.stringify(pages)}.map(data=>{
 const img=new Image();img.src='data:image/webp;base64,'+data;return img
})
function index18(id){return id<3?id-1:id<6?id-2:id-3}
function ready18(id){
 return featured17(id)?trio17.width===768:pages18[Math.floor(index18(id)/3)]?.width===720
}
function battleFig(id){
 if(!featured17(id)&&ready18(id)){
  const n=index18(id)
  return {sprite:pages18[Math.floor(n/3)],L:n%3*240,top:0,W:240,H:240}
 }`)
 edit('Promise.all([trio17.decode()', 'Promise.all([...pages18.map(o=>o.decode().catch(()=>{})),trio17.decode()')
 edit('if(!featured17(h.id)||!trio17.width)hand12','if(!ready18(h.id))hand12')
 const a=s.indexOf('const tips46=[')
 edit(s.slice(a,s.indexOf('const pose46=',a)),`const tips46=[
 [38,-37],[36,-24],[34,-39],[39,-10],[41,-4],[41,-2],
 [28,-21],[30,-31],[35,-42],[34,-40],[29,-31],[39,-40],
 [37,-18],[30,-28],[34,13],[31,-42],[31,-25],[27,-25],
 [26,-19],[31,-25],[25,-30],[25,-30],[22,-2],[31,7],
 [39,-14],[32,-17],[37,-28],[30,-4],[23,-1],[30,-25],
 [32,-25],[31,-2],[30,-27],[30,-14],[36,-22],[30,-3]
]
`)
 return s
}
