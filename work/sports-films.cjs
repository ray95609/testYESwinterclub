  const {sin,cos,PI,min,max,abs,round,hypot,floor,random}=Math;
  const sky='#70ceff',ink='#253f68',yellow='#ffdd45',cream='#fff9df',red='#f55760',blue='#2474db',mint='#28cbab',peach='#ffd7ab';
  const bound=(a,l,h)=>max(l,min(h,a)),mix=(a,b,q)=>a+(b-a)*q;
  function art(c){

    function paint(f,s,w=3){c.lineCap=c.lineJoin='round';if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
    function oval(x,y,a,b,f,s,w){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);paint(f,s,w)}
    function box(x,y,a,b,d,f,s,w){c.beginPath();c.roundRect(x,y,a,b,d);paint(f,s,w)}
    function line(s,w,...v){c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);paint(null,s,w)}
    function poly(f,s,w,...v){c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();paint(f,s,w)}
    function curve(d,f,s,w=3){
      c.beginPath();
      for(const seg of d.match(/[MLQZ][^MLQZ]*/g)){
        const pts=seg.slice(1).trim().split(/\s+/).map(Number);
        if(seg[0]==='M')c.moveTo(...pts);
        else if(seg[0]==='L')c.lineTo(...pts);
        else if(seg[0]==='Q')c.quadraticCurveTo(...pts);
        else c.closePath();
      }
      paint(f,s,w);
    }
    function grad(y,h,...colors){let f=c.createLinearGradient(0,y,0,h);colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color));return f}
    function bg(...colors){c.fillStyle=grad(0,480,...colors);c.fillRect(0,0,800,450)}
    function loc(x,y,k,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
    function star(x,y,r,a=0,f=yellow,s='#f19f25'){
      const points=[];for(let i=0;i<10;i++){let u=i*PI/5+a,l=i%2?r*.505:r;points.push(x+sin(u)*l,y-cos(u)*l)}
      poly(f,s,3,...points);
    }
    function arrow(x,y,i,k,f=yellow,s=ink){
      loc(x,y,k,i*PI/2,()=>{poly(f,s,5,-44,0,-5,-38,-5,-16,39,-16,39,16,-5,16,-5,38);line('#ffffffba',5,-28,-1,-13,-15)})
    }
    function music(x,y,k,f=yellow){loc(x,y,k,-.24,()=>{oval(-7,16,11,8,f);line(f,6,1,15,1,-17,17,-11)})}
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
    return {c,oval,box,line,poly,curve,grad,bg,loc,star,arrow,music,kid};
  }
function story(scene){
  return (c,u)=>{
    c.save();c.lineCap=c.lineJoin='round';
    const d=art(c),{oval,line,box,poly,star,music,grad,bg,loc}=d;
    const t=u*PI*2,span=(a,b)=>bound((u-a)/(b-a),0,1),ease=(a,b)=>(1-cos(span(a,b)*PI))/2;
    function burst(x,y,q,r=180){
      if(q<=0||q>=1)return;
      c.save();c.globalAlpha=sin(q*PI);
      for(let j=0;j<19;j++){
        let a=j/19*PI*2,v=r*(.3+.7*q)*(j%2?.60:1);
        star(x+cos(a)*v,y+sin(a)*v*.8+45*q*q,8+j%4*2,q*4+j,j%2?yellow:'#ff9dc5','#fff');
      }
      c.restore();
    }
    function field(speed=0){
      bg('#48baff','#bef2f9','#fff6af');
      oval(699,70,40,40,'#ffdf7a','#fffbe6',6);
      for(let i=0;i<5;i++){
        let x=((i*228+1000-speed*.15+110*u)%1000)-110,y=36+i*57%70;
        oval(x,y,46,27,'#fff');oval(x+45,y+6,27,21,'white');box(x-72,y,172,22,11,'white');
      }
      for(let i=0;i<10;i++)oval((i*120+2400-speed*.28)%1200-170,253,169,108+sin(i*44)*34,'#6fcacf');
      box(0,217,800,250,0,grad(217,450,'#a6d858','#48c499'));
      for(let i=0;i<12;i++){
        const x=(i*93+3348-speed*.46)%1116-130;
        box(x-5,135,10,91,4,'#985734');oval(x,153,48,50,'#35b183');oval(x-13,142,34,36,'#73d577');
        oval(x-22,129,15,10,'#a9e375');oval(x+9,215,54,17,'#62c660');
      }
      for(let i=0;i<25;i++){const x=i*46-speed%46;line('#ffffff88',3,x,184,x,231)}
      line('white',5,0,181,800,181);
    }
    function theatre(warm=false){
      bg(...(warm?['#52226e','#e55486','#ffa572']:['#243b89','#674bb8','#e688b7']));
      for(let j=0;j<24;j++){
        let x=j*173%800,y=29+(j*411)%236+8*sin(t*4+j);
        if(j%3===0)music(x,y,.83,'#ffe3a4');else star(x,y,6+j%5,sin(t+j),'#fffacc','#fffacc');
      }
      box(0,287,800,163,0,grad(285,446,'#fca4ac','#71358e'));
      for(let j=0;j<10;j++)line('#ffedc47a',3,85*j,287,85*j+(85*j-400)*.52,450);
      for(let y of [287,324,369])line('#ffffffad',4,0,y,800,y);
      for(let x of [155,400,645]){
        let q=x+sin(t*2+x)*58;
        poly(grad(0,331,'#fff4b328','#ffeda9ae'),null,0,x-15,0,x+15,0,q+124,324,q-124,324);
        oval(x,4,34,17,'#fffba6',ink,5);oval(q,324,124,21,'#fff4b79a');
      }
      for(let d of [-1,1])for(let j=0;j<3;j++){
        let x=400+d*(381-j*24);
        box(x-31,-110,63,350-j*56,32,j%2?'#ac2e72':'#e74a7a','#8d285b',4);
      }
    }
    scene({...d,u,t,span,ease,burst,field,theatre});
    c.restore();
  };
}
const groupDance=story(({t,ease,span,theatre,kid,line,arrow,star,oval,burst})=>{
  theatre();const q=ease(.24,.5),z=ease(.83,.91),a=t*7,b=sin(a)*(1-z),step=abs(sin(a));
  for(let i=-1;i<=1;i++){
    let x=400+i*mix(520,217,q)+b*29,y=210+(i===0?0:15)-step*14*(1-z);
    let lift=i?1:1.18;
    oval(x,336,87,10,'#42194d45');
    kid(x,y,lift,[blue,'#fa4c84',mint][i+1],[[-86+12*b,b*79-12-z*56],[86+12*b,-b*79-12-z*56]],
      [[-38-14*z,105-max(0,b)*38],[38+14*z,105-max(0,-b)*38]],b*.13,i===0?1:0);
  }
  for(let j=0;j<4;j++){
    let active=floor(t*7/PI)%4===j;
    arrow(282+j*79,47,[0,1,3,2][j],active ? .75 : .53,active?yellow:'#f7dffb');
  }
  burst(400,182,span(.83,1.04),323);
});
const performanceDance=story(({c,t,u,ease,span,theatre,grad,oval,poly,box,line,kid,star,burst})=>{
  theatre(true);
  const z=ease(.7,.82),q=ease(.05,.26),b=sin(t*6)*(1-z),turn=sin(t*2.5)*(1-z);
  let x=244+156*q+93*turn,k=1.1+.14*q+.09*z;
  poly(grad(0,341,'#fff8c642','#fff2b79e'),null,0,383,0,417,0,x+180,332,x-180,332);
  oval(x,330,180,23,'#fffaac7f');
  kid(x,194+9*b-14*abs(turn),k,'#e83e7b',[[-86,-22+67*b-55*z],[82,12-68*b-80*z]],[[-43,102-max(0,b)*29],[38,104-max(0,-b)*29]],-.14*turn+.11*z,1);
  if(z>.5){
    for(let i of [-1,1]){
      let u=x+i*146,v=138+i*20;
      star(u,v,36+6*sin(t*7+i),i*.32);star(u+i*49,v-52,18,t);
    }
  }
  for(let i=0;i<16;i++){
    let x=i*56,y=381+sin(t*6+i)*11;
    if(i%2===0)line(i%4?'#fff080':'#82eddf',11,x,y,x+sin(t*4+i)*21,y-59);
    oval(x,y,36,32,'#461f55');oval(x,y+44,53,48,'#461f55');
  }
  burst(400,143,span(.76,1.09),285);
});
const sprint=story(({u,t,ease,span,field,line,box,oval,grad,poly,kid,burst})=>{
  let q=ease(.08,.22),p=span(.13,.9),end=ease(.82,.91),drift=p*1760;
  field(drift);
  box(0,234,800,223,0,grad(230,450,'#fe955c','#e95852'));
  for(let y of [238,272,345,388])line('#fff8d5',5,0,y,800,y);
  for(let j=0;j<17;j++){let x=64*j-drift%64;line('white',4,x,352,x-8,381)}
  for(let j=0;j<14;j++){let x=j*78-(drift*.54)%78;poly([red,yellow,blue][j%3],null,0,x,180,x+53,180,x+25,211)}
  let x=mix(157,635,p),goal=675+(1-p)*1760-104;
  for(let i=0;i<3;i++)for(let j=0;j<10;j++)box(goal+i*15,236+j*15,15,15,0,(i+j)%2?'white':ink);
  let run=q*(1-end),s=sin(t*13)*run,w=sin(t*13+1)*run;
  for(let i=0;i<6;i++){let y=163+i*22;line('#fff9',4,x-90,y,x-90-(44+21*sin(t*16+i))*run,y)}
  oval(x,324,104,11,'#76343a50');
  kid(x,211+(1-q)*41-12*abs(s),1.02,blue,[[-68,30+57*s-102*end],[68,11-49*s-85*end]],
    [[-43+56*s,103-max(0,w)*39-(1-q)*42],[43-56*s,103-max(0,-w)*39-(1-q)*42]],.41*(1-q)+.21*run);
  burst(612,178,span(.81,1.04),240);
});
const snakeboard=story(({u,t,ease,span,field,line,oval,poly,loc,kid,box,star,burst})=>{
  const q=ease(.09,.92),a=sin(t*2.18)*sin(PI*q),x=400+a*181;
  field(q*518);
  poly('#6c91b4','white',6,270,206,530,206,936,450,-136,450);
  for(let i=0;i<11;i++){
    let v=(i/9+q*3)%1;
    for(let d of [-1,1])line(cream,8,400+(119+370*v)*d,207+243*v,400+(133+370*v)*d,216+243*v);
  }
  for(let i=0;i<3;i++){
    let v=(q-i*.31)*3.2;
    if(v<0||v>1.1)continue;
    loc(400+(i%2?1:-1)*(97+140*v),209+v*168,.44+.7*v,0,()=>{
      poly('#ff6346','#9a4426',3,-28,0,-5,-72,5,-72,28,0);
      poly('#fff',null,0,-19,-27,-12,-48,12,-48,19,-27);box(-35,-8,70,12,6,'#ff703f','#9a4426',3);
    });
  }
  oval(x,342,119,13,'#1b486c55');
  loc(x,315,1,a*.10,()=>{
    for(let d of [-1,1]){
      oval(d*69,13,17,17,ink);oval(d*69,13,8,8,yellow);
      box(d*64-54,-12,108,22,11,red,ink,4);
    }
    box(-21,-5,42,11,5,yellow,ink);
    kid(0,-118+5*sin(t*8),1.05,blue,[[-94,-13+41*a],[94,-13-41*a]],[[-54,99],[54,99]],.14*a,2);
    for(let d of [-1,1]){oval(d*50,-46,14,13,ink);oval(d*50,-46,10,8,mint)}
  });
  burst(402,190,span(.84,1.05),239);
});
const cupTower=story(({c,t,u,ease,span,grad,bg,box,oval,line,poly,star,loc,burst})=>{
  bg('#64cafa','#d5f9ef','#fff7ce');
  for(let i=0;i<16;i++)star(57*i,22+sin(i*3+t)*17,9+i%4*3,t*.4,'#fff8be','#fff8be');
  box(0,286,800,180,0,grad(286,450,'#ffca84','#e87f48'));
  box(24,299,752,58,27,'#1372a8',ink,5);box(32,300,736,40,19,'#35aacd');
  const spots=[[289,291],[400,291],[511,291],[344,208],[456,208],[400,125]];
  const colors=[red,'#ffaa22','#6ad476','#24c8dc','#518dfa','#a279fa'];
  const progress=i=>ease(.035+i*.083,.131+i*.083)-ease(.69+(5-i)*.043,.78+(5-i)*.043);
  for(let i=5;i>=0;i--){
    let q=progress(i),[u1,v1]=spots[i],d=i%2?1:-1,x=mix(400+d*263,u1,q),y=mix(291-floor((5-i)/2)*18,v1,q)-sin(PI*q)*63;
    loc(x,y,1,d*sin(q*PI)*.21,()=>{
      poly(colors[i],ink,4,-42,36,-28,-39,28,-39,42,36);
      line('#fff9',7,-24,-24,-30,21);box(-31,-43,62,9,5,colors[i],ink);box(-46,27,92,13,6,colors[i],ink);star(0,-4,19,0,cream,cream);
      if(q>0&&q<1){
        line(ink,34,33*d,-8,82*d,-78);line(peach,27,33*d,-8,82*d,-78);oval(33*d,-8,18,22,peach,ink,4);
      }
    });
  }
  burst(400,192,span(.51,.72),252);burst(400,219,span(.92,1.06),226);
});
const pingpong=story(({t,u,span,bg,grad,oval,box,line,loc,star,kid,burst})=>{
  bg('#71d6ed','#ffefbb','#fbce80');
  for(let j=0;j<9;j++){
    box(j*113-25,0,101,206,4,'#c2edfa',ink,4);
    box(j*113-16,14,83,166,2,'#97dbeb');
    line('#fff8',8,j*113-7,112,j*113+36,36);
    line('white',5,j*113-16,97,j*113+66,97);
  }
  box(0,190,800,260,0,grad(190,450,'#7cdbcd','#aee9c2'));
  const q=span(.05,.88)*6,j=min(5,floor(q)),p=q-j,x=mix(196,604,j%2?1-p:p);
  const y=177+61*sin(PI*p)-115*abs(sin(PI*2*p));
  const finish=span(.88,.96);
  for(let d of [-1,1]){
    let k=cos(q*PI)*d,px=400+d*299,y1=210+8*k;
    oval(px,318,76,12,'#3577795a');
    kid(px,y1,.94,d===1?blue:red,[[-85,-30+20*k-32*finish],[85,-30-20*k-32*finish]],[[-47,102],[42,104]],-d*.12,d===1?0:1);
    loc(px-d*80,y1-34+d*18*k-31*finish,.84,-d*(.95-.43*k),()=>{
      box(-9,-13,18,56,6,'#ffca79',ink,4);oval(0,-38,33,42,d===1?ink:red,ink,4);
      oval(-8,-54,15,8,'#fff6');star(0,-29,11);
    });
  }
  for(let x of [225,574])box(x-12,257,24,92,5,ink);
  box(157,240,486,37,7,'#207994',ink,5);box(155,226,490,29,6,'#22c6b7',ink,4);
  line('white',4,164,232,633,232);box(390,181,20,72,5,'#245880',ink,3);line('white',5,390,180,410,180);
  oval(x,239,16,5,'#164c625c');
  if(u<.88){oval(x,y-13,15,15,'white',ink,3);oval(x-3,y-17,6,6,'#dce9ec')}
  for(let i=0;i<7;i++)star(286+38*i,32,13,0,i<=q?yellow:'#a9cfdc',i<=q?'#e68022':'#e2f1fb');
  burst(400,141,span(.86,1.05),209);
});
function hoops(advanced){
  return story(({c,t,u,span,ease,field,bg,grad,oval,box,line,loc,star,kid,burst})=>{
    if(advanced){
      bg('#594cbd','#b398dc','#f8c870');
      for(let j=0;j<3;j++){
        box(0,83+j*58,800,52,1,'#494696');
        for(let i=0;i<19;i++){
          let x=45*i+j%2*21,y=68+j*58+sin(i+t*5)*4;
          oval(x,y+28,20,19,[yellow,red,mint,sky][(i+j)%4]);oval(x,y,16,16,peach,ink,3);
        }
      }
    }else field(0);
    box(0,225,800,225,0,grad(225,450,'#ffc573','#efa255'));
    for(let i=0;i<9;i++)line('#d9835566',2,0,251+i*26,800,251+i*26);
    oval(703,329,201,63,'#ff8364','white',5);line('white',5,0,235,800,235);line('white',5,0,350,800,350);
    box(738,47,22,265,9,'#2f709d',ink,4);
    box(713,42,47,132,9,'#bef6ff',ink,5);line('white',5,723,58,723,151);
    const q=span(.27,.55),z=sin(span(.53,.8)*PI),finish=ease(.8,.93);
    let x1=110+56*ease(.03,.23),x2=advanced ? 591-215*ease(.12,.42)+113*ease(.46,.64) : 426+63*ease(.40,.63),b=sin(t*5),defense=sin(span(.11,.66)*PI);
    if(advanced){
      let x3=321-58*defense+69*ease(.64,.88),y3=226-35*defense;
      oval(x3,306,79,13,'#8a48574a');
      kid(x3,y3,.86,red,[[-89,-50*defense],[84,-73*defense]],[[-46,99],[46,99]],-.19*defense);
    }
    oval(x1,327,82,12,'#8a485750');oval(x2,326,86,12,'#8a485750');
    kid(x1,219+5*b,1,blue,[[-74,-28-52*finish],[82,mix(24+21*b,-39,ease(.17,.25))-43*finish]],[[-42,98],[39,99]],.07);
    kid(x2,220-z*43,.98,blue,[[-79,-13-54*z-54*finish],[83,-12-61*z-57*finish]],[[-38,98-24*z],[36,97]],-.04,1);
    let x=x1+82,y=240+49*abs(sin(t*5.56));
    if(u>.18&&u<=.27)y=mix(240,176,ease(.18,.27));
    if(u>.27){x=mix(x1+82,x2-73,q);y=mix(176,193,q)-(advanced?118:54)*sin(q*PI)}
    if(u>.55){
      let a=span(.55,.64);
      x=x2+mix(-73,79,a);y=mix(193,113,a)-41*sin(a*PI);
    }
    if(u>.64){
      let a=span(.64,.83);
      x=mix(568,672,a);y=mix(113,128,a)-66*4*a*(1-a);
    }
    if(u>.83){let a=span(.83,1);x=672-49*max(0,a-.5);y=128+169*min(1,a*2)-45*max(0,sin((a-.5)*PI*2))}
    function net(){
      const z=sin(span(.83,.93)*PI)*9;
      for(let i=-3;i<=3;i++)line('white',4,672+i*16,128,672-i*10,193+z);
      oval(672,194+z,32,7,null,'white',4);
      oval(672,128,52,13,null,'#a83426',11);oval(672,125,52,13,null,'#ff592e',7);
    }
    if(u<.83||u>.87)net();
    loc(x,y,1,t*3,()=>{
      oval(0,0,28,28,'#ff9025','#793924',4);
      line('#693022',3,-27,0,27,0);line('#693022',3,0,-27,0,27);
      for(let d of [-1,1]){c.beginPath();c.moveTo(17*d,-20);c.quadraticCurveTo(1*d,0,17*d,20);c.stroke()}
      oval(-8,-15,6,3,'#ffdda3');
    });
    if(u>=.83&&u<=.87)net();
    burst(670,156,span(.825,1.05),154);
  });
}
const drumline=story(({t,u,ease,span,theatre,line,box,oval,grad,loc,kid,star,burst,music})=>{
  theatre(true);
  const steps=span(.04,.88)*16,k=floor(steps),idx=[0,0,2,2,1,2,0,1,0,2,0,2,1,0,2,1][k],end=ease(.88,.97);
  for(let i=0;i<3;i++){
    const x=169+i*231,active=idx===i?sin(PI*(steps-k)):0,col=[blue,red,'#16b091'][i];
    const handL=k%2?active:0,handR=k%2?0:active;
    let py=164+active*6;
    kid(x,py,1,col,[[-71,-10+handL*42-end*59],[71,-10+handR*42-end*59]],undefined,0,i===1?1:0);
    oval(x,324,99,13,'#66396766');
    oval(x,299,87,24,col,ink,4);
    box(x-87,225,174,78,4,col,ink,4);
    for(let a=-3;a<3;a++)line(cream,4,x+a*26,298,x+a*26+13,234,x+a*26+26,298);
    oval(x,229,92,32,'#773849',ink,4);
    oval(x,221,92,33,active>.6?'#ffec77':cream,ink,4);
    oval(x,219,76,23,null,'#edaa63',4);
    star(x,275,23);
    for(let d of [-1,1]){
      const q=d===-1?handL:handR;
      let y=py-10+q*42-end*59,h=122+q*99-end*64;
      line(ink,14,x+71*d,y,x+(47+37*end)*d,h);line('#ffbd7a',8,x+71*d,y,x+(47+37*end)*d,h);
      oval(x+(47+37*end)*d,h,11,11,yellow,ink,3);
    }
    if(active>.1)music(x+97,121-active*45,1.3,yellow);
  }
  for(let i=0;i<16;i++)oval(114+i*38,35,10,10,i<=k?yellow:'#824584','white',3);
  burst(400,146,span(.87,1.05),245);
});
module.exports={'1A-9':groupDance,'1A-11':sprint,'1A-12':hoops(false),'1B-3':cupTower,'1B-4':snakeboard,'1B-5':pingpong,'1B-10':performanceDance,'1B-11':hoops(true),'1B-12':drumline};

