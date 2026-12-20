const fs=require('fs')
module.exports=s=>{
 const assets=Array.from({length:9},(_,i)=>Array.from({length:i===8?5:1},(_,n)=>fs.readFileSync(__dirname+'/folk32-'+i+'-'+n,'utf8').trim()).join(''))
 if(assets.some(d=>!d.startsWith('UklGR')||d.length%4))throw Error('Invalid image data')
 const start=s.indexOf('const figures=['),end=s.indexOf('].map(data=>',start)
 if(start<0||end<start||!s.includes('village.src="data:image/webp;base64,'))throw Error('Image loader mismatch')
 return (s.slice(0,start)+'const figures='+JSON.stringify(assets.slice(0,8))+s.slice(end+1)).replace(/village.src="data:image\/webp;base64,[^"]+"/,'village.src="data:image/webp;base64,'+assets[8]+'"')
}
