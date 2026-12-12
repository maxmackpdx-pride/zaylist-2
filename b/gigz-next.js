/* Gigz shares the Glitz card, community listings, member identities and Inbox.
   The portfolio drawer adds photos without forking the G20 application flow. */
(() => {
  'use strict';
  const room=document.querySelector('.world[data-world="gigz"]'), api=window.DemoFlows;
  if(!room || !api || !window.GlitzBrowse) return;
  const {icons,heartSvg,productTemplate,esc:h}=GlitzBrowse;
  const root=document.createElement('section');
  root.className='gn gm-workspace';
  const original=[...room.children], q=(s,el=root)=>el.querySelector(s);
  const portals=['landingGigPosts','landingTalentPosts'].map(id=>document.getElementById(id)).filter(Boolean);
  room.prepend(root);
  const days90=90*86400000;
  let current,mode='talent',query='',owner,showAdd=false;
  const samples=[
    ['river','River','DJ','House · Disco','Fri & Sat','From $300','dj','Deep house and vocal disco. Openers through last call.','talent'],
    ['remy-cole','Remy Cole','Photo & video','Nightlife · Portraits','Nights','$120/hr','camera','Low light, fast crowds and backstage portraits. 22 gigs completed.','talent'],
    ['jules-vega','Jules Vega','Illustration','Posters · Identity','Weekends','From $180','artist','Flyers, custom lettering and press-ready artwork. 14 gigs completed.','talent'],
    ['alex-v','Alex V','Performance','Dance · Hosting','Weekends','By quote','stage','Live sets, crowd work and hosting for club nights.','guest'],
  ].map(([id,title,role,skills,schedule,pay,file,description,owner])=>({
    id:'gig-room-'+id,title,role,skills,schedule,pay,description,owner,area:'Portland',photos:['./gigz-'+file+'.webp'],
    flow:'G20',kind:'Available',status:'Available'
  }));
  const jobs=[...room.querySelectorAll('[data-seg-pane=work] [data-expand]')].map(n=>({
    id:n.dataset.communityRecord,flow:'G20',description:q('.xbody p',n)?.textContent,status:'Available',area:'Portland',title:q('.road-kind,.t',n).textContent,role:q('.lf,.m',n)?.textContent,
    schedule:q('.road-when',n)?.textContent||'Freelance',pay:q('.price-pill',n)?.textContent,kind:'Hiring',owner:'promoter'
  }));
  const btn=(key,label,cls='')=>'<button type="button" data-gn="'+key+'" class="'+cls+'">'+label+'</button>';
  const active=p=>!p.assigned&&!['Closed','Withdrawn','Expired','Filled'].includes(p.status)&&(!p.expires||p.expires>=new Date().toLocaleDateString('sv-SE'));
  const community=()=>current.data.community;
  const saved=()=>community().bookmarks[api.user()] ||= [];
  const mine=()=>community().posts.find(p=>p.flow==='G20'&&p.gigProfile&&p.owner===api.user());
  const canPromote=()=>api.role()==='talent';
  const nextDate=()=>Number(community().gigAds[api.user()]||0)+days90;
  const stamp=ts=>new Date(ts).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
  const label=()=>nextDate()>Date.now()?'Next flyer · '+stamp(nextDate()):'Post to Flyer Wall';
  const toast=title=>window.GovToast?.show({title});
  function cards(){
    const all=community().posts.filter(p=>p.flow==='G20');
    const base=[...samples,...jobs].map(p=>({...p,...all.find(a=>a.id===p.id)}));
    const users=all.filter(p=>!base.some(x=>x.id===p.id));
    return [...users.filter(p=>p.gigProfile),...base,...users.filter(p=>!p.gigProfile)].filter(active);
  }
  function ensure(p){
    let post=community().posts.find(x=>x.id===p.id);
    if(!post){
      post={...p,created:new Date().toLocaleDateString('sv-SE')};community().posts.push(post);
    }
    return post;
  }
  function signIn(){if(api.role()!=='visitor')return true;api.open('G01',{mode:'signin'});return false}
  function save(p){
    if(!signIn())return;
    ensure(p);
    const list=saved(),i=list.indexOf(p.id);
    if(i>=0)list.splice(i,1);else list.push(p.id);
    current.save();paintList();
    toast(i<0?'Saved to your Deck':'Removed from your Deck');
  }
  function heart(p){
    const on=saved().includes(p.id);
    return '<button type="button" class="gm-save evc-heart" data-save-gig="'+h(p.id)+'" aria-pressed="'+on+'" aria-label="'+(on?'Unsave ':'Save ')+h(p.title)+'"><span class="evc-heart-disc">'+heartSvg()+'</span></button>';
  }
  function product(p,i){
    const it={...p,src:p.photos[0],alt:p.title+', '+p.role,priceHtml:'<b class="gm-price">'+h(p.pay)+'</b>'};
    return productTemplate(it,i,p.role,p.skills||p.description,p.schedule,'',heart(p),'');
  }
  function row(p){
    return '<article class="gn-job"><button data-gn-open="'+h(p.id)+'"><small>'+h(p.schedule||p.area||'Portland')+'</small><strong>'+h(p.title.replace(/^Shift · /,''))+'</strong><span>'+h(p.pay||p.role||p.kind)+'</span></button>'+heart(p)+'</article>';
  }
  function open(p){
    if(!p)return;
    if(!p.photos?.length)return api.open('G20',{id:p.id});
    api.open('GigzPortfolio',{id:p.id});
  }
  function paintList(){
    const match=cards().filter(p=>(mode==='saved'?saved().includes(p.id):mode==='work'?p.kind==='Hiring':p.kind==='Available')&&
      [p.title,p.role,p.schedule,p.skills,p.description,p.pay,p.area].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
    const photos=match.filter(p=>p.photos?.length),rows=match.filter(p=>!p.photos?.length);
    q('.gn-list').innerHTML=(photos.length?'<div class="gm-product-grid">'+photos.map(product).join('')+'</div>':'')+
      rows.map(row).join('')+(!match.length?'<p class="gn-empty">'+(query?'No matches. Try a different skill or day.':'Heart a card to save it here.')+'</p>':'');
    q('.gn-list').querySelectorAll('img').forEach(img=>img.onerror=()=>img.parentElement.classList.add('gm-miss'));
  }
  function render(c){
    if(owner!==c.user){owner=c.user;showAdd=false;query='';mode='talent'}
    current=c;
    const s=c.data.community||={};s.posts||=[];s.bookmarks||={};s.gigAds||={};
    const opts=[['talent','Talent'],['work','Find work'],['saved','Saved']];
    root.innerHTML='<nav class="gn-tabs" aria-label="Gigz">'+opts.map(([id,label])=>'<button data-gn="'+id+'" aria-pressed="'+(mode===id)+'">'+label+'</button>').join('')+
      '<button class="gn-add" data-gn="add" aria-expanded="'+showAdd+'">'+icons.plus+'Add</button></nav>'+
      '<div class="gn-actions" '+(showAdd?'':'hidden')+'>'+btn('edit',mine()?'Edit my card':'Create talent card')+btn('job','Post a gig')+
      (canPromote()?btn('wall',label(),'gn-highlight'):'')+'</div>'+
      '<label class="gn-search">'+icons.search+'<input type="search" aria-label="Search Gigz" placeholder="'+(mode==='work'?'Role, pay or day':'Name, skill or availability')+'" value="'+h(query)+'"></label>'+
      '<div class="gn-list"></div><div class="gn-secondary"></div>'+
      '<div class="gn-links">'+btn('board','Gigz board '+icons.arrow)+btn('assign','Assignments '+icons.arrow)+btn('inbox','Messages '+icons.arrow)+btn('alerts','Notifications '+icons.arrow)+'</div>';
    for(const target of portals){
      target.hidden=target.id==='landingGigPosts'?mode!=='work':mode!=='talent';
      q('.gn-secondary').append(target);
    }
    if(mode==='talent'){
      const list=original.find(n=>n.dataset.segPane==='talent');
      if(list){
        const trades=document.createElement('details');trades.innerHTML='<summary>Services from Placez</summary>';
        list.querySelectorAll('.row-card').forEach(el=>trades.append(el.cloneNode(true)));
        q('.gn-secondary').append(trades);
      }
    }
    q('input').oninput=e=>{query=e.target.value;paintList()};
    paintList();paintWall();
  }
  root.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const k=b.dataset.gn;
    if(k==='add'){
      showAdd=!showAdd;b.setAttribute('aria-expanded',String(showAdd));q('.gn-actions').hidden=!showAdd;return;
    }
    if(['talent','work','saved'].includes(k)){
      mode=k;query='';showAdd=false;render(current);q('[data-gn="'+k+'"]').focus({preventScroll:true});return;
    }
    if(k==='edit'||k==='wall'){if(signIn())api.open('GigzPortfolio',{view:k});return}
    if(k==='job'){if(signIn()){mode='work';query='';showAdd=false;api.open('G20',{view:'compose',kind:'Hiring'})}return}
    if(k==='board')return api.open('G20');
    if(k==='assign')return api.open('G20',{view:'assignments'});
    if(k==='inbox'||k==='alerts')return api.openRoomInbox(k==='inbox'?'msg':'notif');
    const id=b.dataset.value||b.dataset.saveGig||b.dataset.gnOpen;
    if(id){
      const p=cards().find(p=>p.id===id);if(!p)return;
      if(b.dataset.saveGig){save(p);q('[data-save-gig="'+CSS.escape(id)+'"]')?.focus({preventScroll:true})}
      else open(p);
    }
  };
  async function compress(file){
    const img=await createImageBitmap(file);
    try{
      const canvas=document.createElement('canvas'),k=Math.min(1,950/Math.max(img.width,img.height));
      canvas.width=Math.max(1,Math.round(k*img.width));canvas.height=Math.max(1,Math.round(k*img.height));
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      return canvas.toDataURL('image/jpeg',.82);
    }finally{img.close()}
  }
  function show(c,params){
    for(const k of Object.keys(c.params))delete c.params[k];
    Object.assign(c.params,params);c.refresh();
    c.root.closest('dialog')?.querySelector('.flow-scroll')?.scrollTo(0,0);
  }
  function editor(c){
    const old=mine(),photos=[...(old?.photos||[])];
    const user=c.data.memberEvents?.people?.[c.user];
    c.root.innerHTML='<form class="gn-editor"><div class="gn-photos"></div>'+
      '<label class="gn-file">+ Add photos <small>4 max · First is the cover</small><input type="file" accept="image/*" multiple></label>'+
      [['title','Name',old?.title||user?.name||(c.user==='talent'?'River':''),'Stage or business name',44],
       ['role','What you do',old?.role,'DJ, photographer, host',36],
       ['skills','Skills',old?.skills,'Vinyl, house, disco',82],
       ['schedule','Availability',old?.schedule,'Fri & Sat',55],
       ['pay','Rate',old?.pay,'$90/hr or by quote',36]].map(([name,title,value,example,n])=>'<label>'+title+'<input required maxlength="'+n+'" name="'+name+'" value="'+h(value||'')+'" placeholder="'+example+'"></label>').join('')+
      '<label>About your work <small>Optional</small><textarea maxlength="350" name="description">'+h(old?.description||'')+'</textarea></label>'+
      '<label class="gn-agree"><input type="checkbox" required> My photos are mine to share and PG-13.</label><span role="alert"></span>'+
      '<button class="gn-cta">'+(c.params.toWall?'Preview my flyer':'Save talent card')+'</button></form>';
    const form=q('form',c.root),input=q('[type=file]',form),output=q('[role=alert]',form),submit=q('.gn-cta',form);
    const thumbs=q('.gn-photos',form);
    const paint=()=>{
      thumbs.innerHTML=photos.map((src,i)=>'<div><button type="button" data-cover="'+i+'" aria-label="Use photo '+(i+1)+' as cover"><img alt="" src="'+h(src)+'"></button><button type="button" data-drop="'+i+'" aria-label="Remove photo '+(i+1)+'">×</button></div>').join('');
      q('.gn-file',form).hidden=photos.length>=4;
    };
    paint();
    thumbs.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.cover)photos.unshift(...photos.splice(+b.dataset.cover,1));
      if(b.dataset.drop)photos.splice(+b.dataset.drop,1);
      form.dispatchEvent(new Event('change',{bubbles:true}));paint();
    };
    input.onchange=async()=>{
      submit.disabled=input.disabled=true;output.textContent='Preparing photos…';
      try{
        const capacity=4-photos.length;
        for(const file of [...input.files].slice(0,capacity))photos.push(await compress(file));
        output.textContent=input.files.length>capacity?'Only four photos fit.':'';
      }catch{output.textContent='Use a readable photo, such as a JPEG.'}
      finally{input.value='';input.disabled=submit.disabled=false;paint()}
    };
    form.onsubmit=e=>{
      e.preventDefault();if(api.user()!==c.user||submit.disabled)return;
      if(!photos.length){output.textContent='Add a cover photo.';input.focus();return}
      const fields=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
      if(Object.entries(fields).some(([k,v])=>!v&&k!=='description')){output.textContent='Complete the required fields.';return}
      const post={...old,...fields,id:old?.id||crypto.randomUUID(),owner:c.user,flow:'G20',kind:'Available',status:'Available',created:old?.created||new Date().toLocaleDateString('sv-SE'),area:'Portland',gigProfile:true,photos};
      delete post.expires;
      const posts=community().posts,index=posts.indexOf(old);
      if(old)posts[index]=post;else posts.unshift(post);
      if(!c.save()){
        if(old)posts[index]=old;else posts.shift();
        output.textContent='Could not save. Try fewer photos or free up browser storage.';return;
      }
      mode='talent';query='';showAdd=false;
      show(c,c.params.toWall?{view:'wall'}:{id:post.id});
    };
  }
  function paintWall(){
    const slot=q('#flyerwall .fw-grid',document);if(!slot)return;
    let poster=q('.gn-poster',slot);
    const p=community().posts.find(p=>p.gigProfile&&active(p)&&Number(community().gigAds[p.owner]||0)+days90>Date.now());
    if(!p){
      if(poster)poster.replaceWith(wallBlank);return;
    }
    if(!poster&&wallBlank?.isConnected){
      poster=document.createElement('button');poster.className='gn-poster';wallBlank.replaceWith(poster);
    }
    if(!poster)return;
    poster.innerHTML='<img alt="" src="'+h(p.photos[0])+'"><span><small>GIGZ / '+h(p.role)+'</small><b>'+h(p.title)+'</b></span>';
    poster.onclick=()=>open(p);
  }
  const wallBlank=q('#flyerwall .fw-grid .fx-blank',document);
  function profile(c,p,wall){
    const own=p.owner===c.user;
    const published=samples.some(sample=>sample.id===p.id);
    const ownerCard=own&&p.gigProfile&&mine()?.id===p.id;
    const photos=p.photos.map((src,i)=>'<img alt="'+h(p.title)+' · '+(i+1)+'" src="'+h(src)+'">').join('');
    const blocked=nextDate()>Date.now();
    c.root.innerHTML='<div class="gn-detail"><div class="gn-carousel">'+photos+'</div><b>'+h(p.role)+' · '+h(p.pay)+'</b><p>'+h(p.skills)+'</p><p>'+h(p.schedule)+' · '+h(p.area)+'</p>'+
      (p.description?'<p>'+h(p.description)+'</p>':'')+
      (wall?'<p>One flyer every 90 days. Visible in this demo on this device.</p>':'')+
      (wall&&blocked?'<strong>'+label()+'</strong>'+btn('view','View on Flyer Wall','gn-cta'):wall?btn('publish','Post to Flyer Wall','gn-cta'):'')+
      (!own?btn('message','Message '+h(p.title),'gn-cta'):p.gigProfile?btn('edit','Edit profile',wall?'':'gn-cta'):'')+
      (!wall&&own&&p.gigProfile&&canPromote()?btn('wall',label()):'')+
      (!wall?btn('manage',own?'Manage listing':'Listing & report'):'')+
      (published?window.ZayShare.button('gigz',p.id):ownerCard?btn('portfolio','Share my card','zs-trigger'):'')+'</div>';
    c.root.onclick=e=>{
      const k=e.target.closest('[data-gn]')?.dataset.gn;
      if(!k||c.user!==api.user())return;
      if(k==='portfolio'&&ownerCard)return window.ZayShare.portfolio(p);
      if(k==='edit')return api.open('GigzPortfolio',{view:'edit',toWall:wall});
      if(k==='wall')return api.open('GigzPortfolio',{view:'wall'});
      if(k==='publish'&&wall&&canPromote()&&own&&mine()?.id===p.id&&nextDate()<=Date.now()){
        const ads=community().gigAds,prev=ads[c.user];ads[c.user]=Date.now();
        if(!c.save()){ads[c.user]=prev;return}
        paintWall();show(c,{view:'wall'});toast('Your flyer is up.');
        return;
      }
      if(k==='view'){
        const dialog=c.root.closest('dialog');
        dialog.addEventListener('close',()=>{
          if(!document.getElementById('flyerwall').classList.contains('open'))document.getElementById('ticketBtn').click();
          q('#flyerwall .gn-poster',document)?.scrollIntoView({block:'center'});
        },{once:true});
        return c.close();
      }
      if(k==='manage'){ensure(p);c.save();return api.open('G20',{id:p.id})}
      if(k==='message'&&!own&&signIn()){
        const post=ensure(p);post.contacts||=[];
        if(!post.contacts.includes(c.user))post.contacts.push(c.user);
        c.save();
        api.open('G05',{thread:'post:'+p.id+':'+c.user,title:p.title,source:{id:'G20',params:{id:p.id}},participants:[c.user,p.owner]});
      }
    };
  }
  api.register('GigzPortfolio',{title:'Talent card',render(c){
    if(c.root===root){render(c);return}
    const wall=c.params.view==='wall',edit=c.params.view==='edit';
    const p=wall?mine():cards().find(x=>x.id===c.params.id);
    const dialog=c.root.closest('dialog');
    q('[data-flow-world]',dialog).textContent='Gigz · Demo B';dialog.style.setProperty('--flow-accent','#b591ff');
    q('h1',dialog).textContent=wall?'Flyer Wall':edit?'Your talent card':p?.title||'Talent';
    if((edit||wall)&&c.role==='visitor'||wall&&!canPromote()){c.root.textContent='Sign in with a talent profile.';return}
    if(edit||wall&&(!p||!active(p))){if(wall)c.params.toWall=true;return editor(c)}
    if(!p?.photos?.length){c.root.textContent='Listing unavailable.';return}
    profile(c,p,wall);
  }});
  api.openInline('GigzPortfolio',{},root);
  original.forEach(n=>n.classList.add('gn-legacy'));
  window.addEventListener('storage',e=>{if(e.key==='zaylist.demo-b.flows.v1')api.openInline('GigzPortfolio',{},root)});
  window.GigzNext={deck:()=>cards().filter(p=>saved().includes(p.id)).map(p=>({title:p.title,meta:p.role||p.pay,src:p.photos?.[0],open:()=>open(p)}))};
})();
