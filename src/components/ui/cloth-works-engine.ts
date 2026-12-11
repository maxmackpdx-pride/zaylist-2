import { PlaneGeometry, Vector3 } from "three";
import { Cloth, SEG_X, SEG_Y } from "./cloth-physics";

const NS = "http://www.w3.org/2000/svg";
let nextId = 0;
const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));
function svg<K extends keyof SVGElementTagNameMap>(
  name: K,
  attrs: Record<string, string> = {},
) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}
type Poster = {
  el: HTMLElement;
  cloth: Cloth;
  geo: PlaneGeometry;
  filter: SVGFilterElement;
  image: SVGFEImageElement;
  displacement: SVGFEDisplacementMapElement;
  originalFilter: string;
  originalTransform: string;
  visible: boolean;
  w: number;
  h: number;
  hover: { x: number; y: number; vx: number; vy: number; force: number };
};

/**
 * ClothWorksGallery's membrane and fold light, adapted to live paper objects.
 * Three's subdivided geometry supplies the fold normals; an SVG displacement
 * map bends the original DOM so text, images, buttons and accessibility stay live.
 * One shared animation clock, no WebGL contexts or flattened screenshots.
 */
export function mountClothWall(
  root: HTMLElement,
  selector = ".fx-poster, .fx-blank",
) {
  const scroller = root.querySelector<HTMLElement>(".fw-body") ?? root;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const definitions = svg("svg", {
    "aria-hidden": "true",
    width: "0",
    height: "0",
  });
  definitions.style.cssText =
    "position:absolute;pointer-events:none;overflow:hidden";
  const defs = svg("defs");
  definitions.append(defs);
  root.append(definitions);
  const posters = new Map<HTMLElement, Poster>();
  const canvas = document.createElement("canvas");
  canvas.width = 49;
  canvas.height = 55;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    definitions.remove();
    return () => {};
  }
  const pixels = ctx.createImageData(canvas.width, canvas.height);
  const light = new Vector3(0.35, 0.55, 1).normalize();
  let raf = 0,
    last = 0,
    t = 0,
    scrollY = scroller.scrollTop,
    scrollTime = performance.now();
  let scrollV = 0,
    disposed = false;
  let lastPointer = { x: 0, y: 0, time: 0, id: -1 };
  let touch: { x: number; y: number; time: number } | null = null;

  function restore(p: Poster) {
    p.el.style.filter = p.originalFilter;
    p.el.style.transform = p.originalTransform;
    p.cloth.settle();
  }
  function enabled() {
    return (
      !disposed &&
      !reduced.matches &&
      !document.hidden &&
      getComputedStyle(root).visibility !== "hidden" &&
      getComputedStyle(root).display !== "none"
    );
  }
  function wake() {
    if (!raf && enabled()) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  const intersection = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const p = posters.get(entry.target as HTMLElement);
        if (p) {
          p.visible = entry.isIntersecting;
          if (!p.visible) restore(p);
        }
      }
      wake();
    },
    { root: scroller },
  );
  const resize = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const p = posters.get(entry.target as HTMLElement);
      if (p) {
        p.w = p.el.offsetWidth;
        p.h = p.el.offsetHeight;
        restore(p);
      }
    }
    wake();
  });
  function add(el: HTMLElement) {
    if (posters.has(el)) return;
    const id = "cloth-wall-" + ++nextId;
    const filter = svg("filter", {
      id,
      x: "-30%",
      y: "-30%",
      width: "160%",
      height: "160%",
      "color-interpolation-filters": "sRGB",
    });
    const image = svg("feImage", {
      preserveAspectRatio: "none",
      result: "clothMap",
    });
    const displacement = svg("feDisplacementMap", {
      in: "SourceGraphic",
      in2: "clothMap",
      xChannelSelector: "R",
      yChannelSelector: "G",
      result: "bent",
    });
    // Blue holds the membrane normal's light factor. Flat paper has factor 1.
    const shade = svg("feColorMatrix", {
      in: "clothMap",
      type: "matrix",
      values: "0 0 1.12 0 0  0 0 1.12 0 0  0 0 1.12 0 0  0 0 0 0 1",
      result: "foldLight",
    });
    const multiply = svg("feComposite", {
      in: "bent",
      in2: "foldLight",
      operator: "arithmetic",
      k1: "1",
      k2: "0",
      k3: "0",
      k4: "0",
    });
    filter.append(image, displacement, shade, multiply);
    defs.append(filter);
    const p: Poster = {
      el,
      cloth: new Cloth(),
      geo: new PlaneGeometry(1, 1, SEG_X, SEG_Y),
      filter,
      image,
      displacement,
      originalFilter: el.style.filter,
      originalTransform: el.style.transform,
      visible: false,
      w: el.offsetWidth,
      h: el.offsetHeight,
      hover: { x: 0, y: 0, vx: 0, vy: 0, force: 0 },
    };
    posters.set(el, p);
    intersection.observe(el);
    resize.observe(el);
  }
  function sync() {
    for (const [el, p] of posters)
      if (!root.contains(el) || !el.matches(selector)) {
        intersection.unobserve(el);
        resize.unobserve(el);
        restore(p);
        p.geo.dispose();
        p.filter.remove();
        posters.delete(el);
      }
    root.querySelectorAll<HTMLElement>(selector).forEach(add);
    wake();
  }
  function render(p: Poster) {
    const { w, h, cloth, geo } = p;
    const positions = geo.attributes.position;
    for (let n = 0; n < cloth.n; n++)
      positions.setXYZ(
        n,
        (cloth.u[n] - 0.5) * w + cloth.off[n * 3],
        (0.5 - cloth.v[n]) * h + cloth.off[n * 3 + 1],
        cloth.off[n * 3 + 2],
      );
    // Physical edge sway accompanies the fine SVG ripple during touch pans.
    const bottom = SEG_Y * (SEG_X + 1);
    const left = cloth.off[bottom * 3 + 2];
    const right = cloth.off[(bottom + SEG_X) * 3 + 2];
    const bend = clamp(((left + right) / h) * 45, -9, 9);
    const yaw = clamp(((left - right) / w) * 35, -9, 9);
    p.el.style.transform =
      (p.originalTransform === "none" ? "" : p.originalTransform) +
      " perspective(700px) rotateX(" +
      bend +
      "deg) rotateY(" +
      yaw +
      "deg)";
    positions.needsUpdate = true;
    geo.computeVertexNormals();
    const normal = geo.attributes.normal;
    const scale = Math.max(w, h) * 0.6;
    const data = pixels.data;
    for (let j = 0; j < canvas.height; j++)
      for (let i = 0; i < canvas.width; i++) {
        const u = (i / (canvas.width - 1)) * 1.6 - 0.3,
          v = (j / (canvas.height - 1)) * 1.6 - 0.3;
        const q = (j * canvas.width + i) * 4;
        let dx = 0,
          dy = 0,
          shade = 1;
        if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
          const gx = u * SEG_X,
            gy = v * SEG_Y,
            x = Math.min(SEG_X - 1, Math.floor(gx)),
            y = Math.min(SEG_Y - 1, Math.floor(gy));
          const fx = gx - x,
            fy = gy - y;
          const sample = (arr: ArrayLike<number>, c: number) => {
            const n = y * (SEG_X + 1) + x;
            return (
              arr[n * 3 + c] * (1 - fx) * (1 - fy) +
              arr[(n + 1) * 3 + c] * fx * (1 - fy) +
              arr[(n + SEG_X + 1) * 3 + c] * (1 - fx) * fy +
              arr[(n + SEG_X + 2) * 3 + c] * fx * fy
            );
          };
          const z = sample(cloth.off, 2),
            perspective = 700 / (700 - z);
          dx =
            sample(cloth.off, 0) * perspective +
            (u - 0.5) * w * (perspective - 1);
          dy =
            -sample(cloth.off, 1) * perspective +
            (v - 0.5) * h * (perspective - 1);
          const nx = sample(normal.array, 0),
            ny = sample(normal.array, 1),
            nz = sample(normal.array, 2);
          shade = clamp(
            0.3 +
              (0.7 * (nx * light.x + ny * light.y + nz * light.z)) /
                Math.max(0.01, Math.hypot(nx, ny, nz)) /
                light.z,
            0.38,
            1.12,
          );
        }
        // SVG asks where to sample, the inverse of the physical vertex movement.
        data[q] = clamp(Math.round(128 - (dx / scale) * 255), 0, 255);
        data[q + 1] = clamp(Math.round(128 - (dy / scale) * 255), 0, 255);
        data[q + 2] = Math.round((shade / 1.12) * 255);
        data[q + 3] = 255;
      }
    ctx!.putImageData(pixels, 0, 0);
    p.image.setAttribute("href", canvas.toDataURL());
    p.image.setAttribute("x", String(-w * 0.3));
    p.image.setAttribute("y", String(-h * 0.3));
    p.image.setAttribute("width", String(w * 1.6));
    p.image.setAttribute("height", String(h * 1.6));
    p.displacement.setAttribute("scale", String(scale));
    p.el.style.filter =
      (p.originalFilter && p.originalFilter !== "none"
        ? p.originalFilter + " "
        : "") +
      "url(#" +
      p.filter.id +
      ")";
  }
  function frame(now: number) {
    raf = 0;
    if (!enabled()) {
      posters.forEach(restore);
      return;
    }
    const dt = Math.min(0.034, (now - last) / 1000);
    last = now;
    t += dt;
    scrollV *= Math.exp(-dt * 9);
    let busy = false;
    for (const p of posters.values()) {
      if (!p.visible || !p.w || !p.h) continue;
      const hover = p.hover;
      const moving = Math.abs(scrollV) > 2 || hover.force > 10;
      if (moving || p.cloth.awake > 0.015) {
        const sub = Math.max(1, Math.ceil(dt * 120));
        for (let step = 0; step < sub; step++)
          p.cloth.step(dt / sub, {
            w: p.w,
            h: p.h,
            vx: scrollV * 0.35,
            ax: 0,
            t,
            seed: p.filter.id.length,
            hx: hover.x,
            hy: hover.y,
            hf: hover.force,
            hvx: hover.vx,
            hvy: hover.vy,
          });
        render(p);
        busy = true;
      } else if (p.el.style.filter.includes(p.filter.id)) restore(p);
      const decay = Math.exp(-dt * 9);
      hover.force *= decay;
      hover.vx *= decay;
      hover.vy *= decay;
    }
    if (busy) raf = requestAnimationFrame(frame);
  }
  function pointer(e: PointerEvent) {
    if (!enabled()) return;
    const el = (e.target as Element).closest<HTMLElement>(selector),
      p = el ? posters.get(el) : null;
    const now = performance.now(),
      dt = Math.max(0.016, (now - lastPointer.time) / 1000);
    const same = lastPointer.id === e.pointerId && now - lastPointer.time < 120;
    const vx = same ? clamp((e.clientX - lastPointer.x) / dt, -1800, 1800) : 0;
    const vy = same ? clamp((e.clientY - lastPointer.y) / dt, -1800, 1800) : 0;
    lastPointer = { x: e.clientX, y: e.clientY, time: now, id: e.pointerId };
    if (!p) return;
    // Undo the poster's resting rotation before locating the local brush.
    const rect = el!.getBoundingClientRect(),
      m = new DOMMatrix(getComputedStyle(el!).transform);
    const angle = Math.atan2(m.b, m.a),
      x = e.clientX - rect.left - rect.width / 2,
      y = e.clientY - rect.top - rect.height / 2;
    p.hover = {
      x: x * Math.cos(angle) + y * Math.sin(angle),
      y: x * Math.sin(angle) - y * Math.cos(angle),
      vx: vx * 0.3,
      vy: -vy * 0.3,
      force: Math.max(
        e.type === "pointerdown" ? 2000 : 0,
        Math.hypot(vx, vy) * 12,
      ),
    };
    wake();
  }
  // Safari hands a touch pan to native scrolling and cancels pointer events.
  // Passive touch listeners keep feeding the cloth without taking over the pan.
  function touchStart(e: TouchEvent) {
    if (!enabled() || e.touches.length !== 1) return;
    const point = e.touches[0];
    touch = { x: point.clientX, y: point.clientY, time: performance.now() };
    const el = (e.target as Element).closest<HTMLElement>(selector);
    const p = el ? posters.get(el) : null;
    if (p) {
      const rect = p.el.getBoundingClientRect();
      p.hover.x = point.clientX - rect.left - rect.width / 2;
      p.hover.y = rect.top + rect.height / 2 - point.clientY;
      p.hover.force = 9000;
      wake();
    }
  }
  function touchMove(e: TouchEvent) {
    if (!touch || e.touches.length !== 1 || !enabled()) return;
    const point = e.touches[0],
      now = performance.now();
    const dt = Math.max(0.016, (now - touch.time) / 1000);
    scrollV = clamp((touch.y - point.clientY) / dt, -2200, 2200);
    touch = { x: point.clientX, y: point.clientY, time: now };
    wake();
  }
  function touchEnd() {
    touch = null;
  }
  function scroll() {
    const now = performance.now(),
      dt = Math.max(0.016, Math.min(0.05, (now - scrollTime) / 1000));
    scrollV = clamp((scroller.scrollTop - scrollY) / dt, -2200, 2200);
    scrollY = scroller.scrollTop;
    scrollTime = now;
    wake();
  }
  function pause() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    scrollV = 0;
    lastPointer.time = 0;
    touch = null;
    posters.forEach((p) => {
      restore(p);
      p.hover.force = 0;
      p.hover.vx = 0;
      p.hover.vy = 0;
    });
    wake();
  }
  const changes = new MutationObserver(sync);
  changes.observe(root, { childList: true, subtree: true });
  // Layer opening/closing is controlled by the host, not by this effect.
  const visibility = new MutationObserver(pause);
  visibility.observe(root, {
    attributes: true,
    attributeFilter: ["class", "style", "hidden"],
  });
  scroller.addEventListener("scroll", scroll, { passive: true });
  root.addEventListener("pointermove", pointer, { passive: true });
  root.addEventListener("pointerdown", pointer, { passive: true });
  root.addEventListener("touchstart", touchStart, { passive: true });
  root.addEventListener("touchmove", touchMove, { passive: true });
  root.addEventListener("touchend", touchEnd, { passive: true });
  root.addEventListener("touchcancel", touchEnd, { passive: true });
  reduced.addEventListener("change", pause);
  document.addEventListener("visibilitychange", pause);
  sync();
  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    changes.disconnect();
    visibility.disconnect();
    intersection.disconnect();
    resize.disconnect();
    scroller.removeEventListener("scroll", scroll);
    root.removeEventListener("pointermove", pointer);
    root.removeEventListener("pointerdown", pointer);
    root.removeEventListener("touchstart", touchStart);
    root.removeEventListener("touchmove", touchMove);
    root.removeEventListener("touchend", touchEnd);
    root.removeEventListener("touchcancel", touchEnd);
    reduced.removeEventListener("change", pause);
    document.removeEventListener("visibilitychange", pause);
    posters.forEach((p) => {
      restore(p);
      p.geo.dispose();
    });
    posters.clear();
    definitions.remove();
  };
}
