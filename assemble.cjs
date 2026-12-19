const fs=require('node:fs')
const data=Buffer.concat(Array.from({length:15},(_,i)=>fs.readFileSync('client/'+String(i).padStart(2,'0'))))
if(require('node:crypto').createHash('sha256').update(data).digest('hex')!=='a8345323a51e1696c4db1741a35f5f8cfa75238917f45ae84111fd81abc48c3b')throw Error('Client checksum mismatch')
fs.writeFileSync('Mongle-2.5D-v23.html',data)
// Apply the same balance rules to the local simulator and authoritative server.
for(const path of ['Mongle-2.5D-v23.html','game.cjs']){
 let src=fs.readFileSync(path,'utf8')
 if(src.includes('function rate(q=0)'))continue
 function change(from,to){
  if(src.split(from).length!==2)throw Error('Balance source mismatch: '+from)
  src=src.replace(from,to)
 }
 change('spawn(a,30)','spawn(a,20)')
 change('Math.round(base*[420,650,1100,2500][g]/240)','Math.round(1.30*Math.round(base*[420,650,1100,2500][g]/240))')
 change('h.hp-=1.07*1.15*','h.hp-=1.30*1.07*1.15*')
 change('function rate(){return [4,5,8,11,14,17,20,23,26,29,32,35][Math.floor(t/60)]||38+5*(Math.floor(t/60)-12)}',`function rate(q=0){
 const minute=Math.floor(t/60)
 const base=[5,7,10,14,18,21,25,29,33,36,40,44][minute]??48+6*(minute-12)
 return base
}`)
 change('dt*rate()','dt*rate(a.q)')
 if(path.endsWith('.html')){
  change("초당 '+rate()","초당 '+rate(a.q)")
  change('2.5D · 23</title>','2.5D · 23.2</title>')
 }
 fs.writeFileSync(path,src)
}

require('./upgrade.cjs')
require('./motion.cjs')
require('./herd.cjs')
require('./market.cjs')
require('./hud.cjs')
require('./grove.cjs')
require('./lobby.cjs')
require('./round.cjs')
require('./profile.cjs')
require('./boss.cjs')
require('./loot.cjs')
require('./passive.cjs')
require('./balance.cjs')
require('./patterns.cjs')
require('./flair.cjs')
require('./gear.cjs')
require('./relics.cjs')
require('./events.cjs')
require('./awaken.cjs')
require('./curses.cjs')
require('./results.cjs')
require('./meadow.cjs')
require('./motion46.cjs')
require('./herd47.cjs')
require('./village48.cjs')
require('./garden49.cjs')
require('./hud50.cjs')
require('./lobby51.cjs')
require('./random52.cjs')
require('./skills53.cjs')
require('./build54.cjs')
