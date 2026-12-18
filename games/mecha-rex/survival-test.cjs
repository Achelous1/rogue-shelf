require('fs').mkdirSync('scratch',{recursive:true})
// Use the same game loop in a separate test bundle, advancing simulation time independently of GPU speed.
const {chromium}=require('playwright-core'),esbuild=require('esbuild'),fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('src/main.js','utf8').replace('s.aimPoint=sight.point',
 's.aimPoint=sight.point;s.shotTest={hit,sight,origin}')
const harness=`
window.sim={
 get state(){return state},
 get s(){return s},
 get town(){return town},
 get options(){return selection},
 get view(){return camera},
 get maxPitch(){return maxPitch(s.third)},
 get fx(){return effects},
 damage,upgrade,
 get drag(){return drag},
 snout(){
  render(performance.now())
  const point=new V(0,10,-8).project(camera)
  return {x:point.x,y:-point.y}
 },
 startDrag(){startAim({clientX:0,clientY:680,pointerId:9})},
 advance(){step(1/60)},
 enhance(){
  for(const key of ['barrels','salvo','missile'])while(s.ranks[key]<(key==='missile'?5:3))upgrade(s,key)
  rex.equip(s.ranks.barrels)
 },
 tick(n=1){
  for(let frame=0;frame<n&&state==='play';frame++)step(.05)
  drawScene()
  return {state,hp:s.hp,level:s.level,xp:s.xp,kills:s.kills,time:s.time,wave:s.wave,enemy:s.enemies.map(o=>[o.kind,o.hp,o.visible])}
 },
}
`
const script=esbuild.buildSync({stdin:{contents:src.replaceAll('requestAnimationFrame(render)','void 0')+harness,resolveDir:__dirname+'/src'},bundle:true,write:false}).outputFiles[0].text
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const mobile=['touch','hangar'].includes(process.argv[2])||(process.argv[2]==='callouts'&&process.argv[3]!=='desktop')
 const page=await b.newPage({hasTouch:mobile,viewport:mobile?{width:844,height:390}:{width:1280,height:720}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e)})
 page.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,500))})
 await page.route(/\/app\.js(?:\?.*)?$/,r=>r.fulfill({contentType:'application/javascript',body:script}))
 await page.goto('http://127.0.0.1:3031/mecha-rex.html')
 const click=id=>page.locator('#'+id).click()
 const shot=async name=>{await page.waitForTimeout(180);await page.screenshot({path:'scratch/'+name+'.jpg',quality:90})}
 const tick=n=>page.evaluate(n=>sim.tick(n),n)
 const waitPlay=()=>page.waitForFunction(()=>sim.state==='play')
 if(process.argv[2]==='hangar'){
  await click('view')
  await page.locator('#hangar').waitFor()
  const session=await page.context().newCDPSession(page)
  const touch=(type,x,y)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y,id:1}]:[]})
  const snout=()=>page.evaluate(()=>sim.snout())
  for(const mode of ['mouse','touch']){
   const mouse=mode==='mouse'
   const move=async(x,y)=>{
    if(mouse)return page.mouse.move(x,y)
    await touch('touchMove',x,y)
    // Chromium can deliver touch moves on the next frame.
    await page.waitForFunction(([x,y])=>sim.drag?.x===x&&sim.drag.y===y,[x,y])
   }
   if(mouse){await move(400,180);await page.mouse.down()}
   else await touch('touchStart',400,180)
   const start=await snout()
   await move(460,180)
   const right=await snout()
   await move(460,226)
   const down=await snout()
   await move(400,226)
   const left=await snout()
   await move(400,180)
   const up=await snout()
   if(mouse)await page.mouse.up()
   else await touch('touchEnd')
   console.log(mode,{start,right,down,left,up})
   assert(right.x>start.x&&left.x<down.x)
   assert(down.y>right.y&&up.y<left.y)
   assert(Math.hypot(up.x-start.x,up.y-start.y)<.001)
  }
  await click('back');await page.locator('#menu').waitFor()
  assert.equal(errors.length,0)
  return
 }
 await click('start');await shot('selectmode')
 if(process.argv[2]==='callouts'){
  await click('free');await waitPlay()
  await tick(1)
  const fire=side=>page.evaluate(side=>{
   const {s,view}=sim
   s.xp=0;s.need=1000
   for(const key of ['laser','arc','nova']){
    s.ranks[key]=1;s.auto[key]=0
   }
   // A durable test target on the specified side of the pilot.
   const {x,z,yaw}=s,dx=Math.cos(yaw)*side*11-Math.sin(yaw)*15,dz=-Math.sin(yaw)*side*11-Math.cos(yaw)*15
   s.enemies=[{x:x+dx,z:z+dz,enemy:true,max:100,hp:100,radius:2,mesh:{position:view.position.clone().set(x+dx,10,z+dz)}}]
   sim.tick(3)
   return s.callouts
  },side)
  for(const [width,height,side] of [[1280,720,-1],[390,844,1],[844,390,-1],[667,375,1],[568,320,1]]){
   await page.setViewportSize({width,height})
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))))
   const pops=await fire(side)
   console.log(width,pops.map(p=>[p.name,p.side,p.slot]))
   assert.equal(pops.length,3)
   assert.equal(new Set(pops.map(p=>[p.side,p.slot].join())).size,3)
   assert(pops.every(p=>p.side===(p.key==='nova'?-side:side)))
   await shot('auto-'+width)
   await tick(14)
   assert.equal(await page.evaluate(()=>sim.s.callouts.length),0)
   if(width===1280)await page.keyboard.press('v')
  }
  assert.equal(errors.length,0)
  return
 }
 if(process.argv[2]==='flame'){
  await click('free');await waitPlay()
  const read=()=>page.evaluate(()=>{const {heat,cooling,active}=sim.s.flame;return {heat,cooling,active}})
  await page.keyboard.down('r');await tick(14)
  assert((await read()).active)
  await shot('flame-fps')
  await page.keyboard.press('v');await tick(12)
  await shot('flame-tps')
  await page.keyboard.up('r');await tick(2)
  const stopped=await read()
  assert(!stopped.active&&stopped.heat>0)
  await tick(51)
  assert.equal((await read()).heat,0)
  await page.keyboard.down('r');await tick(62)
  const hot=await read()
  assert(hot.cooling&&!hot.active)
  await shot('flame-hot')
  await page.keyboard.up('r');await tick(50)
  assert.equal((await read()).heat,0)
  await page.evaluate(()=>{
   const tower=sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75)
   Object.assign(sim.s,{x:5,z:6,pitch:.16,yaw:Math.atan2(5-tower.x,6-tower.z)})
  })
  await tick(1)
  const hp=()=>page.evaluate(()=>sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75).hp)
  const before=await hp()
  await page.keyboard.down('r');await tick(11)
  assert.equal(await hp(),before)
  assert(await page.evaluate(()=>sim.s.flame.outOfRange))
  await page.evaluate(()=>{
   const {s}=sim
   s.x-=Math.sin(s.yaw)*36;s.z-=Math.cos(s.yaw)*36
  })
  await tick(11)
  await shot('flame-wall')
  await page.keyboard.up('r')
  console.log('Tower HP',before,await hp())
  assert((await hp())<before)
  assert.equal(errors.length,0)
  return
 }
 if(process.argv[2]==='sensitivity'){
  const press=key=>page.keyboard.press(key)
  const values=()=>page.locator('#sensitivity output').allTextContents()
  const pause=async()=>{await press('p');await page.locator('#pausePanel').waitFor()}
  const enter=async()=>{await click('free');await waitPlay();await pause()}
  await enter()
  assert.deepEqual(await values(),['100%','100%'])
  for(const [id,steps] of [['aimX',10],['aimY',-8]]){
   await page.focus('#'+id)
   for(let i=0;i<Math.abs(steps);i++)await press(steps>0?'ArrowRight':'ArrowLeft')
  }
  assert.deepEqual(await values(),['150%','60%'])
  await shot('sensitivity')
  for(const [width,height] of [[844,390],[390,844],[667,375],[360,640],[1280,720]]){
   await page.setViewportSize({width,height})
   const layout=await page.locator('#pausePanel').evaluate(el=>[el.clientHeight,el.scrollHeight,el.clientWidth,el.scrollWidth,document.querySelector('#aimX').offsetWidth])
   console.log(width,height,layout)
   assert.equal(layout[0],layout[1]);assert.equal(layout[2],layout[3]);assert(layout[4]>100)
   if(width===844||width===390)await shot('sensitivity-'+width)
  }
  await page.waitForFunction(()=>!document.pointerLockElement)
  await click('resume');await waitPlay()
  for(const third of [false,true]){
   if(third)await press('v')
   const delta=await page.evaluate(()=>{
    const {s}=sim,{yaw,pitch}=s
    if(!document.pointerLockElement)sim.startDrag()
    window.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',pointerId:9,movementX:40,movementY:-40,clientX:40,clientY:640}))
    return [yaw-s.yaw,s.pitch-pitch,s.third]
   })
   console.log('mouse',delta)
   assert.equal(delta[2],third)
   assert(Math.abs(delta[0]-40*.00235*1.5)<1e-6)
   assert(Math.abs(delta[1]-40*.00235*.6)<1e-6)
  }
  await pause()
  await page.reload();await click('start');await enter()
  assert.deepEqual(await values(),['150%','60%'])
  await click('resetAim')
  assert.deepEqual(await values(),['100%','100%'])
  await page.reload();await click('start');await enter()
  assert.deepEqual(await values(),['100%','100%'])
  assert.equal(errors.length,0)
  console.log('Axis scaling, persistence and reset passed.')
  return
 }
 if(process.argv[2]==='aim'){
  await click('free');await waitPlay()
  await page.keyboard.press('v')
  const results=await page.evaluate(()=>{
   const {s,view}=sim
   const direction=view.position.clone()
   const locked=!!document.pointerLockElement
   const stats=[]
   for(const third of [true,false]){
    s.third=third
    for(const yaw of [.373,1.67,3.38]){
     s.yaw=yaw;s.pitch=-1.28;s.clearance=undefined
     const previous=view.position.clone(),reference=previous.clone()
     let maxTravel=0,reversePixels=0
     let last,maxStep=0,maxPixel=0,backwards=0,blocked=0,offAxis=0,span=0
     if(!locked)sim.startDrag()
     let y=680
     for(let i=0;i<516;i++){
      const up=i<258
      const dy=up?-4:4
      y+=dy
      window.dispatchEvent(new PointerEvent('pointermove',{pointerId:9,pointerType:'mouse',movementY:dy,clientY:y}))
      // Measuring rotation alone misses a camera snap along the boom.
      previous.copy(view.position)
      reference.copy(previous).addScaledVector(direction,50)
      sim.advance()
      if(i){
       maxTravel=Math.max(maxTravel,previous.distanceTo(view.position))
       reversePixels=Math.max(reversePixels,(up?1:-1)*innerHeight*.5*reference.project(view).y)
      }
      view.getWorldDirection(direction)
      const angle=Math.asin(direction.y)
      const {hit,sight,origin}=s.shotTest
      const py=innerHeight*.5*sight.point.clone().project(view).y
      const shotY=innerHeight*.5*hit.point.clone().project(view).y
      if(hit.obj&&hit.dist+.01<origin.distanceTo(sight.point))blocked++
      else if(Math.abs(shotY)>.1)offAxis++
      span=Math.max(span,angle+1.28)
      maxPixel=Math.max(maxPixel,Math.abs(py))
      if(last!=null){
       const delta=angle-last
       maxStep=Math.max(maxStep,Math.abs(delta))
       if((up?1:-1)*delta<-.0001)backwards++
      }
      last=angle
     }
     stats.push({third,yaw,locked,maxStep,maxPixel,backwards,blocked,offAxis,span,maxTravel,reversePixels})
    }
   }
   return stats
  })
  console.table(results)
  assert(results.every(r=>r.maxPixel<.1&&r.maxStep<.00941&&r.maxTravel<.4&&r.reversePixels<.1&&r.backwards===0&&r.span>1.9&&r.offAxis===0))
  assert.equal(errors.length,0)
  return
 }
 if(process.argv[2]==='camera'){
  await click('survival');await waitPlay()
  await tick(1);await page.keyboard.press('v')
  for(const [yaw,pitch,label] of [[.373,-.109,'front'],[1.7,-.25,'turn'],[3.2,.16,'up'],[.373,.63,'sky'],[.373,1.16,'high'],[.373,-1.2,'ground']]){
   const measured=await page.evaluate(([yaw,pitch])=>{
    const {s,view}=sim
    Object.assign(s,{yaw,pitch:Math.min(pitch,sim.maxPitch)})
    sim.tick()
    const dx=view.position.x-s.x,dz=view.position.z-s.z
    const body=view.position.clone().set(s.x,6,s.z).project(view)
    return {height:body.y,aim:s.aimPoint.clone().project(view).y,lateral:dx*Math.cos(yaw)-dz*Math.sin(yaw),center:body.x,behind:dx*Math.sin(yaw)+dz*Math.cos(yaw)}
   },[yaw,pitch])
   console.log(label,measured)
   assert(Math.abs(measured.height)<1&&Math.abs(measured.aim)<1)
   assert(Math.abs(measured.lateral)<1e-6&&Math.abs(measured.center)<1e-6&&measured.behind>0)
   await shot('center-'+label)
  }
  await page.keyboard.press('v');await tick(1)
  assert(await page.locator('#frame').isVisible())
  const distance=await page.evaluate(()=>Math.hypot(sim.view.position.x-sim.s.x,sim.view.position.z-sim.s.z))
  assert(distance<1e-6)
  assert.equal(errors.length,0)
  return
 }
 if(process.argv[2]==='features'){
  await click('free');await waitPlay()
  await page.evaluate(()=>{
   const o=sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75)
   Object.assign(sim.s,{x:5,z:6,pitch:.32,yaw:Math.atan2(5-o.x,6-o.z)})
   sim.tick(1)
  })
  const health=await page.evaluate(()=>{
   const o=sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75)
   const all=sim.town.blocks.map(b=>b.max)
   sim.damage(o,'missile',.5);sim.damage(o,'missile',.5)
   sim.tick(1)
   return {min:Math.min(...all),max:Math.max(...all),tower:o.max,after:o.hp,aim:sim.s.target===o}
  })
  console.log('building HP',health)
  assert(health.min>20&&health.max===96&&health.tower>50&&health.after===health.tower-19&&health.aim)
  await shot('tower0')
  await page.evaluate(()=>sim.damage(sim.s.target,100))
  await tick(21);await shot('tower1')
  await tick(22);await shot('tower2')
  const stats=()=>page.evaluate(()=>({
   falling:sim.fx.root.children.filter(a=>a.name==='collapse').length,
   rocks:sim.fx.root.getObjectByName('concrete').count
  }))
  assert.equal((await stats()).falling,1)
  await tick(22);await shot('tower3')
  await page.evaluate(()=>sim.s.pitch=.025)
  await tick(99);await shot('tower4')
  const after=await stats();console.log('rubble',after)
  assert.equal(after.falling,0);assert(after.rocks>20)
  await page.evaluate(()=>sim.s.xp=100);await tick(1)
  const keys=await page.evaluate(()=>sim.options.map(o=>o.key))
  assert.equal(keys[0],'barrels');assert.equal(keys[2],'salvo')
  await shot('newmods')
  await page.locator('[data-key=barrels]').click()
  await page.evaluate(()=>{
   sim.enhance()
   Object.assign(sim.s,{x:17,z:43,pitch:.51,yaw:.373})
  })
  await page.keyboard.press('f');await page.keyboard.press('e')
  await tick(1)
  const report=()=>page.evaluate(()=>({
   missiles:sim.fx.root.children.filter(a=>a.name==='missile'&&a.visible).length,
   beams:sim.fx.root.children.filter(a=>a.material?.color?.getHex()===0xffdf79).length
  }))
  assert.deepEqual(await report(),{missiles:1,beams:4})
  await shot('newguns')
  await tick(22)
  assert.equal((await report()).missiles,8)
  await shot('newsalvo')
  await page.keyboard.press('v');await tick(3);await shot('newsalvo3')
  await page.keyboard.press('p');await click('restart');await waitPlay();await tick(1)
  assert.deepEqual(await stats(),{falling:0,rocks:0})
  assert.equal(await page.evaluate(()=>sim.s.ranks.barrels+sim.s.ranks.salvo),0)
  const echo=await page.evaluate(()=>{
   const {s,upgrade}=sim
   s.need=10000
   upgrade(s,'echo')
   const tower=sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75)
   s.x=tower.x;s.z=tower.z
   return tower.hp
  })
  await page.keyboard.press('Space')
  await tick(1)
  const hp=()=>page.evaluate(()=>sim.town.blocks.find(o=>o.p[0][0]===-37.2&&o.h===75).hp)
  assert.equal(await hp(),echo-20)
  await page.evaluate(()=>{sim.s.x=17;sim.s.z=43})
  await tick(13);assert.equal(await hp(),echo-20)
  await tick(2);assert.equal(await hp(),echo-28)
  assert.equal(errors.length,0);console.log('Collapse, weapons, upgrades, reset and delayed shockwave passed')
  return
 }
 if(mobile){
  await click('free');await waitPlay()
  for(const [width,height] of [[320,568],[568,320],[390,844],[768,1024],[1024,768],[844,390]]){
   await page.setViewportSize({width,height})
   const buttons=await page.locator('#touch button').evaluateAll(nodes=>nodes.map(button=>{
    const {left,top,right,bottom,width,height}=button.getBoundingClientRect()
    const hit=document.elementFromPoint(left+width/2,top+height/2)
    return {key:button.dataset.key,left,top,right,bottom,reachable:button.contains(hit)}
   }))
   assert.equal(buttons.length,4)
   for(const [i,a] of buttons.entries()){
    assert(a.reachable&&a.left>=0&&a.top>=0&&a.right<=width&&a.bottom<=height,`${a.key} unreachable at ${width}x${height}`)
    for(const b of buttons.slice(i+1)){
     assert(Math.max(a.left-b.right,b.left-a.right,a.top-b.bottom,b.top-a.bottom)>=8,
      `${a.key} too close to ${b.key} at ${width}x${height}`)
    }
   }
  }
  console.log('All four weapon buttons are separated and reachable in portrait and landscape.')
  const active=()=>page.evaluate(()=>sim.fx.root.children.filter(o=>o.name==='missile'&&o.visible).length)
  await page.locator('[data-key=missile]').tap()
  await tick(1);assert.equal(await active(),1)
  await tick(6);assert.equal(await active(),1)
  await tick(1);assert.equal(await active(),2)
  console.log('One missile tap launches a staggered pair.')
  const session=await page.context().newCDPSession(page)
  const touch=(type,...touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints})
  const point=async(selector,id)=>{
   const box=await page.locator(selector).boundingBox()
   return {x:Math.round(box.x+box.width/2),y:Math.round(box.y+box.height/2),id}
  }
  const read=()=>page.evaluate(()=>{const {shots,yaw,pitch,speed}=sim.s;return {shots,yaw,pitch,speed}})
  for(const portrait of [false,true]){
   if(portrait){await page.setViewportSize({width:390,height:844});await click('camera')}
   const stick=await point('#stick',1),gun=await point('[data-key=gun]',2)
   const moved={...stick,y:stick.y-20},aim={...gun,x:gun.x-75,y:gun.y-44}
   const before=await read()
   await touch('touchStart',stick)
   await touch('touchMove',moved)
   await touch('touchStart',moved,gun)
   await tick(1)
   await touch('touchMove',moved,aim)
   await page.waitForFunction(yaw=>sim.s.yaw>yaw+.3,before.yaw,{timeout:6000})
   await tick(7)
   const held=await read()
   console.log(portrait?'portrait':'landscape',before,held)
   assert(held.shots>=before.shots+3&&held.speed>0)
   assert(held.yaw>before.yaw+.3&&held.pitch>before.pitch+.17)
   await touch('touchEnd')
   await tick(6)
   assert.equal((await read()).shots,held.shots)
   await touch('touchStart',gun);await tick(1)
   await touch('touchCancel');await tick(5)
   assert.equal((await read()).shots,held.shots+1)
   await page.locator('[data-key=gun]').tap();await tick(5)
   assert.equal((await read()).shots,held.shots+2)
   assert.equal((await read()).yaw,held.yaw)
  }
  assert.equal(errors.length,0)
  console.log('Movement, held fire, drag, release, cancellation and tap passed.')
  for(const [width,height] of [[390,844],[844,390]]){
   await page.setViewportSize({width,height})
   const fire=await point('[data-key=KeyR]',4)
   // A tap shorter than one frame must still show a burst, then stop.
   const flame=()=>page.evaluate(()=>sim.s.flame.active)
   await page.locator('[data-key=KeyR] svg').evaluate(svg=>{
    const r=svg.getBoundingClientRect()
    if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)!==svg.parentElement)throw Error('Flame icon intercepted touch')
   })
   await touch('touchStart',fire);await touch('touchEnd')
   await tick(4);assert(await flame())
   await tick(2);assert(!(await flame()))
   await touch('touchStart',fire);await tick(1);await touch('touchCancel')
   await tick(1);assert(!(await flame()))
   const start=await read()
   await touch('touchStart',fire);await tick(2)
   await touch('touchMove',{...fire,x:fire.x+36,y:fire.y-22})
   await page.waitForFunction(yaw=>sim.s.yaw<yaw-.1,start.yaw)
   await tick(3)
   assert(await page.evaluate(()=>sim.s.flame.active))
   await shot('flame-'+width)
   await touch('touchEnd');await tick(2)
   assert(!(await page.evaluate(()=>sim.s.flame.active)))
  }
  await page.locator('#stop').tap()
  const slider=await page.locator('#aimY').boundingBox()
  await page.touchscreen.tap(Math.round(slider.x+slider.width*.23),Math.round(slider.y+slider.height/2))
  const gain=Number(await page.inputValue('#aimY'))/100
  assert(gain>.3&&gain<.8)
  assert.equal(await page.inputValue('#aimX'),'100')
  await page.locator('#resume').tap();await waitPlay()
  const before=await read(),gun=await point('[data-key=gun]',3)
  await touch('touchStart',gun)
  await touch('touchMove',{...gun,y:gun.y-40})
  await page.waitForFunction(p=>sim.s.pitch>p,before.pitch)
  await touch('touchEnd')
  const after=await read()
  assert(Math.abs(after.pitch-before.pitch-40*.005*gain)<.001)
  assert.equal(errors.length,0)
  console.log('Touch fire drag scaled to',gain)
  return
 }
 await click('survival');await waitPlay()
 const start=await tick(2);console.log('spawn',start);assert(start.enemy.length>=2)
 await shot('battle')
 const bearings=await page.evaluate(()=>sim.s.enemies.map(o=>Math.round(Math.acos(Math.cos(Math.atan2(sim.s.x-o.x,sim.s.z-o.z)-sim.s.yaw))*180/Math.PI)))
 console.log('initial bearings',bearings)
 assert(bearings.some(v=>v>120))
 assert(bearings.some(v=>v>45&&v<130))
 const hurt=await tick(130);console.log('incoming',hurt);assert(hurt.hp<100&&hurt.hp>0)
 await shot('hurt')
 const end=await tick(1500);console.log('death',end);assert.equal(end.hp,0);assert.equal(end.state,'gameOver')
 await shot('fallen')
 await click('again');await waitPlay()
 const restarted=await tick(1);assert.equal(restarted.hp,100);assert.equal(restarted.level,1);assert.equal(restarted.xp,0)
 const inspect=()=>page.evaluate(()=>{
  const list=sim.fx.root.children.filter(o=>o.name==='missile'&&o.visible)
  const smoke=sim.fx.root.getObjectByName('exhaust')
  const tank=sim.s.enemies[0]
  return {count:list.length,heights:list.map(o=>o.position.y),time:sim.s.time,hp:tank.hp,
   smoke:smoke.geometry.attributes.birth.array.filter(t=>t>0).length}
 })
 await page.keyboard.press('e')
 await tick(2)
 const single=await inspect()
 assert.equal(single.count,1);assert.equal(single.hp,12)
 await tick(5);assert.equal((await inspect()).count,1)
 await tick(1);assert.equal((await inspect()).count,2)
 await tick(6)
 const pair=await inspect()
 console.log('salvo',single,pair)
 assert.equal(pair.hp,12);assert(pair.heights[0]>single.heights[0]+5)
 assert(pair.smoke>20)
 await shot('rockets')
 await page.keyboard.press('p');await tick(10)
 assert.deepEqual(await inspect(),pair)
 await click('resume');await page.keyboard.press('v')
 await tick(4);await shot('rockets3')
 await tick(9)
 const first=await inspect()
 console.log('first impact',first)
 assert.equal(first.hp,9.5);assert.equal(first.count,1)
 await tick(8)
 const second=await inspect()
 console.log('second impact',second)
 assert.equal(second.hp,7);assert.equal(second.count,0)
 const initial=await page.evaluate(()=>{
  const tank=sim.s.enemies[0]
  sim.damage(tank,'missile')
  if(tank.dead)return false
  sim.damage(tank,'missile')
  return tank.dead&&tank.hp===0
 })
 assert(initial,'three full salvos should destroy the first tank')
 if((await page.evaluate(()=>sim.state))==='play'){await page.keyboard.press('Space');await tick(1)}
 await page.waitForFunction(()=>sim.state==='level')
 await shot('upgrade')
 const selection=await page.evaluate(()=>sim.options)
 assert.equal(selection.length,3);assert.equal(new Set(selection.map(o=>o.key)).size,3)
 const before=await tick(100);assert.equal(before.state,'level')
 const option=selection[1];assert.equal(option.label,'자동 무기 해금')
 await page.locator('.new').click()
 assert.equal(await page.evaluate(k=>sim.s.ranks[k],option.key),1)
 let next=await tick(1)
 if(next.state==='level'){await page.keyboard.press('1');next=await tick(1)}
 assert.equal(next.state,'play')
 assert(await page.evaluate(k=>sim.s.auto[k]>0,option.key))
 console.log('auto',option.key,next)
 const wave=await page.evaluate(()=>{sim.s.time=29.99;return sim.tick(1)})
 assert.equal(wave.wave,2)
 await page.keyboard.press('p');await page.waitForSelector('#pausePanel')
 await click('restart');await waitPlay()
 const fresh=await tick(1);assert.equal(fresh.hp,100);assert.equal(fresh.level,1)
 assert.equal(await page.evaluate(k=>sim.s.ranks[k],option.key),0)
 await page.keyboard.press('p');await click('home');await click('date')
 assert(await page.locator('#battleReport').isHidden());assert(await page.locator('#again').isHidden())
 assert.equal(errors.length,0);console.log('Survival checks passed')
}finally{await b.close()}
})()
