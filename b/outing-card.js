/* The public outing record is shared by Outzide and Eventz. */
(() => {
  'use strict';
  function when(outing) {
    const start = new Date(outing.date + 'T' + outing.time);
    return start.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'})
      + ' · ' + start.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'});
  }
  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }
  function render(outing, controls) {
    const body = document.getElementById('evcBody');
    document.getElementById('evcTitle').textContent = outing.title;
    document.getElementById('evcWhen').textContent = outing.spotName + ' · ' + when(outing);
    const card = element('article','evc-card outing-card');
    card.style.setProperty('--evc-acc','#ff7b00');
    card.tabIndex = -1;

    const hero = element('div','outing-hero evc-poster');
    const image = window.DemoOutingArt?.(outing.spot);
    if (image) {
      const photo = element('img');
      photo.src = image; photo.alt = '';
      hero.append(photo);
    }
    hero.append(element('span','evc-worldchip','Outzide · Eventz'));
    const titles = element('div','evc-poster-txt');
    titles.append(element('h3','evc-bigtitle outing-title',outing.title), element('p','evc-poster-meta',outing.spotName));
    hero.append(titles);
    card.append(hero);
    card.insertAdjacentHTML('beforeend', window.ForecastLine.event(outing.date, outing.id, '', outing.spotName));

    if (outing.host) card.append(element('p','evc-hostrow','Hosted by ' + outing.host));
    if (outing.description) card.append(element('p','evc-desc',outing.description));

    const details = element('dl','evc-meta outing-facts');
    for (const [name, fact] of [
      ['When', when(outing)], ['Destination', outing.spotName], ['Meeting area', outing.meeting],
      ['Difficulty', outing.difficulty], ['Group size', outing.capacity ? 'Up to ' + outing.capacity : ''],
      ['Nudity', outing.nudity]
    ]) {
      if (!fact) continue;
      const row = element('div','evc-mrow');
      row.append(element('dt','',name),element('dd','',fact));
      details.append(row);
    }
    card.append(details);
    const actions = element('div','evc-attend outing-actions');
    const save = element('button','evc-sched');
    save.id = 'evcSched'; save.dataset.ev = outing.id; save.type = 'button';
    function syncSave() {
      const on = controls.saved();
      save.textContent = on ? 'On Your Schedule ✓' : 'Add to Schedule';
      save.classList.toggle('on',on);
      save.setAttribute('aria-pressed',String(on));
    }
    save.addEventListener('click', event => {
      event.stopPropagation();
      controls.toggleSaved();
      syncSave();
    });
    syncSave();
    const heart = element('button','evc-follow');
    heart.type = 'button';
    function syncHeart() {
      const on = controls.interested();
      heart.textContent = on ? 'Interested ✓' : 'Interested';
      heart.classList.toggle('on',on);
      heart.setAttribute('aria-pressed',String(on));
    }
    heart.addEventListener('click', () => { controls.toggleInterest(); syncHeart(); });
    syncHeart();
    if (outing.status === 'Cancelled') {
      actions.append(element('p','evc-desc','Cancelled by the host'));
      if (controls.saved()) actions.append(save);
    } else {
      actions.append(save,heart);
      if (window.DemoOutings.canCancel(outing.id)) {
        const cancel = element('button','evc-follow','Cancel outing');
        cancel.type = 'button';
        cancel.onclick = () => {
          const confirm = element('button','evc-follow','Confirm cancellation');
          confirm.type = 'button';
          confirm.onclick = () => {
            if (window.DemoOutings.cancel(outing.id)) render(window.DemoOutings.get(outing.id),controls);
          };
          const keep = element('button','evc-follow','Keep outing');
          keep.type = 'button';
          keep.onclick = () => render(window.DemoOutings.get(outing.id),controls);
          actions.replaceChildren(confirm,keep);
          confirm.focus();
        };
        actions.append(cancel);
      }
    }
    card.append(actions);
    body.replaceChildren(card);
  }
  window.DemoOutingCard = {when, render};
})();
