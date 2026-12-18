const {chromium}=require(require('./runtime.cjs')+'playwright');
(async()=>{
const browser = await chromium.launch({channel:'chrome',headless:true});
try {
const page=await browser.newPage({viewport:{width:760,height:900},hasTouch:true});
page.setDefaultTimeout(3500);
page.on("pageerror",err=>console.error(err.message));
page.on("console",msg=>console.log(msg.text()));
await page.setContent('<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><style>body{margin:0}</style><div id="host"></div></html>');
await page.addScriptTag({path:'bubble.js'});
await page.evaluate(()=>window.cleanup=window.playBubbles(document.querySelector('#host'),{say:console.log,menu:()=>console.log('選單'),club:console.log}));
const take=async name=>{await page.waitForTimeout(600);await page.locator('#host').screenshot({path:'work/bubble'+name+'.png'})};
await take('wide');
await page.setViewportSize({width:300,height:650});
await take('small');
await page.locator('[data-btn="help"]').click();
await page.locator('[data-btn="sound"]').tap();
await page.locator('[data-id="2"]').first().tap();
await page.locator('[data-id="0"]').first().focus();
await page.keyboard.press("Enter");
await page.waitForTimeout(50);
await page.keyboard.press("ArrowRight");
for(let i=0;i<3;i++) await page.locator('[data-id="0"]:enabled').first().tap();
await take('win');
await page.locator('.bb-next').click();
await page.waitForTimeout(600);
for(let i of [0,0,0,0,1,1,1,1,2,2,3,3]) await page.locator('[data-id="'+i+'"]:enabled').nth((await page.locator('[aria-pressed=true][data-id]').count())?1:0).click();
await page.locator('.bb-next').click();
await take('stage3');
for(let i=0;i<4;i++) {await page.locator('[data-lit]:enabled').first().tap();await page.waitForTimeout(360)}
await take('end');
await page.locator('.bb-next').click();
await page.locator('.bb-again').click();
await page.setViewportSize({width:610,height:375});
await take('landscape');
await page.locator('[data-btn=menu]').click();
await page.evaluate(()=>cleanup());
console.log("測試通過");
}finally{await browser.close()}})();
