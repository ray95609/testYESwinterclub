const {createCanvas}=require(require('./runtime.cjs')+'@napi-rs/canvas'),fs=require('fs');
const films=require('./craft-films.cjs');
const sheet=createCanvas(1120,1575),out=sheet.getContext('2d');
for(const [i,[id,fn]] of Object.entries(films).entries()){
const f=createCanvas(800,450),ctx=f.getContext('2d');
for(let j=0;j<=40;j++){
fn(ctx,j/40);
let p=[4,16,24,38].indexOf(j);if(p!==-1)out.drawImage(f,280*p,i*157.5,280,157.5);
}
console.log(id)
}
fs.writeFileSync('work/craft-film-test.png',sheet.toBuffer('image/png'));
