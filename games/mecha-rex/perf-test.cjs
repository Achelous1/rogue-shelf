require('fs').mkdirSync('scratch',{recursive:true})
const {chromium}=require('playwright-core'),esbuild=require('esbuild'),fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('src/main.js','utf8')
const harness=`
window.test={
 get state(){return state},
 get s(){return s},
 run(n,draw,third=false){
  s.xp=0;s.hp=s.maxHp
  s.third=third;$('frame').hidden=third
  let gl=renderer.getContext(),pixel=new Uint8Array(4),start=performance.now(),cpu=0
  let calls=0,tri=0
  for(let i=0;i<n;i++){
   const before=performance.now()
   step(1/60)
   cpu+=performance.now()-before
   if(draw){
    renderer.info.autoReset=false;renderer.info.reset();drawScene()
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
    calls+=renderer.info.render.calls;tri+=renderer.info.render.triangles
   }
  }
  return {ms:Math.round((performance.now()-start)*10/n)/10,cpu:Math.round(cpu*100/n)/100,calls:Math.round(calls/n),tri:Math.round(tri/n),res:[world.width,world.height]}
 },
 impact(side,third=false,compare=false){
  s.third=third;$('frame').hidden=third
  s.impact.kick('hurt',side)
  s.impact.kick('blast',side)
  s.impact.kick('launch',side)
  s.impact.kick('stomp')
  aimTilt=side;aimPitch=side
  step(1/60)
  const gl=renderer.getContext(),w=world.width,h=world.height
  const read=()=>{
   const pixels=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
   return pixels
  }
  let center=0,edge=0,blurred
  if(compare){
   renderer.render(scene,camera)
   const src=read()
   blurred=blurWorld(s.impact,lean())
   const result=read()
   for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){
    const i=4*(x+w*y)
    if(Math.abs(src[i]-result[i])>3){
     if(Math.hypot(x/w-.5,y/h-.5)<.09)center++
     else edge++
    }
   }
  }else blurred=drawScene()
  return {center,edge,blurred,zoom:s.impact.zoom,x:s.impact.x,y:s.impact.y,error:gl.getError()}
 },
 stress(){
  const m=motion(),rim=$('rim'),clone=camera.clone()
  let slack=Infinity,cuff=Infinity,outer=Infinity
  for(let i=0;i<48;i++){
   const side=i%4<2?1:-1
   if(i%4===0||i%4===2){m.kick(i%3?'blast':'hurt',side);m.kick('gun',side);m.kick('launch',side)}
   m.update(s,clone,.03,1,side,side,side,-side)
   const a=rim.getBoundingClientRect()
   slack=Math.min(slack,-a.left,-a.top,a.right-innerWidth,a.bottom-innerHeight)
   for(const [node,k] of [[$('leftHand'),-1],[$('rightHand'),1]]){
    const style=getComputedStyle(node),mat=new DOMMatrix(style.transform)
    const [cx,cy]=style.transformOrigin.split(' ').map(parseFloat)
    const w=parseFloat(style.width),h=parseFloat(style.height)
    for(const x of [0,w]){
     const p=mat.transformPoint({x:x-cx,y:h-cy})
     cuff=Math.min(cuff,cy+p.y-h)
    }
    for(const y of [.66*h,h]){
     const p=mat.transformPoint({x:(k===1?w:0)-cx,y:y-cy})
     outer=Math.min(outer,k*(p.x+cx-(k===1?w:0)))
    }
   }
  }
  return {slack,cuff,outer}
 },
 salvo(){
  s.ranks.salvo=3;s.ranks.barrels=3;s.pitch=.12
  tapped.KeyE=true;controls.KeyF=true
 },
 trace(n){
  const p=camera.position.clone(),d=new V()
  const time=performance.now()
  for(let i=0;i<n;i++){d.set(Math.sin(i),-.1,Math.cos(i)).normalize();town.trace(p,d,i%2?490:5)}
  return (performance.now()-time)/n
 },
 panel(){
  controls.KeyW=true;s.score=1234567;s.stomp=3.1;s.missile=1.3;s.ranks.salvo=3;s.ranks.barrels=3
  this.run(1,true)
 },
}
`
const code=esbuild.buildSync({stdin:{contents:src.replaceAll('requestAnimationFrame(render)','void 0')+harness,resolveDir:__dirname+'/src'},bundle:true,write:false}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
 const page=await b.newPage({hasTouch:true,viewport:{width:844,height:390}})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))})
 await page.route(/\/app\.js(?:\?.*)?$/,r=>r.fulfill({contentType:'application/javascript',body:code}))
 await page.goto('http://127.0.0.1:3031/mecha-rex.html')
 await page.locator('#start').click()
 await page.locator('#survival').click()
 await page.waitForFunction(()=>window.test?.state==='play',null,{timeout:60000})
 const run=(...args)=>page.evaluate(args=>test.run(...args),args)
 if(process.argv[2]==='impact'){
  await run(2,true)
  const impact=(...args)=>page.evaluate(args=>test.impact(...args),args)
  const shot=async name=>{await page.waitForTimeout(110);await page.screenshot({path:'scratch/'+name+'.jpg',quality:95})}
  const data=await impact(1,false,true)
  console.log('Blur coverage',data)
  await shot('impact8')
  assert(data.blurred&&data.error===0&&data.center===0&&data.edge>200)
  for(const [width,height] of [[844,390],[390,844],[320,568],[1366,768],[1920,810]]){
   await page.setViewportSize({width,height});await page.waitForTimeout(120)
   const bounds=await page.evaluate(()=>test.stress())
   console.log(width,height,'coverage',bounds)
   assert(bounds.slack>0&&bounds.cuff>0&&bounds.outer>0)
   const v=await impact(-1)
   assert(v.blurred&&v.error===0)
   await shot('hit'+width)
  }
  await page.setViewportSize({width:844,height:390});await page.waitForTimeout(120)
  assert((await impact(1,true)).blurred)
  await shot('third8')
  for(const [mode,quality] of [['light','auto'],['off','auto'],['full','fast']]){
   await page.locator('#stop').click()
   await page.locator('#quality').selectOption(quality)
   await page.locator('#impact').selectOption(mode)
   if(mode==='light')await shot('pause8')
   await page.locator('#resume').click()
   const v=await impact(1)
   assert(!v.blurred&&v.error===0)
   if(mode==='off')assert(v.x===0&&v.y===0)
  }
  console.log('Impact rendering, coverage and controls passed.')
 }else
 if(process.argv[2]==='screens'){
  await run(1,true)
  await page.locator('#stop').click()
  await page.locator('#quality').selectOption('fast')
  await page.screenshot({path:'scratch/quality.jpg',quality:95})
  await page.locator('#resume').click()
  await run(2,true)
  assert.equal(await page.evaluate(()=>localStorage.getItem('rexQuality')),'fast')
  for(const [width,height] of [[844,390],[390,844],[667,375],[320,568],[1024,768],[1366,768]]){
   await page.setViewportSize({width,height})
   await page.waitForTimeout(110)
   const labels=await page.evaluate(()=>{
    const ctx=document.querySelector('#hud').getContext('2d'),text=ctx.fillText,list=[]
    ctx.fillText=function(...args){if(args[2]>.84*innerHeight)list.push(args[0]);return text.apply(this,args)}
    test.panel();ctx.fillText=text;return list
   })
   for(const label of ['KM/H','기관포×4','미사일×8','지진파','파괴 점수','1,234,567'])assert(labels.includes(label),label)
   console.log(width,height,labels.join(' '))
   await page.waitForTimeout(180)
   await page.screenshot({path:'scratch/panel'+width+'.jpg',quality:94})
  }
  await page.locator('#stop').click()
  await page.locator('#quality').selectOption('fine')
  await page.locator('#resume').click()
  const fine=await run(2,true)
  assert(fine.res[0]>=1300)
  await page.locator('#stop').click()
  await page.locator('#quality').selectOption('auto')
  await page.locator('#resume').click()
  assert((await run(2,true)).res[0]<fine.res[0])
 }else{
  console.log('warm',await run(2,true))
  console.log('trace ms',await page.evaluate(()=>test.trace(80)))
  console.log('idle',await run(8,true))
  await page.evaluate(()=>test.salvo())
  console.log('salvo CPU',await run(52,false))
  console.log('salvo',await run(8,true))
  await run(1,true,true)
  console.log('third',await run(6,true,true))
 }
 assert.equal(errors.length,0,errors.join('\n'))
 }finally{await b.close()}
})()
