/* Eventz redesign (Dec 9): a working calendar on top of the existing drawer.
   Mood cards pick a stretch of days, the day strip picks one day, the kind
   rail narrows by type, the heart saves to My schedule (kept in
   localStorage), and each row opens a detail sheet with a live countdown.
   Extends eventz-tickets.js: it keeps rendering #etLineup underneath, and
   window.EventzTickets.showSchedule still drives the My schedule state. */
(() => {
  'use strict';
  const world = document.querySelector('.world[data-world="eventz"]');
  const root = world && world.querySelector('#ezr');
  const drawer = window.EventzDrawer;
  if (!world || !root || !drawer) return;

  const STORE = 'zaylist.eventz.mine.v1';
  const DAY_MS = 864e5;
  const DAY_COLORS = ['#7B00FF', '#2E5BFF', '#00FFFF', '#2BFF00', '#D4FF00', '#FF7B00', '#FF1FA0'];
  const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const STRIP_DAYS = 63;

  /* Poster art and known end times, the same values eventz-tickets.js uses. */
  const ART = {
    147:'event-demo-147.webp', 148:'event-demo-148.webp', 129:'event-demo-129.webp',
    256:'event-demo-256.webp', 260:'event-demo-260.webp',
    257:'event-demo-257-wide.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp',
    2681:'event-2681.webp', 2682:'event-2682.webp', 2684:'event-2684.webp', 2685:'event-2685.webp', 2686:'event-2686.webp', 2687:'event-2687.webp', 2688:'event-2688.webp', 2689:'event-2689.webp', 2690:'event-2690.webp', 2691:'event-2691.webp', 2692:'event-2692.webp', 2693:'event-2693.webp', 2694:'event-2694.webp', 2695:'event-2695.webp'
  };
  const ENDS = {
    256:'2026-12-03T02:00', 257:'2026-12-03T02:00', 147:'2026-12-04T02:00',
    258:'2026-12-05T08:00', 259:'2026-12-06T09:00', 260:'2026-12-07T06:00',
    148:'2026-12-08T20:00', 129:'2026-12-13T04:00',
    2681:'2027-01-24T19:30', 2682:'2027-01-31T19:30', 2683:'2027-01-20T11:00', 2684:'2027-01-16T21:00', 2685:'2027-01-18T14:55', 2686:'2027-01-05T20:00', 2687:'2027-01-19T20:00', 2688:'2027-01-05T19:00', 2689:'2027-01-06T16:00', 2690:'2027-01-20T16:00', 2691:'2027-01-30T10:30', 2692:'2027-01-01T02:00', 2693:'2027-01-07T02:00', 2694:'2027-01-07T21:00', 2695:'2027-01-08T02:00'
  };
  /* Category tags for the events (the records carry none). The set is
     Tucker's 26 (Dec 11, 2026) — only these, in this order. An event can
     sit under more than one where it genuinely spans two. Age is never a
     category: it stays a fact of the record's own age field. */
  const KINDS = {
    'dance-party':['428','2692'],
    'karaoke':['147','258'],
    'drag':['2694'],
    'live-stage':[],
    'social':['257','256','147','258','259','260'],
    'trivia-games':['2694','2684'],
    'munches':[],
    'support-groups':['2688','2686','2687','2685'],
    'health-services':['148'],
    'classes-workshops':[],
    'wellness-fitness':['260','2689','2690','2691','2681','2682','2683'],
    'kink-play':['428','129'],
    'leather-gear':[],
    'arts-culture':[],
    'markets-fundraisers':[],
    'dance-classes':[],
    'watch-parties':[],
    'dating-singles':[],
    'crafts-making':[],
    'food-meals':[],
    'networking-practical':[],
    'book-clubs':[],
    'vigils-memorials':[],
    'outdoors':[],
    'bar-social':['2693','2695'],
    'volunteering-mutual-aid':[]
  };
  const KIND_TABS = [
    ['all', 'All'],
    ['dance-party', 'Dance Party'], ['karaoke', 'Karaoke'], ['drag', 'Drag'],
    ['live-stage', 'Live Stage'], ['social', 'Social'],
    ['trivia-games', 'Trivia & Games'], ['munches', 'Munches'],
    ['support-groups', 'Support Groups'],
    ['health-services', 'Health & Services'],
    ['classes-workshops', 'Classes & Workshops'],
    ['wellness-fitness', 'Wellness & Fitness'],
    ['kink-play', 'Kink & Play'], ['leather-gear', 'Leather & Gear'],
    ['arts-culture', 'Arts & Culture'],
    ['markets-fundraisers', 'Markets & Fundraisers'],
    ['dance-classes', 'Dance Classes'], ['watch-parties', 'Watch Parties'],
    ['dating-singles', 'Dating & Singles'],
    ['crafts-making', 'Crafts & Making'], ['food-meals', 'Food & Meals'],
    ['networking-practical', 'Networking & Practical'],
    ['book-clubs', 'Book Clubs'],
    ['vigils-memorials', 'Vigils & Memorials'], ['outdoors', 'Outdoors'],
    ['bar-social', 'Bar Social'],
    ['volunteering-mutual-aid', 'Volunteering & Mutual Aid']
  ];
  const AREAS = {
    '97216':'Outer SE', '97214':'Central Eastside', '97232':'Kerns',
    '97209':'Old Town', '97217':'N Mississippi'
  };

  const ICON = {
    moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M16 3.5v3M14.5 5h3"/>',
    spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    week:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2"/>',
    ahead:'<path d="M4 12h14M13 6l6 6-6 6"/><path d="M4 6v12"/>',
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    tag:'<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3-8.7 8.7z"/><circle cx="8" cy="8" r="1.4"/>',
    people:'<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M15.5 14.2c2.4-.3 4.4 1.2 5 4.3"/>',
    share:'<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12v7.5h14V12"/>',
    chat:'<path d="M4 5.5h16v10H9.5L5 19.5v-4H4z"/>',
    close:'<path d="M6 6l12 12M18 6 6 18"/>',
    open:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',
    cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
  };
  const svg = (name, size = 24) => '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICON[name] + '</svg>';

  const MOODS = [
    {key:'tonight', label:'Tonight', icon:'moon', color:'#FF1FA0'},
    {key:'weekend', label:'This weekend', icon:'spark', color:'#FF7B00'},
    {key:'week', label:'This week', icon:'week', color:'#00FFFF'},
    {key:'ahead', label:'Coming up', icon:'ahead', color:'#2BFF00'}
  ];

  const state = {range:'ahead', day:null, kind:'all', mine:false};

  /* ---------- helpers ---------- */
  const now = () => (window.demoCalendarNow ? window.demoCalendarNow() : new Date());
  const dayStart = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const pad = n => (n < 10 ? '0' : '') + n;
  const two = n => pad(Math.max(0, n));
  const sameDay = (a, b) => a && b && dayStart(a).getTime() === dayStart(b).getTime();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
  const time12 = d => { let h = d.getHours() % 12 || 12; return h + ':' + pad(d.getMinutes()) + (d.getHours() < 12 ? ' AM' : ' PM'); };
  const dayLabel = d => DOW[d.getDay()] + ' ' + MONTHS[d.getMonth()] + ' ' + d.getDate();
  const dayColor = d => DAY_COLORS[d.getDay()];
  const nextMonday = d => addDays(dayStart(d), ((8 - d.getDay()) % 7) || 7);
  function hash(id) { let h = 7; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }

  /* ---------- schedule store (hearts, persisted) ---------- */
  function readStore() {
    try { const raw = localStorage.getItem(STORE); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeStore(ids) {
    try { localStorage.setItem(STORE, JSON.stringify(ids)); } catch (e) { /* private mode: keep it in memory */ }
  }
  function isMine(id) { return !!drawer.interested(id) || !!drawer.saved(id); }
  function persist() { writeStore(Object.keys(drawer.records).filter(id => drawer.interested(id)).concat((window.DemoOutings?.all() || []).map(o => o.id).filter(id => drawer.interested(id)))); }
  function restore() {
    const stored = readStore();
    if (!Array.isArray(stored)) { persist(); return; } /* first visit: keep the demo's seeded hearts */
    const want = new Set(stored.map(String));
    const changed = [];
    for (const id of Object.keys(drawer.records)) {
      if (!!drawer.interested(id) !== want.has(id)) { drawer.toggleInterest(id); changed.push(id); }
    }
    for (const id of want) if (!drawer.records[id] && !drawer.interested(id)) drawer.toggleInterest(id);
    changed.forEach(id => document.dispatchEvent(new CustomEvent('demo:event-interest-changed', {detail:id})));
  }
  function toggleMine(id) {
    const on = drawer.toggleInterest(id);
    persist();
    document.dispatchEvent(new CustomEvent('demo:event-interest-changed', {detail:id}));
    queueMicrotask(() => document.dispatchEvent(new Event('demo:event-schedule-changed')));
    return on;
  }

  /* ---------- data ---------- */
  function events() {
    const list = Object.entries(drawer.records).map(([id, e]) => {
      const start = window.demoEventStart ? window.demoEventStart(id) : null;
      if (!start || isNaN(start)) return null;
      const end = ENDS[id] ? new Date(ENDS[id]) : new Date(start.getTime() + 4 * 36e5);
      const zip = (/\b(97\d{3})\b/.exec(e.addr || '') || [])[1];
      const kinds = Object.keys(KINDS).filter(k => KINDS[k].includes(id));
      return {
        id, title:e.t, venue:e.v, start, end, adm:e.adm, age:e.age, addr:e.addr || '',
        area:AREAS[zip] || 'Portland', about:e.d || '', kinds,
        poster:e.poster || e.flyer || (ART[id] ? './landing-art/' + ART[id] : '')
      };
    }).filter(Boolean);
    const outings = (window.DemoOutings?.all() || []).filter(o => o.status !== 'Cancelled').map(o => {
      const start = new Date(o.date + 'T' + o.time);
      return {
        id:o.id, title:o.title, venue:o.spotName, start, end:new Date(start.getTime() + 3 * 36e5),
        adm:'Free', age:'18_PLUS', addr:'', area:'Outdoors', about:o.description || '', kinds:['outdoors'],
        poster:window.DemoOutingArt ? window.DemoOutingArt(o.spot) : '', outing:true
      };
    }).filter(o => !isNaN(o.start));
    return list.concat(outings).sort((a, b) => a.start - b.start);
  }

  function rangeWindow(key, t = now()) {
    const today = dayStart(t);
    if (key === 'tonight') return [t, addDays(today, 1)];
    if (key === 'week') return [t, nextMonday(t)];
    if (key === 'weekend') {
      const mon = nextMonday(t);
      const fri = addDays(mon, -3);
      return [t > fri ? t : fri, mon];
    }
    return [t, new Date(8.64e15)];
  }
  /* An event is shown for a window when it is still on (not ended) and starts
     before the window closes. "Tonight" also keeps today's events that are on now. */
  function inWindow(e, [from, to], t = now()) {
    const live = e.start <= t && e.end > t;
    return e.end > from && e.start < to && (e.start >= from || live);
  }
  function onDay(e, day, t = now()) {
    const s = dayStart(day), n = addDays(s, 1);
    return e.start >= s && e.start < n && e.end > t;
  }
  function kindMatch(e, kind) { return kind === 'all' || e.kinds.includes(kind); }

  function dateFiltered(list, t = now()) {
    if (state.mine) return list.filter(e => isMine(e.id) && e.end > t);
    if (state.day) return list.filter(e => onDay(e, state.day, t));
    return list.filter(e => inWindow(e, rangeWindow(state.range || 'ahead', t)));
  }
  function visible(list) { return dateFiltered(list).filter(e => kindMatch(e, state.kind)); }

  function price(e) {
    return ({'Door fee':'Door fee', 'Ticketed':'Ticketed', 'Free':'Free', 'Donation':'Pay what you can'}[e.adm]) || 'Price TBC';
  }
  function age(e) { return e.age === '21_PLUS' ? '21+' : e.age === 'ALL_AGES' ? 'All ages' : e.age === '18_PLUS' ? '18+' : 'Age TBC'; }
  function countdown(e, t = now()) {
    const ms = e.start - t;
    if (ms <= 0) return e.end > t ? {label:'ON NOW', live:true, text:'Ends ' + time12(e.end)} : {label:'ENDED', text:'Ended ' + time12(e.end)};
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    if (d >= 1) return {label:'IN ' + d + 'D ' + two(h) + 'H', text:d + ' days ' + h + ' hours to go'};
    return {label:two(h) + ':' + two(m) + ':' + two(sec), text:h + ' hours ' + m + ' minutes to go', soon:true};
  }

  /* ---------- build the frame once ---------- */
  root.innerHTML =
    '<header class="ezr-head">' +
      '<p class="ezr-kicker">EVENTZ / PORTLAND</p>' +
      '<h2 class="ezr-title" id="ezrTitle">What&rsquo;s on</h2>' +
    '</header>' +
    '<div class="ezr-moods" role="group" aria-label="When">' +
      MOODS.map(m => '<button type="button" class="ezr-mood" data-ezr-range="' + m.key + '" style="--mood:' + m.color + '" aria-pressed="false">' +
        '<span class="ezr-mood-icon">' + svg(m.icon, 26) + '</span>' +
        '<span class="ezr-mood-label">' + m.label + '</span>' +
        '<span class="ezr-mood-sub" data-ezr-sub></span>' +
        '<span class="ezr-mood-n" data-ezr-n>00</span>' +
      '</button>').join('') +
    '</div>' +
    '<div class="ezr-strip-head">' +
      '<span class="ezr-month" id="ezrMonth" aria-live="polite"></span>' +
      '<button type="button" class="ezr-today" id="ezrToday">Today</button>' +
    '</div>' +
    '<div class="ezr-strip" id="ezrStrip" role="listbox" aria-label="Pick a day"></div>' +
    '<div class="ezr-countrow">' +
      '<p class="ezr-count" id="ezrCount" aria-live="polite">00 EVENTZ</p>' +
      '<p class="ezr-context" id="ezrContext"></p>' +
    '</div>' +
    '<div class="segtabs ezr-kinds" id="ezrKinds" role="tablist" aria-label="Kind of event">' +
      KIND_TABS.map(([k, l]) => '<button type="button" role="tab" data-ezr-kind="' + k + '" aria-selected="false">' + l + '<small data-ezr-kn></small></button>').join('') +
    '</div>' +
    '<div class="ezr-list" id="ezrList" role="tabpanel" aria-labelledby="ezrCount"></div>';

  const strip = root.querySelector('#ezrStrip');
  const list = root.querySelector('#ezrList');
  const countEl = root.querySelector('#ezrCount');
  const contextEl = root.querySelector('#ezrContext');
  const monthEl = root.querySelector('#ezrMonth');
  const titleEl = root.querySelector('#ezrTitle');
  world.classList.add('ezr-on');

  const detail = WorldDetails.create('eventz','EVENTZ',describeEvent,eventAction);
  const closeSheet = detail.close;
  const directory=worldBrowse({
    name:'Eventz',copy:['Portland · Eventz','What’s happening?','Find a show, a dance floor or a new crowd.','Post event'],
    placeholder:'Search events or venues',location:'Portland',
    modes:[['browse','Discover'],['saved','Saved']],
    filters:[['all','All categories'],...KIND_TABS.slice(1).filter(([key])=>events().some(e=>e.kinds.includes(key))||key==='outdoors')],
    sorts:[['time','Soonest'],['reverse','Latest'],['az','A–Z']],
    title:'Upcoming events',savedTitle:'My schedule',singular:'event',plural:'events',empty:'No saved events here',
    filtered:()=>!!state.day||state.range!=='ahead',spotlight:'In the spotlight',openLabel:'View event',save:toggleMine,isSaved:id=>drawer.interested(id),
    open:openSheet,post:()=>window.DemoFlows.open('G10'),
    onMode(mode){
      state.day=null;state.range='ahead';state.kind='all';
      state.mine=mode==='saved';setMine(state.mine);
      render();
    }
  });
  world.classList.add('gm-on','wb-eventz');
  world.insertBefore(directory.root,root);
  directory.extra.append(root);
  strip.after(root.querySelector('.ezr-moods'));
  const nav=world.querySelector('.et-actions');
  const discover=nav.querySelector('[data-et-action="discover"]');
  discover.onclick=()=>directory.root.querySelector('[data-value="browse"]').click();
  const tools=directory.root.querySelector('.gm-modes');
  for(const action of ['submit','mizzed']){
    const original=nav.querySelector('[data-et-action="'+action+'"]');
    original.hidden=true;
    const proxy=document.createElement('button');
    proxy.type='button';
    proxy.className='gm-button';
    proxy.textContent=action==='submit'?'Flyer Wall':'Mizzed';
    proxy.onclick=()=>original.click();
    tools.append(proxy);
  }
  const post=world.querySelector('[data-et-action="submit"]');
  post.textContent='Flyer Wall';
  post.addEventListener('click',e=>{e.stopPropagation();document.getElementById('ticketBtn').click()});
  function refreshDirectory(items){
    const mode=state.mine?'saved':directory.mode==='saved'?'browse':directory.mode;
    nav.querySelector('[data-et-action="schedule"]').setAttribute('aria-pressed',String(state.mine));
    discover.setAttribute('aria-pressed',String(!state.mine));
    directory.update(items.map(e=>({
      id:e.id,title:e.title,src:e.poster||'../brand/sections/eventz.svg',tags:e.kinds,going:drawer.saved(e.id),
      dayColor:dayColor(e.start),cat:dayLabel(e.start)+' · '+time12(e.start),seller:e.venue,area:e.area,
      price:price(e)+' · '+age(e),note:e.about
    })),mode);
  }
  /* ---------- day strip ---------- */
  function buildStrip() {
    const t = now(), today = dayStart(t), all = events();
    const cells = [];
    for (let i = 0; i < STRIP_DAYS; i++) {
      const d = addDays(today, i);
      const n = all.filter(e => onDay(e, d, t)).length;
      cells.push('<button type="button" role="option" class="ezr-day' + (n ? '' : ' is-empty') + '" data-ezr-day="' + d.getTime() + '" style="--day:' + dayColor(d) + '" aria-selected="false" aria-label="' + dayLabel(d) + ', ' + (n ? n + (n === 1 ? ' event' : ' events') : 'no events') + '">' +
        '<span class="ezr-dow">' + (i === 0 ? 'TODAY' : DOW[d.getDay()]) + '</span>' +
        '<span class="ezr-date">' + d.getDate() + '</span>' +
        '<span class="ezr-dots" aria-hidden="true">' + '<i></i>'.repeat(Math.min(n, 3)) + '</span>' +
      '</button>');
    }
    strip.innerHTML = cells.join('');
    strip.dataset.built = today.toDateString();
  }
  function syncMonth() {
    const cells = [...strip.children];
    const left = strip.scrollLeft + 4;
    const first = cells.find(c => c.offsetLeft + c.offsetWidth > left) || cells[0];
    if (!first) return;
    const d = new Date(Number(first.dataset.ezrDay));
    monthEl.textContent = MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  strip.addEventListener('scroll', () => requestAnimationFrame(syncMonth), {passive:true});

  /* ---------- rows ---------- */
  function scheduleHeart(e) {
    const heartOn = !!drawer.interested(e.id);
    return '<button type="button" class="ezr-heart" data-ezr-heart="' + esc(e.id) + '" aria-pressed="' + heartOn + '" aria-label="' + (heartOn ? 'Remove ' : 'Add ') + esc(e.title) + (heartOn ? ' from' : ' to') + ' My schedule">' + svg('heart', 20) + '</button>';
  }
  function row(e, t) {
    const c = countdown(e, t);
    const mine = isMine(e.id);
    return '<article class="ezr-row' + (mine ? ' is-mine' : '') + '" data-ezr-open="' + esc(e.id) + '" style="--day:' + dayColor(e.start) + '" tabindex="0" aria-label="' + esc(e.title) + ', ' + dayLabel(e.start) + ' ' + time12(e.start) + ' at ' + esc(e.venue) + '. Open details.">' +
      '<div class="ezr-thumb">' + (e.poster ? '<img alt="" loading="lazy" src="' + esc(e.poster) + '">' : '') + '</div>' +
      '<div class="ezr-body">' +
        '<p class="ezr-when"><span class="ezr-dayname">' + DOW[e.start.getDay()] + ' ' + e.start.getDate() + '</span> ' + time12(e.start) +
          (c.live ? ' <span class="ezr-live">ON NOW</span>' : '') + '</p>' +
        '<h3 class="ezr-name">' + esc(e.title) + '</h3>' +
        '<p class="ezr-where">' + esc(e.venue) + ' &middot; ' + esc(e.area) + '</p>' +
        '<p class="ezr-meta">' + esc(price(e).toUpperCase()) + ' &middot; ' + age(e).toUpperCase() + '</p>' +
      '</div>' +
      scheduleHeart(e) +
    '</article>';
  }

  function nextDayWithEvents(all, from) {
    const t = now();
    for (let i = 1; i < STRIP_DAYS; i++) {
      const d = addDays(from, i);
      if (all.some(e => onDay(e, d, t) && kindMatch(e, state.kind))) return d;
    }
    return null;
  }

  function emptyState(all) {
    if (state.mine) {
      return '<div class="ezr-empty">' + svg('heart', 28) +
        '<p class="ezr-empty-title">Nothing saved yet</p>' +
        '<p class="ezr-empty-copy">Tap the heart on any event and it lands here, with a countdown. Saved on this phone.</p>' +
        '<div class="ezr-empty-actions"><button type="button" class="ezr-btn" data-ezr-go="week">See this week</button></div></div>';
    }
    const kindName = (KIND_TABS.find(k => k[0] === state.kind) || [])[1];
    const where = state.day ? dayLabel(state.day).toLowerCase().replace(/^\w/, c => c.toUpperCase()) : (MOODS.find(m => m.key === state.range) || {}).label;
    const next = state.day ? nextDayWithEvents(all, state.day) : null;
    let actions = '';
    if (next) actions += '<button type="button" class="ezr-btn" data-ezr-jump="' + next.getTime() + '">Next up: ' + dayLabel(next) + '</button>';
    if (state.kind !== 'all') actions += '<button type="button" class="ezr-btn ghost" data-ezr-kindreset>Show all kinds</button>';
    else if (!next) actions += '<button type="button" class="ezr-btn" data-ezr-go="ahead">See everything coming up</button>';
    return '<div class="ezr-empty">' + svg('cal', 28) +
      '<p class="ezr-empty-title">' + (state.kind !== 'all' ? 'No ' + esc(kindName.toLowerCase()) + ' ' : 'Nothing listed ') + (state.day ? 'on ' : 'for ') + esc(where.toLowerCase()) + '</p>' +
      '<p class="ezr-empty-copy">' + (state.day ? 'Quiet night. Try another day on the strip.' : 'Try another kind or a wider stretch of days.') + '</p>' +
      (actions ? '<div class="ezr-empty-actions">' + actions + '</div>' : '') + '</div>';
  }

  function grouped(items) {
    const out = [];
    let last = '';
    for (const e of items) {
      const key = dayStart(e.start).toDateString();
      if (key !== last) {
        const d = dayStart(e.start);
        out.push('<h3 class="ezr-dayhead" style="--day:' + dayColor(d) + '"><span>' + (sameDay(d, now()) ? 'TODAY' : DOW[d.getDay()]) + '</span> ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + '</h3>');
        last = key;
      }
      out.push(row(e, now()));
    }
    return out.join('');
  }

  /* ---------- render ---------- */
  let lastIds = null;
  function applyToLineup() {
    const lineup = world.querySelector('#etLineup');
    if (!lineup || !lastIds) return;
    lineup.querySelectorAll('.et-flyer[data-event]').forEach(c => { c.hidden = !lastIds.has(String(c.dataset.event)); });
    lineup.querySelectorAll('.et-day-group').forEach(g => {
      const cards = g.querySelectorAll('.et-flyer[data-event]');
      g.hidden = cards.length > 0 && ![...cards].some(c => !c.hidden);
    });
  }
  { const lu = world.querySelector('#etLineup');
    if (lu) new MutationObserver(() => applyToLineup()).observe(lu, {childList:true, subtree:true}); }
  function render() {
    const t = now();
    if (strip.dataset.built !== dayStart(t).toDateString()) buildStrip();
    const all = events();

    /* mood cards: selected outline, live counts, date ranges */
    root.querySelectorAll('[data-ezr-range]').forEach(b => {
      const key = b.dataset.ezrRange;
      const on = !state.mine && !state.day && state.range === key;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('on', on);
      const win = rangeWindow(key, t);
      const n = all.filter(e => inWindow(e, win) && kindMatch(e, state.kind)).length;
      b.querySelector('[data-ezr-n]').textContent = pad(n);
      const end = addDays(win[1], -1);
      b.querySelector('[data-ezr-sub]').textContent =
        key === 'tonight' ? dayLabel(t)
        : key === 'ahead' ? 'All dates'
        : key === 'weekend' ? MONTHS[win[0].getMonth()] + ' ' + win[0].getDate() + '-' + end.getDate()
        : 'To ' + dayLabel(end);
    });

    /* day strip: selected day outline, range underline */
    const win = state.day || state.mine ? null : rangeWindow(state.range, t);
    strip.querySelectorAll('[data-ezr-day]').forEach(b => {
      const d = new Date(Number(b.dataset.ezrDay));
      const sel = !state.mine && state.day && sameDay(d, state.day);
      b.setAttribute('aria-selected', String(!!sel));
      b.classList.toggle('on', !!sel);
      b.classList.toggle('in-range', !!win && d < win[1] && addDays(d, 1) > win[0]);
    });

    /* kinds: counts within the date filter */
    const dated = dateFiltered(all, t);
    root.querySelectorAll('[data-ezr-kind]').forEach(b => {
      const k = b.dataset.ezrKind;
      const on = state.kind === k;
      b.setAttribute('aria-selected', String(on));
      b.classList.toggle('on', on);
      const n = dated.filter(e => kindMatch(e, k)).length;
      b.querySelector('[data-ezr-kn]').textContent = ' ' + n;
      b.classList.toggle('is-zero', !n);
    });

    const items = dated.filter(e => kindMatch(e, state.kind));
    countEl.textContent = pad(items.length) + (items.length === 1 ? ' EVENT' : ' EVENTZ');
    titleEl.textContent = state.mine ? 'My schedule' : 'What’s on';
    contextEl.textContent = state.mine ? 'SAVED ON THIS PHONE'
      : state.day ? dayLabel(state.day)
      : (MOODS.find(m => m.key === state.range) || {}).label.toUpperCase();
    root.classList.toggle('is-mine', state.mine);
    /* Dec 9 (Tucker): the existing flyer cards stay the list and still open in
       the drawer; the filters above narrow them. This list only carries the
       empty state. */
    list.innerHTML = items.length ? '' : emptyState(all);
    lastIds = new Set(items.map(e => String(e.id)));
    applyToLineup();
    if (state.mine) {
      list.insertAdjacentHTML('beforeend', '<button type="button" class="ezr-btn ghost ezr-attend" data-ezr-attend>' + svg('people', 18) + 'Attendance and event chats</button>');
    }
    list.querySelectorAll('img').forEach(img => img.addEventListener('error', () => img.remove(), {once:true}));
    syncDetail();
    refreshDirectory(state.mine?all.filter(e=>e.end>t):items);
  }

  function scrollDayIntoView(day) {
    const b = strip.querySelector('[data-ezr-day="' + dayStart(day).getTime() + '"]');
    if (b) strip.scrollTo({left:Math.max(0, b.offsetLeft - 8), behavior:'smooth'});
  }

  /* ---------- detail sheet ---------- */
  function describeEvent(id) {
    const all = events(), e = all.find(x => x.id === id);
    if (!e) return null;
    const c = countdown(e, now());
    const related = all.filter(x => x.id !== id && x.end > now())
      .sort((a,b) => Number(b.venue === e.venue) - Number(a.venue === e.venue) ||
        Math.abs(a.start-e.start) - Math.abs(b.start-e.start)).slice(0,4);
    const button = (key, text, primary = false) =>
      '<button type="button" class="gm-button'+(primary?' gm-primary':'')+'" data-wd="'+key+'">'+text+'</button>';
    const ended = e.end <= now();
    return {
      color:dayColor(e.start), title:e.title, image:e.poster, inspect:'View flyer', heart:scheduleHeart(e),
      kicker:dayLabel(e.start),status:'<span class="gm-availability" role="timer" data-ezr-cd>'+c.label+'</span>',
      meta:time12(e.start)+' to '+time12(e.end)+(sameDay(e.start,e.end)?'':' (+1 day)') ,
      body:'<div class="wd-venue"><b>'+esc(e.venue)+'</b><br>'+esc(e.addr || e.area)+'</div>'+
        window.ForecastLine.event(e.start, id, e.addr, e.outing ? e.venue : '')+
        '<div class="flyer-facts"><span>'+esc(price(e))+'</span><span>'+esc(age(e))+'</span>'+(e.area?'<span>'+esc(e.area)+'</span>':'')+'</div>'+
        '<div class="gm-detail-actions">'+
        (e.outing ? button('more','Outing details',true) : ended ? button('mizzed','Find someone in Mizzed',true) :
          button('rsvp',drawer.saved(id)?'Going · Edit RSVP':'RSVP',true)+button('ride','Ridez')+button('after','Afterz'))+
        (e.outing?'':button('share','Share'))+button('chat','Inbox')+'</div><p data-ezr-note role="status" hidden></p>'+
        '<p class="gm-description">'+esc(e.about)+'</p>'+
        (!e.outing?'<footer class="gm-detail-footer">'+button('more','Lineup & event tools')+'</footer>':''),
      more:'More Eventz', related:related.map(x=>({id:x.id,title:x.title,image:x.poster,meta:dayLabel(x.start)+' · '+time12(x.start)}))
    };
  }
  function eventAction(key,id,btn) {
    if (btn.hasAttribute('data-ezr-heart')) return toggleMine(id);
    const e = events().find(x=>x.id===id);
    if (!e) return;
    if (key==='share') share(id, detail.stage.querySelector('[data-ezr-note]'));
    if (key==='rsvp') window.openForm('rsvp',{event:id,on:drawer.saved(id)});
    if (key==='after') window.openForm('afterzEvent',{event:id});
    if (key==='ride') window.DemoFlows.open('G27',{mode:'Get a ride',event:e.title+' · '+e.venue});
    if (key==='chat') document.getElementById('mailBtn').click();
    if (key==='mizzed') window.DemoFlows.open('G17',{eventsOnly:'1',eventId:id});
    if (key==='more') drawer.openTools(id,btn);
  }
  function openSheet(id, trigger) {
    if (!world.classList.contains('active')) window.openEventz();
    return detail.show(String(id),trigger);
  }
  function syncDetail() {
    const id=detail.id;
    if (!id) return;
    if(!drawer.records[id] && window.DemoOutings?.get(id)?.status!=='Scheduled') return closeSheet();
    const h=detail.stage.querySelector('[data-ezr-heart]');
    const on=!!drawer.interested(id);
    h.setAttribute('aria-pressed',String(on));
    h.setAttribute('aria-label',(on?'Remove ':'Add ')+detail.stage.querySelector('h2').textContent+(on?' from':' to')+' My schedule');
    const rsvp=detail.stage.querySelector('[data-wd="rsvp"]');
    if(rsvp) rsvp.textContent=drawer.saved(id)?'Going · Edit RSVP':'RSVP';
  }
  async function share(id, note) {
    const e = events().find(x => x.id === String(id));
    if (!e) return;
    const url = location.href.split('#')[0] + '#event-' + encodeURIComponent(e.id);
    const text = e.title + ', ' + dayLabel(e.start) + ' ' + time12(e.start) + ' at ' + e.venue;
    const say = msg => { if (note) { note.textContent = msg; note.hidden = false; } };
    try {
      if (navigator.share) { await navigator.share({title:e.title, text, url}); say('Shared.'); return; }
    } catch (err) { if (err && err.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); say('Link copied. Paste it anywhere.'); }
    catch (err) { say('Copy this link: ' + url); }
  }

  /* ---------- schedule mode, tied to eventz-tickets' showSchedule ---------- */
  const backBtn = world.querySelector('#etSchedule');
  function setMine(on) {
    if (window.EventzTickets?.showSchedule) window.EventzTickets.showSchedule(on);
    else { state.mine = on; render(); }
  }
  if (backBtn) {
    new MutationObserver(() => {
      const on = !backBtn.hidden;
      if (state.mine !== on) { state.mine = on; render(); }
    }).observe(backBtn, {attributes:true, attributeFilter:['hidden']});
    state.mine = !backBtn.hidden;
  }
  /* My schedule shows the saved list right here; the attendance flow it
     used to open stays one tap away at the bottom of that list. */
  const schedBtn = world.querySelector('.et-actions [data-et-action="schedule"]');
  if (schedBtn) {
    schedBtn.setAttribute('aria-controls', 'ezrList');
    schedBtn.addEventListener('click', ev => {
      ev.stopPropagation();
      directory.root.querySelector('[data-action="mode"][data-value="'+(state.mine?'browse':'saved')+'"]').click();
      directory.root.scrollIntoView({block:'start'});
    });
  }

  /* ---------- events ---------- */
  root.addEventListener('click', ev => {
    const t = ev.target;
    const heart = t.closest('[data-ezr-heart]');
    if (heart) {
      ev.stopPropagation();
      toggleMine(heart.dataset.ezrHeart);
      heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop');
      render();
      const again = root.querySelector('[data-ezr-heart="' + CSS.escape(heart.dataset.ezrHeart) + '"]');
      if (again) { again.classList.add('pop'); again.focus({preventScroll:true}); }
      else countEl.focus?.();
      return;
    }
    const mood = t.closest('[data-ezr-range]');
    if (mood) {
      if (state.mine) setMine(false);
      state.range = mood.dataset.ezrRange; state.day = null; render();
      const first = strip.querySelector('.in-range'); if (first) strip.scrollTo({left:Math.max(0, first.offsetLeft - 8), behavior:'smooth'});
      return;
    }
    const day = t.closest('[data-ezr-day]');
    if (day) {
      if (state.mine) setMine(false);
      const d = new Date(Number(day.dataset.ezrDay));
      if (state.day && sameDay(state.day, d)) { state.day = null; } else { state.day = d; }
      render(); return;
    }
    if (t.closest('#ezrToday')) {
      if (state.mine) setMine(false);
      state.day = dayStart(now()); render(); strip.scrollTo({left:0, behavior:'smooth'}); return;
    }
    const kind = t.closest('[data-ezr-kind]');
    if (kind) { state.kind = kind.dataset.ezrKind; render(); kind.scrollIntoView({block:'nearest', inline:'nearest', behavior:'smooth'}); return; }
    const jump = t.closest('[data-ezr-jump]');
    if (jump) { state.day = new Date(Number(jump.dataset.ezrJump)); render(); scrollDayIntoView(state.day); return; }
    if (t.closest('[data-ezr-kindreset]')) { state.kind = 'all'; render(); return; }
    const go = t.closest('[data-ezr-go]');
    if (go) { if (state.mine) setMine(false); state.range = go.dataset.ezrGo; state.day = null; state.kind = 'all'; render(); return; }
    if (t.closest('[data-ezr-attend]')) { window.DemoFlows?.open('G08', {view:'schedule'}); return; }
    const card = t.closest('[data-ezr-open]');
    if (card) openSheet(card.dataset.ezrOpen, card);
  });
  root.addEventListener('keydown', ev => {
    const card = ev.target.closest && ev.target.closest('[data-ezr-open]');
    if (card && ev.target === card && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); openSheet(card.dataset.ezrOpen, card); }
    const day = ev.target.closest && ev.target.closest('[data-ezr-day]');
    if (day && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) {
      ev.preventDefault();
      const sib = ev.key === 'ArrowRight' ? day.nextElementSibling : day.previousElementSibling;
      if (sib) sib.focus();
    }
  });
  /* Keep in step with hearts and saves made elsewhere (event card, flyer wall). */
  let pending = 0;
  const soon = () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(() => { persist(); render(); }); };
  document.addEventListener('demo:event-interest-changed', soon);
  document.addEventListener('demo:event-schedule-changed', soon);
  document.addEventListener('demo:outings-changed', soon);
  const wall = document.getElementById('flyerwall');
  if (wall) wall.addEventListener('click', ev => { if (ev.target.closest('.fx-heart')) setTimeout(soon, 0); });

  /* Countdown tick: rows flip to ON NOW, the open sheet counts down. */
  let lastMinute = -1;
  setInterval(() => {
    if (document.hidden || !world.classList.contains('active')) return;
    const t = now();
    if (detail.id) {
      const e = events().find(x => x.id === detail.id);
      const el = detail.stage.querySelector('[data-ezr-cd]');
      if (e && el) el.textContent = countdown(e, t).label;
    }
    const minute = Math.floor(t.getTime() / 60000);
    if (minute !== lastMinute) {
      const first = lastMinute === -1;
      lastMinute = minute;
      if (!first && !detail.id && !list.contains(document.activeElement)) render();
    }
  }, 1000);

  function sharedEvent() {
    const id = /^#event-([a-zA-Z0-9-]+)$/.exec(location.hash)?.[1];
    if (id && drawer.records[id]) openSheet(id);
  }
  window.addEventListener('hashchange',sharedEvent);
  window.addEventListener('load',()=>requestAnimationFrame(sharedEvent),{once:true});
  restore();
  render();
  requestAnimationFrame(syncMonth);
  window.EventzRedesign = {deck:()=>events().filter(e=>isMine(e.id)).map(e=>({...e,past:e.end<now(),date:dayLabel(e.start),color:dayColor(e.start)})), render, open:openSheet, close:closeSheet, state, isMine, toggle:toggleMine};
})();
