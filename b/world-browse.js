// Same Glitz home, FLIP viewer, product cards and sorter. Each world owns its records and saves.
(() => {
  const {Gallery,browseTemplate,productTemplate,button,heartSvg,icons,esc}=window.GlitzBrowse;
  function elastic(host,config){
    const root=document.createElement('section');
    root.className='oz-elastic';
    root.setAttribute('aria-label',config.spotlight);
    host.append(root);
    let active;
    function load(items,id){
      active=items.find(x=>x.id===id)||items[Math.min(2,items.length-1)];
      root.innerHTML='<p class="gm-eyebrow">'+esc(config.spotlight)+'</p><div class="oz-strips"></div>';
      const stack=root.lastElementChild;
      function expand(next){
        active=next;
        [...stack.children].forEach((el,i)=>{
          const on=items[i]===active;
          el.setAttribute('aria-expanded',String(on));
          el.setAttribute('aria-label',(on?'Open ':'Preview ')+items[i].title);
        });
      }
      items.forEach((item,index)=>{
        const strip=document.createElement('button');
        strip.type='button';
        strip.innerHTML='<img src="'+esc(item.src)+'" alt=""><span class="oz-num">'+String(index+1).padStart(2,'0')+'</span>'+
          '<span class="oz-caption"><small>'+esc(item.cat)+'</small><b>'+esc(item.title)+'</b><span>View destination ↗</span></span>';
        strip.onclick=()=>active===item?config.open(item.id,strip):expand(item);
        strip.onkeydown=e=>{
          if(!['ArrowUp','ArrowDown'].includes(e.key))return;
          e.preventDefault();
          const to=(index+(e.key==='ArrowUp'?-1:1)+items.length)%items.length;
          expand(items[to]);stack.children[to].focus({preventScroll:true});
        };
        stack.append(strip);
      });
      expand(active);
    }
    return {root,load,current:()=>active,settle(){},setHold(){}};
  }
  window.worldBrowse = function(config){
    const {name,copy,filters,modes,save,isSaved,open}=config;
    const root=document.createElement('section');
    root.className='gm-workspace world-browse';
    root.setAttribute('aria-label',name+' directory');
    root.innerHTML='<div class="gm-home">'+browseTemplate(name,copy,false,{cats:[]})+'</div>';
    const $=selector=>root.querySelector(selector);
    const modesEl=$('.gm-modes'),search=$('input'),filter=$('.gm-category'),sort=$('.gm-sort');
    const result=$('.gm-results'), feature=$('.gm-feature');
    result.classList.add('gm-product-grid');
    $('.gm-preview-note').remove();
    modesEl.innerHTML=modes.map(([id,label])=>button(esc(label)+(id==='saved'?' <span class="gm-saved-count"></span>':''),'mode','',id)).join('');
    search.placeholder=config.placeholder;
    filter.replaceChildren(...filters.map(([id,label])=>new Option(label,id)));
    sort.replaceChildren(...config.sorts.map(([id,label])=>new Option(label,id)));
    $('.gm-local').innerHTML=icons.pin+esc(config.location);
    const extra=document.createElement('div');
    extra.className='wb-options';
    $('.gm-tools').after(extra);
    let rows=[], mode=modes[0][0], lastPicks='', limit=10;
    const gallery=config.elastic?elastic($(".gm-feature-gallery"),config):Gallery($('.gm-feature-gallery'),name,()=>{},null,{
      onOpen:item=>item&&open(item.id,$('.gm-viewer')),
      onSave:(item,btn)=>save(item.id,btn),isSaved:item=>isSaved(item.id)
    });
    if(!config.elastic){
    $('.gm-openbtn').innerHTML=esc(config.openLabel)+icons.arrow;
    $('.gm-gallery-head .gm-eyebrow').textContent=config.spotlight;
    $('.gm-ctrl').setAttribute('aria-label',config.spotlight);
    $('.gm-prev').setAttribute('aria-label','Previous photo');
    $('.gm-next').setAttribute('aria-label','Next photo');
    const pause=document.createElement('button');
    pause.className='gm-pause';
    pause.type='button';
    pause.textContent='Pause gallery';
    pause.onclick=()=>{gallery.touch();pause.textContent='Gallery paused';pause.disabled=true};
    gallery.root.append(pause);
    }
    const more=document.createElement('button');
    more.className='gm-button wb-more';
    more.textContent='Load more';
    more.onclick=()=>{limit+=10;paint()};
    result.after(more);
    function paint(){
      const q=search.value.trim().toLocaleLowerCase();
      const set=rows.filter(x=>(mode!=='saved'||isSaved(x.id)||x.going) &&
        (filter.value==='all'||x.tags.includes(filter.value)) &&
        [x.title,x.seller,x.area,x.cat,x.note].join(' ').toLocaleLowerCase().includes(q));
      if(sort.value==='az')set.sort((a,b)=>a.title.localeCompare(b.title));
      else if(sort.value==='reverse')set.reverse();
      else if(sort.value==='drive')set.sort((a,b)=>a.drive-b.drive);
      else if(sort.value==='popular')set.sort((a,b)=>b.popularity-a.popularity);
      modesEl.querySelectorAll('button').forEach(b=>{
        b.classList.toggle('is-active',b.dataset.value===mode);
        b.setAttribute('aria-pressed',String(b.dataset.value===mode));
      });
      const counter=$('.gm-saved-count');
      if(counter)counter.textContent=rows.filter(x=>isSaved(x.id)||x.going).length;
      const normalized=x=>({...x,alt:x.seller,priceHtml:'<b class="gm-price">'+esc(x.price)+'</b>'});
      const picks=set.filter(x=>x.src&&!x.closed).slice(0,5).map(normalized);
      feature.hidden=!!config.filtered?.()||!!q||!picks.length||mode!=='browse'||filter.value!=='all';
      gallery.setHold(feature.hidden);
      const key=JSON.stringify(picks.map(x=>x.id));
      if(!feature.hidden&&lastPicks!==key){
        lastPicks=key;
        gallery.load(picks,gallery.current()?.id);
      }
      if(!feature.hidden){
        const current=gallery.current();
        const saved=isSaved(current.id);
        $('.gm-heart')?.setAttribute('aria-pressed',String(saved));
        $('.gm-heart')?.setAttribute('aria-label',(saved?'Saved: ':'Save ')+current.title);
        requestAnimationFrame(gallery.settle);
      }
      $('.gm-results-title').textContent=mode==='saved'?config.savedTitle:config.title;
      $('.gm-result-count').textContent=set.length+' '+(set.length===1?config.singular:config.plural);
      const source=document.activeElement;
      const refocus=result.contains(source)?source.dataset.value:null;
      result.innerHTML=set.slice(0,limit).map((x,i)=>{
        const on=isSaved(x.id);
        const heart='<button type="button" class="gm-save evc-heart" data-value="'+esc(x.id)+'" data-action="save" aria-pressed="'+on+'" aria-label="'+(on?'Saved: ':'Save ')+esc(x.title)+'"><span class="evc-heart-disc">'+heartSvg()+'</span></button>';
        return productTemplate(normalized(x),i,x.cat,x.seller,x.area,'',heart,'');
      }).join('');
      result.querySelectorAll('.gm-product').forEach((card,i)=>{
        if(set[i].dayColor)card.style.setProperty('--flyer-day',set[i].dayColor);
      });
      result.querySelectorAll('img').forEach(img=>{
        img.onerror=()=>img.parentElement.classList.add('gm-miss');
        if(!img.getAttribute('src'))img.onerror();
      });
      more.hidden=set.length<=limit;
      if(!set.length){
        result.innerHTML='<div class="gm-zero"><h4>'+esc(mode==='saved'?config.empty:'No matches')+'</h4><p>Try another filter or browse everything.</p>'+button('Reset filters','reset')+'</div>';
      }
      if(refocus) result.querySelector('[data-value="'+CSS.escape(refocus)+'"][data-action="'+source.dataset.action+'"]')?.focus({preventScroll:true});
    }
    function change(next){
      mode=next;limit=10;
      config.onMode?.(mode,extra);
      paint();
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button[data-action]');
      if(!b)return;
      const {action,value}=b.dataset;
      if(action==='mode')change(value);
      if(action==='listing')open(value,b);
      if(action==='save')save(value,b);
      if(action==='post')config.post();
      if(action==='reset'){search.value='';filter.value='all';change('browse')}
    });
    search.oninput=filter.onchange=sort.onchange=()=>{limit=10;paint()};
    return {root,extra,update(data,nextMode){
      rows=data;
      if(nextMode)mode=nextMode;
      paint();
    },refresh:paint,get mode(){return mode}};
  };
})();
