// Gel math — ported from the demo's reference implementation
// (drawer-pages-prototype index.html, the gel* functions). The port
// matches the demo; it does not adapt it. Colour science (the lights-off
// melts, the bloom taper, the pinch path, the jello) is the demo's own.

import { WHEEL_WORLDS, wrapIdx, wrapProg, circDelta, worldIndex } from "./worlds";
import { TIMING, smooth } from "./timing";

export type RGB = [number, number, number];

export function hexRgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const rgbCache = new Map<string, RGB>();
function wheelRgb(key: string): RGB {
  let c = rgbCache.get(key);
  if (!c) {
    c = hexRgb(WHEEL_WORLDS[worldIndex(key)].wheel);
    rgbCache.set(key, c);
  }
  return c;
}

/** Wheel colour at an unbounded progress position (circular lerp). */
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

export const rgba = (c: RGB, a: number) =>
  `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;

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

/** The demo's gelColorHot: the wheel colour at p with the lights-off
    treatments folded in. ZayDark and Afterz share the WIDE melt (falloff
    across ~2.7 stops, the lit colour bleeding warm into its neighbours);
    Hub's white carries NO dim — it stays lit at full strength. */
export function colorHot(p: number, alpha: number, L: LightsState): string {
  if (L.hubGrey > 0.004 && L.zdOff <= 0.004 && L.azOff <= 0.004) {
    const base = rgbAt(p);
    const lum = (base[0] * 0.35 + base[1] * 0.5 + base[2] * 0.15) / 255;
    const gv = 92 + 78 * lum;
    let r = base[0] + (gv - base[0]) * L.hubGrey;
    let g = base[1] + (gv - base[1]) * L.hubGrey;
    let b = base[2] + (gv - base[2]) * L.hubGrey;
    if (L.hubOff > 0.004) {
      const dist = Math.abs(circDelta(p - worldIndex("hub")));
      const w = L.hubOff * (0.9 - 0.28 * smooth(0, 2.6, dist));
      r = r + (255 - r) * w; g = g + (255 - g) * w; b = b + (255 - b) * w;
    }
    return rgba([r, g, b], alpha);
  }
  if (L.hubOff > 0.004 && L.zdOff <= 0.004 && L.azOff <= 0.004) {
    const c = rgbAt(p);
    const dist = Math.abs(circDelta(p - worldIndex("hub")));
    const w = L.hubOff * (0.9 - 0.28 * smooth(0, 2.6, dist));
    return rgba([c[0] + (255 - c[0]) * w, c[1] + (255 - c[1]) * w, c[2] + (255 - c[2]) * w], alpha);
  }
  if (L.azOff > 0.004 && L.zdOff <= 0.004) {
    const c = rgbAt(p);
    const dist = Math.abs(circDelta(p - worldIndex("afterz")));
    const dark = L.azOff * smooth(0.05, 2.7, dist);
    const bleed = L.azOff * (1 - smooth(0, 2.2, dist));
    const yel = wheelRgb("afterz");
    const r = Math.min(255, c[0] * (1 - dark * 0.94) + (yel[0] - c[0]) * 0.26 * bleed);
    const g = Math.min(255, c[1] * (1 - dark * 0.94) + (yel[1] - c[1]) * 0.26 * bleed);
    const b = Math.min(255, c[2] * (1 - dark * 0.94) + (yel[2] - c[2]) * 0.26 * bleed);
    return rgba([r, g, b], alpha);
  }
  const off = L.zdOff;
  if (off <= 0.004) return rgba(rgbAt(p), alpha);
  const c = rgbAt(p);
  const dist = Math.abs(circDelta(p - worldIndex("zaydark")));
  const dark = off * smooth(0.05, 2.7, dist);
  const heat = off * (1 - smooth(0, 2.3, dist));
  const r = Math.min(255, c[0] * (1 - dark * 0.93) + 30 * heat);
  const g = Math.min(255, c[1] * (1 - dark * 0.94) + 10 * heat);
  const b = Math.min(255, c[2] * (1 - dark * 0.94) + 2 * heat);
  return rgba([r, g, b], alpha);
}

/** Dot roundness by distance from center: further out = less circular,
    absorbed by the line (demo gelRoundness). */
export function roundness(ad: number): number {
  const r = 1 - Math.pow(Math.min(1, ad / 2.6), 1.5);
  return r < 0 ? 0 : r;
}

/* Bloom tuning (Tucker, Dec 1): overall wheel bloom HALVED (bottom bar
   base 8). The centre dot carries 10% MORE bloom than the rest; bloom
   tapers to NONE at 91% of the way to the edge. The selector outline is
   30% thinner and carries 10% LESS bloom than the centre dot. */
export const BLOOM_BASE = 8;
export function bloomBlur(wheelFrac: number, isCentre: boolean, base = BLOOM_BASE): number {
  const taper = 1 - smooth(0, 0.91, Math.min(1, wheelFrac));
  if (taper <= 0) return 0;
  return base * taper * (isCentre ? 1.1 : 1);
}

/** The pinched-lens path (demo gelPinchPath): NOT a perfect oval — the
    ends pull in tighter into the beam as pinch rises; tailSide/tailAmt
    lean the dot into its motion (trailing side pinched longer). */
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

/** Landing jello (demo gelJello): decaying squash-and-rebound after the
    pulse moment — strongest at center, gone in ~0.9s. Null at rest. */
export function jello(now: number, pulseAt: number, ad: number, reduced: boolean): { sx: number; sy: number } | null {
  if (reduced || pulseAt === 0) return null;
  const t = (now - pulseAt) / 1000;
  if (t < 0 || t > TIMING.jelloMs / 1000) return null;
  const amp = Math.exp(-t * TIMING.jelloDecay) * TIMING.jelloAmp * (1 - 0.45 * Math.min(1, ad / 2));
  if (amp < 0.004) return null;
  const w = Math.sin(t * TIMING.jelloFreq) * amp;
  return { sx: 1 + w, sy: 1 - w * 0.9 };
}

/** Droplet x positions, as fractions of the half-width from center:
    the next world sits at 45% of the way to the edge, the next at 85%
    (Tucker's spacing ruling). Beyond that, dots are absorbed by the line. */
export const DOT_STOPS = [0, 0.45, 0.85];
export function dotFrac(offset: number): number {
  const a = Math.abs(offset);
  if (a <= 2) return DOT_STOPS[a];
  return 0.85 + (a - 2) * 0.09; // absorbed tail, fading into the line's end
}
