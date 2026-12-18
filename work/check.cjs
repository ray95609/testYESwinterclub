const {chromium}=require(require('./runtime.cjs')+'playwright')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await browser.newPage({viewport:{width:1440,height:1000},hasTouch:true,offline:true})
p.setDefaultTimeout(4500)
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
await p.addInitScript(()=>{window.clips=[];const A=Audio;window.Audio=function(src){const a=new A(src);clips.push(a);return a}})
const family=process.argv.includes('family')
await p.goto(require('url').pathToFileURL(require('path').resolve(family?'家用完整版.html':'index.html')).href)
await p.evaluate(()=>document.fonts.ready)
const $=q=>p.locator(q).first(), click=q=>$(q).click(), wait=n=>p.waitForTimeout(n), shot=async name=>{await wait(240);await p.screenshot({path:'work/'+name+'.png'})}
const act=id=>click('[data-act="'+id+'"]'), close=()=>act('close')
for(let [width,height] of [[1440,1000],[1200,800],[1024,800],[768,900],[610,900],[390,844],[320,640]]){
 await p.setViewportSize({width,height});await shot('web'+width)
 console.log(width,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('#categories').offsetHeight,document.querySelector('#cards').offsetTop,Array.from(document.querySelectorAll('.copy h3')).filter(h=>h.offsetHeight>35).map(h=>h.innerText)]))
}
await p.setViewportSize({width:390,height:844})
assert.equal(await p.locator('.card').count(),28)
assert.equal(await p.evaluate(()=>Array.from(document.images).filter(i=>i.naturalWidth>0).length),28)
const tracks=await p.evaluate(async()=>{
 const all=document.scripts[0].textContent.match(/data:audio\/mpeg;base64,[a-zA-Z0-9+/=]+/g)
 const ctx=new AudioContext()
 const aud=[]
 for(const uri of all){
  const buf=Uint8Array.from(atob(uri.split(',')[1]),c=>c.charCodeAt(0))
  const track=await ctx.decodeAudioData(buf.buffer)
  aud.push([track.duration,track.getChannelData(0).some(x=>Math.abs(x)>.05)])
 }
 await ctx.close()
 return aud
})
assert.equal(tracks.length,62)
assert(tracks.every(([duration,sound])=>duration>1&&sound))
console.log('旁白檢查',tracks.length,tracks.reduce((a,b)=>a+b[0],0))
await click('[data-play="0"]');await wait(380);assert(await p.evaluate(()=>clips.at(-1).currentTime>0))
await click('[data-play="0"]');assert(await p.evaluate(()=>clips.at(-1).paused))
await act('video');await wait(800);console.log('影片',await p.evaluate(()=>[document.querySelector('video').currentTime,document.querySelector('video').duration]));await shot('video')
assert(await p.evaluate(()=>document.querySelector('video').currentTime>0));await close()
await act('1B-1');await shot('detail');await click('#panel [data-play]');await wait(300);assert(await p.evaluate(()=>clips.at(-1).currentTime>0))
await click('#panel [data-love]');await close()
await click('[data-love="1B-6"]');await click('[data-love="1A-4"]');await act('saved')
for(const id of ['1A-4','1B-6','1B-1'])await click('[data-choose="'+id+'"]')
assert.equal(await p.locator('#sum .warn').count(),1)
await click('[data-choose="1B-1"]')
await click('[data-extra="1B-6"]');await click('[data-extra="1A-4"]')
console.log(await $('#sum').innerText())
assert((await $('#sum').innerText()).includes('8,170'))
await shot('saved');await close()
await p.reload();assert.equal(await $('#count').innerText(),'3')
await $('#grade').selectOption('1');await $('#period').selectOption('下午');await click('[data-cat="3"]')
assert.equal(await p.locator('.card').count(),3)
await $('#period').selectOption('中午');await act('reset');assert.equal(await p.locator('.card').count(),28)
for(const id of ['bubble','hoops']){
 await act('games');await click('#panel [data-act="'+id+'"]');await wait(300);await shot(id+'host')
 await click(id==='bubble'?'[data-btn="help"]':'[data-hp="say"]');await wait(300)
 console.log('玩法',id,await p.evaluate(()=>[clips.length,clips.at(-1)?.currentTime]))
 assert(await p.evaluate(()=>clips.at(-1).currentTime>0))
 await act('back');assert.equal(await $('#popupTitle').innerText(),'小遊戲樂園');await close()
}
await act('parent');await shot('parent')
if(family){
 const [download]=await Promise.all([p.waitForEvent('download'),click('a[download]')])
 assert.equal(await download.failure(),null)
}else{
 assert.equal(await p.locator('a[download]').count(),0)
 assert.equal(await p.locator('#panel a').count(),1)
}
await close()
await p.setViewportSize({width:320,height:640})
for(const id of await p.locator('.card .open').evaluateAll(els=>els.map(e=>e.dataset.act))){
 await p.evaluate(id=>document.querySelector('button[data-act="'+id+'"]').click(),id)
 assert(await p.evaluate(()=>{const el=document.querySelector('dialog');return el.scrollWidth<=el.clientWidth+1&&el.querySelector('#panel .desc').textContent.length>6&&el.querySelector('#panel .total')}))
 await p.evaluate(()=>document.querySelector('.close').click())
}
console.log('28 個班別全數開啟')
assert.deepEqual(errors,[])
console.log('通過')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
