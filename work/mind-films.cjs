'use strict';
const navy='#17395c',sun='#ffcd47',coral='#f16958',mint='#39ba98',sky='#55aceb',cream='#fffcf1',blue='#2778c2',pink='#ff89ac',violet='#916cdb',pi=Math.PI,T=pi*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<r,inside=(x,y,a,b,w,h)=>x>=a&&x<a+w&&y>=b&&y<b+h;
const mix=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ways=[[0,-1],[-1,0],[0,1],[1,0]], keys=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
function paint(c,u,scene){
 const t=u*9;
 function box(x,y,w,h,r,f,s,b=3){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=b;c.stroke()}}
 function oval(x,y,w,h,f,s,b=3){c.beginPath();c.ellipse(x,y,w,h,0,0,T);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=b;c.stroke()}}
 function dot(x,y,r,f,s,b){oval(x,y,r,r,f,s,b)}
 function line(a,f,w=4,fill=false){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(fill){c.closePath();c.fillStyle=f;c.fill()}else{c.strokeStyle=f;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()}}
 function poly(a,f){line(a,f,0,true)}
 function arc(x,y,r,a,b,f,w){c.beginPath();c.arc(x,y,r,a,b);c.lineCap='round';c.strokeStyle=f;c.lineWidth=w;c.stroke()}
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

 function outdoor(kind=0){
   box(0,0,800,450,0,grad(0,400,kind?'#ffcea0':'#77cffa',kind?'#fffae5':'#f8fbdf'));
   let x=718,y=77;
   for(let i=0;i<12;i++){let a=t*.23+i*pi/6;line([x+49*Math.cos(a),y+49*Math.sin(a),x+61*Math.cos(a),y+61*Math.sin(a)],sun,7)}
   dot(x,y,40,sun);face(x,y,1.1);
   for(let i=0;i<5;i++){let a=(i*197+t*13)%990-112,b=72+i*51%108;oval(a,b,65,17,cream);dot(a-17,b-11,24,cream);dot(a+9,b-16,28,cream)}
   for(let i=0;i<6;i++)oval(i*190,371,163,144+37*Math.sin(i*5),'#74c7af');
   for(let i=0;i<9;i++){let a=i*108,b=232+26*Math.cos(i*4);box(a-7,b,14,95,5,'#865636');oval(a,b,34,57,'#499e74');oval(a-9,b-16,21,32,'#7cc76b')}
   for(let i=0;i<5;i++)oval(i*212,451,237,140+7*Math.cos(i),'#c1e573');
   for(let i=0;i<32;i++){let a=i*51%800,b=333+i*53%112;oval(a,b,7,4,'#93c759');if(i%3===0)flower(a-8,b-6,.45,i%2?pink:cream)}
 }
 function mat(f,h){box(0,0,800,450,0,grad(0,450,f,h));for(let i=0;i<62;i++)star(i*127%800,15+i*73%455,5+i%6,'#ffffff55',t*.39+i)}
 function table(y=297){
   box(0,y,800,450-y,0,grad(y,450-y,'#f9cf8a','#e49969'));
   for(let i=0;i<15;i++)line([i*60,y,i*64-26,462],'#b8794238',3)
 }
 function flower(x,y,k,col=sun){at(x,y,t*.29,k,()=>{for(let i=0;i<6;i++)dot(Math.cos(i*pi/3)*16,Math.sin(i*pi/3)*16,11,col);dot(0,0,11,'#fa963b')})}
 function pal(i,x,y,k,a=0,b=0){
   const f=['#c8824d','#fffdf8','#ffad42','#84d676'][i],s=[sky,coral,violet,sun][i];
   at(x,y,0,k,()=>{
     for(let m of [-1,1]){
       let u=m<0?a:b;
       line([m*17,30,m*(35+5*Math.cos(u)),28+23*Math.sin(u)],s,14);
       dot(m*(35+5*Math.cos(u)),28+23*Math.sin(u),8,f);
       oval(m*14,59+5*Math.sin(m*a),11,7,navy)
     }
     box(-23,16,46,44,12,s);star(0,41,10,cream,.1);animal(i,0,0,1,.06*Math.sin(t*4+i))
   })
 }
 function q(a,b=0,c=1){return clamp((a-b)/(c-b),0,1)}
 function go(a,b){let h=q(u,a,b);return h*h*(3-2*h)}
 function pop(a,b){let h=q(u,a,b);return 1-(1-h)**3+Math.sin(pi*h)**2*.17}
 function burst(x,y,v,s=100){if(v<=0||v>=1)return;
   for(let i=0;i<14;i++){let a=i*2.4,r=(.65+.13*(i%4))*s*(1-(1-v)**3);star(x+r*Math.sin(a),y+r*Math.cos(a)+v*v*34,17*(1-v),[sun,coral,cream,sky][i%4],a+v*4)}
 }
 function flag(x,y){line([x,y,x,y-128],navy,6);dot(x,y-129,9,sun);poly([x-2,y-123,x-77,y-98+7*Math.sin(t*5),x-2,y-69],coral);star(x-28,y-96,13,cream)}
 function pencil(x,y,r,k){at(x,y,r,k,()=>{box(-10,-118,20,96,4,sun);box(-10,-131,20,18,5,coral);box(-11,-116,22,9,3,'#a9d8eb');poly([-10,-22,10,-22,0,0],'#e69851');poly([-4,-9,4,-9,0,0],navy);line([-5,-98,-5,-29],cream,3)})}
 function book(x,y,k){
   at(x,y,0,k,()=>{
     for(let m of [-1,1]){
       box(m<0?-144:0,-83,144,186,14,blue);box(m<0?-136:0,-83,136,173,9,'#bfdffc');box(m<0?-136:0,-91,136,171,9,cream);
       for(let i=0;i<6;i++)line([m*17,-53+i*22,m*118,-53+i*22],'#dbe8e9',2)
     }
     line([0,-83,0,81],'#99bebd',4)
   })
 }
 function note(x,y,k,f){at(x,y,.23,k,()=>{oval(0,0,11,8,f);line([9,0,9,-32,27,-32,27,-9],f,6);oval(18,-9,10,7,f)})}
 function die(x,y,v,r,k){
   at(x,y,r,k,()=>{
     box(-39,-32,78,77,15,'#c68365');box(-39,-39,78,77,15,cream);
     for(let [a,b] of [[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[-1,1],[1,-1],[1,1]]][v-1])dot(a*19,b*19,8,v===1?coral:navy)
   })
 }
 function flask(x,y,k,f,amount){
   at(x,y,0,k,()=>{
     poly([-20,-79,20,-79,20,-27,68,51,57,66,-57,66,-68,51,-20,-27],'#e2f9ff');
     c.save();c.beginPath();c.rect(-70,62-84*amount,140,84*amount);c.clip();
     poly([-16,-79,16,-79,16,-24,61,50,54,60,-54,60,-61,50,-16,-24],f);
     for(let i=0;i<7;i++){let p=(t*.63+i*.37)%1;dot(Math.sin(i*2.4)*27*(1-p),60-p*88,3+i%4,'#ffffffb0')}
     c.restore();
     line([-20,-79,-20,-27,-68,51,-57,66,57,66,68,51,20,-27,20,-79],navy,5);
     box(-27,-88,54,13,5,'#b4eafa',navy,4);line([-39,24,-49,42],cream,6);face(0,25,1.18)
   })
 }
 function rocket(x,y,k,r){at(x,y,r,k,()=>{
   poly([-19,37,-45,62,-39,16,-17,-9],coral);poly([19,37,45,62,39,16,17,-9],coral);
   oval(0,3,27,61,cream);poly([-23,-25,0,-67,23,-25],coral);
   dot(0,4,18,blue);dot(0,4,13,'#93eaff');dot(-4,-1,5,cream);
   box(-17,42,34,13,4,navy);poly([-13,55,13,55,0,80+10*Math.sin(t*28)],sun)
 })}
 function cube(x,y,f){
   box(x-31,y-22,62,58,7,'#754b3e');box(x-31,y-27,62,54,6,f);line([x-21,y-18,x+21,y-18],'#ffffff6b',5);box(x+11,y+7,11,10,2,'#0002')
 }
 function lid(x,y,k){at(x,y,0,k,()=>{box(-26,-65,52,102,13,'#45a5cd');box(-17,-78,34,17,5,navy);box(-25,-29,50,46,5,'#a6e1ea');face(0,-7,.92)})}
 switch(scene){
 case '1A-4':{
   outdoor();pal(0,106,202+6*Math.sin(t*4),1.96,t*3,t*2);
   for(let i=0;i<4;i++){
     let a=go(.005+.08*i,.075+.08*i);
     box(202,39+72*i,92,64,16,a>.55?sun:cream,navy);
     at(248,71+72*i,i*pi/2,1,()=>{line([0,17,0,-15],navy,7);line([-14,-2,0,-16,14,-2],navy,7)})
   }
   for(let i=0;i<7;i++)cube(370+61*i,303,'#85d465');
   for(let i=0;i<16;i++){
     let row=i<10?Math.floor(i/5):i<15?2:3,col=i<15?i%5:2,
       h=go(.055+i*.038,.18+i*.038),x=431+61*col,y=248-row*56-340*(1-h);
     cube(x,y,row>=2?coral:'#ffcd78');
     if(row===1&&[0,4].includes(col)){box(x-20,y-19,40,40,4,'#92eafa',cream,4);line([x,y-19,x,y+18],cream)}
   }
   let a=go(.76,.89);
   if(u>.45){
     box(521,169,62,105,8,navy);
     if(a<.99){box(523,172,58*(1-a),102,5,'#b2694d');dot(523+44*(1-a),224,5,sun)}
   }
   if(a>.2)at(552,221-60*Math.sin(a*pi),0,a,()=>animal(1,0,0,1.25));
   burst(552,170,q(u,.82,.99),201);
   break
 }
 case '1A-6':{
   outdoor();table(276);
   let v=go(.45,.82);
   pal(2,131,190+5*Math.sin(t*4),1.66,.7,Math.sin(t)*.4);
   book(414,210,1.47);
   for(let i=0;i<6;i++){
     let a=q(u,.035+.063*i,.098+.063*i);
     if(!a)continue;
     let path=[];for(let j=0;j<2+Math.floor(a*27);j++)path.push(245+j*5,129+i*32+Math.sin(j*2.2+i)*5);
     line(path,navy,4);
     if(a<1)pencil(path.at(-2),path.at(-1),.55,1)
   }
   if(v>0){
     at(514,221,0,v,()=>{
       oval(0,30,78,18,'#a6d379');
       line([0,25,0,-36],mint,8);oval(-17,0,19,8,mint);oval(18,12,19,8,mint);flower(0,-54,1.4,coral)
     });
     for(let i=0;i<3;i++){let a=(t*.62+i*.33)%1;note(619+58*i,253-a*167,v*(1-.4*a),[blue,coral,violet][i])}
   }
   burst(511,165,q(u,.78,.98));break
 }
 case '1B-2':{
   mat('#77dacf','#3b96aa');table(294);pal(0,90,198,1.56,t*3,-.5);pal(1,711,198,1.56,-.43,t*3);
   box(176,24,449,320,28,'#27677b');box(176,14,449,319,28,'#ffe3a0');
   let tiles=[[231,278],[231,194],[231,105],[315,105],[399,105],[483,105],[567,105],[567,194],[567,278]];
   tiles.forEach(([x,y],i)=>{box(x-36,y-36,72,72,14,[cream,'#e1f9b3','#87d8f3'][i%3],cream);if(i===8)star(x,y,28,sun)});
   for(let j=0;j<2;j++){
     let v=go(.12+j*.4,.45+j*.41)*4,start=j*4+Math.floor(v),a=v%1,[x,y]=tiles[start],[xx,yy]=tiles[Math.min(8,start+1)];
     if(!j&&u>.51)continue;
     let b=j?go(.49,.56):1;
     if(b)animal(j,x+(xx-x)*a,y+(yy-y)*a-26*Math.sin(a*pi),.9*b)
   }
   for(let j=0;j<2;j++){let v=q(u,.01+j*.47,.16+j*.47);die(352+j*91,242-58*Math.sin(v*pi),v===1?4:1+Math.floor(v*24)%4,v*T*2,.89)}
   if(u>.85){star(399,177,65*pop(.86,.95),sun,.13*Math.sin(t*4));face(399,177,pop(.86,.95));burst(399,177,q(u,.87,1),188)}
   break
 }
 case '1B-6':{
   outdoor();
   box(0,305,800,145,0,'#53c3f4');
   for(let i=0;i<24;i++)arc((i*127+t*18)%856-23,312+39*i%116,14,.37,pi-.37,cream,4);
   for(let i=0;i<12;i++){
     if([3,4,8,9].includes(i))continue;
     let a=i<3?1:go(i*.022,i*.022+.12);cube(59+i*62,291+175*(1-a),i%2?'#97d47a':'#aee983')
   }
   for(let j of [0,1]){
     let x=183+j*310;
     if(u<.2+j*.13)continue;
     let v=pop(.2+j*.13,.3+j*.13);
     at(x,265,0,v,()=>{line([-17,0,20,-9,-20,-20,17,-33],navy,6);box(-28,-44,56,14,7,coral,cream)})
   }
   flag(742,265);
   for(let i=0;i<2;i++){
     let v=go(.36+i*.051,.9+i*.051)*11,x=59+v*62,h=v<2||v>=10||v>5&&v<7?0:Math.sin((v<6?v-2:v-7)*pi/3);
     pal(i,x+(i?34:-33),213-125*h+5*Math.sin(t*15+i),.78,t*6,-t*6)
   }
   burst(693,188,q(u,.87,1),146);break
 }
 case '1B-8':{
   mat('#a6ebd7','#57bcad');
   pal(2,108,186+Math.sin(t*4)*5,1.78,t*3,-.4);pal(0,694,186+Math.cos(t*4)*5,1.86,-.4,t*3);
   box(212,18,375,345,17,'#b5763a');box(212,8,375,345,17,grad(12,320,'#ffe3ac','#e9ac57'));
   for(let i=0;i<5;i++){line([248,38+i*71,552,38+i*71],'#904e2e',2.5);line([248+76*i,38,248+76*i,322],'#904e2e',2.5)}
   let moves=[[2,1],[2,2],[1,2],[4,1],[3,2],[4,3],[2,3]];
   moves.forEach(([a,b],i)=>{
     let k=go(i*.114,i*.114+.085),r=27*(i===1?1-go(.8,.9):1);
     if(!k||!r)return;
     let w=i%2,x=248+76*a,y=38+b*71-86*(1-k);
     dot(x,y+4,r,'#52392244');dot(x,y,r,grad(y-r,54,w?cream:'#466381',w?'#cedde8':'#0e1930'));arc(x,y,r*.75,3.7,4.7,'#fff8',3)
   });
   if(u>.85)star(400,180,30*pop(.85,.95),sun,t);
   burst(400,180,q(u,.84,.99),126);break
 }

 case '1C-1':{
   outdoor();let h=go(.49,.7);
   table(271+222*h);
   pal(1,106,179+6*Math.sin(t*4),1.96,t*3,t*4);
   flask(271,233+359*h,1.3,mint,go(.025,.3));
   let a=go(0,.1)-go(.27,.35);
   if(a>0){
     at(270,68-135*(1-a),.75,1,()=>{box(-10,-51,20,93,8,'#cdf4fa',navy);box(-8,0,16,38,6,sky)});
     if(u>.09&&u<.31)dot(258,95+29*(t*3%1),7,sky)
   }
   for(let i=0;i<10;i++){
     let b=q(u,.22+i*.012,.54+i*.015);
     if(!b||b>=1)continue;
     star(268+150*b+b*61*Math.sin(i*3),117-64*Math.sin(pi*b)+34*Math.cos(i*5),13,[sky,coral,sun][i%3],b*5)
   }
   let f=pop(.33,.52);if(f>0){
     line([453,309,453,309-158*f],mint,10);
     oval(418,268,32*f,13*f,mint);oval(490,237,32*f,13*f,mint);
     flower(453,309-f*158,2.6*f,pink);face(453,309-f*158,f)
   }
   let d=go(.32,.56),x=634+66*Math.sin(t*3)*h;
   die(x,257-121*Math.sin(pi*d)-171*h+36*h*Math.sin(t*7),d===1?3:1+Math.floor(d*15)%4,2*T*d,.91);
   if(h>0)pal(0,950-362*h,223-24*Math.abs(Math.sin(t*7)),1.43,t*6,t*4);
   burst(449,132,q(u,.47,.59),150);break
 }
 case '2C-1':{
   outdoor(1);let v=go(.34,.58);
   table(267+211*v);
   pal(2,114+164*v,206-36*Math.abs(Math.sin(t*4))*v,1.75,t*5,t*4);
   if(v<1){
     flask(275,202+270*v,1.48,violet,go(.01,.22));
     for(let i=0;i<6;i++){let a=(t*.85+i*.19)%1;dot(275+19*Math.cos(i*2.4),113-89*a+265*v,10*(1-a),pink)}
     at(541,215+287*v,0,1,()=>{
       box(-153,-95,302,189,16,'#fac874',cream);
       for(let i=0;i<8;i++)box(-132+i%4*67,-72+76*(i>>2),63,65,9,[mint,cream,sky,pink][(i*3)%4]);
       let d=go(.12,.36);die(-100+204*d,-39-52*Math.sin(pi*d),d===1?3:1+Math.floor(d*8)%4,d*2*T,.68);
       star(-105+206*d,39-28*Math.abs(Math.sin(pi*d*3)),24,sun,t)
     })
   }
   if(u>.39){
     let a=go(.39,.6),b=go(.62,.96);
     rocket(424+184*b,475-235*a-112*b,1.49,.54*b);
     if(a>.2&&a<1)pencil(530-90*a,390-141*a,.78,1.2);
     for(let i=0;i<16;i++){
       let w=(t*1.6+i/16)%1;if(!b)break;
       star(407+221*b+34*w*Math.sin(i*3),333-150*b+w*116,13*(1-w),[sun,coral,cream][i%3],t)
     }
     burst(624,121,q(u,.83,.99),124)
   }
   break
 }
 case '1D-1':{
   outdoor(1);
   box(262,100,427,217,10,'#f7c284');
   for(let i=0;i<6;i++){let a=281+i*70;box(a,156,40,48,4,'#96d7f5',cream,5);line([a+20,158,a+20,199],cream,3)}
   box(244,99,464,36,9,'#b64e45');box(380,90,186,226,3,'#ffe6be');poly([345,99,471,16,598,99],coral);
   dot(472,132,37,cream,navy,5);line([472,108,472,132,449,144],navy,5);dot(472,132,5,coral);
   box(405,196,134,122,12,'#4a6c7f');
   let a=go(.38,.56);
   if(a<1){box(405,196,67*(1-a),120,3,'#a46a47');box(472+67*a,196,67*(1-a),120,3,'#b8764e')}
   if(a>0)pal(1,473,249-59*a,1.72*a,t*5,t*3);
   let v=go(0,.67);
   box(58+196*v,202,96,96,25,coral,navy);box(67+196*v,244,67,41,10,sun);
   pal(0,142+196*v,191-24*Math.abs(Math.sin(t*7))*(1-v),2,t*6,t*5);
   let h=go(.52,.82);
   if(h>0){table(478-188*h);book(388,511-216*h,.59);pencil(445,509-222*h,.63,.62)}
   burst(404,182,q(u,.77,.99),126);break
 }
 case '2D-1':{
   mat('#ffd097','#ffeac5');let v=go(.5,.69);
   box(514,39,245,190,18,sky,cream,10);
   dot(659,110,45,sun);face(659,110,1.35);oval(585,166,44,14,cream);dot(582,147,26,cream);
   line([637,46,637,220],cream,8);
   let y=145+85*v;
   pal(0,224,y+6*Math.sin(t*3)*(1-v),2.74,Math.sin(t*5),Math.sin(t*6));
   table(282);
   if(v<1)at(422,277+225*v,0,1,()=>{
     box(-134,-75,268,148,24,coral);box(-122,-62,244,121,18,cream);
     for(let i=0;i<7;i++){
       let a=go(.04+i*.064,.11+i*.064),x=-82+i%4*55,b=-27+Math.floor(i/4)*55;
       if(a<1){
         at(x+(-201-x)*a,b-66*a-55*Math.sin(pi*a),0,1-a*.62,()=>{
           let f=[mint,sun,coral][i%3];dot(0,0,24,f);dot(-6,-8,7,cream);
           if(a>0){line([5,-5,107,-60],navy,5);line([4,6,116,-45],navy,5)}
         })
       }
     }
   });
   lid(646,300,1.3);
   if(v){
     box(104,346-64*v,255,70,35,'#94deec',cream,6);
     for(let m of [-1,1]){oval(224+m*33,y-6,18,18,'#c8824d');arc(224+m*33,y-10,12,.2,pi-.2,navy,5)}
     for(let i=0;i<4;i++){let a=(t*.4+i*.25)%1;dot(339+77*a,216-135*a,19*(1-a),null,cream,4)}
     for(let i=0;i<3;i++)star(364+i*46,63+31*Math.sin(i*4+t),v*(17+i*4),sun,.35*Math.sin(t+i))
   }
   break
 }
 }
}
module.exports=Object.fromEntries(['1A-4','1A-6','1B-2','1B-6','1B-8','1C-1','2C-1','1D-1','2D-1'].map(id=>[id,(c,u)=>paint(c,u,id)]));
