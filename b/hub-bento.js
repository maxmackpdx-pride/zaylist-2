/* Deck reads the wallet and each room's own saved records. */
(() => {
  const hub = document.querySelector('.world[data-world="hub"]');
  const deck = hub.querySelector('#deckCards');
  const api = window.DemoFlows;
  const needs = new Map();
  function providers() {
    const key = 'demo.needz.hearts.' + api.user();
    if (!needs.has(key)) {
      let names = [];
      try { names = JSON.parse(localStorage.getItem(key)); } catch {}
      needs.set(key, new Set(Array.isArray(names) ? names : []));
    }
    return needs.get(key);
  }
  const subscribers = new Set();
  window.DeckNeeds = {
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    has: name => providers().has(name),
    toggle(name) {
      const saved = providers();
      if (saved.has(name)) saved.delete(name);
      else saved.add(name);
      try { localStorage.setItem('demo.needz.hearts.' + api.user(), JSON.stringify([...saved])); } catch {}
      subscribers.forEach(fn => fn());
      refresh();
    }
  };

  function node(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function dateLabel(date) {
    return date.toLocaleString('en-US', {weekday:'short', month:'short', day:'numeric', hour:'numeric', minute:'2-digit'});
  }
  function card(item, gift) {
    const button = node(gift ? 'article' : 'button', gift ? 'hb-saved-card deck-gift' : 'hb-saved-card');
    if (!gift) button.type = 'button';
    if (item.image) {
      const img = node('img', 'deck-art');
      img.alt = '';
      img.loading = 'lazy';
      img.src = item.image;
      img.onerror = () => img.remove();
      button.append(img);
    }
    if (gift) button.append(node('span', 'deck-label', item.label));
    button.append(node('strong', '', item.title), node('span', 'deck-meta', item.meta));
    if (gift) {
      const actions = node('div', 'deck-actions');
      for (const pass of item.passes) {
        const action = node('button', 'deck-action', pass.kind === 'Drink' ? 'Drink pass' : 'Show pass');
        action.type = 'button';
        action.onclick = pass.open;
        actions.append(action);
      }
      button.append(actions);
    } else button.onclick = () => item.open(button);
    return button;
  }
  function row(title, items, color, gift = false) {
    if (!items.length) return;
    const section = node('section', 'deck-section');
    section.style.setProperty('--deck-color', color);
    const rail = node('div', 'deck-rail');
    rail.append(...items.map(item => card(item, gift)));
    section.append(node('h3', '', title), rail);
    deck.append(section);
  }

  function render() {
    const member = api.deck();
    const now = window.demoCalendarNow();
    const byEvent = new Map();
    for (const pass of member.passes) {
      if (!byEvent.has(pass.event)) byEvent.set(pass.event, []);
      byEvent.get(pass.event).push({...pass, open: () => api.open('G12', {event:pass.event, pass:pass.code})});
    }
    const gifts = [...byEvent.values()].map(passes => {
      const pass = passes.find(p => p.kind === 'Guest') || passes[0];
      return {
        passes,
        title: pass.entry.title,
        start: new Date(pass.entry.start),
        label: pass.label || (pass.kind === 'Guest' ? 'Free cover' : pass.kind + ' pass'),
        meta: pass.entry.venue + ' · ' + dateLabel(new Date(pass.entry.start)),
        open: pass.open
      };
    }).sort((a,b) => a.start - b.start);

    const events = new Map();
    for (const e of member.events) {
      const start = new Date(e.start);
      events.set(String(e.id), {title:e.title, start, end:new Date(start.getTime() + 4*3600000),
        image:e.flyer, meta:dateLabel(start) + ' · ' + e.venue, open:() => api.open('G07', {event:e.id})});
    }
    for (const e of window.EventzRedesign.events()) {
      if (!window.EventzDrawer.interested(e.id)) continue;
      events.set(String(e.id), { ...e, image:e.poster, meta:dateLabel(e.start) + ' · ' + e.venue,
        open:button => window.EventzDrawer.open(e.id, button) });
    }
    const upcoming = [...events.values()].filter(e => e.end > now).sort((a,b) => a.start - b.start);
    const past = [...events.values()].filter(e => e.end <= now).sort((a,b) => b.start - a.start);
    const spots = window.OzSaves.all().map(save => {
      const spot = window.OzSpots.find(s => s.id === save.id);
      return {title:save.name, image:spot?.photo, meta:[spot?.area, ...save.days, ...save.times].filter(Boolean).join(' · '),
        open:button => window.OzHeart.open(save.id, {}, button)};
    });
    const places = window.PlacezDirectory.saved().map(id => window.PlacezDirectory.places.find(p => p.id === id)).filter(Boolean)
      .map(p => ({title:p.name, meta:p.area + ' · ' + p.kind, open:button => window.PlacezDirectory.open(p.id, button)}));
    const resources = [...providers()].map(name => ({title:name, meta:'Provider details',
      open:() => api.open('G29', {resource:name})}));
    const scenes = window.deckScenes().map(s => ({title:s.name, meta:s.kind, open:() => window.openScenez(s.id)}));
    const groups = new Map([
      ['Upcoming events', [upcoming, '#00ffff']], ['Outzide', [spots, '#ff7b00']],
      ['Needz', [resources, '#2bff00']], ['Placez', [places, '#ffffff']], ['Scenez', [scenes, '#ff1fa0']]
    ]);
    function add(category, item) {
      if (!groups.has(category)) groups.set(category, [[], '#d4ff00']);
      groups.get(category)[0].push(item);
    }
    for (const item of window.GlitzMarket?.saved() || []) {
      add(item.sec === 'mine' ? 'Glitz' : item.sec, {title:item.title, meta:item.cat, image:item.src, open:item.open});
    }
    for (const post of member.posts) {
      add(post.category, {title:post.title, meta:'Saved post', open:() => api.open(post.flow, {id:post.id})});
    }
    const count = [...groups.values()].reduce((sum,[items]) => sum + items.length, past.length);
    hub.querySelector('.hb-hearts .hb-n').replaceChildren(String(count), node('small', '', count === 1 ? 'card' : 'cards'));
    hub.querySelector('[data-deck-count]').textContent = gifts.length ? member.passes.length + (member.passes.length === 1 ? ' pass ready' : ' passes ready') : 'Saved cards';
    const next = hub.querySelector('.hb-next');
    const first = gifts[0] || upcoming[0];
    next.replaceChildren(node('span','hb-k', gifts.length ? 'You’re on Zay’list' : 'Your Deck'),
      node('span','hb-t', first?.title || 'Save your favorites'),
      node('span','hb-m', first?.meta || 'Heart a card to keep it here.'));
    if (gifts.length) next.append(node('span','deck-action', first.label + ' · Show pass'));
    next.onclick = gifts.length ? e => { e.stopPropagation(); first.open(); } : null;
    const expanded = deck.querySelector('details')?.open;
    deck.replaceChildren();
    row('You’re on Zay’list', gifts, '#ffdd00', true);
    for (const [title,[items,color]] of groups) row(title,items,color);
    if (!count) deck.append(node('p', 'deck-empty', 'Heart a card to save it in your Deck.'));
    if (past.length) {
      const history = node('details','deck-history');
      history.open = !!expanded;
      history.append(node('summary','', 'Past events · ' + past.length));
      const rail = node('div','deck-rail');
      rail.append(...past.map(item => card(item,false)));
      history.append(rail);
      deck.append(history);
    }
  }

  let pending;
  function refresh() {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      if (hub.classList.contains('active')) render();
    });
  }
  function show(name) {
    hub.querySelectorAll('[data-hb-tab]').forEach(tab => {
      const on = tab.dataset.hbTab === name;
      tab.classList.toggle('on',on);
      tab.setAttribute('aria-selected',String(on));
    });
    hub.querySelectorAll('[data-hb-pane]').forEach(pane => pane.hidden = pane.dataset.hbPane !== name);
    if (name === 'deck' || name === 'hub') render();
  }
  hub.addEventListener('click', e => {
    const tab = e.target.closest('[data-hb-tab],[data-hb-go],[data-hb-hearts]');
    if (tab) show(tab.dataset.hbTab || tab.dataset.hbGo || 'deck');
  });
  document.addEventListener('demo:afterz-pov', () => {
    if (hub.querySelector('[data-hb-tab].on')?.style.display === 'none') show('hub');
    subscribers.forEach(fn => fn());
    refresh();
  });
  new MutationObserver(refresh).observe(hub,{attributes:true,attributeFilter:['class']});
  for (const event of ['demo:deck-change','demo:event-interest-changed','demo:event-schedule-changed']) {
    document.addEventListener(event, refresh);
  }
  document.addEventListener('DOMContentLoaded', () => window.OzSaves.onChange(refresh));
  window.hubShowTab = show;
  window.addEventListener('load',refresh);
})();
