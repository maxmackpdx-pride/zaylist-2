import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createContext, Script } from 'node:vm';
const context = createContext({});
new Script(await readFile(new URL('../b/drawer-motion.js', import.meta.url), 'utf8')).runInContext(context);
const motion = context.DrawerMotion;
const heights = { full: 0, browse: 422, peek: 740 };

test('legacy callers normalize while measured header stops remain available', () => {
  assert.equal(motion.normalize('high'), 'full');
  assert.equal(motion.normalize('tall'), 'full');
  assert.equal(motion.normalize('hidden'), 'peek');
  for (const name of ['full','browse','header','peek']) assert.equal(motion.normalize(name), name);
});
test('slow releases find the header; flicks bypass both intermediate stops', () => {
  const measured = {...heights, header:510};
  assert.equal(motion.resolve({stage:'browse',top:505,distance:83,velocity:0,heights:measured}), 'header');
  assert.equal(motion.resolve({stage:'header',top:478,distance:-32,velocity:-0.9,heights:measured}), 'full');
  assert.equal(motion.resolve({stage:'header',top:543,distance:33,velocity:0.9,heights:measured}), 'peek');
  assert.equal(motion.resolve({stage:'peek',top:500,distance:-240,velocity:-0.3,heights:measured}), 'full');
  // Landscape can place the measured header above the halfway stop.
  const landscape = {...heights, header:300};
  assert.equal(motion.resolve({stage:'browse',top:380,distance:-42,heights:landscape,step:true}), 'header');
  assert.equal(motion.resolve({stage:'header',top:260,distance:-40,heights:landscape,step:true}), 'full');
  assert.equal(motion.resolve({stage:'peek',top:700,distance:-40,heights,step:true}), 'browse');
});
test('one long swipe goes straight to either end', () => {
  assert.equal(motion.resolve({ stage:'peek', top:500, distance:-200, velocity:-0.3, heights }), 'full');
  assert.equal(motion.resolve({ stage:'full', top:200, distance:200, velocity:0.3, heights }), 'peek');
});
test('short decisive flicks use direction; slow drags use the nearest projected stop', () => {
  assert.equal(motion.resolve({ stage:'browse',top:390,distance:-32,velocity:-0.9,heights }), 'full');
  assert.equal(motion.resolve({ stage:'browse',top:455,distance:33,velocity:0.9,heights }), 'peek');
  assert.equal(motion.resolve({ stage:'full',top:350,distance:350,velocity:0,heights,cancelled:true }), 'browse');
  assert.equal(motion.resolve({ stage:'browse',top:410,distance:-12,velocity:0,heights }), 'browse');
});
test('cancellation never applies a stale flick, and tap zones move one adjacent stop', () => {
  assert.equal(motion.resolve({ stage:'full',top:400,distance:400,velocity:2,heights,cancelled:true }), 'browse');
  assert.equal(motion.resolve({ stage:'peek',top:696,distance:-44,velocity:-10,heights,step:true }), 'browse');
  assert.equal(motion.resolve({ stage:'browse',top:378,distance:-44,velocity:-10,heights,step:true }), 'full');
});
test('damped settling starts at the exact grab position and converges without a rebound', () => {
  for (const [from,to,velocity] of [[740,0,-1],[0,740,1],[422,0,0],[422,740,0]]) {
    assert.equal(motion.spring(from,to,velocity,0).position, from);
    let previous = from;
    for (let frame=1;frame<=72;frame++) {
      const sample = motion.spring(from,to,velocity,frame/120);
      assert.ok(sample.position>=Math.min(from,to)-0.001 && sample.position<=Math.max(from,to)+0.001);
      assert.ok(to>from ? sample.position>=previous : sample.position<=previous);
      previous=sample.position;
    }
    assert.ok(Math.abs(previous-to)<0.1);
  }
});
