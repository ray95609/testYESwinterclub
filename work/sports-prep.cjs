const fs=require('fs');
const str=fs.readFileSync('sports.js','utf8');
let art=str.slice(str.indexOf('  const {sin'),str.indexOf('  registerGame('));
art=art.replace(/  const dirs=.*\n/,'').replace(/    function label.*\n/,'').replace(/    function pill[^]*?    function music/,'    function music')
.replace(/    function stage[^]*?    \/\//,'    //')
.replace('return {c,oval,box,line,poly,curve,label,grad,bg,loc,star,arrow,pill,music,stage,park,kid}', 'return {c,oval,box,line,poly,curve,grad,bg,loc,star,arrow,music,kid}')
.replace('c.fillRect(0,0,640,480)','c.fillRect(0,0,800,450)')
.replace('function art(g){','function art(c){').replace('    const c=g.ctx;','')
.replace(/    function curve.*\n/,`    function curve(d,f,s,w=3){
      c.beginPath();
      for(const seg of d.match(/[MLQZ][^MLQZ]*/g)){
        const pts=seg.slice(1).trim().split(/\\s+/).map(Number);
        if(seg[0]==='M')c.moveTo(...pts);
        else if(seg[0]==='L')c.lineTo(...pts);
        else if(seg[0]==='Q')c.quadraticCurveTo(...pts);
        else c.closePath();
      }
      paint(f,s,w);
    }
`);
if(!fs.readFileSync('work/sports-films.cjs','utf8').includes(art.trim())) throw Error('短片角色繪圖已獨立調整');

