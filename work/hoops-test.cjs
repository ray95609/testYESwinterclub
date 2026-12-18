const {chromium}=require(require('./runtime.cjs')+'playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
try{
const page=await b.newPage({viewport:{width:810,height:800},hasTouch:true});
page.on('pageerror',e=>console.log('錯誤',e));
await page.setContent('<html lang="zh-TW"><meta name="viewport" content="width=device-width, initial-scale=1"><div style="max-width:760px;margin:auto"></div></html>');
await page.addScriptTag({path:'hoops.js'});await page.evaluate(()=>{window.clean=window.playHoops(document.querySelector('div'),{club:console.log,menu:console.log,say:console.log})});
await page.waitForTimeout(200);
await page.screenshot({path:'work/hoops.png'});
await page.setViewportSize({width:330,height:650});
await page.waitForTimeout(200);
await page.screenshot({path:'work/hoops-small.png'});
let canvas=page.locator('canvas');await canvas.focus();await page.keyboard.press('Space');
await page.waitForTimeout(2000);
console.log(await page.locator('[data-hp="score"]').innerText());
for (let i=0;i<4;i++){
  await page.waitForTimeout(420);
  let p=await canvas.evaluate(el=>{
    let w=el.width,h=el.height,ctx=el.getContext('2d'),img=ctx.getImageData(0,0,w,h).data;
    let total=0,x=0,y=0;
    for(let j=0;j<img.length;j+=4){
      if(j/4/w>h*.29&&j/4/w<h*.40&&img[j]>235&&img[j+1]<120&&img[j+2]<68){total++;x+=(j/4)%w;y+=Math.floor(j/4/w)}
    }
    return {x:x/total/w*el.offsetWidth,y:y/total/h*el.offsetHeight}
  });
  console.log(p);await canvas.tap({position:p,timeout:1800});await page.waitForTimeout(1660);console.log(await page.locator('[data-hp="score"]').innerText());
}
console.log(await page.locator('.hp-finish').isVisible());
await page.screenshot({path:'work/hoops-end.png'});
await page.locator('[data-hp="again"]').click({timeout:2000});await page.locator('[data-hp="sound"]').click();await page.locator('[data-hp="junior"]').click();await page.evaluate(()=>window.clean());
}finally{await b.close()}
})()

