// Optional: npm install --no-save playwright-core, then node smoke.mjs
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const server = createServer(async (req,res)=>{
  const file=req.url==='/'?'index.html':req.url.slice(1)
  try {
    assert(/^[a-z0-9.-]+$/i.test(file))
    const bytes=await readFile('_site/'+file)
    res.setHeader('content-type',({js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2'})[file.split('.').pop()]||'text/plain')
    res.end(bytes)
  } catch {res.writeHead(404).end()}
})
server.listen(0,'127.0.0.1')
const browser=await chromium.launch({channel:'chrome'})
try{
  const page=await browser.newPage({permissions:['clipboard-read','clipboard-write']})
  await page.route('https://api.github.com/**',route=>route.abort())
  page.setDefaultTimeout(4000)
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  const base='http://127.0.0.1:'+server.address().port
  for(const lang of ['fa','en']){
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:850})
      for(const path of ['home','join','host','install','split','external','voice','move','music','care']){
        await page.goto(base+'/#/'+lang+'/'+path)
        await page.waitForFunction(path=>document.querySelector(path==='home'?'.hero':path==='host'?'#wizard':'article h1') && location.hash.endsWith(path),path)
        await page.evaluate(()=>document.fonts.ready)
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+width+path)
        if(path==='home')await page.screenshot({path:'node_modules/'+lang+width+'.png'})
        if(lang==='en' && width===1280 && path==='home') await page.screenshot({path:'node_modules/overview.png',clip:{x:0,y:0,width:1280,height:740}})
        if (!['home','host'].includes(path)) {
          await page.locator('.tested summary').click()
          assert.equal(await page.locator('.versions a').count(),4)
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
        }
        if (path==='voice') assert.equal(await page.locator('figure').count(),2)
        for(const img of await page.locator('main img').all()){
          await img.scrollIntoViewIfNeeded()
          await img.evaluate(el=>el.decode())
        }
        if(path==='join'){
          await page.waitForSelector('.os-row')
          assert.equal(await page.locator('.os-row').count(),4)
          assert(await page.locator('.builds a').count()>0)
          await page.evaluate(()=>window.scrollTo(0,0))
          if (width===1280) await page.screenshot({path:'node_modules/downloads-'+lang+'.png',clip:{x:0,y:0,width:1280,height:960}})
        }
        if(path==='host'){
          // Test Iran + single voice + bundled web + all-in-one (EZ Mode)
          await page.click('[data-reset]')
          await page.waitForSelector('[data-key="iran"][data-value="yes"]')
          await page.click('[data-key="iran"][data-value="yes"]')
          await page.waitForSelector('[data-key="voice"][data-value="one"]')
          await page.click('[data-key="voice"][data-value="one"]')
          await page.waitForSelector('[data-key="web"][data-value="bundled"]')
          await page.click('[data-key="web"][data-value="bundled"]')
          await page.waitForSelector('[data-key="hosts"][data-value="one"]')
          await page.click('[data-key="hosts"][data-value="one"]')
          await page.waitForSelector('.wizard-result')
          const ezCmd = await page.locator('.wizard-result code').first().textContent()
          assert(ezCmd.includes('TISCORD_IRAN=1'), 'Expected TISCORD_IRAN=1 in EZ command')
          assert(await page.locator('.wizard-result .actions a').first().getAttribute('href') === '#/'+lang+'/install')
          if(width===1280) {
            await page.waitForTimeout(450)
            await page.screenshot({path:'node_modules/wizard-result-'+lang+'.png', fullPage:true})
          }
          // Test jump back to voice -> multi-region skips hosts step
          await page.click('.summary-chips [data-jump="1"]')
          await page.waitForSelector('[data-key="voice"][data-value="multi"]')
          if(width===1280 && lang==='fa') {
            await page.waitForTimeout(450)
            await page.screenshot({path:'node_modules/wizard-voice-fa.png', fullPage:true})
          }
          await page.click('[data-key="voice"][data-value="multi"]')
          await page.waitForSelector('[data-key="web"][data-value="separate"]')
          await page.click('[data-key="web"][data-value="separate"]')
          await page.waitForSelector('.wizard-result')
          assert.equal(await page.locator('.wizard-result .cmd-block').count(), 3)
          await page.check('[data-music]')
          const scripts = await page.locator('.cmd-block code').allTextContents()
          assert.deepEqual(scripts.map(s=>s.includes('TISCORD_MUSIC=1')),[true,false,false])
          assert(!scripts.join('').includes('TOKEN'))
          assert.equal(await page.locator('.wizard-result .actions a').first().getAttribute('href'), '#/'+lang+'/split')
          if(width===1280 && lang==='fa') {
            await page.waitForTimeout(450)
            await page.screenshot({path:'node_modules/wizard-multi-fa.png', fullPage:true})
          }
          // Reset back to step 0 for clean state
          await page.click('[data-reset]')
          await page.waitForSelector('[data-key="iran"][data-value="yes"]')
          if(width===1280) {
            await page.waitForTimeout(450)
            await page.screenshot({path:'node_modules/wizard-step1-'+lang+'.png', fullPage:true})
          }
          if(width===390 && lang==='fa') {
            await page.waitForTimeout(450)
            await page.screenshot({path:'node_modules/wizard-step1-fa-mobile.png', fullPage:true})
          }
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), lang+width+'wizard')
        }
        if(path==='install'){
          await page.locator('.command button').first().click()
          assert.equal((await page.evaluate(()=>navigator.clipboard.readText())).replaceAll('\r',''),await page.locator('code').first().textContent())
        }
      }
      await page.keyboard.press('Control+k')
      await page.fill('dialog input','7880')
      await page.click('#results a')
      await page.waitForURL('**/voice')
    }
  }
  await page.goto(base+'/#/en/join/macos')
  await page.waitForSelector('.chosen[data-os="macos"]')
  await page.evaluate(async ()=>{
    const cases = [
      [{platform:'MacIntel',maxTouchPoints:5},'web'],
      [{userAgent:'Linux Android'},'web'],
      [{userAgent:'iPhone'},'web'],
      [{userAgent:'Linux x86_64'},'linux','x64'],
      [{platform:'Win32',userAgentData:{getHighEntropyValues:async()=>({architecture:'arm',bitness:'64'})}},'windows','arm64'],
      [{userAgent:'Intel Mac OS X'},'macos'],
      [{},null]
    ]
    for (const [nav,os,arch] of cases){
      const found=await device(nav)
      if(found.os!==os || found.arch!==arch) throw Error(JSON.stringify(found))
    }
    const assets=['Tiscord_1.2.3_x64.dmg','Tiscord_1.2.3_x64.dmg.sig','Tiscord_1.2.3_aarch64.dmg','Tiscord_1.2.3_aarch64.app.tar.gz'].map(name=>({name}))
    const pkgs=packagesFor({tag_name:'client-v1.2.3',assets})
    if(pkgs.length!==2 || pkgs[0].arch!=='x64' || pkgs[1].arch!=='arm64') throw Error('Mac package selection')
  })
  assert.deepEqual(errors,[])
  console.log('Both languages passed desktop/mobile, setup choices, clipboard and search')
} finally {await browser.close();server.close()}
