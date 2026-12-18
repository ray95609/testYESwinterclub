const games=new Map(), routes=new Map()
function registerGame(id,name,help,start){
 if(games.has(id)||!clubs.some(c=>c.id===id))throw Error('請檢查遊戲班別 '+id)
 const action=id==='1A-12'?'hoops':id==='1A-3'?'bubble':'play-'+id
 const game={id,name,help,start,action}
 games.set(id,game);routes.set(action,game)
}
registerGame('1A-3','泡泡星球',lines[29],window.playBubbles)
registerGame('1A-12','星星投籃王',lines[35],window.playHoops)
let cleared=[], gameFilter=0, gameScroll=0, soundOn=true
function collect(id){
 if(cleared.includes(id))return
 cleared.push(id);store()
 const card=$('#cards [data-act="'+games.get(id).action+'"]')
 if(card)card.innerHTML=icon('star',21)+'再玩一次'
}
function courseButtons(c,expanded=false){
 const game=games.get(c.id),done=cleared.includes(c.id)
 return `<div class="clubActions ${expanded?'inDetail':''}">
 <button data-act="film-${c.id}" aria-label="看${c.short}的影片">${icon('play',20)}看影片</button>
 <button data-act="${game.action}" aria-label="玩${game.name}">${icon(done?'star':'game',21)}${expanded?game.name:done?'再玩一次':'玩遊戲'}</button>
 </div>`
}
function gallery(){
 panel.innerHTML=`<div class="progressTop"><div class="gold">${icon('star',26)}已過關 ${cleared.length} / ${games.size}</div>
 <div class="gameFilters">${['全部','還沒過關','已過關'].map((s,i)=>`<button data-filter="${i}" aria-pressed="${gameFilter===i}">${s}</button>`).join('')}</div></div>
 <div class="gameShelf"></div>`
 const list=clubs.filter(c=>!gameFilter||cleared.includes(c.id)===(gameFilter===2))
 $('.gameShelf').innerHTML=list.map(c=>{
 const game=games.get(c.id),won=cleared.includes(c.id)
 return `<button class="option" data-act="${game.action}">${img(c)}<strong>${game.name}</strong><small>${c.short}</small>${won?'<span class="medal">'+icon('star',26)+'</span>':''}</button>`
 }).join('')||`<div class="empty">${mascot}<p>${gameFilter===1?'全部過關了！想再挑戰哪一個？':'玩完小遊戲，就能收集星星！'}</p><button class="pill blue" data-filter="0">看看全部遊戲</button></div>`
 panel.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{gameFilter=+b.dataset.filter;gallery();dialog.scrollTop=0})
}
function playClub(game){
 const {id,action}=game
 const host=document.createElement('div');panel.append(host)
 const api={
  club:cid=>open(trail.at(-1)===cid?'back':cid),
  menu:()=>open(trail.at(-1)==='games'?'back':'games'),
  say:text=>say(text,host.querySelector('[data-btn="help"],[data-hp="say"]')),
  win:()=>collect(id)
 }
 if(action==='bubble'||action==='hoops')return game.start(host,api)
 host.innerHTML=`<div class="playroom">
 <div class="playtools"><strong class="points">${icon('star',24)}<span>加油！</span></strong>
 <button class="explain" aria-label="聽玩法">${icon('hear',20)}聽玩法</button>
 <button class="sound"></button><button class="retry" aria-label="重玩這一關">重玩</button></div>
 <div class="playhint" role="status"></div>
 <div class="playfield"><canvas width="1280" height="960" tabindex="0" aria-label="${game.name}。${game.help}"></canvas>
 <div class="congrats" hidden><div><div class="ribbon">${icon('star',40)}</div>
 <strong></strong><div><button class="pill blue">再玩一次</button><button class="pill pale">看社團</button></div></div></div></div>
 <div class="playfoot"><button class="choosegame">${icon('game',20)}其他遊戲</button><button class="toclub">${get(id).short}${icon('right',17)}</button></div></div>`
 const q=s=>host.querySelector(s), canvas=q('canvas'), ctx=canvas.getContext('2d'),hint=q('.playhint'),score=q('.points span'),finish=q('.congrats'),sound=q('.sound'),explain=q('.explain')
 let ac=null,g,raf,t,prev,success,pointer=null,dust=[],dead=false
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 function wake(){
  if(!soundOn)return
  try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}
 }
 function tone(hz=580,sec=.11,delay=0){
  if(!ac||!soundOn||active||dead||document.hidden)return
  const note=ac.createOscillator(),gain=ac.createGain(),at=ac.currentTime+delay
  note.frequency.value=hz;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(.09,at+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,at+sec+.025);note.connect(gain).connect(ac.destination)
  note.start(at);note.stop(at+sec+.04)
 }
 function soundLabel(){
  sound.setAttribute('aria-pressed',soundOn);sound.textContent=soundOn?'音效開':'音效關'
 }
 function burst(x,y){
  if(reduced)return
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,v=60+Math.random()*120
   dust.push({x,y,vx:Math.sin(a)*v,vy:-80+Math.cos(a)*v,life:.68,color:['#ffbf19','#fff7d2','#ff779a','#73eada'][i%4]})
  }
  if(dust.length>150)dust=dust.slice(-150)
 }
 function paintDust(dt){
  ctx.save()
  for(const p of dust){
   p.x+=p.vx*dt;p.vy+=370*dt;p.y+=p.vy*dt;p.life-=dt
   ctx.fillStyle=p.color;ctx.globalAlpha=Math.min(1,Math.max(0,p.life*3));ctx.beginPath()
   for(let i=0;i<10;i++){const a=i*Math.PI/5+p.life*5,r=i%2?4:10;ctx.lineTo(p.x+r*Math.cos(a),p.y+r*Math.sin(a))}
   ctx.fill()
  }
  dust=dust.filter(p=>p.life>0);ctx.restore()
 }
 function draw(now){
  if(dead)return
  const dt=prev?Math.min(.05,(now-prev)/1000):0
  prev=now;t+=dt
  ctx.save();ctx.setTransform(2,0,0,2,0,0);ctx.lineJoin=ctx.lineCap='round'
  ctx.save();g.draw(t,dt);ctx.restore();paintDust(dt);ctx.restore()
  if(success!==null&&t-success>(['1A-4','1A-6','1B-6','1B-8','1C-1'].includes(id)?.26:1.1)){
   finish.hidden=false;finish.querySelector('button').focus({preventScroll:true});return
  }
  raf=requestAnimationFrame(draw)
 }
 function begin(){
  cancelAnimationFrame(raf);stop();finish.hidden=true;pointer=null;dust=[];prev=t=0;success=null
  hint.textContent=game.help;score.textContent='加油！'
  g={ctx,tone,burst,hint:text=>{if(hint.textContent!==text)hint.textContent=text},
   score:(value,total)=>{const label=value+' / '+total;if(score.textContent!==label)score.textContent=label},
   win:text=>{
    if(success!==null||dead)return
    success=t;api.win();finish.querySelector('strong').textContent=text||'你做到了！'
    stop();[523,659,784,1047].forEach((n,i)=>tone(n,.27,i*.12))
    burst(140,200);burst(490,220)
   }}
  game.start(g);draw(performance.now())
 }
 function point(e,method){
  const r=canvas.getBoundingClientRect()
  if(success===null)g[method]?.((e.clientX-r.left)*640/r.width,(e.clientY-r.top)*480/r.height)
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||pointer!==null)return
  e.preventDefault();canvas.focus({preventScroll:true});wake()
  pointer=e.pointerId;canvas.setPointerCapture(pointer);point(e,'down')
 }
 canvas.onpointermove=e=>{if(e.pointerId===pointer||pointer===null&&e.pointerType==='mouse')point(e,'move')}
 canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===pointer){pointer=null;point(e,'up')}}
 canvas.onlostpointercapture=e=>{if(pointer===e.pointerId)pointer=null}
 function key(e){
  if(success!==null||e.ctrlKey||e.altKey||e.metaKey||!g.key||e.target!==canvas&&!e.key.startsWith('Arrow'))return
  if(e.key==='Tab'||e.key==='Escape')return
  e.preventDefault();wake();g.key(e.key)
 }
 dialog.addEventListener('keydown',key)
 q('.choosegame').onclick=api.menu;q('.toclub').onclick=()=>api.club(id)
 q('.retry').onclick=finish.querySelector('button').onclick=()=>{wake();begin();canvas.focus({preventScroll:true})}
 finish.querySelector('button+button').onclick=()=>api.club(id)
 sound.onclick=()=>{soundOn=!soundOn;soundLabel();if(soundOn){wake();tone(650)}else ac?.suspend().catch(()=>{})}
 explain.onclick=()=>say(gameVoice[id],explain)
 soundLabel();wake();begin()
 return ()=>{dead=true;cancelAnimationFrame(raf);dialog.removeEventListener('keydown',key);ac?.close().catch(()=>{})}
}
