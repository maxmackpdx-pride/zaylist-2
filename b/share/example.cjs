// Generate the sample from the same template, QR matrix and artwork as the live sheet.
const fs=require('node:fs'), cp=require('node:child_process');
process.chdir(__dirname);
const {worlds,records}=JSON.parse(fs.readFileSync('catalog.json'));
const data=path=>'data:image/svg+xml;base64,'+fs.readFileSync('../'+path,'base64');
const r=records['placez/31'],[label,color]=worlds.placez;
const svg=require('./art.js')({...r,world:'placez',label,color,visual:data(r.image),brand:data('about-redesign/zaylist-primary.svg'),mark:true,code:JSON.parse(fs.readFileSync('codes.json'))['placez/31'],measure:(s,sz)=>s.length*sz*.5});
cp.execFileSync('inkscape',['--pipe','--export-type=png','--export-filename=alberta-rose.png'],{input:svg});
