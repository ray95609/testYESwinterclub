;(()=>{
  const {sin,cos,PI,min,max,abs,round,hypot,floor,random}=Math;
  const sky='#70ceff',ink='#253f68',yellow='#ffdd45',cream='#fff9df',red='#f55760',blue='#2474db',mint='#28cbab',peach='#ffd7ab';
  const bound=(a,l,h)=>max(l,min(h,a)),mix=(a,b,q)=>a+(b-a)*q;
  const dirs=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'];
  function art(g){
    const c=g.ctx;
    function paint(f,s,w=3){c.lineCap=c.lineJoin='round';if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
    function oval(x,y,a,b,f,s,w){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);paint(f,s,w)}
    function box(x,y,a,b,d,f,s,w){c.beginPath();c.roundRect(x,y,a,b,d);paint(f,s,w)}
    function line(s,w,...v){c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);paint(null,s,w)}
    function poly(f,s,w,...v){c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();paint(f,s,w)}
    function curve(d,f,s,w=3){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
    function label(txt,x,y,size,f=ink,s=null){c.textAlign='center';c.textBaseline='middle';c.font='900 '+size+'px camp, "Microsoft JhengHei",sans-serif';if(s){c.lineWidth=7;c.lineJoin='round';c.strokeStyle=s;c.strokeText(txt,x,y+1)}c.fillStyle=f;c.fillText(txt,x,y+1)}
    function grad(y,h,...colors){let f=c.createLinearGradient(0,y,0,h);colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color));return f}
    function bg(...colors){c.fillStyle=grad(0,480,...colors);c.fillRect(0,0,640,480)}
    function loc(x,y,k,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
    function star(x,y,r,a=0,f=yellow,s='#f19f25'){
      const points=[];for(let i=0;i<10;i++){let u=i*PI/5+a,l=i%2?r*.505:r;points.push(x+sin(u)*l,y-cos(u)*l)}
      poly(f,s,3,...points);
    }
    function arrow(x,y,i,k,f=yellow,s=ink){
      loc(x,y,k,i*PI/2,()=>{poly(f,s,5,-44,0,-5,-38,-5,-16,39,-16,39,16,-5,16,-5,38);line('#ffffffba',5,-28,-1,-13,-15)})
    }
    function pill(x,y,w,h,txt,f=cream,col=ink,size=25){
      box(x-w/2,y-h/2+4,w,h,h/2,'#23356250');box(x-w/2,y-h/2,w,h,h/2,f,ink,3);
      label(txt,x,y,size,col);
    }
    function music(x,y,k,f=yellow){loc(x,y,k,-.24,()=>{oval(-7,16,11,8,f);line(f,6,1,15,1,-17,17,-11)})}
    function stage(t,warm=false){
      bg(...(warm?['#572678','#ef6188','#ffd27a']:['#263376','#8852d9','#f384b6']));
      for(let i=0;i<17;i++){
        let x=i*43,y=66+(i*53)%203;
        c.globalAlpha=.65+.3*sin(i+t*2);
        if(i%3===0)music(x,y,.74,'#fff7bf');else star(x,y,5+i%4*2,t*.45,'#fff6b4','#fff6b4');
      }
      c.globalAlpha=1;
      for(let x of [95,545]){
        let dx=x+sin(t*1.8+x)*47+(x===95?60:-60);
        poly(grad(0,425,'#fffacc33','#fffbd68c'),null,0,x-22,0,x+22,0,dx+146,423,dx-146,423);
        oval(x,0,36,15,'#ffef96',ink,5);
      }
      box(0,399,640,81,0,grad(399,480,'#ff96cb','#524fbe'));
      for(let i=0;i<9;i++)line('#fff4b87a',3,80*i,400,80*i+(80*i-320)*.4,480);
      line('#fff',4,0,399,640,399);line('#ffffff88',3,0,439,640,439);
      for(let x of [159,481])oval(x,402,143,23,'#fffdf680');
      for(let i=0;i<24;i++)oval(i*29,482+sin(i*6+t*3)*6,21,17,'#402569');
    }
    function park(t){
      bg('#57bcff','#c8f3f6','#fff7cf');
      for(let j=0;j<4;j++){
        let x=((j*272+t*12)%972)-160,y=52+(j*67)%83;
        oval(x,y,57,28,'white');oval(x+51,y+4,33,24,'white');box(x-85,y,188,25,19,'white');
      }
      for(let j=0;j<7;j++){
        let x=j*124-27,y=254;
        oval(x,y,140,112+27*sin(j*7),'#78d7c8');oval(x+42,y,99,77+sin(j)*28,'#5ac69d');
      }
      box(0,211,640,269,0,grad(211,480,'#9edc58','#56ce91'));
      for(let i=0;i<18;i++){let x=(i*139)%648,y=215+i*14;line('#64bb6b',4,x-5,y-5,x,y,x+6,y-7)}
    }
    // 身體以肩膀為原點，手腳可獨立擺動。
    function kid(x,y,k,shirt,arms=[[-91,11],[91,11]],legs=[[-32,105],[32,105]],angle=0,style=0){
      loc(x,y,k,angle,()=>{
        const hair=style%2?'#633b41':'#343453',pants='#304c86';
        if(style===1)for(let d of [-1,1])oval(d*43,-51,21,21,hair,ink,4);
        for(let i=0;i<2;i++){
          const [u,v]=legs[i],d=i*2-1;
          line(ink,26,d*13,44,u,v-8);line('#fff8ee',18,d*13,44,u,v-8);
          line(pants,24,d*13,44,mix(d*13,u,.48),mix(44,v,.44));
          box(u-18,v-13,37,19,8,shirt,ink,4);line('#fff',4,u-13,v+1,u+12,v+1);
        }
        for(let i=0;i<2;i++){
          const [u,v]=arms[i],d=i*2-1;
          line(ink,23,d*20,7,u,v);line(peach,16,d*20,7,u,v);line(shirt,19,d*20,7,mix(d*20,u,.36),mix(7,v,.36));
          oval(u,v,13,13,peach,ink,4);
        }
        box(-32,-5,64,63,16,shirt,ink,4);line('#fff5',5,-22,11,-22,39);
        star(0,24,16,0,yellow,'#fff8c8');
        oval(0,-43,51,49,hair,ink,4);oval(0,-35,48,42,peach,ink,4);
        curve('M-48 -36Q-55 -84 1 -89Q53 -88 49 -37Q28 -40 18 -59Q3 -42 -14 -46L-5 -56Q-30 -40 -48 -36',hair);
        if(style===2){
          curve('M-54 -48Q-53 -104 2 -104Q56 -104 55 -48Z',shirt,ink,5);
          line(cream,5,-43,-59,43,-59);star(0,-78,13);line(ink,5,-53,-47,-45,-9);line(ink,5,53,-47,45,-9);
        }
        if(style===1)star(-39,-60,14,-.25);
        if(style===0){box(-52,-68,104,14,6,shirt,ink,4);line(cream,4,-46,-61,46,-61)}
        for(let d of [-1,1]){
          oval(20*d,-31,5.3,8,'#352538');oval(20*d+1,-34,1.8,2,'white');
          oval(31*d,-19,8,4.7,'#ff9386');
        }
        curve('M-9 -19L9 -19Q0 0 -9 -19','#ef7275','#6e3d42',2.5);
      });
    }
    return {c,oval,box,line,poly,curve,label,grad,bg,loc,star,arrow,pill,music,stage,park,kid};
  }
  registerGame("1A-9","跟著箭頭跳","看中間的大箭頭，往同一邊滑，帶小舞者跳完八個舞步。",function(g){
    const {c,oval,box,label,star,arrow,pill,stage,kid}=art(g);
    const seq=[0,2,1,3,0,1,2,3];
    for(let i=7;i>3;i--){const j=3+floor(random()*(i-2));[seq[j],seq[i]]=[seq[i],seq[j]]}
    let n=0,drag=null,jump=0,pose=1,bad=0;
    g.score(0,8);g.hint('跟著大箭頭，往同一邊滑！');
    function step(i){
      if(n===8||i<0)return;
      if(i!==seq[n]){
        bad=.44;g.hint('試試往'+['左邊','上面','右邊','下面'][seq[n]]+'滑！');g.tone(189,.12);return;
      }
      jump=.44;pose=i;bad=0;g.tone([392,494,587,659,523,587,659,784][n],.26);
      g.burst(440,204);g.score(++n,8);
      if(n===8)g.win('八個舞步連起來了！');else g.hint('好棒！跟著下一個大箭頭滑。');
    }
    g.key=k=>step(dirs.indexOf(k));
    g.down=(x,y)=>{drag=[x,y,x,y]};
    g.move=(x,y)=>{if(drag){drag[2]=x;drag[3]=y}};
    g.up=(x,y)=>{
      if(!drag)return;
      const dx=x-drag[0],dy=y-drag[1];drag=null;
      if(hypot(dx,dy)<28){g.hint('手指按住，往箭頭的方向滑。');return}
      step(abs(dx)>abs(dy)?dx<0?0:2:dy<0?1:3);
    };
    g.draw=(t,dt)=>{
      stage(t);
      jump=max(0,jump-dt);bad=max(0,bad-dt);
      const swing=sin(jump/.44*PI),side=(pose-1)%2;
      oval(157,405,97,13,'#5454ac58');
      kid(154+side*24*swing,276+sin(7*t)*6-swing*36,1.06,'#ec568b',
        [[-84,19+sin(6*t)*17+swing*(pose===3?35:pose===2?15:-95)],[84,19-sin(6*t)*17+swing*(pose===3?35:pose===0?15:-95)]],
        [[-39-21*swing,106-(pose===0?54:7)*swing],[39+21*swing,106-(pose===2?54:7)*swing]],.1*sin(4*t)+side*swing*.13,1);
      pill(151,74,210,56,'第 '+min(8,n+1)+' 個舞步');
      let x=441+bad*19*sin(t*51);
      oval(x,188,126,126,'#35277988');oval(x,181,121+4*sin(7*t),121+4*sin(7*t),'#474693','#f3edff',7);
      arrow(x,184,seq[n]??pose,2.09+sin(t*7)*.09,bad?red:yellow,'#2b255d');
      box(294,334,298,82,38,'#261d68d8','#efd6ff',4);
      label('接著',349,375,27,'white');
      for(let i=1;i<=3;i++)if(n+i<8)arrow(376+i*57,376,seq[n+i],.55,'#9cfee3','#197386');else star(376+i*57,375,17);
      if(drag){c.beginPath();c.moveTo(drag[0],drag[1]);c.lineTo(drag[2],drag[3]);c.lineWidth=11;c.strokeStyle='#ffffffbb';c.stroke();oval(drag[2],drag[3],16,16,yellow,ink,3)}
    };
  });
  registerGame("1B-10","舞台定格秀","看左邊老師的舞姿，拖動右邊小舞者的兩隻手，擺出一樣的動作。",function(g){
    const {c,oval,line,label,star,pill,stage,kid}=art(g);
    const poses=[[0,2],[2,0],[1,1],[0,0]],arms=[2,2];
    let n=0,hold=-1,hand=0,p=null,wait=0;
    function pos(i,j){return [(i*2-1)*(j===1?110:95),[-91,1,73][j]]}
    const getHands=arr=>arr.map((j,i)=>pos(i,j));
    g.hint('拖動右邊小舞者的手，跟老師一樣。');g.score(0,4);
    function check(){
      if(n>=4||wait>0)return;
      if(arms.every((v,i)=>poses[n][i]===v)){
        g.burst(480,231);g.score(++n,4);g.tone(520+n*81,.34);
        if(n===4)g.win('四張舞台照都拍好囉！');else{wait=.8;g.hint('姿勢一模一樣！拍張照！')}
      }else{
        hand=arms[0]===poses[n][0]?1:0;
        g.hint('再調整'+(hand?'右':'左')+'邊這隻手，對準亮圈。');
      }
    }
    g.down=(x,y)=>{
      if(x<312||n>=4||wait>0)return;
      hand=hold=x<480?0:1;
      g.move(x,y);
    };
    g.move=(x,y)=>{if(hold!==-1)p=[bound(x-480,hold?63:-126,hold?126:-63),bound(y-273,-106,82)]};
    g.up=(x,y)=>{
      if(hold===-1)return;
      arms[hold]=y<228?0:y<312?1:2;hold=-1;p=null;g.tone(390,.1);check();
    };
    g.key=k=>{
      if(wait>0||n>=4)return;
      if(k==='ArrowLeft'||k==='ArrowRight')hand=k==='ArrowLeft'?0:1;
      if(k==='ArrowUp'||k==='ArrowDown'){arms[hand]=bound(arms[hand]+(k==='ArrowUp'?-1:1),0,2);check()}
    };
    g.draw=(t,dt)=>{
      stage(t,true);line('#ffffff7a',4,320,18,320,449);
      if(wait>0){wait=max(0,wait-dt);if(wait===0){hand=0;g.hint('再來一次，拖手到亮圈裡！')}}
      const goal=poses[bound(wait>0?n-1:n,0,3)],a=getHands(arms);
      if(hold>=0&&p)a[hold]=p;
      pill(158,57,179,55,'舞蹈老師');pill(483,57,179,55,'換我試試',yellow);
      for(let x of [160,480])oval(x,390,98,14,'#6424685c');
      for(let i=0;i<2;i++){
        if(goal[i]!==arms[i]||hold===i){
          const [u,v]=pos(i,goal[i]);
          c.setLineDash([9,7]);line('#fff8e6b3',5,480+a[i][0],273+a[i][1],480+u,273+v);
          oval(480+u,273+v,28,28,'#ffe75c55','white',4);c.setLineDash([]);
          star(480+u,273+v,14+3*sin(6*t));
        }
      }
      kid(160,273,1,'#ee6554',getHands(goal),[[-39,108],[39,108]],0,1);
      kid(480,273,1,'#0ba6b6',a);
      a.forEach(([x,y],i)=>{
        let good=arms[i]===goal[i]&&hold!==i;
        oval(480+x,273+y,23,23,good?'#43f4c355':'#ffec5a37',good?'#64ffe0':i===hand?'#ffef62':'white',5);
      });
      label(wait?'喀嚓！': '第 '+min(4,n+1)+' 張',320,435,27,'white','#643082');
      if(wait>.54)boxFlash();
      function boxFlash(){c.fillStyle='rgba(255,255,255,'+(wait-.54)*2.4+')';c.fillRect(0,0,640,480)}
    };
  });
  registerGame("1A-11","飛毛腿接力","左右腳輪流踩，讓小選手跑快一點。快到水坑時，按跳躍，跑到終點就成功！",function(g){
    const {c,oval,box,poly,line,grad,label,loc,star,pill,park,kid}=art(g);
    let m=0,v=0,foot=0,a=0,wave=0,jump=0,fx=0,last=-1,wet=0,done=false,hop=-2;
    const obstacles=[14,31,49];
    g.score(0,60);g.hint('先踩左腳，再踩右腳，左右輪流跑！');
    function press(i){
      if(done)return;
      if(i===2){
        if(!jump){jump=1;g.tone(639,.19)}
      }else if(foot===i){
        v=min(9,v+2.2);foot=1-foot;a=.22;g.tone(i===0?330:394,.09);
        if(m<1)g.hint('看到水坑靠近，就按跳躍！');
      }else g.hint('換'+(foot?'右':'左')+'腳踩，跑得更快！');
    }
    g.down=(x,y)=>{if(y>338)press(x<207?0:x<406?1:2);else press(2)};
    g.key=k=>{if(k==='ArrowLeft')press(0);if(k==='ArrowRight')press(1);if(k==='ArrowUp'||k===' ')press(2)};
    function control(x,i,name){
      let active=i===foot||i===2&&hop>=0;
      let y=406+(i===2&&jump>0||i===1-foot&&a>0?5:0);
      box(x-91,y-51,182,109,26,'#172a54');
      box(x-91,y-54,182,102,26,active?yellow:i===2?'#90fee4':'#f6fcff',ink,5);
      if(i<2)loc(x-45,y,.78,i===0?-.4:.4,()=>{
        oval(0,10,15,25,'#295a8c');for(let j=0;j<4;j++)oval(-15+j*10,-23+abs(j-(i?0:3))*3,4.4,6,'#295a8c')
      });
      else poly(ink,null,0,x-69,y-4,x-50,y-27,x-31,y-4,x-42,y-4,x-42,y+19,x-58,y+19,x-58,y-4);
      label(name,x+26,y,32);
    }
    g.draw=(t,dt)=>{
      if(!done){
        v=max(0,v-dt*2.9);m=min(60,m+v*dt);
        jump=max(0,jump-dt/1.04);a=max(0,a-dt);wet=max(0,wet-dt);
        wave+=dt*v*2;
        const next=obstacles.findIndex(p=>p>m&&p-m<max(3,v*.66));
        if(next!==hop){hop=next;if(hop>=0)g.hint('水坑來了，跳！');else if(last<0)g.hint('繼續左右輪流踩！')}
        if(m>=obstacles[last+1]){
          last++;
          if(jump>0){g.burst(161,214);g.tone(784,.23);g.hint('漂亮！繼續跑！')}
          else{v=max(1.45,v*.47);wet=.48;g.tone(182,.17);g.hint('濺起水花啦！換腳加速！')}
        }
        if(floor(m)!==fx){fx=floor(m);g.score(fx,60)}
        if(m===60){done=true;g.win('跑完六十公尺，衝線成功！')}
      }
      park(t);
      for(let i=0;i<7;i++){
        let x=i*125-(m*18)%125;
        box(x,130,10,97,4,'#915032');
        oval(x,140,47,41,'#34aa89');oval(x-11,127,31,32,'#8bdb61');
      }
      line('white',5,0,154,640,154);
      for(let i=0;i<17;i++){
        const x=i*52-(m*24)%52;
        poly([red,blue,yellow,'white'][i%4],null,0,x,154,x+35,154,x+16,181);
      }
      box(0,222,640,129,0,grad(222,351,'#fa8861','#f55e53'));
      for(let y of [227,255,317,344])line('#fff4dc',5,0,y,640,y);
      for(let i=0;i<12;i++){let x=i*80-(m*48)%80;line('#ffe2a8',5,x,321,x-5,339)}
      for(let p of obstacles){
        let x=152+(p-m)*48;
        oval(x,288,64,17,'#2889ca','#fff0db',4);oval(x+21,282,42,16,sky);oval(x-23,292,29,6,sky);line('white',4,x-7,277,x+22,277);
      }
      let goal=152+(60-m)*48;
      if(goal<670){
        for(let i=0;i<3;i++)for(let j=0;j<9;j++)box(goal+i*14,222+j*14,14,14,0,(i+j)%2?'white':ink);
        line(ink,7,goal,222,goal,110);box(goal-47,106,98,48,15,yellow,ink);label('終點',goal+1,130,26);
      }
      const off=sin(PI*jump)*86,s=sin(wave);
      oval(151,294,71-off*.28,12,'#7a2d4159');
      for(let i=0;i<5&&v>4;i++)line('#fff9',4,5,212+i*11,24+sin(i*8+t*32)*15,212+i*11);
      kid(152,205-off+abs(s)*4,.74,'#167bdf',[[-61,20+s*39],[61,20-s*39]],[[-38+s*36,99-max(0,s)*36],[38+s*36,99-max(0,-s)*36]],.21);
      if(wet>0)for(let i=0;i<8;i++)oval(150+sin(i*9)*87,290-abs(sin(wet*7+i))*64,6,9,sky,'white',2);
      box(25,24,590,56,27,'#fffbee',ink,4);box(39,39,417,26,13,'#d1e2ef');box(39,39,max(12,417*m/60),26,13,mint);
      star(42+410*m/60,52,21,0);label(floor(m)+' 公尺',541,53,26);
      control(110,0,'左腳');control(306,1,'右腳');control(516,2,'跳躍');
      if(hop>=0&&jump===0)pill(510,294,169,57,'快跳！',yellow);
    };
  });
  registerGame("1B-3","彩虹疊杯塔","把杯子拖到虛線裡，從最底下一排開始。每兩個杯子上面，可以再放一個杯子。",function(g){
    const {c,oval,box,line,poly,label,grad,bg,loc,star,arrow,pill}=art(g);
    const spots=[[265,361],[404,361],[543,361],[334,254],[474,254],[404,147]];
    const support=[[],[],[],[0,1],[1,2],[3,4]];
    const colors=['#ff706a','#ffb829','#62cd74','#1ccbd8','#539aff','#a877ff'];
    let n=0,filled=[],drag=null,cursor=0,err=0;
    const ready=i=>!filled[i]&&support[i].every(j=>filled[j]);
    const top=()=>353-(5-n)*17;
    g.score(0,6);g.hint('把左邊的杯子拖到右邊，先疊最下面。');
    function cup(x,y,k,index,tilt=0){
      loc(x,y,k,tilt,()=>{
        const col=colors[index];
        poly(col,ink,4,-55,43,-37,-51,37,-51,55,43);
        poly('#ffffff69',null,0,-44,41,-30,-44,-19,-44,-28,41);poly('#45226930',null,0,34,-42,48,42,33,42,20,-42);
        box(-39,-56,78,13,7,col,ink,4);box(-60,33,120,17,8,col,ink,4);
        line('#ffffffbc',4,-49,39,34,39);
        for(let i of [-1,0,1])oval(12*i,-48,3,2,ink);
        star(0,-5,26,0,'#fff9d5','#fff9d5');oval(-7,-6,2.5,4,ink);oval(7,-6,2.5,4,ink);
        line(ink,2,-3,0,0,3,3,0);
      });
    }
    function place(i){
      if(i<0||!ready(i)){err=.45;g.tone(168,.15);g.hint(i>=0&&filled[i]?'這裡已經有杯子囉！':'先找亮亮的空位，讓下面兩個杯子撐住。');return}
      filled[i]=n+1;n++;g.score(n,6);g.tone(330+n*74,.17);g.burst(...spots[i]);cursor=spots.findIndex((p,j)=>ready(j));
      if(n===6)g.win('六個杯子疊成彩虹塔了！');else g.hint(n===5?'最後一個，放到最上面！':'杯子站穩了！再拖一個。');
    }
    g.down=(x,y)=>{if(n===6)return;if(x<194&&y>top()-87&&y<439)drag=[x,y];else g.hint('先按住左邊的杯子，拖過去再放開。')};
    g.move=(x,y)=>{if(drag)drag=[x,y]};
    g.up=(x,y)=>{if(!drag)return;drag=null;place(spots.findIndex(([u,v])=>abs(x-u)<71&&abs(y-v)<57))};
    g.key=k=>{
      if(n===6)return;
      if(dirs.includes(k)){do{cursor=(cursor+([0,3].includes(dirs.indexOf(k))?5:1))%6}while(!ready(cursor))}
      if(k==='Enter'||k===' ')place(cursor)
    };
    g.draw=(t,dt)=>{
      bg('#78dffd','#ecfad8','#ffeba8');err=max(0,err-dt);
      for(let i=0;i<12;i++)star(i*62,38+sin(i*3+t)*15,10+i%3*5,t*.6,'#fff9ce','#fff9ce');
      box(0,384,640,96,0,'#e69b5b');box(0,381,640,60,17,grad(381,441,'#ffd690','#ffc06e'),ink,4);
      for(let x of [110,403])oval(x,410,x===110?78:210,21,'#9e453b4d');
      for(let i=0;i<6;i++){
        let [x,y]=spots[i];
        if(filled[i]){cup(x,y,1,filled[i]-1);continue}
        let ok=ready(i);
        c.setLineDash([10,8]);poly(ok?'#fffbd7c9':'#35789920',ok?'#107780':'#41859b8a',ok?5:3,x-58,y+48,x-38,y-52,x+38,y-52,x+58,y+48);c.setLineDash([]);
        if(ok)star(x,y,17+(cursor===i?6:0)+3*sin(5*t));else{box(x-11,y-7,22,19,5,'#44849e85');oval(x,y-8,7,11,null,'#44849e85',4)}
      }
      pill(107,68,155,56,'拿杯子',yellow);
      if(!drag&&n<6)arrow(106,top()-107+7*sin(t*6),3,.71,err?red:cream);
      for(let i=5;i>=n;i--)if(i!==n||!drag)cup(106+err*13*sin(t*33),353-(5-i)*17,1,i);
      if(drag)cup(drag[0],drag[1],1.03,n,.07);
    };
  });
  registerGame("1B-4","蛇板追星手","左右滑動，讓蛇板小將接住星星。記得繞過橘色的三角錐！",function(g){
    const {oval,box,line,poly,label,loc,star,pill,park,kid}=art(g);
    let x=320,want=x,road=0,n=0,lineup=0,items=[],stun=0,lean=0,go=false,done=false;
    const lanes=[134,320,506],pick=[0,1,2,1,2,0,1,0,2];
    g.hint('在路上左右滑，接住五顆星星！');g.score(0,5);
    function shift(u){want=bound(u,88,552);go=true}
    g.down=(x,y)=>shift(x);g.move=(x,y)=>{if(go)shift(x)};
    g.key=k=>{if(k==='ArrowLeft')shift(want-104);if(k==='ArrowRight')shift(want+104);if(k===' ')shift(320)};
    function spawn(depth){
      let lane=pick[lineup%pick.length];
      items.push({x:lanes[lane],p:depth,yes:true});
      if(lineup>0)items.push({x:lanes[(lane+1+lineup%2)%3],p:depth,yes:false});
      lineup++;
    }
    spawn(.21);spawn(-.67);
    g.draw=(t,dt)=>{
      if(go&&!done){
        stun=max(0,stun-dt);
        let dx=bound(want-x,-dt*575,dt*575);x+=dx;lean=mix(lean,bound((want-x)/220,-.4,.4),min(1,dt*10));
        const advance=(stun>0 ? .22 : .48+n*.04)*dt;
        road+=advance;
        for(let obj of items){
          obj.p+=advance;
          if(!obj.used&&obj.p>=.93&&obj.p<=1.14&&abs(x-obj.x)<(obj.yes?83:60)){
            obj.used=true;
            if(obj.yes){g.score(++n,5);g.tone(490+63*n,.21);g.burst(x,369);g.hint('接到了！找下一顆星。');if(n===5){done=true;g.win('五顆星都接到了！')}}
            else{g.tone(154,.19);stun=.64;g.hint('慢一下，往旁邊滑開！')}
          }
        }
        if(items[items.length-1].p>.12)spawn(items[items.length-1].p-.88);
        items=items.filter(o=>o.p<1.39);
      }
      park(t);poly('#7097b6','#fff',7,217,168,423,168,691,480,-51,480);
      for(let i=0;i<14;i++){
        let q=((i*.1+road)%1.4),y=168+q*221;
        for(let d of [-1,1]){
          let x2=320+d*(101+q*192);
          line(i%2?cream:red,8+q*8,x2,y,x2+19*d,y+22);
          line('#fff6be',3+4*q,320+d*mix(32,93,q),y,320+d*mix(32,93,q+.05),y+11);
        }
      }
      for(let o of [...items].reverse()){
        if(o.used||o.p<0)continue;
        let k=.29+o.p*.71,u=320+(o.x-320)*k,v=165+o.p*227;
        oval(u,v,48*k,10*k,'#19307445');
        if(o.yes){star(u,v-43*k+4*sin(6*t),47*k,sin(t*3)*.19,yellow,'#c97415');oval(u-7*k,v-49*k,4*k,7*k,'#fff')}
        else loc(u,v,k,0,()=>{poly('#ff652c','#a23d2c',4,-32,0,-6,-77,6,-77,32,0);poly('#fff',null,0,-21,-35,-15,-51,15,-51,21,-35);box(-42,-10,84,16,8,'#ff7134','#99382a',4)});
      }
      oval(x,417,83,13,'#2c386c66');
      loc(x,393,1,lean*.23,()=>{
        for(let d of [-1,1]){
          oval(d*45,17,12,13,ink);oval(d*45,16,5,6,yellow);
          box(d*43-37,-8,74,20,10,'#fa6459',ink,4);
        }
        box(-15,-6,30,14,6,yellow,ink,3);
        kid(0,-91+sin(t*6)*3,.78,stun?red:blue,[[-98,-4+sin(t*4)*20],[98,-4-sin(t*4)*20]],[[-57,96],[57,96]],lean+stun*.3*sin(t*32),2);
      });
      pill(320,54,go?194:345,58,go?'星星 '+n+'／5':'左右滑，出發！',go?cream:yellow);
    };
  });
  registerGame("1B-5","桌球小旋風","左右滑動球拍，接住飛過來的白球。打回對面五次就過關！",function(g){
    const {c,oval,box,poly,line,label,grad,bg,loc,star,pill}=art(g);
    let x=320,goal=320,other=320,a=320,b=163,u=0,down=true,go=false,hits=0,miss=0,bounce=0;
    g.score(0,5);g.hint('左右滑動下方的紅球拍，接住小白球。');
    function slide(v){goal=bound(v,92,548);go=true}
    g.down=(x,y)=>slide(x);g.move=(x,y)=>{if(go)slide(x)};
    g.key=k=>{if(k==='ArrowLeft')slide(goal-77);if(k==='ArrowRight')slide(goal+77);if(k===' ')slide(320)};
    function bat(x,y,color,angle,k){
      loc(x,y,k,angle,()=>{
        box(-16,14,32,81,9,'#f2b464',ink,4);line(cream,3,-7,51,-7,84);line(cream,3,7,51,7,84);
        oval(0,4,65,46,'#ffda8c',ink,5);oval(0,-3,65,46,color,ink,4);
        oval(-16,-23,24,8,'#ffffff4b');star(0,1,18,0,'#ffffff80','#ffffff80');
      });
    }
    g.draw=(t,dt)=>{
      x+=bound(goal-x,-dt*880,dt*880);
      bounce=max(0,bounce-dt);
      if(go&&hits<5){
        if(miss>0){miss=max(0,miss-dt);if(miss===0){down=true;a=other;u=0;g.hint('再試一次，往亮圈滑！')}}
        else{
          u+=dt*(down ? .72+hits*.075 : 1.53);
          if(!down)other+=bound(b-other,-dt*1120,dt*1120);
          if(u>=1){
            if(down){
              if(abs(x-b)<85){
                g.tone(392+hits*61,.12);g.burst(b,375);g.score(++hits,5);bounce=.21;
                down=false;u=0;a=b;b=bound(320+(a-x)*3+(random()-.5)*270,135,505);
                g.hint('打回去了！準備下一球。');
                if(hits===5)g.win('成功回擊五球！');
              }else{g.tone(153,.17);u=1;miss=.85;g.hint('差一點，這球再試一次。')}
            }else{
              down=true;u=0;a=other=b;b=bound([162,512,263,119,483][hits]+random()*45-22,105,535);g.tone(270,.09);
            }
          }
        }
      }
      bg('#ffc963','#fff8b8','#f79952');
      for(let j=0;j<17;j++)line('#fda553',2,40*j,0,40*j,480);
      box(43,50,554,391,23,ink);box(43,39,554,392,20,grad(40,432,'#107892','#15b9b9'),ink,6);box(58,52,524,365,11,null,'white',5);
      line('#b9f6ea',4,320,54,320,415);
      box(38,207,564,37,2,'#14355a84');
      for(let i=0;i<54;i++)line('#e2fbff9e',2,48+i*10,207,48+i*10,244);
      for(let y of [215,225,235,243])line('#e2fbff9e',1,41,y,600,y);
      for(let p of [36,601])box(p-9,195,18,57,6,ink);line('white',6,36,207,601,207);
      if(down){
        c.setLineDash([5,16]);line('#eaffffa6',5,a,78,b,370);c.setLineDash([]);
        oval(b,370,58+6*sin(t*6),27,'#fff7af45',yellow,5);
      }
      bat(other,65,'#3e5caa',PI-.21,.84);bat(x,397-bounce*82,red,(x-320)*.0018+bounce*1.34,1.04);
      const x1=mix(a,b,u),y1=mix(down?84:374,down?374:84,u)+max(0,miss>0 ? .85-miss : 0)*220;
      let h=abs(sin(u*PI*2))*47;
      oval(x1,y1+8,17,7,'#112a484d');oval(x1,y1-h,18,18,'white','#405073',3);oval(x1+4,y1-h+5,9,7,'#e5edf5');
      if(!go)pill(320,260,312,58,'滑動紅球拍，開始！',yellow);
      else pill(86,41,137,51,hits+'／5 球',cream);
    };
  });
  registerGame("1B-11","傳球突圍賽","從拿球的人滑向藍衣隊友，避開紅衣防守員。一路傳球到籃框！",function(g){
    const {c,oval,line,box,poly,label,bg,loc,star,pill,kid}=art(g);
    const team=[[320,421],[102,310],[538,310],[102,128],[538,128],[320,63]];
    const guards=[[[425,364],[284,237]],[[215,364],[328,222]],[[425,364],[102,216],[211,91]]];
    let from=0,n=0,aim=-1,drag=null,fly=null,blocked=null,wait=0;
    const choices=()=>from===0?[1,2]:from<=2?[3,4]:[5];
    function where(i){return [team[i][0],team[i][1]-(i===5?0:20)]}
    function free(i){
      const [x,y]=where(from),[u,v]=where(i),dx=u-x,dy=v-y;
      return guards[n].every(([a,b])=>{
        let k=bound(((a-x)*dx+(b-y)*dy)/(dx*dx+dy*dy),0,1);
        return hypot(a-x-dx*k,b-y-dy*k)>47;
      })
    }
    g.score(0,3);g.hint('從籃球往前滑，傳給沒有被擋住的藍衣隊友！');
    function pass(i){
      if(wait>0||fly||n===3)return;
      if(!choices().includes(i)){g.hint(from>2?'從球滑向籃框！':'從球滑向前一排的藍衣隊友。');return}
      if(!free(i)){g.hint('紅衣球員擋住了！試另一邊。');g.tone(147,.19);blocked=i;wait=.47;return}
      g.tone(372+from*48,.18);fly={i,t:0};aim=-1;
    }
    function find(x,y){return choices().find(i=>{const [u,v]=where(i);return hypot(x-u,y-v)<107})}
    g.down=(x,y)=>{
      if(fly||wait>0||n===3)return;
      const [u,v]=where(from);
      if(hypot(x-u,y-v)<110)drag=[x,y];else g.hint('按住有球的隊員，往前滑。');
    };
    g.move=(x,y)=>{if(drag){drag=[x,y];aim=find(x,y)??-1}};
    g.up=(x,y)=>{if(drag){drag=null;aim=-1;pass(find(x,y))}};
    g.key=k=>{if(n>=3)return;if(k==='ArrowLeft')pass(choices()[0]);if(k==='ArrowRight')pass(choices().at(-1));if([' ','Enter','ArrowUp'].includes(k))pass(choices().find(free))};
    function basketBall(x,y,r,k){
      loc(x,y,r/25,k,()=>{
        oval(0,0,25,25,'#ff9523','#472722',3);line('#843b20',2,-25,0,25,0);line('#843b20',2,0,-25,0,25);
        for(let d of [-1,1]){c.beginPath();c.moveTo(17*d,-17);c.quadraticCurveTo(1*d,0,17*d,17);c.stroke()}
        oval(-9,-12,5,3,'#ffe386');
      });
    }
    g.draw=(t,dt)=>{
      if(wait>0){wait=max(0,wait-dt);if(wait===0&&n<3){if(blocked!==null)blocked=null;else{from=0;g.hint('換個戰術，再傳一次！')}}}
      if(fly){
        fly.t=min(1,fly.t+dt*2.7);
        if(fly.t===1){
          from=fly.i;fly=null;
          if(from===5){g.burst(320,64);g.tone(793,.32);g.score(++n,3);wait=.7;g.hint('漂亮得分！');if(n===3)g.win('完美配合，連進三球！')}
          else g.hint(from>2?'空檔出現了！滑向籃框！':'再往前傳一次，找空檔！');
        }
      }
      bg('#f7c489','#ffe9ab');for(let i=0;i<17;i++)line('#eea76666',2,i*40,0,i*40,480);
      box(15,12,610,455,15,null,'white',5);box(209,13,222,129,2,'#ffa061','white',4);oval(320,143,111,57,null,'white',5);
      oval(320,494,137,84,'#f8b56c','white',4);
      box(235,13,170,44,13,'#def4fd',ink,4);
      for(let i=-3;i<=3;i++)line('#fff',4,320+i*15,60,320-i*10,99);
      oval(320,61,55,16,'#8a4923aa','#bc372a',10);oval(320,58,55,15,null,'#ff6445',7);
      pill(104,40,154,45,'第 '+min(3,n+1)+' 回合',cream,ink,23);
      const [a,b]=where(from);
      if(from!==5){
        for(let i of choices()){
          const [x,y]=where(i);
          c.setLineDash([9,13]);line(aim===i||blocked===i?free(i)?mint:red:'#27549277',6,a,b,x,y);c.setLineDash([]);
        }
        if(drag)line('#ffffffdb',7,a,b,...drag);
      }
      for(let i=0;i<5;i++){
        const [x,y]=team[i];
        oval(x,y+42,55,13,'#9a544040');
        if(i===from)oval(x,y+41,61,18,yellow,'#e89229',4);
        if(aim===i)oval(x,y,59,59,'#ffef9455',mint,5);
        kid(x,y,.49,blue,i===from?[[-56,38],[56,38]]:[[-83,-50],[83,-50]]);
      }
      for(let [x,y] of guards[min(n,2)]){
        oval(x,y+43,49,11,'#98493044');kid(x,y,.44,red,[[-94,-32],[94,-32]],undefined,0,1);
      }
      let px=a,py=b;
      if(fly){const [x,y]=where(fly.i);px=mix(a,x,fly.t);py=mix(b,y,fly.t)-sin(fly.t*PI)*55}
      else if(from!==5){px+=from===2||from===4?-43:43;py+=22+sin(8*t)*4}
      basketBall(px,py,25,t*1.6);
    };
  });
  registerGame("1B-12","鼓聲接龍","先聽鼓聲，看哪一個鼓亮起來。再照著順序敲一次，完成三段節奏！",function(g){
    const {c,oval,line,box,poly,label,grad,bg,loc,star,pill,music}=art(g);
    const colors=['#ff6967','#f7b41c','#20c7b5'],notes=[262,392,523],xs=[115,320,525],names=['咚','噠','叮'];
    const seq=[[0,1,2],[2,2,0,1],[0,2,1,0,2]];
    let n=0,at=0,mode='start',tempo=.68,flash=0,lit=-1,timer=0,seen=0,help=0;
    g.score(0,3);g.hint('準備好了嗎？先按「聽節奏」。');
    function play(i){g.tone(notes[i],.27);lit=i;flash=.40}
    function demo(){
      if(n===3)return;
      at=seen=0;mode='demo';timer=.17;lit=-1;flash=0;g.hint('先聽，記住哪個鼓亮起來。');
    }
    function hit(i){
      if(mode!=='user'||i<0||n===3)return;
      play(i);
      if(seq[n][at]===i){
        g.burst(xs[i],269);at++;
        if(at===seq[n].length){
          g.score(++n,3);help=0;mode='won';timer=1.1;g.hint('敲對了！下一段換個節奏。');
          if(n===3)g.win('三段鼓聲都敲對了！')
        }
      }else {mode='retry';timer=.88;help++;g.hint('沒關係，慢慢再聽一次。')}
    }
    g.down=(x,y)=>{
      if(mode==='start'||y<131&&x>405){demo();return}
      if(y>166&&y<442)hit(bound(floor((x-12)/205),0,2));
    };
    g.key=k=>{
      if(k===' '||k==='Enter'||mode==='start'){demo();return}
      hit(['1','2','3'].includes(k)?Number(k)-1:dirs.indexOf(k)<3?dirs.indexOf(k):-1);
    };
    g.draw=(t,dt)=>{
      flash=max(0,flash-dt);timer-=dt;
      if(timer<=0&&n<3){
        if(mode==='retry'||mode==='won')demo();
        else if(mode==='demo'){
          if(at<seq[n].length){play(seq[n][at++]);seen=at;timer=tempo+(help ? .16 : 0)}
          else {at=0;mode='user';lit=-1;g.hint('換你囉！照順序敲鼓。')}
        }
      }
      bg('#2c3277','#8054b7','#ee819c');
      for(let i=0;i<16;i++)music((i*63)%640,123+(i*91)%326+sin(i+t)*12,.76,'#ffffff40');
      for(let x of xs)poly('#fff8de29',null,0,x-20,0,x+20,0,x+120,480,x-120,480);
      box(0,388,640,92,0,grad(388,480,'#af5a98','#723c7b'));
      label(mode==='demo'?'仔細聽！':mode==='start'?'鼓手準備！':mode==='retry'?'再聽一次':mode==='user'?'換你敲鼓！':'太棒了！',186,57,37,cream);
      pill(508,59,192,66,mode==='start'?'聽節奏':'再聽一次',yellow,ink,29);
      const curr=seq[min(n,2)],span=curr.length;
      if(mode!=='won')for(let j=0;j<span;j++){
        let x=320+(j-(span-1)/2)*84,show=(mode==='demo'&&j<seen)||(mode==='user'&&(j<at||help>0));
        oval(x,142,32,32,show?colors[curr[j]]:'#4026658f',mode==='user'&&j===at?yellow:'white',5);
        if(show)label(names[curr[j]],x,142,27,'white',ink);else label(j+1,x,142,23,'white');
      }
      xs.forEach((x,i)=>{
        let k=lit===i?flash:0,hot=k>0,color=colors[i];
        oval(x,415,94,15,'#33184d69');
        loc(x,291+sin(k*PI*2.5)*11,1,0,()=>{
          if(hot){oval(0,0,102,78,'#fff2727d',yellow,6);star(-66,-79,23,t);star(71,-70,16,-t)}
          oval(0,89,87,36,color,ink,4);box(-87,0,174,92,0,color,ink,4);
          for(let j=-3;j<=3;j++)line('#fffcdb',5,23*j,95,23*j+10,18,23*j+19,92);
          oval(0,6,92,53,'#c27757',ink,5);oval(0,0,92,52,hot?'#ffed72':cream,ink,5);oval(0,0,80,41,null,color,5);
          label(names[i],0,0,40);box(-25,62,50,42,15,cream,ink);label(i+1,0,82,26);
          if(hot){line(ink,18,8,-12,45,-75);line('#ffb777',11,8,-12,45,-75);oval(7,-10,14,14,'#ff9065',ink,4)}
        });
      });
    };
  });
})();

