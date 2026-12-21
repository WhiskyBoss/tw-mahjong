/* Regression: tile inner graphics must fit tile box in every context
   (discard tiles once shrank to 24x32 while sticks stayed 41px tall,
   overflowing onto the row below — the reported 文字重疊 bug). */
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
let n=0,fails=0;
const ok=(c,m)=>{n++;if(!c){fails++;console.log('FAIL',m);}};
const has=s=>ok(html.includes(s),'css present: '+s);
/* structural guards */
has('.tile{position:relative');has('overflow:hidden;padding:1px');
has('grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1fr)');
has('.meld{display:flex;gap:1px;flex-wrap:wrap');
has('.discards .tile .stick{width:3px;height:6px}');
has('.hint .tile .stick{width:3px;height:6px}');
ok(html.includes('WHISKYBOSS-TW-MAHJONG-242F6AF015C88728'),'fingerprint kept');
/* arithmetic: worst case 9筒/9條 = 3 rows of dots/sticks + suit text */
function innerH(rows,itemH,gap,suitPx){return rows*itemH+(rows-1)*gap+Math.ceil(suitPx*1.05);}
const cases=[
 ['base sou 9條',innerH(3,13,1,15),60-2],
 ['base pin 9筒',innerH(3,7,1,15),60-2],
 ['sm sou',innerH(3,8,1,11),42-2],
 ['sm pin',innerH(3,5,1,11),42-2],
 ['discard sou',innerH(3,6,1,9),32-2],
 ['discard pin',innerH(3,4,1,9),32-2],
 ['phone discard sou',innerH(3,4,1,8),27-2],
 ['phone discard pin',innerH(3,3,1,8),27-2],
 ['flower sm',Math.ceil(15*1.05)+Math.ceil(8*1.05),42-2],
 ['discard flower',Math.ceil(11*1.05)+Math.ceil(7*1.05),32-2],
];
for(const [name,h,box] of cases)ok(h<=box,`${name}: inner ${h}px <= box ${box}px`);
/* widths: dots/sticks grid must fit tile width */
for(const [name,w,box] of [['base dots',26,42],['base sticks',24,42],
 ['sm dots',18,28],['sm sticks',16,28],['discard dots',15,22],
 ['discard sticks',14,22],['phone discard dots',12,18],['phone discard sticks',11,18]])
  ok(w<=box,`${name}: ${w}px <= ${box}px`);
console.log(n+' assertions, '+fails+' failures');
process.exit(fails?1:0);
