(function(){
  var world=document.querySelector('.world[data-world="hub"]');
  if(!world) return;
  // The wall reads each world's current saves. No second copy of private data.
  const wall=world.querySelector('#savedDeck');
  function refreshDeck(){
    const cards=[], places=window.PlacezDirectory;
    function add(key,title,meta,src,color,open,past=false,mark=null){
      cards.push({key,title,meta,src,color,open,past,mark,label:key[0].toUpperCase()+key.slice(1)});
    }
    for(const e of window.EventzRedesign?.deck()||[])
      add('eventz',e.title,e.date+' · '+e.venue,e.poster,e.color,()=>EventzRedesign.open(e.id),e.past);
    for(const x of window.OzSaves?.all()||[]){
      const s=OzSpots.find(s=>s.id===x.id);
      if(s)add('outzide',s.name,s.kind,s.photo,'#ff7b00',()=>OzDetails.open(s.id));
    }
    for(const p of places?.places||[])if(places.saved().includes(String(p.id)))
      add('placez',p.name,p.area,places.logo(p.id),'#ff259e',()=>places.open(p.id));
    for(const it of window.GlitzMarket?.deck()||[])
      add('glitz',it.title,it.seller,it.src,'#ffd75e',it.open);
    for(const it of window.GigzNext?.deck()||[])
      add('gigz',it.title,it.meta,it.src,'#b591ff',it.open);
    for(const s of window.deckScenes?.()||[])
      add('scenez',s.name,s.kind,null,'#719aff',()=>openScenez(s.id));
    for(const r of window.deckServices?.()||[])
      add('needz',r.name,r.sub,null,'#83ff44',()=>window.dispatchEvent(new CustomEvent('needz-focus',{detail:{id:r.id}})),false,r.mark);
    render({cards,actor:api?.user(),reports:analytics()?api.role():null});
  }
  new MutationObserver(()=>{if(world.classList.contains('active'))refreshDeck()})
    .observe(world,{attributes:true,attributeFilter:['class']});
  window.addEventListener('load',refreshDeck);
  document.addEventListener('demo:event-schedule-changed',refreshDeck);
  document.addEventListener('demo:afterz-pov',()=>requestAnimationFrame(refreshDeck));
  const api=window.DemoFlows,tab=world.querySelector('[data-hb-tab=admin]'),
    pane=world.querySelector('#staffHub'),back=pane.querySelector('.ha-back'),
    stats=pane.querySelector('#staffStats'),scroll=document.getElementById('sheetScroll'),
    inbox=document.getElementById('inbox'),panel=inbox.querySelector('.dm-panel');
  const permitted=()=>!!api?.allowed('G32')&&['admin','owner','fullaccess','keyholder'].includes(api.role());
  const analytics=()=>permitted()&&['owner','fullaccess'].includes(api.role());
  let origin=null;
  const render=window.ZLDeck.mount({
    world,wall,stats,
    openCard(card){
      window.__setWorld(card.key,true);
      window.__snapTo('full');
      requestAnimationFrame(card.open);
    }
  });
  function access(){
    origin=null;back.hidden=true;tab.hidden=!permitted();
    inbox.querySelectorAll('.ha-links').forEach(row=>row.hidden=!permitted()||(row.closest('[data-ib-pane=owner]')&&api.role()!=='owner'));
    inbox.querySelectorAll('[data-staff-to=stats]').forEach(b=>b.hidden=!analytics());
    if(!pane.hidden&&!permitted())show('hub');
    else refreshDeck();
  }
  function fromInbox(button){
    if(!permitted()||(button.dataset.staffTo==='stats'&&!analytics()))return;
    const section=button.closest('[data-ib-pane]').dataset.ibPane;
    if(section==='owner'&&api.role()!=='owner')return;
    const id=crypto.randomUUID();
    origin={id,section,button,role:api.role(),actor:api.user(),room:document.querySelector('.world.active')?.dataset.world||'hub',
      view:world.querySelector('[data-hb-tab].on')?.dataset.hbTab||'hub',
      top:scroll.scrollTop,inboxY:panel.scrollTop,stage:window.__stageName?.()||'full'};
    history.pushState({staffVisit:id},'',location.href);
    inbox.querySelector('.dm-close').click();
    window.__setWorld('hub',true);window.__snapTo('full');show('admin');back.hidden=false;
    requestAnimationFrame(()=>{
      if(origin?.id!==id)return;
      scroll.scrollTop=0;
      if(button.dataset.staffTo==='stats'){
        stats.closest('[data-staff-group]').open=true;
        stats.closest('details').open=true;
        stats.scrollIntoView({block:'start'});stats.focus({preventScroll:true});
      }else back.focus({preventScroll:true});
    });
  }
  function restore(){
    const o=origin;origin=null;back.hidden=true;
    if(!o||!permitted()||o.role!==api.role()||o.actor!==api.user())return;
    show(o.view);
    window.__setWorld(o.room,true);window.__snapTo(o.stage);
    document.getElementById('mailBtn').click();window.ibShowTab(o.section);
    requestAnimationFrame(()=>{scroll.scrollTop=o.top;panel.scrollTop=o.inboxY;});
    setTimeout(()=>{if(inbox.classList.contains('in')&&o.button.offsetParent)o.button.focus({preventScroll:true})},620);
  }
  inbox.addEventListener('click',e=>{
    const b=e.target.closest('[data-staff-to]');if(b)fromInbox(b);
  });
  back.onclick=()=>{if(origin&&history.state?.staffVisit===origin.id)history.back();else restore()};
  window.addEventListener('popstate',e=>{
    if(origin&&!e.state?.demoFlow&&e.state?.staffVisit!==origin.id)restore();
  });
  document.addEventListener('demo:afterz-pov',access);
  document.addEventListener('demo:map-room',()=>{
    if(origin&&document.getElementById('liveMap').dataset.room!=='hub'){origin=null;back.hidden=true;}
  });
  access();

  function show(name){
    if(name==='admin'&&!permitted())name='hub';
    if(name!=='admin'){origin=null;back.hidden=true;}

    refreshDeck();
    world.querySelectorAll('[data-hb-tab]').forEach(function(t){
      var on=t.getAttribute('data-hb-tab')===name;
      t.classList.toggle('on',on); t.setAttribute('aria-selected',on?'true':'false');
    });
    world.querySelectorAll('[data-hb-pane]').forEach(function(p){ p.hidden=p.getAttribute('data-hb-pane')!==name; });
  }
  world.addEventListener('click',function(e){
    var t=e.target.closest('[data-hb-tab]'); if(t){ show(t.getAttribute('data-hb-tab')); return; }
    var g=e.target.closest('[data-hb-go]'); if(g){ show(g.getAttribute('data-hb-go')); return; }
    if(e.target.closest('[data-hb-hearts]')){ show("night"); }
  });
  window.hubShowTab=show;
})();
