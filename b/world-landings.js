/* Landing-only controls. Record taps, returns, forms and the wheel use Demo B's existing handlers. */
(() => {
  'use strict';
  const world = name => document.querySelector('.world[data-world="' + name + '"]');
  const placez = world('placez');
  const savedPlaces = new Set();
  try {
    const saved = JSON.parse(sessionStorage.getItem('demo-b.saved-places') || '[]');
    if (Array.isArray(saved)) saved.forEach(id => savedPlaces.add(id));
  } catch { /* Saving remains available for this visit. */ }

  const placeList = document.getElementById('landingPlaces');
  const placeRows = [...placeList.children].map(row => {
    const button = row.querySelector('[data-place]');
    return {
      row, id: button.dataset.place, save: row.querySelector('[data-save-place]'),
      point: button.dataset.mapPoint?.split(',').map(Number)
    };
  });

  function updatePlaces() {
    const view = placez.dataset.landingView;
    const map = window.__liveMap;
    const bounds = map?.getBounds();
    const center = map?.getCenter();
    const distance = ([lng, lat]) => center ? ((lng - center.lng) * .7) ** 2 + (lat - center.lat) ** 2 : 0;
    let displayed = placeRows;
    let subtitle = '';
    if (view === 'near') {
      const inView = placeRows.filter(({point}) => point && (!bounds || bounds.contains(point)));
      // With a map, put the closest places with recognizable photography first.
      // Without one, keep a small, explicitly Portland-wide set of directory picks.
      const withPhotos = inView.filter(({row}) => row.querySelector('img'));
      const withoutPhotos = inView.filter(({row}) => !row.querySelector('img'));
      const nearest = (a, b) => distance(a.point) - distance(b.point);
      displayed = [...withPhotos.sort(nearest), ...withoutPhotos.sort(nearest)].slice(0, 5);
      subtitle = bounds ? (inView.length > 5 ? '5 of ' : '') + inView.length + ' in view' : 'Portland picks';
    } else if (view === 'saved') {
      displayed = placeRows.filter(({id}) => savedPlaces.has(id));
    }

    const shown = new Set(displayed);
    for (const item of placeRows) {
      const saved = savedPlaces.has(item.id);
      item.row.hidden = !shown.has(item);
      item.save.innerHTML =
        '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z" fill="' +
        (saved ? "currentColor" : "none") +
        '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
      item.save.setAttribute("aria-label", saved ? "Saved" : "Save this place");
      item.save.setAttribute('aria-pressed', String(saved));
    }
    // Only move a node when its order changed; keep keyboard focus on stationary controls.
    displayed.forEach(({row}, index) => {
      const current = placeList.children[index];
      if (current !== row) placeList.insertBefore(row, current);
    });
    document.getElementById('landingPlaceHeading').textContent =
      {near: 'Places to explore', all: 'Place directory', saved: 'Saved places'}[view];
    document.getElementById('landingArea').textContent = subtitle;
    const empty = document.getElementById('landingPlaceEmpty');
    empty.textContent = view === 'saved' ? 'Save a place with its heart to find it here.'
      : 'No places in this map area. Pan the map or open the directory.';
    empty.hidden = displayed.length > 0;
  }

  function selectView(room, value) {
    room.dataset.landingView = value;
    room.querySelectorAll('button[data-landing-view]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.landingView === value));
    });
    room.querySelectorAll('[data-landing-panel]').forEach(panel => {
      // Keep the original hidden state for private/status cards and nested controls.
      panel.classList.toggle('landing-filtered', !panel.dataset.landingPanel.split(' ').includes(value));
    });
    if (room === placez) updatePlaces();
  }
  document.querySelectorAll('.landing-switch').forEach(group => {
    const room = group.closest('.world');
    selectView(room, group.querySelector('[aria-pressed="true"]').dataset.landingView);
    group.addEventListener('click', event => {
      const button = event.target.closest('button[data-landing-view]');
      if (button) selectView(room, button.dataset.landingView);
    });
  });

  placez.addEventListener('click', event => {
    const button = event.target.closest('[data-save-place]');
    if (!button) return;
    const id = button.dataset.savePlace;
    if (savedPlaces.has(id)) savedPlaces.delete(id);
    else savedPlaces.add(id);
    try { sessionStorage.setItem('demo-b.saved-places', JSON.stringify([...savedPlaces])); } catch {}
    updatePlaces();
    if (placez.dataset.landingView === 'saved' && !button.offsetWidth) {
      const next = placez.querySelector('[data-directory-row]:not([hidden]) .landing-save');
      (next || placez.querySelector('button[data-landing-view="saved"]')).focus();
    }
  });

  if (window.__liveMap) {
    const refreshMap = () => { if (placez.dataset.landingView === 'near') updatePlaces(); };
    window.__liveMap.on('load', refreshMap);
    window.__liveMap.on('moveend', refreshMap);
  }

  const housingType = document.getElementById('landingHousingType');
  housingType.addEventListener('change', () => {
    world('houz').querySelectorAll('[data-housing-type]').forEach(card => {
      card.hidden = Boolean(housingType.value) && card.dataset.housingType !== housingType.value;
    });
  });

  const activity = document.getElementById('landingActivity');
  const destinations = document.querySelectorAll('#ozDir [data-activity]');
  activity.addEventListener('change', () => {
    let count = 0;
    destinations.forEach(row => {
      row.hidden = Boolean(activity.value) && row.dataset.activity !== activity.value;
      if (!row.hidden) count++;
    });
    document.getElementById('landingDestinationCount').textContent = count + ' destinations';
  });

  document.querySelector('[data-landing-wallet]').addEventListener('click', () => {
    document.getElementById('htabGuest').click();
  });
  document.querySelector('[data-landing-compose]').addEventListener('click', () => window.openForm('mizzedPost', {}));
  document.querySelector('[data-landing-desk]').addEventListener('click', () => {
    world('hub').querySelector('[data-open-layer="hub"]').click();
    document.getElementById('htabOwner').click();
  });
})();
