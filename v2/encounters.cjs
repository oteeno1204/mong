// One attack telegraph per field. Children never advance the regular spawn counter.
function shared(){
function extras10(a,o,n){
 if(a.clock!=null||a.m.length+(a.pending10?.length||0)+n>160)return
 const list=a.pending10??=[]
 for(let i=0;i<n;i++){
  const r=Math.PI*2*i/n,H=Math.round(monsterHP(scale9(),0)*.38)
  list.push({g:0,side:a.side,x:cap(o.x+Math.cos(r)*34,45,1155),y:cap(o.y+Math.sin(r)*34,108,508),hp:H,H,r,aa:t+1.2,born:t,mini10:true})
 }
}
function flush10(a){
 if(!a.pending10?.length)return
 if(a.clock==null&&a.m.length+a.pending10.length<=160)a.m.push(...a.pending10)
 a.pending10.length=0
}
function block10(m,v){
 if(!(m.shell10>0&&t<m.end10))return v
 if(m.lock>t){m.shell10=0;return v}
 const absorb=Math.min(m.shell10,v*.6)
 m.shell10-=absorb
 return v-absorb
}
function route10(m,h){
 const dx=h.x-m.x,dy=h.y-m.y,L=Math.hypot(dx,dy)
 let ux=L?dx/L:m.x>600?-1:1,uy=L?dy/L:0
 const limit=Math.min(275,ux>0?(1164-m.x)/ux:ux<0?(36-m.x)/ux:Infinity,uy>0?(514-m.y)/uy:uy<0?(103-m.y)/uy:Infinity)
 return {sx:m.x,sy:m.y,x:m.x+ux*limit,y:m.y+uy*limit}
}
function inside10(h,o,pad=0){
 const x=o.x-o.sx,y=o.y-o.sy,f=cap(((h.x-o.sx)*x+(h.y-o.sy)*y)/(x*x+y*y||1),0,1)
 return Math.hypot(h.x-o.sx-f*x,h.y-o.sy-f*y)<=32+pad
}
function mark10(m,h){
 const n=m.boss33,kind=n%3===1?3:n%3===2?4:shape37(t,n/3)
 const loc=kind===3?route10(m,h):kind===4?{x:m.x,y:m.y}:{x:h.x,y:h.y}
 return {kind,...loc,at:t+wind33,id:n}
}
function rush10(a,m){
 const o=m.rush10
 if(m.hp<=0||m.lock>t){m.rush10=null;return false}
 const f=cap((t-o.start)/.36,0,1),sx=m.x,sy=m.y
 m.x=o.sx+(o.x-o.sx)*f;m.y=o.sy+(o.y-o.sy)*f;m.left=o.x<o.sx;m.run=t+.09
 for(const hero of a.h){
  if(hero.dead||hero.safe>t||o.seen.has(hero)||!inside10(hero,{sx,sy,x:m.x,y:m.y}))continue
  o.seen.add(hero);woundV(hero,guard40(hero)*hero.H*.14*100/(100+defV(hero)))
  hero.sting=t;hero.away=Math.atan2(hero.y-m.y,hero.x-m.x)
  if(hero===p)hurtEnd=t+.17
  fall33(a,hero)
 }
 if(f===1)m.rush10=null
 return true
}
}
function visuals(){
function warning10(o,front){
 const left=Math.max(0,o.at-t),u=cap(1-left/wind33,0,1)
 c.save()
 if(o.kind===3){
  const len=Math.hypot(o.x-o.sx,o.y-o.sy)
  c.translate(o.sx,o.sy);c.rotate(Math.atan2(o.y-o.sy,o.x-o.sx));c.lineCap='round'
  if(!front){
   stroke(0,0,len,0,'#9b123e99',64);stroke(0,0,len*u,0,'#ff5938aa',61)
  }else{
   for(const sign of [-1,1])stroke(0,sign*32,len,sign*32,'#ffda84',3)
   for(let x=10+22*u;x<len;x+=35)for(const sign of [-1,1])stroke(x-10,sign*10,x,0,'#fff5ce',4)
  }
 }else{
  c.translate(o.x,o.y)
  if(!front)dot(0,0,52,'#5624b578')
  arc(51,-Math.PI/2,-Math.PI/2+u*TAU,'#e8bcff',5)
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);twinkle(43,0,8,'#fff3b9')}
 }
 c.restore()
 if(front&&!p.dead&&(o.kind===4||inside10(p,o,12))){
  c.save();c.setTransform(1.5,0,0,1.5,0,0);box(410,145,380,47,o.kind===3?'#a32239':'#683895',19)
  label((o.kind===3?'돌진 · 옆으로 피하기':'부하 소환 · 빙결로 차단')+'  '+(Math.ceil(left*10)/10).toFixed(1)+'초',600,168,21,'#fff7cf');c.restore()
 }
}
function badge10(m,x,y){
 if(m.shell10>0&&m.end10>t){
  c.save();c.translate(x,y);dot(0,0,36,'#69dfff33');arc(36,0,TAU,'#bdfaff',2)
  arc(36,-Math.PI/2,-Math.PI/2+TAU*m.shell10/(m.H*.2),'#42c9ff',5);c.restore()
 }else if(m.split10&&!(m.lock>t)){
  for(const i of [-1,1]){dot(x+i*15,y-26,5,'#904022');dot(x+i*15,y-26,3.6,'#ffe37f')}
 }
}
}
module.exports=function encounters(s,client){
 const body=f=>f.toString().slice(f.toString().indexOf('{')+1,-1)
 function patch(x,y){if(s.split(x).length!==2)throw Error(x);s=s.replace(x,()=>y)}
 patch('function threat37(h,m,pad=0){',body(shared)+'\nfunction threat37(h,m,pad=0){\n if(m.kind===4)return false;if(m.kind===3)return inside10(h,m,pad)')
 patch('a.m.push({g,side:a.side,x:45','a.m.push({g,...(g===1&&a.serial%48===0?{split10:true}:g===2?{shell10:H*.2,end10:t+4}:{}),side:a.side,x:45')
 patch('h.damage+=Math.min(m.hp,dealt)','if(m.shell10)dealt=block10(m,dealt);h.damage+=Math.min(m.hp,dealt)')
 patch('slainV(a,h,m);h.kill++','if(m.split10&&!(m.lock>t))extras10(a,m,2);slainV(a,h,m);h.kill++')
 patch('a.m=a.m.filter(m=>m.hp>0)','a.m=a.m.filter(m=>m.hp>0);flush10(a)')
 patch('function slam33(a,m,h){','function slam33(a,m,h){\n if(m.rush10)return rush10(a,m)')
 patch('a.wave33={...mark,at:t}',`if(mark.kind===3){m.rush10={...mark,start:t,seen:new Set()};m.aa=t+1.25;return true}
  if(mark.kind===4){extras10(a,m,4);m.aa=t+1;return true}
  a.wave33={...mark,at:t}`)
 patch('a.mark33={kind:shape37(t,m.boss33),x:h.x,y:h.y,at:t+wind33,id:m.boss33}',`a.mark33=mark10(m,h)
  if(a.mark33.kind===4&&(a.m.length>156||a.clock!=null))a.mark33={kind:0,x:h.x,y:h.y,at:t+wind33,id:m.boss33}`)
 if(!client){
  patch('b.poleV||b.coinV>t?', 'b.split10||b.shell10>0&&b.end10>t||b.mini10?[b.gold41?1:0,b.iceV,b.toxV?.end,b.markV,b.linkV,b.bombV?.length,b.heldV,b.poleV,b.coinV,b.split10,b.shell10,b.end10,b.mini10]:b.poleV||b.coinV>t?')
 }else{
  patch('function pulse33(a,front){',body(visuals)+'\nfunction pulse33(a,front){\n if(a.mark33?.kind>=3)return warning10(a.mark33,front)')
  patch('heldV,poleV,coinV])=>({gold41,','heldV,poleV,coinV,split10,shell10,end10,mini10])=>({split10,shell10,end10,mini10,gold41,')
  patch('wool(m,x,y,s);c.restore();if(m.poleV)','wool(m,x,y,m.mini10?s*.7:s);c.restore();badge10(m,x,y);if(m.poleV)')
  patch("label('시작 체력  '+monsterHP(240,g),x,519,20)","label(['기본 근접 공격','금빛 두 점 · 빙결 처치로 분열 차단','푸른 보호막 · 빙결 후 타격으로 파괴','돌진 회피 · 소환 전 빙결'][g],x,502,15,ink);label('시작 체력  '+monsterHP(240,g),x,531,17)")
  const old=s.split('\n').find(l=>l.includes('12번째 정예'))
  patch(old," label('정예 12번째 · 거대 40번째 · 보스 120번째 우선   /   보스 경고 1.8초 · 돌진 → 소환 → 강타',600,625,18,mint)")
 }
 return s
}
