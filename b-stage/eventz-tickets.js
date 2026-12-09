(() => {
  'use strict';
  const drawer = window.EventzDrawer;
  const world = document.querySelector('.world[data-world="eventz"]');
  if (!drawer || !world) return;

  const dateFormat = new Intl.DateTimeFormat('en-US', {weekday:'long', month:'short', day:'numeric'});
  const monthFormat = new Intl.DateTimeFormat('en-US', {month:'long', year:'numeric'});
  const dayFormat = new Intl.DateTimeFormat('en-US', {weekday:'short'});
  const timeFormat = new Intl.DateTimeFormat('en-US', {hour:'numeric', minute:'2-digit'});
  const art = {
    147:'event-demo-147.webp', 148:'event-demo-148.webp', 129:'event-demo-129.webp',
    256:'event-demo-256.webp', 260:'event-demo-260.webp',
    257:'event-257.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp'
  };
  const heartIcon = document.querySelector('.heart svg');
  const days = world.querySelector('#etDays');
  const lineup = world.querySelector('#etLineup');
  const schedule = world.querySelector('#etSchedule');
  const today = window.demoCalendarNow();
  today.setHours(0,0,0,0);
  let selected = new Date(today);
  let savedOnly = false;

  function shifted(date, offset) {
    const day = new Date(date);
    day.setDate(day.getDate() + offset);
    return day;
  }

  function sameDay(a, b) {
    return a.toDateString() === b.toDateString();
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

  function ticket(event) {
    const card = element('article', 'et-ticket et-text-ticket');
    const open = element('button', 'et-open');
    open.type = 'button';
    open.setAttribute('aria-label', 'Open ' + event.title);
    open.addEventListener('click', () => drawer.open(event.id, open));
    if (event.poster) {
      const poster = element('img', 'et-poster');
      poster.alt = '';
      poster.addEventListener('load', () => {
        card.classList.remove('et-text-ticket');
        card.classList.toggle('et-wide-ticket', poster.naturalWidth > poster.naturalHeight * 1.1);
      });
      poster.addEventListener('error', () => poster.remove());
      poster.src = event.poster;
      open.append(poster);
    }
    const stub = element('span', 'et-stub');
    stub.append(element('strong', 'et-name', event.title),
      element('span', 'et-venue', event.cancelled ? event.venue + ' · Cancelled' : event.venue));
    open.append(stub);
    const heart = element('button', 'et-heart', heartIcon ? '' : 'Interested');
    heart.type = 'button';
    heart.dataset.etInterest = event.id;
    if (heartIcon) heart.append(heartIcon.cloneNode(true));
    heart.setAttribute('aria-label', 'Interested in ' + event.title);
    heart.setAttribute('aria-pressed', String(drawer.interested(event.id)));
    heart.addEventListener('click', () => heart.setAttribute('aria-pressed', String(drawer.toggleInterest(event.id))));
    card.append(open, heart);
    return card;
  }

  function render() {
    const events = records().filter(event => !savedOnly || drawer.saved(event.id));
    const week = shifted(selected, -(selected.getDay() + 6) % 7);
    world.querySelector('#etRange').textContent = monthFormat.format(selected);
    days.replaceChildren(...Array.from({length:7}, (_, index) => {
      const date = shifted(week, index);
      const button = element('button', 'et-day');
      button.type = 'button';
      button.setAttribute('aria-label', dateFormat.format(date));
      button.setAttribute('aria-pressed', String(sameDay(date, selected)));
      if (sameDay(date, today)) button.setAttribute('aria-current', 'date');
      button.classList.toggle('et-has-events', events.some(event => sameDay(date, event.start)));
      button.append(element('span', 'et-weekday', dayFormat.format(date)),
        element('strong', 'et-day-number', String(date.getDate())));
      button.addEventListener('click', () => { selected = date; render(); days.children[index].focus(); });
      return button;
    }));
    world.querySelector('#etDate').textContent = dateFormat.format(selected);
    schedule.setAttribute('aria-pressed', String(savedOnly));
    const groups = new Map();
    for (const event of events.filter(entry => sameDay(entry.start, selected))) {
      const time = timeFormat.format(event.start);
      if (!groups.has(time)) groups.set(time, []);
      groups.get(time).push(event);
    }
    lineup.replaceChildren();
    for (const [time, entries] of groups) {
      const crowded = entries.length > 2;
      const group = element('section', crowded ? 'et-time-group et-crowded' : 'et-time-group');
      const label = element('h3', 'et-time', time);
      if (crowded) label.append(element('span', 'et-count', entries.length + ' events'));
      const tickets = element('div', 'et-tickets');
      tickets.append(...entries.map(ticket));
      group.append(label, tickets);
      lineup.append(group);
    }
    if (!groups.size) lineup.append(element('p', 'et-empty', savedOnly ? 'Nothing on your schedule this day.' : 'No events on this day.'));
  }

  function showSchedule(show) {
    if (savedOnly === show) return;
    savedOnly = show;
    render();
  }

  world.querySelectorAll('[data-et-week]').forEach(button => button.addEventListener('click', () => {
    selected = shifted(selected, Number(button.dataset.etWeek) * 7);
    render();
  }));
  world.querySelector('[data-et-map]').addEventListener('click', drawer.showMap);
  schedule.addEventListener('click', () => showSchedule(!savedOnly));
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
