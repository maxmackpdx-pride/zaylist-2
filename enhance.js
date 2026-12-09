/* Demo B UI enhancement — Wide Short countdown digits.
   Reads the live .ws-cd text the original ticker writes each second
   ("HH:MM:SS" or "DOORS") and draws the reference's hero digits with
   HRS / MIN / SEC units beside it. The original element stays in place
   (visually hidden) so the ticker and screen readers are untouched. */
(function () {
  /* One countdown family, everywhere Demo B ticks a countdown:
       .ws-card .ws-cd   Tonight / Wide Short      (hero, 64px)
       [data-cd-to]      What's next headliner     (large, 46px)
       .evc-cd           opened event card line    (large, 40px)
       [data-cd-ride]    Ridez "leaves in" rows    (compact, 30px)
     The original ticker keeps writing its text; this only draws it. */
  var TARGETS = [
    [".ws-card .ws-cd", "wide"],
    ["[data-cd-to]", "hero"],
    [".evc-cd", "line"],
    ["[data-cd-ride]:not(.ws-card [data-cd-ride])", "compact"]
  ];
  function draw(src, out) {
    var t = (src.textContent || "").trim();
    var m = /(\d+):(\d{2}):(\d{2})/.exec(t);
    var prefix = m ? t.slice(0, m.index).trim() : "";
    var html = prefix ? '<span class="lbl">' + prefix + "</span>" : "";
    if (!m) {
      out.innerHTML = /^(DOORS|GO TIME)$/i.test(t) ? '<span class="doors">' + t + "</span>" : '<span class="raw">' + t + "</span>";
      return;
    }
    var parts = [];
    if (+m[1] > 0) parts.push([String(+m[1]), "HRS"]); /* hours unpadded */
    parts.push([m[2], "MIN"], [m[3], "SEC"]);
    out.innerHTML = html + '<span class="digits">' + parts.map(function (p) {
      return '<span class="g"><span class="n">' + p[0] + '</span><span class="u">' + p[1] + "</span></span>";
    }).join('<span class="s">:</span>') + "</span>";
  }
  function attach(src, kind) {
    if (src.dataset.enhDigits) return;
    src.dataset.enhDigits = "1";
    var out = document.createElement("div");
    out.className = "enh-cd enh-cd--" + kind;
    out.setAttribute("aria-hidden", "true");
    src.after(out);
    src.classList.add("enh-has-digits");
    draw(src, out);
    new MutationObserver(function () { draw(src, out); })
      .observe(src, { childList: true, characterData: true, subtree: true });
  }
  function scan() {
    TARGETS.forEach(function (t) {
      document.querySelectorAll(t[0]).forEach(function (el) { attach(el, t[1]); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
  else scan();
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; scan(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* Unicode glyphs used as icons → real line icons (see ICONS in
   enhance.css). Strips the leading glyph from the label's first text
   node and marks the element; re-runs if the label is rewritten. */
(function () {
  var MAP = { "\u25C9": "lifebuoy", "\u2302": "bed", "\u03A8": "utensils", "\u2713": "check", "\u25CE": "layers" };
  var SEL = '#app .world .nz-crisis .t, #app .world [data-zd-checkin], #app .world [data-zd-view-go="swipe"]';
  function fix(el) {
    var n = el.firstChild;
    if (!n || n.nodeType !== 3) return;
    var t = n.textContent, g = t.trim().charAt(0);
    if (!MAP[g]) return;
    el.setAttribute("data-enh-icon", MAP[g]);
    n.textContent = t.replace(g, "").replace(/^\s+/, "");
  }
  function scan() { document.querySelectorAll(SEL).forEach(fix); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  var q = false;
  new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; scan(); }); })
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();

/* Outzide tabs: Explore / Trip Helper (Dec 8 build) */
document.addEventListener('click', function (e) {
  var t = e.target.closest && e.target.closest('[data-oz-tab]');
  if (!t) return;
  var world = t.closest('[data-world="outzide"]');
  if (!world) return;
  var key = t.getAttribute('data-oz-tab');
  world.querySelectorAll('[data-oz-tab]').forEach(function (b) {
    var on = b.getAttribute('data-oz-tab') === key;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  world.querySelectorAll('[data-oz-pane]').forEach(function (p) {
    p.hidden = p.getAttribute('data-oz-pane') !== key;
  });
});
