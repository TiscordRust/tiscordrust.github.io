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
  page.setDefaultTimeout(4000)
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  const base='http://127.0.0.1:'+server.address().port
  for(const lang of ['fa','en']){
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:850})
      for(const path of ['home','join','host','install','split','external','voice','move','music','care']){
        await page.goto(base+'/#/'+lang+'/'+path)
        await page.waitForFunction(path=>document.querySelector(path==='home'?'.hero':path==='host'?'#finder':'article h1') && location.hash.endsWith(path),path)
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
        if(path==='host'){
          for(let n=0;n<8;n++){
            for(let i=0;i<3;i++)await page.check('input[name=q'+i+'][value="'+((n>>i)&1)+'"]')
            assert.equal(await page.locator('#answer a').count(),n&4?2:1)
            assert.equal(await page.locator('#answer a').first().getAttribute('href'),'#/'+lang+'/'+(n&2?'split':n&1?'external':'install'))
          }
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
  assert.deepEqual(errors,[])
  console.log('Both languages passed desktop/mobile, setup choices, clipboard and search')
} finally {await browser.close();server.close()}
