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
    257:'event-demo-257-wide.webp', 258:'event-258.webp', 259:'event-259.webp', 428:'event-428.webp'
  };
  const heartIcon = document.querySelector('#flyerwall .fx-heart svg');
  const actions = world.querySelector('.et-actions');
  const past = world.querySelector('#etPast');
  const pastToggle = world.querySelector('#etPastToggle');
  const pastWall = world.querySelector('#etPastWall');
  const week = 7 * 24 * 60 * 60 * 1000;
  const endDates = {
    256:'2026-12-03T02:00', 257:'2026-12-03T02:00', 147:'2026-12-04T02:00',
    258:'2026-12-05T08:00', 259:'2026-12-06T09:00', 260:'2026-12-07T06:00',
    148:'2026-12-08T20:00', 129:'2026-12-13T04:00'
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
  let futureLimit = 0;
  let lastCalendarLabel;
  let lastCalendarDay;
  let lastArchiveMinute;
  let swipe;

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

  function flyer(event, archived = false, showDay = false) {
    const card = element('article', 'fx-poster et-flyer p-black' + (archived ? ' et-archived' : ''));
    if (event.color) card.style.setProperty('--et-flyer-color', event.color);
    const open = element('button', 'et-open');
    open.type = 'button';
    open.setAttribute('aria-label', archived ? 'Missed connections for ' + event.title : 'Open ' + event.title);
    open.addEventListener('click', () => archived ? openMizzed(event.id) : drawer.open(event.id, open));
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
      element('span', 'fx-venue', archived ? dateFormat.format(event.start)
        : event.cancelled ? 'Cancelled' : [
          showDay && dayShort.format(event.start), timeFormat.format(event.start), event.venue
        ].filter(Boolean).join(' · ')));
    if (archived) {
      const deadline = element('span', 'et-posting-time', postingLabel(event));
      deadline.dataset.etPastId = event.id;
      open.append(deadline);
    }
    open.append(copy);
    card.append(open);
    if (!archived) card.append(heartButton(event));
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
          || hearted.querySelector('.et-heart') || actions.querySelector('button');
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
    if (!pastWall.hidden && Math.floor(now / 60000) !== lastArchiveMinute) {
      lastArchiveMinute = Math.floor(now / 60000);
      refreshPast(false);
    }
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
    lineup.querySelector('[data-et-interest="' + CSS.escape(id) + '"]')
      ?.setAttribute('aria-pressed', String(drawer.interested(id)));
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
      : all.filter(event => event.start >= today && event.start < futureStart);
    const visible = events.slice(0,visibleCount);
    if (savedOnly) {
      const days = grouped(visible, event => dayStart(event.start).getTime());
      lineup.replaceChildren(...[...days].map(([day, entries]) =>
        daySection(weekday.format(day) + ' · ' + dateFormat.format(day), entries)));
      if (!events.length) lineup.append(element('p', 'et-empty', 'Nothing on your schedule yet.'));
      lineup.append(more);
    } else {
      const section = (label, match, options) => daySection(label, visible.filter(match), {
        ...options, empty:events.some(match) ? '' : 'No events listed.'
      });
      lineup.replaceChildren(
        section(lastCalendarLabel, event => event.start < tomorrow, {today:true}),
        section('Tomorrow · ' + dateFormat.format(tomorrow), event => event.start >= tomorrow && event.start < dayAfter),
        section('This Week', event => event.start >= dayAfter, {showDay:true})
      );
      lineup.append(more);
      const future = all.filter(event => event.start >= futureStart);
      const weeks = grouped(future.slice(0,futureLimit), event => weekStart(event.start).getTime());
      for (const [start, entries] of weeks) {
        const label = 'Week of ' + dateFormat.format(start) + ' · ' + dateFormat.format(shifted(start,6));
        lineup.append(daySection(label, entries, {showDay:true}));
      }
      if (futureLimit < future.length) {
        const viewMore = element('button', 'et-more et-view-more', 'View more');
        viewMore.type = 'button';
        viewMore.addEventListener('click', () => {
          const firstNext = visible.length + futureLimit;
          futureLimit += pageSize;
          render();
          lineup.querySelectorAll('.et-open')[firstNext]?.focus();
        });
        lineup.append(viewMore);
      }
    }
    more.hidden = visibleCount >= events.length;
    renderHearts(all);
    if (!pastWall.hidden) refreshPast(true);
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

  function showPast(show) {
    pastWall.hidden = !show;
    pastToggle.setAttribute('aria-expanded', String(show));
    if (show) refreshPast(true);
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
  pastToggle.addEventListener('click', () => showPast(pastWall.hidden));
  past.addEventListener('pointerdown', event => {
    swipe = !event.isPrimary || event.pointerType === 'mouse' ? null : {x:event.clientX, y:event.clientY};
  });
  past.addEventListener('pointercancel', () => { swipe = null; });
  past.addEventListener('pointerup', event => {
    if (!swipe) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      event.preventDefault();
      past.addEventListener('click', click => {
        click.preventDefault();
        click.stopPropagation();
      }, {capture:true, once:true, signal:AbortSignal.timeout(400)});
      showPast(dx > 0);
    }
  });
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
  window.EventzTickets = {showSchedule, pastEvent, postingTimeLeft, postingLabel};
  render();
  setInterval(tick,250);
})();
