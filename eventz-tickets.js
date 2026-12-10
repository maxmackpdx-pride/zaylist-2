(() => {
  'use strict';
  const drawer = window.EventzDrawer;
  const world = document.querySelector('.world[data-world="eventz"]');
  if (!drawer || !world) return;

  const weekday = new Intl.DateTimeFormat('en-US', {weekday:'long'});
  const dayShort = new Intl.DateTimeFormat('en-US', {weekday:'short'});
  const dateFormat = new Intl.DateTimeFormat('en-US', {month:'short', day:'numeric'});
  const timeFormat = new Intl.DateTimeFormat('en-US', {hour:'numeric', minute:'2-digit'});
  const art = {
    147:'event-demo-147.webp', 148:'event-demo-148.webp', 129:'event-demo-129.webp',
    256:'event-demo-256.webp', 260:'event-demo-260.webp',
    257:'event-demo-257-wide.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp',
    2681:'event-2681.webp', 2682:'event-2682.webp', 2684:'event-2684.webp', 2685:'event-2685.webp', 2686:'event-2686.webp', 2687:'event-2687.webp', 2688:'event-2688.webp', 2689:'event-2689.webp', 2690:'event-2690.webp', 2691:'event-2691.webp', 2692:'event-2692.webp', 2693:'event-2693.webp', 2694:'event-2694.webp', 2695:'event-2695.webp'
  };
  const actions = world.querySelector('.et-actions');
  const past = world.querySelector('#etPast');
  const pastWall = world.querySelector('#etPastWall');
  const week = 7 * 24 * 60 * 60 * 1000;
  const endDates = {
    256:'2026-12-03T02:00', 257:'2026-12-03T02:00', 147:'2026-12-04T02:00',
    258:'2026-12-05T08:00', 259:'2026-12-06T09:00', 260:'2026-12-07T06:00',
    148:'2026-12-08T20:00', 129:'2026-12-13T04:00',
    2681:'2027-01-24T19:30', 2682:'2027-01-31T19:30', 2683:'2027-01-20T11:00', 2684:'2027-01-16T21:00', 2685:'2027-01-18T14:55', 2686:'2027-01-05T20:00', 2687:'2027-01-19T20:00', 2688:'2027-01-05T19:00', 2689:'2027-01-06T16:00', 2690:'2027-01-20T16:00', 2691:'2027-01-30T10:30', 2692:'2027-01-01T02:00', 2693:'2027-01-07T02:00', 2694:'2027-01-07T21:00', 2695:'2027-01-08T02:00'
  };
  const recentHawksEvents = ['256','257','147','258','259','260'];
  const wallHearts = [...document.querySelectorAll('#flyerwall [data-ev] .fx-heart')];
  const lineup = world.querySelector('#etLineup');
  const schedule = world.querySelector('#etSchedule');
  const hearted = world.querySelector('#etHearted');
  const more = world.querySelector('#etMore');
  const pageSize = 4;
  let savedOnly = false;
  let visibleCount = pageSize;
  let lastCalendarLabel;
  let lastCalendarDay;
  let lastArchiveMinute;

  function shifted(date, offset) {
    const day = new Date(date);
    day.setDate(day.getDate() + offset);
    return day;
  }

  function dayStart(date) {
    const day = new Date(date);
    day.setHours(0,0,0,0);
    return day;
  }

  function weekStart(date) {
    return shifted(dayStart(date), -((date.getDay() + 6) % 7));
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /* Card heart + press reaction, ported by copy from "New Event Cards —
     Mini and Wide Short" (~/workspace/ts-spaces/new-event-cards-mini-and-wide-short). */
  const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>';

  /* Press & hold bloom (holds while pressed) */
  function bindPress(card) {
    card.addEventListener('pointerdown', () => card.classList.add('pressing'));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => {
      card.addEventListener(t, () => card.classList.remove('pressing'));
    });
  }

  function records() {
    const events = Object.entries(drawer.records).map(([id, event]) => ({
      id, title:event.t, venue:event.v, start:window.demoEventStart(id),
      end:endDates[id] ? new Date(endDates[id]) : null,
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

  function archiveRecords() {
    const all = records();
    const earlier = all.filter(event => recentHawksEvents.includes(event.id)).map(event => ({
      ...event, id:event.id + '-prior-week', start:shifted(event.start,-7), end:shifted(event.end,-7)
    }));
    return [...all, ...earlier].filter(event => event.end && !event.cancelled)
      .sort((a,b) => b.start - a.start);
  }

  function postingTimeLeft(event, now = window.demoCalendarNow()) {
    return event?.end && now >= event.end ? Math.max(0, event.end.getTime() + week - now.getTime()) : 0;
  }

  function postingLabel(event) {
    const remaining = postingTimeLeft(event);
    if (!remaining) return 'Posting closed';
    const hours = Math.ceil(remaining / 3600000);
    return hours > 24 ? Math.floor(hours / 24) + 'd ' + hours % 24 + 'h left'
      : remaining <= 3600000 ? Math.ceil(remaining / 60000) + 'm left' : hours + 'h left';
  }

  function pastEvent(id) {
    return archiveRecords().find(event => event.id === String(id));
  }

  function openMizzed(eventId) {
    if (!eventId) window.__setWorld?.('mizzed', true);
    window.DemoFlows?.open('G17', {eventsOnly:'1', eventId});
  }

  /* MINI card, ported by copy from the space source: full-bleed flyer,
     title + time on the bottom plate, no heart — a mini is just the flyer.
     The et-flyer class stays as the hook for treatments.js (first tap
     expands in the grid, second tap opens). */
  function flyer(event, archived = false, showDay = false) {
    const card = element('article', 'card mini et-flyer' + (archived ? ' et-archived' : ''));
    if (event.color) card.style.setProperty('--et-flyer-color', event.color);
    card.dataset.event = event.id;
    card.tabIndex = 0;
    const timeText = archived ? dateFormat.format(event.start)
      : dayShort.format(event.start) + ' · ' + timeFormat.format(event.start);
    card.setAttribute('aria-label', archived ? 'Mizzed for ' + event.title
      : event.title + ', ' + timeText + ' at ' + event.venue + '. Activate to open.');
    if (drawer.interested(event.id)) card.classList.add('is-interested');
    if (event.poster) {
      const art = element('div', 'm-art');
      const poster = element('img');
      poster.alt = '';
      poster.addEventListener('error', () => poster.remove());
      poster.src = event.poster;
      art.append(poster);
      card.append(art);
    }
    const plate = element('div', 'm-plate');
    plate.append(element('p', 'm-title', event.title),
      element('p', 'm-time', archived ? timeText.toUpperCase()
        : event.cancelled ? 'CANCELLED' : timeText.toUpperCase()));
    card.append(plate);
    if (archived) {
      const deadline = element('span', 'et-posting-time', postingLabel(event));
      deadline.dataset.etPastId = event.id;
      card.append(deadline);
    }
    const openIt = () => archived ? openMizzed(event.id) : drawer.open(event.id, card);
    card.addEventListener('click', openIt);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });
    bindPress(card);
    return card;
  }

  function heartButton(event) {
    const heart = element('button', 'heart');
    heart.type = 'button';
    heart.dataset.etInterest = event.id;
    heart.setAttribute('aria-pressed', String(drawer.interested(event.id)));
    heart.setAttribute('aria-label', (drawer.interested(event.id) ? 'Remove ' : 'Mark ') + event.title + (drawer.interested(event.id) ? ' from Interested' : ' as Interested'));
    const disc = element('span', 'h-disc');
    disc.innerHTML = HEART_SVG;
    heart.append(disc);
    heart.addEventListener('click', e => {
      e.stopPropagation();
      drawer.toggleInterest(event.id);
      heart.classList.remove('pop');
      void heart.offsetWidth;
      heart.classList.add('pop');
      updateHearts(event.id);
      if (!heart.isConnected) {
        const target = hearted.querySelector('[data-et-interest="' + CSS.escape(event.id) + '"]')
          || actions.querySelector('button');
        target.focus({preventScroll:true});
      }
    });
    /* Keep the card's press bloom from firing when pressing the heart */
    heart.addEventListener('pointerdown', e => e.stopPropagation());
    return heart;
  }

  /* WIDE SHORT card, ported by copy from the space source: full-bleed
     poster under shades, countdown is the hero, heart top-right. */
  function countdownCard(event) {
    const card = element('article', 'card wide');
    if (event.color) card.style.setProperty('--et-flyer-color', event.color);
    card.dataset.event = event.id;
    card.tabIndex = 0;
    const timeText = dayShort.format(event.start) + ' · ' + timeFormat.format(event.start);
    card.setAttribute('aria-label', event.title + ', ' + timeText + ' at ' + event.venue + '. Activate to open.');
    if (drawer.interested(event.id)) card.classList.add('is-interested');
    if (event.poster) {
      const art = element('div', 'w-art');
      const poster = element('img');
      poster.alt = '';
      poster.src = event.poster;
      poster.addEventListener('error', () => poster.remove());
      art.append(poster);
      card.append(art);
    }
    card.append(element('div', 'w-shade-all'), element('div', 'w-shade-l'), element('div', 'w-shade-b'));
    const main = element('div', 'w-main');
    const count = element('div', 'w-count');
    count.dataset.countdown = event.id;
    count.dataset.start = String(event.start.getTime());
    count.setAttribute('role', 'timer');
    count.setAttribute('aria-label', 'Countdown to ' + event.title);
    const group = (unit, label, extra) => {
      const g = element('span', 'cd-group' + (extra ? ' ' + extra : ''));
      const num = element('span', 'cd-num', unit === 'HRS' ? '0' : '00');
      num.dataset.cd = label;
      g.append(num, element('span', 'cd-unit', unit));
      return g;
    };
    count.append(group('HRS', 'h', 'cd-h'), element('span', 'cd-sep cd-h', ':'),
      group('MIN', 'm'), element('span', 'cd-sep', ':'),
      group('SEC', 's'), element('span', 'cd-doors', 'DOORS'));
    main.append(element('p', 'w-title', event.title), count,
      element('p', 'w-meta', timeText.toUpperCase() + ' · ' + event.venue.toUpperCase()));
    card.append(main, heartButton(event));
    const openIt = () => drawer.open(event.id, card);
    card.addEventListener('click', openIt);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });
    bindPress(card);
    return card;
  }

  function todayLabel(now) {
    return (now.getHours() >= 16 ? 'Tonight' : 'Today') + ' · ' + dateFormat.format(now);
  }

  function tick() {
    if (document.hidden || !world.classList.contains('active')) return;
    const calendar = window.demoCalendarNow();
    const label = todayLabel(calendar);
    if (lastCalendarLabel !== label) {
      const todayHeading = lineup.querySelector('[data-et-today]');
      if (lastCalendarDay !== calendar.toDateString()) {
        render();
      } else {
        lastCalendarLabel = label;
        if (todayHeading) todayHeading.textContent = label;
      }
    }
    const now = calendar.getTime();
    if (!past.hidden && Math.floor(now / 60000) !== lastArchiveMinute) {
      lastArchiveMinute = Math.floor(now / 60000);
      refreshPast(false);
    }
    /* Countdown tick, ported by copy from the space source: never shows a
       days unit, flips to DOORS at zero. */
    hearted.querySelectorAll('[data-countdown]').forEach(el => {
      const left = Number(el.dataset.start) - now;
      if (left <= 0) { el.classList.add('doors'); return; }
      const s = Math.max(0, Math.round(left / 1000));
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
      el.classList.toggle('no-h', h === 0);
      el.querySelector('[data-cd="h"]').textContent = h;
      el.querySelector('[data-cd="m"]').textContent = (m < 10 ? '0' : '') + m;
      el.querySelector('[data-cd="s"]').textContent = (sec < 10 ? '0' : '') + sec;
      el.setAttribute('aria-label', 'Countdown: ' + (h ? h + ' hours ' : '') + m + ' minutes ' + sec + ' seconds');
    });
  }

  function renderHearts(events) {
    const upcoming = events.filter(event => event.start >= dayStart(window.demoCalendarNow()) && !event.cancelled && drawer.interested(event.id));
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
    /* Interested state sync, ported from the space source: the heart fills
       in the card's own accent and the card's edge warms, across sizes. */
    world.querySelectorAll('[data-event="' + CSS.escape(id) + '"]').forEach(card => {
      card.classList.toggle('is-interested', drawer.interested(id));
    });
    world.querySelectorAll('[data-et-interest="' + CSS.escape(id) + '"]').forEach(heart => {
      const on = drawer.interested(id);
      heart.setAttribute('aria-pressed', String(on));
      const title = (records().find(event => event.id === id) || {}).title || '';
      heart.setAttribute('aria-label', (on ? 'Remove ' : 'Mark ') + title + (on ? ' from Interested' : ' as Interested'));
    });
    renderHearts(records());
  }

  function daySection(label, events, {empty, today = false, showDay = false} = {}) {
    const section = element('section', 'et-day-group');
    const heading = element('h2', 'et-day-heading', label);
    if (today) heading.dataset.etToday = '';
    section.append(heading);
    if (events.length) {
      const grid = element('div', 'et-grid');
      grid.append(...events.map(event => flyer(event, false, showDay)));
      section.append(grid);
    } else if (empty) {
      section.append(element('p', 'et-empty', empty));
    }
    return section;
  }

  function grouped(events, key) {
    const groups = new Map();
    for (const event of events) {
      const group = key(event);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(event);
    }
    return groups;
  }

  function render() {
    const now = window.demoCalendarNow();
    const today = dayStart(now);
    const tomorrow = shifted(today,1);
    const dayAfter = shifted(today,2);
    const nextWeek = shifted(weekStart(today),7);
    // Sunday still shows Monday under Tomorrow. Later weeks start after that row.
    const futureStart = nextWeek > dayAfter ? nextWeek : dayAfter;
    lastCalendarLabel = todayLabel(now);
    lastCalendarDay = now.toDateString();
    schedule.hidden = !savedOnly;
    past.hidden = savedOnly;
    const all = records();
    const events = savedOnly ? all.filter(event => drawer.saved(event.id))
      : all.filter(event => event.start >= today);
    const visible = events.slice(0,visibleCount);
    if (savedOnly) {
      const days = grouped(visible, event => dayStart(event.start).getTime());
      lineup.replaceChildren(...[...days].map(([day, entries]) =>
        daySection(weekday.format(day) + ' · ' + dateFormat.format(day), entries)));
      if (!events.length) lineup.append(element('p', 'et-empty', 'Nothing on your schedule yet.'));
    } else {
      const section = (label, match, options) => daySection(label, visible.filter(match), {
        ...options, empty:events.some(match) ? '' : 'No events listed.'
      });
      lineup.replaceChildren(
        section(lastCalendarLabel, event => event.start < tomorrow, {today:true}),
        section('Tomorrow · ' + dateFormat.format(tomorrow), event => event.start >= tomorrow && event.start < dayAfter),
        section('This Week', event => event.start >= dayAfter && event.start < futureStart, {showDay:true})
      );
      const future = visible.filter(event => event.start >= futureStart);
      const weeks = grouped(future, event => weekStart(event.start).getTime());
      for (const [start, entries] of weeks) {
        const label = 'Week of ' + dateFormat.format(start) + ' · ' + dateFormat.format(shifted(start,6));
        lineup.append(daySection(label, entries, {showDay:true}));
      }
    }
    more.hidden = visibleCount >= events.length;
    renderHearts(all);
    if (!past.hidden) refreshPast(true);
  }

  function refreshPast(rebuild) {
    const available = archiveRecords().filter(event => postingTimeLeft(event));
    if (!rebuild) {
      const labels = [...pastWall.querySelectorAll('[data-et-past-id]')];
      if (labels.length === available.length && labels.every((label,index) => label.dataset.etPastId === available[index].id)) {
        labels.forEach((label,index) => { label.textContent = postingLabel(available[index]); });
        return;
      }
    }
    const blurb = element('p', 'et-empty', 'Post a Mizzed connection up to 7 days after an event ends. Each flyer shows how much time is left.');
    pastWall.replaceChildren(blurb);
    if (available.length) {
      const grid = element('div', 'et-grid');
      grid.append(...available.map(event => flyer(event, true)));
      pastWall.append(grid);
    } else {
      pastWall.append(element('p', 'et-empty', 'No events in the last 7 days.'));
    }
  }

  function showSchedule(show) {
    if (savedOnly === show) return;
    savedOnly = show;
    visibleCount = pageSize;
    render();
  }

  actions.addEventListener('click', event => {
    const action = event.target.closest('button')?.dataset.etAction;
    if (action === 'schedule') window.DemoFlows?.open('G08', {view:'schedule'});
    if (action === 'submit') window.DemoFlows?.open('G10');
    if (action === 'mizzed') openMizzed();
  });
  schedule.addEventListener('click', () => showSchedule(false));
  document.addEventListener('demo:outings-changed', render);
  document.addEventListener('demo:event-schedule-changed', () => { if (savedOnly) render(); });
  document.addEventListener('demo:event-interest-changed', event => updateHearts(event.detail));
  more.addEventListener('click', () => {
    const firstNext = visibleCount;
    visibleCount += pageSize;
    render();
    lineup.querySelectorAll('.mini')[firstNext]?.focus();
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
  window.EventzTickets = {showSchedule, pastEvent, postingTimeLeft, postingLabel};
  render();
  setInterval(tick,250);
})();
