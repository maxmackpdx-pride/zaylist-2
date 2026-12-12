/* Demo B • Ridez. Reuse G27 for matches, authorization, private pickup, and Inbox.
   The route preview uses only public landmarks or neighborhood centers. */
(() => {
  'use strict';
  const $ = (s,root=document) => root.querySelector(s);
  const room = $('.world[data-world="ridez"]'), flows = window.DemoFlows;
  if (!room || !flows || $('#rx')) return;
  const stage = $('#liveMap'), scroll = $('#sheetScroll');
  const active = () => stage.dataset.room === 'ridez';
  const icon = (name) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+({
    pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.461 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    car:'<path d="m5 9 2-5h10l2 5m-16 2 2-2h14l2 2v6H3zm3 6v3m12-3v3M6 13h2m8 0h2"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    route:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M15 6H6a3 3 0 0 0 0 6h12a3 3 0 0 1 0 6H9"/>',
    back:'<path d="m15 6-6 6 6 6"/>',
    home:'<path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3Z"/>',
    reverse:'<path d="M8 20V4L4 8m12-4v16l4-4"/>',
    next:'<path d="m9 6 6 6-6 6"/>',
  })[name]+'</svg>';
  const node = (tag,cls,html='') => {
    const el = document.createElement(tag); el.className = cls; el.innerHTML=html; return el;
  };
  const host = node('section','rx-board');
  host.id = 'rx';
  host.setAttribute('aria-label','Plan a ride');

  /* Keep the existing check-in, public board, offers and driver controls mounted.
     Disclosure groups let the member pick a task before seeing its details. */
  const drawers = node('section','rx-drawers');
  const drawer = (name, children) => {
    const wrap = node('details','rx-drawer','<summary>'+name+icon('next')+'</summary>');
    for (const el of children.filter(Boolean)) wrap.append(el);
    drawers.append(wrap);
  };
  const offer = $('#rideOfferCard'), needed = $('#rzNeeded'), mine = $('#rzMine'),
    board = $('[data-open-board="ridez"]',room), checkIn = $('[data-imok]',room)?.closest('.db-card'),
    admin = $('[data-rz-admin]',room), ongoing = offer?.nextElementSibling, done = admin?.previousElementSibling;
  const nativeNav = $('.flow-entries',room);
  if (nativeNav) nativeNav.classList.add('rx-native');
  const legacy = [...room.children];
  const need = $('#landingRideRequests'), offered = $('#landingRideOffers');
  const myOffer = mine?.nextElementSibling, needCard = need?.nextElementSibling;
  const matching = legacy.filter(el=>el.matches('.road-card[data-expand]'));
  const safety = done?.querySelector('p');
  if (done && safety) safety.textContent='Trip complete. Only riders can see this tip handle.';
  if (offer) {
    const note=$(':scope>.road-meta',offer);
    if(note) note.textContent='Accept to open pickup details and ride chat.';
  }
  drawer('My rides & check-ins',[nativeNav,checkIn,offer,ongoing,myOffer,admin,done]);
  drawer('Seat offers & requests',[offered,...matching,need,needCard]);
  drawer('Ride Board',[board]);
  for (const el of legacy) if (el.parentNode===room && el.matches('.where-to,.big-action,.rz-dir,.sec-title')) el.remove();
  room.prepend(host,drawers);

  // Sparse streets and bridges for the static demo. These are previews, never directions.
  const places = new Map(Object.entries({
    'Inner SE':[-122.6547,45.5122],'North Portland':[-122.6754,45.5773],
    'NE Portland':[-122.6436,45.559],Downtown:[-122.6794,45.5188],Westside:[-122.7006,45.5295],
    'St. Johns':[-122.752,45.5909],'Eagle Portland':[-122.675349,45.577276],
    'CC Slaughters':[-122.67266,45.52461],'Sanctuary Club':[-122.68018,45.52324],
    'PDX Airport':[-122.592,45.5887],'Rooster Rock':[-122.236095,45.544244]
  }));
  const roads = {
    se:[-122.6547,45.5122],burnside:[-122.6547,45.5231],bridge:[-122.6656,45.5231],
    oldtown:[-122.6729,45.5231],sw:[-122.6794,45.5188],nw:[-122.6805,45.526],
    west:[-122.7006,45.5295],lloyd:[-122.6611,45.5301],broadway:[-122.6611,45.5354],
    williams:[-122.6695,45.5354],alberta:[-122.6695,45.559],killingsworth:[-122.6695,45.5621],
    greeley:[-122.6953,45.5621],lombard:[-122.6953,45.5773],eagle:[-122.67535,45.5773],
    johns:[-122.752,45.5909],ne:[-122.6436,45.559],sandy:[-122.6436,45.5354],
    airport:[-122.592,45.5887],rooster:[-122.236095,45.544244]
  };
  const streets = [
    ['se','burnside','bridge','oldtown','nw','west'], ['oldtown','sw'],['sw','nw'],
    ['bridge','lloyd','broadway','williams','alberta','killingsworth','eagle','lombard','johns'],
    ['lombard','greeley','killingsworth'], ['alberta','ne','sandy','broadway'],['ne','airport'],['sandy','rooster']
  ];
  const bends = {
    'bridge-lloyd':[[-122.6656,45.5267],[-122.6611,45.5267]],
    'oldtown-sw':[[-122.6739,45.5219],[-122.6771,45.5205]],
    'nw-west':[[-122.6847,45.5295]],
    'killingsworth-eagle':[[-122.6753,45.5621]],
    'lombard-johns':[[-122.721,45.5773],[-122.727,45.5791],[-122.7383,45.5857],[-122.7488,45.5891]],
    'ne-airport':[[-122.6006,45.559],[-122.6006,45.5683],[-122.581,45.5794],[-122.592,45.585]],
    'sandy-rooster':[[-122.641,45.5311],[-122.6225,45.5311],[-122.607,45.5298],[-122.579,45.5298],[-122.557,45.5358],[-122.51,45.5378],[-122.469,45.5463],[-122.406,45.5463],[-122.372,45.541],[-122.318,45.545],[-122.28,45.54]]
  };
  const distance = (a,b)=>Math.hypot((a[0]-b[0])*.7,a[1]-b[1]);
  const nearest = (p)=>Object.keys(roads).sort((a,b)=>distance(p,roads[a])-distance(p,roads[b]))[0];
  function routePoints(start,end) {
    const a=places.get(start), b=places.get(end);
    if(!a || !b || distance(a,b)<.0003) return [];
    const from=nearest(a), to=nearest(b), rest=new Set(Object.keys(roads)), via={}, costs={[from]:0};
    while(rest.size){
      const key=[...rest].sort((a,b)=>(costs[a]??Infinity)-(costs[b]??Infinity))[0];
      if(key===to) break;
      rest.delete(key);
      for(const road of streets) {
        const i=road.indexOf(key);
        if(i<0) continue;
        for(const n of [road[i-1],road[i+1]]) if(rest.has(n)) {
          const d=costs[key]+distance(roads[key],roads[n]);
          if(d<(costs[n]??Infinity)){costs[n]=d;via[n]=key;}
        }
      }
    }
    const ids=[to];
    while(via[ids[0]]) ids.unshift(via[ids[0]]);
    const line=[a];
    if(from!==to) ids.forEach((key,i)=>{
      const prev=ids[i-1];
      if(prev) line.push(...(bends[prev+'-'+key]||bends[key+'-'+prev]?.slice().reverse()||[]));
      line.push(roads[key]);
    });
    else line.push([a[0],b[1]]);
    line.push(b);
    return line.filter((p,i)=>!i||distance(p,line[i-1])>.000001);
  }
  const overlay=node('div','rx-route','<svg width="100%" height="100%" aria-hidden="true"><image href="../maps/portland-streets.webp" preserveAspectRatio="none"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="rx-glow"/><path class="rx-line"/><path class="rx-trace" pathLength="100"/></g><g class="rx-begin"><circle r="8"/><circle r="3"/></g><g class="rx-end"><path d="M0 2C-3-3-12-9-12-18a12 12 0 1 1 24 0C12-9 3-3 0 2Z"/><circle cy="-18" r="4"/></g></svg><span class="rx-credit">© OpenStreetMap contributors · OpenFreeMap</span>');
  overlay.hidden=true; stage.append(overlay);
  const setAttr=(el,values)=>Object.entries(values).forEach(([key,val])=>el.setAttribute(key,val));
  const yWorld = lat => .5-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  let map, line=[], preview=null, retry, retryCount=0;
  function frame() {
    const xs=line.map(p=>p[0]), ys=line.map(p=>yWorld(p[1])),
      w=stage.clientWidth,h=stage.clientHeight,
      x=(Math.max(...xs)+Math.min(...xs))/2, y=(Math.max(...ys)+Math.min(...ys))/2,
      z=Math.min((w-134)*360/Math.max(.001,Math.max(...xs)-Math.min(...xs)),
        Math.max(64,h*.5-180)/Math.max(.00001,Math.max(...ys)-Math.min(...ys)),512*2**15);
    return {x,y,z,w,h};
  }
  function draw(){
    if(!active()||!line.length)return;
    const {x,y,z,w,h}=frame();
    const project=([lng,lat])=>map?map.project([lng,lat]):{x:(lng-x)*z/360+w/2,y:(yWorld(lat)-y)*z+h*.25+25};
    const image=$('image',overlay);
    overlay.classList.toggle('rx-offline',!map);
    if(!map){
      const a=project([-122.783203125,45.6140374]),b=project([-122.51953125,45.39845]);
      setAttr(image,{x:a.x,y:a.y,width:b.x-a.x,height:b.y-a.y});
    }
    const points=line.map(project);
    const d='M'+points.map(p=>p.x.toFixed(1)+' '+p.y.toFixed(1)).join('L');
    for(const p of overlay.querySelectorAll('g:first-of-type path'))p.setAttribute('d',d);
    const place=(name,p)=>setAttr($(name,overlay),{transform:'translate('+p.x+' '+p.y+')'});
    place('.rx-begin',points[0]);place('.rx-end',points.at(-1));
    overlay.hidden=false;
  }
  function fit(animate=false){
    if(!active()||!line.length) return;
    if(!map && window.__liveMap) {
      map=window.__liveMap;
      map.on('move',draw);
    }
    if(map) {
      const {x,y,z}=frame();
      const pose={center:[x,Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI],bearing:0,pitch:0,zoom:Math.log2(z/512)};
      map.stop();
      if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)map.easeTo({...pose,duration:360});
      else map.jumpTo(pose);
    } else if(retryCount++<100) {
      clearTimeout(retry); retry=setTimeout(()=>fit(),250);
    }
    draw();
  }
  function showRoute(start,end,expand=false){
    const points=routePoints(start,end);
    if(!points.length)return;
    preview={start,end};line=points;
    if(!active())return;
    const info=$('#mapTagText');
    if(info)info.textContent='Preview · '+start+' → '+end;
    if(expand) window.__snapTo('browse');
    fit(expand);
  }
  function visit(){
    if(!active()){
      overlay.hidden=true;clearTimeout(retry);map?.off('move',draw);map=null;return;
    }
    retryCount=0;
    requestAnimationFrame(()=>{
      if(!active())return;
      const ride=preview||{start:'Inner SE',end:'North Portland'};
      showRoute(ride.start,ride.end);
    });
  }
  document.addEventListener('demo:map-room',visit);
  $('#mapLocate')?.addEventListener('click',()=>requestAnimationFrame(()=>fit(true)));
  new ResizeObserver(()=>fit()).observe(stage);
  let catalogLoaded=false;
  async function catalog(){
    if(catalogLoaded) return;
    catalogLoaded=true;
    try{
      const rows=await fetch('../data/businesses.json').then(r=>r.json());
      for(const r of rows) if(r.active&&r.name&&!places.has(r.name)&&r.lng>=-122.78&&r.lng<=-122.52&&r.lat>=45.42&&r.lat<=45.61)places.set(r.name,[+r.lng,+r.lat]);
      if($('.rx-form',host)) updateList();
    }catch{catalogLoaded=false;}
  }

  // All plans share the native Ridez store. Never expose a private pickup or an
  // Afterz room in a public card. Matching and intros still happen inside G27.
  const planKinds = {need:'Get a ride',offer:'Give a ride',home:'Ride Home'};
  const titles = {need:'I need a ride',offer:'I’m offering a ride',home:'Ride home'};
  const finalStates=['Arrived','I’m OK','Cancelled'];
  let currentUser, plan, context, selected;
  const people = r => r.seats+' '+(r.seats===1?'seat':'seats');
  function departure(ride) {
    if(!ride.leaveAt || ride.period==='Now') return ride.period;
    const [hours,mins]=ride.leaveAt.split(':');
    return (ride.period==='Tomorrow'?'Tomorrow':'Tonight')+' · '+(Number(hours)%12||12)+':'+mins+(+hours>=12?' PM':' AM');
  }
  function available(r,rides){
    return r.seats-rides.filter(x=>x.offer===r.id&&['Accepted','At pickup','Arrived','I’m OK'].includes(x.status)).reduce((n,x)=>n+Number(x.seats),0);
  }
  const safePoint = value => [...places.keys()].find(x=>x.toLowerCase()===String(value).trim().toLowerCase());
  function updateList(){
    const list=$('#rx-areas');
    if(!list)return;
    list.replaceChildren(...[...places.keys()].map(name=>new Option(name,name)));
  }
  function readPlan(){
    const form=$('.rx-form',host);
    if(!form || !plan)return;
    Object.assign(plan,Object.fromEntries(new FormData(form)));
    $('.rx-time',form).hidden=plan.period==='Now';
    const start=safePoint(plan.start),end=safePoint(plan.end);
    const ready=!!(start&&end&&routePoints(start,end).length);
    $('.rx-preview',form).disabled=!ready;
    if(ready)showRoute(start,end);
  }
  function edit(kind,period,seed={}){
    plan={kind,period,start:seed.start||(kind==='home'?'Eagle Portland':'Inner SE'),end:seed.end||'',seats:seed.seats||1,event:seed.event||'',leaveAt:seed.leaveAt||''};
    if(context.role==='visitor'){
      flows.open('G01',{mode:'signin',returnId:'G27',returnParams:{mode:planKinds[kind]}});
      return;
    }
    render(context);window.__snapTo('full');
    scroll.scrollTop=$('#heroBg').offsetHeight;
    if(!seed.end)$('[name=end]',host)?.focus({preventScroll:true});
    else $('.rx-form button[type=submit]',host)?.focus({preventScroll:true});
  }
  function planner(c){
    const {h}=c, {kind,period}=plan;
    const choices=(items,cur)=>items.map(([v,title])=>'<option value="'+h(v)+'" '+(String(cur)===String(v)?'selected':'')+'>'+h(title)+'</option>').join('');
    host.innerHTML='<div class="rx-heading"><button type="button" data-rx="back" aria-label="Change ride type">'+icon('back')+'</button><b>'+titles[kind]+'</b></div>'+
      '<form class="rx-form">'+
        '<div class="rx-points"><label>'+icon('pin')+'<span>Where to?<input name="end" list="rx-areas" required autocomplete="off" placeholder="Area or venue" value="'+h(plan.end)+'"></span></label>'+
        '<label><i></i><span>From<input name="start" list="rx-areas" required autocomplete="off" value="'+h(plan.start)+'"></span></label>'+
        '<button type="button" data-rx="swap" aria-label="Swap pickup and destination">'+icon('reverse')+'</button></div>'+
        '<datalist id="rx-areas"></datalist>'+
        '<div class="rx-picks">'+['North Portland','Downtown','Eagle Portland'].map(x=>'<button type="button" data-rx="pick" data-value="'+x+'">'+x+'</button>').join('')+'</div>'+
        '<div class="rx-fields"><label>When<select name="period">'+choices([['Now','Now'],['Later tonight','Later tonight'],['Tomorrow','Tomorrow']],period)+'</select></label>'+
        '<label>Seats<select name="seats">'+choices([1,2,3,4].map(v=>[v,v]),plan.seats)+'</select></label></div>'+
        '<label class="rx-time">Departure time (optional)<input type="time" name="leaveAt" value="'+h(plan.leaveAt)+'"></label>'+
        '<details '+(plan.event?'open':'')+'><summary>Related event</summary><input name="event" aria-label="Event" placeholder="Event name (optional)" maxlength="120" value="'+h(plan.event)+'"></details>'+
        '<div class="rx-alert" role="status"></div>'+
        '<div class="rx-commit"><button type="button" class="rx-preview" data-rx="preview" disabled>'+icon('route')+'Map</button><button type="submit" class="zx-action">'+(kind==='offer'?'Offer seats':kind==='home'?'Request ride home':'Find a ride')+icon('arrow')+'</button></div>'+
        '<small class="rx-safety">Meet in public. ZayList doesn’t vet drivers. Share pickup details only after matching.</small>'+
      '</form>';
    updateList();readPlan();catalog();
  }
  function saveRide(e) {
    e.preventDefault();
    const c=context;
    if(!plan || c.user!==flows.user() || c.role==='visitor')return;
    readPlan();
    const start=safePoint(plan.start),end=safePoint(plan.end),{kind,period,seats,event}=plan;
    const error=$('.rx-alert',host);
    if(!end||!start){
      error.textContent='Choose an area or venue from the list.';
      $(end?'[name=start]':'[name=end]',host).focus();
      return;
    }
    if(!routePoints(start,end).length){
      error.textContent='Pick a different destination.';
      return;
    }
    const request=kind!=='offer';
    const ride={id:crypto.randomUUID(),actor:c.user,privateShares:{},mode:planKinds[kind],kind:request?'request':'offer',
      start,end,period,leaveAt:period==='Now'?'':plan.leaveAt,seats:Number(seats),event:event.trim(),status:request?'Searching':'Open'};
    c.data.mobilityOps.rides.push(ride);c.save();
    plan=null;selected=ride.id;
    showRoute(start,end,true);render(c);
    scroll.scrollTop=$('#heroBg').offsetHeight;
    if(request)flows.open('G27',{ride:ride.id});
    else c.notify('Ride offered · '+people(ride));
  }
  function render(c) {
    if(c.root!==host){ c.root.textContent='Open Ridez to plan a trip.'; return; }
    context=c;
    if(currentUser!==c.user){currentUser=c.user;plan=null;selected=null;preview=null;if(active())visit();}
    if(!c.data.mobilityOps?.rideSeeds && c.role!=='visitor'){
      const initial=node('div','');
      flows.openInline('G27',{},initial);
      flows.closeInline(initial);
    }
    if(plan&&c.role!=='visitor')return planner(c);
    const {h,user}=c, rides=c.data.mobilityOps?.rides||[];
    // Original standing offers and timers are sample entries belonging to the default POV.
    for(const fixture of [checkIn,offer,ongoing,myOffer,admin,done])if(fixture)fixture.hidden=user!=='user';
    const mine=rides.filter(r=>r.actor===user&&!finalStates.includes(r.status)).reverse();
    const offers=rides.filter(r=>r.actor!==user&&r.kind==='offer'&&r.status==='Open'&&!r.event&&available(r,rides)>0&&places.has(r.start)&&places.has(r.end)).reverse().sort((a,b)=>Number(b.period==='Now')-Number(a.period==='Now'));
    const lead=(kind,label,symbol)=>'<div class="rx-mode"><div>'+icon(symbol)+'<strong>'+label+'</strong></div><div>'+
      ['Now','Later'].map(when=>'<button type="button" data-rx="plan" data-kind="'+kind+'" data-period="'+when+'" aria-label="'+titles[kind]+' '+when.toLowerCase()+'">'+when+'</button>').join('')+'</div></div>';
    function row(r){
      const own=r.actor===user;
      const note=own?r.status:people({seats:available(r,rides)})+' open';
      return '<div class="rx-row" data-ride="'+h(r.id)+'"><button type="button" data-rx="map" aria-label="Map '+h(r.start)+' to '+h(r.end)+'">'+icon('route')+'</button>'+
        '<button type="button" data-rx="'+(own?'open':'seat')+'"><span><strong>'+h(r.start)+icon('arrow')+h(r.end)+'</strong><small>'+h(departure(r))+' · '+h(note)+'</small></span>'+icon('next')+'</button></div>';
    }
    host.innerHTML='<div class="rx-modes">'+lead('need',titles.need,'pin')+lead('offer',titles.offer,'car')+'</div>'+
      (mine.length?'<h3>My trips</h3>'+mine.map(row).join(''):'')+
      '<button type="button" class="rx-home" data-rx="plan" data-kind="home" data-period="Now">'+icon('home')+'Ride home'+icon('next')+'</button>'+
      (offers.length?'<h3>Open seats</h3>'+offers.slice(0,4).map(row).join(''):'');
    const next=mine.find(r=>r.id===selected)||mine[0]||offers[0];
    if(next && active())showRoute(next.start,next.end);
    if(!preview&&next&&places.has(next.start)&&places.has(next.end))preview={start:next.start,end:next.end};
  }
  host.addEventListener('submit',saveRide);
  host.addEventListener('input',()=>{readPlan();$('.rx-alert',host).textContent='';});
  host.addEventListener('click',e=>{
    const b=e.target.closest('[data-rx]');
    if(!b || !context || context.user!==flows.user())return;
    const {rx,kind,period,value}=b.dataset;
    const id=b.closest('[data-ride]')?.dataset.ride;
    const r=id&&context.data.mobilityOps?.rides.find(r=>r.id===id);
    if(rx==='plan')edit(kind,period==='Now'?'Now':'Later tonight');
    if(rx==='back'){plan=null;render(context);scroll.scrollTop=0;$('[data-rx=plan]',host)?.focus({preventScroll:true});}
    if(rx==='swap'){
      const end=$('[name=end]',host), start=$('[name=start]',host);
      [end.value,start.value]=[start.value,end.value];readPlan();
    }
    if(rx==='pick'){$('[name=end]',host).value=value;$('.rx-alert',host).textContent='';readPlan();}
    if(rx==='preview'){
      readPlan();showRoute(safePoint(plan.start),safePoint(plan.end),true);
      scroll.scrollTop=$('#heroBg').offsetHeight;
    }
    if(!r)return;
    if(rx==='map')showRoute(r.start,r.end,true);
    if(rx==='open')flows.open('G27',{ride:id});
    if(rx==='seat')edit('need',r.period,{start:r.start,end:r.end,leaveAt:r.leaveAt});
  });
  flows.register('RXBoard',{title:'Ridez',render});
  flows.openInline('RXBoard',{},host);

  // Keep a scheduled trip's exact time in its receipt. The wider time window
  // remains the matching key so members can coordinate the exact minute in chat.
  const modal=$('dialog.flow-sheet .flow-scroll');
  if(modal)new MutationObserver(()=>{
    const p=flows.params;
    if(flows.current!=='G27'||!context||context.role==='visitor'||!p)return;
    const page=$('.mo-page',modal),rides=context.data.mobilityOps?.rides;
    if(!page||!rides||page.dataset.rxTimed)return;
    page.dataset.rxTimed='1';
    const r=rides.find(x=>x.id===(p.ride||p.edit));
    if(!r)return;
    if(p.edit&&r.actor===context.user&&r.status==='Searching'){
      const form=$('form',page);
      if(!form)return;
      // G27's original five neighborhoods must also allow the selected venue.
      for(const name of ['start','end']){
        const field=form.elements[name], area=field?.closest('[data-mo-choice]');
        if(!area || [...area.querySelectorAll('button')].some(el=>el.dataset.moVal===r[name]))continue;
        const choice=node('button','mo-xc-chip on');
        choice.type='button';
        choice.dataset.moVal=choice.textContent=field.value=r[name];
        area.querySelectorAll('.mo-xc-chip').forEach(btn=>{btn.classList.remove('on');btn.setAttribute('aria-pressed','false');});
        choice.setAttribute('aria-pressed','true');area.prepend(choice);
      }
      const timing=node('label','rx-time','Departure time (optional)<input name="leaveAt" type="time">');
      const sync=()=>{
        timing.hidden=form.elements.period.value==='Now';
        if(timing.hidden)form.elements.leaveAt.value='';
      };
      form.querySelector('button[type=submit]').before(timing);
      form.elements.leaveAt.value=r.leaveAt||'';
      form.addEventListener('change',sync);sync();return;
    }
    const detail=$('.mo-section p',page);
    if(detail&&r.leaveAt&&r.period!=='Now'&&detail.textContent.startsWith(r.period)){
      detail.textContent=departure(r)+detail.textContent.slice(r.period.length);
    }
    if(r.status==='Searching'&&r.actor===context.user){
      const matching=rides.filter(x=>x.kind==='offer'&&x.actor!==r.actor&&x.status==='Open'&&x.start===r.start&&x.end===r.end&&x.period===r.period&&available(x,rides)>=r.seats&&(!x.event||!r.event||x.event===r.event));
      const selected=matching.find(x=>x.id===p.choose);
      if(selected?.leaveAt){
        const label=$('.mo-section:nth-child(2) p',page);
        if(label)label.textContent+=' · '+departure(selected);
      }else if(!p.choose){
        page.querySelectorAll('.mo-section:nth-child(2) button small').forEach((el,i)=>{
          if(matching[i]?.leaveAt)el.textContent+=' · '+departure(matching[i]);
        });
      }
    }
  }).observe(modal,{childList:true,subtree:true});

  const linkFixture=(el,actor,start,end,isDriver)=>{
    el?.addEventListener('click',()=>{
      if(context.role==='visitor'||context.user!==flows.user()) return;
      const rides=context.data.mobilityOps.rides;
      const common={start,end,period:'Later tonight',seats:1,event:'Ride Home'};
      const driver=isDriver?context.user:actor,passenger=isDriver?actor:context.user;
      const offer={...common,privateShares:{},id:crypto.randomUUID(),actor:driver,kind:'offer',mode:'Give a ride',status:'Open'};
      const trip={...common,privateShares:{},id:crypto.randomUUID(),actor:passenger,kind:'request',mode:'Ride Home',offer:offer.id,status:'Accepted'};
      rides.push(offer,trip);context.save();render(context);
      flows.open('G05',{thread:'ride:'+trip.id,title:start+' → '+end,participants:[passenger,driver],source:{id:'G27',params:{ride:trip.id}}});
    });
  };
  linkFixture($('#rideOfferAccept'),'alex','Eagle Portland','St. Johns',false);
  linkFixture($('[data-rz-accept]',room),'guest','Eagle Portland','St. Johns',true);
  matching.forEach((card,i)=>card.addEventListener('click',e=>{
    if(!e.target.closest('button'))showRoute(i?'St. Johns':'Inner SE',i?'CC Slaughters':'Eagle Portland',true);
  }));
  visit();
})();
