/* Afterz direction B: Going · Invites · Host tabs + an info view (Dec 8 build).
   Pure show/hide: no node is removed, ids and handlers stay where they were.
   The explainer and rules copy moves, word for word, behind the info button. */
(function () {
  'use strict';
  function init() {
    var w = document.querySelector('.world[data-world="afterz"]');
    if (!w || w.getAttribute('data-az-ready')) return;
    var kids = Array.prototype.slice.call(w.children);
    if (kids.length < 10) return;
    w.setAttribute('data-az-ready', '1');

    var section = 'host';          // everything before the first "Invited" block is hosting
    kids.forEach(function (el, i) {
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      var head = el.classList.contains('sec-title') ? txt : '';
      if (i === 0) { el.setAttribute('data-az-tab', 'all'); return; }       // window line stays on top
      if (head.indexOf('invited') === 0) section = 'invites';
      else if (head.indexOf('upcoming invites') === 0) section = 'invites';
      else if (head.indexOf('your event rsvps') === 0) section = 'invites';
      else if (head.indexOf('good to know') === 0) section = 'info';
      if (el.id === 'landingKitchenCard' || el.id === 'landingSunriseReminder') { el.setAttribute('data-az-tab', 'going'); return; }
      if (el.classList.contains('road-card') && txt.indexOf("tonight's map") === 0) { el.setAttribute('data-az-tab', 'info'); return; }
      el.setAttribute('data-az-tab', section);
    });

    var inv = w.querySelectorAll('[data-az-tab="invites"].db-card, [data-az-tab="invites"].road-card');
    var n = 0; for (var i = 0; i < inv.length; i++) if (!inv[i].hidden) n++;
    var hasInvites = !!(w.querySelector('#landingInvitations') && w.querySelector('#landingInvitations').children.length) || n > 0;

    var bar = document.createElement('div');
    bar.className = 'az-tabs';
    bar.setAttribute('data-az-tab', 'all');
    bar.innerHTML =
      '<div class="az-seg" role="tablist">' +
        '<button type="button" role="tab" data-az-go="going">Going</button>' +
        '<button type="button" role="tab" data-az-go="invites">Invites' + (n ? '<span class="az-badge">' + n + '</span>' : '') + '</button>' +
        '<button type="button" role="tab" data-az-go="host">Host</button>' +
      '</div>' +
      '<button type="button" class="az-info" data-az-info aria-label="How Afterz works" aria-pressed="false">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></button>';
    kids[0].insertAdjacentElement('afterend', bar);

    var cur = hasInvites ? 'invites' : 'going', prev = cur;
    function show(tab) {
      w.setAttribute('data-az-active', tab);
      bar.querySelectorAll('[data-az-go]').forEach(function (b) {
        var on = b.getAttribute('data-az-go') === tab;
        b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      var i = bar.querySelector('[data-az-info]');
      i.classList.toggle('on', tab === 'info'); i.setAttribute('aria-pressed', tab === 'info' ? 'true' : 'false');
    }
    bar.addEventListener('click', function (e) {
      var g = e.target.closest('[data-az-go]');
      if (g) { cur = prev = g.getAttribute('data-az-go'); show(cur); return; }
      if (e.target.closest('[data-az-info]')) {
        if (w.getAttribute('data-az-active') === 'info') { show(prev); } else { prev = cur; show('info'); }
      }
    });
    show(cur);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  setTimeout(init, 600);   // in case a renderer fills the drawer after load
})();
