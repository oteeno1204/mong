const fs=require('fs')
function motionFrames33(){
const contact33=[.34,.31,.4,.42,.32,.41,.5,.4,.29,.32,.45,.38]
function select33(h,beat,stride,step,recoil){
 const at=contact33[Math.floor(h.id/3)],u=beat.u
 if(beat.active&&!beat.prep&&u>=at-.16&&u<at+.36)return 2
 if(recoil>.27)return 3
 if(beat.active)return 0
 return stride>.28&&Math.abs(Math.sin(step))>.58?1:0
}
function sprite33(id,state){
 const sheet=atlas33[(state-1)*3+Math.floor(id/12)]
 if(!sheet||sheet.naturalWidth!==396)return battleFig(id)
 return {sprite:sheet,L:id%3*132,top:Math.floor(id%12/3)*132,W:132,H:132}
}
}
module.exports=s=>{
 const files=fs.readdirSync(__dirname).filter(n=>/^anim33-\d+-\d+$/.test(n)).sort()
 const frames=Array.from({length:9},(_,n)=>files.filter(x=>x.startsWith('anim33-'+n+'-')).map(x=>fs.readFileSync(__dirname+'/'+x,'utf8').trim()).join(''))
 if(frames.some(x=>!x.startsWith('UklGR')||x.length%4))throw Error('animation atlas')
 function edit(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
 const src=motionFrames33.toString()
 edit('const rims45=[]',"const atlas33="+JSON.stringify(frames)+".map(data=>{const img=new Image();img.src='data:image/webp;base64,'+data;return img})\n"+src.slice(src.indexOf('{')+1,-1)+'\nconst rims45=[]')
 edit('Promise.all([skillArt22.decode()', 'Promise.all([...atlas33.map(img=>img.decode()),skillArt22.decode()')
 edit('phase=-1,mine=false){\n let {sprite,L,top,W,H}=battleFig(id),unit=size/', 'phase=-1,mine=false,state=0){\n const key33=id+36*state\n let {sprite,L,top,W,H}=state?sprite33(id,state):battleFig(id),unit=size/')
 edit('if(mine)c.drawImage(rim45(id,','if(mine)c.drawImage(rim45(key33,')
 edit("cel30('hero'+id,sprite","cel30('hero'+key33,sprite")
 edit('if(mine||phase>=0)shine46','if(!state&&(mine||phase>=0))shine46')
 edit('const contact=[.34,.31,.4,.42,.32,.41,.5,.4,.29,.32,.45,.38][j]', 'const contact=contact33[j]')
 edit('actor(h.id,0,0,size,flip,stride*Math.cos(step),attack?s:-1,h===p)', 'const state33=select33(h,b12,stride,step,recoil)\n actor(h.id,0,0,size,flip,stride*Math.cos(step),attack?s:-1,h===p,state33)')
 return s
}
