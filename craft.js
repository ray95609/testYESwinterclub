
(()=>{
const games=[
  ["1A-1","兔兔黏土屋","把彩色黏土拖到兔子臉上，對準耳朵、眼睛和鼻子的形狀，幫小兔子做好表情！"],
  ["1A-2","積木小城堡","把下方的積木拖進城堡裡，讓每一格都填滿。想換位置，就把積木拖出來。"],
  ["1A-5","小熊列印機","等印表機的噴頭移到亮亮的線上，再按下列印，一層一層印出小熊。"],
  ["1A-7","小木匠鋸木頭","按住小鋸子，沿著虛線慢慢往前走。把木板切好，做一間小鳥屋。"],
  ["1A-8","彩虹拼豆畫","先選下面的顏色，再把豆豆放到右邊的空格。照著左邊的圖案，完成一幅拼豆畫！"],
  ["1B-9","剪出小雪花","用手指在藍色紙上畫一畫，讓剪刀沿著星星剪。看看打開來的雪花長什麼樣子！"],
  ["1B-7","滾球遊樂園","點一下軌道就能轉彎。把軌道接起來，按下出發，幫小球滾到終點！"],
  ["1B-1","火山恐龍蛋","用刷子來回掃開火山灰，找出藏起來的恐龍蛋。再照著裂痕敲開蛋殼，看看誰來了！"],
  ["1A-10","魔帽躲貓貓","看清楚小兔子躲進哪一頂帽子。等帽子交換位置停下來，再找出小兔子！"]
]

const pi=Math.PI, ink='#23365b',white='#fff',gold='#ffc734',rose='#ff7299',aqua='#31c6b2',blue='#4387f7',purple='#9969f3';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), rnd=n=>Math.floor(Math.random()*n), near=(x,y,a,b,r)=>Math.hypot(x-a,y-b)<=r;
games.forEach(([id,title,say],index)=>registerGame(id,title,say,g=>{
  const c=g.ctx;
  let draw,down,move,up,now=0,done=false,end=0,finish='',keypad=false,kx=320,ky=240,held=false;
  function paint(fill,line,w=3){
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
  }
  function rect(x,y,w,h,r=0,f=white,s,l){
    c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,l)
  }
  function oval(x,y,r,h,f,s,w,a=0){
    c.beginPath();c.ellipse(x,y,r,h,a,0,pi*2);paint(f,s,w)
  }
  function line(points,s=ink,w=3,f){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));paint(f,s,w)
  }
  const poly=(points,f,s=null,w)=>line([...points,points[0]],s,w,f);
  function local(x,y,a,cb,scale=1){
    c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);cb();c.restore()
  }
  function text(str,x,y,size=30,f=ink){
    c.fillStyle=f;c.font='900 '+size+'px camp,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(str,x,y)
  }
  function grad(y,h,...cols){
    const z=c.createLinearGradient(0,y,0,y+h);cols.forEach((f,i)=>z.addColorStop(i/(cols.length-1),f));return z
  }
  function star(x,y,r,f=gold,s){
    poly(Array.from({length:10},(_,i)=>{const a=i*pi/5-pi/2,d=i%2?r*.52:r;return [x+Math.cos(a)*d,y+Math.sin(a)*d]}),f,s,2.5)
  }
  function bg(a,b){
    c.fillStyle=grad(0,480,a,b);c.fillRect(0,0,640,480)
  }
  function shine(t){
    for(let i=0;i<23;i++) {
      const x=(i*193+44)%635,y=(i*139+25)%475,k=4+3*Math.sin(i+t*2);
      poly([[x-k,y],[x-1,y-1],[x,y-k*1.5],[x+1,y-1],[x+k,y],[x+1,y+1],[x,y+k*1.5],[x-1,y+1]],'#ffffffb8')
    }
  }
  function sky(t){
    bg('#88d7ff','#fffddc');
    for(let i=0;i<4;i++) local(i*202+10*Math.sin(t+i),55+(i%2)*44,0,()=>{
      oval(0,0,68,16,'#fff');oval(-25,-12,31,22,white);oval(13,-19,28,30,white)
    });
    oval(80,470,420,145,'#9de399');oval(560,483,450,158,'#62cf98');
    for(let i=0;i<22;i++) oval((i*109)%650,365+(i*17)%110,4,9,'#28997470',null,1,i%2?.6:-.6)
  }
  function btn(str,x=320,y=417,w=212,color=gold){
    rect(x-w/2,y-31,w,72,34,'#b6672999');rect(x-w/2,y-36,w,68,34,color,white,4);
    text(str,x,y,32)
  }
  function eye(x,y,r){
    oval(x,y,r,r*1.26,ink);oval(x-r*.23,y-r*.56,r*.35,r*.36,white)
  }
  function smile(x,y,k=1){
    local(x,y,0,()=>{
      eye(-30,-6,7);eye(30,-6,7);
      oval(-42,9,10,6,'#ff8794');oval(42,9,10,6,'#ff8794');
      c.beginPath();c.arc(0,1,10,.16*pi,.84*pi);paint(null,ink,4)
    },k)
  }
  function bunny(x,y,k=1){
    local(x,y,0,()=>{
      for(let d of [-1,1]){
        oval(27*d,-50,16,39,white,'#edd6df',3,d*.18);
        oval(27*d,-52,8,27,'#ffacbe',null,1,d*.18)
      }
      oval(0,0,56,46,white,'#edd6df');smile(0,0)
    },k)
  }
  function burst(x,y,f=660){g.burst(x,y);g.tone(f,.14)}
  function win(s,delay=1.1){
    done=true;end=now+delay;finish=s;burst(320,185,990);g.hint(s)
  }
  function dashed(cb){c.save();c.setLineDash([8,9]);cb();c.restore()}
  function clay(){
    const spots=[[255,102],[385,102],[253,224],[387,224],[320,253]];
    const pieces=[0,2,4,3,1].map((id,i)=>({id,x:80+i*120,y:401}));
    let active,count=0;
    g.hint('拖動黏土，放到一樣的形狀上');g.score(0,5);
    function part(p,ghost){
      local(p.x,p.y,p.id<2?(p.id?1:-1)*.17:0,()=>{
        if(p.id<2){
          oval(0,0,31,63,ghost?'#ffdcca':grad(-63,119,'#fff7e5','#ffc79c'),ghost?'#be7d66':'#df9c75',3);
          if(!ghost)oval(0,-4,16,43,grad(-42,84,'#f6839b','#ffc1bb'))
        }else if(p.id<4){
          if(ghost)oval(0,0,19,24,'#efd5c8','#be7d66');else eye(0,0,19)
        }else{
          oval(0,0,22,15,ghost?'#f9d6cb':grad(-15,30,'#ffacc0','#ee5478'),ghost?'#be7d66':'#d55271');
          if(!ghost)oval(-5,-6,8,3,'#fff7')
        }
      })
    }
    draw=t=>{
      bg('#fad5e3','#ffefbd');shine(t);
      for(let i=0;i<5;i++){star(55,70+i*61,12,i%2?white:gold);star(585,70+i*61,12,i%2?gold:white)}
      oval(320,311,143,21,'#c8776347');
      oval(320,224,147,104,grad(120,214,'#fff9e5','#ffe8c3','#ffc493'),'#df9577',4);
      for(let d of [-1,1])oval(320+92*d,262,23,14,'#fc98a0');
      for(let x of [301,339]){c.beginPath();c.arc(x,262,19,0,pi);paint(null,'#844e43',5)}
      rect(14,333,612,140,35,'#ffffffce',white,4);
      spots.forEach(([x,y],id)=>{if(!pieces.find(p=>p.id===id).placed)dashed(()=>part({x,y,id},true))});
      for(let p of pieces)if(p!==active)part(p);
      if(active)part(active)
    };
    down=(x,y)=>active=pieces.find(p=>!p.placed&&near(x,y,p.x,p.y,60));
    move=(x,y)=>{if(active){active.x=x;active.y=y}};
    up=(x,y)=>{
      if(!active)return;
      const i=spots.findIndex(([a,b],i)=>Math.floor(i/2)===Math.floor(active.id/2)&&near(x,y,a,b,67)&&!pieces.some(p=>p.placed&&p.id===i));
      if(i===-1){active.x=80+pieces.indexOf(active)*120;active.y=401;g.hint('試試看，找一樣的形狀')}
      else{
        const other=pieces.find(p=>p.id===i);other.id=active.id;active.id=i;
        [active.x,active.y]=spots[i];active.placed=true;burst(...spots[i]);g.score(++count,5);
        if(count===5)win('可愛的小兔子完成了！')
      }
      active=null
    }
  }
  function blocks(){
    const size=66,L=122,T=90,parts=[
      [[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[1,1],[1,2]],
      [[0,0],[1,0],[0,1],[0,2]],[[2,0],[0,1],[1,1],[2,1]]
    ].map((cells,i)=>({cells,color:[gold,blue,rose,aqua][i],w:Math.max(...cells.map(a=>a[0]))+1,h:Math.max(...cells.map(a=>a[1]))+1}));
    let drag,dx,dy;
    g.score(0,4);g.hint('拖動積木，拼滿城堡的空格');
    const cell=(x,y)=>x>=0&&x<6&&y>=0&&y<3&&(y>0||x<2||x>3);
    const fits=(p,x,y)=>p.cells.every(([a,b])=>cell(x+a,y+b)&&!parts.some(q=>q!==p&&q.on&&q.cells.some(([i,j])=>q.x+i===x+a&&q.y+j===y+b)));
    const home=p=>{
      const s=p.on?size:42;
      return [p.on?L+p.x*size:88+parts.indexOf(p)*155-p.w*s/2,p.on?T+p.y*size:395-p.h*s/2,s]
    };
    function brick(x,y,s,col){
      rect(x+1,y+1,s-2,s-2,8,col,'#28345755',2);rect(x+3,y+s-10,s-6,8,4,'#1b2d5733');rect(x+4,y+3,s-8,6,3,'#fff8');
      oval(x+s*.5,y+s*.5,s*.22,s*.21,'#23365b42');oval(x+s*.5,y+s*.44,s*.22,s*.21,col,'#fff9',2)
    }
    draw=t=>{
      sky(t);for(let x of [184,456]){line([[x,91],[x,15]],'#61403c',6);poly([[x,15],[x+62,29+4*Math.sin(t*4)],[x,50]],'#fa5168')}
      rect(95,286,450,20,8,'#a27055');rect(9,324,622,148,25,'#fffaebdd',white);
      for(let i=0;i<6;i++)for(let j=0;j<3;j++)if(cell(i,j))rect(L+i*size,T+j*size,size,size,8,'#f4fbffac','#68a6c9',3);
      for(let p of [...parts.filter(q=>q!==drag),...(drag?[drag]:[])]){
        const [x,y,s]=p===drag?[p.tx,p.ty,size]:home(p);
        for(let [i,j] of p.cells)brick(x+i*s,y+j*s,s,p.color)
      }
    };
    down=(x,y)=>{
      for(let p of parts){
        const [a,b,s]=home(p);
        if(p.cells.some(([i,j])=>near(x,y,a+(i+.5)*s,b+(j+.5)*s,s*.72))){
          drag=p;dx=(x-a)*size/s;dy=(y-b)*size/s;p.on=false;move(x,y);break
        }
      }
    };
    move=(x,y)=>{if(drag){drag.tx=x-dx;drag.ty=y-dy}};
    up=(x,y)=>{
      if(!drag)return;
      const p=drag;drag=null;
      let d=67;
      for(let i=0;i<6;i++)for(let j=0;j<3;j++){
        let dist=Math.hypot(L+i*size-x+dx,T+j*size-y+dy);
        if(dist<d&&fits(p,i,j)){d=dist;p.x=i;p.y=j;p.on=true}
      }
      if(p.on)burst(x,y);else g.hint('可以把積木拉回下面，換個位置');
      const n=parts.filter(q=>q.on).length;g.score(n,4);
      if(n===4)win('城堡蓋好了！')
    }
  }

  function printer(){
    let count=0,x=320,last=-1,goal=221,wait=0;
    g.hint('等噴頭來到黃色光帶，再按列印');g.score(0,5);
    function bear(){
      for(let d of [-1,1]){
        oval(320+d*87,158,38,38,'#df864d','#995831',5);
        oval(320+d*87,158,24,24,'#ffb797')
      }
      oval(320,238,114,101,grad(140,190,'#ffd277','#de8343'),'#985434',5);
      oval(320,277,49,38,'#ffedbe');eye(275,224,12);eye(365,224,12);
      oval(320,265,16,11,ink);line([[320,271],[320,285],[310,291]],ink,5);line([[320,285],[330,291]],ink,5);
      for(let d of [-1,1])oval(320+d*71,255,16,10,'#f57477')
    }
    draw=t=>{
      bg('#253572','#4c78b2');shine(t);
      rect(83,28,474,325,27,'#11245a', '#abc6fa',18);
      for(let i=0;i<17;i++)line([[110+i*26,53],[110+i*26,347]],'#244177',2);
      for(let i=0;i<11;i++)line([[91,61+i*27],[547,61+i*27]],'#244177',2);
      rect(51,340,538,26,9,'#c8ebff');rect(30,356,580,28,13,blue);
      c.save();c.globalAlpha=.22;bear();c.restore();
      c.save();c.beginPath();c.rect(130,340-count*45,380,230);c.clip();bear();
      for(let y=119;y<340;y+=6)line([[200,y],[440,y]],'#fff1',2);
      c.restore();
      rect(64,64,512,15,8,'#deeaff');
      x=320+181*Math.sin(t*(1.45+.1*count));
      if(!done){
        const y=317-count*45;
        rect(goal-52,80,104,y-62,12,'#ffe66644','#ffe055',4);
        line([[goal-42,y],[goal+42,y]],gold,10);
        line([[x,90],[x,y]],Math.abs(x-goal)<=60?'#52ffba':'#ffffffaa',5);
        rect(x-38,36,76,68,16,Math.abs(x-goal)<=60?aqua:rose,white,4);
        poly([[x-16,105],[x+16,105],[x,126]],gold);smile(x,70,.52)
      }
      if(last>0&&t-last<.32)rect(207,340-count*45,226,40,16,'#fff8');
      btn(done?'完成':'列印',320,431,240,Math.abs(x-goal)<=60?'#72f3c8':gold)
    };
    down=(a,b)=>{
      if(b<365||now<wait)return;
      if(Math.abs(x-goal)<=60){
        last=now;wait=now+.4;burst(x,300-count*45);g.score(++count,5);goal=[221,401,270,363,247][count];
        if(count===5)win('小熊模型印好了！');else g.hint('對準下一條光帶，再印一層')
      }else{g.tone(250,.1);g.hint('等粉紅噴頭變綠色，再按列印')}
    }
  }
  function wood(){
    let count=0,x=130,d=1,pulling=false;
    g.hint('按住鋸子，跟著箭頭左右拉動');g.score(0,6);
    function house(){
      rect(417,109,162,123,7,'#ec9e57','#874f30',4);
      for(let i=0;i<5;i++)line([[427+i*32,112],[427+i*32,229]],'#b66d3d');
      oval(498,154,39,39,'#5a3934','#ffe38e',7);
      line([[396,120],[498,40],[599,120]],'#aa4340',29);
      line([[396,115],[498,35],[599,115]],'#ff7463',19);
      rect(403,218,190,21,9,'#894827');
      if(done){
        oval(498,156,30,29,gold);eye(486,153,4);eye(510,153,4);
        poly([[488,160],[508,160],[498,171]],'#ef732d')
      }
    }
    draw=t=>{
      sky(t);c.save();c.globalAlpha=.4+count/10;house();c.restore();
      rect(0,271,640,209,0,'#97583a');
      rect(31,303,578,119,12,grad(300,120,'#fff1ab','#ffbe6b'),'#b26c30',4);
      for(let y of [321,355,393])line([[39,y],[200,y+7],[390,y-4],[590,y+4]],'#b266393d',4);
      for(let i=0;i<3;i++)oval(483,376,11+i*9,4+i*5,null,'#ad662c55');
      dashed(()=>line([[64,322],[576,322]],'#774126',5));
      line([[64,322],[64+count*84,322]],'#743c22',11);
      line([[x,322],[x,284]],'#fffcde',7);
      local(x,266,0,()=>{
        const teeth=[];for(let i=0;i<=24;i++)teeth.push([104-i*8,i%2?37:48]);
        poly([[-90,-17],[104,4],...teeth],grad(-17,65,'#f4fdff','#8aa6c4'),'#3a5879',3);
        rect(-98,-40,76,79,18,'#ff5f38','#96322d',5);rect(-83,-23,42,43,10,'#82413c');oval(-9,9,6,6,ink)
      });
      local(203+Math.sin(t*5)*8*d,122,d<0?pi:0,()=>{
        poly([[-120,-18],[32,-18],[32,-52],[116,0],[32,52],[32,18],[-120,18]],gold,white,6)
      });
      for(let i=0;i<6;i++)star(200+48*i,448,18,i<count?gold:'#6a3b28',white)
    };
    down=(a,b)=>{if(b>=170&&Math.abs(a-x)<168)pulling=true;else g.hint('先按住鋸子，再沿著箭頭拉')};
    move=(a,b)=>{
      if(!pulling)return;
      x=clamp(a,130,510);
      if(d===1?x>=475:x<=165){
        burst(x,315,370+count*65);g.score(++count,6);d*=-1;
        if(count===6)win('小鳥有新家了！');else g.hint(d===1?'往右拉！':'往左拉！')
      }
    };
    up=()=>pulling=false
  }
  function beads(){
    const patterns=['0111012221123211222101110','1101111111111110111000100','0232022222133310222001210','1010111111211121121103330'];
    const colors=['#e4d8ba','#f6557f','#188ae6','#ffb528'];
    let which=rnd(patterns.length),goal=patterns[which];
    if(which===1)goal='1101112121113110111000100';
    const filled=Array(25).fill(0),total=goal.split('').filter(n=>n!=='0').length;
    let select=1,press=false;
    g.score(0,total);g.hint('照著左邊，選顏色放豆豆');
    function bead(x,y,n,r){
      oval(x,y+3,r,r,'#784e343b');oval(x,y,r,r,colors[n],'#773d4522',2);
      oval(x,y,r*.44,r*.44,'#fff8de','#0002',2);
      c.beginPath();c.arc(x,y,r*.73,pi*1.14,pi*1.55);paint(null,'#fff9',r*.12);
      if(n===3)star(x,y,7,white)
    }
    draw=t=>{
      bg('#ffe5a5','#f9babc');shine(t);
      for(let side=0;side<2;side++){
        const x=165+310*side;
        text(side?'換你做':'看這裡',x,39);
        rect(x-145,67,290,282,22,'#fff8de',white,6);
        for(let k=0;k<25;k++){
          const a=x-108+k%5*54,b=100+Math.floor(k/5)*54,n=side?filled[k]:+goal[k];
          if(n)bead(a,b,n,24);
          else if(+goal[k]&&side)dashed(()=>oval(a,b,21,21,'#d1edff','#3376a6',2));
          else oval(a,b,7,7,'#ded2b4')
        }
      }
      for(let i=1;i<=3;i++){
        const x=320+142*(i-2);
        if(select===i)oval(x,415,53,53,white,ink,5);
        bead(x,415,i,41)
      }
    };
    down=(x,y)=>{
      if(y>357){select=clamp(Math.round((x-320)/142)+2,1,3);g.tone(450+select*100,.15);return}
      press=true;move(x,y)
    };
    move=(x,y)=>{
      if(!press)return;
      const a=Math.round((x-367)/54),b=Math.round((y-100)/54),k=b*5+a;
      if(a<0||a>4||b<0||b>4||filled[k]||!+goal[k])return;
      if(+goal[k]!==select){g.hint('看看左邊，試試另一種顏色');return}
      filled[k]=select;g.tone(420+select*100,.12);const n=filled.filter(Boolean).length;g.score(n,total);
      if(n===total)win('每一顆豆豆都放對了！');else g.hint('選顏色，放到右邊的圓圈裡')
    };
    up=()=>press=false
  }
  function snow(){
    let press=false,count=0,hx=287,hy=140,fold=0;
    const points=[[287,140],[303+rnd(44),209],[419,106],[482,149],[409,240],[499,281],[435,359],[319,280],[289,339]];
    const boundary=[[115,240],...points];
    g.hint('按住剪刀，沿著虛線連起星星');g.score(0,8);
    draw=t=>{
      bg('#3366af','#80dbfc');shine(t);
      for(let i=0;i<43;i++)oval((i*81+15)%644,(i*41+t*21)%485,1+i%4,1+i%4,'#ffffffa1');
      if(done){
        for(let i=0;i<6;i++)local(320,240,pi*i/3+(t-fold)*.65,()=>{
          poly(boundary.map(([x,y])=>[x-115,y-240]),'#edffff',white,4);
          poly([[148,0],[202,-31],[258,0],[202,31]],'#70c4f6')
        },.52);
        star(320,240,32,gold,white);return
      }
      poly([[115,240],[500,18],[500,462]],'#a3e4ff','#dcffff',6);
      poly([[115,240],...points.slice(0,count+1)],'#f1ffff');
      dashed(()=>line(points,'#287cc3',5));
      line(points.slice(0,count+1),'#fff',8);
      points.forEach(([x,y],i)=>{if(i>count)star(x,y,i===count+1?23+3*Math.sin(t*6):14,i===count+1?gold:'#c3d9ff',i===count+1?'#bb6417':'#6689b9')});
      local(hx,hy,Math.atan2(points[count+1][1]-hy,points[count+1][0]-hx),()=>{
        for(let d of [-1,1]){
          line([[-47,20*d],[0,0],[38,-13*d]],'#173e78',13);
          line([[-47,20*d],[0,0],[38,-13*d]],'#f5fffe',8);
          oval(-54,20*d,19,14,null,d>0?rose:gold,10)
        }
        oval(0,0,7,7,ink)
      })
    };
    down=(x,y)=>{press=near(x,y,hx,hy,92)||near(x,y,...points[count+1],45);if(press)move(x,y);else g.hint('從剪刀開始，剪到黃色星星')};
    move=(x,y)=>{
      if(!press||done)return;
      const [a,b]=points[count+1],[u,v]=points[count],d=clamp(((x-u)*(a-u)+(y-v)*(b-v))/((a-u)**2+(b-v)**2),0,1);
      hx=u+(a-u)*d;hy=v+(b-v)*d;
      if(near(x,y,a,b,39)){
        hx=a;hy=b;burst(a,b,530+42*count);g.score(++count,8);
        if(count===8){fold=now;win('打開來，是六角雪花！',2.2)}
      }
    };
    up=()=>press=false
  }

  function park(){
    const dir=[[0,-1],[1,0],[0,1],[-1,0]],start=[0,1,2,3,7,6,5,4,8,9,10,11],endpoints=[[3,1],[3,1],[3,1],[3,2],[1,2],[1,3],[1,3],[0,3],[0,1],[3,1],[3,1],[3,1]],turns=[1,0,1,2,3,0,1,3,1,0,1,0];
    let run=false,began=0,links=0;
    const center=k=>[164+(k%4)*104,72+Math.floor(k/4)*104];
    const ports=k=>endpoints[k].map(i=>(i+turns[k])%4);
    const path=(k,d)=>center(k).map((v,i)=>v+52*dir[d][i]);
    function check(){
      links=0;
      for(let k of start){if(!endpoints[k].every(d=>ports(k).includes(d)))break;links++}
      g.score(links,12)
    }
    check();g.hint('點格子轉軌道，接到右下角的旗子');
    draw=t=>{
      sky(t);
      line([[35,72],[114,72]],'#233e71',33);line([[528,280],[606,280]],'#233e71',33);
      line([[582,286],[582,183]],ink,6);poly([[582,179],[633,200],[582,222]],rose,white);
      rect(101,9,438,334,24,'#325991');
      for(let k=0;k<12;k++){
        const [x,y]=center(k),[i,j]=ports(k),pass=start.indexOf(k)<links;
        rect(x-50,y-50,100,100,16,pass?'#c3fff0':'#fffcda');
        let pts=[path(k,i),[x,y],path(k,j)];
        line(pts,pass?'#148b80':'#815735',39);
        line(pts,pass?'#49eabe':'#ffb647',26);
        dashed(()=>line(pts,'#fff9',4));
        if(!run&&start[links]===k)rect(x-46,y-46,92,92,15,null,rose,5+2*Math.sin(t*5))
      }
      let x=56,y=72;
      if(run){
        const v=(t-began)*5;
        const pts=[[56,72],...start.map(center),[592,280]];
        const corners=[pts[0]];
        for(let i=1;i<pts.length;i++){corners.push(pts[i-1].map((p,a)=>(p+pts[i][a])*.5),pts[i])}
        const n=Math.min(corners.length-2,Math.floor(v)),d=clamp(v-n,0,1);
        x=corners[n][0]*(1-d)+corners[n+1][0]*d;y=corners[n][1]*(1-d)+corners[n+1][1]*d;
        if(v>=corners.length-1&&!done)win('小球順利到站了！')
      }
      oval(x,y,31,31,grad(y-30,59,'#ffc5d2','#f64074'),white,4);smile(x,y,.53);
      if(!run)btn('出發！');else for(let i=0;i<7;i++)star(122+i*66,410,18+4*Math.sin(i+t*6),gold,white)
    };
    down=(x,y)=>{
      if(run)return;
      const i=Math.floor((x-112)/104),j=Math.floor((y-20)/104);
      if(i>=0&&i<4&&j>=0&&j<3){
        const k=i+j*4;turns[k]=(turns[k]+1)%4;g.tone(440+turns[k]*53,.11);check();
        g.hint(links===12?'全部接上了！按下出發':'轉動粉紅框裡的軌道')
      }else if(y>350){
        if(links!==12){g.hint('還差一點！先轉粉紅框裡的軌道');g.tone(260,.15);return}
        run=true;began=now;g.hint('出發！一起看小球旅行')
      }
    }
  }
  function volcano(){
    const dirt=[];
    for(let i=0;i<13;i++)for(let j=0;j<15;j++){
      const x=320+(i-6)*23,y=255+(j-7)*22;
      if(Math.hypot((x-320)/150,(y-255)/172)<=1.05)dirt.push({x:x+rnd(8),y:y+rnd(7),r:18+rnd(13),f:['#bc7644','#b66943','#df9c54','#d88751','#e3a95d'][rnd(5)]})
    }
    const cracks=[[205,246],[270,202],[330,265],[390,211],[435,251]];
    let brushing=false,bx=476,by=353,phase=0,index=0,last=-1,crackTime=0;
    g.hint('按住畫面來回刷，找出恐龍蛋');g.score(0,100);
    function egg(){
      oval(320,256,117,140,'#ffefbd','#c88558',7);
      for(let [x,y,r] of [[304,167,27],[251,231,20],[375,282,36],[290,336,23],[393,209,15],[338,365,12]])oval(x,y,r,r*.84,'#44ba99')
    }
    draw=t=>{
      sky(t);poly([[-40,249],[64,93],[134,93],[234,249]],'#a56959');
      poly([[58,95],[92,81],[133,90],[174,156],[121,123],[109,158],[84,115],[26,152]],'#fb6743');
      for(let i=0;i<8;i++)oval(89+Math.cos(i)*21,82-((t*37+i*29)%99),4+i,4+i,i%2?'#ff9d47':'#fff8');
      oval(325,454,360,217,'#de9553');oval(320,399,153,30,'#92524470');
      const q=done?clamp((t-crackTime)*2,0,1):0;
      if(!done)egg();else{
        oval(321,243-41*q,92,105,'#70d47f','#19876c',6);
        for(let i=0;i<4;i++)star(282+i*26,143-46*q,14,gold);
        smile(320,220-40*q,1.55);oval(320,258-40*q,36,21,'#b0f499');
        for(let d of [-1,1])oval(320+12*d,259-40*q,4,6,ink);
        c.save();poly([[148,378],[153,244],...cracks,[500,211],[510,409],[151,407]],null);c.clip();egg();c.restore()
      }
      if(!phase){
        for(let p of dirt)if(!p.off){oval(p.x,p.y,p.r,p.r,p.f);oval(p.x-3,p.y-6,p.r*.4,4,'#ffefb648')}
        local(bx,by,.58,()=>{
          rect(-12,-123,24,96,11,'#995237',ink);rect(-34,-51,68,33,5,'#5c8faf',white);
          for(let i=0;i<9;i++)line([[-30+i*7.5,-18],[-37+i*9,18]],i%2?'#fcedb9':'#f3c869',9)
        })
      }else if(!done){
        dashed(()=>line(cracks,'#8b5132',5));line(cracks.slice(0,index),'#51373d',7);
        star(...cracks[index],26+3*Math.sin(t*6),gold,ink)
      }
    };
    down=(x,y)=>{
      if(!phase){brushing=true;move(x,y)}
      else if(near(x,y,...cracks[index],72)){
        burst(...cracks[index]);g.score(++index,5);
        if(index===5){crackTime=now;win('小恐龍孵出來了！',1.85)}
      }
    };
    move=(x,y)=>{
      if(!brushing||phase)return;
      bx=x;by=y;let n=0;
      for(let p of dirt){if(near(p.x,p.y,x,y,73))p.off=true;if(p.off)n++}
      const percent=Math.min(100,Math.floor(n*118/dirt.length));
      if(percent!==last){g.score(percent,100);last=percent}
      if(percent===100){phase=1;g.hint('沿著裂痕敲，點黃色星星！');burst(320,208);g.score(0,5)}
    };
    up=()=>brushing=false
  }
  function magic(){
    const locations=[126,320,514],hats=[0,1,2];
    let round=1,stage=0,secret=rnd(3),order=[],start=0,swaps=0,tryAgain=false;
    g.score(0,3);g.hint('記住小兔子在哪裡，按開始');
    function hat(x,y){
      local(x,y,0,()=>{
        poly([[-60,-105],[60,-105],[72,-2],[-72,-2]],grad(-105,103,'#8053bc','#382764','#231e49'),ink,5);
        rect(-66,-42,132,24,3,rose);rect(-88,-14,176,27,12,'#483380',ink,5);
        star(0,-36,20,gold,white)
      })
    }
    draw=t=>{
      bg('#281d54','#8753bd');shine(t);
      for(let d of [-1,1]){
        const x=d===-1?0:640;
        for(let k=0;k<4;k++)oval(x-d*k*28,-136-k*58,48,510,k%2?'#ce3368':'#ee4c7a');
        poly([[320+d*198,0],[320-d*186,395],[320+d*226,395]],'#ffdb9726')
      }
      rect(0,323,640,157,0,'#d26886');rect(0,344,640,136,0,'#8a376a');
      let pos=locations.map(x=>[x,307]);
      if(stage===1){
        const v=(t-start)/(.98-round*.116);
        while(swaps<=Math.floor(v)-1&&swaps<order.length){
          const [a,b]=order[swaps++];[hats[a],hats[b]]=[hats[b],hats[a]];g.tone(400+swaps*56,.12)
        }
        if(swaps===order.length){stage=2;g.hint('小兔子在哪裡？點一頂帽子')}
        else{
          const [a,b]=order[swaps],p=v-swaps,q=(1-Math.cos(p*pi))/2;
          pos[a]=[locations[a]+(locations[b]-locations[a])*q,307-126*Math.sin(p*pi)];
          pos[b]=[locations[b]+(locations[a]-locations[b])*q,307+17*Math.sin(p*pi)]
        }
      }
      if(stage===3&&t-start>1.1&&!done){
        if(!tryAgain){round++;secret=rnd(3);hats.splice(0,3,0,1,2)}
        tryAgain=false;stage=0;g.hint('看好兔子，準備好再按開始')
      }
      for(let x of locations)oval(x,321,86,15,'#48134c80');
      const shown=stage===0||stage===3;
      pos.map(([x,y],i)=>({x,y,i})).sort((a,b)=>a.y-b.y).forEach(({x,y,i})=>{
        if(shown&&hats[i]===secret)bunny(x,173+Math.sin(t*5)*6);
        hat(x,y)
      });
      if(stage===0)btn('開始');else for(let i=0;i<3;i++)star(locations[i],402,29,i<(round-1+(stage===3&&!tryAgain?1:0))?gold:'#713057',white)
    };
    down=(x,y)=>{
      if(stage===0&&y>=350){
        stage=1;start=now;swaps=0;order=[];
        let p=hats.indexOf(secret);
        for(let i=0;i<round+1;i++){
          const j=(p+1+rnd(2))%3;order.push([p,j]);p=j
        }
        g.hint('盯著那頂帽子，等它停下來')
      }else if(stage===2&&y>=157&&y<=359){
        const i=clamp(Math.round((x-126)/194),0,2);
        stage=3;start=now;tryAgain=hats[i]!==secret;
        if(tryAgain){g.hint('兔子在這裡！再玩一次');g.tone(272,.15)}
        else{
          burst(locations[i],197);g.score(round,3);g.hint('答對了！');
          if(round===3)win('兔子也佩服你的好眼力！',1.5)
        }
      }
    }
  }
  [clay,blocks,printer,wood,beads,snow,park,volcano,magic][index]();
  g.draw=(t,dt)=>{
    now=t;c.save();c.lineJoin='round';c.lineCap='round';draw(t,dt);
    if(keypad&&!done)oval(kx,ky,held?12:18,held?12:18,held?'#ffce4777':'#ffffff42',ink,4);
    c.restore();
    if(done&&finish&&now>=end){const label=finish;finish='';g.win(label)}
  };
  g.down=(x,y)=>{if(!done){keypad=false;down?.(x,y)}};
  g.move=(x,y)=>{if(!done&&!keypad)move?.(x,y)};
  g.up=(x,y)=>{if(!done&&!keypad)up?.(x,y)};
  g.key=k=>{
    if(done)return;
    keypad=true;
    if(k==='ArrowLeft')kx-=20;if(k==='ArrowRight')kx+=20;
    if(k==='ArrowUp')ky-=20;if(k==='ArrowDown')ky+=20;
    kx=clamp(kx,0,640);ky=clamp(ky,0,480);
    if(k==='Enter'){down?.(kx,ky);if(!done)up?.(kx,ky);held=false}
    else if(k===' '||k==='Space'){held=!held;if(held)down?.(kx,ky);else up?.(kx,ky)}
    else if(held)move?.(kx,ky)
  }
}))
})();
