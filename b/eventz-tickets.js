(() => {
  'use strict';
  const drawer = window.EventzDrawer;
  const world = document.querySelector('.world[data-world="eventz"]');
  if (!drawer || !world) return;

  const weekday = new Intl.DateTimeFormat('en-US', {weekday:'long'});
  const dateFormat = new Intl.DateTimeFormat('en-US', {month:'short', day:'numeric'});
  const timeFormat = new Intl.DateTimeFormat('en-US', {hour:'numeric', minute:'2-digit'});
  const art = {
    147:'event-demo-147.webp', 148:'event-demo-148.webp', 129:'event-demo-129.webp',
    256:'event-demo-256.webp', 260:'event-demo-260.webp',
    257:'event-demo-257-wide.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp'
  };
  const heartIcon = document.querySelector('#flyerwall .fx-heart svg');
  const tabs = world.querySelectorAll('[data-et-range]');
  const wallHearts = [...document.querySelectorAll('#flyerwall [data-ev] .fx-heart')];
  const lineup = world.querySelector('#etLineup');
  const schedule = world.querySelector('#etSchedule');
  const hearted = world.querySelector('#etHearted');
  const more = world.querySelector('#etMore');
  const today = window.demoCalendarNow();
  today.setHours(0,0,0,0);
  const pageSize = 4;
  let range = 'tonight';
  let savedOnly = false;
  let visibleCount = pageSize;

  function shifted(date, offset) {
    const day = new Date(date);
    day.setDate(day.getDate() + offset);
    return day;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function records() {
    const events = Object.entries(drawer.records).map(([id, event]) => ({
      id, title:event.t, venue:event.v, start:window.demoEventStart(id),
      admission:event.adm, color:event.mc,
      poster:event.poster || event.flyer || (art[id] ? './landing-art/' + art[id] : '')
    }));
    const outings = window.DemoOutings.all().map(outing => ({
      id:outing.id, title:outing.title, venue:outing.spotName,
      start:new Date(outing.date + 'T' + outing.time),
      poster:window.DemoOutingArt(outing.spot), cancelled:outing.status === 'Cancelled'
    }));
    return events.concat(outings).filter(event => event.start && !isNaN(event.start))
      .sort((a,b) => a.start - b.start);
  }

  function flyer(event) {
    const card = element('article', 'fx-poster et-flyer p-black');
    if (event.color) card.style.setProperty('--et-flyer-color', event.color);
    const open = element('button', 'et-open');
    open.type = 'button';
    open.setAttribute('aria-label', 'Open ' + event.title);
    open.addEventListener('click', () => drawer.open(event.id, open));
    if (event.poster) {
      const poster = element('img', 'et-poster');
      poster.alt = '';
      poster.addEventListener('load', () => {
        card.classList.toggle('et-landscape', poster.naturalWidth > poster.naturalHeight * 1.1);
      });
      poster.addEventListener('error', () => poster.remove());
      poster.src = event.poster;
      open.append(poster);
    }
    const copy = element('span', 'fx-foot et-copy');
    copy.append(element('strong', 'fx-name', event.title),
      element('span', 'fx-venue', event.cancelled ? 'Cancelled' : event.venue + ' · ' + timeFormat.format(event.start)));
    open.append(copy);
    card.append(open, heartButton(event));
    return card;
  }

  function heartButton(event) {
    const heart = element('button', 'heart fx-heart et-heart', heartIcon ? '' : 'Interested');
    heart.type = 'button';
    heart.dataset.etInterest = event.id;
    if (heartIcon) heart.append(heartIcon.cloneNode(true));
    heart.setAttribute('aria-label', 'Interested in ' + event.title);
    heart.setAttribute('aria-pressed', String(drawer.interested(event.id)));
    heart.addEventListener('click', () => {
      drawer.toggleInterest(event.id);
      updateHearts(event.id);
      if (!heart.isConnected) {
        const target = lineup.querySelector('[data-et-interest="' + CSS.escape(event.id) + '"]')
          || hearted.querySelector('.et-heart') || tabs[0];
        target.focus({preventScroll:true});
      }
    });
    return heart;
  }

  function countdownCard(event) {
    const card = element('article','et-wide-short');
    if (event.color) card.style.setProperty('--et-flyer-color',event.color);
    const open = element('button','et-count-open');
    open.type = 'button';
    open.setAttribute('aria-label','Open ' + event.title);
    open.addEventListener('click', () => drawer.open(event.id,open));
    if (event.poster) {
      const poster = element('img','et-count-poster');
      poster.alt = '';
      poster.src = event.poster;
      poster.addEventListener('error', () => poster.remove());
      open.append(poster);
    }
    const description = element('span','et-count-copy');
    description.append(element('strong','et-count-title',event.title),
      element('span','et-count-meta',event.venue + ' · ' + timeFormat.format(event.start)));
    const clock = element('span','et-clock');
    clock.dataset.start = String(event.start.getTime());
    clock.setAttribute('role','timer');
    open.append(description,clock);
    card.append(open,heartButton(event));
    return card;
  }

  function tick() {
    if (!hearted.childElementCount || document.hidden || !world.classList.contains('active')) return;
    const now = window.demoCalendarNow().getTime();
    hearted.querySelectorAll('[data-start]').forEach(clock => {
      const seconds = Math.max(0, Math.ceil((Number(clock.dataset.start) - now) / 1000));
      if (clock.dataset.remaining === String(seconds)) return;
      clock.dataset.remaining = String(seconds);
      if (!seconds) {
        clock.textContent = 'DOORS';
        clock.setAttribute('aria-label','Doors');
        return;
      }
      const hours = Math.floor(seconds / 3600);
      const parts = [[Math.floor(seconds / 60) % 60,'MIN'],[seconds % 60,'SEC']];
      if (hours) parts.unshift([hours,'HRS']);
      clock.replaceChildren(...parts.map(([value,unit]) => {
        const group = element('span','et-clock-unit');
        group.append(element('strong','',unit === 'HRS' ? String(value) : String(value).padStart(2,'0')),
          element('small','',unit));
        return group;
      }));
      clock.setAttribute('aria-label',parts.map(([value,unit]) => value + ' ' + unit.toLowerCase()).join(' '));
    });
  }

  function renderHearts(events) {
    const upcoming = events.filter(event => event.start >= today && !event.cancelled && drawer.interested(event.id));
    hearted.hidden = !upcoming.length;
    hearted.replaceChildren();
    if (!upcoming.length) return;
    hearted.append(element('h2','et-day-heading','Hearted events'), ...upcoming.map(countdownCard));
    tick();
  }

  function updateWallHeart(button) {
    const on = drawer.interested(button.closest('[data-ev]').dataset.ev);
    button.classList.toggle('loved',on);
    button.setAttribute('aria-pressed',String(on));
  }

  function updateHearts(id) {
    wallHearts.forEach(updateWallHeart);
    lineup.querySelector('[data-et-interest="' + CSS.escape(id) + '"]')
      ?.setAttribute('aria-pressed', String(drawer.interested(id)));
    renderHearts(records());
  }

  function daySection(date, events) {
    const isToday = date.toDateString() === today.toDateString();
    const section = element('section', 'et-day-group');
    const label = (isToday ? 'Tonight · ' + weekday.format(date).slice(0,3) : weekday.format(date)) + ' · ' + dateFormat.format(date);
    section.append(element('h2', 'et-day-heading', label));
    if (!events.length) {
      section.append(element('p', 'et-empty', 'No events listed tonight.'));
      return section;
    }
    const grid = element('div', 'et-grid');
    grid.append(...events.map(flyer));
    section.append(grid);
    return section;
  }

  function render() {
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(!savedOnly && range === tab.dataset.etRange)));
    schedule.hidden = !savedOnly;
    const friday = shifted(today, today.getDay() === 0 ? -2 : 5 - today.getDay());
    const endOfWeekend = shifted(friday,3);
    const all = records();
    renderHearts(all);
    const events = all.filter(event => {
      if (savedOnly) return drawer.saved(event.id);
      if (range === 'weekend') return event.start >= friday && event.start < endOfWeekend;
      return range !== 'tonight' || event.start >= today;
    });
    const days = new Map();
    if (!savedOnly && range === 'tonight') days.set(today.toDateString(),[]);
    for (const event of events.slice(0,visibleCount)) {
      const date = event.start.toDateString();
      if (!days.has(date)) days.set(date,[]);
      days.get(date).push(event);
    }
    const groups = [...days.entries()];
    lineup.replaceChildren(...groups.map(([date, entries]) => daySection(entries[0]?.start || new Date(date),entries)));
    more.hidden = visibleCount >= events.length;
    if (!groups.length) lineup.append(element('p', 'et-empty', savedOnly ? 'Nothing on your schedule yet.' : 'No events listed this weekend.'));
  }

  function showSchedule(show) {
    if (savedOnly === show) return;
    savedOnly = show;
    visibleCount = pageSize;
    render();
  }

  tabs.forEach(tab => tab.addEventListener('click', () => {
    range = tab.dataset.etRange;
    savedOnly = false;
    visibleCount = pageSize;
    render();
  }));
  schedule.addEventListener('click', () => showSchedule(false));
  document.addEventListener('demo:outings-changed', render);
  document.addEventListener('demo:event-schedule-changed', () => { if (savedOnly) render(); });
  document.addEventListener('demo:event-interest-changed', event => updateHearts(event.detail));
  more.addEventListener('click', () => {
    const firstNext = visibleCount;
    visibleCount += pageSize;
    render();
    lineup.querySelectorAll('.et-open')[firstNext]?.focus();
  });
  // Two sample favorites make the new countdown cards visible on the first demo visit.
  for (const id of ['257','147']) if (drawer.records[id] && !drawer.interested(id)) drawer.toggleInterest(id);
  for (const button of wallHearts) {
    updateWallHeart(button);
    button.addEventListener('click', () => {
      const id = button.closest('[data-ev]').dataset.ev;
      drawer.toggleInterest(id);
      updateHearts(id);
    });
  }
  window.EventzTickets = {showSchedule};
  render();
  setInterval(tick,250);
})();
