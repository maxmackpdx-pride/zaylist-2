import { FlyerFabric, bands } from "./flyer-fabric";
const paperSelector = ".fw-row3 > :is(.fx-poster, .fx-blank)";
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function mountScrollFlyerWall(wall: HTMLElement) {
  const body = wall.querySelector<HTMLElement>(".fw-body");
  if (!body) return;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  type Paper = {
    fabric: FlyerFabric; layer: HTMLElement; strips: HTMLElement[]; creases: HTMLElement[]; heart: HTMLElement | null;
    heartX: number; heartY: number; w: number; h: number; brush: number; contact: number;
  };
  const papers = new Map<HTMLElement, Paper>();
  const visible = new Set<HTMLElement>();
  let frame = 0, lastFrame = 0, lastInput = 0, lastScroll = body.scrollTop;
  let speed = 0, phase = 0;
  let finger: { id: number; y: number; time: number } | undefined;

  function rest(el: HTMLElement) {
    const p = papers.get(el);
    if (!p) return;
    p.fabric.reset(); p.brush = 0;
    el.classList.remove("fw-bending");
    p.heart?.style.removeProperty("translate");
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    speed = 0;
    finger = undefined;
    lastScroll = body!.scrollTop;
    visible.forEach(rest);
  }
  function animate(now: number) {
    frame = 0;
    const dt = Math.min(0.032, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    if (now - lastInput > 45) speed *= Math.exp(-dt * 16);
    phase += dt;
    let busy = Math.abs(speed) > 2;
    const wind = clamp(speed / 740, -1, 1);
    const steps = Math.max(1, Math.ceil(dt * 120));
    for (const el of visible) {
      const p = papers.get(el)!;
      if (!p.w || !p.h) continue;
      p.brush *= Math.exp(-dt * 12);
      let moving = false;
      for (let i = 0; i < steps; i++) moving = p.fabric.step(dt / steps, wind, phase, p.brush, p.contact);
      if (!moving && Math.abs(wind) < 0.002 && p.brush < 0.1) {
        if (el.classList.contains("fw-bending")) rest(el);
        continue;
      }
      busy = true;
      p.fabric.project(p.w, p.h);
      const {x, y, angle} = p.fabric;
      const bandHeight = p.h / bands;
      for (let j = 0; j < bands; j++) {
        // Map this material strip to its four projected seam points.
        const i = j * 2, ax = x[i], ay = y[i];
        const bx = x[i+1], by = y[i+1], cx = x[i+3], cy = y[i+3], dx = x[i+2], dy = y[i+2];
        const ux = bx-cx, uy = by-cy, vx = dx-cx, vy = dy-cy;
        const sx = ax-bx+cx-dx, sy = ay-by+cy-dy;
        const det = ux*vy-vx*uy;
        if (Math.abs(det) < 0.01) continue;
        const g = (sx*vy-vx*sy)/det, k = (ux*sy-sx*uy)/det;
        const strip = p.strips[j];
        strip.style.transform = 'matrix3d(' + [
          (bx-ax+g*bx)/p.w,(by-ay+g*by)/p.w,0,g/p.w,
          (dx-ax+k*dx)/bandHeight,(dy-ay+k*dy)/bandHeight,0,k/bandHeight,
          0,0,1,0,ax,ay,0,1
        ].join(',') + ')';
        // A soft ridge catches light where adjacent strips change direction.
        const curvature = (angle[i+2] - angle[i] + angle[i+3] - angle[i+1]) / 2;
        // Fade a prepainted ridge instead of repainting gradients at the display rate.
        const twist = Math.abs(angle[i+2] - angle[i+3]);
        p.creases[j].style.opacity = Math.min(1, 3.5 * Math.abs(curvature) + 0.55 * twist).toFixed(2);
      }
      if (p.heart) {
        const u = clamp(p.heartX / p.w, 0, 1), row = clamp(p.heartY / p.h * bands, 0, bands - 0.001);
        const i = 2*Math.floor(row), f = row%1;
        const sample = (a: Float64Array) => (1-f)*(a[i]*(1-u)+a[i+1]*u)+f*(a[i+2]*(1-u)+a[i+3]*u);
        p.heart.style.translate = (sample(x)-u*p.w).toFixed(2)+'px '+(sample(y)-row*bandHeight).toFixed(2)+'px';
      }
      el.classList.add("fw-bending");
    }
    if (busy) frame = requestAnimationFrame(animate);
  }
  function drive(delta: number, elapsed: number) {
    if (!delta || !wall.classList.contains("open") || preference.matches || document.hidden) return;
    const now = performance.now();
    speed = clamp(delta / clamp(elapsed / 1000, 1 / 240, 0.05), -2000, 2000);
    lastInput = now;
    if (!frame) {
      lastFrame = now;
      frame = requestAnimationFrame(animate);
    }
  }
  function scroll() {
    const position = body!.scrollTop, delta = lastScroll - position;
    lastScroll = position;
    if (!finger) drive(delta, performance.now() - lastInput);
  }
  function touchStart(e: TouchEvent) {
    const point = e.touches[0];
    finger = e.touches.length === 1 ? { id: point.identifier, y: point.clientY, time: performance.now() } : undefined;
  }
  function touchMove(e: TouchEvent) {
    const point = e.touches[0];
    if (!finger || e.touches.length !== 1 || point.identifier !== finger.id) return;
    const now = performance.now();
    drive(point.clientY - finger.y, now - finger.time);
    finger.y = point.clientY;
    finger.time = now;
  }
  function endTouch() { finger = undefined; }
  function tap(e: PointerEvent) {
    if (!e.isPrimary || preference.matches) return;
    const el = (e.target as Element).closest<HTMLElement>(paperSelector);
    const p = el && papers.get(el);
    if (!p || !el) return;
    const r = el.getBoundingClientRect();
    p.contact = clamp((e.clientY-r.top)/r.height,0,1);
    p.brush = 9;
    if (!frame) { lastFrame = performance.now(); frame = requestAnimationFrame(animate); }
  }
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting && papers.has(el)) visible.add(el);
      else { visible.delete(el); rest(el); }
    }
  }, { root: body });
  const size = new ResizeObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement, p = papers.get(el);
      if (!p) continue;
      p.w = el.clientWidth; p.h = el.clientHeight;
      if (p.heart) {
        p.heartX = p.heart.offsetLeft + p.heart.offsetWidth / 2;
        p.heartY = p.heart.offsetTop + p.heart.offsetHeight / 2;
      }
      const photo = el.querySelector<HTMLImageElement>('.outing-photo');
      for (const [j, strip] of p.strips.entries()) {
        const h = p.h/bands;
        strip.style.height = (h + (j === bands-1 ? 0 : 0.45))+'px';
        strip.style.backgroundSize = p.w+'px '+p.h+'px';
        strip.style.backgroundPosition = '0 '+(-j*h)+'px';
        if (photo) strip.style.backgroundImage = 'url('+JSON.stringify(photo.currentSrc || photo.src)+')';
      }
    }
  });
  function sync() {
    for (const [el, p] of papers) if (!body!.contains(el)) {
      rest(el); view.unobserve(el); size.unobserve(el); visible.delete(el); papers.delete(el); p.layer.remove();
    }
    body!.querySelectorAll<HTMLElement>(paperSelector).forEach(el => {
      if (papers.has(el)) return;
      const layer = document.createElement("span");
      layer.className = "fw-fold"; layer.setAttribute("aria-hidden", "true");
      const paint = getComputedStyle(el);
      const creases: HTMLElement[] = [];
      const strips = Array.from({length: bands}, (_, j) => {
        const strip = document.createElement("i");
        strip.style.backgroundColor = paint.backgroundColor;
        strip.style.backgroundImage = paint.backgroundImage;
        if (paint.borderTopStyle !== 'none') {
          strip.style.borderInline = paint.borderLeft;
          if (!j) strip.style.borderTop = paint.borderTop;
          if (j === bands-1) strip.style.borderBottom = paint.borderBottom;
        }
        const crease = document.createElement("span");
        crease.className = "fw-crease";
        strip.append(crease);
        creases.push(crease);
        layer.append(strip);
        return strip;
      });
      el.append(layer);
      papers.set(el, {fabric:new FlyerFabric(papers.size*1.71), layer, strips, creases, heart:el.querySelector(".fx-heart"), heartX:0,heartY:0,w:0,h:0,brush:0,contact:1});
      size.observe(el); view.observe(el);
    });
  }
  sync();
  const changes = new MutationObserver(records => {
    if (records.some(r => [...Array.from(r.addedNodes), ...Array.from(r.removedNodes)].some(n =>
      n instanceof Element && (n.matches(".fw-row3,.fx-poster,.fx-blank") || n.querySelector(".fw-row3,.fx-poster,.fx-blank"))))) sync();
  });
  changes.observe(body, { childList: true, subtree: true });
  const visibility = new MutationObserver(reset);
  visibility.observe(wall, { attributes: true, attributeFilter: ["class"] });
  const options = { passive: true };
  body.addEventListener("scroll", scroll, options);
  body.addEventListener("pointerdown", tap, options);
  body.addEventListener("touchstart", touchStart, options);
  body.addEventListener("touchmove", touchMove, options);
  body.addEventListener("touchend", endTouch, options);
  body.addEventListener("touchcancel", endTouch, options);
  document.addEventListener("visibilitychange", reset);
  preference.addEventListener("change", reset);
  return () => {
    reset(); changes.disconnect(); visibility.disconnect(); view.disconnect(); size.disconnect();
    papers.forEach(p => p.layer.remove());
    body.removeEventListener("scroll", scroll); body.removeEventListener("pointerdown", tap);
    body.removeEventListener("touchstart", touchStart); body.removeEventListener("touchmove", touchMove);
    body.removeEventListener("touchend", endTouch); body.removeEventListener("touchcancel", endTouch);
    document.removeEventListener("visibilitychange", reset); preference.removeEventListener("change", reset);
  };
}
