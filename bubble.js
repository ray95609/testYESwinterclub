window.playBubbles = function (host, api) {
  const uid = 'bb' + Math.random().toString(36).slice(2);
  const colors = [
    ['粉紅愛心', '#ffc3d7', '#fa5999', '#cf3477', 'M0 21 C-58 -18 -12 -39 0 -16 C12 -39 58 -18 0 21Z'],
    ['黃色星星', '#fff29b', '#ffb61b', '#eb8422', 'M-5 -21 Q0 -31 5 -21 L10 -11 22 -9 Q31 -8 24 0 L15 8 17 21 Q18 29 10 25 L0 19 -10 25 Q-18 29 -17 21 L-15 8 -24 0 Q-31 -8 -22 -9 L-10 -11Z'],
    ['綠色葉子', '#c5ffcd', '#28d299', '#11a68d', 'M-15 19 Q-42 -12 16 -25 Q23 -26 24 -16 Q29 33 -15 19Z'],
    ['紫色花朵', '#e7ccff', '#b584ff', '#8452df', 'M0 -18 C9 -38 28 -19 17 -7 C42 -6 27 21 14 13 C23 36 -14 33 -11 14 C-30 26 -39 -1 -18 -6 C-31 -22 -7 -34 0 -18Z']
  ];
  const tasks = [
    ['點破粉紅愛心', '先收集四顆粉紅愛心，幫泡澡球加上草莓色。', 4],
    ['兩個一樣，配成對', '先點一顆泡泡，再找一顆圖案一樣的泡泡。配成六對，就能加上彩虹色！', 6],
    ['點有閃光的泡泡', '找找哪顆泡泡旁邊有白色的閃光。點下去，同色的泡泡就會一起蹦開！', 12]
  ];
  const sparkle = 'M0 -11 Q1 -1 8 0 Q1 1 0 11 Q-1 1 -8 0 Q-1 -1 0 -11';
  const face = `<g fill="#303456">
    <ellipse cx="-8.5" cy="-3" rx="2.7" ry="4"/><ellipse cx="8.5" cy="-3" rx="2.7" ry="4"/>
    <path d="M-4 2 Q0 9 4 2" fill="none" stroke="#303456" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#fb6b83" opacity=".8"><ellipse cx="-14" cy="2" rx="4" ry="2.6"/><ellipse cx="14" cy="2" rx="4" ry="2.6"/></g>
    </g>`;
  const icon = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const bubble = (id, lit) => `<svg viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
    <circle cy="3" r="49" fill="${colors[id][3]}" opacity=".28"/>
    <circle r="49" fill="url(#${uid}b${id})" stroke="#fff" stroke-width="2"/>
    <path d="M-40 -11 Q-36 -31 -16 -38" stroke="white" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-5" cy="-40" r="3" fill="white"/>
    <path d="M-23 34 Q3 52 28 30" stroke="#fff" stroke-width="4" opacity=".65" fill="none" stroke-linecap="round"/>
    <path d="${colors[id][4]}" transform="translate(0,2)" fill="${colors[id][3]}"/>
    <path d="${colors[id][4]}" fill="${colors[id][2]}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    ${face}
    ${lit ? `<g class="bb-glow" fill="white" stroke="#ee8f05" stroke-width="1.8">
    <path d="${sparkle}" transform="translate(33,-32) scale(2.2)"/><path d="${sparkle}" transform="translate(8,-44) scale(1.3)"/><path d="${sparkle}" transform="translate(-38,29) scale(1.4)"/></g>` : ''}
    </svg>`;
  const ball = `<svg viewBox="-80 -74 160 148" class="bb-prize" aria-hidden="true">
    <ellipse cy="64" rx="37" ry="5" fill="#c3eef6"/>
    <g clip-path="url(#${uid}ball)">
    <rect x="-60" y="-60" width="120" height="120" fill="#ff8ebd"/>
    <path d="M-60 -39 Q0 -8 60 -39 V60 H-60Z" fill="#ffda63"/>
    <path d="M-60 -15 Q0 14 60 -15 V60 H-60Z" fill="#7fe6ca"/>
    <path d="M-60 11 Q0 38 60 11 V60 H-60Z" fill="#8ec1ff"/>
    <path d="M-60 33 Q0 57 60 33 V60 H-60Z" fill="#be92ff"/>
    ${Array.from({length:180}, (_,i)=>`<circle r="${.65+i%4*.24}" cx="${Math.cos(i*74)*Math.sqrt(i)*4.2}" cy="${Math.sin(i*74)*Math.sqrt(i)*4.2}" opacity=".38" fill="${i%3 ? 'white' : '#a25590'}"/>`).join('')}
    <circle r="55" fill="url(#${uid}shine)"/>${face.replace('<g ', '<g transform="scale(1.75)" ')}
    </g>
    <path d="${sparkle}" transform="translate(-51 -42) scale(1.8)" fill="#ffb700"/>
    <path d="${sparkle}" transform="translate(58 29)" fill="#ffb700"/>
    <circle r="5" cx="49" cy="-44" fill="#ceefff" stroke="#70c1ff" stroke-width="2"/>
    <circle r="9" cx="65" cy="-28" fill="#ceefff" stroke="#70c1ff" stroke-width="2"/>
  </svg>`;
  host.innerHTML = `<style>
  .bb-play{font:800 16px/1.45 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#163c68;background:#fffdf5;isolation:isolate;container-type:inline-size;border-radius:22px;overflow:hidden}
  .bb-play *{box-sizing:border-box}
  .bb-play button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;margin:0;border:0;padding:0;letter-spacing:normal;-webkit-tap-highlight-color:transparent}
  .bb-play button:focus-visible{outline:3px solid #2438a5;outline-offset:0}
  .bb-play .bb-bar,.bb-play .bb-nav{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:9px 12px}
  .bb-play .bb-bar{background:#e5f7ff;flex-wrap:wrap}
  .bb-play .bb-title{font-size:clamp(15px,4cqw,22px);letter-spacing:0;line-height:1.35}
  .bb-play .bb-level{color:white;background:#2065c8;border-radius:25px;padding:6px 12px;white-space:nowrap}
  .bb-play .bb-count{color:#814600;display:flex;align-items:center;justify-content:center;gap:4px;background:#ffedab;border-radius:25px;min-width:70px;padding:6px 9px;font-variant-numeric:tabular-nums}
  .bb-play .bb-meter{height:6px;background:#c0e9ff}
  .bb-play .bb-meter i{display:block;height:100%;background:linear-gradient(90deg,#ff74a5,#ffad4a,#ffe75e);transition:width .3s}
  .bb-play .bb-sea{position:relative;overflow:hidden;display:grid;place-items:center;background:linear-gradient(#7cd4ff 0%,#afedff 55%,#fef7d2 100%);height:clamp(218px,min(68cqw,100dvh - 270px),462px);isolation:isolate}
  .bb-play .bb-bg{position:absolute;width:100%;height:100%;inset:0;z-index:-2;pointer-events:none}
  .bb-play .bb-duck{width:11%;position:absolute;right:-1%;bottom:-1%;z-index:-1}
  .bb-play .bb-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);width:min(96%,650px);height:95%;gap:0}
  .bb-play .bb-pop{background:transparent;box-shadow:none;border-radius:40%;position:relative;min-width:0;min-height:0;height:100%;width:100%;display:grid;place-items:center;animation:bb-rise .36s backwards;cursor:pointer}
  .bb-play .bb-pop:disabled{visibility:hidden;pointer-events:none}
  .bb-play .bb-pop svg{display:block;position:absolute;width:100%;height:100%;overflow:visible;animation:bb-bob 3.1s infinite ease-in-out;animation-delay:var(--bb-time);pointer-events:none}
  .bb-play .bb-pop[aria-pressed=true] svg{filter:drop-shadow(0 0 4px #ef8800) drop-shadow(0 0 7px white);scale:1.09}
  .bb-play .bb-pop[aria-pressed=true]::after{content:"✓";position:absolute;bottom:8%;right:15%;font-size:18px;color:white;background:#1365b3;border:2px solid white;border-radius:100%;line-height:28px;width:28px;height:28px}
  .bb-play .bb-pop:active{transform:scale(.91)}
  .bb-play .bb-glow{animation:bb-spark .9s infinite alternate ease-in-out}
  .bb-play .bb-nav button,.bb-play .bb-win button{padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:5px;border-radius:24px;min-height:42px;background:#e5f4ff;box-shadow:0 3px #bcdff9;white-space:nowrap}
  .bb-play .bb-nav button:active,.bb-play .bb-win button:active{transform:translateY(2px);box-shadow:none}
  .bb-play .bb-win{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
  .bb-play .bb-win:not(:empty){background:#248db446;pointer-events:auto}
  .bb-play .bb-panel{border:4px solid #fff;border-radius:26px;background:#fffcf3;display:flex;max-width:97%;max-height:98%;padding:14px 18px;flex-direction:column;align-items:center;gap:8px;animation:bb-rise .35s;box-shadow:0 8px 0 #3477b72a}
  .bb-play .bb-panel strong{font-size:clamp(18px,5cqw,25px);color:#17498b}
  .bb-play .bb-panel>svg{height:min(30cqw,22dvh,156px);width:100%;min-height:0}
  .bb-play .bb-panel>div{display:flex;gap:9px}
  .bb-play .bb-win .bb-next{background:#ffce42;box-shadow:0 3px #e29b16;color:#663800}
  .bb-play .bb-drop{pointer-events:none;position:absolute;border-radius:100%;border:1.5px solid white;z-index:2}
  .bb-play .bb-note{position:absolute;left:50%;top:52%;translate:-50% -50%;background:#fffefa;border-radius:28px;box-shadow:0 4px 0 #1464b247;padding:8px 18px;white-space:nowrap;pointer-events:none}
  .bb-play .bb-note:empty{display:none}
  @keyframes bb-bob{0%,100%{transform:translate(1%,-2%) rotate(-4deg)}50%{transform:translate(-1%,3%) rotate(4deg)}}
  @keyframes bb-spark{to{transform:scale(1.1);filter:drop-shadow(0 0 3px white)}}
  @keyframes bb-rise{0%{transform:translateY(16px) scale(.76);opacity:0}75%{transform:scale(1.05)}}
  @media(hover:hover){.bb-play button:hover{filter:brightness(1.04)}.bb-play .bb-pop:hover svg{scale:1.09}}
  @container(max-width:490px){
    .bb-play .bb-sea{height:clamp(228px,min(123cqw,100dvh - 235px),500px)}
    .bb-play .bb-grid{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);width:99%}
    .bb-play .bb-bar,.bb-play .bb-nav{padding:7px 5px 9px;font-size:14px}
    .bb-play .bb-nav button,.bb-play .bb-win button{padding:7px 9px;gap:3px;font-size:14px}
    .bb-play .bb-level,.bb-play .bb-count{padding:6px;min-width:48px}
    .bb-play .bb-panel{padding:10px}
  }
  @media(max-height:520px){
    .bb-play .bb-sea{height:max(148px,100dvh - 192px)}
    .bb-play .bb-bar,.bb-play .bb-nav{padding:3px 6px;font-size:14px}
    .bb-play .bb-panel{padding:5px 10px;gap:2px}
    .bb-play .bb-win button,.bb-play .bb-nav button{padding:6px 10px;min-height:34px}
    .bb-play .bb-panel strong{font-size:17px}
  }
  @media(prefers-reduced-motion:reduce){.bb-play *{animation:none!important;transition:none!important}}
  </style>
  <div class="bb-play">
    <svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs>
      <clipPath id="${uid}ball"><circle r="55"/></clipPath>
      <radialGradient id="${uid}shine" cx=".32" cy=".24" r=".8"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#604b9a" stop-opacity=".36"/></radialGradient>
      ${colors.map(([,light,mid,deep],id)=>`<radialGradient id="${uid}b${id}" cx=".5" cy=".48" r=".53">
      <stop stop-color="#fff"/><stop offset=".55" stop-color="${light}"/>
      <stop offset=".79" stop-color="${mid}"/><stop offset=".9" stop-color="${deep}"/>
      <stop offset="1" stop-color="${light}"/></radialGradient>`).join('')}
    </defs></svg>
    <div class="bb-bar" aria-live="polite" aria-atomic="true"><span class="bb-level"></span><span class="bb-title"></span><span class="bb-count"></span></div>
    <div class="bb-meter"><i></i></div>
    <div class="bb-sea">
      <svg class="bb-bg" aria-hidden="true" viewBox="0 0 600 420" preserveAspectRatio="none">
        ${['#ff9fbc','#ffe279','#93efcf','#96c0ff','#c8b0ff'].map((fill,i)=>`<circle cx="40" cy="175" r="${143-i*10}" stroke="${fill}" fill="none" stroke-width="11" opacity=".67"/>`).join('')}
        <path fill="#fff" opacity=".85" d="M0 62 Q40 47 54 92 Q97 82 104 124 Q143 119 151 143 H0Z M600 61 Q552 23 526 79 Q484 66 474 108 Q433 105 430 125 H600Z"/>
        ${Array.from({length:26},(_,i)=>`<path d="${sparkle}" fill="white" opacity=".85" transform="translate(${(i*173+34)%590} ${(i*263+25)%377}) scale(${i%2?.53:1})"/>`).join('')}
        <path d="M0 344 Q52 319 122 351 T274 353 T456 357 T600 333 V420 H0Z" fill="#6be1e8" stroke="white" stroke-width="4"/>
        <path d="M0 370 Q86 401 189 369 T398 370 T600 370 V420 H0Z" fill="#38bdeb"/>
        <path d="M0 394 Q55 366 183 398 T385 398 T600 392 V420 H0Z" fill="#3595ea"/>
        ${Array.from({length:22},(_,i)=>`<circle cx="${(i*83+3)%600}" cy="${(i*31)%50+370}" r="${i%4*2+2}" fill="white" opacity=".55"/>`).join('')}
      </svg>
      <svg class="bb-duck" viewBox="0 0 120 124" aria-hidden="true">
        <path d="M28 56 Q64 75 104 51 Q110 103 53 100 Q10 97 28 56" fill="#ffb31e"/>
        <circle cx="43" cy="43" r="30" fill="#ffdc49"/>
        <path d="M19 44 Q-4 43 6 54 Q12 60 28 54Z" fill="#fa763a"/>
        <circle cx="34" cy="36" r="4" fill="#212443"/>
        <circle cx="47" cy="50" r="6" fill="#ff9864"/>
        <path d="M48 71 Q61 58 92 68 Q66 96 48 71" fill="#ffe15d"/>
        <path d="M2 100 Q20 84 46 94 T110 89" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <div class="bb-grid" role="group" aria-label="泡泡池"></div>
      <div class="bb-note" role="status"></div>
      <div class="bb-win"></div>
    </div>
    <div class="bb-nav">
      <button type="button" data-btn="menu">${icon('M10 5l-7 7 7 7M3 12h18')}遊戲選單</button>
      <button type="button" data-btn="help">${icon('M3 15v-3a9 9 0 0 1 18 0v3M3 15a3 3 0 0 1 6 0v3a3 3 0 0 1-6 0zM15 15a3 3 0 0 1 6 0v3a3 3 0 0 1-6 0z')}聽玩法</button>
      <button type="button" data-btn="sound"></button>
    </div>
  </div>`;
  const $ = s => host.querySelector(s);
  const sea = $('.bb-sea'), grid = $('.bb-grid'), win = $('.bb-win'), note = $('.bb-note'), soundBtn = $('[data-btn=sound]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers = new Set();
  let level = 0, score = 0, chosen, locked, sound = true, ac, noteTimer;
  const after = (ms, fn) => {
    const timer = setTimeout(()=>{timers.delete(timer);fn();},ms);
    timers.add(timer);
    return timer;
  };
  function tone(f, wait=0) {
    if (!sound || !window.AudioContext) return;
    try {
      ac ??= new AudioContext();
      if(ac.state==='suspended') ac.resume().catch(()=>{});
      const t = ac.currentTime + wait, wave = ac.createOscillator(), volume = ac.createGain();
      wave.frequency.setValueAtTime(f*.68,t);
      wave.frequency.exponentialRampToValueAtTime(f,t+.044);
      volume.gain.setValueAtTime(.0001,t);
      volume.gain.exponentialRampToValueAtTime(.09,t+.014);
      volume.gain.exponentialRampToValueAtTime(.0001,t+.26);
      wave.connect(volume).connect(ac.destination);
      wave.start(t);
      wave.stop(t+.28);
    } catch {}
  }
  function soundLabel(){
    soundBtn.setAttribute('aria-pressed', String(sound));
    soundBtn.innerHTML = icon('M3 9h4l5-4v14l-5-4H3Z '+(sound?'M16 8q4 4 0 8M19 5q6 7 0 14':'M16 9l6 6m0-6l-6 6'))+(sound?'音效開':'音效關');
  }
  soundBtn.onclick = ()=>{sound=!sound;soundLabel();tone(660);};
  $('[data-btn=menu]').onclick = ()=>api.menu();
  $('[data-btn=help]').onclick = ()=>api.say(win.textContent ? win.querySelector('strong').textContent + (level===2?'可以再玩一次，或看看泡泡星球工坊。':'點下一關，繼續玩！'): tasks[level][1]);
  function update(){
    $('.bb-count').textContent = score+' / '+tasks[level][2];
    $('.bb-meter i').style.width = (score/tasks[level][2]*100)+'%';
  }
  function hint(text){
    clearTimeout(noteTimer);
    timers.delete(noteTimer);
    note.textContent=text;
    noteTimer=after(1150,()=>note.textContent='');
  }
  function drops(x,y,palette,n,r){
    if(reduced || !sea.animate) return;
    for(let i=0;i<n;i++){
      const dot = document.createElement('i'), a = 2*Math.PI*i/n, size=6+Math.random()*11;
      dot.className = 'bb-drop';
      dot.style.cssText = `top:${y}px;left:${x}px;width:${size}px;height:${size}px;background:${palette[i%palette.length]}`;
      sea.appendChild(dot);
      const dx = r*Math.cos(a), dy = r*Math.sin(a);
      dot.animate([{transform:'translate(-50%,-50%) scale(.45)'},{transform:`translate(${dx*.76}px,${dy*.76-18}px)`,offset:.48},{transform:`translate(${dx}px,${dy+16}px) scale(.15)`,opacity:0}],{duration:460+Math.random()*180,easing:'ease-out'}).onfinish=()=>dot.remove();
    }
  }
  function pop(button){
    const box=button.getBoundingClientRect(), board=sea.getBoundingClientRect(), id=+button.dataset.id;
    button.removeAttribute('aria-pressed');
    button.disabled=true;
    tone([524,660,784,880][id]+score*25);
    drops(box.left+box.width/2-board.left,box.top+box.height/2-board.top,['white',colors[id][1],colors[id][2]],13,Math.min(box.width,box.height)*.65);
  }
  function reward(){
    const last = level===2;
    if(last)api.win?.();
    grid.innerHTML='';
    win.innerHTML=`<div class="bb-panel">
      <strong>${['草莓色收集完成！','彩虹色配好了！','你的彩虹泡澡球完成了！'][level]}</strong>
      ${last ? ball : bubble(level,false)}
      <div>${last?'<button type="button" class="bb-again">再玩一次</button>':''}
      <button type="button" class="bb-next">${last?'去看泡泡星球工坊':'下一關'} ${icon('M10 5l7 7-7 7')}</button></div>
    </div>`;
    if(last) $('.bb-again').onclick = ()=>begin(0,true);
    $('.bb-next').onclick=()=>last ? api.club('1A-3') : begin(level+1,true);
    $('.bb-next').focus({preventScroll:true});
    [523,659,784,1046].forEach((f,i)=>tone(f,.094*i));
    drops(sea.clientWidth/2,sea.clientHeight/2,colors.map(c=>c[2]),44,Math.min(sea.clientWidth,sea.clientHeight)*.52);
  }
  function play(btn){
    if (locked || btn.disabled) return;
    const keyboard = btn.matches(':focus-visible');
    const id=btn.dataset.id;
    note.textContent='';
    if(level===0 && id!=='0'){tone(290);hint('再找找粉紅愛心！');return;}
    if(level===1){
      if(chosen===btn){btn.setAttribute('aria-pressed','false');chosen=null;return;}
      if(!chosen || chosen.dataset.id!==id){
        if(chosen){chosen.setAttribute('aria-pressed','false');hint('再找一顆'+colors[id][0]+'！');}
        chosen=btn;
        btn.setAttribute('aria-pressed','true');
        tone(425);
        return;
      }
      pop(chosen);
      chosen=null;
    }
    let delay=0;
    if(level===2){
      if(!btn.dataset.lit){hint('找旁邊有閃光的泡泡！');tone(290);return;}
      locked=true;
      grid.querySelectorAll('[data-id="'+id+'"]:not(:disabled)').forEach(b=>{
        if(b!==btn) after(delay+=135,()=>{pop(b);score++;update();});
      });
    }
    pop(btn);
    score++;
    update();
    locked=true;
    after(delay+5,()=>{
      if(score===tasks[level][2]){after(350,reward);return;}
      locked=false;
      if(keyboard) grid.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
    });
  }
  function begin(n,focus=false){
    level=n;score=0;chosen=null;locked=false;
    win.innerHTML='';
    note.textContent='';
    $('.bb-level').textContent='第 '+(level+1)+' 關';
    $('.bb-title').textContent=tasks[level][0];
    update();
    const items=[[0,0,0,0,1,1,1,2,2,2,3,3],[0,0,0,0,1,1,1,1,2,2,3,3],[0,1,2,3,0,1,2,3,0,1,2,3]][level].map((id,i)=>({id,lit:n===2&&i<4}));
    for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}
    grid.innerHTML=items.map(({id,lit},i)=>`<button type="button" class="bb-pop" aria-label="${lit?'有閃光的':''}${colors[id][0]}" data-id="${id}" ${lit?'data-lit="1"':''} ${level===1?'aria-pressed="false"':''} style="--bb-time:-${(i*.73).toFixed(2)}s;animation-delay:${i*.018}s">${bubble(id,lit)}</button>`).join('');
    if(focus)grid.firstElementChild.focus({preventScroll:true});
  }
  grid.onclick = e=>{const b=e.target.closest('button');if(b)play(b);};
  grid.onkeydown = e=>{
    const buttons=Array.from(grid.children), cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
    if(!d)return;
    e.preventDefault();
    const pos=buttons.indexOf(e.target);
    for(let i=1;i<=buttons.length;i++){
      const b=buttons[(pos+i*d+buttons.length*cols)%buttons.length];
      if(b&&!b.disabled){b.focus({preventScroll:true});break;}
    }
  };
  soundLabel();
  begin(0);
  return ()=>{
    timers.forEach(clearTimeout);
    if(ac && ac.state!=='closed')ac.close().catch(()=>{});
    host.replaceChildren();
  };
};
