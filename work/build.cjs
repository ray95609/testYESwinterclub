const fs=require('fs'),root=require('./runtime.cjs')
const read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64')
async function pack(){
const original=fs.existsSync('assets/hero.png')
const sharp=original?require(root+'sharp'):null
if(original)await sharp('assets/hero.png').webp({quality:91}).toFile('assets/hero.webp')
const hero=b64('assets/hero.webp')
const pics=await Promise.all(Array.from({length:27},async(_,i)=>{
 const file='assets/art-'+i+'.webp'
 if(!original)return 'data:image/webp;base64,'+b64(file)
 const pic=sharp('assets/set'+(Math.floor(i/9)+1)+'.png')
 const {width,height}=await pic.metadata()
 const x=i%3,y=Math.floor(i/3)%3
 const buf=await pic.extract({left:Math.floor(x*width/3)+5,top:Math.floor(y*height/3)+12,width:Math.floor(width/3)-10,height:Math.floor(height/3)-20}).webp({quality:90}).toBuffer()
 fs.writeFileSync(file,buf)
 return 'data:image/webp;base64,'+buf.toString('base64')
}))
const voices=Array.from({length:36},(_,i)=>'data:audio/mpeg;base64,'+b64('assets/'+i+'.mp3'))
const data={pics,voices,movie:'data:video/mp4;base64,'+b64('assets/tour.mp4'),poster:'data:image/jpeg;base64,'+b64('assets/poster.jpg')}
const family=process.argv.includes('family')
if(family)data.pdf='data:application/pdf;base64,'+b64(fs.readdirSync('.').find(n=>n.endsWith('.pdf')))
const preview=process.argv.includes('preview')
const groups=['craft','sports','mind']
const clubs=new Function(read('clubs.js')+';return clubs')()
data.gameVoice={};data.films={}
for(const group of groups){
 const meta=JSON.parse(read('work/'+group+'-meta.json'))
 let amount=0
 new Function('registerGame',read(group+'.js'))((id,name,text,fn)=>{
  const item=meta.find(entry=>entry[0]===id)
  if(!item||item[1]!==name||item[2]!==text||typeof fn!=='function'||data.gameVoice[id])throw Error('請核對 '+id)
  data.gameVoice[id]=voices.push('data:audio/mpeg;base64,'+b64('assets/game-'+id+'.mp3'))-1
  amount++
 })
 if(amount!==meta.length)throw Error(group+' 遊戲數量不符')
}
if(voices.length!==62)throw Error('語音數不符')
if(!preview)for(const c of clubs){
 const f='assets/film-'+c.id+'.mp4'
 if(fs.statSync(f).size<50000)throw Error('影片未完成 '+c.id)
 data.films[c.id]='data:video/mp4;base64,'+b64(f)
}
const source=f=>read((family&&['clubs','app'].includes(f)?'private/':'')+f+'.js')
const script=('(()=>{\n'+Object.entries(data).map(([k,v])=>'const '+k+'='+JSON.stringify(v)).join(';\n')+';\n'+['clubs','icons','bubble','hoops','arcade',...groups,'app'].map(source).join('\n;\n')+'\n})();').replace(/\r\n?/g,'\n')
const digest=require('node:crypto').createHash('sha256').update(script).digest('base64')
new Function(script)
const ofl=read(root+'pdfjs-dist/standard_fonts/LICENSE_LIBERATION')
const css='/* Noto Sans TC © 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name "Source".\n'+ofl.slice(ofl.indexOf('SIL OPEN FONT LICENSE'))+'*/\n'+read('style.css').replace('@@hero@@',hero).replace('@@font@@',b64('assets/camp.woff2'))
const out=read('work/template.html').replace('@@hash@@',digest).replace('@@css@@',()=>css+'\n'+read('arcade.css')).replace('@@js@@',()=>script)
if(!family&&/data:application\/pdf|drive\.google\.com|lin\.ee\/|[A-Z]:[\\/]Users[\\/]/i.test(out))throw Error('公開版檢查未通過')
fs.writeFileSync(family?'家用完整版.html':preview?'work/sample.html':'index.html',out)
console.log('已建立網頁',out.length)
}
pack()
