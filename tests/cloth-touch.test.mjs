import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { runInNewContext } from "node:vm";
const result = await build({
  entryPoints: [
    new URL("../src/components/ui/cloth-works-engine.ts", import.meta.url)
      .pathname,
  ],
  bundle: true,
  write: false,
  format: "cjs",
  platform: "node",
});
function harness() {
  let now = 1000,
    id = 0;
  const frames = new Map(),
    observers = [];
  class Node {
    listeners = new Map();
    style = { filter: "", transform: "rotate(-2deg)" };
    children = [];
    attrs = {};
    offsetWidth = 120;
    offsetHeight = 240;
    scrollTop = 0;
    setAttribute(k, v) {
      this.attrs[k] = v;
      if (k === "id") this.id = v;
    }
    append(...nodes) {
      this.children.push(...nodes);
    }
    remove() {}
    addEventListener(name, fn, options) {
      this.listeners.set(name, { fn, options });
    }
    removeEventListener(name) {
      this.listeners.delete(name);
    }
    closest() {
      return this;
    }
    matches() {
      return true;
    }
    getBoundingClientRect() {
      return { left: 10, top: 10, width: 120, height: 240 };
    }
  }
  const root = new Node(),
    scroller = new Node(),
    poster = new Node(),
    reduced = new Node(),
    document = new Node();
  root.querySelector = () => scroller;
  root.querySelectorAll = () => [poster];
  root.contains = (el) => el === poster;
  reduced.matches = false;
  document.hidden = false;
  document.createElementNS = () => new Node();
  document.createElement = () => ({
    width: 0,
    height: 0,
    toDataURL: () => "data:image/png;base64,test",
    getContext: () => ({
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData() {},
    }),
  });
  class Observer {
    constructor(fn) {
      this.fn = fn;
      observers.push(this);
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  const mod = { exports: {} };
  runInNewContext(result.outputFiles[0].text, {
    module: mod,
    exports: mod.exports,
    document,
    matchMedia: () => reduced,
    IntersectionObserver: Observer,
    ResizeObserver: Observer,
    MutationObserver: Observer,
    getComputedStyle: (el) => ({
      visibility: "visible",
      display: "block",
      transform: el.style.transform,
    }),
    performance: { now: () => now },
    requestAnimationFrame: (fn) => {
      frames.set(++id, fn);
      return id;
    },
    cancelAnimationFrame: (i) => frames.delete(i),
  });
  const dispose = mod.exports.mountClothWall(root);
  observers[0].fn([{ target: poster, isIntersecting: true }]);
  const step = () => {
    now += 1000 / 60;
    const batch = [...frames.values()];
    frames.clear();
    batch.forEach((fn) => fn(now));
  };
  step();
  const event = (y = 100) => ({
    target: poster,
    touches: [{ clientX: 70, clientY: y }],
    preventDefault() {
      throw Error("Native touch scrolling must stay enabled");
    },
  });
  return { root, scroller, poster, reduced, step, event, frames, dispose };
}
test("touch starts a visible paper bend and passive swipes keep native scrolling", () => {
  const h = harness();
  const resting = h.poster.style.transform;
  for (const name of ["touchstart", "touchmove", "touchend", "touchcancel"])
    assert.equal(h.root.listeners.get(name).options.passive, true);
  h.root.listeners.get("touchstart").fn(h.event());
  h.step();
  h.step();
  assert.notEqual(h.poster.style.transform, resting);
  assert.match(h.poster.style.transform, /perspective/);
  h.root.listeners.get("touchmove").fn(h.event(40));
  h.step();
  assert.match(h.poster.style.filter, /cloth-wall/);
  h.root.listeners.get("touchend").fn();
  for (let i = 0; i < 800; i++) h.step();
  assert.equal(h.poster.style.transform, resting);
  assert.equal(h.poster.style.filter, "");
  assert.equal(h.frames.size, 0);
  h.dispose();
  assert.equal(h.root.listeners.size, 0);
});
test("enabling reduced motion immediately restores the original flyer and stops the clock", () => {
  const h = harness();
  h.root.listeners.get("touchstart").fn(h.event());
  h.step();
  h.step();
  h.reduced.matches = true;
  h.reduced.listeners.get("change").fn();
  assert.equal(h.poster.style.transform, "rotate(-2deg)");
  assert.equal(h.poster.style.filter, "");
  assert.equal(h.frames.size, 0);
  h.root.listeners.get("touchstart").fn(h.event());
  assert.equal(h.frames.size, 0);
  h.dispose();
});

