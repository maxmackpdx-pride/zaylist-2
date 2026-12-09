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
    257:'event-257.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp'
  };
  const heartIcon = document.querySelector('#flyerwall .fx-heart svg');
  const tabs = world.querySelectorAll('[data-et-range]');
  const lineup = world.querySelector('#etLineup');
  const schedule = world.querySelector('#etSchedule');
  const today = window.demoCalendarNow();
  today.setHours(0,0,0,0);
  const pageSize = 4;
  let range = 'tonight';
  let savedOnly = false;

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
    const pin = element('span', 'ab-pin');
    pin.setAttribute('aria-hidden','true');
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
    if (event.admission || event.cancelled) {
      open.append(element('span', 'fx-tag fx-adm', event.cancelled ? 'Cancelled' : event.admission));
    }
    const copy = element('span', 'fx-foot et-copy');
    copy.append(element('strong', 'fx-name', event.title),
      element('span', 'fx-venue', event.venue + ' · ' + timeFormat.format(event.start)));
    open.append(copy);
    const heart = element('button', 'heart fx-heart et-heart', heartIcon ? '' : 'Interested');
    heart.type = 'button';
    heart.dataset.etInterest = event.id;
    if (heartIcon) heart.append(heartIcon.cloneNode(true));
    heart.setAttribute('aria-label', 'Interested in ' + event.title);
    heart.setAttribute('aria-pressed', String(drawer.interested(event.id)));
    heart.addEventListener('click', () => heart.setAttribute('aria-pressed', String(drawer.toggleInterest(event.id))));
    card.append(pin, open, heart);
    return card;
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
    grid.append(...events.slice(0,pageSize).map(flyer));
    section.append(grid);
    if (events.length > pageSize) {
      const more = element('button', 'et-more', 'Show ' + (events.length - pageSize) + ' more events');
      more.type = 'button';
      more.addEventListener('click', () => {
        const next = events.slice(pageSize).map(flyer);
        grid.append(...next);
        more.remove();
        next[0].querySelector('.et-open').focus();
      });
      section.append(more);
    }
    return section;
  }

  function render() {
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(!savedOnly && range === tab.dataset.etRange)));
    schedule.hidden = !savedOnly;
    const friday = shifted(today, today.getDay() === 0 ? -2 : 5 - today.getDay());
    const endOfWeekend = shifted(friday,3);
    const events = records().filter(event => {
      if (savedOnly) return drawer.saved(event.id);
      if (range === 'weekend') return event.start >= friday && event.start < endOfWeekend;
      return range !== 'tonight' || event.start >= today;
    });
    const days = new Map();
    if (!savedOnly && range === 'tonight') days.set(today.toDateString(),[]);
    for (const event of events) {
      const date = event.start.toDateString();
      if (!days.has(date)) days.set(date,[]);
      days.get(date).push(event);
    }
    const groups = [...days.entries()];
    const shown = !savedOnly && range === 'tonight' ? groups.slice(0,2) : groups;
    lineup.replaceChildren(...shown.map(([date, entries]) => daySection(entries[0]?.start || new Date(date),entries)));
    if (!groups.length) lineup.append(element('p', 'et-empty', savedOnly ? 'Nothing on your schedule yet.' : 'No events listed this weekend.'));
  }

  function showSchedule(show) {
    if (savedOnly === show) return;
    savedOnly = show;
    render();
  }

  tabs.forEach(tab => tab.addEventListener('click', () => {
    range = tab.dataset.etRange;
    savedOnly = false;
    render();
  }));
  schedule.addEventListener('click', () => showSchedule(false));
  document.addEventListener('demo:outings-changed', render);
  document.addEventListener('demo:event-schedule-changed', () => { if (savedOnly) render(); });
  document.addEventListener('demo:event-interest-changed', event => {
    const id = event.detail;
    lineup.querySelector('[data-et-interest="' + CSS.escape(id) + '"]')
      ?.setAttribute('aria-pressed', String(drawer.interested(id)));
  });
  window.EventzTickets = {showSchedule};
  render();
})();
