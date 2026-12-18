require('fs').mkdirSync('scratch',{recursive:true})
const {chromium}=require("playwright-core"),assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
 const mobile=process.argv[2]==='mobile'
 const page=await browser.newPage({hasTouch:mobile,viewport:mobile?{width:390,height:844}:{width:1280,height:720}})
 const errors=[]
 page.on('pageerror',e=>errors.push('page '+e));page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,300))})
 const wait=ms=>page.waitForTimeout(ms),shot=async name=>{await wait(400);await page.screenshot({path:'scratch/'+name+'.jpg',quality:91})}
 const press=async str=>page.keyboard.press(str),click=async sel=>page.locator('#'+sel)[mobile?'tap':'click']()
 const show=async sel=>page.locator('#'+sel).waitFor({state:'visible'})
 if(process.argv[3]==='offline')await page.setContent(require('fs').readFileSync('Mecha-Rex.html','utf8'));else await page.goto(process.argv[3]||'http://127.0.0.1:3031/mecha-rex.html')
 await shot(mobile?'mobile':'menu')
 assert.equal(await page.locator('.speech').innerText().then(t=>t.trim()),'나와 데이트 해줘!')
 await click('date');await show('gameOver');await shot(mobile?'defeat-mobile':'defeat')
 assert(await page.locator('#play').isHidden())
 await click('retry');await show('menu')
 await click('date');await press('Escape');await show('menu')
 await click('how');await show('help');await click('close')
 await click('start');await show('modes');await click('free');await show('play');await wait(1200)
 if(mobile){
  await shot('phone')
  await click('camera');assert(await page.locator('#frame').isHidden())
  await click('camera');assert(await page.locator('#frame').isVisible())
  await page.setViewportSize({width:844,height:390})
  await shot('horizontal')
  await page.locator('[data-key=Space]').tap()
  await wait(700)
 }else{
  await page.keyboard.down('w');await wait(850);await page.keyboard.up('w')
  await press('v');assert(await page.locator('#frame').isHidden())
  await press('v');assert(await page.locator('#frame').isVisible())
  await press('Space');await wait(1500)
 }
 await show('level')
 assert.equal(await page.locator('.card').count(),3)
 await shot(mobile?'mobileCards':'desktopCards')
 if(mobile)await page.locator('.card.new').tap();else await press('2')
 await show('play')
 if(mobile)await click('stop');else await press('p')
 await show('pausePanel')
 const stats=await page.textContent('#stats');console.log('Stats',stats);assert(!stats.includes('파괴 0개'))
 await click('restart');await show('play');await wait(900)
 if(mobile)await click('stop');else await press('p')
 await show('pausePanel');assert((await page.textContent('#stats')).includes('파괴 0개'))
 await click('home');await show('menu')
 console.log(errors);assert.equal(errors.length,0)
 }finally{await browser.close()}
})()
