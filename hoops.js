window.playHoops = function (host, api) {
  const starPath='M12 2 15 8.4 22 9.4 17 14.4 18.2 21.4 12 18 5.8 21.4 7 14.4 2 9.4 9 8.4Z';
  const icon = (path,fill='none') => '<svg width="23" height="23" viewBox="0 0 24 24" fill="'+fill+'" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>';
  const soundIcon=on=>icon('M3 9H7L12 5V19L7 15H3Z '+(on?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'M16 9L22 15M22 9L16 15'));
  host.innerHTML=`
    <style>
    .hoopPark{font-family:inherit;font-weight:800;font-size:16px;line-height:1.4;color:#174775;container-type:inline-size}
    .hoopPark *{box-sizing:border-box}
    .hoopPark button{border:0;display:inline-flex;justify-content:center;align-items:center;gap:5px;min-height:43px;background:#e8f5ff;border-radius:16px;font:inherit;color:#145480;padding:5px 12px;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 -3px #155f9117;transition:transform .18s}
    .hoopPark button:hover{transform:translateY(-2px);background:#c2ecff}
    .hoopPark button:active{transform:translateY(1px)}
    .hoopPark :focus-visible{outline:3px solid #0066cd;outline-offset:2px}
    .hoopPark svg{display:block;flex:none}
    .hoopPark .hp-flex{display:flex;gap:8px;align-items:center;justify-content:center}
    .hoopPark .hp-progress{color:#a3c8df;display:flex;align-items:center}
    .hoopPark .hp-progress svg{width:clamp(18px,5cqw,32px);height:auto}
    .hoopPark .hp-progress .hp-gold{color:#df8520;fill:#ffdb34}
    .hoopPark .hp-left{margin-right:auto;font-size:16px}
    .hoopPark .hp-scene{position:relative;display:grid;place-items:center;margin:9px auto;border-radius:24px;overflow:hidden}
    .hoopPark canvas{width:100%;max-width:max(595px,calc((100dvh - 285px)*1.77));height:clamp(318px,min(113cqw,calc(100dvh - 285px)),565px);display:block;cursor:crosshair;touch-action:none;user-select:none;outline-offset:-4px;border-radius:22px}
    .hoopPark .hp-info{text-align:center;background:#fff9db;border-radius:16px;padding:9px 4px;color:#7d4819;margin-bottom:10px}
    .hoopPark .hp-info small{font-size:14px;font-weight:700}
    .hoopPark .hp-more button{flex:auto;background:#e0f8ef;color:#156151}
    .hoopPark .hp-more button:first-child{background:#fff0df;color:#944813}
    .hoopPark .hp-finish{position:absolute;inset:0;background:#0a477950;display:grid;place-items:center}
    .hoopPark .hp-finish[hidden]{display:none}
    .hoopPark .hp-finish>div{background:#fffef6;border-radius:30px;text-align:center;box-shadow:0 9px 0 #99dbff,0 20px 40px #054e8444;padding:22px 28px;transform:rotate(-2deg)}
    .hoopPark .hp-finish strong{display:block;font-size:24px;margin:7px 0 14px}
    .hoopPark .hp-finish svg{color:#dc8117;fill:#ffda27;width:35px;height:35px}
    .hoopPark .hp-finish button{background:#ffce41;color:#5d370a;font-size:19px;padding:10px 24px}
    @container (max-width:490px){
      .hoopPark .hp-extra{display:none}
      .hoopPark .hp-flex{gap:4px}
      .hoopPark button{padding:5px 9px}
      .hoopPark .hp-more button{font-size:14px;padding:5px 3px}
      .hoopPark .hp-left{font-size:14px}
      .hoopPark .hp-info{font-size:15px}
    }
    @media(max-height:575px){
      .hoopPark canvas{height:clamp(192px,calc(100dvh - 235px),318px);max-width:clamp(350px,calc((100dvh - 235px)*1.77),595px)}
      .hoopPark .hp-extra{display:none}
      .hoopPark .hp-scene,.hoopPark .hp-info{margin:4px auto}
      .hoopPark .hp-info{padding:4px}
    }
    </style>
    <section class="hoopPark">
      <div class="hp-flex">
        <div class="hp-flex hp-left"><span class="hp-progress" aria-hidden="true">${icon(starPath,'#ecf6ff').repeat(5)}</span><span data-hp="score">0／5 球</span></div>
        <button data-hp="say" aria-label="聽玩法" title="聽玩法">${icon('M4 15V11A8 8 0 0 1 20 11V15M4 13H8V20H5Q3 20 3 18V15Q3 13 4 13M20 13H16V20H19Q21 20 21 18V15Q21 13 20 13')}<span class="hp-extra">聽玩法</span></button>
        <button data-hp="sound" aria-label="音效" title="音效" aria-pressed="true">${soundIcon(true)}</button>
        <button data-hp="reset" aria-label="重新開始" title="重新開始">${icon('M4 5V11H10M4 11A8 8 0 1 1 6 18')}</button>
      </div>
      <div class="hp-scene">
        <canvas aria-label="投籃球場。點籃框，或按左右方向鍵瞄準，按空白鍵投球。" tabindex="0"></canvas>
        <div class="hp-finish" hidden><div><div class="hp-flex">${icon(starPath).repeat(5)}</div><strong>你是星星投籃王！</strong><button data-hp="again">再玩一次</button></div></div>
      </div>
      <div class="hp-info" role="status"></div>
      <div class="hp-flex hp-more"><button data-hp="menu">其他遊戲</button><button data-hp="junior">1～3 年級籃球</button><button data-hp="senior">4～6 年級籃球</button></div>
    </section>`;
  const q=s=>host.querySelector(s), button=n=>q('[data-hp="'+n+'"]');
  const canvas=q('canvas'),ctx=canvas.getContext('2d'),finish=q('.hp-finish'),info=q('.hp-info');
  const back=document.createElement('canvas'), C=Math, {sin,cos,PI,min,max,abs}=C;
  const W=720, clamp=(x,l,h)=>min(h,max(l,x)), mix=(a,b,t)=>a+(b-a)*t;
  let c=ctx,H,mid,rim,r,ballR,base,scale,frame,last=performance.now(),time=0;
  let xp=360,start=360,target=360,aim=360,move=1,score=0,streak=0,shot=null,sparks=[],drag=null;
  let ac,sound=true,live=true,keyboard=false,nudge=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const how='點一下紅色籃框，把球投進去！';
  const tell=msg=>{info.innerHTML=msg+' <small class="hp-extra">也可以用 ← → 瞄準，按空白鍵投球。</small>'};
  function reset(){
    shot=drag=null; keyboard=false; xp=start=target=aim=360; score=streak=0;move=1;sparks=[];
    finish.hidden=true; tell(how);updateScore();
  }
  function updateScore(){
    button('score').textContent=score+'／5 球';
    [...q('.hp-progress').children].forEach((s,i)=>s.classList.toggle('hp-gold',i<score));
  }
  function wake(){
    if(!sound)return;
    try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});}catch{}
  }
  function tone(hz,end,duration,delay=0,level=.07){
    if(!ac||!sound)return;
    const osc=ac.createOscillator(), gain=ac.createGain(), t=ac.currentTime+delay;
    osc.type='sine';osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(end,t+duration);
    gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(level,t+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);osc.connect(gain).connect(ac.destination);osc.start(t);osc.stop(t+duration+.01);
  }
  button('say').onclick=()=>api.say('一起來投籃！點一下紅色的籃框，或左右滑動，對準籃框再放手。投進五球，就能收集五顆星！');
  button('reset').onclick=reset;
  button('again').onclick=()=>{reset();canvas.focus({preventScroll:true})};
  button('sound').onclick=e=>{sound=!sound;e.currentTarget.innerHTML=soundIcon(sound);e.currentTarget.setAttribute('aria-pressed',String(sound));if(sound){wake();tone(520,780,.23)}else if(ac)ac.suspend().catch(()=>{})};
  button('menu').onclick=()=>api.menu();
  button('junior').onclick=()=>api.club('1A-12');
  button('senior').onclick=()=>api.club('1B-11');
  function paint(f,s,w=2){if(f){c.fillStyle=f;c.fill()}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}}
  function oval(x,y,a,b,f,s,w){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);paint(f,s,w)}
  function box(x,y,a,b,d,f,s,w){c.beginPath();c.roundRect(x,y,a,b,d);paint(f,s,w)}
  function line(s,w,...pts){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);paint(null,s,w)}
  function path(d,f,s,w){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
  function star(x,y,size,turn=0,fill='#ffdb42',stroke='#f4941c'){
    c.save();c.translate(x,y);c.rotate(turn);c.scale(size/11,size/11);c.translate(-12,-12);path(starPath,fill,stroke,1.7);c.restore();
  }
  function gradient(y1,y2,...colors){let g=c.createLinearGradient(0,y1,0,y2);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
  function scenery(){
    c=back.getContext('2d');c.setTransform(scale,0,0,scale,0,0);c.lineCap=c.lineJoin='round';
    box(0,0,W,H,0,gradient(0,mid,'#4fbcff','#96dffd','#fff7cb'));
    c.save();c.translate(108,H*.157);
    for(let i=0;i<12;i++){c.rotate(PI/6);line('#fff5bf',5,0,46,0,54)}
    oval(0,0,36,36,'#ffdf54','#fff9c3',5);
    for(let x of [-12,12]){oval(x,0,2.5,4,'#92542a');oval(x*1.5,7,5,3,'#ffa660')}
    path('M-5 6Q0 14 5 6',null,'#92542a',3);c.restore();
    for(const [x,y,k] of [[5,.26,1],[635,.16,1.2],[225,.27,.64],[522,.36,.67],[-28,.10,.51],[731,.31,.66]]){
      c.save();c.translate(x,y*H);c.scale(k,k);
      path('M-89 8Q-96 -18 -59 -19Q-56 -42 -27 -34C-14 -80 39 -71 44 -29Q90 -38 96 9Z','#ffffffdd');
      box(-106,15,88,6,4,'#ffffffaa');c.restore();
    }
    for(let j=0;j<2;j++)for(let i=0;i<7;i++){
      const x=i*151-85-j*66,sy=mid*.34+30*sin(i*5+j);
      oval(x,mid+32,148,sy-j*20,j?'#74d5b0':'#76c8ce');
    }
    c.save();c.translate(-5,mid);let size=min(1,H/515);c.scale(size,size);
    box(-18,-97,247,110,4,'#ffdf9e','#db995e',3);box(-15,-106,251,14,4,'#ee7960');
    for(let i=0;i<8;i++)for(let j=0;j<3;j++){box(i*29,-82+j*31,18,20,2,'#6bb8cd','#fff9de',4);line('#fff9de',2,i*29+9,-82+j*31,i*29+9,-62+j*31)}
    box(68,-126,64,130,2,'#fff7d7','#f4ba7a',4);path('M56 -120L100 -155L144 -120Z','#fc7651','#dc6051',4);
    oval(100,-96,16,16,'#fffef4','#236581',4);line('#236581',3,100,-105,100,-96,107,-93);box(84,-55,32,58,13,'#76b6c3');
    c.restore();
    for(let i=0;i<10;i++){
      const x=i*84-35, y=mid-48+sin(i*8)*14;
      box(x-6,y,12,55,6,'#996a49');
      oval(x,y-11,38,41,'#33b992');oval(x-12,y-26,27,30,'#6ad284');oval(x-19,y-39,11,8,'#a5e77b');
      oval(x+31,mid-10,48,23,i%2?'#58c680':'#4dc286');
    }
    for(let x=0;x<W;x+=72)line('#257f91aa',4,x,mid-55,x,mid);
    for(let j=0;j<4;j++)line('#2b8da091',j?1:4,0,mid-54+j*13,W,mid-54+j*13);
    for(let x=0;x<W;x+=13)line('#26839970',1,x,mid-54,x,mid);
    box(0,mid-12,W,13,1,'#2f99a7');box(0,mid,W,H,0,gradient(mid,H,'#ffb16b','#ffcb89','#ffdea1'));
    for(let y=mid+15;y<H;y+=24)line('#ef975447',2,0,y,W,y);
    path('M220 '+(mid+8)+'L500 '+(mid+8)+'L618 '+H+'H102Z','#ef7854c9','#fff7d9',6);
    line('#fff7d9',6,0,mid+8,W,mid+8);oval(360,H*.982,251,H*.11,null,'#fff7d9',6);
    for(let x of [25,695])line('#fff7d9',6,x,mid,x+(x-360)*.6,H);
    c.save();c.translate(634,mid+8);c.scale(size,size);
    oval(0,0,61,10,'#cc7b4f66');oval(0,-17,26,24,'#ffbf37','#8c5037',4);
    for(let i of [-1,1]){
      oval(18*i,-3,13,7,'#fff4cf','#8c5037',3);line('#8c5037',19,20*i,-19,42*i,-44);line('#fff2d6',13,20*i,-19,42*i,-44);
      oval(43*i,-48,16,16,'#fff2d6','#8c5037',3);
    }
    path('M-31 -69L-29 -95Q-29 -105 -20 -98L-6 -88H8L24 -99Q31 -104 32 -95L32 -70C56 -11 -52 -10 -31 -69Z','#fff7dd','#8c5037',4);
    for(let x of [-15,15]){line('#66432d',4,x-4,-60,x,-65,x+4,-60);oval(x*1.34,-53,6,4,'#ff9f8b')}
    path('M-7 -55Q0 -35 7 -55Z','#fa8259','#783b2e',3);
    star(2,-80,10);star(-55,-84,10,-.2);star(57,-73,8,.4);c.restore();
    c=ctx;
  }
  function resize(){
    const {width,height}=canvas.getBoundingClientRect();if(!width||!height)return;
    H=clamp(height/width*W,380,945);scale=max(1.7,min(devicePixelRatio,3)*width/W);
    canvas.width=back.width=C.ceil(W*scale);canvas.height=back.height=C.ceil(H*scale);
    mid=H*.62;rim=H*.342;r=clamp(H*.114,55,83);ballR=min(H*.138,102);base=H*.81;
    scenery();ctx.setTransform(scale,0,0,scale,0,0);ctx.lineJoin=ctx.lineCap='round';
  }
  function board(){
    c.save();c.translate(xp,rim);let h=H*.266,w=r*3.68;
    box(-12,-30,24,mid-rim+30,7,'#316584','#215577',4);box(-9,-30,6,mid-rim+24,3,'#548bab');
    box(-w/2,-h+7,w,h+11,18,'#1d5a85','#1f5a85',6);
    box(-w/2,-h,w,h+10,18,'#fff9e9','#246793',6);
    box(9-w/2,10-h,w-18,h-10,12,gradient(-h,0,'#dff8ff','#aff0ff'),'#50bde0',4);
    box(-r*.88,-h*.55,1.76*r,h*.54,4,null,'#fff',8);
    star(0,-h*.73,h*.165);
    for(let d of [-1,1]){
      star(d*r*1.30,-h*.43,r*.24,d*.22,'#ffffff','#ffffff');
      oval(d*(w/2-20),20-h,4,4,'#3b9bd0');
    }
    c.restore();
  }
  function basket(front){
    let hit=shot?.hit, pull=hit?max(0,1-(shot.t-1)*2):0;
    let sy=rim+pull*4,depth=min(.142*H,1.29*r)+pull*16, swing=pull*sin((shot?.t||0)*25)*12;
    const arc=(rad,y,w,stroke,part)=>{c.beginPath();c.ellipse(xp,y,rad,r*.203,0,part?0:PI,part?PI:2*PI);paint(null,stroke,w)};
    c.save();
    if(!front){box(xp-15,sy-r*.27,30,17,5,'#b6402d');arc(r,sy,11,'#b7312a',false);arc(r,sy,6,'#fc6242',false)}
    c.globalAlpha=front ? 1 : .45;
    const point=(a,t)=>[xp+mix(r,.59*r,t)*cos(a)+t*swing,sy+depth*t+sin(a)*r*(.20-.1*t)];
    for(let i=0;i<10;i++){
      let a=i*PI/9+(front?0:PI);
      for(let d of [-1,1]){
        const coords=[];for(let k=0;k<=4;k++)coords.push(...point(a+d*k*PI/9,k/4));
        line('#3777997a',5,...coords);line('#fffef5',3,...coords);
      }
    }
    oval(xp+swing,sy+depth,r*.59,r*.10,null,'white',3);
    if(front){arc(r,sy,14,'#a33427',true);arc(r,sy-2,10,'#ff4b23',true);arc(r,sy-5,3,'#ffab6f',true)}
    c.restore();
  }
  function ball(x,y,radius,rotation){
    c.save();c.translate(x,y);c.scale(radius/100,radius/100);
    const g=c.createRadialGradient(-38,-54,5,-20,-20,118);
    for(let [t,f] of [[0,'#ffdc83'],[.44,'#ff9833'],[.78,'#ff6822'],[1,'#d73b22']])g.addColorStop(t,f);
    oval(0,0,99,99,g,'#753829',6);c.rotate(rotation-.42);
    path('M0 -99V99M-99 0H99M-61 -78C-6 -33 -6 33 -61 78M61 -78C6 -33 6 33 61 78',null,'#733123',6);
    c.restore();
    c.save();c.translate(x,y);c.scale(radius/100,radius/100);path('M-78 -36Q-65 -65 -42 -73',null,'#fff3bdad',10);c.restore();
  }
  function shoot(){
    if(shot||!finish.hidden)return;
    wake();tone(155,560,.22,0,.048);
    let distance=abs(aim-xp);
    shot={t:0,x:distance<r*.89?xp:aim,hit:false,resolved:false};drag=null;
  }
  function setAim(e){
    let rect=canvas.getBoundingClientRect();aim=clamp((e.clientX-rect.left)/rect.width*W,32,W-32);
    keyboard=false;nudge=time+1.2;
  }
  canvas.onpointerdown=e=>{
    if(!finish.hidden||shot||drag!==null||e.button!==0)return;
    canvas.focus({preventScroll:true});wake();
    drag=e.pointerId;canvas.setPointerCapture(drag);setAim(e);
  };
  canvas.onpointermove=e=>{if(!shot&&finish.hidden&&(drag===e.pointerId||drag===null&&e.pointerType==='mouse'))setAim(e)};
  canvas.onpointerup=e=>{if(drag===e.pointerId){setAim(e);shoot()}};
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(drag===e.pointerId)drag=null};
  canvas.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft',' ','Enter'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();if(shot||!finish.hidden)return;
    keyboard=true;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')aim=clamp(aim+(e.key==='ArrowLeft'?-22:22),32,W-32);
    else if(!e.repeat)shoot();
  };
  function impact(){
    shot.resolved=true;
    if(abs(shot.x-xp)<r*.63){
      score++;streak++;shot.hit=true;updateScore();
      (score===5?[523,659,784,1047,1319,1568]:[523,659,880]).forEach((hz,i)=>tone(hz,hz*1.01,.4,.09*i));
      const amount=reduced?5:(score===5?80:36);
      for(let i=0;i<amount;i++){
        let a=C.random()*PI*2,speed=90+C.random()*295;
        sparks.push({x:xp,y:rim,vx:cos(a)*speed,vy:sin(a)*speed-170,life:1.1+C.random()*.5,size:6+C.random()*13,col:['#ffdd29','#fff','#fa86b7','#20dcca'][i%4]});
      }
      tell(score===5?'五顆星集滿了！':streak>1?'太厲害了，連進 '+streak+' 球！':'好球！拿到一顆星！');
    }else{
      streak=0;tone(218,72,.23);tell(shot.x>xp?'往左一點點，再投一次！':'往右一點點，再投一次！');
    }
  }
  function next(){
    const hit=shot.hit;
    shot=null;aim=360;nudge=0;keyboard=false;
    if(score===5){api.win?.();finish.hidden=false;button('again').focus({preventScroll:true});return}
    if(hit){
      start=xp;move=0;target=[360,205,515,266,447][score];
      tell(score>=3&&!reduced?'籃框會移動喔！點它投球。':'看！籃框換位置了，再投一球！');
    }
  }
  function update(dt){
    time+=dt;
    if(shot){
      shot.t+=dt/.845;
      if(shot.t>=1&&!shot.resolved)impact();
      if(shot.t>=1.9)next();
    }else if(finish.hidden){
      if(move<1){
        move=min(1,move+dt*2.6);
        xp=mix(start,target,1-C.pow(1-move,3));
      }else if(score>=3&&!reduced){
        move+=dt;xp=target+sin((move-1)*(score===4?1.45:1.1))*97;
      }
      if(!keyboard&&drag===null&&time>nudge)aim=xp;
    }
    for(let p of sparks){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=686*dt}
    sparks=sparks.filter(p=>p.life>0);
  }
  function flightY(t){return mix(base,rim,t)-4*H*.317*t*(1-t)}
  function render(){
    c.drawImage(back,0,0,W,H);board();basket(false);
    const t=shot?.t||0, idle=!shot;
    let x=idle?360:mix(360,shot.x,min(t,1)),y=flightY(t),size=mix(ballR,.54*r,min(t,1));
    if(idle){
      basket(true);
      const on=abs(aim-xp)<r*.89;
      if(!reduced)y+=sin(time*3)*3;
      c.save();
      if(finish.hidden){
        for(let i=0;i<16;i++){
          let u=(i+(reduced ? .5 : (time*2.6)%1))/16;
          oval(mix(360,aim,u),flightY(u),5,5,on?'#fff7b8':'#fff',on?'#fa9a24':'#236b9f',2);
        }
        oval(aim,rim,r*.36,r*.19,on?'#ffde54ad':'#ffffffab',on?'#ffaf20':'#397eb4',4);
      }
      c.restore();
    }else if(t>1){
      let k=(t-1)/.9;
      if(shot.hit){y=mix(rim,mid-.54*r,min(1,k*2.05));if(k>.49)y-=sin((k-.49)*PI/.51)*.067*H}
      else{
        x+=C.sign(x-xp)*k*107;
        y=rim+(mid-rim-.54*r)*k*k-sin(k*PI)*.114*H;
      }
      if(k>.68)c.globalAlpha=(1-k)/.32;
    }
    oval(x,mix(base+ballR,mid+3,min(1,t)),size*.92,size*.143,'#692d2638');
    if(!idle&&(!shot.hit||t>1.44)){c.save();c.globalAlpha=1;basket(true);c.restore()}
    ball(x,y,size,t*6.2);
    if(!idle&&shot.hit&&t<=1.44)basket(true);
    c.globalAlpha=1;
    for(let p of sparks){
      c.globalAlpha=min(1,p.life*2);star(p.x,p.y,p.size,p.life*6,p.col,'#fff');
    }
    c.globalAlpha=1;
  }
  function loop(now){
    if(!live)return;
    if(H&&host.isConnected){update(min(.036,(now-last)/1000));render()}
    last=now;frame=requestAnimationFrame(loop);
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);reset();resize();frame=requestAnimationFrame(loop);
  return ()=>{live=false;cancelAnimationFrame(frame);observer.disconnect();if(ac)ac.close().catch(()=>{});};
};

