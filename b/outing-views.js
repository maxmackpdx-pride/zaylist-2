/* All three surfaces open the same outing ID in Demo B's event drawer. */
(() => {
  'use strict';

  const art = {
    rooster: '../outzide-art/catalog/rooster-rock-640.webp',
    sauvie: '../outzide-art/catalog/sauvie-island-640.webp',
    silverfalls: '../outzide-art/silver-falls-summer-day-640.webp'
  };
  window.DemoOutingArt = spot => art[spot] || window.OzSpots?.find(s => s.id === spot)?.photo || '';
  const shortDate = new Intl.DateTimeFormat('en-US', {weekday:'short', month:'short', day:'numeric'});
  const shortTime = new Intl.DateTimeFormat('en-US', {hour:'numeric', minute:'2-digit'});
  const start = outing => new Date(outing.date + 'T' + outing.time);
  const wall = document.querySelector('#flyerwall .fw-grid');
  const originalSlots = [...wall.querySelectorAll(':scope > .fw-row3 > *')];
  let currentSpot = '';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /* Production board pin, ported by copy from pdx-pride-guide
     client/src/components/board/BoardPushPin.tsx + shared/boardMotion.ts:
     the same SVG, the same per-post clocks, one size (40x48, top:-32px,
     from punk/push-pins.css, scoped .fxhw in index.html). */
  function boardMotionTiming(key) {
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  const mixed = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b) >>> 0;
  return {
    pinCycle: 9 + (hash % 11001) / 1000,
    pinPhase: -((hash >>> 8) % 19001) / 1000,
  };
}
function pinSVG(postKey, uid, color) {
  const clock = boardMotionTiming(postKey);
  let seed = 0;
  for (const char of postKey) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  const variant = seed % 4;
  const timing = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b) >>> 0;
  const wireId = `pin-wire-${uid}`;
  const bodyId = `${wireId}-body`;
  const style = `--pin-glitch-cycle:${clock.pinCycle}s;--pin-glitch-phase:${clock.pinPhase}s;--pin-wire-paint:url(#${wireId});--pin-material-cycle:${(8.2 + (timing % 4901) / 1000).toFixed(3)}s;--pin-material-phase:${-((timing >>> 7) % 13001) / 1000}s;--c:${color};--day-thu:#00FFFF`;
  return `<svg class="ab-pin pdx-glass-rebind ab-pin--${variant}" style="${style}" viewBox="0 0 40 48" aria-hidden="true" focusable="false">`
    + `<defs><linearGradient id="${wireId}" gradientUnits="userSpaceOnUse" x1="10" y1="5" x2="30" y2="34">`
    + `<stop offset="0" stop-color="var(--day-thu)"/><stop offset=".45" stop-color="var(--day-thu)"/><stop offset="1" stop-color="var(--ab-accent,var(--c))"/></linearGradient>`
    + `<clipPath id="${wireId}-slice-a"><path d="M0 7H40V14H0Z"/></clipPath><clipPath id="${wireId}-slice-b"><path d="M0 23H40V28H0Z"/></clipPath></defs>`
    + `<ellipse class="ab-pin__contact" cx="21" cy="41" rx="6" ry="2"/>`
    + `<g class="ab-pin__hardware"><path class="ab-pin__needle" d="M18 27 24 29 20 40Z"/>`
    + `<g id="${bodyId}" class="ab-pin__body"><g class="ab-pin__solid">`
    + `<path class="ab-pin__side" d="m10 24 7-8 1-8 10 3-4 9 6 10-11 4-10-5Z"/>`
    + `<path class="ab-pin__face" d="m10 24 10-3 10 9-11 4-10-5Z"/>`
    + `<path class="ab-pin__neck" d="m17 16 1-8 10 3-4 9-4 1Z"/>`
    + `<path class="ab-pin__cap-side" d="m12 7 3-4 16 5 1 6-9 4-11-5Z"/>`
    + `<path class="ab-pin__cap" d="m12 7 10-4 9 5-9 5Z"/>`
    + `<path class="ab-pin__shine" d="m14 7 8-2 6 3M11 25l8-2 5 4"/>`
    + `</g><g class="ab-pin__surface-wire">`
    + `<path d="m12 7 10-4 9 5 1 6-9 4-11-5V7Zm0 0 10 6 9-5m-9 5 1 5m-6-2 3 5 4-1 4-9M17 16l-7 8-1 5 10 5 11-4-6-10M10 24l10-3 10 9m-11 4 1-13"/>`
    + `<path d="m16 5 11 6m-8-7 11 5M14 10l9 5 8-4M16 18l8 5m-10-2 12 5m-14 0 7 4 8-3m-13-4 5 11m4-12 2 9"/>`
    + `</g><g class="ab-pin__wire">`
    + `<path d="m22 3 9 5 1 6-9 4-1-5V3Zm0 10 9-5m-8 10 1 2 6 10-11 4 1-13 4-1m-4 1 10 9m-11 4 5-14"/>`
    + `<path class="ab-pin__mesh" d="m26 6-3 12m5-9-1 7m-7 9 7 1m-7 3 9 1"/>`
    + `</g><g class="ab-pin__material ab-pin__layer">`
    + `<path class="ab-pin__side" d="m10 24 7-8 1-8 10 3-4 9 6 10-11 4-10-5Z"/>`
    + `<path class="ab-pin__face" d="m10 24 10-3 10 9-11 4-10-5Z"/>`
    + `<path class="ab-pin__neck" d="m17 16 1-8 10 3-4 9-4 1Z"/>`
    + `<path class="ab-pin__cap-side" d="m12 7 3-4 16 5 1 6-9 4-11-5Z"/>`
    + `<path class="ab-pin__cap" d="m12 7 10-4 9 5-9 5Z"/>`
    + `<path class="ab-pin__shine" d="m14 7 8-2 6 3M11 25l8-2 5 4"/>`
    + `<path class="ab-pin__wire-lines" d="M12 7l10-4 9 5 1 6-9 4-11-5V7Zm0 0 10 6 9-5m-9 5 1 5m-6-2 3 5 4-1 4-9M17 16l-7 8-1 5 10 5 11-4-6-10M10 24l10-3 10 9m-11 4 1-13M22 3l9 5 1 6-9 4-1-5V3Zm0 10 9-5m-8 10 1 2 6 10-11 4 1-13 4-1m-4 1 10 9m-11 4 5-14"/>`
    + `<path class="ab-pin__mesh" d="m26 6-3 12m5-9-1 7m-7 9 7 1m-7 3 9 1"/>`
    + `</g></g>`
    + `<g clip-path="url(#${wireId}-slice-a)"><use href="#${bodyId}" class="ab-pin__tear ab-pin__tear--a"/></g>`
    + `<g clip-path="url(#${wireId}-slice-b)"><use href="#${bodyId}" class="ab-pin__tear ab-pin__tear--b"/></g>`
    + `<g class="ab-pin__glitch"><path d="M27 8h8m-13 9h8M9 26h9m7 4h9"/><path d="M30 11h4M7 28h5"/></g>`
    + `</g></svg>`;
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
      button.classList.add('fxhw');
      const tpl = document.createElement('template');
      tpl.innerHTML = pinSVG(outing.id, 'outing-' + outing.id.replace(/[^a-zA-Z0-9]/g, ''), '#3D9BFF');
      button.append(tpl.content.firstChild);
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

  function render() {
    const outings = window.DemoOutings.all().sort((a,b) => start(a) - start(b));
    listSection(document.getElementById('outzidePublicOutings'), outings, 'Public outings');
    if (outings.length || wall.querySelector('[data-public-outing]')) placeOnWall(outings);
    if (currentSpot) window.showSpotOutings(document.getElementById('spBody'), currentSpot);
  }

  document.addEventListener('demo:outings-changed', render);
  render();
})();
