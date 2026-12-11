/* ============ GEL, CARRIED (Dec 10) ============
   The slider's substance on five more surfaces:
   1 · the drawer grip stretches and lags under the pull, then wobbles
       once as the drawer springs to its detent;
   3 · the sheet's overscroll stretches past its edges and settles;
   4 · a form card dragged below the swipe-close threshold stretches
       back with an elastic settle (the threshold itself is unchanged);
   5 · chips squish and jello-wobble on tap;
   6 · horizontal rails overshoot a few px at their end-stop and settle.
   (2 · the date wheel's gel lives in treatments.js, in its drag code.)
   Everything here is visual only: no handler, threshold, detent or
   value anywhere changes. Reduced motion: the gel never engages. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- 1 · drawer grip ---------- */
  (function () {
    var handle = document.getElementById("handle");
    var bars = handle && handle.querySelector(".grip-bars");
    if (!handle || !bars) return;
    var spans = bars.querySelectorAll("span");
    var active = false, lastY = 0, moved = 0, dir = 0, target = 0, val = 0, raf = 0;
    function apply() {
      var lag = -dir * val * 22;
      var t = "translateY(" + lag.toFixed(2) + "px) scaleX(" + (1 + val).toFixed(3) + ") scaleY(" + (1 + val * 0.9).toFixed(3) + ")";
      for (var i = 0; i < spans.length; i++) spans[i].style.transform = t;
    }
    function clear() {
      for (var i = 0; i < spans.length; i++) spans[i].style.transform = "";
    }
    function frame() {
      raf = 0;
      val += (target - val) * 0.38;
      target *= 0.88; /* the stretch is fed by motion; stillness relaxes it */
      if (val < 0.0015 && target < 0.0015) {
        if (active) { apply(); return; } /* parked, holding still */
        clear();
        return;
      }
      apply();
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    handle.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      if (e.pointerId === 9871 || e.pointerId === 9872) return; /* synthetic pulls (tap zones) */
      active = true; lastY = e.clientY; moved = 0; target = 0;
      kick();
    });
    handle.addEventListener("pointermove", function (e) {
      if (!active) return;
      var dy = e.clientY - lastY; lastY = e.clientY;
      moved += Math.abs(dy);
      if (dy) dir = dy > 0 ? 1 : -1;
      target = clamp(Math.abs(dy) * 0.011, 0, 0.14);
      kick();
    });
    function end() {
      if (!active) return;
      active = false; target = 0;
      if (moved > 4) {
        bars.classList.remove("gel-grip-wobble");
        void bars.offsetWidth;
        bars.classList.add("gel-grip-wobble");
      }
      kick();
    }
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
    bars.addEventListener("animationend", function () { bars.classList.remove("gel-grip-wobble"); });
  })();

  /* ---------- 3 + 6 · edge gel: sheet overscroll, rail end-stops ---------- */
  function edgeGel(el, axis) {
    var over = 0, lastX = null, lastY = null, edge = null, timer = 0;
    function atStart() { return axis === "y" ? el.scrollTop <= 0.5 : el.scrollLeft <= 0.5; }
    function atEnd() {
      return axis === "y"
        ? el.scrollTop + el.clientHeight >= el.scrollHeight - 0.5
        : el.scrollLeft + el.clientWidth >= el.scrollWidth - 0.5;
    }
    function apply() {
      var t = clamp(over * 0.32, -56, 56);
      var s = (1 + Math.min(0.03, Math.abs(t) * 0.00045)).toFixed(4);
      if (axis === "y") {
        el.style.transformOrigin = edge === "bottom" ? "50% 100%" : "50% 0%";
        el.style.transform = "translateY(" + t.toFixed(1) + "px) scaleY(" + s + ")";
      } else {
        el.style.transformOrigin = edge === "right" ? "100% 50%" : "0% 50%";
        el.style.transform = "translateX(" + t.toFixed(1) + "px) scaleX(" + s + ")";
      }
    }
    el.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
      over = 0; edge = null;
      clearTimeout(timer);
      el.style.transition = "none";
    }, { passive: true });
    el.addEventListener("touchmove", function (e) {
      if (lastX === null || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - lastX, dy = e.touches[0].clientY - lastY;
      lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
      var main = axis === "y" ? dy : dx, cross = axis === "y" ? dx : dy;
      if (Math.abs(main) < Math.abs(cross)) return; /* the other axis owns this gesture */
      var startName = axis === "y" ? "top" : "left", endName = axis === "y" ? "bottom" : "right";
      if (atStart() && main > 0) { if (!edge) edge = startName; over += main; }
      else if (atEnd() && main < 0) { if (!edge) edge = endName; over += main; }
      else if (edge) {
        over += main;
        if ((edge === startName && over <= 0) || (edge === endName && over >= 0)) { over = 0; edge = null; }
      }
      if (over) apply();
      else el.style.transform = "";
    }, { passive: true });
    function release() {
      lastX = lastY = null;
      if (!over) { el.style.transform = ""; el.style.transition = ""; edge = null; return; }
      over = 0; edge = null;
      el.style.transition = "transform .5s cubic-bezier(.25,1.35,.35,1)";
      el.style.transform = "";
      clearTimeout(timer);
      timer = setTimeout(function () { el.style.transition = ""; }, 520);
    }
    el.addEventListener("touchend", release, { passive: true });
    el.addEventListener("touchcancel", release, { passive: true });
  }
  var sc = document.getElementById("sheetScroll");
  // The drawer owns vertical edge handoff; do not stack a second rubber-band transform on its content.
  Array.prototype.forEach.call(document.querySelectorAll(".rail"), function (r) { edgeGel(r, "x"); });

  /* ---------- 4 · form cards: below-threshold swipe stretches back ---------- */
  (function () {
    var layer = document.getElementById("formLayer");
    if (!layer) return;
    var card = null, sx = 0, sy = 0, dx = 0, dy = 0, engaged = false;
    layer.addEventListener("pointerdown", function (e) {
      var c = e.target.closest(".form-card");
      if (!c || e.target.closest("input,textarea,select,[contenteditable]")) { card = null; return; }
      card = c; sx = e.clientX; sy = e.clientY; dx = dy = 0; engaged = false;
    });
    layer.addEventListener("pointermove", function (e) {
      if (!card) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      if (!engaged) {
        if (dx < -10 && Math.abs(dx) > Math.abs(dy)) engaged = true;
        else return;
      }
      if (dx < 0) {
        var pull = dx * 0.9;
        card.style.transition = "none";
        card.style.transform = "translateX(" + pull.toFixed(1) + "px) scaleY(" + (1 + Math.min(0.015, Math.abs(pull) * 0.00005)).toFixed(4) + ")";
      }
    });
    function release() {
      if (!card) return;
      var c = card; card = null;
      if (!engaged) return;
      engaged = false;
      if (dx <= -90 && !layer.classList.contains("in")) {
        /* the layer's own handler already closed it — hand the transform
           straight back so its exit transition runs clean */
        c.style.transition = ""; c.style.transform = "";
      } else {
        c.style.transition = "transform .52s cubic-bezier(.3,1.5,.38,1)";
        c.style.transform = "translateX(0px)";
        setTimeout(function () { c.style.transition = ""; c.style.transform = ""; }, 540);
      }
    }
    layer.addEventListener("pointerup", release);
    layer.addEventListener("pointercancel", release);
  })();

  /* ---------- 5 · chips: the gel squish ---------- */
  document.addEventListener("pointerdown", function (e) {
    var t = e.target.closest && e.target.closest(".chip");
    if (!t) return;
    if (t.closest(".segtabs,.zd-views,.az-seg,.hb-tabs,.sz-tabs,.oz-tabs,.rz-when,.et-actions")) return; /* the locked glow's rails */
    if (!t.animate) return;
    /* WAAPI, not a class: chip groups re-render their className on tap,
       which would kill a class-driven animation mid-wobble */
    t.animate([
      { transform: "scale(1,1)" },
      { transform: "scale(1.07,.86)", offset: 0.28 },
      { transform: "scale(.965,1.035)", offset: 0.52 },
      { transform: "scale(1.012,.994)", offset: 0.74 },
      { transform: "scale(1,1)" }
    ], { duration: 420, easing: "cubic-bezier(.3,.7,.3,1)" });
  });
})();
