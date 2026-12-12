// Keep the browse DOM in place so calendar filters, rails and map state survive Back.
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function create(name, label, describe, action) {
    const world = document.querySelector('.world[data-world="'+name+'"]');
    const scroll = world.closest('.sheet-scroll');
    const stage = document.createElement('section');
    stage.className = 'gm-workspace wd-stage';
    stage.hidden = true;
    world.append(stage);
    const stack = [];
    let dispose, current, origin;
    function show(id, trigger, restoring = false) {
      const d = describe(id);
      if (!d) return false;
      const from = trigger?.getBoundingClientRect();
      const wall = trigger?.closest('#flyerwall.open');
      wall?.classList.remove('open');
      const position = {scroll:scroll.scrollTop, trigger, wall};
      if (!current) origin = position;
      else if (!restoring) stack.push({...position, id:current});
      dispose?.();
      current = id;
      world.classList.add('wd-open');
      stage.hidden = false;
      stage.style.setProperty('--tone', d.color);
      const title = name+'-detail-title';
      stage.innerHTML = '<header class="gm-panel-head"><button class="gm-button gm-back" type="button" data-wd="back">‹ Back</button><span>'+label+'</span></header><div class="gm-detail-host"></div>';
      const picture = d.image ? '<img src="'+esc(d.image)+'" alt="'+esc(d.title)+'">' : '';
      const markup = '<div class="gm-detail-art"><div class="gm-picture">'+picture+'</div>'+d.heart+
        (picture ? '<button type="button" class="gm-inspect" data-wd="inspect" aria-pressed="false">'+d.inspect+'</button>' : '')+
        '</div><div class="gm-detail-copy"><div class="gm-detail-kicker"><span class="gm-eyebrow">'+esc(d.kicker)+'</span>'+d.status+
        '</div><div class="gm-detail-heading"><h2 id="'+title+'">'+esc(d.title)+'</h2></div>'+
        '<p class="wd-meta">'+esc(d.meta)+'</p>'+d.body+'</div>';
      dispose = GlitzListing.mount(stage.querySelector('.gm-detail-host'), title, markup);
      if (d.related?.length) {
        stage.insertAdjacentHTML('beforeend','<section class="gm-related"><div class="gm-sectionline"><h3>'+esc(d.more)+'</h3></div><div class="gm-product-grid">'+
          d.related.map(x => '<button type="button" class="gm-product" data-related="'+esc(x.id)+'">'+
            '<div class="gm-picture">'+(x.image?'<img loading="lazy" alt="" src="'+esc(x.image)+'">':'')+'</div>'+
            '<div class="gm-product-bottom"><strong class="gm-product-title">'+esc(x.title)+'</strong><small>'+esc(x.meta)+'</small></div></button>').join('')+'</div></section>');
      }
      stage.querySelectorAll('img').forEach(img => img.onerror = () => {
        const art = img.closest('.gm-detail-art');
        if (art) art.querySelector('.gm-inspect')?.remove();
        img.replaceWith(document.createTextNode(label));
      });
      stage.dispatchEvent(new Event("wd-change"));
      scroll.scrollTop += stage.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      stage.querySelector('.gm-back').focus({preventScroll:true});
      GlitzListing.expand(stage.querySelector('.gm-detail'), from);
      return true;
    }
    function back() {
      const prev = stack.pop();
      if (prev && show(prev.id, null, true)) {
        scroll.scrollTop = prev.scroll;
        stage.querySelector('[data-related="'+CSS.escape(prev.trigger.dataset.related)+'"]')?.focus({preventScroll:true});
      } else close();
    }
    function close() {
      if (!current) return;
      const old = current;
      current = null;
      stack.length = 0;
      stage.dispatchEvent(new Event("wd-change"));
      dispose();
      stage.replaceChildren();
      stage.hidden = true;
      world.classList.remove('wd-open');
      if (!world.classList.contains('active')) return;
      scroll.scrollTop = origin.scroll;
      origin.wall?.classList.add('open');
      const target = origin.trigger?.isConnected ? origin.trigger :
        world.querySelector('.gm-product-open[data-value="'+CSS.escape(old)+'"],[data-open-spot="'+CSS.escape(old)+'"]');
      target?.focus({preventScroll:true});
    }
    stage.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button) return;
      if (button.dataset.related) return show(button.dataset.related, button);
      const key = button.dataset.wd;
      if (key === 'back') return back();
      if (key === 'inspect') {
        const expanded = button.parentNode.classList.toggle('wd-inspect');
        button.setAttribute('aria-pressed', String(expanded));
        if (expanded) button.dataset.label = button.textContent;
        button.textContent = expanded ? 'Fit photo' : button.dataset.label;
        return;
      }
      action(key, current, button);
    });
    document.addEventListener('keydown', e => {
      if (current && e.key === 'Escape' && !e.defaultPrevented && stage.contains(document.activeElement) &&
          !document.querySelector('.formcard.open, dialog[open], .ozh-panel:not([hidden])')) back();
    });
    new MutationObserver(() => {
      if (!world.classList.contains('active')) close();
    }).observe(world,{attributes:true,attributeFilter:['class']});
    return {show, close, stage, get id(){return current;}};
  }
  window.WorldDetails = {create};
})();
