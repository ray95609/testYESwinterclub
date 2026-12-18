const {createCanvas}=require(require('./runtime.cjs')+'@napi-rs/canvas'),fs=require('fs'),assert=require('assert');
let games=[];
global.registerGame=(id,label,desc,init)=>games.push({id,label,desc,init});
require('../craft.js');
assert.deepEqual(games.map(g=>[g.id,g.label,g.desc]),require('./craft-meta.json'));
const screen=createCanvas(960,720),end=createCanvas(960,720);
Math.random=()=>.011;
games.forEach(({id,label,init},i)=>{
const scene=createCanvas(640,480),ctx=scene.getContext('2d');
let t=0,count=0,total=0,done=false;
const g={ctx,score:(s,n)=>{count=s;total=n},hint(){},tone(){},burst(){},win(){done=true}};
init(g);
const draw=(d=.02)=>{t+=d;g.draw(t,d)},tap=(x,y)=>{g.down(x,y);g.up(x,y);draw()},drag=(x,y,u,v)=>{g.down(x,y);g.move(u,v);g.up(u,v);draw()};
draw();
screen.getContext('2d').drawImage(scene,(i%3)*320,Math.floor(i/3)*240,320,240);
switch(i) {
case 0:
[[255,102],[253,224],[320,253],[387,224],[385,102]].forEach(([x,y],j)=>drag(80+120*j,401,x,y));break;
case 1:
[[1,1],[4,0],[0,0],[2,1]].forEach(([x,y],j)=>{let l=j===0||j===3,a=j===3?2:0;drag(88+j*155-(l?42:21)+a*42,395-(l?21:42),122+66*(x+a+.5),90+66*(y+.5))});break;
case 2:
for(let j=0;j<300&&count<5;j++){draw(.045);tap(320,430)}break;
case 3:
g.down(130,266);for(let j=0;j<6;j++)g.move(j%2?130:510,255);g.up(130,266);break;
case 4:
[...'0111012221123211222101110'].forEach((n,j)=>{if(+n){tap(320+142*(n-2),410);tap(367+(j%5)*54,100+54*Math.floor(j/5))}});break;
case 5:
g.down(287,140);[[303,209],[419,106],[482,149],[409,240],[499,281],[435,359],[319,280],[289,339]].forEach(p=>g.move(...p));g.up(289,339);break;
case 6:
[1,0,1,2,3,0,1,3,1,0,1,0].forEach((n,k)=>{while(n++%4)tap(164+k%4*104,72+Math.floor(k/4)*104)});tap(320,420);draw(6);break;
case 7:
g.down(170,80);for(let x=170;x<480;x+=48)for(let y=80;y<432;y+=40)g.move(x,y);g.up(466,422);
[[205,246],[270,202],[330,265],[390,211],[435,251]].forEach(p=>tap(...p));break;
case 8:
for(let round=1;round<=3;round++){tap(320,420);draw(4.3);tap(126+194*((round+1)%3),252);draw(1.3)}break;
}
draw(3);
console.log(id,label,count,total,done);
end.getContext('2d').drawImage(scene,(i%3)*320,Math.floor(i/3)*240,320,240);
if(!done||count!==total)process.exitCode=1;
});
fs.writeFileSync('work/craft-first.png',screen.toBuffer('image/png'));
fs.writeFileSync('work/craft-end.png',end.toBuffer('image/png'));
