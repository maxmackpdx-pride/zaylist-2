(function(){
  var world=document.querySelector('.world[data-world="hub"]');
  if(!world) return;
  // The wall reads each world's current saves. No second copy of private data.
  const wall=world.querySelector('#savedDeck');
  const node=(tag,text,cls)=>{
    const el=document.createElement(tag);
    if(text) el.textContent=text;
    if(cls) el.className=cls;
    return el;
  };
  let filter='All';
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
    world.querySelectorAll('[data-deck-total]').forEach(el=>el.textContent=cards.length);
    const labels=['All',...new Set(cards.map(c=>c.label))];
    if(!labels.includes(filter))filter='All';
    const head=node('header'),nav=node('div',null,'deck-filters');
    head.append(node('h2','Your deck'),node('span',cards.length+' saved'));
    wall.replaceChildren(head);
    if(!cards.length){
      wall.append(node('p','Heart a card to save it here.'));
      return;
    }
    if(labels.length>2){
      for(const label of labels){
        const b=node('button',label);
        b.setAttribute('aria-pressed',String(label===filter));
        b.onclick=()=>{filter=label;refreshDeck();wall.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})};
        nav.append(b);
      }
      wall.append(nav);
    }
    const grid=node('div',null,'deck-grid'),past=node('details',null,'deck-past'),old=node('div',null,'deck-grid');
    for(const c of cards){
      if(filter!=='All'&&filter!==c.label)continue;
      const b=node('button',null,'deck-card');
      b.dataset.deckWorld=c.key;
      b.style.setProperty('--tint',c.color);
      const art=node('span',null,'deck-art');
      const mark=node('i',c.key==='needz'?'+':c.title.slice(0,1)); mark.setAttribute("aria-hidden","true"); art.append(mark);
      if(c.mark){
        const n=c.mark.index;
        mark.textContent='';
        mark.style.cssText='width:72%;aspect-ratio:1;background-size:1000% 1000%';
        mark.style.backgroundImage='url("'+c.mark.sheet+'")';
        mark.style.backgroundPosition=(n%10*100/9)+'% '+(Math.floor(n/10)*100/9)+'%';
      }
      if(c.src){
        const img=new Image();
        img.alt='';img.loading='lazy';img.onerror=()=>img.remove();img.src=c.src;
        if(c.key==="eventz"){const backdrop=img.cloneNode();backdrop.className="deck-fill";backdrop.onerror=()=>backdrop.remove();art.append(backdrop)}
        art.append(img);
      }
      b.append(art,node('small',c.label),node('strong',c.title),node('span',c.meta,'deck-meta'));
      b.onclick=()=>{
        window.__setWorld(c.key,true);
        window.__snapTo('full');
        requestAnimationFrame(c.open);
      };
      (c.past?old:grid).append(b);
    }
    if(grid.childElementCount)wall.append(grid);
    if(old.childElementCount){
      past.open=!grid.childElementCount;
      past.append(node('summary','Past events · '+old.childElementCount),old);
      wall.append(past);
    }
  }
  new MutationObserver(()=>{if(world.classList.contains('active'))refreshDeck()})
    .observe(world,{attributes:true,attributeFilter:['class']});
  window.addEventListener('load',refreshDeck);
  document.addEventListener('demo:afterz-pov',()=>requestAnimationFrame(refreshDeck));
  const api=window.DemoFlows,tab=world.querySelector('[data-hb-tab=admin]'),
    pane=world.querySelector('#staffHub'),back=pane.querySelector('.ha-back'),
    stats=pane.querySelector('#staffStats'),scroll=document.getElementById('sheetScroll'),
    inbox=document.getElementById('inbox'),panel=inbox.querySelector('.dm-panel');
  const permitted=()=>!!api?.allowed('G32')&&['admin','owner','fullaccess','keyholder'].includes(api.role());
  const analytics=()=>permitted()&&['owner','fullaccess'].includes(api.role());
  let origin=null;
  function reports(){
    stats.replaceChildren();
    stats.hidden=!analytics();
    if(stats.hidden)return;
    const full=analytics();
    stats.append(node('h2','Google Analytics'),node('p','Open the floating Inbox on ZayList for current traffic, reporting status and the reports available to your account.'));
    const live=node('a','Open live Stats on ZayList');
    live.href='https://www.zaylist.com/admin?tab=stats';
    live.target='_blank';live.rel='noopener noreferrer';
    stats.append(live,node('p','Opens a new tab. Sign in with your ZayList staff account.'));
    // Static Demo B never fetches private data or treats a preview role as a credential.
    stats.append(node('div','Sample data · Last 7 days','ha-kicker'));
    const values=node('div',null,'ha-values');
    const metrics=[['Page views','12,840'],['Unique visitors','4,280']];
    if(full)metrics.push(['Active now','38'],['Sessions','5,350'],['Avg. session','2m 18s'],['Bounce rate','32%'],['Pages per session','2.4']);
    for(const [title,value] of metrics){
      const box=node('div');box.append(node('small',title),node('strong',value));values.append(box);
    }
    stats.append(values);
    function group(title,rows,expanded=false){
      const d=node('details');d.open=expanded;d.append(node('summary',title));
      for(const [label,value] of rows){
        const row=node('div',null,'ha-rank');row.append(node('span',label),node('b',value));d.append(row);
      }
      stats.append(d);return d;
    }
    if(full){
      const daily=[1280,1440,1470,1500,1810,2130,1770,1410,1550,1680,1760,2150,2340,1950];
      const trend=group('Page views · 14 days',[],true),chart=node('div',null,'ha-track');
      chart.setAttribute('role','img');chart.setAttribute('aria-label','Daily sample page views, oldest first. '+daily.join(', '));
      for(const n of daily){const bar=node('i');bar.style.height=(n/2340*100)+'%';bar.title=String(n);chart.append(bar)}
      trend.append(chart,node('small','Previous week 11,400 · Current week 12,840 · +12.6%'));
      group('Tracking and source',[['GA4 tracking','On'],['GA4 reporting','On'],['Source','Google Analytics']]);
    }
    group('Top pages',[['/','4,710'],['/eventz','2,835'],['/placez','1,492'],['/outzide','982']]);
    group('Traffic sources',[['Direct','43%'],['Organic search','31%'],['Social','19%'],['Referral','7%']]);
    group('Devices',[['Mobile','81%'],['Desktop','16%'],['Tablet','3%']]);
    group('New vs returning',[['New','62%'],['Returning','38%']]);
    if(full)group('Member growth',[['Signups this week','118'],['RSVPs this week','352'],['New users today','21']]);
    if(api.role()==='owner'){
      group('Action flow',[['Posting completed','82%'],['Contact completed','76%'],['Reports opened','24'],['Reports completed','17']]);
      group('Ads',[['Live ads','4'],['Impressions','8,200'],['Clicks','246'],['Click-through rate','3%']]);
    }
  }
  function access(){
    origin=null;back.hidden=true;tab.hidden=!permitted();
    inbox.querySelectorAll('.ha-links').forEach(row=>row.hidden=!permitted()||(row.closest('[data-ib-pane=owner]')&&api.role()!=='owner'));
    inbox.querySelectorAll('[data-staff-to=stats]').forEach(b=>b.hidden=!analytics());
    if(!pane.hidden&&!permitted())show('hub');
    reports();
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
  var cd=world.querySelector('[data-hb-countdown]');
  function tick(){
    if(!cd) return;
    var ms=new Date(cd.getAttribute('data-hb-countdown'))-Date.now();
    if(ms<=0){ cd.textContent='DOORS'; return; }
    var h=Math.floor(ms/3.6e6), m=Math.floor(ms%3.6e6/6e4);
    cd.textContent=h+':'+(m<10?'0':'')+m;
  }
  tick(); setInterval(tick,30000);
  window.hubShowTab=show;
})();
