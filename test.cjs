const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve('dist/Finder.html')).href
;(async()=>{
 const browser=await chromium.launch(process.platform==='win32'?{channel:'msedge'}:{executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})
 try{
 const page=await browser.newPage({viewport:{width:1366,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(3000)
 await page.addInitScript(()=>{
 Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}})
 })
 await page.goto(url)
 assert.equal(await page.locator('article').count(),8)
 await page.evaluate(()=>document.fonts.ready)
 await page.screenshot({path:'preview.png',fullPage:true})
 await page.locator('.card').nth(1).hover()
 await page.waitForFunction(()=>document.querySelectorAll('.preview')[1].getBoundingClientRect().bottom<=document.querySelectorAll('.art')[1].getBoundingClientRect().bottom+1)
 for(const [name,expected] of [['Clix','X-Axis   8.7%\nY-Axis   6.3%\nTargeting   45%\nScope   35%\nBuilding   100%\nEditing   100%'],['Queasy','X-Axis   6.6%\nY-Axis   6.6%\nTargeting   29%\nScope   32%\nBuilding   Leave unchanged\nEditing   Leave unchanged']]){
 await page.fill('input',name)
 await page.click('.card')
 await page.click('#copy')
 assert.equal(await page.evaluate(()=>window.copied),expected)
 await page.keyboard.press('Escape')
 }
 await page.click('.star')
 await page.reload()
 await page.click('.favFilter')
 assert.equal(await page.textContent('.name').then(t=>t.trim()),'Queasy')
 await page.selectOption('#dpi','1600')
 assert.ok(await page.isVisible('#empty'))
 await page.click('#empty button')
 await page.selectOption('#order',{index:3})
 assert.equal((await page.locator('.name').first().textContent()).trim(),'MrSavage')
 for(const width of [375,768,1024]){
 await page.setViewportSize({width,height:720})
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 assert.deepEqual(errors,[])
 console.log('Browser checks passed')
 }finally{await browser.close()}
})()
