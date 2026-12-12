/* A share never copies the current location or a session object. */
(() => {
  'use strict';
  const base=new URL('./',document.currentScript.src), demo=document.currentScript.hasAttribute('data-demo');
  const home=new URL('../',base), root=demo?home.href:'https://www.zaylist.com/';
  const themes={placez:['Placez','#C1FB68'],needz:['Needz','#7DE9EA'],gigz:['Gigz','#CC9CFF'],glitz:['Glitz','#FFCE88'],outzide:['OutZide','#FFA05B'],eventz:['Eventz','#FF80BB']};
  const read=async path=>{const r=await fetch(new URL(path,base));if(!r.ok)throw Error('Unavailable');return r.json()};
  let catalog,codes;
  async function lookup(key){
    const records=(catalog ||= await read('catalog.json')).records;
    return Object.hasOwn(records,key)?records[key]:null;
  }
  function publicUrl({world,id,url}){
    const valid=/^[a-z0-9_-]+$/i.test(id);
    if(!valid||!Object.hasOwn(themes,world))return;
    if(demo)return new URL(world+'/'+id+'.html',base).href;
    const paths={placez:'/directory/'+id,needz:'/needz?resource='+id,eventz:'/events/'+id,outzide:'/outzide/share/'+id,gigz:'/boardz?board=gigz&post=gigz:'+id};
    if(!paths[world])return;
    const target=new URL(paths[world],root);
    if(url&&['placez','eventz'].includes(world)){
      const path=new URL(url,root).pathname;
      if(path===target.pathname||path.startsWith(target.pathname+'/'))target.pathname=path;
    }
    target.searchParams.set('via','share');
    return target.href;
  }
  async function embed(path){
    if(!path)return '';
    if(/^data:image\/(png|webp|jpeg);base64,/i.test(path))return path;
    const u=new URL(path,home);
    if(u.origin!==home.origin)return '';
    const r=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer'});
    if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))return '';
    const blob=await r.blob();
    if(blob.size>5500000)return '';
    return new Promise((done,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>done(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);
    });
  }
  async function png(record,key,url){
    const {world,title,detail,image}=record,[label,color]=themes[world];
    const [brand,visual,code]=await Promise.all([
      embed(demo?'about-redesign/zaylist-primary.svg':'/brand/family/zaylist-primary.svg'),
      embed(image).catch(()=>''),
      demo?(codes ||= await read('codes.json'))[key]:window.ZayShare.encode(url)
    ]);
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1350;
    const ctx=canvas.getContext('2d');
    const measure=(s,sz,weight)=>{ctx.font=weight+' '+sz+'px Arial,sans-serif';return ctx.measureText(s).width};
    const mark=/\.svg(\?|$)/i.test(image)||world==='needz';
    const svg=window.ZayShareArt({world,label,color,title,detail:detail||label,mark,brand,visual,code,measure});
    const img=new Image();
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    await img.decode();
    ctx.drawImage(img,0,0);
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('No PNG')),'image/png'));
  }
  function sheet(record,key,url,local=false){
    document.querySelector('#zsDialog')?.close();
    const d=document.createElement('dialog');
    d.id='zsDialog';d.setAttribute('aria-labelledby','zsTitle');
    const [label,color]=themes[record.world];
    d.style.setProperty('--zs-tone',color);
    d.innerHTML='<section><header><h2 id="zsTitle">Share '+label+'</h2><button type="button" aria-label="Close" autofocus>×</button></header>'+
      '<div class="zs-art"><div>Making your card…</div></div><p class="zs-name"></p><div class="zs-buttons"><button data-act="send">Share link</button><button data-act="copy">Copy link</button>'+
      '<a download="ZayList-'+label+'.png" hidden>Save image</a><button data-act="art" hidden>Share image</button></div>'+
      '<p class="zs-note" role="status"></p><input aria-label="Share link" readonly hidden></section>';
    const q=s=>d.querySelector(s);
    const message=t=>{q('.zs-note').textContent=t};
    q('.zs-name').textContent=record.title;
    message(local?'The image shows your profile. The link opens Gigz. Your demo profile stays on this device.':'The QR code opens this '+({needz:'resource',placez:'place',gigz:'portfolio',eventz:'event',glitz:'listing',outzide:'destination'}[record.world])+'.');
    if(!navigator.share)q('[data-act=send]').hidden=true;
    let blobUrl,file;
    const fallback=async()=>{
      try{await navigator.clipboard.writeText(url);message('Link copied.')}
      catch{const input=q('input');input.value=url;input.hidden=false;input.focus();input.select();message('Select and copy this link.')}
    };
    d.addEventListener('close',()=>{if(blobUrl)URL.revokeObjectURL(blobUrl);d.remove()},{once:true});
    d.onkeydown=e=>{if(e.key==='Escape')e.stopPropagation()};
    d.onclick=async e=>{
      e.stopPropagation();
      if(e.target===d||e.target.closest('header button'))return d.close();
      const action=e.target.closest('[data-act]')?.dataset.act;
      if(!action)return;
      if(action==='copy')return fallback();
      try{
        if(action==='art'&&file)await navigator.share({files:[file],title:record.title});
        else await navigator.share({title:local?'Gigz':record.title,url});
      }catch(error){
        if(error.name==='AbortError')return;
        if(action==='art')message('Save the image to share it from Photos.');
        else await fallback();
      }
    };
    document.body.append(d);d.showModal();
    png(record,key,url).then(blob=>{
      if(!d.open)return;
      blobUrl=URL.createObjectURL(blob);
      const img=new Image();img.alt=record.title+' on ZayList · Scan to open';img.src=blobUrl;
      q('.zs-art').replaceChildren(img);
      const a=q('a');a.href=blobUrl;a.hidden=false;
      if(typeof File!=='undefined'){
        file=new File([blob],a.download,{type:blob.type});
        if(navigator.canShare?.({files:[file]}))q('[data-act=art]').hidden=false;
      }
    }).catch(()=>{q('.zs-art').hidden=true;message('Image unavailable. You can still share the link.')});
  }
  function unavailable(){
    const el=document.createElement('div');el.className='zs-error';el.role='status';
    el.textContent='This item is unavailable. Try again when you’re online.';
    (document.querySelector('dialog[open]')||document.body).append(el);
    setTimeout(()=>el.remove(),4200);
  }
  async function open(item){
    const {world,id}=item,key=world+'/'+id;
    try{
      const url=publicUrl(item);
      const safe=url&&(demo?await lookup(key):item);
      if(!safe?.title)return unavailable();
      sheet({...safe,world},key,url);
    }catch{unavailable()}
  }
  window.ZayShare={open};
  if(!demo)return;
  // Only Demo B uses public fixture IDs. The live app supplies real canonical links.
  const button=(world,id)=>Object.hasOwn(themes,world)&&/^[a-z0-9-]+$/.test(id)?
    '<button type="button" class="zs-trigger" data-zs="'+world+'/'+id+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M6 11H4v10h16V11h-2"/></svg> Share</button>':'';
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-zs]');if(!trigger)return;
    e.preventDefault();e.stopPropagation();const [world,id]=trigger.dataset.zs.split('/');open({world,id});
  },true);
  async function visit(key){
    if(!await lookup(key).catch(()=>null))return unavailable();
    const [world,id]=key.split('/');
    if(world==='needz')window.pendingNeedzProvider=id;
    window.__setWorld(world,true);window.__snapTo?.('full');
    if(world==='placez'){
      await window.PlacezDirectory.ready;
      if(!window.PlacezDirectory.places.some(p=>String(p.businessId)===id))return unavailable();
      window.PlacezDirectory.open(id);
    }
    if(world==='needz')window.dispatchEvent(new CustomEvent('needz-focus',{detail:{id}}));
    if(world==='gigz')window.DemoFlows.open('GigzPortfolio',{id});
    if(world==='glitz')window.GlitzMarket.openShared(id);
    if(world==='eventz')window.EventzRedesign.open(id);
    if(world==='outzide')window.OzDetails.open(id);
  }
  Object.assign(window.ZayShare,{visit,button,portfolio(p){
    sheet({world:'gigz',title:p.title,detail:[p.role,p.skills].filter(Boolean).join(' · '),image:p.photos[0]},'gigz',new URL('?world=gigz',home).href,true);
  }});
  const query=new URLSearchParams(location.search),key=query.get('shared');
  if(key&&!query.has('flow')&&!query.has('inviteAction'))document.addEventListener('DOMContentLoaded',async()=>{
    if(!await lookup(key).catch(()=>null))return unavailable();
    if(query.get('join')==='1'){
      history.replaceState(history.state,'','?shared='+key);
      window.DemoFlows.open('G01',{mode:'create',shared:key});
    }else visit(key);
  },{once:true});
})();
