// Signature timing table — one file, so tuning is one edit.
// Values from docs/wheel-spec.md (Tucker's rulings, Dec 1, 2026) and the
// demo's shipped constants.

export const TIMING = {
  /** Center-slot label: name shows, then fades to the pull lines. */
  labelNameMs: 5000,
  /** Landing jello: decaying squash wobble, gone in ~0.9s (demo gelJello). */
  jelloMs: 900,
  jelloDecay: 5.0,
  jelloFreq: 27,
  jelloAmp: 0.15,
  /** Settle echo + landing pulse travel the beam both ways on landing. */
  settleEchoMs: 1100,
  /** Wake ripples: speed-scaled, gone in under a second. */
  wakeMs: 900,
  /** Scenez heart ripples: three in succession. */
  scenezRippleMs: 950,
  scenezRippleStaggerMs: 240,
  scenezRipples: 3,
  /** Glitz ripples are reduced; glitter twinkles around the center dot. */
  glitzRippleMs: 700,
  glitzGlitterMs: 2600,
  /** ZayDark steam wall: slow rise, gone by ~5.2s. */
  steamMs: 5200,
  steamPeakAlpha: 0.3,
  steamMinH: 60,
  steamMaxH: 114,
  /** Hoüz blueprint fades at ~4–5s; the key stays. */
  blueprintMs: 4600,
  /** Gigz coin flip: ~6.5s, four turns, a slight slowdown at each face. */
  coinFlipMs: 6500,
  coinTurns: 4,
  /** Afterz spotlight envelope: ~2.9s total (cut 20% from ~3.6s). */
  spotlightMs: 2900,
  /** Hub comets (faster timing, Dec 1, 2026): first launch ~0.17s, last
      merge ~2.2s, full sequence ~3.5s. Six comets, both sides. */
  hubFirstCometS: 0.17,
  hubLastMergeS: 2.2,
  hubSequenceMs: 3500,
  /** Lights-off flicker before the off state holds. */
  flickerMs: 650,
  /** Needz EKG: beats run, then the line returns; the box keeps its spike. */
  ekgBeats: 4,
  ekgBeatMs: 820,
  /** Ridez tire: spin on arrival, jello brake to a stop. */
  tireSpinMs: 3400,
  /** Wheel navigation tween (WheelDock.animateTo): base + per world
      of travel, cubic ease-out; jumps take the short way around. */
  navBaseMs: 300,
  navPerWorldMs: 190,
  /** Hero crossfade between swipes (HeroHeader + wheel.css). */
  heroFadeMs: 340,
  /** SelectorMorph landing stamp default duration (landingStamp). */
  landingStampMs: 620,
  /** Placez waypoint: icon morph cycle + settle time (WaypointPlug). */
  placezMorphCycleMs: 950,
  placezSettleMs: 3800,
} as const;

/** Shared landing stamp: every SelectorMorph plug-in eases in on the same
    curve — a fast fluid grow with a soft overshoot, then the jello settle
    (TIMING.jello*) takes over. Returns 0..1 progress for t in ms. */
export function landingStamp(tMs: number, durMs = TIMING.landingStampMs): number {
  if (tMs <= 0) return 0;
  if (tMs >= durMs) return 1;
  const t = tMs / durMs;
  // Overshooting ease-out (the fluid grow): rises past 1 slightly, settles.
  const c = 1.70158;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
