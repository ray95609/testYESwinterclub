const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const dialog=$('#popup'), panel=$('#panel'), grade=$('#grade'), period=$('#period')
const names=['全部','動手做','愛運動','玩科學','秀才藝','動動腦','營隊與照顧']
const symbols=['tiles','art','ball','science','music','puzzle','tent']
const get=id=>clubs.find(c=>c.id===id), cash=n=>n.toLocaleString('zh-TW')+' 元'
const img=c=>'<img alt="" src="'+pics[c.pic]+'">'
const heart=(id,yes)=>'<button class="favorite '+(yes?'loved':'')+'" data-love="'+id+'" aria-pressed="'+yes+'" aria-label="'+(yes?'取消收藏':'收藏')+get(id).short+'">'+icon('heart',25)+'</button>'
const button=(act,text,style='blue',ic='')=>'<button class="pill '+style+'" data-act="'+act+'">'+(ic?icon(ic):'')+text+'</button>'
let saved=[], chosen=[], addOn=[], category=0, screen='', trail=[], cleanup=null, active=null, currentButton=null, timer, persist=true
const key='yingge-115-winter-v1'
try{
 const data=JSON.parse(localStorage.getItem(key)||'{}')
 const load=k=>Array.isArray(data[k])?[...new Set(data[k].filter(get))]:[]
 saved=load('saved'); chosen=load('chosen').filter(id=>saved.includes(id));addOn=load('addOn').filter(id=>chosen.includes(id));cleared=load('cleared')
 if(['1','2','3','4','5','6'].includes(data.grade))grade.value=data.grade
}catch{persist=false}
function store(){
 $('#count').textContent=saved.length
 $('.saved').setAttribute('aria-label','我的收藏，共 '+saved.length+' 班')
 try{localStorage.setItem(key,JSON.stringify({saved,chosen,addOn,cleared,grade:grade.value}))}catch{persist=false}
}
function toast(t){
 const box=$('#toast');(dialog.open?dialog:document.body).append(box);box.textContent=t;box.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>box.classList.remove('show'),2100)
}
function stop(){
 if(active){active.onended=null;active.pause();active=null}
 if(currentButton){
  currentButton.classList.remove('speaking')
  currentButton.innerHTML=currentButton._prior
  currentButton.setAttribute('aria-label',currentButton._label)
  currentButton=null
 }
}
function say(n,btn){
 if(typeof n==='string')n=lines.indexOf(n)
 const toggle=active&&currentButton===btn
 stop();if(toggle)return
 if(!voices[n])return toast('請再按一次小喇叭')
 const a=active=new Audio(voices[n])
 if(btn){
  currentButton=btn;btn._prior=btn.innerHTML;btn._label=btn.getAttribute('aria-label')||btn.textContent
  btn.classList.add('speaking');btn.setAttribute('aria-label','停止朗讀')
  btn.innerHTML=icon('stop')+(btn.classList.contains('pill')?'停止播放':btn.classList.contains('explain')?'停止':'')
 }
 a.onended=stop
 a.play().catch(()=>{if(a===active){stop();toast('無法播放，請檢查瀏覽器的音訊設定')}})
}
function fits(c){return !grade.value||(c.min<=+grade.value&&c.max>=+grade.value)}
function render(){
 const allowed=clubs.filter(c=>fits(c)&&(!period.value||c.period===period.value)&&(!category||c.cat===category))
 $('#results').textContent='符合條件的有 '+allowed.length+' 個班別'
 $$('#categories button').forEach((el,i)=>el.setAttribute('aria-pressed',i===category))
 $('#cards').innerHTML=allowed.map(c=>`<article class="card"><div class="cardTop">
 <button class="open" data-act="${c.id}" aria-label="看看${c.name}，${c.period}，${c.min}到${c.max}年級">
 <div class="photo">${img(c)}<span class="tag ${c.period!=='上午'?'pm':''}">${icon(c.period==='上午'?'sun':'afternoon',19)}${c.period}</span></div>
 <div class="copy"><h3>${c.short}</h3><small>${icon('grade',20)}${c.min}～${c.max} 年級</small></div></button>
 ${heart(c.id,saved.includes(c.id))}
 <button class="listen" aria-label="聽聽${c.short}" data-play="${clubs.indexOf(c)+1}">${icon('hear',22)}</button>
 </div>${courseButtons(c)}</article>`).join('')||'<div class="empty">'+mascot+'<p>這裡沒有符合的班別，換個條件試試看！</p>'+button('reset','看全部社團')+'</div>'
}
function toggleLove(id,btn){
 const yes=!saved.includes(id)
 if(yes)saved.push(id)
 else{
 saved=saved.filter(x=>x!==id);chosen=chosen.filter(x=>x!==id);addOn=addOn.filter(x=>x!==id)
 }
 store()
 const card=$('#cards [data-love="'+id+'"]')
 if(card){card.classList.toggle('loved',yes);card.setAttribute('aria-pressed',yes);card.setAttribute('aria-label',(yes?'取消收藏':'收藏')+get(id).short)}
 if(screen==='saved')showSaved()
 if(get(screen)){btn.innerHTML=icon('heart')+(yes?'已收藏':'加入收藏');btn.setAttribute('aria-pressed',yes);btn.className='pill '+(yes?'pink':'white')}
 toast((yes?'已收藏':'已移除')+'「'+get(id).short+'」')
}
function detail(c){
 const liked=saved.includes(c.id)
 return `<img class="detailpic" src="${pics[c.pic]}" alt="">
 <div class="line"><span>${c.period} ${c.start}～${c.end}</span><span>${c.min}～${c.max} 年級</span><span>${c.days}</span></div>
 <p class="desc">${c.desc}</p>
 ${fits(c)?'':'<p class="warn">這個班和你選的年級不符合喔。</p>'}
 <div class="rowbtn"><button class="pill blue" data-play="${clubs.indexOf(c)+1}">${icon('hear')}聽聽看</button><button class="pill ${liked?'pink':'white'}" aria-pressed="${liked}" data-love="${c.id}">${icon('heart')}${liked?'已收藏':'加入收藏'}</button></div>
 ${courseButtons(c,true)}
 <details open><summary>給家長看・${c.id}　${c.name}</summary>
 <p>${c.teacher?c.teacher+' ｜ ':''}${c.place}</p>
 <p>學費 ${cash(c.tuition)} ＋ 教材費 ${cash(c.mat)}<br><b class="total">合計 ${cash(c.tuition+c.mat)}${c.extra?'，未含'+(c.extra===800?'代訂午餐':'設備租借'):''}</b></p>
 <p>${c.note}</p><p class="hint">學費依繳費單，冷氣費另計。教材、租借及代訂餐費於第一天繳現金。</p></details>
 <div class="links">${button('saved','我的收藏','pale','heart')}${button('parent','報名資訊','pale','book')}</div>`
}
function showSaved(){
 const list=saved.map(get).sort((a,b)=>a.start.localeCompare(b.start))
 if(!list.length){
 panel.innerHTML='<div class="empty">'+mascot+'<p>看到喜歡的社團，按一下愛心，<br>就會出現在這裡喔！</p>'+button('explore','去找社團','blue','compass')+'</div>';return
 }
 panel.innerHTML='<p class="hint">勾選想上的課，跟家人一起看看時間和費用。收藏與勾選都不會送出報名。'+(persist?'':'此瀏覽器只能暫時保留收藏。')+'</p>'+list.map(c=>`
 <div class="item"><button class="thumb" data-act="${c.id}" aria-label="看${c.short}">${img(c)}</button>
 <div class="txt"><button data-act="${c.id}">${c.short} ${icon('right',15)}</button>
 <div class="hint">${c.id}　${c.start}～${c.end} ${c.id==='1B-12'?'（1/25～1/29）':''}</div>
 <label><input type="checkbox" data-choose="${c.id}" ${chosen.includes(c.id)?'checked':''}>我想上・${cash(c.mat+c.tuition)}</label>
 ${fits(c)?'':'<p class="warn">不符合所選年級</p>'}</div>${heart(c.id,true)}</div>`).join('')+'<div id="sum"></div><div class="rowbtn">'+button('explore','再找社團','pale')+button('parent','給家長看','blue','book')+'</div>'
 calc()
}
function calc(){
 const set=chosen.map(get)
 const conflicts=set.flatMap((a,i)=>set.slice(i+1).filter(b=>a.start<b.end&&b.start<a.end).map(b=>a.short+'和'+b.short+'時間重疊，請選一個。'))
 if(set.some(c=>c.id.includes('D')))conflicts.push('照顧班限當梯次社團錄取者。')
 if(set.some(c=>c.id==='1B-12'))conflicts.push('打擊樂團為校隊訓練，僅上 5 天，請先確認資格。')
 const tuition=set.reduce((s,c)=>s+c.tuition,0), other=set.reduce((s,c)=>s+c.mat+(addOn.includes(c.id)?c.extra:0),0)
 $('#sum').innerHTML=conflicts.map(t=>'<p class="warn">'+t+'</p>').join('')+`
 <div class="info" style="margin-top:15px">
 ${set.filter(c=>c.extra).map(c=>`<label><input type="checkbox" data-extra="${c.id}" ${addOn.includes(c.id)?'checked':''}>${c.short}・${c.extra===800?'代訂午餐':'租借設備'} ＋${cash(c.extra)}</label>`).join('')}
 <h3 class="total">已選 ${set.length} 班，預估共 ${cash(tuition+other)}</h3>
 <p>繳費單 ${cash(tuition)} ｜ 首日現金 ${cash(other)}</p><div class="hint">冷氣費另計，實際金額依學校通知。</div></div>`
}
function parent(){
 return `<div class="info"><h3>115 學年度寒假育樂營</h3>
 <p>2027/1/21（四）～2/3（三），共 10 天。打擊樂團校隊只上 1/25～1/29。</p>
 <p><b>第一階段・限鶯歌國小學生</b><br>2026/12/21 中午 12 時起至 12/27 截止<br>12/29 下午 4 時公告。</p>
 <p><b>第二階段・開放外校生及加退選</b><br>2026/12/30 中午 12 時起至 2027/1/3 截止<br>1/6 下午 4 時公告。</p>
 <p>依序錄取，不要同時段重複報名。達 8 人開放加選，加選後未達 12 人不開班。請到學校首頁或報名系統查詢結果。</p>
 <div class="links"><a class="pill blue" href="https://esa.ntpc.edu.tw/jsp/act_register/actreg.jsp?schno=014620" target="_blank" rel="noopener noreferrer">前往學校報名系統 ↗</a>
 </div>
 <p class="hint">這是供親子試選的非官方網頁。收藏和過關紀錄只存在這台裝置的瀏覽器，正式報名請依學校公告辦理。</p></div>
 <details open><summary>費用、午餐與接送</summary>
 <p>開班後依學校繳費單期限，至郵局、超商或線上繳費，冷氣費另計。教材、租借與餐費於第一天以現金交給老師。</p>
 <p>課前及中午照顧限錄取當梯次社團者。寒假沒有營養午餐，中午照顧班可自備或代訂，學生不得外出用餐。多元育樂營下午班需午餐者一律代訂，每餐 80 元，10 天共 800 元。</p>
 <p>第一天在穿堂集合，由老師帶往教室。請依各班時間安排接送。打擊樂團為校隊，簡章未標示開放外校生，請先確認資格。</p></details>
 <details><summary>請假、停課及退費</summary><p>確定開班日前申請退費可全退。開課後未逾 1/3 退 2/3，逾 1/3 且未逾 2/3 退 1/3，逾 2/3 不退費。開班後退出，已購教材或成品依簡章發還成品、不退費。</p><p>個人請假或缺席不補課、不退費。天災停課依新北市政府公告，校方得另訂補課日，無法參加補課不退費。</p></details>
 <details open><summary>聯絡與確認</summary><p>外校生請依校方簡章加入官方 LINE 接收通知。報名前請向學校確認班別、資格與收費。</p></details>
 <div class="links">${button('saved','查看收藏與試算','pale','heart')}</div>`
}
function videoControls(v){
 const player=document.createElement('div')
 player.className='theatre';v.before(player);player.append(v)
 player.insertAdjacentHTML('beforeend','<div class="movieBar"><button class="movieToggle" aria-label="播放"></button><input type="range" min="0" max="1" step="0.05" value="0" aria-label="影片進度"><span class="movieTime"></span><button class="movieSound" aria-label="靜音"></button><button class="movieZoom" aria-label="全螢幕"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg></button></div>')
 const play=player.querySelector('.movieToggle'),sound=player.querySelector('.movieSound'),range=player.querySelector('input'),zoom=player.querySelector('.movieZoom')
 const clock=t=>'0:'+String(Math.floor(t||0)).padStart(2,'0')
 function progress(){
  range.max=v.duration||1;range.value=v.currentTime
  player.querySelector('.movieTime').textContent=clock(v.currentTime)+' / '+clock(v.duration)
 }
 function state(){
  play.setAttribute('aria-label',v.ended?'重播':v.paused?'播放':'暫停')
  play.innerHTML=v.paused?icon('play',27):'<svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="3" width="6" height="18" rx="2"/><rect x="14" y="3" width="6" height="18" rx="2"/></svg>'
  sound.innerHTML=v.muted?'<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="M16 9l6 6m0-6-6 6"/></svg>':icon('hear',22)
  sound.setAttribute('aria-label',v.muted?'開啟聲音':'靜音')
 }
 v.controls=false
 v.ontimeupdate=v.onloadedmetadata=v.onseeked=progress
 v.onplay=v.onpause=v.onended=v.onvolumechange=state
 v.onclick=play.onclick=()=>{if(v.paused)v.play().catch(()=>toast('請再按一次播放'));else v.pause()}
 sound.onclick=()=>{v.muted=!v.muted}
 range.oninput=()=>{if(v.duration)v.currentTime=Number(range.value)}
 if(!player.requestFullscreen&&!v.webkitEnterFullscreen)zoom.hidden=true
 zoom.onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else if(player.requestFullscreen)await player.requestFullscreen()
   else v.webkitEnterFullscreen()
  }catch{toast('可將手機轉為橫向觀看')}
 }
 player.onfullscreenchange=()=>zoom.setAttribute('aria-label',document.fullscreenElement?'離開全螢幕':'全螢幕')
 state();progress()
}
function leave(){
 if(screen==='games')gameScroll=dialog.scrollTop
 stop();if(cleanup)cleanup();cleanup=null
 const v=panel.querySelector('video');if(v)v.pause()
 $('#toast').classList.remove('show')
}
function closeAll(){
 leave();screen='';trail=[];dialog.close();panel.replaceChildren()
}
function open(s,back=false){
 if(s==='close'){closeAll();return}
 if(s==='explore'||s==='reset'){
 closeAll()
 if(s==='reset'){grade.value='';period.value='';category=0;store();render()}
 $('#explore').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return
 }
 if(s==='back'){const prior=trail.pop();if(prior)open(prior,true);else closeAll();return}
 if(!back&&screen&&screen!==s)trail.push(screen)
 leave();screen=s
 const c=get(s),game=routes.get(s),film=s.startsWith('film-')?get(s.slice(5)):null
 $('#popupTitle').textContent=c?c.short:film?film.short:game?game.name:({games:'小遊戲樂園',saved:'我的收藏',parent:'家長專區',video:'寒假社團小旅行'})[s]
 dialog.classList.toggle('wide',!!game||!!film||s==='games'||s==='video');$('#back').hidden=!trail.length
 panel.innerHTML=''
 if(!dialog.open)dialog.showModal()
 if(c)panel.innerHTML=detail(c)
 if(s==='saved')showSaved()
 if(s==='parent')panel.innerHTML=parent()
 if(s==='games')gallery()
 if(game)cleanup=playClub(game)
 if(s==='video'||film){
 panel.innerHTML='<video playsinline controls preload="metadata" aria-label="'+(film?film.short+'介紹，中文旁白與字幕':'寒假社團小旅行，配樂與中文字幕')+'" poster="'+(film?pics[film.pic]:poster)+'" src="'+(film?films[film.id]:movie)+'"></video>'+(film?'<div class="movieEnd">'+button(trail.at(-1)===film.id?'back':film.id,'看社團','pale','book')+button(games.get(film.id).action,'玩遊戲','blue','game')+'</div>':'<p class="hint" style="margin-top:10px">這是社團主題動畫，實際活動請看課程介紹。</p>')
 const v=panel.querySelector('video');videoControls(v);v.play().catch(()=>{})
 }
 dialog.scrollTop=s==='games'?gameScroll:0;$('.close').focus({preventScroll:true})
}
$$('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)))
$$('.filters label').forEach(l=>l.insertAdjacentHTML('beforeend',icon('down',18)))
$('#logo').innerHTML=mascot+'鶯歌國小'
$('#back').innerHTML=icon('right');$('#star').innerHTML=icon('star',38)
$('#snow').innerHTML=Array.from({length:29},(_,i)=>'<i style="left:'+i*3.5+'%;width:'+(3+i%5)+'px;height:'+(3+i%5)+'px;animation-duration:'+(9+i%6)+'s;animation-delay:-'+(i*13%17)+'s"></i>').join('')
$('#categories').innerHTML=names.map((name,i)=>'<button class="chip" data-cat="'+i+'">'+icon(symbols[i],24)+name+'</button>').join('')
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.play!==undefined)say(+d.play,b)
 else if(d.love)toggleLove(d.love,b)
 else if(d.cat!==undefined){category=+d.cat;stop();render()}
 else if(d.act)open(d.act)
})
document.addEventListener('change',e=>{
 const b=e.target,d=b.dataset
 if(b===grade||b===period){stop();store();render()}
 if(d.choose||d.extra){
 const id=d.choose||d.extra, arr=d.choose?chosen:addOn
 if(b.checked){if(!arr.includes(id))arr.push(id)}else{if(arr.includes(id))arr.splice(arr.indexOf(id),1);if(d.choose)addOn=addOn.filter(x=>x!==id)}
 store();calc();if(d.extra)$('#sum [data-extra="'+id+'"]').focus({preventScroll:true})
 }
})
// 觸控拖曳剛結束時，部分瀏覽器不會接著送出點擊事件。
for(const control of [$('#back'),$('.close')]){
 let start
 control.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 control.addEventListener('touchend',e=>{
  const t=e.changedTouches[0],r=control.getBoundingClientRect()
  if(!start||e.touches.length||!e.cancelable||t.identifier!==start.identifier)return
  if(Math.hypot(t.clientX-start.clientX,t.clientY-start.clientY)>12||t.clientX<r.left||t.clientX>r.right||t.clientY<r.top||t.clientY>r.bottom)return
  e.preventDefault()
  control.click()
 },{passive:false})
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeAll()})
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeAll()}})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();panel.querySelector('video')?.pause()}})
store();render()
