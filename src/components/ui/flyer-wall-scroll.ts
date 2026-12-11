// A pinned sheet catches air under its hem on a downward pull. The opposite
// stroke presses it to the wall and launches a travelling wave of fold light.
const paperSelector = ".fw-row3 > :is(.fx-poster, .fx-blank)";
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function mountScrollFlyerWall(wall: HTMLElement) {
  const body = wall.querySelector<HTMLElement>(".fw-body");
  if (!body) return;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const papers = new Map<HTMLElement, { phase: number; light: HTMLElement }>();
  const visible = new Set<HTMLElement>();
  let frame = 0, lastFrame = 0, lastInput = 0, lastScroll = body.scrollTop;
  let speed = 0, angle = 0, angularVelocity = 0, ripple = 0, phase = 0;
  let finger: { id: number; y: number; time: number } | undefined;

  function rest(el: HTMLElement) {
    el.style.removeProperty("--air-lift");
    const light = papers.get(el)?.light;
    if (light) light.style.opacity = "0";
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    speed = angle = angularVelocity = ripple = 0;
    finger = undefined;
    lastScroll = body!.scrollTop;
    visible.forEach(rest);
  }
  function animate(now: number) {
    frame = 0;
    const dt = Math.min(0.032, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    if (now - lastInput > 45) speed *= Math.exp(-dt * 16);
    const lift = clamp(speed / 1200, 0, 1) * 17;
    const pressure = clamp(-speed / 1100, 0, 1);
    // Air pressure lifts the lower edge. Weight, spring tension and damping
    // return it to the wall. Contact dissipates inward velocity.
    angularVelocity += ((lift - angle) * 88 - angularVelocity * 12 - 10 - pressure * 75) * dt;
    angle = clamp(angle + angularVelocity * dt, 0, 19);
    if (angle === 0 && angularVelocity < 0) angularVelocity = 0;
    ripple += (pressure - ripple) * (1 - Math.exp(-dt * (pressure > ripple ? 16 : 5)));
    phase += dt * (6 + pressure * 7);
    if (Math.abs(speed) < 1 && angle < 0.025 && Math.abs(angularVelocity) < 0.15 && ripple < 0.005) {
      visible.forEach(rest);
      return;
    }
    for (const el of visible) {
      const paper = papers.get(el)!;
      const wave = Math.sin(phase + paper.phase);
      const liftAngle = angle * (0.9 + 0.09 * Math.cos(paper.phase)) + ripple * (1 + wave) * 0.55;
      el.style.setProperty("--air-lift", liftAngle.toFixed(2) + "deg");
      paper.light.style.opacity = Math.min(0.55, angle * 0.012 + ripple * 0.47).toFixed(3);
      paper.light.style.transform = "translateY(" + (wave * 17).toFixed(1) + "%)";
    }
    frame = requestAnimationFrame(animate);
  }
  function drive(delta: number, elapsed: number) {
    if (!delta || !wall.classList.contains("open") || preference.matches || document.hidden) return;
    const now = performance.now();
    speed = clamp(delta / clamp(elapsed / 1000, 0.012, 0.05), -2000, 2000);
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
    if (e.isPrimary && (e.target as Element).closest(paperSelector)) drive(2, 20);
  }
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting && papers.has(el)) visible.add(el);
      else { visible.delete(el); rest(el); }
    }
  }, { root: body });
  function sync() {
    for (const [el, paper] of papers) if (!body!.contains(el)) {
      rest(el); view.unobserve(el); visible.delete(el); papers.delete(el); paper.light.parentElement?.remove();
    }
    body!.querySelectorAll<HTMLElement>(paperSelector).forEach(el => {
      if (papers.has(el)) return;
      const clip = document.createElement("span"), light = document.createElement("i");
      clip.className = "fw-fold"; clip.setAttribute("aria-hidden", "true");
      clip.append(light); el.append(clip);
      papers.set(el, { phase: papers.size * 1.7, light });
      view.observe(el);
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
    reset(); changes.disconnect(); visibility.disconnect(); view.disconnect();
    papers.forEach(p => p.light.parentElement?.remove());
    body.removeEventListener("scroll", scroll); body.removeEventListener("pointerdown", tap);
    body.removeEventListener("touchstart", touchStart); body.removeEventListener("touchmove", touchMove);
    body.removeEventListener("touchend", endTouch); body.removeEventListener("touchcancel", endTouch);
    document.removeEventListener("visibilitychange", reset); preference.removeEventListener("change", reset);
  };
}
