const {chromium}=require(require('./runtime.cjs')+'playwright')
const fs=require('fs'),assert=require('node:assert/strict'),preview=process.argv.includes('preview')
const {pathToFileURL}=require('url')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,offline:true})
 page.setDefaultTimeout(4500)
 const errors=[]
 page.on('pageerror',e=>{console.log('錯誤',e.message,e.stack?.slice(0,160));errors.push(e.message)})
 page.on('console',m=>{if(m.type()==='error')console.log('訊息',m.text().slice(0,100))})
 await page.addInitScript(()=>{const A=Audio;window.Audio=function(src){return window.lastSound=new A(src)}})
 await page.goto(pathToFileURL(require('path').resolve(preview?'work/sample.html':'index.html')).href)
 await page.evaluate(()=>document.fonts.ready)
 const wait=n=>page.waitForTimeout(n),click=q=>page.locator(q).first().click(),snap=async n=>{await wait(210);await page.screenshot({path:'work/test-'+n+'.jpg',quality:91})}
 const go=q=>page.evaluate(q=>document.querySelector(q).click(),q)
 const close=()=>go('.close')
 await snap('front')
 await click('nav [data-act=games]');await snap('gallery')
 const all=await page.locator('.gameShelf button.option').evaluateAll(btns=>btns.map(el=>[el.dataset.act,el.querySelector('strong').innerText]))
 assert.equal(all.length,28);assert.equal(new Set(all.map(x=>x[0])).size,28)
 await close()
 const cards=await page.locator('.card').evaluateAll(a=>a.map(c=>[c.querySelector('.open').dataset.act,c.querySelector('.clubActions button+button').dataset.act,c.querySelector('.clubActions button').dataset.act]))
 assert.equal(cards.length,28)
 const dimensions=[]
 for(const [index,[id,game,film]] of cards.entries()){
   const label=all[index][1]
   assert.equal(all[index][0],game)
   const action=s=>'[data-act="'+s+'"]'
   await go(action(id))
   if(index===0)await snap('detail')
   assert.equal(await page.locator('#panel '+action(film)).count(),1)
   await go('#panel '+action(game))
   await wait(80)
   const stat=await page.evaluate(()=>{
    const room=document.querySelector('.playroom'),field=room?.querySelector('canvas'),d=document.querySelector('dialog')
    return [document.querySelector('#popupTitle').innerText, d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,field?field.getBoundingClientRect().width:1,room?.querySelector('.playhint').innerText]
   })
   assert.equal(stat[0],label)
   assert(stat[1]<=1&&stat[3]>0)
   dimensions.push([id,...stat])
   if(!['hoops','bubble'].includes(game)){
    await snap('game-'+id)
    await go('.explain')
    await page.waitForFunction(()=>lastSound?.currentTime>0)
    const actual=await page.evaluate(()=>lastSound.src.length)
    assert.equal(actual,'data:audio/mpeg;base64,'.length+fs.readFileSync('assets/game-'+id+'.mp3').toString('base64').length)
    await go('.explain')
    await go('.sound');await go('.sound');await go('.retry')
    const can=page.locator('.playfield canvas')
    await can.tap({position:{x:100,y:100}})
   }
   await close()
   if(!preview){
    await go(action(film))
    await page.waitForFunction(()=>document.querySelector('video')?.currentTime>0)
    const info=await page.evaluate(async()=>{
     const v=document.querySelector('video')
     const seek=n=>new Promise(res=>{v.onseeked=res;v.currentTime=n})
     const sample=()=>{const b=document.createElement('canvas'),x=b.getContext('2d');x.drawImage(v,0,0,300,150);return b.toDataURL().slice(-500)}
     await seek(v.duration*.30);const a=sample()
     await seek(v.duration*.51);const b=sample()
     return [v.videoWidth,v.videoHeight,v.duration,v.src.length,a!==b,v.webkitAudioDecodedByteCount]
    })
    assert(info[0]===800&&info[1]===450&&info[2]>10&&info[4]&&info[5]>0,id+' 影片測試 '+info.join(','))
    assert.equal(info[3],'data:video/mp4;base64,'.length+fs.readFileSync('assets/film-'+id+'.mp4').toString('base64').length)
    if(index===0){
      await click('.movieToggle')
      assert(await page.evaluate(()=>document.querySelector('video').paused))
      await snap('film')
      await click('.movieSound')
      assert(await page.evaluate(()=>document.querySelector('video').muted))
      await click('.movieSound');await click('.movieToggle')
      await page.waitForFunction(()=>!document.querySelector('video').paused)
      await click('.movieEnd button+button');assert.equal(await page.locator('#popupTitle').innerText(),label)
    }
    await close()
   }
 }
 console.log('測試結果',JSON.stringify(dimensions))
 await page.evaluate(()=>window.scrollTo(0,0))
 await go('.card [data-act="play-1A-1"]')
 const can=page.locator('.playfield canvas')
 await wait(250)
 const box=await can.boundingBox()
 const move=(x,y)=>page.mouse.move(box.x+x/640*box.width,box.y+y/480*box.height,{steps:4})
 for(const [j,[x,y]] of [[255,102],[253,224],[320,253],[387,224],[385,102]].entries()){
   await move(80+120*j,401);await page.mouse.down();await move(x,y);await page.mouse.up()
 }
 await page.locator('.congrats').waitFor({state:'visible'})
 await snap('won')
 await click('.congrats button');assert(await page.locator('.congrats').isHidden())
 await close()
 await page.reload()
 await click('nav [data-act=games]')
 assert.equal(await page.locator('.medal').count(),1)
 await click('[data-filter="2"]');assert.equal(await page.locator('.option').count(),1)
 await click('[data-filter="0"]')
 await close()
 await page.setViewportSize({width:1280,height:960});await snap('desk')
 await click('nav [data-act=games]');await snap('desk-gallery')
 await click('.option[data-act="play-1B-11"]');await snap('desk-play')
 await page.setViewportSize({width:740,height:360});await snap('landscape')
 await page.setViewportSize({width:320,height:640});await snap('narrow')
 assert.deepEqual(errors,[])
 console.log('全數通過')
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
