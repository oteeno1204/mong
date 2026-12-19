const fs=require('node:fs')
const data=Buffer.concat(Array.from({length:15},(_,i)=>fs.readFileSync('client/'+String(i).padStart(2,'0'))))
if(require('node:crypto').createHash('sha256').update(data).digest('hex')!=='a8345323a51e1696c4db1741a35f5f8cfa75238917f45ae84111fd81abc48c3b')throw Error('Client checksum mismatch')
fs.writeFileSync('Mongle-2.5D-v23.html',data)
