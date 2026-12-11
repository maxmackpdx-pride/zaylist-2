/* Drawer travel: three resting positions, continuous dragging and a damped settle. */
(function (root) {
  'use strict';
  const stops = ['full', 'browse', 'peek'];
  function normalize(name) {
    return name === 'high' || name === 'tall' ? 'full' : name === 'hidden' ? 'peek' : stops.includes(name) ? name : 'browse';
  }
  function resolve({ top, stage, distance = 0, velocity = 0, heights, cancelled = false, step = false }) {
    if (step) {
      const index = stops.indexOf(normalize(stage));
      return stops[Math.max(0, Math.min(2, index + (distance < 0 ? -1 : 1)))];
    }
    if (!cancelled && Math.abs(distance) >= 10) {
      if (Math.abs(velocity) >= 0.65) return velocity < 0 ? 'full' : 'peek';
      if (Math.abs(distance) >= Math.min(160, (heights.peek - heights.full) * 0.22))
        return distance < 0 ? 'full' : 'peek';
    }
    const projected = top + (cancelled ? 0 : velocity * 140);
    return stops.reduce((best, name) => Math.abs(heights[name] - projected) < Math.abs(heights[best] - projected) ? name : best, 'browse');
  }
  // Analytical critical damping is independent of refresh rate. Velocity is
  // pixels/ms on entry and pixels/second inside the spring.
  function spring(from, to, velocity, seconds) {
    const omega = 24, delta = from - to, v = velocity * 1000;
    const c = v + omega * delta, decay = Math.exp(-omega * seconds);
    return { position: to + (delta + c * seconds) * decay, velocity: (v - omega * c * seconds) * decay };
  }
  root.DrawerMotion = Object.freeze({ normalize, resolve, spring });
})(globalThis);
