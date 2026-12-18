const {createCanvas}=require(require('./runtime.cjs')+'@napi-rs/canvas');
const scenes=require('./sports-films.cjs'),fs=require('fs');
let cv=createCanvas(800,450),c=cv.getContext('2d'),out=createCanvas(1200,1350),oc=out.getContext('2d');
let row=0;
for(let [id,draw] of Object.entries(scenes)){
  let col=0;
  for(let i=0;i<=180;i++){
    draw(c,i/180);
    if([12,78,132,169].includes(i)){oc.drawImage(cv,0,0,800,400,300*col++,150*row,300,150)}
  }
  console.log(id);row++
}
fs.writeFileSync('work/sports-films-overview.jpg',out.toBuffer('image/jpeg',90))
