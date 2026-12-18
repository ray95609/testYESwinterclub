const fs=require('fs'),path=require('path'),cp=require('child_process'),{once}=require('events')
const {createCanvas,loadImage,GlobalFonts}=require(require('./runtime.cjs')+'@napi-rs/canvas')
GlobalFonts.registerFromPath('C:/Windows/Fonts/NotoSansTC-VF.ttf','正文')
const clubs=new Function(fs.readFileSync('clubs.js','utf8')+';return clubs')(),cues=require('./cues.json')
const exe=path.resolve('work/movie_lib/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe')
const FPS=20,pi=Math.PI
const palette=['','#ea647d','#ee7827','#277acd','#8259cc','#0a937b','#318ba7']
function r(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function txt(c,str,x,y,size,col='#143d69',bold=1.12){
 c.font='900 '+size+'px "正文","Microsoft JhengHei"';c.fillStyle=c.strokeStyle=col;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=bold
 c.strokeText(str,x,y);c.fillText(str,x,y)
}
function star(c,x,y,r,a,col){
 c.save();c.translate(x,y);c.rotate(a);c.beginPath()
 for(let i=0;i<10;i++){const rad=i%2?.55*r:r;c.lineTo(Math.sin(pi*i/5)*rad,-Math.cos(pi*i/5)*rad)}
 c.lineWidth=r*.19;c.strokeStyle=c.fillStyle=col;c.lineJoin='round';c.stroke();c.fill();c.restore()
}
function guide(c,n,t,cover){
 const color=palette[n.cat],label=n.short
 if(cover){
  const w=label.length*51+86
  r(c,400-w/2,296,w,91,45,'#19356180');r(c,400-w/2,288,w,91,45,'#fffef5')
  txt(c,label,400,331,50,'#123764',2.6)
  r(c,298,247,204,48,24,color);txt(c,'寒假社團探險隊',400,270,23,'white',1.25)
  for(let i of [-1,1])star(c,400+i*(w/2+5),324+5*Math.sin(5*t),26,.18*i,'#ffcd2c')
 }else{
  r(c,0,0,800,450,0,'#e2f6ff')
  for(let i=0;i<36;i++)r(c,(i*67)%800,((i*29)+20*t)%450,8,8,4,'white')
  r(c,42,70,712,320,35,'#b1deef');r(c,42,60,712,320,35,'white')
  r(c,64,82,275,276,24,color)
  const w=Math.max(192,36*label.length+26)
  r(c,545-w/2,94,w,65,32,color);txt(c,label,545,124,36,'white',1.6)
  txt(c,n.min+'～'+n.max+' 年級',545,204,42,'#193d67',2)
  txt(c,n.period+' '+n.start+'～'+n.end,545,265,31,'#174f82',1.1)
  txt(c,n.id+'　'+n.days.split('（')[0],545,319,26,'#4c6a84')
  for(const [x,y,k] of [[53,79,24],[745,348,22],[709,55,14]])star(c,x,y,k,Math.sin(t*3)/3,'#ffc02e')
 }
}
function captions(n,cue){
 const pauses=cue.pauses.slice(1,-2)
 const pieces=n.desc.match(/[^，。？！、]+[，。？！、]?/g)
 const end=cue.pauses.at(-2)[0]+.44
 const start=cue.start
 const result=[]
 let acc='',sum=0,at=start
 for(const [i,p] of pieces.entries()){
  acc+=p;sum+=p.length
  if(i!==pieces.length-1&&(acc.length<7||acc.length+pieces[i+1].length<=17&&!(p.match(/[。！？]/))))continue
  let until=start+(end-start)*sum/n.desc.length
  const near=pauses.map(([a,b])=>(a+b)/2).filter(x=>x>at+.65).sort((a,b)=>Math.abs(a-until)-Math.abs(b-until))[0]
  if(sum===n.desc.length)until=end
  else if(near&&Math.abs(near-until)<.78)until=near
  result.push([until,acc]);acc='';at=until
 }
 return {start,end,result}
}
async function make(id,scene,sheets,preview=false){
 const index=clubs.findIndex(n=>n.id===id),n=clubs[index],cue=cues[index]
 const pic=sheets[Math.floor(n.pic/9)]
 const sx=n.pic%3*512+7,sy=(Math.floor(n.pic/3)%3)*341+12
 const can=createCanvas(800,450),c=can.getContext('2d')
 const {start,end,result}=captions(n,cue)
 const frame=(t)=>{
  c.save();c.lineJoin=c.lineCap='round'
  if(t<start){
    c.drawImage(pic,sx,sy+15,498,280,0,0,800,450);guide(c,n,t,true)
  }else if(t<end){
   c.save();scene(c,(t-start)/(end-start));c.restore()
   const cap=result.find(([u])=>u>t)[1],size=Math.min(34,Math.floor(713/cap.length)),w=cap.length*size+44
   r(c,400-w/2,369,w,63,29,'#112d52ed');txt(c,cap,400,398,size,'#ffffff',1.28)
  }else{
   guide(c,n,t,false)
   c.save();c.beginPath();c.roundRect(64,82,275,276,24);c.clip();c.drawImage(pic,sx+94,sy,310,310,64,82,275,276);c.restore()
  }
  const flash=Math.min(Math.abs(t-start),Math.abs(t-end))
  if(flash<.13){c.globalAlpha=(1-flash/.13)*.96;r(c,0,0,800,450,0,'white')}
  c.restore()
 }
 if(preview){
  const board=createCanvas(800,675),d=board.getContext('2d')
  ;[.5,...[.08,.38,.62,.9].map(x=>start+x*(end-start)),end+.5].forEach((t,i)=>{frame(t);d.drawImage(can,i%2*400,Math.floor(i/2)*225,400,225)})
  fs.writeFileSync('work/film-'+id+'.jpg',board.toBuffer('image/jpeg',91))
  return
 }
 const target='assets/film-'+id+'.mp4'
 const proc=cp.spawn(exe,['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','800x450','-r',String(FPS),'-i','pipe:0','-i','work/speech'+(index+1)+'.wav','-map','0:v','-map','1:a','-c:v','libx264','-threads','3','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','56k','-movflags','+faststart',target],{windowsHide:true,stdio:['pipe','ignore','inherit']})
 const complete=once(proc,'close')
 for(let i=0;i<Math.ceil(cue.length*FPS);i++){
  frame(i/FPS)
  if(!proc.stdin.write(Buffer.from(can.data())))await once(proc.stdin,'drain')
 }
 proc.stdin.end()
 const [code]=await complete
 if(code!==0)throw Error('編碼失敗 '+id)
 console.log(id,n.short,fs.statSync(target).size)
}
async function main(){
 const [group,mode,...only]=process.argv.slice(2)
 const assets=await Promise.all([1,2,3].map(i=>loadImage('assets/set'+i+'.png')))
 if(group==='test'){
  await make('1A-1',(c,u)=>{r(c,0,0,800,450,0,'#aae5ff');star(c,400,180,90,6*u,'#ffcb3d')},assets,true)
  return
 }
 const scenes=require('./'+group+'-films.cjs')
 let queue=Object.keys(scenes).filter(id=>!only.length||only.includes(id))
 await Promise.all(Array.from({length:3},async()=>{while(queue.length){const id=queue.shift();await make(id,scenes[id],assets,true);if(mode!=='preview')await make(id,scenes[id],assets)}}))
}
main().catch(e=>{console.error(e);process.exitCode=1})
