// Run with Node from any directory after updating public demo listings.
// --art also draws the six Open Graph covers (requires Inkscape and ImageMagick).
// The static host can't serve different metadata for different query strings.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=path=>readFileSync(path,'utf8');
const home='https://maxmackpdx-pride.github.io/zaylist-2/b/';
const worlds={
  placez:['Placez','#C1FB68','Explore this place','Save your favorite spots and discover more nearby.','Find your next spot.'],
  needz:['Needz','#7DE9EA','See how to get help','Keep useful services in your Deck for later.','Know where to start.'],
  eventz:['Eventz','#FF80BB','See the event','Build your schedule and make plans with friends.','Make a night of it.'],
  glitz:['Glitz','#FFCE88','View the listing','Save listings and connect with local makers.','Find a local original.'],
  gigz:['Gigz','#CC9CFF','View portfolio','Meet local talent and show off your own work.','Meet the talent.'],
  outzide:['Outzide','#FFA05B','Explore the spot','Build your trip and save more spots for later.','Get out together.']
};
const records=Object.create(null);
const mark=w=>'../brand/sections/'+(w==='glitz'?'glitz-market':w)+'.svg';
const join=(...xs)=>xs.filter(Boolean).join(' · ');
function add(w,id,title,detail,image='',source='') {
  const key=w+'/'+id;
  if(!/^[a-z0-9-]+$/.test(id)||!worlds[w]||!title||records[key])throw Error(key);
  if(image&&!existsSync('../'+image)) throw Error(image);
  if(!image)image=mark(w);
  if(!existsSync('../'+image)) throw Error(image);
  records[key]={title,detail,image,...(source&&/^https:\/\//.test(source)?{source}:{})};
}
for(const b of JSON.parse(read('../../data/businesses.json'))){
  if(!b.active||b.status!=='OPEN')continue;
  const kind={nonprofit:'Nonprofit',realestate:'Real estate',healthcare:'Health care',cafe:'Café'}[b.type]||b.type[0].toUpperCase()+b.type.slice(1);
  const logo=/^\/directory-logos\/[\w-]+\.svg$/.test(b.logoSvg)?'..'+b.logoSvg:'';
  add('placez',b.id,b.name,join(kind,b.neighborhood||'Portland'),logo);
}
for(const r of JSON.parse(read('../../data/needz.json')).resources)
  add('needz',r.id,r.name,r.sub||r.scope,'',r.url);
// Only pick the published fixture fields. Do not serialize session objects or evaluate source.
const art=Object.fromEntries([...read('../eventz-redesign.js').matchAll(/(\d+):'(event-[\w-]+\.webp)'/g)].map(m=>m.slice(1)));
const plain=s=>s.replace(/\\(['\\])/g,'$1');
for(const [,id,t,v,w] of read('../index.html').matchAll(/'(\d+)':\{t:'((?:\\.|[^'\\])*)',v:'((?:\\.|[^'\\])*)',w:'((?:\\.|[^'\\])*)'/g))
  add('eventz',id,plain(t),join(plain(w),plain(v)),art[id]?'landing-art/'+art[id]:'');
for(const [,id,t,area,kind,photo] of read('../outzide-explore.js').matchAll(/\{ id: "([\w-]+)", .*?name: "([^"]+)", area: "([^"]+)", .*?kind: "([^"]+)", photo: "([\w.-]+)"/g))
  add('outzide',id,t,join(kind,area),'../outzide-art/catalog/'+photo+'-640.webp');
for(const [,id,t,kind,fn,photo] of read('../glitz-market.js').matchAll(/\{ id: "([gas]\d+)", title: "([^"]+)", cat: "([^"]+)", .*?src: ([PR])\("([\w-]+)"\)/g))
  add('glitz',id,t,join(kind,id[0]==='g'?'Gift':id[0]==='a'?'Artitz':'Sellz'),fn==='P'?'glitz-photos/items/'+photo+'.webp':'');
for(const [,id,t,role,skills,photo] of read('../gigz-next.js').matchAll(/\['([\w-]+)','([^']+)','([^']+)','([^']+)','[^']+','[^']+','(\w+)'/g))
  add('gigz','gig-room-'+id,t,join(role,skills),'gigz-'+photo+'.webp');

const esc=s=>String(s).replace(/[&"<>]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
for(const [w,[label,color,action,pitch,tag]] of Object.entries(worlds)){
  const entries=Object.entries(records).filter(([key])=>key.startsWith(w+'/'));
  console.log(label,entries.length);
  if(!entries.length)throw Error('No records for '+w);
  mkdirSync(w,{recursive:true});
  if(process.argv.includes('--art')){
    const svg=(path,attr)=>read(path).replace('<svg ','<svg '+attr+' ');
    const cover='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'+
      '<defs><radialGradient id="a"><stop stop-color="'+color+'" stop-opacity=".35"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>'+
      '<rect width="1200" height="630" fill="#09090e"/><circle cx="960" cy="295" r="625" fill="url(#a)"/>'+
      Array.from({length:10},(_,i)=>'<circle cx="973" cy="286" r="'+(226+i*22)+'" fill="none" stroke="'+color+'" opacity=".2" stroke-width="1.4"/>').join('')+
      svg('../about-redesign/zaylist-primary.svg','x="74" y="68" width="250" height="86"')+
      svg('../'+mark(w),'x="782" y="92" width="370" height="380"')+
      '<g font-family="DejaVu Sans" font-weight="bold"><text x="70" y="341" font-size="123" letter-spacing="-6" fill="white">'+label+'</text>'+
      '<text x="77" y="421" font-size="42" fill="'+color+'">'+tag+'</text><text x="78" y="552" font-size="25" letter-spacing="5" fill="#d6d5dc">ZAYLIST 2.0   /   BETA</text></g></svg>';
    const png=execFileSync('inkscape',['--pipe','--export-type=png','--export-filename=-'],{input:cover,maxBuffer:5e6});
    execFileSync('convert',['png:-','-strip','-quality','89',w+'.jpg'],{input:png});
  }
  for(const [key,r] of entries){
    const title=esc(r.title), detail=esc(r.detail),href='../../?shared='+key;
    const thumb=home+(r.image.endsWith('.svg')?'share/'+w+'.jpg':r.image);
    const image=new URL(thumb).href;
    const link=home+'share/'+key+'.html';
    const external=r.source?'<a class="provider" target="_blank" rel="noreferrer noopener" href="'+esc(r.source)+'">Go directly to provider &#8599;</a>':'';
    writeFileSync(key+'.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+
      '<title>'+title+' | '+label+' on ZayList</title><meta name="robots" content="noindex"><meta name="referrer" content="no-referrer">'+
      '<meta property="og:type" content="website"><meta property="og:site_name" content="ZayList"><meta property="og:url" content="'+link+'">'+
      '<meta property="og:title" content="'+title+' · '+label+'"><meta property="og:description" content="'+detail+'. '+pitch+'"><meta property="og:image" content="'+image+'">'+
      '<meta property="og:image:alt" content="'+(r.image.endsWith('.svg')?label+' on ZayList':title)+'"><meta name="twitter:card" content="summary_large_image">'+
      '<link rel="stylesheet" href="../preview.css"></head><body style="--tone:'+color+'"><main><header><img src="../../about-redesign/zaylist-primary.svg" alt="ZayList"><span>2.0 / Beta</span></header>'+
      '<div class="visual"><img class="'+(r.image.endsWith('.svg')?'mark':'photo')+'" src="../../'+esc(r.image)+'" alt=""></div>'+
      '<section><span>'+label+'</span><h1>'+title+'</h1><p>'+detail+'</p><a class="open" href="'+href+'">'+action+' <b aria-hidden="true">&#8594;</b></a>'+external+
      '<footer><p>'+pitch+'</p><a href="'+href+'&amp;join=1">Join ZayList</a></footer></section></main></body></html>\n');
  }
}
writeFileSync('catalog.json',JSON.stringify({worlds,records})+'\n');
// Regenerate with the catalog. Pack QR data separately so only exports need it.
const urls=Object.fromEntries(Object.keys(records).map(k=>[k,home+'share/'+k+'.html']));
urls.gigz=home+'?world=gigz';
writeFileSync('codes.json',execFileSync('python3',['codes.py'],{input:JSON.stringify(urls)}));
