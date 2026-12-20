const fs=require('fs')
module.exports=s=>{
 const rows=Array.from({length:12},(_,n)=>fs.readFileSync(__dirname+'/hero31-'+n,'utf8').trim())
 if(rows.some(r=>!r.startsWith('UklGR')||r.length%4))throw Error('Invalid hero atlas')
 const i=s.indexOf('trio17.src='),j=s.indexOf('const featured17=',i)
 const k=s.indexOf('const pages18=',j),l=s.indexOf('.map(data=>{',k)
 if(i<0||j<i||k<j||l<k)throw Error('Hero loader mismatch')
 return s.slice(0,i)+"trio17.src='data:image/webp;base64,"+rows[0]+"'\n"+s.slice(j,k)+'const pages18='+JSON.stringify(rows.slice(1))+s.slice(l)
}
