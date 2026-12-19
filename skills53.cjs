const fs=require('node:fs'),book=require('./styles53.cjs'),shared='const book53='+JSON.stringify(book)+'\n'+fs.readFileSync('combat53.js','utf8')+'\n',visual=fs.readFileSync('visual53.js','utf8')
for(const file of ['game.cjs','Mongle-2.5D-v23.html']){
 let s=fs.readFileSync(file,'utf8')
 if(s.includes('const book53='))continue
 const local=file.endsWith('.html')
 function edit(a,b){if(!a||s.split(a).length!==2)throw Error(a.slice(0,100));s=s.replace(a,()=>b)}
 function cut(a,b,v){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);edit(s.slice(i,j),v)}
 edit('function titleOf(id,k){return k?kits[id][k-1][0]:spells[id]}',shared+'function titleOf(id,k){return book53[id][k].name}')
 edit('let i=h.i,m=manual||nearest(h,a.m),cost=', 'let i=h.i,m=pick53(h,a,k,manual),cost=')
 cut(',r=[110,145,180,230][k],o=i===0?h:m','function near(j)','\nperform53(h,a,k,m,v)\n}\n')
 cut('if(h.spirit>t&&m&&dist<250','\n','')
 edit('let grid=new Map()','for(const h of a.h)tick53(h,a,dt)\nlet grid=new Map()')
 edit('if(D<58&&m.aa<=t){m.aa=t+2;', 'if(D<58&&m.aa<=t){m.aa=t+2;if(h.counter53>t&&t>=h.retal53){h.retal53=t+.18;trace53(h,h,m);hit(a,h,m,h.power53*2.7);if(m.hp<=0)continue}')
 edit('h.deaths++;h.fell=t','h.deaths++;h.pets53=[];h.zones53=[];h.fell=t')
 edit('){cast(h,k,a);break}','&&pick53(h,a,k)){cast(h,k,a);break}')
 if(local){
 edit('2.5D · 52</title>','2.5D · 53</title>')
 edit("sendMove('cast',k,manual);return}", "if(!pick53(p,teams[0],k,manual)){say('사거리 안에 대상이 없어요');return}sendMove('cast',k,manual);return}")
 cut('function preview(){','function cast(h,k,a,manual)',visual+'\n')
 cut(' if(h.spirit>t){let u=x+33','\n','')
 edit('sanctuary();pulse33(a,false)','sanctuary();effects53(a,false);pulse33(a,false)')
 edit('for(let m of ranked.sort(', 'effects53(a,true);for(let m of ranked.sort(')
 edit(' accent25(f,u,q,L)\n if(k<0){c.restore();return}',' if(k<0){accent25(f,u,q,L);c.restore();return}')
 cut(' let local=k<0||id===1','let pops=[]',' c.restore()\n}\n')
 edit("let key=f.k>0?kits[f.hero][f.k-1][1]:''","let key=f.k>=0?book53[f.hero][f.k].fx:''")
 cut(' let k=focusSkill,desc=k?hints'," label(heroes[id]+'  ·  '+shape",' let k=focusSkill,desc=book53[id][k].desc,shape=scope53(book53[id][k].type)\n')
 cut(' let effect=focusSkill===4?describe35',' if(focusSkill===4){let [,cond,buff]'," let effect=focusSkill===4?'':book53[h][focusSkill].desc\n")
 }
 fs.writeFileSync(file,s)
}
