/* Drawer travel: measured resting positions, continuous dragging and a damped settle. */
(function (root) {
  'use strict';
  const stops = ['full', 'browse', 'header', 'peek'];
  function available(heights) {
    return stops.filter(name => Number.isFinite(heights[name]))
      .sort((a, b) => heights[a] - heights[b]);
  }
  function normalize(name) {
    return name === 'high' || name === 'tall' ? 'full' : name === 'hidden' ? 'peek' : stops.includes(name) ? name : 'browse';
  }
  function resolve({ top, stage, distance = 0, velocity = 0, heights, cancelled = false, step = false }) {
    const positions = available(heights);
    if (step) {
      const index = positions.indexOf(normalize(stage));
      return positions[Math.max(0, Math.min(positions.length - 1, index + (distance < 0 ? -1 : 1)))];
    }
    if (!cancelled && Math.abs(distance) >= 10) {
      if (Math.abs(velocity) >= 0.65) return velocity < 0 ? 'full' : 'peek';
      if (Math.abs(distance) >= Math.min(160, (heights.peek - heights.full) * 0.22))
        return distance < 0 ? 'full' : 'peek';
    }
    const projected = top + (cancelled ? 0 : velocity * 140);
    return positions.reduce((best, name) => Math.abs(heights[name] - projected) < Math.abs(heights[best] - projected) ? name : best, 'browse');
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
