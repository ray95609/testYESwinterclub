const fs=require('fs');
const {chromium}=require(require('./runtime.cjs')+'playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
try{
const pg=await b.newPage({viewport:{width:1200,height:900}});
await pg.setContent('<meta charset="UTF-8"><style>*{margin:0}canvas{display:block;width:400px;height:300px;float:left}</style><script>window.games=[];window.registerGame=(...a)=>games.push(a)</script>');
await pg.addScriptTag({content:fs.readFileSync('mind.js','utf8')
  .replace('const stories=', 'g.view=()=>order;const stories=')
  .replace('let deck=', 'g.view=()=>deck;let deck=')
  .replace('const names=[\'鉛筆盒\'', 'g.view=()=>[items,want];const names=[\'鉛筆盒\'')
  .replace('bug(i,a,b,1.25);','bug(i,a,b,1.25);if(i===stage)g.loc=[a,b];')});
const info=await pg.evaluate(()=>{
  window.runs=games.map(([id,name,help,start])=>{
    let canvas=document.createElement('canvas');document.body.append(canvas);canvas.width=640;canvas.height=480;
    let g={id,name,ctx:canvas.getContext('2d'),score(a,b){g.points=[a,b]},hint(m){g.say=m},tone(){},burst(){},win(m){g.won=m}};
    start(g);g.draw(0,0);if(id==='1D-1')g.down(540,75);g.draw(.1,.03);return g
  });
  return games.map(a=>a.slice(0,3))
});
if(JSON.stringify(info)!==JSON.stringify(JSON.parse(fs.readFileSync('work/mind-meta.json','utf8'))))throw Error('語音資料不符');
await pg.screenshot({path:'work/mind-preview.png'});
console.log(await pg.evaluate(()=>{
  return runs.map(g=>{
    let t=.1;const step=(s=1)=>{for(let i=0;i<Math.round(s*30);i++){t+=1/30;g.draw(t,1/30)}};
    const drag=(x,y,a=x,b=y)=>{g.down(x,y);g.move?.(a,b);g.up?.(a,b)};
    if(g.id==='1A-4'){
      for(let p of [[3,3,0,0,3,3],[2,3,3,2,3,3,0,0]]){
        for(let i of p)drag(52+i*95,421);drag(567,422);step(4)
      }
    }
    if(g.id==='1A-6')for(let i=0;i<3;i++){
      for(let j=0;j<2;j++){let a=g.view().indexOf(j);if(a!==j)drag(150,192+a*107,150,192+j*107)}
      step(1.4)
    }
    if(g.id==='1B-2')for(let v=0;v<4;v++){
      g.view().forEach((a,i)=>{if(a===v)drag(92+i%4*152,168+195*(i>>2))});step(1)
    }
    if(g.id==='1B-6')for(let p of [[2],[1,5]]){for(let j of p)drag(41+j*62,271);drag(525,407);step(4)}
    if(g.id==='1B-8')for(let p of [[13],[2,6],[2,11,13]]){for(let j of p)drag(58+j%5*91,57+Math.floor(j/5)*91);step(1.2)}
    if(g.id==='1C-1')for(let p of [[[2,0],[2,2],[0,2],[0,4],[6,4],[6,2],[4,2],[4,0],[6,0],[4,0],[4,2],[6,2],[6,4]],[[1,0],[1,2],[0,2],[0,4],[2,4],[0,4],[0,2],[3,2],[3,0],[6,0]]]){
      for(let [a,b] of p)drag(83+a*79,82+b*79);step(1)
    }
    if(g.id==='2C-1')for(let i=0;i<240&&!g.won;i++){drag(...g.loc);step(1/30)}
    if(g.id==='1D-1'){const [items,want]=g.view();for(let v of want){let i=items.indexOf(v);drag(86+144*(i%3),233+147*Math.floor(i/3),552,290)}}
    if(g.id==='2D-1')for(let [x,y,a,b] of [[341,51,0,0],[486,73,2,0],[337,280,1,1],[487,295,2,2]])drag(x+31,y+31,61+65*a,173+65*b);
    step(1.3);
    return [g.id,g.won||'失敗：'+g.say,g.points]
  })
}))
}finally{await b.close()}
})()
