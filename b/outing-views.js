/* All three surfaces open the same outing ID in Demo B's event drawer. */
(() => {
  'use strict';

  const art = {
    rooster: '../outzide-art/catalog/rooster-rock-640.webp',
    sauvie: '../outzide-art/catalog/sauvie-island-640.webp',
    silverfalls: '../outzide-art/silver-falls-summer-day-640.webp'
  };
  window.DemoOutingArt = spot => art[spot] || '';
  const shortDate = new Intl.DateTimeFormat('en-US', {weekday:'short', month:'short', day:'numeric'});
  const shortTime = new Intl.DateTimeFormat('en-US', {hour:'numeric', minute:'2-digit'});
  const start = outing => new Date(outing.date + 'T' + outing.time);
  const wall = document.querySelector('#flyerwall .fw-grid');
  const originalSlots = [...wall.querySelectorAll(':scope > .fw-row3 > *')];
  const eventPane = document.querySelector('.world[data-world="eventz"] [data-evz-pane="events"]');
  let currentSpot = '';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function outingButton(outing, poster = false) {
    const button = el('button', poster ? 'fx-poster outing-poster' : 'outing-list-card');
    button.type = 'button';
    button.dataset.publicOuting = outing.id;
    const imageUrl = window.DemoOutingArt(outing.spot);
    if (imageUrl) {
      const photo = el('img', 'outing-photo');
      photo.alt = '';
      photo.src = imageUrl;
      photo.loading = 'lazy';
      button.append(photo);
    }
    const when = start(outing);
    const date = shortDate.format(when);
    const time = shortTime.format(when);
    const copy = el('span','outing-copy');
    copy.append(el('span','outing-kicker',outing.status === 'Cancelled' ? 'Cancelled · Outzide' : 'Outzide · Public outing'), el('strong','outing-name',outing.title));
    const stamp = el('time','outing-when', date + ' · ' + time);
    stamp.dateTime = outing.date + 'T' + outing.time;
    copy.append(stamp, el('span','outing-place',outing.spotName));
    if (!poster) {
      copy.append(el('span','outing-level',[outing.difficulty, outing.nudity].filter(Boolean).join(' · ')));
    }
    if (poster) {
      const pin = el('span','ab-pin');
      pin.setAttribute('aria-hidden','true');
      button.append(pin);
    }
    button.append(copy);
    button.addEventListener('click', () => window.openDemoOuting(outing.id, button));
    return button;
  }

  function listSection(section, outings, heading) {
    if (!section) return;
    section.replaceChildren();
    section.hidden = !outings.length;
    if (outings.length) section.append(el('h2','landing-title',heading), ...outings.map(outing => outingButton(outing)));
  }

  window.showSpotOutings = (body, spot) => {
    currentSpot = spot;
    const outings = window.DemoOutings.all().filter(outing => outing.spot === spot).sort((a,b) => start(a) - start(b));
    let section = body.querySelector('#spotPublicOutings');
    if (!outings.length && !section) return;
    if (!section) {
      section = el('section','spot-outings');
      section.id = 'spotPublicOutings';
      body.insertBefore(section, body.querySelector('.lk-area'));
    }
    listSection(section, outings, 'Public outings here');
  };

  function placeOnWall(outings) {
    // Reuse the actual poster and submission controls, including their original listeners.
    // Each new outing takes its chronological position among public event posters.
    const slots = originalSlots.slice();
    for (const outing of outings) {
      const time = start(outing).getTime();
      const next = slots.findIndex(slot => slot.dataset.ev && window.demoEventStart(slot.dataset.ev)?.getTime() > time);
      slots.splice(next < 0 ? slots.length : next, 0, outingButton(outing, true));
    }
    const rows = document.createDocumentFragment();
    for (let i=0; i<slots.length; i+=3) {
      const row = el('div','fw-row3');
      row.append(...slots.slice(i,i+3));
      rows.append(row);
    }
    wall.replaceChildren(rows);
    window.refreshDemoFlyerRows();
  }

  function placeInEventz(outing) {
    const when = start(outing);
    // Eventz filters and the visible dates share the current demo edition's clock.
    const firstDay = window.demoCalendarNow();
    firstDay.setHours(0,0,0,0);
    const afterWeek = new Date(firstDay);
    afterWeek.setDate(firstDay.getDate() + (8 - (firstDay.getDay() || 7)));
    const today = when.toDateString() === firstDay.toDateString();
    const weekend = when.getDay() === 0 || when.getDay() === 6;
    const period = today ? 'tonight' : when >= afterWeek || when < firstDay ? 'ahead' : weekend ? 'weekend' : 'week';
    const section = eventPane.querySelector('[data-evz-sec="' + period + '"]');
    const button = outingButton(outing);
    if (period === 'week' || period === 'weekend') {
      for (const row of section.querySelectorAll('.evz-smallrow')) {
        const first = row.querySelector('[data-ev]');
        if (!first || window.demoEventStart(first.dataset.ev)?.toDateString() !== when.toDateString()) continue;
        const next = [...row.querySelectorAll('[data-ev]')].find(event => window.demoEventStart(event.dataset.ev) > when);
        row.insertBefore(button, next || null);
        return;
      }
    }
    const next = [...section.children].find(event => event.dataset.ev && window.demoEventStart(event.dataset.ev) > when);
    section.insertBefore(button, next || null);
  }

  function render() {
    const outings = window.DemoOutings.all().sort((a,b) => start(a) - start(b));
    listSection(document.getElementById('outzidePublicOutings'), outings, 'Public outings');
    if (eventPane) {
      eventPane.querySelectorAll('[data-public-outing]').forEach(button => button.remove());
      outings.forEach(placeInEventz);
    } else listSection(document.getElementById('eventzPublicOutings'), outings, 'Public outings');
    if (outings.length || wall.querySelector('[data-public-outing]')) placeOnWall(outings);
    if (currentSpot) window.showSpotOutings(document.getElementById('spBody'), currentSpot);
  }

  document.addEventListener('demo:outings-changed', render);
  render();
})();
