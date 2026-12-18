
const {PI:P,cos,sin}=Math;
const navy='#2d3859',white='#fff',pink='#ff728d',red='#ec4d54',lime='#60d49f',teal='#19998e',sky='#6cb5fc',gold='#ffc635',wood='#e8964d',cocoa='#994e31',violet='#a47bfa';
const colors=[pink,gold,lime,sky,violet];
function scene(frame){
return (c,u)=>{
  c.save();c.lineCap='round';c.lineJoin='round';
  const cap=x=>Math.max(0,Math.min(1,x)),v=(a,b)=>cap((u-a)/(b-a)),ease=(a,b)=>.5-.5*cos(P*v(a,b)),mix=(a,b,t)=>a+(b-a)*t;
  function paint(f,s,w=3){
    if(f){c.fillStyle=f;c.fill()}
    if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
  }
  function box(x,y,w,h,r=0,f=white,s,l){
    c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,l)
  }
  function o(x,y,r,h,f,s,l,a=0){
    c.beginPath();c.ellipse(x,y,r,h,a,0,2*P);paint(f,s,l)
  }
  function path(points,s,w,f){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));paint(f,s,w)
  }
  const poly=(p,f,s,w)=>path([...p,p[0]],s,w,f);
  function group(x,y,k,a,fn){
    if(k<=.001)return;
    c.save();c.translate(x,y);c.scale(k,k);c.rotate(a);fn();c.restore()
  }
  function grad(y,h,...colors){
    let g=c.createLinearGradient(0,y,0,y+h);
    colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g
  }
  function star(x,y,r,f=gold,s,a=0){
    poly(Array.from({length:10},(_,i)=>{const t=i*P/5-P/2+a,k=i%2?.47*r:r;return [x+cos(t)*k,y+sin(t)*k]}),f,s,2.5)
  }
  function sparkle(t=.8){
    const q=ease(t,t+.13);
    for(let i=0;i<16;i++){
      const a=i*2*P/16;
      star(400+cos(a)*(180+125*q),189+sin(a)*(76+63*q),q*(12+6*sin(42*u+i)),i%2?gold:white,white,u*4+i)
    }
  }
  function eyes(x,y,k=1){
    group(x,y,k,0,()=>{
      for(let d of [-1,1]){
        o(d*29,-5,6.5,9,navy);o(d*29-2,-9,2.5,2.5,white);o(d*43,6,10,5.5,'#fa8495')
      }
      c.beginPath();c.arc(0,-1,10,.12*P,.88*P);paint(null,navy,4)
    })
  }
  function bg(a,b){
    box(0,0,800,450,0,grad(0,450,a,b));
    for(let i=0;i<30;i++){
      const x=(i*189+26)%811,y=(i*103+9)%451;
      o(x,y,2+i%4,2+i%4,'#ffffff60')
    }
  }
  function outside(){
    bg('#68caff','#fffbdc');
    for(let i=0;i<5;i++)group((i*197-120)+u*100,45+(i%2)*30,.7+(i%2)*.5,0,()=>{
      o(0,2,75,14,white);o(15,-14,33,19,white);o(-21,-7,25,19,white)
    });
    o(115,412,397,179,'#a9dc7a');o(733,401,422,165,'#6fcb87');
    box(0,320,800,130,0,'#50bba0')
  }
  function table(a='#ffebcf',b='#ffcbcb'){
    bg(a,b);box(0,269,800,181,0,grad(264,171,'#ffe8ba','#f1b76e'));
    for(let x=-220;x<1000;x+=132)path([[400+(x-400)*.71,269],[x,450]],'#eab87966',5)
  }
  function bubble(x,y,r){
    o(x,y,r,r,grad(y-r,2*r,'#fff9','#efffff50','#fabbff99'),white,2);
    c.beginPath();c.arc(x,y,r*.76,P*1.1,P*1.42);paint(null,white,Math.max(2,r*.11));o(x+r*.43,y+r*.47,r*.1,r*.1,white)
  }
  function rabbit(x,y,k,open=1){
    group(x,y,k,0,()=>{
      for(let d of [-1,1])group(d*43,-61,open,d*(.21+.085*sin(u*34)),()=>{
        o(0,-34,26,65,white,'#e7c5ba',4);o(0,-36,13,43,'#ffabb7')
      });
      o(0,0,98,81,grad(-81,162,white,'#ffdfbc'),'#de9a76',4);
      eyes(0,0,1.4);o(0,-7,11,7,pink)
    })
  }
  function clay(){
    table('#a3d6ff','#fde5f6');
    box(93,284,614,75,36,'#b28de4',white,5);
    const pass=ease(.02,.38),ears=ease(.41,.66),lift=sin(7*P*u)*6;
    const x=mix(148,400,pass),y=244-38*pass+lift;
    o(x,315,112,16,'#43275a29');
    if(u<.38)group(x,y,1,pass*2*P,()=>{
      o(0,0,71+27*pass,79+2*pass,grad(-78,157,white,'#ffdaab'),'#dc9870',4);
      o(-23,-28,24,12,white,null,1,-.53)
    });
    else rabbit(x,y,1,ears);
    for(let d of [-1,1]){
      const b=ease(.27,.46);o(mix(d<0?226:665,x+45*d,b),mix(301,y-99,b),33*(1-b),32*(1-b),'#fff4df','#ecac87',4);
      group(mix(d<0?32:264,400+d*152,pass),195+lift,1-ease(.54,.76),d*.2,()=>{
        box(d<0?-127:-6,-23,132,78,29,d<0?sky:lime,white,4);o(0,0,40,58,'#ffd4aa','#e3a37f',3);
        o(-d*27,16,16,28,'#ffe0ba','#e3a37f',3,d*.55)
      })
    }
    for(let i=0;i<3;i++)o(585+i*66,306,34,29,colors[(i+2)%5],white,3);
    sparkle(.74)
  }
  function blocks(){
    table('#80e2f2','#ffefb8');
    for(let i=0;i<12;i++){
      const x=i*72-24,f=i%2?white:red;
      box(x,-21,72,69,20,f);o(x+36,36,36,22,f)
    }
    box(24,315,752,33,8,'#b56c4e');box(14,304,772,20,10,'#fcb95a');
    function brick(x,y,w,h,f){
      for(let i=0;i<w/50;i++)box(x+10+50*i,y-10,29,14,5,f,'#1e345733',3);
      box(x,y,w,h,7,f,'#2a395738',3);box(x+4,y+3,w-8,6,3,'#fffa');box(x+1,y+h-8,w-2,7,3,'#2b295730')
    }
    const rows=[[49,258,300,48,gold],[49,210,150,48,lime],[199,210,150,48,lime],[49,162,300,48,sky],[21,130,350,35,pink],[73,100,250,33,pink],[124,70,150,33,pink],[508,265,150,41,wood],[480,189,200,78,gold],[480,149,50,42,gold],[630,149,50,42,gold]];
    rows.forEach(([x,y,w,h,f],i)=>{
      let q=ease(i*.065,i*.065+.144);if(q)brick(x,y-425*(1-q),w,h,f)
    });
    group(199,306,ease(.41,.57),0,()=>{
      box(-40,-98,80,96,10,'#b56640',white);o(19,-44,6,6,gold);
      for(let d of [-1,1])box(d*101-25,-97,50,53,8,'#b5f1ff',white,5)
    });
    group(580,228,ease(.76,.88),0,()=>eyes(0,0,1.4));
    sparkle(.86)
  }
  function bath(){
    bg('#86defb','#edfbff');
    box(44,227,715,146,67,'#3e9ddd',white,7);box(21,209,758,41,20,'#72ceef',white,6);
    const x=400-133*ease(.28,.61),y=112+156*ease(.34,.54);
    group(x,y,1-ease(.5,.84),u*3.4,()=>{
      o(0,0,89,89,white);c.clip();
      for(let i=0;i<5;i++)box(-92,-90+i*36,185,37,0,colors[i]);
      for(let i=0;i<99;i++)o((i*53)%180-90,(i*21)%180-90,2,2,'#fff6');
      o(-25,-49,26,10,'#fffb',null,1,-.42)
    });
    o(394,287,348,45,'#52d7e3aa');
    if(u>.45)for(let i=0;i<34;i++){
      const q=(v(.45,1)*1.65+i*.071)%1;
      const r=(11+i%5*6)*Math.min(1,v(.45,.52))*sin(q*P);
      if(r>1)bubble(253+sin(i*8.2+u*4)*165,298-q*284,r)
    }
    group(559,242,ease(.62,.84),sin(u*14)*.07,()=>{
      o(0,67,135,17,white);poly([[-82,-18],[82,-18],[60,64],[-60,64]],gold,'#c07827');
      for(let i=-3;i<=3;i++)path([[i*21,-9],[i*16,53]],'#ffe796',8);
      for(let i=0;i<4;i++)box(-93+i*17,-44-i*31,186-i*34,44,22,i%2?'#fff5e4':'#ffafc6','#eb7c95',3);
      o(0,-147,23,23,red);path([[4,-164],[12,-181],[33,-190]],teal,6);eyes(0,-28)
    })
  }
  function printer(){
    bg('#89d6ff','#ebebfd');
    box(49,46,228,275,24,'#fbfeff',navy,14);
    for(let i=0;i<9;i++)path([[65,76+i*26],[260,76+i*26]],'#ccefff',2);
    function bear(x,y,k){
      group(x,y,k,0,()=>{
        for(let d of [-1,1]){
          o(d*61,-61,35,34,wood,cocoa,4);o(d*61,-61,21,21,'#ffb4ab')
        }
        o(0,0,92,84,grad(-83,162,'#ffd585','#ea8c40'),cocoa,4);
        o(0,30,38,30,'#ffe6bf');eyes(0,5,1.24);o(0,5,13,9,cocoa)
      })
    }
    const p=ease(.01,.31),q=ease(.29,.85),lift=194*q;
    c.save();c.beginPath();c.rect(65,67,200*p,203);c.clip();bear(162,185,.87);c.restore();
    group(66+p*196,190+sin(u*71)*67,1-ease(.27,.39),.56,()=>{
      box(-15,-128,30,114,8,gold,navy);poly([[-15,-17],[15,-17],[0,10]],'#ffda9d',navy)
    });
    box(341,24,405,309,18,'#374a77','#6e8fc0',14);box(364,41,360,270,12,'#263056');
    box(313,309,462,39,19,sky,white,4);
    c.save();c.beginPath();c.rect(383,305-lift,311,lift);c.clip();bear(546,214,1.06);
    for(let i=0;i<40;i++)path([[392,108+i*5],[699,108+i*5]],'#ffffff2e',2);
    c.restore();
    const hx=546+97*sin(113*u)*(1-ease(.83,.9))+106*ease(.86,.96),hy=268-lift;
    box(342,hy-16,400,12,6,'#bfdbf7');box(hx-35,hy-28,70,54,9,pink,white,4);poly([[hx-16,hy+26],[hx+16,hy+26],[hx,hy+37]],gold);eyes(hx,hy,.54);
    sparkle(.86)
  }

  function timber(){
    outside();
    const dark=ease(.62,.87);box(0,0,800,450,0,'rgba(37,26,84,'+dark*.75+')');
    group(667,92,dark,0,()=>o(0,0,36,36,'#fff5ba'));
    function plank(x,y,w,h){
      box(x,y,w,h,8,grad(y,h,'#f7bf77','#d98940'),cocoa,4);
      path([[x+w*.07,y+h*.49],[x+w*.67,y+h*.44],[x+w*.9,y+h*.59]],'#aa663960',3)
    }
    group(mix(395,136,ease(.19,.52)),284+3*sin(u*145),1,0,()=>{
      const q=ease(0,.21);plank(-104,-54,208,54);plank(-56,-103-(1-q)*146,118,51);
      for(let d of [-1,1])group(d*(65+120*(1-q)),4,1,u*17,()=>{
        o(0,0,37,37,navy,'#512f23');o(0,0,23,23,gold);path([[-13,0],[13,0]],cocoa,6)
      });
      eyes(0,-31,.8)
    });
    group(396,250,ease(.32,.56),0,()=>{
      for(let d of [-1,1]){
        plank(33*d-18,26,36,43);
        group(d*54,-36,1,d*(-1+.6*sin(27*u)),()=>plank(-17,-12,34,93))
      }
      plank(-49,-63,98,108);plank(-63,-155,126,90);eyes(0,-110,1.03);
      path([[0,-158],[0,-183]],cocoa,8);o(0,-188,13,13,red);star(0,-13,25,sky,white)
    });
    group(638,310,ease(.55,.75),0,()=>{
      plank(-95,-127,190,140);
      for(let i=-2;i<=2;i++)plank(-93,-122+(i+2)*27,187,28);
      poly([[-117,-105],[0,-204],[117,-105]],'#d25c3c',cocoa,5);
      box(-42,-92,84,75,5,grad(-92,75,'#ffe266','#ffb032'),cocoa,5);
      if(u>.74){
        const glow=c.createRadialGradient(0,-56,1,0,-56,135);
        glow.addColorStop(0,'#fff394ed');glow.addColorStop(1,'#ffad2000');o(0,-56,135,135,glow)
      }
      path([[0,-92],[0,-15]],cocoa,6);path([[-42,-56],[42,-56]],cocoa,6)
    });
    sparkle(.8)
  }
  function bead(){
    table('#fad1df','#fff2cf');
    const shift=ease(.5,.71),x=400-shift*213;
    group(x,184,1-.25*shift,0,()=>{
      box(-154,-151,308,308,30,'#fffaf0','#e5a577',6);
      const pix=['0110110','1221221','1233321','1233321','0123210','0012100','0001000'].join('');
      Array.from(pix).forEach((n,i)=>{
        const x=i%7*40-120,y=Math.floor(i/7)*40-120;
        o(x,y,5,5,'#c3ac94');
        if(+n){
          const t=ease(i*.008,i*.008+.12),sy=y-414*(1-t);
          o(x,sy,19,19,[white,pink,gold,sky][+n],'#87345140');
          o(x,sy,8,8,'#fffbe9','#a5534d4d',2);o(x-8,sy-10,6,2.8,'#fff9',null,1,-.64)
        }
      })
    });
    group(572,203,shift,0,()=>{
      box(-144,-58,288,170,13,wood,cocoa,6);box(-155,-108,310,69,15,'#ffcf77',cocoa,6);
      box(-19,-61,38,50,6,gold,cocoa);
      for(let i=-1;i<2;i++){
        const t=ease(.7+i*.065,.87+i*.065);
        group(i*89,40-291*(1-t),1,(1-t)*3,()=>{
          for(let k=0;k<8;k++)o(cos(k*P/4)*21,sin(k*P/4)*21,15,15,[sky,pink,lime][i+1],white,2);
          o(0,0,20,20,gold,white,3);eyes(0,0,.35)
        })
      }
    });
    sparkle(.9)
  }
  function snow(){
    bg('#3761ad','#8ed9f9');
    for(let i=0;i<57;i++)o((i*174+sin(i+u*12)*26)%812,(i*59+u*241)%457,3+i%4,3+i%4,'#fff9');
    const fold=ease(.36,.68),card=ease(.67,.86);
    group(400,189,card,-.03,()=>{
      box(-259,-152,518,304,19,'#fff5df','#ffc968',7);
      box(-242,-135,484,270,13,'#d5e8ff',pink,5);
      for(let i=-2;i<=2;i++)for(let d of [-1,1])star(d*192,i*51,17,i%2?pink:gold,white,i*u)
    });
    group(400-178*(1-fold),188,1.9-fold-.22*card,.06+fold*P*2,()=>{
      for(let i=5;i>=0;i--)group(0,0,1,i*P/3*fold,()=>{
        const pt=[[0,0],[65,-31],[65,-12],[102,-47],[125,-42],[83,-8],[151,-9],[165,0],[151,9],[83,8],[125,42],[102,47],[65,12],[65,31]];
        poly(pt,white,'#94e5f7',3)
      });
      star(0,0,32,gold,white,u*3)
    });
    group(525-244*ease(.01,.4),138+sin(u*35)*28,1-ease(.33,.43),.12,()=>{
      for(let d of [-1,1])group(0,0,1,d*(.23+.18*sin(u*57)),()=>{
        path([[-66,0],[62,0]],navy,16);path([[-66,0],[62,0]],'#dfe8fe',9);o(69,0,23,17,null,d===1?pink:gold,12)
      });
      o(0,0,9,9,navy)
    });
    sparkle(.82)
  }
  function park(){
    outside();
    const q=ease(.05,.41),angle=ease(.41,1)*P*1.65;
    path([[274,325],[400,105],[526,325]],'#2e629c',25);
    path([[274,325],[400,105],[526,325]],'#8db4fe',13);
    box(205,309,390,35,16,'#f56e73',white,6);
    group(400,181,q,0,()=>{
      o(0,0,136,136,null,'#a75957',17);o(0,0,136,136,null,gold,10);
      for(let i=0;i<8;i++){
        const a=angle+i*P/4;
        path([[0,0],[129*cos(a),129*sin(a)]],'#fff',10);
        for(let j=0;j<3;j++)o((39+j*28)*cos(a),(39+j*28)*sin(a),4,4,[pink,gold,lime][j])
      }
      o(0,0,36,36,pink,white,6);star(0,0,26,gold,white,angle);
      for(let i=0;i<8;i++){
        const a=angle+i*P/4;
        group(136*cos(a),136*sin(a),ease(.1+i*.04,.18+i*.04),.08*sin(a),()=>{
          box(-31,-22,62,50,14,colors[i%5],white,3);box(-36,-26,72,11,5,colors[i%5],white,3);eyes(0,6,.52)
        })
      }
    });
    for(let d of [-1,1]){
      const x=400+d*259;
      box(x-71,235,142,91,8,'#f6ce7d',white,4);
      poly([[x-89,229],[x,129],[x+89,229]],d<0?pink:sky,white,5);
      poly([[x-29,228],[x,129],[x+29,228]],white);
      star(x,124,22,gold,white,u*3);
      box(x-33,259,66,66,9,'#805577');eyes(x,277,.51)
    }
  }
  function volcano(){
    outside();const q=ease(.47,.69),crack=ease(.14,.36),lava=v(.67,1);
    group(405-211*q,228,1-q*.22,0,()=>{
      o(0,95,142,22,'#41593755');
      group(0,-99*crack,crack,0,()=>{
        for(let i=0;i<5;i++)star(-64+i*32,-47+Math.abs(i-2)*10,24,gold,white);
        o(0,18,86,76,lime,teal,5);eyes(0,11,1.28);o(0,42,32,20,'#aef6be');
        for(let d of [-1,1])o(d*11,40,4,6,navy)
      });
      const egg=()=>{
        o(0,0,99,116,'#fff4ce',cocoa,4);
        for(let i=0;i<7;i++)o(cos(i*5)*61,sin(i*5)*74,17,19,'#72cc9d')
      };
      c.save();poly([[-112,134],[-112,-34],[-68,0],[-25,-35],[14,6],[57,-29],[110,3],[110,134]],null);c.clip();egg();c.restore();
      group(155*crack,-143*crack,1-crack,crack,()=>{
        poly([[-112,-134],[-112,-34],[-68,0],[-25,-35],[14,6],[57,-29],[110,3],[110,-134]],null);c.clip();egg()
      })
    });
    group(568,316,q,0,()=>{
      o(0,0,184,22,'#27434255');
      poly([[-178,0],[-61,-174],[61,-174],[177,0]],'#a36053','#72404a',5);
      poly([[-178,0],[-61,-174],[-17,-174],[-100,0]],'#de9061');
      o(0,-174,65,17,'#552346');
      group(0,-174,ease(.63,.72),0,()=>{
        poly([[-65,-3],[-96,58],[-54,37],[-25,98],[0,26],[31,71],[43,32],[106,64],[65,0]],red);
        o(0,0,69,15,'#ff9747');
        for(let i=0;i<36;i++){
          const t=(lava*2.4+i*.13)%1;
          o(sin(i*5)*155*t,-428*t*(1-t),4+(i%7),6+(i%7),[gold,'#ff9655',red][i%3])
        }
      });
      eyes(0,-44,1.12)
    })
  }
  function magic(){
    bg('#322667','#8555ad');
    for(let d of [-1,1]){
      poly([[400+d*181,0],[400-d*178,350],[400+d*209,350]],'#ffebad29');
      for(let i=0;i<5;i++)o(400+d*(390-i*26),-104-i*41,65,492,i%2?'#dc2953':'#ed4261')
    }
    box(0,312,800,138,0,'#582961');o(400,310,261,37,'#ffd29c77');
    const q=ease(.46,.68),p=ease(.08,.33);
    rabbit(401,235-89*q+sin(40*u)*4,.76*q);
    poly([[308,199],[492,199],[510,316],[290,316]],grad(200,117,'#514086','#211944'),navy,4);
    box(304,214,192,27,7,pink);box(268,182,264,33,14,'#544e90',navy,5);star(400,230,25,gold,white,u*5);
    group(660-82*p+135*ease(.43,.64),201-59*p,1,-.12+sin(u*21)*.37,()=>{
      path([[0,0],[-194,-22]],navy,22);path([[-148,-17],[-197,-22]],white,22);o(0,0,32,36,white);
      star(-193,-22,22+6*sin(u*31),gold,white,u*8)
    });
    if(u>.32)for(let i=0;i<42;i++){
      const t=v(.32,.85),x=400+sin(i*29)*310*t,y=185+t*t*342-t*(317+(i%9)*18);
      star(x,y,(5+i%7)*sin(t*P),colors[i%5],null,u*9+i)
    }
    sparkle(.75)
  }
  frame({clay,blocks,bath,printer,timber,bead,snow,park,volcano,magic});c.restore()
}}
module.exports={
 '1A-1':scene(f=>f.clay()),'1A-2':scene(f=>f.blocks()),'1A-3':scene(f=>f.bath()),'1A-5':scene(f=>f.printer()),
 '1A-7':scene(f=>f.timber()),'1A-8':scene(f=>f.bead()),'1B-9':scene(f=>f.snow()),'1B-7':scene(f=>f.park()),
 '1B-1':scene(f=>f.volcano()),'1A-10':scene(f=>f.magic())
};
