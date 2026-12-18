const {buildSync}=require('esbuild'),assert=require('node:assert/strict')
const src=buildSync({stdin:{contents:"export * from './flame';export * from './upgrades';export * from './damage'",resolveDir:__dirname+'/src'},format:'cjs',bundle:true,write:false,platform:'node',external:['three']}).outputFiles[0].text
const m={exports:{}}
new Function('module','require',src)(m,require)
const {initProgress,offers,award,upgrade,automatic,damageAmount}=m.exports
const {Vector3}=require('three')
for(const combat of [false,true]){
 const run={}
 initProgress(run,combat)
 assert.equal(award(run,{kind:'차량'}),10)
 for(let level=0;level<100;level++){
  const cards=offers(run)
  assert.equal(new Set(cards.map(c=>c.key)).size,3)
  if(level<3)assert(cards.some(c=>c.label==='자동 무기 해금'))
  if(!combat)assert(cards.every(c=>!['repair','armor'].includes(c.key)))
  const card=cards.find(c=>c.label==='자동 무기 해금')||cards[0]
  upgrade(run,card.key)
  assert(run.hp<=run.maxHp)
 }
 for(const name of ['laser','arc','nova','missile','stomp','gun','flame'])assert.equal(run.ranks[name],5)
 assert(run.stompTime<5&&run.missileTime<2.5)
 if(combat){
  run.hp=2
  assert(offers(run).some(c=>c.key==='repair'))
  upgrade(run,'repair');assert.equal(run.hp,62)
  const max=run.maxHp;upgrade(run,'armor');assert.equal(run.maxHp,max+25)
 }
}
for(const key of ['laser','arc','nova']){
 const run={time:0,x:0,z:0,yaw:0,city:{nearby:()=>[],trace:()=>({})}}
 initProgress(run,true)
 const v=new Vector3(0,8,0),fx={beam(){},puff(){},ring(){}}
 for(let i=1;i<=4;i++)run.enemies.push({enemy:true,max:12,x:i,z:0,radius:2,mesh:{position:new Vector3(i,2,0)}})
 let hits=0,damage=0
 const hit=(o,n)=>{hits++;damage+=damageAmount(o,n,run.ranks)}
 automatic(run,.1,fx,hit,v);assert.equal(hits,0)
 assert.equal(run.callouts.length,0)
 upgrade(run,key);automatic(run,.1,fx,hit,v)
 assert.equal(hits,{laser:1,arc:3,nova:4}[key])
 assert.deepEqual(run.callouts.map(p=>[p.key,p.side]),[[key,1]])
 const before=damage
 run.time+=.1
 automatic(run,.1,fx,hit,v);assert.equal(damage,before)
 assert.equal(run.callouts.length,1)
 run.time+=8
 run.yaw=Math.PI
 upgrade(run,key);damage=0;automatic(run,8,fx,hit,v);assert(damage>before)
 assert.deepEqual(run.callouts.map(p=>[p.key,p.side]),[[key,-1]])
 run.callouts=[];run.time+=8
 run.city.trace=()=>({obj:{}})
 if(key!=='nova'){
  automatic(run,8,fx,hit,v)
  assert.equal(run.callouts.length,0)
 }
 run.enemies=[]
 automatic(run,8,fx,hit,v)
 assert.equal(run.callouts.length,0)
}
console.log('Checked both modes, 100 card draws per mode, repairs, cooldowns, and all automatic weapons.')

for(const max of [9,12,18,45]){
 const target={enemy:true,max}
 const first={flame:1.1,gun:1,laser:2.5,stomp:4,missile:5,splash:3,ram:4,nova:3,arc:2}
 for(const [weapon,amount] of Object.entries(first)){
  for(let level=1;level<=5;level++)for(const power of [0,1,5,100]){
   const ranks={power,missile:level,[weapon]:level}
   const dealt=damageAmount(target,weapon,ranks)
   if(level===1&&!power)assert.equal(dealt,amount)
   assert(dealt>0&&dealt<max,weapon+' should not one-shot a fresh vehicle')
   if(['laser','arc','nova'].includes(weapon))assert(dealt*2<max)
  }
 }
}
for(const [key,base,step] of [['flame',1.6,.55],['gun',1,1],['laser',7,4],['missile',19,5],['splash',12,4],['stomp',20,4],['arc',6,2],['nova',11,4]]){
 for(let i=1;i<=5;i++)assert.equal(damageAmount({},key,{[key]:i,missile:i,power:0}),base+step*(i-1))
}
console.log('Checked armour caps for ranks 1-5 with power boosts, plus unchanged city damage.')
for(const mode of [false,true]){
 const s={}
 initProgress(s,mode)
 s.level=2
 assert.deepEqual(offers(s).map(x=>x.key).filter(k=>['barrels','salvo'].includes(k)),['barrels','salvo'])
 for(const key of ['barrels','salvo','echo']){
  for(let i=0;i<3;i++)upgrade(s,key)
  for(let i=0;i<10;i++)assert(!offers(s).some(x=>x.key===key))
 }
 for(const max of [9,12]){
  const enemy={enemy:true,max}
  for(const rank of [1,2,3,4,5]){
   const ranks={power:10,gun:rank,missile:rank,stomp:rank}
   assert(damageAmount(enemy,'gun',ranks)*(1+.38*3)<max)
   assert(damageAmount(enemy,'missile',ranks)*(1+.05*6)<max)
   assert(damageAmount(enemy,'stomp',ranks)*1.6<max)
  }
 }
}
console.log('Weapon modifications, level limits and full-volley caps passed.')

const {flamethrower,flameRange}=m.exports
assert.equal(flameRange(1),45);assert.equal(flameRange(5),65)
for(const fps of [20,30,60,120]){
 const wall={},tank={enemy:true},origin=new Vector3(),dir=new Vector3(0,0,-1)
 const state={yaw:0,impact:{kick(){}},city:{trace(o,d,r){
  const distance=-20/d.z
  return distance<r?{obj:wall,dist:distance,point:d.clone().multiplyScalar(distance)}:{dist:r}
 }},army:{trace(o,d,hit){return hit.dist>30?{obj:tank,dist:30}:hit}}}
 initProgress(state,true)
 const fire=flamethrower(),hit=state.city.trace(origin,dir,45)
 let count=0
 const tick=held=>fire.tick(state,1/fps,held,origin,dir,hit,(o,weapon)=>{
  assert.equal(o,wall);assert.equal(weapon,'flame');count++
 },{puff(){},hiss(){}})
 for(let i=0;i<3*fps;i++)tick(true)
 assert.equal(count,25);assert(fire.cooling)
 for(let i=0;i<2.4*fps;i++)tick(false)
 assert.equal(count,25);assert(!fire.cooling&&!fire.active&&!fire.heat)
 tick(true);assert.equal(count,26)
}
console.log('Flame reached the wall once per pulse, shielded the tank and cooled at all frame rates.')
