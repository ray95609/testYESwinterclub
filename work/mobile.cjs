const {chromium}=require(require('./runtime.cjs')+'playwright')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage({isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:{width:390,height:844},offline:true})
 const errors=[],requests=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(/^https?:/i.test(r.url()))requests.push(new URL(r.url()).hostname)})
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))})
 p.setDefaultTimeout(3800)
 await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.evaluate(()=>document.fonts.ready)
 const tap=sel=>p.locator(sel).first().tap(),wait=n=>p.waitForTimeout(n)
 const shot=async name=>{await wait(230);await p.screenshot({path:'work/mobile-'+name+'.png',scale:'css'})}
 for(const [width,height] of process.argv.includes('touch')?[]:[[320,568],[360,740],[375,667],[390,844],[412,915],[430,932],[768,1024],[844,390],[667,375],[568,320]]){
  await p.setViewportSize({width,height})
  await p.evaluate(()=>window.scrollTo(0,0))
  await shot(width)
  const home=await p.evaluate(()=>{
   const rect=sel=>document.querySelector(sel).getBoundingClientRect()
   return [document.documentElement.scrollWidth,Math.round(rect('.clubActions').bottom),[...document.querySelectorAll('header button,.actions button,.filters select,.chip,.card:first-child button')].filter(b=>b.getBoundingClientRect().width<43.95||b.getBoundingClientRect().height<43.95).map(b=>b.className)]
  })
  assert.equal(home[0],width)
  assert.deepEqual(home[2],[])
  if(width>=360&&width<700&&height>width)assert(home[1]<=height)
  const overflow=[]
  for(const id of ['play-1B-1','play-1B-11','bubble','hoops','film-1B-1']){
   await p.evaluate(id=>document.querySelector('.card [data-act="'+id+'"]').click(),id)
   await wait(210)
   const [x,y]=await p.evaluate(()=>{const d=document.querySelector('dialog');return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight]})
   if(x>1||y>1)overflow.push([id,x,y])
   if([320,390,844,568].includes(width))await shot(width+'-'+id)
   await p.evaluate(()=>document.querySelector('.close').click())
  }
  console.log(width,height,JSON.stringify(home),JSON.stringify(overflow))
 }
 await p.setViewportSize({width:390,height:844})
 await tap('.card [data-love]');assert.equal(await p.locator('#count').innerText(),'1')
 await tap('.card .listen');await wait(400)
 assert(await p.locator('.listen.speaking').count())
 await tap('.card [data-act="film-1B-1"]');await p.waitForFunction(()=>document.querySelector('video')?.currentTime>.25)
 await p.setViewportSize({width:844,height:390});await wait(400);await tap('.movieToggle')
 assert(await p.evaluate(()=>document.querySelector('video').paused))
 await tap('.movieEnd button+button')
 await p.setViewportSize({width:390,height:844});await wait(300)
 const field=p.locator('.playfield canvas')
 const b=await field.boundingBox()
 const touch=await p.context().newCDPSession(p)
 async function point(type,x,y){await touch.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:b.x+b.width*x/640,y:b.y+b.height*y/480}]})}
 await point('touchStart',110,95)
 for(let y=95;y<360;y+=35)for(let x=110;x<540;x+=36)await point('touchMove',x,y)
 await point('touchEnd');await wait(120)
 console.log('旋轉後觸控進度',await p.locator('.points').textContent())
 assert.equal(await p.locator('.points').textContent(),'0 / 5')
 assert((await p.locator('.playhint').textContent()).includes('裂痕'))
 if(process.argv.includes('debug')){
  await shot('beforeclose')
  console.log(await p.locator('.close').boundingBox())
  await p.evaluate(()=>{window.events=[];for(const t of ['pointerdown','pointerup','touchstart','touchend','click'])document.addEventListener(t,e=>events.push([e.type,e.target.nodeName,e.target.closest('button')?.className,e.clientX,e.clientY]),true)})
 }
 await tap('.close')
 if(process.argv.includes('debug')){
  await shot('afterclose')
  console.log(await p.evaluate(()=>[events,document.querySelector('dialog').open,document.querySelector('#popupTitle').textContent]),errors)
 }
 await p.locator('dialog').waitFor({state:'hidden'})
 await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
 await tap('nav .current');await wait(1300)
 assert(await p.evaluate(()=>document.querySelector('.toolbar').getBoundingClientRect().top>=document.querySelector('header').getBoundingClientRect().bottom-1&&window.scrollY<500))
 await tap('.saved');await tap('[data-choose]');await tap('.close')
 await p.locator('dialog').waitFor({state:'hidden'})
 await tap('[data-cat="3"]');await tap('[data-cat="0"]')
 await tap('[data-act="parent"]')
 console.log('對外請求',requests,'錯誤',errors)
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
