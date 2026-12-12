/* ZayDark entry (Tucker, Dec 9 rev 2).
   How you show: Masked / Unmasked.
   Ghost = look around, not seen, no timer.
   Masked = anonymous: Your line (stats: gender, sexuality, height, body, stats, all
             self-described and optional, plus what you're open to) -> How long.
   Unmasked = on the map, the grid and swipe: Your profile, only if none is saved
             (photos, name, pronouns, gender, sexuality, height, body, stats, looking for
             (required), tags, about, one line; That's me; saved = skipped) -> How long.
   Then visible, the timer starts, the drawer rises one stop and the tabs appear
   (Looking, Grid, Chat, Host, Swipe) with none selected.
   Coming back while visible skips the flow and restarts the timer.
   Looking carries Masked / Unmask / Check in / Turn off. Nights filter at full open. */
(function(){
  var world=document.querySelector('.world[data-world="zaydark"]'); if(!world) return;
  var main=document.getElementById('zdMain'), setup=document.getElementById('zdSetup');
  if(!main||!setup) return;
  var st={}, liveUntil=0, hours='4';
  var store={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
  var WHERE={masked:[['map','Map'],['grid','Grid']],unmasked:[['map','Map'],['grid','Grid'],['swipes','Swipes'],['all','All']]};
  var NAME={ghost:'Ghost',masked:'Masked',unmasked:'Unmasked',anon:'Anonymous',map:'Map',grid:'Grid',swipes:'Swipes',all:'Map, grid & swipe','1':'1 hr','2':'2 hrs','4':'4 hrs','6am':'Til 6 AM'};

  function trail(){ var t=document.getElementById('zdTrail'); if(t) t.textContent=['show','where','time'].filter(function(k){return st[k];}).map(function(k){return NAME[st[k]];}).join('  ·  '); }
  function selectNone(){
    world.querySelectorAll('[data-zd-view]').forEach(function(x){ x.classList.remove('on'); });
    world.querySelectorAll('[data-zd-pane]').forEach(function(p){ p.hidden=true; });
  }
  const progress=document.createElement('div');
  progress.className='zd-progress';
  setup.prepend(progress);
  const line=setup.querySelector('[data-zd-step=line]');
  const photos=line.querySelector('.zd-photos');
  const profile=line.querySelector('.zd-profile');
  const handle=profile.querySelector('[data-zd-field=name]');
  handle.placeholder='@ ZayDark username';
  handle.maxLength=32;
  handle.autocomplete='off';
  profile.insertAdjacentHTML('afterbegin','<div class="profile-art midnight"></div>');
  line.querySelector('[data-zd-save-line]').textContent='Continue';
  const saved=new Map();
  const actor=()=>window.DemoFlows?.user()||'user';
  const grid=world.querySelector('[data-zd-pane=grid] .db-card');
  const fields=[...profile.querySelectorAll('[data-zd-field]')];
  const looks=[...line.querySelectorAll('[data-zd-lookfor] button')];
  const urls=new Map();
  function picture(slot,src){
    slot.style.backgroundImage=src?'url("'+src+'")':'';
    slot.classList.toggle('has',!!src);
  }
  photos.querySelectorAll('input').forEach((input,i)=>{
    input.accept='image/png,image/jpeg,image/webp';
    input.onchange=()=>{
      const file=input.files[0];if(!file)return;
      if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10485760){
        input.value='';error.textContent='Choose a JPG, PNG or WebP up to 10 MB.';return;
      }
      error.textContent='';
      const previous=urls.get(i);
      if(previous&&previous!==saved.get(actor())?.images[i])URL.revokeObjectURL(previous);
      urls.set(i,URL.createObjectURL(file));picture(input.parentNode,urls.get(i));
    };
  });
  const error=document.createElement('p');
  error.setAttribute('role','alert');error.className='profile-error';
  line.querySelector('[data-zd-save-line]').parentNode.before(error);
  function loadProfile(){
    const model=saved.get(actor());
    fields.forEach(f=>f.value=model?.data[f.dataset.zdField]||'');
    looks.forEach((b,i)=>b.classList.toggle('on',!!model?.looking[i]));
    urls.clear();
    photos.querySelectorAll('input').forEach((input,i)=>{
      input.value='';const src=model?.images[i];
      if(src)urls.set(i,src);
      picture(input.parentNode,src);
    });
  }
  function paintIdentity(){
    const me=liveUntil>Date.now()&&st.show==='unmasked'?saved.get(actor()):null;
    grid.querySelector('.t').textContent=me?'@'+me.data.name:'Anonymous';
    grid.querySelector('.m').textContent=me?'Unmasked':liveUntil>Date.now()?'Masked':'Ghost · Not visible';
    const av=grid.querySelector('.zd-av');
    av.textContent=me?.images[0]?'':'YOU';
    picture(av,me?.images[0]);
    grid.querySelector('.lf').hidden=!liveUntil||Date.now()>=liveUntil;
  }
  const descriptions={masked:'Use a line without your name or photos.',unmasked:'Show your profile on the map, grid and swipes.',ghost:'Browse without appearing to others.'};
  setup.querySelectorAll('[data-zd-pick=show]').forEach((b,i)=>{
    b.innerHTML='<i>0'+(i+1)+'</i><span>'+b.textContent+'<small>'+descriptions[b.dataset.val]+'</small></span><b>›</b>';
  });
  const back=document.createElement('button');
  back.type='button';back.className='zd-previous';back.textContent='‹ Back';
  setup.append(back);
  back.onclick=()=>{
    if(!setup.querySelector('[data-zd-step=time]').hidden)afterWhere(true);
    else reset();
  };
  function step(name){
    setup.querySelectorAll('[data-zd-step]').forEach(s=>s.hidden=s.dataset.zdStep!==name);
    const n=['show','line','time'].indexOf(name)+1;
    progress.innerHTML='<div><small>STEP '+n+' OF 3</small><strong>'+['Choose visibility',st.show==='masked'?'Your line':'Your profile','Set your timer'][n-1]+'</strong></div><span style="--done:'+((n-1)*120)+'deg">'+(n-1)+'/3</span>';
    back.hidden=n===1;
    error.textContent='';
    if(world.classList.contains('active')&&setup.getBoundingClientRect().top<65)setup.scrollIntoView({block:'start'});
  }
  document.addEventListener('demo:afterz-pov',()=>{
    liveUntil=0;reset();loadProfile();paintIdentity();
    setup.querySelectorAll('[data-zd-masked-only] input,[data-zd-field=line]').forEach(f=>f.value='');
  });
  function rise(){
    var cur=window.__stageName&&window.__stageName();
    var up={peek:'browse',hidden:'browse',browse:'tall',tall:'high',high:'high',full:'full'}[cur]||'high';
    if(window.__snapTo) window.__snapTo(up);
  }
  function endsAt(h){
    if(h==='6am'){ var d=new Date(); d.setHours(6,0,0,0); if(d<=new Date()) d.setDate(d.getDate()+1); return d.getTime(); }
    return Date.now()+parseFloat(h)*3600000;
  }
  function paintLive(){
    paintIdentity();syncCity();
    var box=document.getElementById('zdLive'), hc=document.getElementById('zdHiddenCard'), pres=document.getElementById('zdPresence');
    var on=liveUntil&&Date.now()<liveUntil, ghost=!on;
    if(box) box.hidden=false;           /* one control strip, live or ghost */
    if(hc) hc.hidden=true;              /* the old boxed hidden card is retired */
    if(box) box.classList.toggle('is-ghost',ghost);
    if(pres) pres.hidden=true; /* the old long presence card is replaced by the four controls */
    if(!box) return;
    if(ghost){
      box.querySelector('[data-zd-live-mode]').textContent='Ghost';
      box.querySelector('[data-zd-live-where]').textContent='Not seen';
      box.querySelectorAll('[data-zd-ctl]').forEach(function(b){ b.classList.remove('on'); });
      return;
    }
    box.querySelector('[data-zd-live-mode]').textContent=NAME[st.show||'masked'];
    box.querySelector('[data-zd-live-where]').textContent=NAME[st.show==='unmasked'?'all':'anon'];
    box.querySelectorAll('[data-zd-ctl]').forEach(function(b){
      var c=b.getAttribute('data-zd-ctl');
      b.classList.toggle('on',(c==='masked'&&st.show!=='unmasked')||(c==='unmask'&&st.show==='unmasked'));
    });
    tick();
  }
  function tick(){
    var el=document.querySelector('#zdLive [data-zd-live-left]'); if(!el) return;
    var ms=liveUntil-Date.now();
    if(ms<=0){ liveUntil=0; clearCity();paintLive(); return; }
    var h=Math.floor(ms/3600000), m=Math.floor(ms%3600000/60000), s=Math.floor(ms%60000/1000);
    el.textContent=h+':'+(m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  }
  setInterval(tick,1000);
  function goLive(){ liveUntil=endsAt(hours); paintLive(); }
  function reveal(){ main.classList.remove('zd-pre'); selectNone(); setTimeout(rise,120); }
  function reset(){
    st={}; trail(); main.classList.add('zd-pre'); selectNone(); step('show');
    setup.querySelectorAll('.on').forEach(function(b){ b.classList.remove('on'); });
  }
  function enter(){
    if(liveUntil && Date.now()<liveUntil){ liveUntil=endsAt(hours); paintLive(); main.classList.remove('zd-pre'); return; }
    reset();
  }
  function afterWhere(edit=false){
    if(st.show==='unmasked' && !edit && saved.has(actor())) { step('time'); return; }
    if(st.show==='unmasked')loadProfile();
    var un=st.show==='unmasked';
    setup.querySelectorAll('[data-zd-unmasked-only]').forEach(function(x){ x.hidden=!un; });
    setup.querySelectorAll('[data-zd-masked-only]').forEach(function(x){ x.hidden=un; });
    var tt=setup.querySelector('[data-zd-step="line"] .zd-step-t'); if(tt) tt.textContent=un?'Choose your alias':'What are you open to?';
    setup.querySelector('[data-zd-line-note]').textContent=un?'Separate from Glitz and your main profile. Photos are optional and last for this visit.':'Skip any details you prefer to leave out.';
    /* masked stats come back prefilled from last time */
    if(!un) setup.querySelectorAll('[data-zd-masked-only] [data-zd-field]').forEach(function(f){ var v=store.get('zd.masked.'+actor()+'.'+f.getAttribute('data-zd-field')); if(v&&!f.value) f.value=v; });
    step('line');
  }

  world.addEventListener('click',function(e){
    var p=e.target.closest('[data-zd-pick]');
    if(p){
      var k=p.getAttribute('data-zd-pick'), v=p.getAttribute('data-val');
      p.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b===p); });
      st[k]=v; trail();
      setTimeout(function(){
        if(k==='show'){
          if(v==='ghost'){ liveUntil=0; paintLive(); reveal(); return; } /* ghost: look around, not seen */
          st.where = v==='unmasked' ? 'all' : 'anon'; trail(); afterWhere();
        }
        else if(k==='time'){ hours=v; goLive(); reveal(); }
      },240);
      return;
    }
    var lf=e.target.closest('[data-zd-lookfor] button');
    if(lf){ lf.classList.toggle('on'); return; }
    if(e.target.closest('[data-zd-save-line]')){
      if(st.show==='unmasked'){
        handle.value=handle.value.trim().replace(/^@/,'');
        if(!handle.value){error.textContent='Choose a ZayDark username.';handle.focus();return}
        /* a profile goes live with what they're looking for picked */
        if(!setup.querySelector('[data-zd-lookfor] button.on')){
          error.textContent='Choose at least one thing you’re looking for.';
          var box=setup.querySelector('[data-zd-lookfor]'); box.classList.add('need');
          setTimeout(function(){ box.classList.remove('need'); },1400); return;
        }
        saved.set(actor(),{images:Object.fromEntries(urls),data:Object.fromEntries(fields.map(f=>[f.dataset.zdField,f.value.trim()])),looking:looks.map(b=>b.classList.contains('on'))});
      }
      else setup.querySelectorAll('[data-zd-masked-only] [data-zd-field]').forEach(function(f){ store.set('zd.masked.'+actor()+'.'+f.getAttribute('data-zd-field'),f.value.trim()); });
      step('time'); return;
    }
    var c=e.target.closest('[data-zd-ctl]');
    if(c){
      var a=c.getAttribute('data-zd-ctl');
      var live=liveUntil&&Date.now()<liveUntil;
      if((a==='masked'||a==='unmask') && !live){   /* from ghost: step in, starting at your line */
        st={show:a==='masked'?'masked':'unmasked'}; st.where=st.show==='unmasked'?'all':'anon';
        main.classList.add('zd-pre'); selectNone(); trail(); afterWhere(); return;
      }
      if(a==='masked'){ st.show='masked'; st.where='anon'; paintLive(); }
      else if(a==='unmask'){
        st.show='unmasked'; st.where='all';
        if(saved.has(actor()))paintLive();
        else {liveUntil=0;main.classList.add('zd-pre');selectNone();trail();afterWhere()}
      }
      else if(a==='checkin'){ var ci=world.querySelector('[data-zd-checkin]'); if(ci) ci.click(); }
      else if(a==='off'){ liveUntil=0; paintLive(); } /* turn off = ghost */
      return;
    }
    var f=e.target.closest('[data-zd-nights]');
    if(f){
      var want=f.getAttribute('data-zd-nights');
      f.parentNode.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b===f); });
      world.querySelectorAll('[data-zd-night]').forEach(function(r){ r.hidden=!(want==='all'||r.getAttribute('data-zd-night')===want); });
    }
  });

  const edit=document.createElement('button');
  edit.type='button';edit.className='zd-previous';edit.textContent='Edit ZayDark profile';
  grid.after(edit);
  edit.onclick=()=>{liveUntil=0;st={show:'unmasked',where:'all'};main.classList.add('zd-pre');selectNone();trail();afterWhere(true)};
  // City Chat only exists during a visible ZayDark session, outside Inbox.
  const launcher=document.createElement('button');
  launcher.className='zd-map-chat';launcher.type='button';launcher.textContent='City Chat';
  launcher.hidden=true;
  const city=document.createElement('dialog');
  city.className='zd-city';city.setAttribute('aria-label','Portland City Chat');
  city.innerHTML='<header><div><b>City Chat</b><small>Portland · Local demo</small></div><button aria-label="Close City Chat">×</button></header><section role="log" aria-live="polite"></section><form><input required maxlength="500" autocomplete="off" placeholder="Write to Portland…" aria-label="City message"><button aria-label="Send city message">↑</button></form>';
  document.getElementById('app').append(launcher,city);
  const cityLink=world.querySelector('[data-city-chat]');
  const log=city.querySelector('section'), composer=city.querySelector('input');
  const cityAllowed=()=>world.classList.contains('active')&&!main.hidden&&!main.classList.contains('zd-pre')&&liveUntil>Date.now()&&['masked','unmasked'].includes(st.show);
  function clearCity(){
    city.close();composer.value='';
    log.innerHTML='<div><strong>What’s going on tonight?</strong><p>Start the conversation in Portland. Messages stay in this demo while you’re visible.</p></div>';
  }
  clearCity();
  function syncCity(){
    const visible=cityAllowed();
    launcher.hidden=!visible||!['peek','browse','hidden'].includes(window.__stageName?.());
    cityLink.disabled=!visible;
    cityLink.querySelector('.m').textContent=visible?'Open on the map':'Go visible to join City Chat';
    if(!visible&&city.open)city.close();
    if(!liveUntil&&log.querySelector('article'))clearCity();
  }
  launcher.onclick=cityLink.onclick=()=>{
    if(!cityAllowed())return;
    window.__snapTo?.('browse');
    city.showModal();city.querySelector('button').focus();
    log.scrollTop=log.scrollHeight;
  };
  city.querySelector('header button').onclick=()=>city.close();
  city.onclick=e=>{if(e.target===city)city.close()};
  city.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    if(!cityAllowed()){clearCity();return}
    const text=composer.value.trim();if(!text)return;
    log.querySelector(':scope>div')?.remove();
    const node=document.createElement('article');
    const name=st.show==='unmasked'?saved.get(actor())?.data.name:null;
    node.innerHTML='<b></b><time></time><p></p>';
    node.querySelector('b').textContent=name?'@'+name:'Masked';
    node.querySelector('time').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
    node.querySelector('p').textContent=text;
    log.append(node);log.scrollTop=log.scrollHeight;composer.value='';composer.focus();
  };
  document.addEventListener('demo:afterz-pov',clearCity);
  document.addEventListener('click',e=>{
    if(e.target.closest('#zdHideMe,#zdQuickHide')){liveUntil=0;paintLive()}
  });
  new MutationObserver(syncCity).observe(world,{attributes:true,attributeFilter:['class']});
  new MutationObserver(syncCity).observe(main,{attributes:true,attributeFilter:['class','hidden']});
  setInterval(syncCity,500);
  syncCity();
  var was=false;
  new MutationObserver(function(){ var on=world.classList.contains('active'); if(on&&!was) enter(); was=on; })
    .observe(world,{attributes:true,attributeFilter:['class']});
  reset();
  if(world.classList.contains('active')) was=true;
})();
