// Gel math — mechanically translated from the reference clone
// (drawer-pages-prototype-muse-s-solve-clone/index.html, the gel*
// functions in its inline script). The clone wins every conflict with
// earlier ports: numbers and logic are moved, not re-derived.

import { WHEEL_WORLDS, wrapIdx, wrapProg, circDelta, worldIndex } from "./worlds";
import { TIMING, smooth } from "./timing";

export { smooth };

export type RGB = [number, number, number];

/** Clone gelHexRgb. */
export function hexRgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const rgbCache = new Map<string, RGB>();
/** The WHEEL colour of a world (clone gelWheelAccent: Gigz's wheel
    colour is its acid, never its violet page primary — worlds.ts
    already carries that split in its `wheel` field). Cached like the
    clone's gelRgbCache. */
export function wheelRgb(key: string): RGB {
  let c = rgbCache.get(key);
  if (!c) {
    c = hexRgb(WHEEL_WORLDS[worldIndex(key)].wheel);
    rgbCache.set(key, c);
  }
  return c;
}

/** Clone gelRgbAt: wheel colour at an unbounded progress position
    (circular lerp, unrounded). */
export function rgbAt(p: number): RGB {
  const wp = wrapProg(p);
  let i = Math.floor(wp);
  if (i > WHEEL_WORLDS.length - 1) i = WHEEL_WORLDS.length - 1;
  let f = wp - i;
  f = f < 0 ? 0 : f > 1 ? 1 : f;
  const ca = wheelRgb(WHEEL_WORLDS[i].key);
  const cb = wheelRgb(WHEEL_WORLDS[wrapIdx(i + 1)].key);
  return [ca[0] + (cb[0] - ca[0]) * f, ca[1] + (cb[1] - ca[1]) * f, ca[2] + (cb[2] - ca[2]) * f];
}

/** Clone gelColorAt. */
export function colorAt(p: number, alpha: number): string {
  const c = rgbAt(p);
  return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${alpha})`;
}

export const rgba = (c: RGB, a: number) =>
  `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;

/* ------------------------------------------------------------------ */
/* Wheel geometry — clone wheelFrac / wheelX / wheelInv.               */
/* Tucker's spacing, measured from the centre as a fraction of the way */
/* to the edge (half the bar): next world out 45%, the one after 85%.  */
/* One curve passes through both points and the centre:                */
/* frac(a) = .475a − .025a²  (a=1 → .45, a=2 → .85).                   */
/* ------------------------------------------------------------------ */

/** Clone wheelFrac. */
export function wheelFrac(a: number): number {
  return 0.475 * a - 0.025 * a * a;
}

/** Clone wheelX: screen x of a droplet at signed world offset d. */
export function wheelX(d: number, W: number): number {
  const s = d < 0 ? -1 : 1;
  const a = Math.abs(d);
  return W / 2 + s * (W / 2) * wheelFrac(a);
}

/** Clone wheelInv: invert .475a − .025a² = ao. */
export function wheelInv(x: number, W: number): number {
  const o = (x - W / 2) / (W / 2);
  if (o === 0) return 0;
  const s = o < 0 ? -1 : 1;
  const ao = Math.abs(o);
  let disc = 0.225625 - 0.1 * ao;
  if (disc < 0) disc = 0;
  const a = (0.475 - Math.sqrt(disc)) / 0.05;
  return s * a;
}

/* ------------------------------------------------------------------ */
/* Lights-off state (frozen shape — WheelDock/GelWheel consume it).    */
/* ------------------------------------------------------------------ */

export interface LightsState {
  /** ZayDark lights-off amount 0..1 (full off; red stays lit and hot). */
  zdOff: number;
  /** Afterz lights-off amount 0..1 (near off; yellow stays lit). */
  azOff: number;
  /** Hub white amount 0..1 (wheel drawn to white, LIT — no dim). */
  hubOff: number;
  /** Hub grey-under-glitch amount 0..1 while the comets feed. */
  hubGrey: number;
}

export const NO_LIGHTS: LightsState = { zdOff: 0, azOff: 0, hubOff: 0, hubGrey: 0 };

/** Clone gelColorHot: the wheel colour at p with the lights-off
    treatments folded in.
    - Hub grey: every colour to a luminance grey (92 + 78·lum), with
      hubOff's white folded in so the two crossfade.
    - Hub white: drawn toward white, whitest at the Hub stop
      (0.90 − 0.28·smooth(0,2.6,dist)), NO dim — the white stays LIT.
    - Afterz: wide melt — dark = off·smooth(0.05,2.7,dist) at 0.94,
      plus the lit yellow bleeding warm into its neighbours
      (bleed = off·(1−smooth(0,2.2,dist)), 0.26 toward [255,221,0]).
    - ZayDark: dark = off·smooth(0.05,2.7,dist) (0.93/0.94/0.94), plus
      orange heat near the stop: heat = off·(1−smooth(0,2.3,dist)),
      +30/+10/+2 · heat. */
export function colorHot(p: number, alpha: number, L: LightsState): string {
  const hubGrey = L.hubGrey || 0;
  if (hubGrey > 0.004 && (L.zdOff || 0) <= 0.004 && (L.azOff || 0) <= 0.004) {
    const base = rgbAt(p);
    const lum = (base[0] * 0.35 + base[1] * 0.5 + base[2] * 0.15) / 255;
    const gv = 92 + 78 * lum;
    let r = base[0] + (gv - base[0]) * hubGrey;
    let g = base[1] + (gv - base[1]) * hubGrey;
    let b = base[2] + (gv - base[2]) * hubGrey;
    const hubOffG = L.hubOff || 0;
    if (hubOffG > 0.004) {
      const dist = Math.abs(circDelta(p - worldIndex("hub")));
      const w = hubOffG * (0.9 - 0.28 * smooth(0, 2.6, dist));
      r = r + (255 - r) * w; g = g + (255 - g) * w; b = b + (255 - b) * w;
    }
    return rgba([r, g, b], alpha);
  }
  const hubOff = L.hubOff || 0;
  if (hubOff > 0.004 && (L.zdOff || 0) <= 0.004 && (L.azOff || 0) <= 0.004) {
    const c = rgbAt(p);
    const dist = Math.abs(circDelta(p - worldIndex("hub")));
    const w = hubOff * (0.9 - 0.28 * smooth(0, 2.6, dist));
    return rgba([c[0] + (255 - c[0]) * w, c[1] + (255 - c[1]) * w, c[2] + (255 - c[2]) * w], alpha);
  }
  const azOff = L.azOff || 0;
  if (azOff > 0.004 && (L.zdOff || 0) <= 0.004) {
    const c = rgbAt(p);
    const dist = Math.abs(circDelta(p - worldIndex("afterz")));
    const dark = azOff * smooth(0.05, 2.7, dist);
    const bleed = azOff * (1 - smooth(0, 2.2, dist));
    const r = Math.min(255, c[0] * (1 - dark * 0.94) + (255 - c[0]) * 0.26 * bleed);
    const g = Math.min(255, c[1] * (1 - dark * 0.94) + (221 - c[1]) * 0.26 * bleed);
    const b = Math.min(255, c[2] * (1 - dark * 0.94) + (0 - c[2]) * 0.26 * bleed);
    return rgba([r, g, b], alpha);
  }
  const off = L.zdOff || 0;
  if (off <= 0.004) return colorAt(p, alpha);
  const c = rgbAt(p);
  const dist = Math.abs(circDelta(p - worldIndex("zaydark")));
  const dark = off * smooth(0.05, 2.7, dist);
  const heat = off * (1 - smooth(0, 2.3, dist));
  const r = Math.min(255, c[0] * (1 - dark * 0.93) + 30 * heat);
  const g = Math.min(255, c[1] * (1 - dark * 0.94) + 10 * heat);
  const b = Math.min(255, c[2] * (1 - dark * 0.94) + 2 * heat);
  return rgba([r, g, b], alpha);
}

/** Clone gelRoundness: dot roundness by distance from centre. */
export function roundness(ad: number): number {
  const r = 1 - Math.pow(Math.min(1, ad / 2.6), 1.5);
  return r < 0 ? 0 : r;
}

/* Bloom tuning (clone): overall wheel bloom HALVED (bottom bar
   16 → 8). The centre dot carries 10% MORE bloom than the rest
   (×1.10); bloom tapers to NONE at 91% of the way to the edge. The
   selector (landing capsule) outline is 30% thinner and carries 10%
   LESS bloom than the centre dot (×0.90 of the centre value) —
   capsuleBloomBlur below; it is applied where the capsule is stroked
   (SelectorMorph's layer in this build). */
export const BLOOM_BASE = 8; // clone GEL_BLOOM_BOTTOM
/** Clone GEL_BLOOM_TOP (the top bar's bloom in the clone; unused by
    this build's bar, kept for the record). */
export const BLOOM_TOP = 5;
/** Alias so the clone's exact name (GEL_BLOOM_TOP) resolves. */
export const GEL_BLOOM_TOP = BLOOM_TOP;

/** Clone gelBloomBlur. */
export function bloomBlur(pos: number, isCentre: boolean, base = BLOOM_BASE): number {
  const taper = 1 - smooth(0, 0.91, Math.min(1, pos));
  if (taper <= 0) return 0;
  return base * taper * (isCentre ? 1.1 : 1);
}

/** Selector/capsule bloom: centre bloom × 0.9 (capsule bloom −10%),
    ×1.15 while the landed world is ZayDark or Afterz (clone capsule
    stroke: gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*((zd||az)?1.15:1)). */
export function capsuleBloomBlur(offWorld: boolean, base = BLOOM_BASE): number {
  return bloomBlur(0, true, base) * TIMING.capsuleBloomFactor * (offWorld ? TIMING.offBloomBoost : 1);
}

/** Per-droplet bloom, clone droplet-loop order: standard taper bloom;
    the ZayDark stop's own dot ×(1+0.15·zdOff) and the Afterz stop's
    ×(1+0.15·azOff) — the lit colours' spread/bloom +15% in the off
    state; then ×(1−zdDark) (off dots lose their bloom), ×(1−azDark·0.70)
    (near off: ~30% of a dimmed dot's bloom stays breathing), and
    ×(1−hubGrey·0.6) (the grey wheel's bloom dies back with its colour).
    Hub's white-off keeps every dot's bloom in full. */
export function dropletBloomBlur(
  pos: number, isCentre: boolean, key: string,
  zdDark: number, azDark: number, L: LightsState, base = BLOOM_BASE,
): number {
  let b = bloomBlur(pos, isCentre, base);
  if (key === "zaydark") b *= 1 + 0.15 * (L.zdOff || 0);
  if (key === "afterz") b *= 1 + 0.15 * (L.azOff || 0);
  b *= 1 - zdDark;
  b *= 1 - azDark * 0.7;
  b *= 1 - (L.hubGrey || 0) * 0.6;
  return b;
}

/** Clone gelPinchPath: the pinched-lens path — NOT a perfect oval;
    the ends pull in tighter into the beam as pinch rises;
    tailSide/tailAmt lean the dot into its motion. */
export function pinchPath(
  ctx: CanvasRenderingContext2D, cx: number, cy: number,
  rx: number, ry: number, pinch: number, tailSide: number, tailAmt: number,
) {
  let pL = pinch, pR = pinch;
  if (tailAmt > 0) {
    if (tailSide > 0) { pR += tailAmt; pL -= tailAmt * 0.55; }
    else if (tailSide < 0) { pL += tailAmt; pR -= tailAmt * 0.55; }
  }
  pL = Math.max(0, Math.min(0.92, pL));
  pR = Math.max(0, Math.min(0.92, pR));
  const k = 0.5523;
  ctx.beginPath();
  ctx.moveTo(cx - rx, cy);
  ctx.bezierCurveTo(cx - rx + rx * 0.34 * pL, cy - ry * (k - 0.4 * pL), cx - rx * k * (1 - 0.16 * pL), cy - ry, cx, cy - ry);
  ctx.bezierCurveTo(cx + rx * k * (1 - 0.16 * pR), cy - ry, cx + rx - rx * 0.34 * pR, cy - ry * (k - 0.4 * pR), cx + rx, cy);
  ctx.bezierCurveTo(cx + rx - rx * 0.34 * pR, cy + ry * (k - 0.4 * pR), cx + rx * k * (1 - 0.16 * pR), cy + ry, cx, cy + ry);
  ctx.bezierCurveTo(cx - rx * k * (1 - 0.16 * pL), cy + ry, cx - rx + rx * 0.34 * pL, cy + ry * (k - 0.4 * pL), cx - rx, cy);
  ctx.closePath();
}

/** Clone gelJello: decaying squash-and-rebound after the pulse
    moment — strongest at centre, gone in ~0.9s. Null at rest. (The
    clone reads its global pulseAt; here it is a parameter, supplied
    from the runtime/landing stamp.) */
export function jello(now: number, pulseAt: number, ad: number, reduced: boolean): { sx: number; sy: number } | null {
  if (reduced || pulseAt === 0) return null;
  const t = (now - pulseAt) / 1000;
  if (t < 0 || t > TIMING.jelloMs / 1000) return null;
  const amp = Math.exp(-t * TIMING.jelloDecay) * TIMING.jelloAmp * (1 - 0.45 * Math.min(1, ad / 2));
  if (amp < 0.004) return null;
  const w = Math.sin(t * TIMING.jelloFreq) * amp;
  return { sx: 1 + w, sy: 1 - w * 0.9 };
}

/** Clone gelBlendHalo: a soft radial fringe in the dot's own colour
    melts the droplet's edge into the fluid — full strength inside the
    dot, dissolving to nothing outside it. */
export function blendHalo(
  ctx: CanvasRenderingContext2D, cx: number, cy: number,
  rx: number, ry: number, pinch: number, tailSide: number, tailAmt: number,
  rgb: RGB, alpha: number,
) {
  pinchPath(ctx, cx, cy, rx * 1.24, ry * 1.24, pinch, tailSide, tailAmt);
  let gr = Math.max(rx, ry) * 1.24;
  if (gr < 1) gr = 1;
  const g = ctx.createRadialGradient(cx, cy, gr * 0.45, cx, cy, gr);
  g.addColorStop(0, rgba(rgb, 0.34 * alpha));
  g.addColorStop(0.78, rgba(rgb, 0.16 * alpha));
  g.addColorStop(1, rgba(rgb, 0));
  ctx.fillStyle = g;
  ctx.fill();
}

/** Clone gelShine: a SHEEN, not a core — a wide, flat lay of light
    across the dot's upper face, drawn from the dot's LIVE rx/ry so it
    flexes with the gel animation. sheenIn (0..1) is the caller's
    arrival factor. */
export function shine(
  ctx: CanvasRenderingContext2D, cx: number, cy: number,
  rx: number, ry: number, pinch: number, tailSide: number, tailAmt: number,
  alpha: number, sheenIn: number,
) {
  const srx = rx * 0.46, sry = ry * 0.22;
  if (srx < 0.9 || sry < 0.6) return;
  const sx = cx - rx * (0.34 - 0.2 * sheenIn), sy = cy - ry * 0.3;
  pinchPath(ctx, sx, sy, srx, sry, pinch * 0.4, tailSide, tailAmt * 0.4);
  let gr = Math.max(srx, sry);
  if (gr < 1) gr = 1;
  const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, gr);
  g.addColorStop(0, `rgba(255,255,255,${0.92 * alpha})`);
  g.addColorStop(0.38, `rgba(255,255,255,${0.44 * alpha})`);
  g.addColorStop(0.72, `rgba(255,255,255,${0.11 * alpha})`);
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fill();
}

/** Clone gelHeartPath: a heart outline in a 32-unit box. Returns the
    scale k (callers divide lineWidth back out of it). The caller owns
    save/restore around the stroke/fill, as in the clone. */
export function heartPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, rot: number): number {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  let k = size / 16;
  if (k < 0.05) k = 0.05;
  ctx.scale(k, k);
  ctx.beginPath();
  ctx.moveTo(0, 11);
  ctx.bezierCurveTo(-15, 1, -13, -10, -6.5, -10.5);
  ctx.bezierCurveTo(-2.5, -10.8, 0, -7.5, 0, -4.5);
  ctx.bezierCurveTo(0, -7.5, 2.5, -10.8, 6.5, -10.5);
  ctx.bezierCurveTo(13, -10, 15, 1, 0, 11);
  ctx.closePath();
  return k;
}

/** Clone gelHeartStroke (Scenez red #FF3355 = 255,51,85). */
export function heartStroke(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, rot: number, alpha: number) {
  const k = heartPath(ctx, cx, cy, size, rot);
  ctx.strokeStyle = `rgba(255,51,85,${alpha})`;
  ctx.lineWidth = 2 / k;
  ctx.stroke();
  ctx.restore();
}

/* Clone gelSparks: Glitz's fixed sparkle constellation —
   [angle, distance, size, phase, twinkle speed]. */
export const SPARKS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [-2.8, 34, 3.0, 0.4, 8], [-2.1, 48, 2.2, 2.1, 10], [-1.5, 28, 2.6, 4.0, 7], [-0.9, 52, 3.4, 1.2, 9],
  [-0.3, 36, 2.0, 5.1, 11], [0.4, 46, 2.8, 2.8, 8], [1.0, 30, 2.2, 0.9, 10], [1.6, 50, 3.1, 3.6, 7],
  [2.2, 38, 2.4, 5.5, 9], [2.8, 44, 2.0, 1.9, 11], [3.6, 32, 2.7, 4.4, 8], [4.3, 49, 2.3, 0.2, 10],
  [5.0, 35, 3.0, 2.5, 7], [5.7, 43, 2.1, 3.9, 9],
];

/** Clone gelSparkles: four-point stars twinkling around the centre
    dot, white and Glitz gold alternating, fading out over ~1.25s.
    t is seconds since the landing pulse. */
export function sparkles(ctx: CanvasRenderingContext2D, cx: number, cy: number, t: number, gold: RGB) {
  const fade = 1 - t / 1.25;
  if (fade <= 0) return;
  for (let si = 0; si < SPARKS.length; si++) {
    const sp = SPARKS[si];
    let tw = Math.sin(t * sp[4] + sp[3]);
    tw = tw < 0 ? 0 : tw;
    tw = tw * tw * tw;
    const a = tw * fade;
    if (a < 0.03) continue;
    const dist = sp[1] * (1 + 0.1 * t);
    const x = cx + Math.cos(sp[0]) * dist, y = cy + Math.sin(sp[0]) * dist * 0.72;
    const sz = sp[2] * (0.7 + 0.5 * tw);
    if (sz < 0.4) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sp[3] + t * 1.5);
    ctx.beginPath();
    ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.28, -sz * 0.28); ctx.lineTo(sz, 0); ctx.lineTo(sz * 0.28, sz * 0.28);
    ctx.lineTo(0, sz); ctx.lineTo(-sz * 0.28, sz * 0.28); ctx.lineTo(-sz, 0); ctx.lineTo(-sz * 0.28, -sz * 0.28);
    ctx.closePath();
    ctx.globalAlpha = a;
    ctx.fillStyle = si % 3 === 0 ? rgba(gold, 1) : "rgb(255,255,255)";
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.6, sz * 0.22), 0, Math.PI * 2);
    ctx.globalAlpha = a * 0.9;
    ctx.fillStyle = "rgb(255,255,255)";
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

/* ------------------------------------------------------------------ */
/* Needz heartbeat — clone gelQrs: a single heartbeat complex in s     */
/* units (0 at the R peak): a small P bump, the Q dip, the sharp R     */
/* spike, the S dip, the T bump, flat either side.                     */
/* ------------------------------------------------------------------ */

/** Clone gelQrs. */
export function qrs(s: number): number {
  const g = (c: number, w: number) => { const d = (s - c) / w; return Math.exp(-d * d); };
  return 0.16 * g(-0.52, 0.17) - 0.2 * g(-0.13, 0.075) + g(0, 0.085) - 0.3 * g(0.14, 0.085) + 0.24 * g(0.52, 0.19);
}

/* ------------------------------------------------------------------ */
/* Arrival flicker — clone gelZdFlicker / gelAzFlicker. The profile    */
/* is [seconds after arrival, light level] keyframes, linearly         */
/* interpolated; ALL of it starts AT ARRIVAL. ZayDark ends OFF (0);    */
/* Afterz lands at NEAR off (0.06). Past 0.55s the level hands off to  */
/* the drawing's off amount (useLightsOff) and the caller restores     */
/* full canvas opacity. Under reduced motion the level is always 1.    */
/* ------------------------------------------------------------------ */

/** Clone gelZdFlickerKeys. */
export const FLICKER_KEYS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [0.035, 0.16], [0.075, 0.1], [0.115, 0.14], [0.155, 0.8], [0.195, 0.94],
  [0.235, 0.3], [0.285, 0.6], [0.345, 0.93], [0.43, 0.35], [0.55, 0],
];

/** Clone gelAzFlickerKeys: the same profile, its 0 → 0.06. */
export const AZ_FLICKER_KEYS: ReadonlyArray<readonly [number, number]> =
  FLICKER_KEYS.map(([t, v]) => [t, v === 0 ? 0.06 : v] as const);

function flickerLevel(keys: ReadonlyArray<readonly [number, number]>, ageMs: number, endLevel: number): number {
  const ft = ageMs / 1000;
  if (ft < 0) return 1;
  if (ft > 0.55) return endLevel;
  for (let ki = 1; ki < keys.length; ki++) {
    if (ft <= keys[ki][0]) {
      const k0 = keys[ki - 1], k1 = keys[ki];
      let f = (ft - k0[0]) / (k1[0] - k0[0]);
      if (f < 0) f = 0;
      if (f > 1) f = 1;
      return k0[1] + (k1[1] - k0[1]) * f;
    }
  }
  return 1;
}

/** Clone gelZdFlicker(now) as a pure function of the landing age.
    landAt < 0 (not landed / cancelled) or reduced → level 1. */
export function zdFlicker(ageMs: number, landed: boolean, reduced: boolean): number {
  if (reduced || !landed) return 1;
  return flickerLevel(FLICKER_KEYS, ageMs, 0);
}

/** Clone gelAzFlicker(now): same profile, ends at near-off 0.06. */
export function azFlicker(ageMs: number, landed: boolean, reduced: boolean): number {
  if (reduced || !landed) return 1;
  return flickerLevel(AZ_FLICKER_KEYS, ageMs, 0.06);
}

/** Clone gelGigzFlip: Gigz's coin flip — 6500ms, four turns, eight
    faces. easeOutQuad, then the slowdown warp (identity at each face
    centre, slowest there, quickest edge-on), ang = fw · 8π. `vis` is
    the clone droplet loop's face visibility, gelSmooth(0.22, 0.62,
    |c|) — faces fade out through each edge-on moment and swap there.
    landAt <= 0 (not landed / cancelled) or reduced → flip off. */
export function gigzFlip(now: number, landAt: number, reduced = false): { c: number; face: number; vis: number; ang: number; on: boolean } {
  if (reduced || !landAt || landAt < 0) return { c: 1, face: 0, vis: 0, ang: 0, on: false };
  const ft = (now - landAt) / 6500;
  if (ft < 0 || ft >= 1) return { c: 1, face: 8, vis: 0, ang: Math.PI * 8, on: false };
  const fe = 1 - Math.pow(1 - ft, 2); /* easeOutQuad */
  const fw = fe - 0.55 * Math.sin(16 * Math.PI * fe) / (16 * Math.PI); /* slowdown warp */
  const ang = fw * Math.PI * 8;
  let face = Math.round(ang / Math.PI); if (face < 0) face = 0; if (face > 8) face = 8;
  const c = Math.cos(ang);
  return { c, face, vis: smooth(0.22, 0.62, Math.abs(c)), ang, on: true };
}

/** Clone HUB_COMETS: six RGB comets — [side, t0 (s), dur (s), tail,
    colour]. First launch ~0.17s, last merge at 1.84+0.36 = 2.2s. The
    drawing of the comets lives on the overlay layer; the wheel core
    needs the schedule for the Hub glitch/flicker strikes in gelFrame. */
export const HUB_COMETS: ReadonlyArray<{ side: number; t0: number; dur: number; tail: number; col: RGB }> = [
  { side: -1, t0: 0.17, dur: 0.8, tail: 1.15, col: [255, 51, 85] },
  { side: 1, t0: 0.47, dur: 0.69, tail: 0.55, col: [255, 138, 61] },
  { side: -1, t0: 0.85, dur: 0.61, tail: 1.3, col: [255, 210, 61] },
  { side: 1, t0: 1.18, dur: 0.52, tail: 0.5, col: [61, 220, 116] },
  { side: -1, t0: 1.54, dur: 0.44, tail: 0.95, col: [61, 155, 255] },
  { side: 1, t0: 1.84, dur: 0.36, tail: 0.7, col: [138, 61, 255] },
];
