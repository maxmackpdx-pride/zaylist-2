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
      wall.append(node('p','Heart a flyer, place, trail or service to save it here.'));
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
  function show(name){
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
  document.addEventListener('demo:afterz-pov',function(){
    var cur=world.querySelector('[data-hb-tab].on');
    if(cur && cur.style.display==='none') show('hub');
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
