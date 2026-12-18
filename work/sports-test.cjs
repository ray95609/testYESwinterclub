const {chromium}=require(require('./runtime.cjs')+'playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:860,height:1290}});p.on('console',m=>console.log(m.text()));
 await p.setContent('<meta charset=utf-8><style>body{background:#efefe8;margin:0}canvas{width:420px;margin:4px;vertical-align:top;border-radius:16px}</style>');
 await p.evaluate(()=>{window.games={};window.registerGame=(id,n,s,f)=>games[id]={n,s,f};});
 await p.addScriptTag({path:'sports.js'});
 await p.evaluate(meta=>{
   for(const [id,n,s] of meta){
     const d=games[id];if(n!==d.n||s!==d.s)throw Error(id+' 命名不一致');
     let t=0,won=false,num=0,last='',dt=.04;
     const cv=document.createElement('canvas');cv.width=640;cv.height=480;
     const g={ctx:cv.getContext('2d'),hint(s){last=s},score(n){num=n},burst(){},tone(){},win(s){won=true;console.log(id,n,s)}};
     d.f(g);const tick=seconds=>{for(let i=0;i<Math.round(seconds/dt)&&!won;i++){t+=dt;g.draw(t,dt)}};
     const drag=(x,y,a,b)=>{g.down(x,y);g.move(a,b);g.up(a,b);tick(.08)};
     tick(.20);
     if(id==='1B-12'){g.down(450,49);tick(.2)}
     const snapshot=cv.cloneNode(false);document.body.appendChild(snapshot);snapshot.getContext('2d').drawImage(cv,0,0);
     if(id==='1A-9'){for(let i=0;i<32&&!won;i++){const [x,y]=[[150,250],[400,65],[550,250],[400,400]][i%4];drag(400,250,x,y)}}
     if(id==='1B-10'){for(let poses of [[0,2],[2,0],[1,1],[0,0]]){for(let i=0;i<2;i++)drag(383+i*200,300,384+i*192,[184,272,355][poses[i]]);tick(1)}}
     if(id==='1A-11'){for(let i=0;i<44&&!won;i++){g.down(i%2?310:110,400);if(last.includes('水坑來了'))g.down(490,400);tick(.24)}}
     if(id==='1B-3'){drag(111,280,404,147);for(let [x,y] of [[265,361],[404,361],[543,361],[334,254],[474,254],[404,147]])drag(111,302+num*12,x,y)}
     if(id==='1B-4'){g.down(320,340);for(let i=0;i<560&&!won;i++){let row=g.ctx.getImageData(0,264,640,42).data,a=0,count=0;for(let j=0;j<row.length;j+=4)if(row[j]===255&&row[j+1]===221&&row[j+2]===69){a+=j/4%640;count++}if(count>24)g.move(a/count,360);tick(.08)}}
     if(id==='1B-5'){g.down(155,339);for(let i=0;i<280&&!won;i++){g.move([163,514,267,122,481][num],440);tick(.08)}}
     if(id==='1B-11'){for(let route of [[100,100],[533,533],[100,533]]){let [u,v]=route;drag(359,413,u,300);tick(.4);drag(u,310,v,113);tick(.4);drag(v,112,320,59);tick(1.2)}}
     if(id==='1B-12'){for(let seq of [[0,1,2],[2,2,0,1],[0,2,1,0,2]]){tick(5.6);for(let i of seq){g.down(115+i*205,308);tick(.32)}}}
     if(!won)console.error(id,'未過關',num,last)
   }
 },require('./sports-meta.json'));
 await p.screenshot({path:'work/sports-overview.png'});
 }finally{await b.close()}
})();
