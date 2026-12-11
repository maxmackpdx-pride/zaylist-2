import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { runInNewContext } from "node:vm";
const result = await build({ entryPoints: [new URL("../src/components/ui/scroll-cloth-physics.ts", import.meta.url).pathname], bundle: true, write: false, format: "cjs", platform: "node" });
const mod = { exports: {} };
runInNewContext(result.outputFiles[0].text, { module: mod, exports: mod.exports });
const { ScrollCloth, ScrollImpulse, rigidityAt } = mod.exports;
test("stiffness eases monotonically from 100% at the attachment to 30% at the lower hem", () => {
  assert.equal(rigidityAt(0), 1);
  assert.ok(Math.abs(rigidityAt(1) - 0.3) < 1e-9);
  for (let i = 1; i <= 100; i++) assert.ok(rigidityAt(i / 100) <= rigidityAt((i - 1) / 100));
});
test("fast scrolls and reversals keep the attached top fixed and all folds restrained", () => {
  const cloth = new ScrollCloth();
  let peak = 0;
  for (let frame = 0; frame < 180; frame++) {
    cloth.step(1 / 120, { w: 120, h: 230, vx: frame < 90 ? 720 : -720, ax: frame === 90 ? -9000 : 0, t: frame / 120, seed: 2, hx: 0, hy: 0, hf: 0, hvx: 0, hvy: 0 });
    for (let i = 0; i < cloth.n; i++) for (let c = 0; c < 3; c++) {
      const value = cloth.off[i * 3 + c];
      assert.ok(Number.isFinite(value));
      assert.ok(Math.abs(value) <= 120 * (c === 2 ? 0.06 : 0.03) * (1 - rigidityAt(cloth.v[i])) + 1e-5);
      if (cloth.v[i] === 0) assert.equal(value, 0);
      peak = Math.max(peak, Math.abs(value));
    }
  }
  assert.ok(peak > 0.2, "scrolling visibly moves the free hem");
  for (let frame = 0; frame < 1200; frame++) cloth.step(1 / 120, { w: 120, h: 230, vx: 0, ax: 0, t: frame / 120, seed: 2, hx: 0, hy: 0, hf: 0, hvx: 0, hvy: 0 });
  assert.ok(cloth.awake < 0.02, "released sheets settle");
});
test("a small brush remains weaker than a fast scroll", () => {
  const touch = new ScrollCloth(), scroll = new ScrollCloth();
  const base = { w: 120, h: 230, ax: 0, seed: 2, hx: 0, hy: -70, hvx: 0, hvy: 0 };
  let touchPeak = 0, scrollPeak = 0;
  for (let i = 0; i < 80; i++) {
    touch.step(1 / 120, { ...base, vx: 0, hf: 180 * Math.exp(-i / 10), t: i / 120 });
    scroll.step(1 / 120, { ...base, vx: 720, hf: 0, t: i / 120 });
    for (let q = 2; q < touch.off.length; q += 3) { touchPeak = Math.max(touchPeak, Math.abs(touch.off[q])); scrollPeak = Math.max(scrollPeak, Math.abs(scroll.off[q])); }
  }
  assert.ok(touchPeak > 0, "touch still produces a small ripple");
  assert.ok(touchPeak < scrollPeak * 0.5);
});
test("native scroll impulses reverse and decay fully after release", () => {
  const impulse = new ScrollImpulse();
  impulse.reset(0, 1000);
  impulse.sample(100, 1050);
  for (let i = 0; i < 5; i++) impulse.step(1 / 60, 1050 + i * 16);
  assert.ok(impulse.velocity > 0);
  impulse.sample(40, 1150);
  for (let i = 0; i < 8; i++) impulse.step(1 / 60, 1150 + i * 16);
  assert.ok(impulse.velocity < 0);
  for (let i = 0; i < 180; i++) impulse.step(1 / 60, 1300 + i * 16);
  assert.ok(Math.abs(impulse.velocity) < 0.001);
  impulse.reset(40, 5000);
  impulse.sample(40, 5100); impulse.step(1 / 60, 5100);
  assert.equal(impulse.velocity, 0);
  impulse.sample(140, 60000);
  assert.ok(impulse.target >= 1900, "the first flick after a long idle still has momentum");
});
