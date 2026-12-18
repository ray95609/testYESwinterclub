;(function(){
'use strict';
const navy='#17395c',sun='#ffcd47',coral='#f16958',mint='#39ba98',sky='#55aceb',cream='#fffcf1',blue='#2778c2',pink='#ff89ac',violet='#916cdb',pi=Math.PI,T=pi*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<r,inside=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h;
const mix=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ways=[[0,-1],[-1,0],[0,1],[1,0]], keys=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
function kit(g){
 const c=g.ctx;
 function box(x,y,w,h,r,f,s,b=3){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=b;c.stroke()}}
 function oval(x,y,w,h,f,s,b=3){c.beginPath();c.ellipse(x,y,w,h,0,0,T);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=b;c.stroke()}}
 function dot(x,y,r,f,s,b){oval(x,y,r,r,f,s,b)}
 function line(a,f,w=4,fill=false){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(fill){c.closePath();c.fillStyle=f;c.fill()}else{c.strokeStyle=f;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()}}
 function poly(a,f){line(a,f,0,true)}
 function arc(x,y,r,a,b,f,w){c.beginPath();c.arc(x,y,r,a,b);c.lineCap='round';c.strokeStyle=f;c.lineWidth=w;c.stroke()}
 function txt(str,x,y,n,f=navy,max=610){c.font='900 '+n+'px camp, sans-serif';c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y,max)}
 function grad(y,h,a,b){let p=c.createLinearGradient(0,y,0,y+h);p.addColorStop(0,a);p.addColorStop(1,b);return p}
 function at(x,y,r,k,fn){c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);fn();c.restore()}
 function star(x,y,r,f=sun,a=0){let pts=[];for(let i=0;i<10;i++){let s=r*(i%2?.48:1),k=a+i*pi/5;pts.push(x+s*Math.sin(k),y-s*Math.cos(k))}poly(pts,f)}
 function face(x,y,k){at(x,y,0,k,()=>{for(let s of [-1,1]){oval(s*12,-2,3,4,navy);oval(s*19,5,5,3,'#ff967c')}arc(0,1,5,.15,pi-.15,navy,2.5)})}
 function animal(i,x,y,k,r=0){
   at(x,y,r,k,()=>{let f=['#c8824d','#fffdf8','#ffad42','#84d676'][i];
   if(i===0||i===3)for(let s of [-1,1]){dot(s*22,-19,13,f);dot(s*22,-19,7,i===0?'#754539':cream)}
   if(i===1)for(let s of [-1,1])at(s*13,-25,s*.24,1,()=>{oval(0,0,9,23,f);oval(0,0,5,17,'#ffa6c5')});
   if(i===2)for(let s of [-1,1]){poly([s*31,-6,s*27,-36,s*7,-17],f);poly([s*27,-13,s*25,-29,s*15,-18],coral)}
   oval(0,4,33,27,'#0002');oval(0,0,33,27,f);
   if(i===0||i===2){oval(0,7,14,11,cream);oval(0,0,4,3,navy)}
   if(i===2)for(let j of [-9,0,9])line([j,-23,j,-16],'#bc6428',4);
   face(0,1,1.1)})
 }
 function skybg(t,n=375){box(0,0,640,480,0,grad(0,440,'#8ad9ff','#fbfcde'));
   dot(559,75,43,'#fff8c9');dot(559,75,35,sun);face(559,75,1);
   for(let i=0;i<5;i++){let x=(i*163+t*11)%810-80,y=72+(97*i)%147;oval(x,y,54,16,'#fffefa');dot(x-14,y-9,20,'#fffefa');dot(x+11,y-15,25,'#fffefa')}
   for(let i=0;i<5;i++)oval(i*176,n+90,150,140+40*Math.cos(i*3),'#92d9b0');
   for(let i=0;i<5;i++)oval(i*177+84,n+130,159,141,'#b8e880');
   box(0,n+35,640,480,0,'#b8e880');
   for(let i=0;i<25;i++){let x=i*181%640,y=n+25+i*37%131;dot(x,y,5,cream);dot(x,y,2,sun)}
 }
 function mat(a,b){box(0,0,640,480,0,grad(0,480,a,b));for(let i=0;i<65;i++)star(i*71%640,i*113%480,i%2?10:5,'#ffffff70',i)}
 function btn(x,y,w,h,m,f=blue,n=28){box(x,y+6,w,h,17,'#172a5540');box(x,y,w,h,17,f,cream,3);txt(m,x+w/2,y+h/2,n,f===cream||f===sun?navy:cream,w-10)}
 function yes(x,y,n){g.tone(500+n*80,.15);g.burst(x,y)}
 return {c,box,oval,dot,line,poly,arc,txt,grad,at,star,face,animal,skybg,mat,btn,yes}
}
registerGame('1A-4','方塊島程式家','按方向鍵，排出一串指令，再按出發，帶小機器人走到寶石那裡。',function(g){
 const {skybg,box,oval,line,poly,btn,txt,at,face,star,dot,yes}=kit(g);
 const paths=[[[0,2],[1,2],[2,2],[2,1],[2,0],[3,0],[4,0]],[[0,0],[0,1],[1,1],[2,1],[2,2],[3,2],[4,2],[4,1],[4,0]]];
 let stage=0,plan=[],run=false,elapsed=0,step=0,pos=paths[0][0],wait=0;
 function guide(){g.hint('第 '+(stage+1)+' 關｜排好箭頭，再按出發！');g.score(stage,2)}
 guide();
 function press(i){
   if(run||wait||stage===2)return;
   if(i===4){plan.pop();guide()}
   else if(i===5){
     if(!plan.length){g.hint('先按方向鍵，排好路線！');return}
     run=true;step=elapsed=0;g.hint('跟著指令走，出發！')
   }else if(plan.length<8)plan.push(i);else g.hint('排滿了！按退一格可以修改。');
   g.tone(400+i*65,.08)
 }
 g.down=(x,y)=>{if(y>=378&&y<465&&x>=12)press(x<390?Math.min(3,Math.floor((x-12)/95)):x<506?4:5)};
 g.key=k=>{let i=keys.indexOf(k);if(i>=0)press(i);if(k==='Enter')press(5);if(k==='Backspace')press(4)};
 function arrow(i,x,y,f){at(x,y,[0,-pi/2,pi,pi/2][i],1,()=>{line([-13,-2,0,-16,13,-2],f,7);line([0,-14,0,16],f,7)})}
 g.draw=(t,dt)=>{
   skybg(t,500);
   if(stage===2)return;
   let path=paths[stage],last=path.at(-1);
   if(wait>0){wait=Math.max(0,wait-dt);if(!wait){stage++;if(stage===2){g.win('兩座方塊島都拿到寶石了！');return}path=paths[stage];last=path.at(-1);plan=[];pos=path[0];guide()}}
   if(run){
     elapsed+=dt;
     if(elapsed>=.36){
       let d=ways[plan[step]],next=[pos[0]+d[0],pos[1]+d[1]];
       step++;elapsed=0;
       if(!path.some(p=>p[0]===next[0]&&p[1]===next[1])){
         g.hint('第 '+step+' 步會掉下去，換個方向吧！');plan.length=step-1;pos=path[0];run=false;g.tone(225,.18)
       }else{
         pos=next;g.tone(520,.1);
         if(pos[0]===last[0]&&pos[1]===last[1]){
           run=false;wait=.58;g.score(stage+1,2);yes(320,170,3)
         }else if(step===plan.length){run=false;pos=path[0];if(step>=8)plan=[];g.hint('還差幾步，接著排箭頭吧！')}
       }
     }
   }
   const X=j=>136+j*92,Y=j=>65+j*80;
   for(let y=0;y<3;y++)for(let x=0;x<5;x++){
     let a=X(x),b=Y(y);
     if(!path.some(p=>p[0]===x&&p[1]===y)){oval(a,b+8,31,11,'#499cc733');continue}
     box(a-45,b-15,90,70,11,'#955446');box(a-45,b-16,90,61,10,'#c8844c');
     box(a-45,b-24,90,62,10,'#53a675');box(a-45,b-30,90,58,10,'#a5e776','#deff98');
     for(let j of [-1,0,1])box(a+25*j-6,b+40,12,6,1,'#ad6643')
   }
   if(!wait)at(X(last[0]),Y(last[1])-14+5*Math.sin(t*4),0,1,()=>{
      poly([-29,-5,-16,-21,16,-21,29,-5,0,25],violet);poly([-15,-5,0,-21,15,-5,0,25],'#f494ff');poly([-29,-5,-16,-21,0,-21,-15,-5],'#ffe2ff');star(24,-22,10,cream,t)
   });
   let d=run?ways[plan[step]]:[0,0],u=run?elapsed/.36:0;
   at(X(pos[0]+d[0]*u),Y(pos[1]+d[1]*u)-13-15*Math.sin(u*pi),0,1,()=>{
     oval(0,19,29,8,'#20387722');line([0,-20,0,-34],navy);dot(0,-34,6,coral);box(-23,-4,46,22,7,blue);box(-32,-26,64,36,10,cream,blue);face(0,-9,1)
   });
   for(let i=0;i<8;i++){let x=26+74*i;box(x,300,68,64,13,run&&i===step?sun:cream,'#65a9bd');if(i<plan.length)arrow(plan[i],x+34,332,navy);else txt(i+1,x+34,332,24,'#839cb5')}
   for(let i=0;i<4;i++){btn(12+i*95,382,88,78,'',blue);arrow(i,56+i*95,421,cream)}
   btn(392,382,108,78,'退一格',cream,25);btn(508,382,120,78,'出發',sun)
 }
});
registerGame('1A-6','故事拼拼樂','把三張故事卡拖到正確的位置，排成一段讀得通的小故事。',function(g){
 const {skybg,box,txt,animal,star,oval,line,poly,at,yes,btn}=kit(g);
 const stories=[['小熊出門了','先穿好雨衣','再拿起雨傘','最後走出家門'],['小兔種花','小兔埋下種子','種子冒出綠芽','開出一朵紅花'],['小貓做蛋糕','先拌好麵糊','接著放進烤箱','最後插上蠟燭']];
 let level=0,order,held=-1,dy=0,cy=0,wait=0,sel=-1;
 function begin(){order=mix([[1,2,0],[2,0,1],[2,1,0]])[0];g.score(level,3);g.hint('把卡片拖上拖下，依照故事順序排好！')}
 begin();
 const row=y=>clamp(Math.floor((y-139)/107),0,2);
 g.down=(x,y)=>{if(y<134||wait||level===3)return;held=row(y);dy=y-192-held*107;cy=y-dy};
 g.move=(x,y)=>{if(held>=0)cy=clamp(y-dy,142,433)};
 function swap(i,j){
   if(i!==j)[order[i],order[j]]=[order[j],order[i]];
   sel=-1;g.tone(486,.12);
   if(order.every((v,k)=>v===k)){wait=1.2;yes(320,231,3);g.score(level+1,3);g.hint('讀起來好順！故事完成了！')}
   else g.hint('再讀一次，想想哪件事先發生？')
 }
 g.up=(x,y)=>{if(held<0)return;let j=row(y),i=held;held=-1;if(i===j&&sel===-1)sel=i;else swap(i===j?sel:i,j)};
 g.key=k=>{if(wait||level===3)return;if(k==='ArrowUp'||k==='ArrowDown'){let i=sel<0?0:sel,j=(i+(k==='ArrowDown'?1:2))%3;swap(i,j);sel=j}};
 function prop(j,x,y){at(x,y,0,.91,()=>{
   if(level===0){
     if(!j){poly([-20,-23,20,-23,35,8,24,14,18,6,21,32,-21,32,-18,6,-24,14,-35,8],sun);line([0,-20,0,27],coral,3);line([-12,-21,0,-9,12,-21],cream,5)}
     if(j===1){line([0,-28,0,27,8,31,13,24],navy);oval(0,-5,33,21,coral);box(-35,-4,70,23,1,cream);line([0,-5,0,26],navy);poly([-16,-5,0,-27,16,-5],pink)}
     if(j===2){box(-24,-15,48,42,3,'#ffa26e');poly([-33,-13,0,-37,33,-13],coral);box(-9,1,18,26,2,blue)}
   }else if(level===1){
     oval(0,22,32,10,'#b4774b');
     if(j){line([0,20,0,-9],mint);oval(-11,4,12,6,mint);oval(10,-6,10,6,mint)}
     else oval(0,8,10,13,sun);
     if(j===2){for(let i=0;i<5;i++)oval(13*Math.sin(i*T/5),-17+13*Math.cos(i*T/5),10,10,coral);oval(0,-17,9,9,sun)}
   }else{
     if(!j){line([-18,-26,0,7],navy,7);oval(0,9,30,19,sky);oval(0,0,30,11,sun)}
     if(j===1){box(-33,-29,66,58,6,blue);box(-25,-13,50,31,4,navy);oval(0,7,17,8,sun);for(let i=-1;i<2;i++)oval(i*15,-21,4,4,cream)}
     if(j===2){box(-32,-5,64,31,6,'#b4774b');box(-33,-8,66,13,5,pink);line([0,-10,0,-22],blue,6);oval(0,-30,5,8,sun)}
   }
 })}
 g.draw=(t,dt)=>{
   skybg(t,329);if(level===3)return;
   if(wait>0){wait=Math.max(0,wait-dt);if(!wait){if(++level===3){g.win('三篇故事排好了，你是小小故事家！');return}begin()}}
   animal(level,104,79+5*Math.sin(t*4),1.42);box(165,26,335,87,36,cream);txt(stories[level][0],332,68,38);
   function card(i,y){let chosen=i===held||i===sel;box(93,y-41,506,94,22,'#28405b44');box(93,y-47,506,93,22,cream,chosen?coral:wait?mint:'#b1d3df',5);
     prop(order[i],157,y);txt(stories[level][order[i]+1],366,y,36,navy,317);
     for(let j=-1;j<2;j++)line([540,y+j*10,570,y+j*10],'#8aacbf',5)}
   for(let i=0;i<3;i++){let y=192+i*107;btn(20,y-31,62,62,i+1,sun);if(i!==held)card(i,y)}
   if(held>=0)card(held,cy)
 }
});
registerGame('1B-2','森林翻翻棋','一次翻兩張棋子，找出一模一樣的小動物。記住牠們躲在哪裡喔！',function(g){
 const {mat,box,oval,dot,txt,animal,star,at,yes}=kit(g);
 let deck=mix([0,1,2,3,0,1,2,3]),opened=[],done=new Set(),wait=0,flip=Array(8).fill(0),turns=0,focus=-1;
 g.score(0,4);g.hint('翻兩張，找到相同的動物！');
 function click(i){if(wait||done.has(i)||opened.includes(i)||i<0)return;
   g.tone(464+deck[i]*77,.15);opened.push(i);
   if(opened.length===2){wait=.94;turns++}
 }
 g.key=k=>{let i=keys.indexOf(k);if(i!==-1)focus=focus<0?0:(focus+8+[-4,-1,4,1][i])%8;if(k==='Enter'||k===' ')click(focus)};
 g.down=(x,y)=>{if(inside(x,y,16,75,608,390))click(Math.floor((x-16)/152)+4*Math.floor((y-75)/195))};
 g.draw=(t,dt)=>{
   mat('#9cddaf','#329a85');
   if(wait>0&&(wait-=dt)<=0){
     wait=0;let [a,b]=opened;
     if(deck[a]===deck[b]){
       done.add(a);done.add(b);yes(92+b%4*152,172+195*(b>>2),done.size/2);g.score(done.size/2,4);g.hint('找到一對！繼續翻翻看。');
       if(done.size===8)g.win('翻了 '+turns+' 次，動物都找到好朋友了！')
     }else g.hint('記住牠們躲在哪，再試一次！');
     opened=[]
   }
   box(124,12,392,53,25,cream);txt('翻了 '+turns+' 次　找到 '+done.size/2+' 對',320,38,29);
   deck.forEach((v,i)=>{
     let x=92+i%4*152,y=168+195*(i>>2),show=done.has(i)||opened.includes(i);
     flip[i]=clamp(flip[i]+(show?1:-1)*dt*5,0,1);
     at(x,y,0,1,()=>{g.ctx.scale(Math.max(.025,Math.abs(Math.cos(pi*flip[i]))),1);
       let f=flip[i]>.5;
       box(-68,-79,136,174,20,'#134f56');box(-68,-87,136,174,20,f?cream:'#2677ad',focus===i?coral:done.has(i)?sun:cream,5);
       box(-56,-75,112,150,14,null,f?'#f7ce87':'#7dcfed',3);
       if(f){animal(v,0,-4+3*Math.sin(t*5),1.41);txt(['小熊','小兔','小貓','青蛙'][v],0,54,24)}
       else{for(let a of [-1,1])for(let b of [-1,1])star(39*a,58*b,8,'#9cdff6');dot(0,0,37,'#154e80');star(0,0,31,sun,.12*Math.sin(t*3+i))}
     })
   })
 }
});

registerGame('1B-6','彈跳關卡設計師','把彈簧放在合適的地板上，再按試玩，幫小兔子跳過水坑，跑到旗子旁。',function(g){
 const {skybg,box,line,poly,animal,txt,star,arc,btn,yes,dot}=kit(g);
 let level=0,springs=[],holes=[[3,4],[2,3,6,7]],run=false,pos=0,jump=-1,fall=0,wait=0;
 function guide(){g.score(level,2);g.hint('點地板放 '+(level+1)+' 個彈簧，每個能向右跳 3 格！')}
 guide();
 function test(){
   if(run||wait||level===2)return;
   if(springs.length<=level){g.hint('還有彈簧沒放好！點一下草地放彈簧。');return}
   run=true;pos=0;jump=-1;fall=0;g.hint('小兔子出發囉！')
 }
 function put(i){
   if(level===2||run||wait||i<0||i>8||holes[level].includes(i))return;
   if(springs.includes(i))springs=springs.filter(v=>v!==i);
   else{if(springs.length>level)springs.shift();springs.push(i)}
   g.tone(620,.09);guide()
 }
 g.down=(x,y)=>{if(y>=381&&x>398)test();else if(y>=381&&x<214&&!run&&!wait){springs=[];guide()}else if(y<370)put(Math.floor((x-10)/62))};
 g.key=k=>{if(k==='Enter')test();else if(/^[1-9]$/.test(k))put(+k-1)};
 const X=i=>41+i*62;
 g.draw=(t,dt)=>{
   skybg(t,295);if(level===2)return;
   if(wait>0){wait=Math.max(0,wait-dt);if(!wait){if(++level===2){g.win('你設計的兩關都能順利過關！');return}springs=[];pos=0;guide()}}
   if(run){
     if(fall>0){fall+=dt;if(fall>.55){run=false;pos=fall=0;g.hint('差一點！把彈簧移到水坑前一格。')}}
     else{
       let p=pos;pos+=dt*2.9;
       for(let i=Math.ceil(p);i<=pos;i++){
         if(jump!==-1&&i>=jump+3)jump=-1;
         if(jump!==-1)continue;
         if(i>=9){pos=9;run=false;wait=.68;g.score(level+1,2);yes(600,178,3);break}
         if(springs.includes(i)){jump=i;g.tone(805,.2)}
         else if(holes[level].includes(i)){fall=.01;pos=i;g.tone(180,.2);break}
       }
     }
   }
   box(21,22,427,62,27,cream);txt('第 '+(level+1)+' 關　彈簧可跳 3 格',234,54,29);
   box(0,283,640,197,0,'#62c9ef');
   for(let i=0;i<22;i++)arc((i*123+t*28)%670-20,285+i*19%93,10,.4,pi-.4,cream,3);
   line([599,246,599,128],navy,6);dot(599,128,8,sun);poly([596,132,518,152+Math.sin(t*5)*7,596,180],coral);star(572,156,13,sun);
   for(let i=0;i<10;i++){
     let x=X(i);if(holes[level].includes(i))continue;
     box(x-30,245,60,111,9,'#b7744e');box(x-30,244,60,22,7,'#379979');box(x-30,239,60,18,7,'#99e65f');
     txt(i+1,x,305,30,cream);
     if(springs.includes(i)){
       line([x-17,244,x+16,236,x-16,226,x+16,216,x-17,207],navy,6);box(x-27,195,54,15,6,coral,cream);
       if(!run)for(let j=1;j<14;j++)dot(x+186*j/14,186-78*Math.sin(pi*j/14),4.7,'#f69322')
     }
   }
   let y=210-(jump===-1?0:107*Math.sin((pos-jump)*pi/3))-(!run?3*Math.sin(t*4):7*Math.abs(Math.sin(pos*pi)))+fall*250;
   animal(1,X(pos),y,.92,jump===-1?0:.23);
   btn(18,379,182,77,'重放彈簧',cream,27);txt('剩 '+(level+1-springs.length)+' 個',305,417,30);btn(409,379,214,77,'試玩',sun,32)
 }
});
registerGame('1B-8','圍棋包圍戰','用黑棋堵住白棋上下左右的出口。把白棋圍起來，就能提走它！',function(g){
 const {mat,box,line,grad,dot,arc,txt,yes,btn}=kit(g);
 const levels=[[[12],[7,11,17]],[[0,1],[5]],[[6,7,12],[1,5,8,17]]];
 let stage=0,black,white,free,wait=0,tip=false,focus=-1;
 const X=i=>58+i%5*91,Y=i=>57+Math.floor(i/5)*91;
 function setup(){
   white=levels[stage][0];black=[...levels[stage][1]];tip=false;
   free=[...new Set(white.flatMap(i=>ways.map(([a,b])=>i%5+a<0||i%5+a>4?-1:i+a+5*b)))].filter(i=>i>=0&&i<25&&!white.includes(i)&&!black.includes(i));
   g.hint('一起圍白棋，斜對角不算出口喔！');g.score(stage,3)
 }
 setup();
 function play(i){
   if(wait||stage===3||black.includes(i)||white.includes(i))return;
   if(!free.includes(i)){g.hint('這裡離白棋太遠了！按提示找出口。');g.tone(234,.12);return}
   free=free.filter(j=>j!==i);black.push(i);g.tone(420,.1);
   if(!free.length){wait=1;yes(X(i),Y(i),2);g.hint('沒有出口了，提走白棋！');g.score(stage+1,3)}
   else g.hint('還剩 '+free.length+' 個出口，再找找！')
 }
 g.down=(x,y)=>{if(x>464){if(y>226)tip=!tip;return}for(let i=0;i<25;i++)if(near(x,y,X(i),Y(i),45))play(i)};
 g.key=k=>{if(keys.includes(k))focus=(Math.max(0,focus)+25+[-5,-1,5,1][keys.indexOf(k)])%25;else if(k==='Enter'&&focus>=0)play(focus)};
 g.draw=(t,dt)=>{
   mat('#a9e5dd','#5abdbc');if(stage===3)return;
   if(wait>0){wait=Math.max(0,wait-dt);if(!wait){if(++stage===3){g.win('三次包圍成功，你找到白棋的氣了！');return}setup()}}
   box(14,16,452,457,20,'#af683d');box(14,8,452,452,20,grad(8,452,'#ffe3a3','#eeb45d'));
   for(let i=0;i<16;i++)line([27,27+i*27,248,24+i*27,452,28+i*27],'#d495431f',5);
   for(let i=0;i<5;i++){line([58,Y(i*5),422,Y(i*5)],'#854635',3);line([X(i),57,X(i),421],'#854635',3)}
   for(let i of [6,8,12,16,18])dot(X(i),Y(i),6,'#6c3925');
   function stone(x,y,w,r=34){if(r<=0)return;dot(x,y+5,r,'#583e3650');dot(x,y,r,grad(y-r,r*2,w?'white':'#48617a',w?'#e1e5f2':'#0e192e'));arc(x,y,r*.75,3.7,4.72,'#fff7',4)}
   black.forEach(i=>stone(X(i),Y(i),false));white.forEach(i=>stone(X(i),Y(i),true,34*Math.min(1,wait?wait*2:1)));
   if(tip)free.forEach(i=>dot(X(i),Y(i),21+4*Math.sin(t*5),'#fffc',coral,5));
   if(focus>=0)dot(X(focus),Y(focus),39,null,blue,4);
   box(477,43,149,365,26,cream);txt('第 '+(stage+1)+' 關',552,82,30);
   stone(552,151,false);txt('還有',552,226,27);txt(free.length+' 個出口',552,271,27);
   btn(485,315,133,67,tip?'藏起來':'提示',sun)
 }
});
registerGame('1C-1','鑰匙迷宮大冒險','用手指帶著小熊走過迷宮，先拿鑰匙，再去打開寶箱。',function(g){
 const {mat,box,line,dot,txt,animal,star,yes}=kit(g);
 const maps=[['...#..K','##.#.##','...#...','.#####.','......X'],['..#...X','#.#.#.#','....#..','.#####.','..K#...']];
 let stage=0,px=0,py=0,has=false,drag=false,wait=0,trail=[[0,0]];
 function guide(){g.score(stage,2);g.hint('拖小熊走，或點隔壁的格子。先找金鑰匙！')}
 guide();
 const X=i=>83+79*i,Y=i=>82+79*i;
 function walk(i){
   if(i<0||wait||stage===2)return;
   let x=px+ways[i][0],y=py+ways[i][1],v=maps[stage][y]?.[x];
   if(!v||v==='#')return;
   px=x;py=y;g.tone(340+(x+y)*28,.055);
   let j=trail.findIndex(a=>a[0]===x&&a[1]===y);
   if(j>=0)trail.length=j+1;else trail.push([x,y]);
   if(v==='K'&&!has){has=true;yes(X(x),Y(y),3);g.hint('有鑰匙了！帶小熊走到寶箱。')}
   if(v==='X'){if(has){wait=.86;drag=false;yes(X(x),Y(y),5);g.score(stage+1,2)}else g.hint('寶箱鎖住了，先去找鑰匙！')}
 }
 function follow(x,y){
   if(!drag||wait)return;
   let a=Math.round((x-83)/79),b=Math.round((y-82)/79);
   for(let j=0;j<7;j++){
     if(px===a&&py===b)break;
     if(px!==a&&py!==b)break;
     walk(px===a?(py<b?2:0):(px<a?3:1))
   }
 }
 g.down=(x,y)=>{drag=true;follow(x,y)};
 g.move=follow;g.up=()=>drag=false;g.key=k=>walk(keys.indexOf(k));
 g.draw=(t,dt)=>{
   mat('#b6e9fb','#49acca');if(stage===2)return;
   if(wait>0){wait=Math.max(0,wait-dt);if(!wait){if(++stage===2){g.win('兩個寶箱都打開了！');return}px=py=0;has=false;trail=[[0,0]];guide()}}
   box(29,30,582,428,25,'#257d77');box(32,31,576,418,25,'#7cca82');
   maps[stage].forEach((row,j)=>[...row].forEach((v,i)=>{
     let x=X(i),y=Y(j);
     if(v==='#'){dot(x,y+5,33,'#338265');dot(x,y,32,'#47b472');dot(x-7,y-9,22,'#99d759');dot(x-11,y-17,5,'#daf698');return}
     box(x-39,y-39,78,78,8,'#fff1c9');
     if(v==='K'&&!has){y+=4*Math.sin(t*4);dot(x-12,y-10,17,'#ffe599','#df8614',7);line([x,y,x+22,y+22,x+29,y+15],'#df8614',10);line([x+13,y+13,x+20,y+6],'#df8614',8);star(x+17,y-17,11,sun,t)}
     if(v==='X'){box(x-31,y-12,62,39,7,'#a45b34','#e69f37',5);box(x-31,y-24,62,25,8,coral,'#e69f37',5);dot(x,y,10,sun);if(wait)star(x,y-43,22,sun,t)}
   }));
   if(trail.length>1)line(trail.map(([a,b])=>[X(a),Y(b)]).flat(),'#ffb64280',9);
   animal(0,X(px),Y(py)+Math.sin(t*6)*2,1.02);if(has)star(X(px)+22,Y(py)-22,14,sun,t)
 }
});

registerGame('2C-1','小小生態攝影師','拖動相機，跟著指定的小昆蟲。讓牠留在圓圈裡，直到拍照成功！',function(g){
 const {skybg,oval,dot,arc,line,face,txt,box,at,yes}=kit(g);
 let x=320,y=282,drag=false,stage=0,meter=0,flash=0,clock=0,hold=false;
 const names=['蜜蜂','蝴蝶','瓢蟲'];
 function goal(){g.hint('跟著'+names[stage]+'，留在圓圈裡一秒鐘！');g.score(stage,3)}
 function bug(i,x,y,s){
   at(x,y,.12*Math.sin(clock*5),s,()=>{
     let w=15+6*Math.sin(clock*24);
     for(let a of [-1,1]){
       line([a*6,-8,a*14,-25],navy,3);dot(a*14,-25,4,navy);
       if(i===0)oval(a*19,-12,w,10,cream,sky,2);
       if(i===1){
         oval(a*w,-9,w,20,violet);oval(a*w,11,w*.8,13,pink);
         dot(a*w,-12,7,'#fff4b9');dot(a*w,11,4,cream)
       }
     }
     if(i===0){
       oval(0,5,21,24,sun,navy);line([-16,15,16,15],navy,5);line([-10,23,10,23],navy,4);face(0,-1,.73)
     }else if(i===1){oval(0,5,8,23,navy);dot(0,-7,14,'#ffe69f');face(0,-9,.56)}
     else{dot(0,4,25,'#f14d4e',navy);line([0,1,0,28],navy,3);for(let a of [-1,1]){dot(a*16,5,5,navy);dot(a*10,17,4,navy)}dot(0,-12,15,navy);for(let a of [-1,1])dot(a*6,-14,3,cream)}
   })
 }
 goal();
 g.down=(a,b)=>{drag=true;hold=true;x=a;y=b};g.move=(a,b)=>{if(drag){x=a;y=b}};g.up=()=>drag=false;
 g.key=k=>{if(!keys.includes(k))return;let d=ways[keys.indexOf(k)];x=clamp(x+24*d[0],0,640);y=clamp(y+24*d[1],0,480);hold=true};
 g.draw=(t,dt)=>{
   skybg(t,288);clock+=dt;
   for(let i=0;i<9;i++){
     let a=46+68*i,b=385+34*Math.sin(i*19);
     line([a,b,a,485],'#4ba771',7);
     for(let j=0;j<6;j++)dot(a+18*Math.cos(j*T/6),b+18*Math.sin(j*T/6),13,[cream,pink,'#fffca3'][i%3]);
     dot(a,b,13,sun)
   }
   box(13,11,462,75,27,cream);bug(Math.min(stage,2),71,51,.98);txt(stage===3?'相簿完成！':'找'+names[stage]+'，跟著牠！',278,49,32);
   for(let i=0;i<3;i++){
     let a=320+222*Math.sin(clock*(.51+.06*i)+i*2.1),b=246+107*Math.cos(clock*(.77+.09*i)+i*2.1);
     if(i<stage)continue;
     bug(i,a,b,1.25);
     if(i===stage&&!flash&&hold){
       meter=clamp(meter+(near(x,y,a,b,74)?dt:-dt*.65),0,1);
       if(meter===1){meter=0;flash=.48;yes(a,b,i+1);hold=false;if(++stage===3){g.score(3,3);g.win('三張昆蟲特寫都拍到了！')}else goal()}
     }
   }
   dot(x,y,81,'#fff2',navy,9);dot(x,y,81,null,cream,4);
   for(let i=0;i<4;i++){let a=i*pi/2;line([x+67*Math.cos(a),y+67*Math.sin(a),x+93*Math.cos(a),y+93*Math.sin(a)],navy,6)}
   if(meter)arc(x,y,81,-pi/2,T*meter-pi/2,sun,12);
   if(flash){g.ctx.globalAlpha=flash*1.9;box(0,0,640,480,0,cream);g.ctx.globalAlpha=1;flash=Math.max(0,flash-dt)}
 }
});
registerGame('1D-1','書包記憶王','記住清單上的物品，蓋住清單後，把要帶的東西拖進書包。忘記了可以偷看喔！',function(g){
 const {mat,oval,box,line,poly,face,txt,at,dot,star,btn,yes}=kit(g);
 const names=['鉛筆盒','水壺','故事書','積木','皮球','帽子'];
 const items=mix([0,1,2,3,4,5]),want=[0,...mix([1,2,3,4,5]).slice(0,2)];
 let got=[],view=true,held=-1,x=0,y=0,focus=0;
 const X=i=>86+144*(i%3),Y=i=>233+147*Math.floor(i/3);
 g.hint('記好三樣東西，再按「記好了」！');g.score(0,3);
 function item(i,x,y,s){at(x,y,0,s,()=>{
   if(i===0){box(-42,-23,84,46,11,sky,blue);line([-41,-10,41,-10],navy);box(18,-14,9,19,4,sun);star(-18,6,12,sun)}
   if(i===1){box(-17,-38,34,23,6,blue);box(-23,-23,46,61,12,sky,blue);box(-22,-11,44,33,5,'#98ebfe');face(0,4,.84)}
   if(i===2){box(-30,-34,60,72,6,navy);box(-27,-31,55,64,6,cream);box(-30,-38,60,66,6,coral);line([-21,-36,-21,25],'#b1404e');star(2,-6,20,sun)}
   if(i===3){for(let a of [-1,1]){box(a*19-17,1,34,34,4,a>0?mint:blue);box(a*18-9,-5,18,6,2,cream)}poly([-38,-6,0,-38,38,-6],coral)}
   if(i===4){dot(0,0,35,sun,navy);line([-34,0,34,0],navy);line([0,-34,0,34],navy);line([-22,-25,-14,0,-22,25],navy);line([22,-25,14,0,22,25],navy)}
   if(i===5){oval(0,-2,33,29,violet);box(-40,5,80,18,8,pink);dot(0,-33,10,sun);star(0,-10,12,sun)}
 })}
 function toggle(){view=!view;g.hint(view?'記好三樣東西，再按「記好了」！':'把記住的東西拖到右邊的書包。')}
 function add(i){if(got.includes(i)||i<0)return;
   if(!want.includes(i)){g.hint('這個不在清單上，再想一想！');g.tone(255,.16);return}
   got.push(i);yes(533,282,got.length);g.score(got.length,3);
   if(got.length===3)g.win('書包整理好，準備上學囉！');else g.hint('裝好了！還差 '+(3-got.length)+' 樣。')
 }
 g.down=(a,b)=>{if(a>425&&b<149){toggle();return}if(view)return;let i=items.findIndex((v,j)=>near(a,b,X(j),Y(j),70));if(i>=0&&!got.includes(items[i])){held=i;x=a;y=b}};
 g.move=(a,b)=>{if(held!==-1){x=a;y=b}};
 g.up=(a,b)=>{if(held!==-1&&a>425&&b>148)add(items[held]);held=-1};
 g.key=k=>{if(k==='Enter'||k===' '){if(view)toggle();else add(items[focus])}else if(keys.includes(k))focus=(focus+6+[-3,-1,3,1][keys.indexOf(k)])%6};
 g.draw=t=>{
   mat('#fff1bb','#ffbc88');
   box(17,14,606,123,22,cream);
   for(let i=0;i<3;i++){
     let a=want[i];if(view||got.includes(a)){item(a,X(i),56,.82);txt(names[a],X(i),108,24)}
     else{dot(X(i),76,40,'#e6e8fa');txt('？',X(i),76,43)}
   }
   btn(445,37,159,73,view?'記好了':'偷看',blue,28);
   box(500,179,65,58,19,null,navy,12);box(448,209,171,214,44,'#cb5749',navy,5);box(450,208,167,192,41,'#fa7b55');
   box(458,219,152,52,22,'#703750');box(466,293,135,98,27,sun);face(534,337,1.88);
   got.forEach((i,j)=>item(i,487+j*46,244,.52));
   items.forEach((v,i)=>{
     let a=X(i),b=Y(i);
     box(a-63,b-68,125,136,19,got.includes(v)?'#ffd498':cream,focus===i?blue:null);
     if(got.includes(v))star(a,b,29,cream);
     else if(i!==held){item(v,a,b-14,1);txt(names[v],a,b+42,24)}
   });
   if(held>=0)item(items[held],x,y-22,1.25);
   if(view){box(6,148,628,324,23,'#234461de');txt('記住上面的三樣東西',320,280,39,cream);txt('準備好就按「記好了」',320,350,31,sun)}
 }
});
registerGame('2D-1','便當拼圖師','把不同形狀的食物拖進便當盒，不能重疊，也不能留下空格。',function(g){
 const {mat,box,line,poly,face,dot,oval,txt,star,btn,at,yes}=kit(g);
 const shapes=[[[0,0],[1,0],[0,1],[0,2]],[[0,0],[1,0],[1,1]],[[0,0],[1,0],[0,1]],[[0,0],[1,0]]],home=[[341,51],[486,73],[337,280],[487,295]],size=65;
 const target=[[0,0],[2,0],[1,1],[2,2]],ox=30,oy=142,placed=[null,null,null,null];
 let held=-1,x=0,y=0,dx=0,dy=0,tip=false,focus=0;
 function score(){let n=placed.filter(Boolean).length;g.score(n,4);if(n===4)g.win('便當裝得剛剛好，開動囉！')}
 g.hint('拖進左邊的便當盒，放好的食物也能移動。');score();
 const pos=i=>placed[i]?[ox+size*placed[i][0],oy+size*placed[i][1]]:home[i];
 function valid(i,a,b){
   return shapes[i].every(([u,v])=>a+u>=0&&a+u<4&&b+v>=0&&b+v<3&&!placed.some((p,k)=>p&&k!==i&&shapes[k].some(([j,l])=>j+p[0]===a+u&&l+p[1]===b+v)))
 }
 function locate(a,b){x=a-dx;y=b-dy}
 function drop(){
   let i=held,a=Math.round((x-ox)/size),b=Math.round((y-oy)/size);
   if(valid(i,a,b)){placed[i]=[a,b];yes(x+38,y+35,i+1);g.hint('放好了！空格都填滿就成功。')}
   else if(x>293){placed[i]=null;g.hint('食物放回右邊了。')}
   else{g.tone(189,.14);g.hint('這裡放不下，換個位置試試。')}
   held=-1;score()
 }
 g.down=(a,b)=>{
   if(a<315&&b>367){tip=!tip;return}
   for(let i=0;i<4;i++){let [u,v]=pos(i);
     if(shapes[i].some(([j,k])=>inside(a,b,u+j*size,v+k*size,size,size))){
       held=i;dx=a-u;dy=b-v;x=u;y=v;break
     }
   }
 };
 g.move=(a,b)=>{if(held>=0)locate(a,b)};g.up=(a,b)=>{if(held>=0){locate(a,b);drop()}};
 g.key=k=>{if(k==='Enter'||k===' '){if(held>=0){drop();focus=(focus+1)%4}else{held=focus;x=ox;y=oy}}
   else if(keys.includes(k)){let [a,b]=ways[keys.indexOf(k)];if(held===-1)focus=(focus+4+a+b)%4;else{x=clamp(x+a*size,ox,ox+size*3);y=clamp(y+b*size,oy,oy+size*2)}}
 };
 function piece(i,a,b,ghost=false){
   let color=['#fff8e0','#ffb54e','#7ed07b','#f7775b'][i],edge=['#efc590','#d78626','#37945f','#cc544c'][i];
   for(let [j,k] of shapes[i]){
     let u=a+j*size+32,v=b+k*size+32;
     if(ghost){box(u-30,v-30,60,60,9,color);continue}
     box(u-32,v-31,64,64,13,edge);box(u-31,v-32,62,58,12,color);
     if(i===0){poly([u-22,v+12,u,v-23,u+22,v+12],'#fff','#fff');box(u-10,v+1,20,19,3,'#315c58');for(let j=-1;j<=1;j++)dot(u+j*6,v-7,1.6,navy)}
     if(i===1){oval(u,v,25,22,cream);dot(u,v,13,'#ffa91a');dot(u-4,v-5,4,'#ffdf7d')}
     if(i===2){line([u,v+17,u,v-8],'#fffab4',9);for(let j=-1;j<=1;j++)dot(u+j*12,v-6+Math.abs(j)*6,12,'#328d57');dot(u-4,v-11,6,'#69bd46')}
     if(i===3){dot(u,v+1,22,'#da4448');star(u,v-15,11,'#5c9a48');oval(u-9,v-3,4,7,'#ffb88f')}
   }
 }
 g.draw=t=>{
   mat('#ffeac0','#ffce92');box(316,20,308,441,27,'#fff8e5');
   txt('我的便當',159,73,36);box(11,122,299,237,24,'#b94645');box(12,115,297,238,23,coral);box(22,133,276,212,12,'#7b3e43');
   for(let j=0;j<12;j++)box(32+j%4*size,144+Math.floor(j/4)*size,61,61,8,'#a15c52');
   if(tip){g.ctx.globalAlpha=.58;target.forEach(([j,k],i)=>piece(i,ox+j*size,oy+k*size,true));g.ctx.globalAlpha=1}
   btn(47,383,223,66,tip?'藏起提示':'看提示',cream);
   for(let i=0;i<4;i++){
     let [a,b]=pos(i);
     if(i!==held)piece(i,a,b);
     if(i===focus&&held===-1)star(a+7,b+6,10,navy)
   }
   if(held>=0){
     let a=Math.round((x-ox)/size),b=Math.round((y-oy)/size);
     if(valid(held,a,b))piece(held,ox+a*size,oy+b*size,true);
     piece(held,x,y)
   }
 }
});
})();
