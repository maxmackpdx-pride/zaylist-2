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
  /** Settle echo: a swelling crest travels out the beam both ways on
      landing, gone in 0.9s (clone drawGelBottom: et=(now-pulseAt)/900). */
  settleEchoMs: 900,
  /** Landing pulse ring: one soft ring breathes out of the centre
      droplet over 750ms (clone: pt=(now-pulseAt)/750). */
  landingPulseMs: 750,
  /** Wake ripples: shed by fast dots, expand and fade in 850ms
      (clone: wa=(now-born)/850). */
  wakeMs: 850,
  /** Scenez heart ripples: three in succession. */
  scenezRippleMs: 950,
  scenezRippleStaggerMs: 240,
  /** Needz EKG: a 1.15s beat–pause cycle (the writing head sweeps the
      first ~45%, the line rests for the rest); the beam beats for
      ~3 cycles (nek target while beats-since-landing < 3.05), then the
      line returns to normal while the box keeps its spike. */
  ekgBeatMs: 1150,
  /** Liquid pump on the beam: one pulse every 1500ms travels both ways
      (clone: pumpP=((now/1500)%1)*1.45). */
  pumpMs: 1500,
  /** gelFrame springs (clone): the wheel's displayed progress chases
      its target at 135/10.8; each droplet chases the wheel at 95/9.6. */
  wheelSpringK: 135,
  wheelSpringDamp: 10.8,
  dotSpringK: 95,
  dotSpringDamp: 9.6,
  /** Thumb pressure eases in at 11/s while dragging, out at 5.5/s. */
  pressInRate: 11,
  pressOutRate: 5.5,
  /** ZayDark stretch (zdWide) eases in at 3.2/s, out at 5/s. */
  zdWideInRate: 3.2,
  zdWideOutRate: 5,
  /** Lights-off amounts (zdOff/azOff) ease in at 7/s, out at 4/s,
      once the 0.55s arrival flicker has finished. */
  offInRate: 7,
  offOutRate: 4,
  /** Hub state easings (clone gelFrame): hubGrey in 3.4 / out 2.4
      while landed, hubOff in 2.6 / out 3.2, both out at 3 away. */
  hubGreyInRate: 3.4,
  hubGreyOutRate: 2.4,
  hubOffInRate: 2.6,
  hubOffOutRate: 3.2,
  hubAwayRate: 3,
  /** EKG beam envelope eases in at 7.5/s, back out at 3.0/s. */
  ekgBeamInRate: 7.5,
  ekgBeamOutRate: 3,
  /** Selector (capsule) bloom = centre bloom × 0.9 (clone: the capsule
      carries 10% LESS bloom than the centre dot, ×0.90). */
  capsuleBloomFactor: 0.9,
  /** ZayDark red / Afterz yellow bloom in the off state: +15%
      (clone droplet loop: bloomB *= 1 + 0.15*off; capsule stroke
      ×1.15 on those worlds). */
  offBloomBoost: 1.15,
} as const;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
