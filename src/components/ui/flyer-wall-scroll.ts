import * as THREE from "three";
import html2canvas from "html2canvas-pro";
import { SEG_X, SEG_Y } from "./cloth-physics";
import { ScrollCloth, ScrollImpulse, clamp } from "./scroll-cloth-physics";

const PAPER = ".fx-poster,.fx-blank";
const PAD = { x: 6, top: 18, bottom: 8 };
type Paper = {
  el: HTMLElement;
  cloth: ScrollCloth;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  width: number;
  height: number;
  angle: number;
  opacity: string;
  brush: number;
  hx: number;
  hy: number;
};
/** Satin's moving highlights, calibrated to keep a flat flyer's original colors. */
function satinFolds(shader: { vertexShader: string; fragmentShader: string }) {
  shader.vertexShader = "varying vec3 vFoldN;\n" + shader.vertexShader.replace(
    "#include <begin_vertex>",
    "#include <begin_vertex>\nvFoldN = normalize(normalMatrix * normal);",
  );
  shader.fragmentShader = "varying vec3 vFoldN;\n" + shader.fragmentShader.replace(
    "#include <map_fragment>",
    [
      "#include <map_fragment>",
      "vec3 n = normalize(vFoldN);",
      "vec3 l = normalize(vec3(-0.45, 0.55, 0.7));",
      "float shade = clamp(0.74 + 0.26 * dot(n,l) / l.z, 0.78, 1.09);",
      "vec3 h = normalize(l + vec3(0.0,0.0,1.0));",
      "float sheen = max(0.0,pow(max(0.0,dot(n,h)),18.0)-pow(h.z,18.0));",
      "diffuseColor.rgb = diffuseColor.rgb * shade + vec3(1.0,0.97,0.93) * sheen * 0.38;",
    ].join("\n"),
  );
}
/** Preserve the wall's real DOM/layout/actions, replacing only moving paper pixels. */
export function mountScrollFlyerWall(wall: HTMLElement) {
  const scroller = wall.querySelector<HTMLElement>(".fw-body");
  const panel = wall.querySelector<HTMLElement>(".inbox-panel");
  if (!scroller || !panel) return () => {};
  const canvas = document.createElement("canvas");
  canvas.dataset.flyerScroll = "";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;pointer-events:none;z-index:3;display:block;visibility:hidden";
  panel.append(canvas);
  let gl: THREE.WebGLRenderer;
  try {
    gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    canvas.remove();
    wall.dataset.clothRenderer = "fallback";
    return () => {};
  }
  gl.setClearColor(0, 0);
  gl.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 10000);
  const papers = new Map<HTMLElement, Paper>();
  const rows = new Map<HTMLElement, { dirty: boolean; width: number; height: number; version: number }>();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const impulse = new ScrollImpulse();
  let disposed = false, lost = false, capturing = false, raf = 0, last = 0, time = 0;
  let width = 1, height = 1;
  let pointer = { id: -1, x: 0, y: 0, at: 0 };
  wall.dataset.clothRenderer = "webgl";
  wall.dataset.clothRigidity = "100%-30%";
  function open() {
    return !disposed && !lost && !document.hidden && !reduced.matches &&
      wall.getClientRects().length > 0 && getComputedStyle(wall).visibility !== "hidden" &&
      getComputedStyle(wall).display !== "none";
  }
  function restore(p: Paper) {
    p.el.style.opacity = p.opacity;
    p.mesh.visible = false;
  }
  function pause() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    papers.forEach((p) => { restore(p); p.cloth.settle(); p.brush = 0; });
    canvas.style.visibility = "hidden";
    canvas.dataset.fold = "0.00";
    impulse.reset(scroller!.scrollTop, performance.now());
  }
  function measure() {
    const box = scroller!.getBoundingClientRect(), host = panel!.getBoundingClientRect();
    const w = Math.max(1, scroller!.clientWidth), h = Math.max(1, scroller!.clientHeight);
    canvas.style.left = box.left - host.left + panel!.scrollLeft + "px";
    canvas.style.top = box.top - host.top + panel!.scrollTop + "px";
    if (w !== width || h !== height) {
      width = w; height = h;
      gl.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      gl.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = height / 2 / Math.tan(20 * Math.PI / 180);
      camera.far = camera.position.z * 4;
      camera.updateProjectionMatrix();
    }
  }
  function geometry(p: Paper) {
    const positions = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
    const arr = positions.array as Float32Array;
    const cloth = p.cloth;
    for (let i = 0; i < cloth.n; i++) {
      arr[i * 3] = (cloth.u[i] - 0.5) * (p.width + PAD.x * 2) + cloth.off[i * 3];
      arr[i * 3 + 1] = p.height / 2 + PAD.top - cloth.v[i] * (p.height + PAD.top + PAD.bottom) + cloth.off[i * 3 + 1];
      arr[i * 3 + 2] = cloth.off[i * 3 + 2];
    }
    positions.needsUpdate = true;
    p.mesh.geometry.computeVertexNormals();
    p.mesh.geometry.computeBoundingSphere();
  }
  function wake() {
    if (!raf && open()) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  function sync() {
    for (const [el, p] of papers) if (!wall.contains(el)) {
      restore(p); scene.remove(p.mesh); p.mesh.geometry.dispose(); p.mesh.material.map?.dispose(); p.mesh.material.dispose(); papers.delete(el);
    }
    for (const row of Array.from(scroller!.querySelectorAll<HTMLElement>(".fw-row3"))) {
      if (!rows.has(row)) {
        rows.set(row, { dirty: true, width: 0, height: 0, version: 0 });
        rowResize.observe(row);
      }
    }
    for (const row of rows.keys()) if (!wall.contains(row)) { rowResize.unobserve(row); rows.delete(row); }
    void captureNext();
    wake();
  }
  // Capture each visible row once. Original nodes, focus, hearts, submit and load-more remain live.
  // Canvas 2D capture avoids Safari's SVG foreignObject-to-WebGL restrictions.
  async function captureNext() {
    if (capturing || !open()) return;
    const bounds = scroller!.getBoundingClientRect();
    const next = Array.from(rows.entries()).find(([row, state]) => {
      const r = row.getBoundingClientRect();
      return state.dirty && r.width > 0 && r.bottom > bounds.top - 100 && r.top < bounds.bottom + 100;
    });
    if (!next) return;
    capturing = true;
    const [row, state] = next;
    const version = state.version;
    const elements = Array.from(row.querySelectorAll<HTMLElement>(PAPER));
    const rects: { x: number; y: number; w: number; h: number }[] = [];
    try {
      await document.fonts.ready;
      const scale = Math.min(2, devicePixelRatio || 1);
      const shot = await html2canvas(row, {
        scale, backgroundColor: null, logging: false, useCORS: true, imageTimeout: 2000,
        x: -PAD.x, y: -PAD.top, width: row.offsetWidth + PAD.x * 2, height: row.offsetHeight + PAD.top + PAD.bottom,
        ignoreElements: (el) => el.tagName === "CANVAS" || el.tagName === "IFRAME" || el.tagName === "VIDEO",
        onclone: (_doc, cloned) => {
          const body = cloned.closest<HTMLElement>(".fw-body");
          if (body) body.style.overflow = "visible";
          const clones = Array.from(cloned.querySelectorAll<HTMLElement>(PAPER));
          clones.forEach((el) => { el.style.transform = "none"; el.style.opacity = "1"; });
          const r = cloned.getBoundingClientRect();
          clones.forEach((el) => {
            const p = el.getBoundingClientRect();
            rects.push({ x: p.left - r.left, y: p.top - r.top, w: p.width, h: p.height });
          });
        },
      });
      if (disposed || version !== state.version || !wall.contains(row)) return;
      for (let i = 0; i < elements.length; i++) {
        const el = elements[i], r = rects[i];
        if (!r || !r.w || !r.h) continue;
        const image = document.createElement("canvas");
        image.width = Math.ceil((r.w + PAD.x * 2) * scale);
        image.height = Math.ceil((r.h + PAD.top + PAD.bottom) * scale);
        image.getContext("2d")!.drawImage(shot, r.x * scale, r.y * scale, image.width, image.height, 0, 0, image.width, image.height);
        const texture = new THREE.CanvasTexture(image);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
        let p = papers.get(el);
        if (!p) {
          const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide, depthWrite: false });
          material.onBeforeCompile = satinFolds;
          const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, SEG_X, SEG_Y), material);
          mesh.visible = false; mesh.renderOrder = papers.size;
          const transform = new DOMMatrix(getComputedStyle(el).transform);
          p = { el, mesh, cloth: new ScrollCloth(), width: r.w, height: r.h, angle: Math.atan2(transform.b, transform.a), opacity: el.style.opacity, brush: 0, hx: 0, hy: 0 };
          papers.set(el, p); scene.add(mesh);
        } else {
          restore(p); p.mesh.material.map?.dispose(); p.mesh.material.map = texture; p.mesh.material.needsUpdate = true;
          p.width = r.w; p.height = r.h;
        }
        p.cloth.settle(); geometry(p);
        el.dataset.scrollClothReady = "true";
      }
      state.dirty = false;
      canvas.dataset.ready = String(papers.size);
      wake();
    } catch (error) {
      state.dirty = false; // Keep original DOM if capture is unsupported; retry on the next actual edit/resize.
      canvas.dataset.captureError = String(error).slice(0, 180);
    } finally {
      capturing = false;
      if (!disposed) void captureNext();
    }
  }
  function frame(now: number) {
    raf = 0;
    if (!open()) { pause(); return; }
    measure();
    const dt = clamp((now - last) / 1000, 0.001, 0.04);
    last = now; time += dt;
    impulse.step(dt, now);
    const bounds = scroller!.getBoundingClientRect();
    let busy = Math.abs(impulse.velocity) > 0.8, fold = 0, visible = 0;
    for (const p of papers.values()) {
      const r = p.el.getBoundingClientRect();
      if (!r.width || r.bottom < bounds.top - 30 || r.top > bounds.bottom + 30) { restore(p); p.cloth.settle(); continue; }
      const row = p.el.closest<HTMLElement>(".fw-row3");
      if (row && rows.get(row)?.dirty) { restore(p); continue; }
      const moving = Math.abs(impulse.velocity) > 1 || p.brush > 2 || p.cloth.awake > 0.02;
      if (!moving) { restore(p); p.cloth.settle(); continue; }
      const sub = Math.max(1, Math.ceil(dt * 120));
      for (let step = 0; step < sub; step++) p.cloth.step(dt / sub, {
        w: p.width, h: p.height, vx: impulse.velocity * 0.3, ax: impulse.acceleration * 0.16,
        t: time, seed: p.mesh.renderOrder * 1.7, hx: p.hx, hy: p.hy, hf: p.brush, hvx: 0, hvy: 0,
      });
      p.brush *= Math.exp(-dt * 12);
      geometry(p);
      p.mesh.position.set(r.left + r.width / 2 - bounds.left - width / 2, height / 2 - (r.top + r.height / 2 - bounds.top), 0);
      p.mesh.rotation.z = -p.angle;
      p.mesh.visible = true;
      p.el.style.opacity = "0";
      for (let i = 2; i < p.cloth.off.length; i += 3) fold = Math.max(fold, Math.abs(p.cloth.off[i]));
      visible++; busy = true;
    }
    canvas.style.visibility = visible ? "visible" : "hidden";
    canvas.dataset.fold = fold.toFixed(2);
    canvas.dataset.peakFold = Math.max(Number(canvas.dataset.peakFold) || 0, fold).toFixed(2);
    canvas.dataset.velocity = impulse.velocity.toFixed(1);
    canvas.dataset.dirtyRows = String(Array.from(rows.values()).filter((r) => r.dirty).length);
    canvas.dataset.movingPapers = String(visible);
    gl.render(scene, camera);
    if (busy) raf = requestAnimationFrame(frame);
  }
  function scroll() {
    if (!open()) return;
    impulse.sample(scroller!.scrollTop, performance.now());
    wake(); void captureNext();
  }
  function brush(e: PointerEvent) {
    if (!open() || !e.isPrimary || (e.pointerType !== "mouse" && e.buttons === 0)) return;
    const now = performance.now();
    const same = pointer.id === e.pointerId && now - pointer.at < 100;
    const speed = same ? Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) / Math.max(0.016, (now - pointer.at) / 1000) : 0;
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, at: now };
    const el = (e.target as Element).closest<HTMLElement>(PAPER), p = el && papers.get(el);
    if (!p) return;
    const r = el!.getBoundingClientRect();
    p.hx = e.clientX - r.left - r.width / 2;
    p.hy = r.top + r.height / 2 - e.clientY;
    p.brush = Math.max(p.brush, e.type === "pointerdown" ? 180 : Math.min(260, speed * 0.5));
    wake(); // Small brush only. No hold-to-gather or pointer capture; native scrolling wins.
  }
  const rowResize = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const row = entry.target as HTMLElement, state = rows.get(row);
      if (state && row.offsetWidth && (state.width !== row.offsetWidth || state.height !== row.offsetHeight)) {
        state.width = row.offsetWidth; state.height = row.offsetHeight; state.dirty = true; state.version++;
        row.querySelectorAll<HTMLElement>(PAPER).forEach((el) => { const p = papers.get(el); if (p) restore(p); });
      }
    }
    void captureNext(); wake();
  });
  const resize = new ResizeObserver(() => { measure(); wake(); });
  resize.observe(scroller);
  const mutations = new MutationObserver((changes) => {
    for (const change of changes) {
      const el = change.target instanceof Element ? change.target : change.target.parentElement;
      const row = el?.closest<HTMLElement>(".fw-row3"), state = row && rows.get(row);
      if (state) { state.dirty = true; state.version++; row!.querySelectorAll<HTMLElement>(PAPER).forEach((el) => { const p = papers.get(el); if (p) restore(p); }); }
    }
    sync();
  });
  mutations.observe(scroller, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "aria-pressed"] });
  const visibility = new MutationObserver(() => { pause(); if (open()) { measure(); sync(); } });
  visibility.observe(wall, { attributes: true, attributeFilter: ["class", "style", "hidden"] });
  function visibilityChange() { pause(); if (open()) sync(); }
  function contextLost(e: Event) { e.preventDefault(); lost = true; pause(); wall.dataset.clothRenderer = "fallback"; }
  scroller.addEventListener("scroll", scroll, { passive: true });
  scroller.addEventListener("pointerdown", brush, { passive: true });
  scroller.addEventListener("pointermove", brush, { passive: true });
  reduced.addEventListener("change", visibilityChange);
  document.addEventListener("visibilitychange", visibilityChange);
  canvas.addEventListener("webglcontextlost", contextLost);
  impulse.reset(scroller.scrollTop, performance.now());
  measure(); sync();
  return () => {
    disposed = true; pause();
    mutations.disconnect(); visibility.disconnect(); resize.disconnect(); rowResize.disconnect();
    scroller.removeEventListener("scroll", scroll); scroller.removeEventListener("pointerdown", brush); scroller.removeEventListener("pointermove", brush);
    reduced.removeEventListener("change", visibilityChange); document.removeEventListener("visibilitychange", visibilityChange);
    canvas.removeEventListener("webglcontextlost", contextLost);
    papers.forEach((p) => { restore(p); p.mesh.material.map?.dispose(); p.mesh.material.dispose(); p.mesh.geometry.dispose(); delete p.el.dataset.scrollClothReady; });
    gl.dispose(); canvas.remove(); gl.forceContextLoss();
    delete wall.dataset.clothRenderer; delete wall.dataset.clothRigidity;
  };
}
