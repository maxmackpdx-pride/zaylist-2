/* Release notes are per member and kept apart from the profile and role data. */
(() => {
  'use strict';
  const api = window.DemoFlows;
  const $ = selector => document.querySelector(selector);
  if (!api || !$('#liveMap') || $('#wnWelcome') || $('#invite-page')) return;
  const coffeeURL = 'https://account.venmo.com/pay?txn=pay&audience=private&recipients=tucker_pdmax&note=Zaylist+-+buy+me+a+coffee';
  const tips = {
    hub: ['Hub', 'Your Deck', 'Gifted covers and passes come first. Heart a card in any world to keep it in your Deck.', 'houz'],
    eventz: ['Eventz', 'Plan your night', 'Save an event to your schedule. Check the weather on the card before you head out.', 'houz'],
    placez: ['Placez', 'Find your spot', 'Pick a mood to discover a spot or search by name. Filter by category, then turn on Open now.', 'placez'],
    afterz: ['Afterz', 'Text an invite', 'Host now or plan for later. Text a link to someone new and they can join from the invite. You approve who gets the address.', 'afterz'],
    outzide: ['Outzide', 'Take it outside', 'Pick a destination, then use Trip planner to organize a visit or arrange a ride.', 'orange'],
    zaydark: ['ZayDark', 'You control when you’re live', 'Go live unmasked to swipe. Mutual likes open in Inbox. City Chat stays on the map.', 'zaydark'],
    mizzed: ['Mizzed', 'Get a second chance', 'Post a missed connection or look by event. Replies go to your Inbox.', 'mizzed'],
    ridez: ['Ridez', 'Need a ride or offering one?', 'Pick now or later, then choose where you’re headed. Look for the orange route on the map.', 'ridez'],
    houz: ['Our Haüz', 'Find a place or a roommate', 'Browse housing listings and household requests. Follow up in your Inbox.', 'houz'],
    needz: ['Needz', 'Start with what you need', 'Choose from 15 new guides for different situations. Copy a question to ask when you reach out for help.', 'needz'],
    gigz: ['Gigz', 'Put your work out there', 'Use Add to build a talent card with photos and skills. Talent can post it to the Flyer Wall once every 90 days.', 'gigz'],
    glitz: ['Glitz', 'Browse the market', 'Switch between gifts, art and items for sale. Heart a find to save it for later.', 'glitz'],
    scenez: ['Scenez', 'Meet your people', 'Explore local groups and their news. Open Chats to find a room and continue in Inbox.', 'scenez']
  };
  const currentWorld = () => $('#liveMap').dataset.room;
  const actor = () => api.role() === 'visitor' ? null : api.user();
  const prefix = 'zaylist.demo-b.welcome.2.0.';
  const memory = new Map();
  function seen(id) {
    const flags = memory.get(id) || {};
    try { Object.assign(flags, JSON.parse(localStorage.getItem(prefix + id) || '{}')); }
    catch { /* Storage may be unavailable on a private device. */ }
    return flags;
  }
  function remember(id, patch) {
    const flags = Object.assign(seen(id), patch);
    memory.set(id,flags);
    try { localStorage.setItem(prefix + id, JSON.stringify(flags)); } catch {}
  }
  const initial = new URL(performance.getEntriesByType?.('navigation')?.[0]?.name || location.href);
  // Flow startup can consume an incoming URL before this script runs.
  const linked = Boolean(initial.hash || location.hash || api.current ||
    [...initial.searchParams.keys()].some(k => !/^utm_|^(?:v|ref|fbclid|gclid)$/.test(k)));
  const blocker = 'dialog[open], .inbox.open, .dropmenu.open, .formcard.open, .formlayer.open, .openlayer.open, .pov-panel.open, .float-scrim:not([hidden]), .world.active.has-open, .gov-toast, #sheet.dragging, .world.active #dnEdit:not([hidden])';
  const busy = () => document.hidden || api.current || api.hasDraft() || $(blocker) ||
    document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');

  const welcome = document.createElement('dialog');
  welcome.id = 'wnWelcome';
  welcome.setAttribute('aria-labelledby','wnHeading');
  welcome.setAttribute('aria-describedby','wnNote');
  welcome.innerHTML = `
    <section class="wn-paper">
      <header class="wn-art">
        <svg aria-hidden="true" viewBox="0 0 380 115" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wnLight">
              <stop stop-color="#ff285e"/><stop offset=".19" stop-color="#ff7b00"/><stop offset=".36" stop-color="#ffdd00"/>
              <stop offset=".53" stop-color="#2bff00"/><stop offset=".69" stop-color="#00ffff"/><stop offset=".82" stop-color="#0066ff"/><stop offset="1" stop-color="#9a39ff"/>
            </linearGradient>
            <path id="wnCurve" d="M-20 11 Q40 138 190 108 T400 -5" fill="none" stroke="url(#wnLight)"/>
          </defs>
          <use href="#wnCurve" opacity=".4" y="-6"/><use href="#wnCurve" opacity=".2" y="-12"/>
          <use href="#wnCurve" opacity=".1" y="-18"/><use href="#wnCurve" stroke-width="2.5"/>
        </svg>
        <img alt="ZayList" width="2393" height="824" src="./about-redesign/zaylist-primary.svg">
        <button type="button" data-wn="close" aria-label="Close welcome"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
      </header>
      <div class="wn-body">
        <h1 id="wnHeading">Welcome to <span>2.0</span></h1>
        <p id="wnNote">I’ve spent the last six months building this for our community, and I’m so excited to share it with you all. We’re still in beta, so you might run into a few bugs.</p>
        <p class="wn-sign">Tucker</p>
        <div class="wn-list">
          <p><b>Hub</b> Your Deck keeps gifted passes and every card you heart together.</p>
          <p><b>Afterz</b> Text a friend an invite, even if they haven’t joined yet.</p>
          <p><b>Inbox</b> Ride matches, gig replies and group chats land in one place.</p>
        </div>
        <details><summary>Explore all 13 worlds</summary><div class="wn-guide"></div></details>
        <label class="wn-pref"><input type="checkbox"> Show a tip on my first visit to each world</label>
        <button type="button" class="wn-start" data-wn="start" autofocus>Let’s go</button>
      </div>
    </section>`;
  const guide = welcome.querySelector('.wn-guide');
  for (const [name,,copy,tone] of Object.values(tips)) {
    const row = document.createElement('p');
    row.style.setProperty('--wn-tint','var(--tok-'+tone+')');
    row.innerHTML = '<b>'+name+'</b> '+copy;
    guide.append(row);
  }
  if (coffeeURL) {
    const link = document.createElement('a');
    link.href = coffeeURL;
    link.className = 'wn-coffee';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM17 9h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2"/></svg>Buy me a coffee <span>Venmo ↗</span>';
    const footer = document.createElement('footer');
    footer.append(link);
    welcome.querySelector('.wn-body').append(footer);
  }
  const hint = document.createElement('aside');
  hint.id = 'wnTip';
  hint.hidden = true;
  hint.setAttribute('aria-label','World tip');
  hint.innerHTML = '<div role="status" aria-live="polite" aria-atomic="true"></div><button type="button" data-wn="dismiss" aria-label="Dismiss tip">×</button><button type="button" data-wn="skip">Skip all tips</button>';
  document.body.append(welcome,hint);
  const prefs = welcome.querySelector('input');
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.id = 'wnReplay';
  replay.className = 'dm-item';
  replay.innerHTML = '<span class="dt">What’s new in 2.0</span>';
  $('#youAbout')?.before(replay);
  let member = actor(), timer, expires, awaitingLogin = false;
  let startRoom, suppressLanding = linked;
  // Shared visits resolve their catalog entry asynchronously, sometimes after sign-up.
  const sharedRoom = initial.searchParams.get('shared')?.split('/')[0];
  function hideTip() {
    hint.hidden = true;
    clearTimeout(expires);
    hint.firstElementChild.replaceChildren();
  }
  function showWelcome(manual = false) {
    if (!member || welcome.open || (manual ? $('dialog[open]') : busy())) return;
    hideTip();
    clearTimeout(timer);
    prefs.checked = !seen(member).skip;
    welcome.querySelector('details').open = false;
    welcome.showModal();
    welcome.scrollTop = 0;
    remember(member,{welcome:true,hub:true});
  }
  prefs.onchange = () => remember(member,{skip:!prefs.checked});
  replay.onclick = () => showWelcome(true);
  welcome.onclick = e => {
    if (e.target.closest('[data-wn]')) welcome.close();
  };
  hint.onclick = e => {
    const action = e.target.closest('button')?.dataset.wn;
    if (action === 'skip') remember(member,{skip:true});
    if (action) hideTip();
  };
  function presentTip(room) {
    if (!member || room !== currentWorld() || !Object.hasOwn(tips,room) || busy()) return;
    const flags = seen(member);
    if (flags.skip || flags[room]) return;
    const [name,title,copy,tone] = tips[room];
    hint.style.setProperty('--wn-tint','var(--tok-'+tone+')');
    hint.hidden = false;
    hint.firstElementChild.innerHTML = '<small>'+name+'</small><h2>'+title+'</h2><p>'+copy+'</p>';
    remember(member,{[room]:true});
    expires = setTimeout(()=>{if(!hint.matches(':focus-within,:hover'))hideTip();},16000);
  }
  function cancel() { clearTimeout(timer); hideTip(); }
  function onRoom() {
    cancel();
    if (suppressLanding && sharedRoom && currentWorld() === sharedRoom) startRoom = sharedRoom;
    if (suppressLanding && currentWorld() === startRoom) return;
    suppressLanding = false;
    const room = currentWorld();
    timer = setTimeout(()=>presentTip(room), 1050);
  }
  function enter() {
    cancel();
    if (!member || suppressLanding) return;
    const room = currentWorld();
    timer = setTimeout(()=>{
      if (seen(member).welcome) presentTip(room);
      else if (room === currentWorld()) showWelcome();
    },420);
  }
  function setup() {
    startRoom = currentWorld();
    document.addEventListener('demo:map-room',onRoom);
    enter();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',()=>queueMicrotask(setup),{once:true});
  else setup();
  document.addEventListener('demo:afterz-pov',()=>{
    const next = actor();
    if (next === member) return;
    cancel();
    welcome.close();
    const signingIn = next && document.body.dataset.pov === 'user' && (member === null || api.current === 'G01');
    member = next;
    awaitingLogin = signingIn && api.current === 'G01' && !api.params?.textInvite && !api.params?.returnId && !api.params?.fromInbox && !api.params?.shared;
    if (signingIn && !api.current) enter();
  });
  document.addEventListener('close',e=>{
    if (!e.target.matches('dialog.flow-sheet') || !awaitingLogin) return;
    awaitingLogin = false;
    if (!api.current) enter();
  },true);
  document.addEventListener('pointerdown', e=>{
    if (!hint.contains(e.target) && !welcome.contains(e.target)) cancel();
  },true);
  document.addEventListener('keydown',e=>{
    if (welcome.open && e.key === 'Escape') {e.preventDefault();e.stopPropagation();welcome.close();}
    else if(e.key==='Escape') cancel();
  },true);
  window.addEventListener('pagehide',cancel);
  window.addEventListener('popstate',cancel);
  window.addEventListener('hashchange',cancel);
  window.addEventListener('storage',e=>{
    if (member && e.key === prefix + member && e.newValue && seen(member).skip) cancel();
  });
})();
