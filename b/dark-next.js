/* ZayDark. Only coarse, synthetic locations ever reach the renderer.
   Visibility, draft photos, deck and City Chat stay in this visit. */
(() => {
  const main=document.getElementById('zdMain');
  if(!main)return;
  const world=main.closest('.world'),app=document.getElementById('app'),map=document.getElementById('liveMap');
  const $=s=>main.querySelector(s), $all=s=>Array.from(main.querySelectorAll(s));
  const {esc,icons,heartSvg}=window.GlitzBrowse;
  const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
  const radio=svg('M8 7a7 7 0 0 0 0 10M16 7a7 7 0 0 1 0 10M5 4a11 11 0 0 0 0 16M19 4a11 11 0 0 1 0 16M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0');
  const chat=svg('M4 18a9 9 0 1 1 5 2L3 22Z M8 10h8 M8 14h5');
  const filterIcon=svg('M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0');
  const maskIcon=svg('M2 6Q12 10 22 6L21 14Q19 21 12 16Q5 21 3 14Z M6 11l3 1m6 0 3-1');
  const hero=svg('M4 21v-2a8 6 0 0 1 16 0v2 M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0');
  const cross=svg('M6 6l12 12 M18 6 6 18');
  const btn=(key,label,cls='')=>'<button type="button" class="dn-btn '+cls+'" data-dn="'+key+'">'+label+'</button>';
  const row=(key,label,desc,ico='')=>btn(key,ico+'<span><b>'+label+'</b><small>'+desc+'</small></span>'+icons.arrow,'dn-row');
  const fields=main.querySelector('[data-zd-step=line]'), events=$('#zdEvents'), rules=$('[data-zd-pane=rooms] .db-card p');
  const roomsNote=rules.innerHTML;
  const people=[
    ['Rook',32,.4,1,'Hookup','Hosting','A good kiss beats a good opener.',-18,9,true],
    ['Masked',35,.6,0,'Chat','Mobile','Say hi first. Into late walks.',-6,-10],
    ['Jet',39,.9,2,'Dates','Mobile','Coffee now, dance floor later.',9,16,false,true],
    ['Miles',34,1.3,3,'Friends','Hosting','New to town. Show me your spot.',-27,-10],
    ['Masked',41,1.7,0,'Hookup','Hosting','Gear night. Room for one.',28,2],
    ['Saint',30,2.1,4,'Hookup','Mobile','One drink, then see where it goes.',15,-16,true],
    ['Masked',36,3.5,0,'Buddy','Mobile','Looking for a gym buddy.',-3,23],
    ['Masked',37,4.9,0,'Dates','Mobile','Dinner for two?',-34,21]
  ].map(([name,age,mi,photo,intent,where,line,x,y,match,known],i)=>({id:'pdxd'+i,name,age,mi,photo,intent,where,line,coord:[-122.6757+x/1000,45.5241+y/1000],match,known}));
  const byId=id=>people.find(p=>p.id===id);
  const portrait=p=>p.photo?'<img draggable="false" src="./dark-'+p.photo+'.webp" alt="">':maskIcon;
  const profiles=new Map();
  const fresh=()=>({data:{},photos:{},interests:[],blocks:new Set(people.filter(p=>window.WorldInbox?.isBlocked?.(p.id)).map(p=>p.id)),likes:new Set(),passes:new Set(),matches:new Set(),rooms:[],bonus:0,earned:new Set()});
  const actor=()=>window.DemoFlows?.user()||'guest';
  function account(){if(!profiles.has(actor()))profiles.set(actor(),fresh());return profiles.get(actor())}
  const defaults=()=>({range:5,intent:'Any',where:'Any',photos:false});
  let filters=defaults(),me=account(),until=0,mode='ghost',view='map',draft='',uploads={},opened='',target='',message='',drag;
  const on=()=>world.classList.contains('active')&&!main.hidden;
  const visible=()=>until>Date.now()&&mode!=='ghost';
  const canSwipe=()=>visible()&&mode==='unmasked';
  // A private profile invitation can only start from the current live identity.
  window.ZLDarkShare=()=>me===account()&&canSwipe()&&me.consent&&me.data.name
    ? {alias:me.data.name,interests:[...me.interests],line:me.data.unmaskedLine||"",until} : null;
  const nearby=()=>people.filter(p=>!me.blocks.has(p.id)&&p.mi<=filters.range&&(!filters.photos||p.photo)&&['Any',p.where].includes(filters.where)&&['Any',p.intent].includes(filters.intent));
  const queue=()=>nearby().filter(p=>p.photo&&!me.likes.has(p.id)&&!me.passes.has(p.id));
  const snap=stage=>{window.__snapTo?.(stage);document.getElementById('sheetScroll').scrollTop=0};
  main.innerHTML='<section id="dnHome"><div id="dnStatus"></div><nav class="dn-nav" aria-label="ZayDark">'+
    [['map','Map'],['grid','Grid'],['swipe','Swipe'],['nights','Nights'],['rooms','Inbox']].map(([id,text])=>btn(id,text)).join('')+'</nav><div id="dnBody"></div></section><section id="dnEdit" hidden><header>'+btn('back',icons.back+' Back')+'<strong></strong></header><div id="dnChoice"></div></section>';
  $('#dnEdit').append(fields);fields.hidden=true;
  fields.querySelector('.zd-step-t').remove();
  const optional=document.createElement('details');
  optional.innerHTML='<summary>More about me</summary>';
  optional.append($('.zd-profile .zd-stats'),$('[data-zd-field=tags]'),$('[data-zd-field=about]'));
  $('.zd-profile').append(optional);
  optional.before($('.zd-photos'));
  fields.querySelector('[data-zd-field=name]').placeholder='@ ZayDark alias';
  fields.querySelector('[data-zd-field=name]').maxLength=32;
  fields.querySelector('.zd-lab').textContent='Open to';
  fields.querySelector('[data-zd-save-line]').textContent='Set my timer';
  fields.querySelector('[data-zd-save-line]').dataset.dn='next';
  fields.querySelectorAll('input[type=file]').forEach((f,i)=>{
    f.accept='image/png,image/jpeg,image/webp';
    f.onchange=()=>{
      const file=f.files[0];if(!file)return;
      if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10485760){f.value='';return error('Choose a JPG, PNG or WebP under 10 MB.')}
      if(uploads[i]&&uploads[i]!==me.photos[i])URL.revokeObjectURL(uploads[i]);
      uploads[i]=URL.createObjectURL(file);picture(f,uploads[i]);error('');
    };
  });
  const err=document.createElement('p');err.setAttribute('role','alert');fields.append(err);
  function error(s){err.textContent=s;if(s)err.scrollIntoView({block:'nearest'})}
  function picture(f,url){f.parentNode.style.backgroundImage=url?'url("'+url+'")':'';f.parentNode.classList.toggle('has',!!url)}
  function setup(phase){
    $('#dnHome').hidden=!!phase;$('#dnEdit').hidden=!phase;
    fields.hidden=phase!=='profile';error('');
    if(!phase){render();return}
    snap('full');
    $('#dnEdit strong').textContent=({choose:'Go live',profile:draft==='masked'?'Your line':'Your profile',time:'How long?',filter:'Filters',manage:'On air'})[phase];
    const slot=$('#dnChoice');slot.dataset.phase=phase;
    if(phase==='choose'){
      slot.innerHTML='<p>18+ · Only approximate distances show.</p>'+
        row('unmasked','Unmasked','Your ZayDark profile, map and swipe',hero)+
        row('masked','Masked','Your line only. No name or photos.',maskIcon)+
        row(visible()?'stop':'back','Ghost','Browse without being seen',icons.pin);
    } else if(phase==='manage'){
      slot.innerHTML=(mode==='masked'?'<p>Masked · '+esc(me.data.maskedLine||'No public line')+'</p>':'<div class="dn-self">'+(me.photos[0]?'<img src="'+esc(me.photos[0])+'" alt="">':'')+'<span><b>@'+esc(me.data.name)+'</b><small>'+esc(me.interests.join(' · '))+'</small></span></div>')+
        row('stop','Go dark','Hide immediately and leave City Chat',cross)+row('choose','Change visibility','Switch identity or set a new timer',radio)+(mode==='masked'?row('masked','Edit your line','Your name and photos stay private',maskIcon):row('edit','Edit profile','Separate from your main account',hero));
    } else if(phase==='profile'){
      slot.innerHTML='';
      const un=draft==='unmasked';
      $('[data-zd-unmasked-only]').hidden=!un;$('[data-zd-masked-only]').hidden=un;
      $('[data-zd-line-note]').textContent=un?'Your alias and interests are required. Photos last this visit.':'One line or a few details. All optional.';
      $all('[data-zd-field]').forEach(f=>{f.value=me.data[f.dataset.zdField==='line'?draft+'Line':f.dataset.zdField]||''});
      $all('[data-zd-lookfor] button').forEach(b=>{b.classList.toggle('on',me.interests.includes(b.textContent));b.setAttribute('aria-pressed',b.classList.contains('on'))});
      uploads={...me.photos};
      $all('[data-zd-photo]').forEach((f,i)=>{f.value='';picture(f,uploads[i])});
    } else if(phase==='time'){
      slot.innerHTML='<p>Go live as <b>'+(draft==='masked'?'Masked':'@'+esc(me.data.name))+'</b></p>'+
      (me.consent?'':'<label class="dn-confirm"><input type="checkbox" id="dnConsent"> I’m 18+ and I agree to adult content and nearby discovery.</label>')+
      '<div class="dn-grid">'+['1','2','4','6am'].map(v=>btn('time:'+v,v==='6am'?'Until 6 AM':v+' hr'+(v==='1'?'':'s'),'dn-strong')).join('')+'</div>'+btn('profile','Edit details')+'<p role="alert" id="dnError"></p>';
    } else if(phase==='filter'){
      slot.innerHTML='<form id="dnFilters">'+[['range','Distance',['1','5','25']],['intent','Open to',['Any','Hookup','Chat','Dates','Friends','Buddy']],['where','Availability',['Any','Hosting','Mobile']]].map(([key,label,opts])=>'<label>'+label+'<select name="'+key+'">'+opts.map(v=>'<option value="'+v+'" '+(v==filters[key]?'selected':'')+'>'+v+(key==='range'?' mi':'')+'</option>').join('')+'</select></label>').join('')+'<label><input name="photos" type="checkbox" '+(filters.photos?'checked':'')+'> Profiles with photos</label><div class="dn-grid">'+btn('reset','Reset')+'<button class="dn-btn dn-strong">Apply</button></div></form>';
      $('#dnFilters').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);filters={range:+f.get('range'),intent:f.get('intent'),where:f.get('where'),photos:f.has('photos')};back()};
    }
    if(me.blocks.size&&['choose','manage'].includes(phase))slot.insertAdjacentHTML('beforeend','<details><summary>Blocked profiles</summary>'+[...me.blocks].map(id=>btn('unblock:'+id,'Unblock '+byId(id).name+' · '+byId(id).age)).join('')+'</details>');
  }
  function save(){
    const interest=$all('[data-zd-lookfor] button.on').map(b=>b.textContent);
    if(draft==='unmasked'){
      const handle=$('[data-zd-field=name]');handle.value=handle.value.trim().replace(/^@/,'');
      if(!handle.value){handle.focus();return error('Choose an alias.')}
      if(!interest.length)return error('Pick at least one interest.');
      me.interests=interest;
      for(const i in me.photos)if(me.photos[i]!==uploads[i])URL.revokeObjectURL(me.photos[i]);
      me.photos={...uploads};
    }
    $all('[data-zd-field]').filter(f=>!f.closest('[hidden]')).forEach(f=>me.data[f.dataset.zdField==='line'?draft+'Line':f.dataset.zdField]=f.value.trim());
    setup('time');
  }
  const pins=document.createElement('div');pins.id='dnPins';map.append(pins);
  let mapRef;
  // Use the bundled street sheet while the interactive renderer loads, or if
  // WebGL is missing. Pin positions and map share the same Mercator transform.
  const streets=document.createElement('div');
  streets.id='dnStreets';streets.hidden=true;
  streets.innerHTML='<small>Portland preview · © OpenStreetMap contributors · OpenFreeMap</small>';
  map.insertBefore(streets,pins);
  const mY=lat=>Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI;
  let factor=1,offsetX=0,offsetY=0,pan=null;
  const buttons=['mapZoomIn','mapZoomOut','mapLocate'].map(id=>document.getElementById(id));
  const fallback=()=>on()&&!mapRef;
  function paintStreets(){
    const w=map.clientWidth,h=map.clientHeight;
    const scale=Math.max(w/.19,h/.19,Math.min((w-60)/.068,Math.max(180,h*.5-105)/.06))*factor;
    const cx=w*.51,cy=h*.25+32;
    const width=.263671875*scale,height=(mY(45.6140374)-mY(45.39845))*scale;
    const left=cx-(-122.6757+122.783203125)*scale;
    const top=cy-(mY(45.6140374)-mY(45.5241))*scale;
    offsetX=Math.min(-left,Math.max(w-width-left,offsetX));
    offsetY=Math.min(-top,Math.max(h*.54-height-top,offsetY));
    streets.style.backgroundSize=width+'px '+height+'px';
    streets.style.backgroundPosition=(left+offsetX)+'px '+(top+offsetY)+'px';
    return ([x,y])=>({x:cx+offsetX+(x+122.6757)*scale,y:cy+offsetY+(mY(45.5241)-mY(y))*scale});
  }
  function zoom(n){
    if(!fallback())return;
    const next=n?Math.max(.88,Math.min(3.5,factor*n)):1;
    offsetX=n?offsetX*next/factor:0;offsetY=n?offsetY*next/factor:0;
    factor=next;project();
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>zoom([1.35,1/1.35,0][i])));
  streets.onpointerdown=e=>{
    if(!e.isPrimary)return;
    pan={x:e.clientX-offsetX,y:e.clientY-offsetY};
    streets.setPointerCapture(e.pointerId);
  };
  streets.onpointermove=e=>{
    if(!pan||!e.isPrimary)return;
    offsetX=e.clientX-pan.x;offsetY=e.clientY-pan.y;project();
  };
  streets.onlostpointercapture=()=>pan=null;
  streets.ondblclick=()=>zoom(1.35);
  new ResizeObserver(()=>{if(fallback())project()}).observe(map);
  function toggleFallback(){
    streets.hidden=!fallback();
    if(!window.__liveMap)buttons.forEach(b=>{b.disabled=streets.hidden});
  }
  function project(){
    if(!on())return;
    const position=mapRef?pt=>mapRef.project(pt):paintStreets();
    for(const b of pins.children){
      const pt=position(b.dataset.id==='self'?[-122.6757,45.5241]:byId(b.dataset.id).coord);
      b.style.transform='translate('+(pt.x-22)+'px,'+(pt.y-22)+'px)';
    }
  }
  function syncMap(){
    if(window.__liveMap!==mapRef){
      mapRef?.off('move',project);mapRef?.off('resize',project);
      mapRef=window.__liveMap;mapRef?.on('move',project);mapRef?.on('resize',project);
    }
    toggleFallback();
    const active=on()&&!app.classList.contains('pins-off');
    pins.hidden=!active;if(!active){if(fallback())project();return}
    const ids=nearby().map(p=>p.id);if(visible())ids.push('self');
    if(pins.dataset.set!==ids.join()){
      pins.dataset.set=ids.join();pins.innerHTML=ids.map(id=>'<button type="button" data-id="'+id+'" aria-label="'+(id==='self'?'Your visibility':'View nearby profile, about '+byId(id).mi+' miles')+'"><i></i></button>').join('');
    }
    project();
  }
  pins.onclick=e=>{const id=e.target.closest('button')?.dataset.id;if(!id)return;if(id==='self')setup('manage');else showPerson(id)};
  const launcher=document.createElement('button');launcher.className='zd-map-chat';launcher.hidden=true;launcher.innerHTML=chat+' City Chat';
  const city=document.createElement('dialog');city.className='zd-city';city.setAttribute('aria-label','Portland City Chat');
  city.innerHTML='<header><div><b>City Chat</b><small>Portland · Live only · Demo</small></div><button aria-label="Close City Chat">×</button></header><section role="log" aria-live="polite"></section><form><input required maxlength="500" autocomplete="off" placeholder="Write to Portland…" aria-label="City message"><button aria-label="Send city message">↑</button></form>';
  app.append(launcher,city);
  const log=city.querySelector('section'),composer=city.querySelector('input');
  function clearCity(){city.close();composer.value='';log.innerHTML='<div><strong>What’s happening tonight?</strong><p>Messages disappear when you go dark.</p></div>'}
  clearCity();city.querySelector('header button').onclick=()=>city.close();
  launcher.onclick=()=>{if(!visible()||!on())return;city.showModal();city.querySelector('button').focus()};
  city.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    if(!visible()||!on())return clearCity();
    if(!composer.value.trim())return;
    log.querySelector('div')?.remove();
    const post=document.createElement('article');post.innerHTML='<b></b><p></p>';
    post.firstChild.textContent=mode==='masked'?'Masked':'@'+me.data.name;
    post.lastChild.textContent=composer.value.trim();log.append(post);log.scrollTop=log.scrollHeight;composer.value='';composer.focus();
  };
  const detail=(p,swipe=false)=>'<article class="dn-card" '+(swipe?'id="dnSwipe"':'')+'>'+portrait(p)+'<div><small>'+p.mi+' mi · '+p.where+' · '+p.intent+'</small><h2>'+p.name+', '+p.age+'</h2>'+p.line+'</div></article>';
  const tiles=()=>nearby().map(p=>btn('person:'+p.id,portrait(p)+'<span><b>'+p.name+', '+p.age+'</b><small>'+p.mi+' mi · '+p.intent+'</small></span>','dn-tile')).join('')||btn('reset','No profiles here. Reset filters');
  const block=p=>'<details><summary>Privacy & safety</summary>'+btn('block:'+p.id,'Block in ZayDark')+btn('all:'+p.id,'Block across Zaylist')+'<button type="button" class="dn-btn" data-zd-numwarn>Sharing numbers</button></details>';
  const gate=()=>'<div class="dn-tip">'+radio+'<h2>Swipe while live</h2><p>Go live unmasked to see other live profiles. A mutual like opens your Inbox.</p>'+btn('unmasked','Go live unmasked','dn-strong')+'</div>';
  function swipe(){
    if(!canSwipe())return gate();
    const p=queue()[0];
    const match=byId(opened);
    const remaining=8+me.bonus-me.likes.size,passes=5-me.passes.size;
    return (match?'<div class="dn-tip"><div class="dn-pair">'+portrait(match)+heartSvg()+'</div><h2>You and '+match.name+' matched.</h2>'+btn('dm:'+match.id,'Message '+match.name,'dn-strong')+btn('continue','Keep swiping')+'</div>':(p?
      detail(p,true)+'<div class="dn-grid dn-votes">'+btn('pass',cross+' Pass · '+passes)+btn('like',heartSvg()+' Like · '+remaining,'dn-strong')+'</div><p role="status">'+(message||'Swipe right to like, left to pass.')+'</p>'+block(p):
      '<p>You’ve seen every live profile in range.</p>'+btn('filter','Change filters')))+
      [...me.matches].filter(id=>id!==opened&&!me.blocks.has(id)).map(id=>row('dm:'+id,byId(id).name,'Matched · Open Inbox',chat)).join('')+
      '<details><summary>Earn swipes</summary><p>Only the deck uses swipes. Check in or confirm a gift in the demo.</p>'+['Event check-in','Outzide check-in','Confirmed gift'].map((t,i)=>btn('earn:'+i,t+(me.earned.has(i)?' · Added':' +'+(i===2?30:5)))).join('')+'</details>';
  }
  function render(){
    syncMap();drag=null;
    if(on())document.getElementById('mapTagText').textContent='PDX · Approximate · 18+';
    const live=visible();
    const filterOn=JSON.stringify(filters)!==JSON.stringify(defaults());
    $('#dnStatus').innerHTML='<div><b>'+(live?'<i></i> ON AIR':'Ghost')+'</b><small>'+(live?(mode==='masked'?'Masked':'Unmasked')+' · <time></time>':nearby().length+' nearby · You’re hidden')+'</small></div>'+
      btn('filter',filterIcon+'<span class="dn-sr">Filters</span>',filterOn?'dn-hot':'')+
      (live?btn('manage',hero+'<span class="dn-sr">Visibility</span>')+btn('stop','Go dark'):btn('choose',radio+' Go live','dn-strong'));
    $all('.dn-nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dn===view));
    const body=$('#dnBody');
    if(view==='map'||view==='grid')body.innerHTML='<div class="'+(view==='grid'?'dn-grid':'dn-rail')+'">'+tiles()+'</div><p>Approximate distances · Portland demo · 18+</p>'+btn('edit',hero+' Edit ZayDark profile');
    if(view==='swipe')body.innerHTML=swipe();
    if(view==='nights'){
      body.innerHTML=row('host','Host a private night','Share the address only after approval',icons.plus)+[...me.rooms].reverse().map(r=>row('party:'+r.id,esc(r.name),esc(r.topic),chat)).join('')+row('party:friday','Friday small hours','Your party · 3 requests',chat);
      body.append(events);
    }
    if(view==='rooms'){
      body.innerHTML=row('list','All ZayDark chats','Messages, matches and groups',chat)+
        [...me.matches].filter(id=>!me.blocks.has(id)).map(id=>row('dm:'+id,byId(id).name,'Matched · Open Inbox',chat)).join('')+
        row('forum','After-hours Forum','Open in Inbox',chat)+row('nights','Party chats','Your nights and requests',icons.pin)+
      '<button class="dn-btn dn-strong" data-form="zdchat">Create a room</button><details><summary>How rooms work</summary><p>'+roomsNote+'</p></details>';
    }
    tick();
  }
  function showPerson(id){
    const p=byId(id);if(!p||me.blocks.has(id))return;
    $('#dnEdit').hidden=true;$('#dnHome').hidden=false;
    $('#dnBody').innerHTML=btn('back',icons.back+' Nearby')+detail(p)+btn('dm:'+id,chat+(visible()||me.matches.has(id)?' Message':' Go live to message'),'dn-strong')+block(p);
    snap('full');
  }
  function back(){setup('');snap(view==='map'?'browse':'full')}
  function end(){
    if (visible()) window.ZLProfile?.revoke(actor());
    until=0;mode='ghost';target=opened=message='';clearCity();view='map';if(on())back();else render();
  }
  function tick(){
    if(me!==account())return switchActor();
    if(until&&until<=Date.now())return end();
    const time=$('#dnStatus time');
    if(time&&visible())time.textContent=new Date(until-Date.now()).toISOString().slice(11,19);
    launcher.hidden=!visible()||!on()||!['peek','hidden','browse'].includes(window.__stageName?.());
    if(!on()&&city.open)city.close();
    if(on()&&mapRef!==window.__liveMap)syncMap();
    if(fallback()&&buttons[0].disabled)toggleFallback();
  }
  function begin(value){
    if(window.DemoFlows?.role()==='visitor')return window.DemoFlows.open('G01',{mode:'signin'});
    if(!me.consent&&!$('#dnConsent')?.checked){$('#dnError').textContent='Confirm you’re 18+ before going live.';$('#dnConsent').focus();return}
    me.consent=true;
    const d=new Date();d.setHours(6,0,0,0);if(d<=Date.now())d.setDate(d.getDate()+1);
    if(mode!==draft){clearCity();window.ZLProfile?.revoke(actor());}
    until=value==='6am'?+d:Date.now()+(+value)*3600000;mode=draft;
    const next=target;target='';back();if(next)dm(next);
  }
  function dm(id){
    const p=byId(id);if(!p||me.blocks.has(id))return;
    if(!visible()&&!me.matches.has(id)){target=id;return setup('choose')}
    window.WorldInbox.open({world:'zaydark',id,peer:id,title:p.name,known:!!p.known,anonymous:mode==='masked'||!p.photo});
  }
  function group(id,title,topic){window.WorldInbox.open({world:'zaydark',id,title,topic,group:true,anonymous:mode==='masked'})}
  function host(){
    if(window.DemoFlows?.role()==='visitor')return window.DemoFlows.open('G01',{mode:'signin'});
    $('#dnBody').innerHTML=btn('nights',icons.back+' Nights')+'<form id="dnParty"><label>Name the night<input required maxlength="50" name="title" placeholder="After midnight"></label><label>When<input type="datetime-local" required name="when"></label><label>Neighborhood<input name="area" required maxlength="60" placeholder="SE Portland"></label><label>Capacity<input type="number" min="1" max="500" value="12" name="cap" required></label><label>Requests<select name="door"><option>Anyone visible</option><option>People I’ve chatted with</option><option>Invite only</option></select></label><label>Rules<input name="rules" maxlength="120"></label><label><input type="checkbox" required> I’m 18+ and I’ll approve each guest before sharing the address.</label><button class="dn-btn dn-strong">Create party chat</button></form>';
    const f=$('#dnParty');
    const local=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
    f.elements.when.min=local(new Date());f.elements.when.max=local(new Date(Date.now()+864000000));
    f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));if(!v.title.trim())return f.elements.title.focus();
      const r={id:'party-'+Date.now(),name:v.title.trim(),topic:[v.area,new Date(v.when).toLocaleString(),v.cap+' guests',v.door,v.rules].filter(Boolean).join(' · ')};
      me.rooms.push(r);render();group(r.id,r.name,r.topic)};
  }
  function vote(like){
    const p=queue()[0];if(!canSwipe()||!p)return;
    if(like&&me.likes.size>=8+me.bonus)message='No likes left. Earn more below.';
    else if(!like&&me.passes.size>=5)message='Out of passes for today.';
    else if(like){me.likes.add(p.id);message='Liked. Chat opens if it’s mutual.';if(p.match){opened=p.id;me.matches.add(p.id)}}
    else{me.passes.add(p.id);message='Passed.'}
    render();
  }
  main.addEventListener('pointerdown',e=>{
    const card=e.target.closest('#dnSwipe');if(!card||!e.isPrimary||!canSwipe())return;
    e.stopPropagation();drag={card,x:e.clientX,id:e.pointerId};card.setPointerCapture(e.pointerId);
  });
  main.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    drag.card.style.transform='translateX('+dx+'px) rotate('+(dx/26)+'deg)';
    drag.card.dataset.vote=Math.abs(dx)<36?'':dx>0?'LIKE':'PASS';
  });
  function release(e){
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;drag.card.style.transform='';drag.card.dataset.vote='';drag=null;
    if(e.type==='pointerup'&&Math.abs(dx)>64)vote(dx>0);
  }
  main.addEventListener('pointerup',release);main.addEventListener('pointercancel',release);
  events.querySelector('.sec-title').remove();
  events.querySelectorAll('[data-zd-night=private]').forEach((b,i)=>{b.removeAttribute('data-open-inbox');b.dataset.dn='request:'+i});
  main.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.closest('[data-zd-lookfor]')){b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));return}
    if(b.dataset.zdNights){
      $all('[data-zd-nights]').forEach(x=>x.classList.toggle('on',x===b));
      $all('[data-zd-night]').forEach(x=>x.hidden=!['all',x.dataset.zdNight].includes(b.dataset.zdNights));
      return;
    }
    if(!b.dataset.dn)return;
    const [a,id]=b.dataset.dn.split(':');
    if(b.closest('.dn-nav')){view=a;message=opened=target='';return back()}
    if(a==='back'){target='';back()}
    if(a==='stop')end();
    if(a==='choose'||a==='manage'||a==='profile'||a==='filter')setup(a);
    if(a==='reset'){filters=defaults();back()}
    if(a==='unmasked'||a==='masked'||a==='edit'){draft=a==='edit'?'unmasked':a;setup(a==='unmasked'&&me.data.name?'time':'profile')}
    if(a==='next')save();
    if(a==='time')begin(id);
    if(a==='person')showPerson(id);
    if(a==='dm')dm(id);
    if(a==='like'||a==='pass')vote(a==='like');
    if(a==='continue'){opened=message='';render()}
    if(a==='earn'&&!me.earned.has(id)){me.bonus+=id==='2'?30:5;me.earned.add(id);message='Added to your deck.';render()}
    if(a==='block'||a==='all'||a==='unblock'){
      const add=a!=='unblock';
      if(add)me.blocks.add(id);else me.blocks.delete(id);
      window.WorldInbox.block('zaydark',id,add,a==='all');opened='';back();
    }
    if(a==='list')window.WorldInbox.list('zaydark');
    if(a==='forum')group('after-hours','After-hours Forum','Late-night Portland');
    if(a==='nights'){view='nights';back()}
    if(a==='host')host();
    if(a==='party'){const r=me.rooms.find(x=>x.id===id);group(id,r?.name||'Friday small hours',r?.topic||'Private · Host requests')}
    if(a==='request'){const title=b.querySelector('.t').textContent;window.WorldInbox.open({world:'zaydark',id:'host'+id,title:title+' · Host',peer:'host'+id,anonymous:mode!=='unmasked',draft:'Can I join '+title+'?'})}
  };
  function switchActor(){
    until=0;me=account();filters=defaults();end();fields.querySelectorAll('input,textarea').forEach(f=>f.value='');
    $all('[data-zd-photo]').forEach(f=>picture(f,''));$('#dnChoice').replaceChildren();
  }
  document.addEventListener('demo:afterz-pov',switchActor);
  window.addEventListener('storage',e=>{
    if(!e.key?.startsWith('demo.b.dark.blocks.'))return;
    me.blocks=fresh().blocks;opened='';render();
  });
  document.addEventListener('demo:map-pins',syncMap);
  /* Drawer never moves on a world switch (Tucker, Dec 17, 2026): arriving
     in ZayDark used to snap('browse') here, which yanked the drawer to
     browse from wherever the user left it. The arrival reset stays, the
     snap goes. snap() survives below for deliberate in-world taps only
     (opening the editor, a person, or Back). */
  new MutationObserver(()=>{if(on()){view='map';target=opened=message='';setup('')}else{pins.hidden=launcher.hidden=true;toggleFallback();city.close()}}).observe(world,{attributes:true,attributeFilter:['class']});
  setInterval(tick,500);render();
})();
