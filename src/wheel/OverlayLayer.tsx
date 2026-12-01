// OverlayLayer — MECHANICAL PORT of the reference clone's TOP-LAYER
// overlay canvases (ts-spaces/drawer-pages-prototype-muse-s-solve-clone/
// index.html, inline script): drawZdSteamOverlay → gelSteam (the
// ZayDark steam WALL), drawHouzKeyOverlay → gelHouzKeyDraw (the Hoüz
// liquid key on its two-joint pendulum), drawFxOverlay → gelAfterzSpot
// (cone half), gelRidezSmokeSpawn/gelRidezSmoke (Ridez liquid-born
// smoke) and gelHubComets/gelHubBokeh (Hub's RGB comet feed + bokeh).
// Layer law (the clone's): heroes sit on the far back layer and
// effects never go under them — everything here renders on the highest
// layer, above the sheet and its hero header. Numbers, schedules and
// sequences are the clone's own, moved — not re-derived.
//
// The clone measures the wheel's place in the app per frame
// (gelWheelMetrics: cx, cy, halfW). Here the anchorRef supplies the
// wheel centre in overlay coordinates; halfW is the overlay's own
// half-width (the clone's gel canvas spans the full app width, as
// this canvas does).

import { useEffect, useRef, type MutableRefObject } from "react";
import { smooth } from "./timing";
import type { GelStateRef } from "./gelState";

export interface OverlayRuntime {
  /** Retained for interface compatibility; no longer read — the
      Hoüz key pendulum is fed CONTINUOUSLY from GelState's
      wheelAcc/sheetVel (the clone's wAcc/tVel terms), not kicked. */
  impulse: number;
  paused: boolean;
}
export const newOverlayRuntime = (): OverlayRuntime => ({ impulse: 0, paused: false });

interface Props {
  /** Shared gel state (owned by GelWheel's frame loop): every
      session below starts from landAts[world] and stops/absorbs
      when GelState.moving starts or landAts[world] clears. */
  gelState: GelStateRef;
  /** Anchor = wheel centre in overlay CSS px (the page measures it). */
  anchorRef: MutableRefObject<{ x: number; y: number } | null>;
  runtime: MutableRefObject<OverlayRuntime>;
  reduced: boolean;
}

type Ctx = CanvasRenderingContext2D;
const gelSmooth = smooth;

/* ----------------- ZayDark steam WALL (clone gelSteam) ----------------- */
function gelSteamRand(n: number): number { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
/* wall columns: [x as fraction of half-width, height factor,
   transparency factor, phase] — 26 columns, clone's deterministic table */
const gelSteamCols: [number, number, number, number][] = [];
for (let gci = 0; gci < 26; gci++) {
  const gr1 = gelSteamRand(gci * 3 + 1), gr2 = gelSteamRand(gci * 3 + 2), gr3 = gelSteamRand(gci * 3 + 3);
  gelSteamCols.push([-0.97 + (gci / 25) * 1.94 + (gr1 - 0.5) * 0.05, 0.55 + 0.62 * gr2, 0.5 + 0.55 * gr3, gr1 * 7.3 + gr2 * 3.1]);
}
function gelSteam(ctx: Ctx, cx: number, cy: number, now: number, halfW: number, zdLandAt: number, zdOff: number) {
  const t = (now - zdLandAt) / 1000;
  if (t < 0 || t > 5.2) return;
  if (!halfW || halfW < 40) halfW = 44;
  /* the steam gradients with the lights-off state */
  let off = zdOff || 0; if (off < 0) off = 0; if (off > 1) off = 1;
  const dim = 1 - 0.76 * off;
  const cr = Math.round(232 - 112 * off), cg = Math.round(238 - 110 * off), cb = Math.round(244 - 106 * off);
  const genv = Math.min(1, t / 0.55) * Math.min(1, Math.max(0, (5.2 - t) / 1.3));
  if (genv <= 0.01) return;
  const baseEnv = genv;
  if (baseEnv > 0.02) {
    const bg = ctx.createRadialGradient(cx, cy - 4, 0, cx, cy - 4, halfW);
    bg.addColorStop(0, `rgba(${cr},${cg},${cb},${0.09 * baseEnv * dim})`);
    bg.addColorStop(0.6, `rgba(${cr},${cg},${cb},${0.04 * baseEnv * dim})`);
    bg.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    ctx.save(); ctx.translate(cx, cy - 4); ctx.scale(1, 0.30); ctx.translate(-cx, -(cy - 4));
    ctx.beginPath(); ctx.arc(cx, cy - 4, halfW, 0, Math.PI * 2);
    ctx.fillStyle = bg; ctx.fill(); ctx.restore();
  }
  const colW = (halfW * 2) / gelSteamCols.length;
  for (let ci = 0; ci < gelSteamCols.length; ci++) {
    const col = gelSteamCols[ci];
    const colH = 104 * col[1] * (1 + 0.13 * Math.sin(t * 0.45 + col[3] * 1.7));
    for (let bk = 0; bk < 3; bk++) {
      const p = (t / 3.4 + col[3] + bk / 3) % 1;
      const env = Math.sin(p * Math.PI); if (env < 0.03) continue;
      const y = cy - 5 - p * colH;
      const r = colW * (1.1 + 0.9 * p);
      const x = cx + col[0] * halfW + Math.sin(t * 0.55 + col[3] * 2.1 + p * 2.2) * 5 * p;
      const a = 0.30 * env * col[2] * genv * dim;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${cr},${cg},${cb},${a})`);
      g.addColorStop(0.55, `rgba(${cr},${cg},${cb},${a * 0.45})`);
      g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.save(); ctx.translate(x, y); ctx.scale(1.3, 0.78); ctx.translate(-x, -y);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill(); ctx.restore();
    }
  }
}

/* ----------------- Ridez smoke (clone gelRidezSmoke*) ----------------- */
const gelSmokeCols = ["0,255,255", "0,255,255", "255,255,255", "255,255,255", "245,169,192"]; /* cyan, cyan, white, white, pink */
interface SmokeP { x0: number; y0: number; vx: number; vy: number; born: number; life: number; col: string; seed: number }
function gelRidezSmoke(ctx: Ctx, now: number, cx: number, cy: number, smoke: SmokeP[], smokeLastSpawn: number) {
  let body = 0;
  if (smokeLastSpawn && now - smokeLastSpawn < 1500) body = 1 - (now - smokeLastSpawn) / 1500;
  if (smoke.length) body = Math.max(body, Math.min(1, smoke.length / 24));
  ctx.save();
  if (body > 0.02) {
    const rg1 = ctx.createRadialGradient(cx - 14, cy - 13, 0, cx - 14, cy - 13, 58);
    rg1.addColorStop(0, `rgba(0,255,255,${0.10 * body})`);
    rg1.addColorStop(1, "rgba(0,255,255,0)");
    ctx.save(); ctx.translate(cx - 14, cy - 13); ctx.scale(1, 0.30); ctx.translate(-(cx - 14), -(cy - 13));
    ctx.beginPath(); ctx.arc(cx - 14, cy - 13, 58, 0, Math.PI * 2); ctx.fillStyle = rg1; ctx.fill(); ctx.restore();
    const rg2 = ctx.createRadialGradient(cx + 12, cy - 15, 0, cx + 12, cy - 15, 52);
    rg2.addColorStop(0, `rgba(255,255,255,${0.09 * body})`);
    rg2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save(); ctx.translate(cx + 12, cy - 15); ctx.scale(1, 0.30); ctx.translate(-(cx + 12), -(cy - 15));
    ctx.beginPath(); ctx.arc(cx + 12, cy - 15, 52, 0, Math.PI * 2); ctx.fillStyle = rg2; ctx.fill(); ctx.restore();
  }
  for (let i = smoke.length - 1; i >= 0; i--) {
    const p = smoke[i], age = (now - p.born) / 1000;
    if (age < 0) continue;
    if (age * 1000 > p.life) { smoke.splice(i, 1); continue; }
    const lf = age * 1000 / p.life;
    const dr = (1 - Math.exp(-age * 1.5)) / 1.5;
    const x = p.x0 + p.vx * dr + Math.sin(age * 2.1 + p.seed) * 3.5 * lf;
    const y = p.y0 + p.vy * dr - 5.5 * age * age * 0.5 - 2.5 * age;
    const drop = age < 0.16; /* born a droplet, then vapour */
    const r = drop ? 2.4 + age * 11 : 5.5 + lf * 18;
    const a = (drop ? 0.40 : 0.13) * (1 - lf) * (1 - lf * 0.3);
    if (a < 0.006) continue;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${p.col},${a})`);
    g.addColorStop(0.55, `rgba(${p.col},${a * 0.45})`);
    g.addColorStop(1, `rgba(${p.col},0)`);
    ctx.save(); ctx.translate(x, y); ctx.scale(1.45, 0.72); ctx.translate(-x, -y);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = g; ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
/** Clone gelRidezTireAngle — the spin clock the smoke spawn rate is
    measured from (also used by SelectorMorph's tire markings). */
function gelRidezTireAngle(now: number, landAt: number, reduced: boolean): number {
  if (reduced || landAt < 0) return 0;
  const t = (now - landAt) / 1000; if (t < 0) return 0;
  const TURNS = Math.PI * 4, T = 1.9;
  if (t < T) { const p = t / T; return (1 - Math.pow(1 - p, 3)) * TURNS; }
  const u = t - T; if (u > 1.1) return TURNS;
  return TURNS + Math.sin(u * 24) * 0.20 * Math.exp(-u * 4.2);
}

/* ----------------- Afterz spotlight cone (clone gelAfterzSpot, part='cone') ----------------- */
function gelAfterzSpotCone(ctx: Ctx, cx: number, cy: number, now: number, landAt: number, reduced: boolean) {
  if (reduced || landAt < 0) return;
  const t = (now - landAt) / 1000;
  if (t < 0 || t > 2.88) return;
  let fl: number;
  if (t < 1.76) {
    const q = Math.floor(t * 13);
    let hh = Math.sin(q * 127.1 + 311.7) * 43758.5453; hh -= Math.floor(hh);
    fl = 0.62 + 0.38 * Math.sin(t * 23) * Math.sin(t * 7.3 + 1.1);
    if (hh < 0.16) fl *= 0.22; else if (hh < 0.30) fl *= 0.55;
    fl *= Math.min(1, t / 0.2);
  } else if (t < 2.4) {
    fl = 0.9 + 0.1 * Math.sin(t * 23) * Math.sin(t * 7.3 + 1.1);
    fl = 0.55 + 0.45 * gelSmooth(1.76, 2.04, t) + (fl - 1) * 0.2;
    if (fl > 1) fl = 1;
  } else {
    fl = 1 - gelSmooth(2.4, 2.88, t);
  }
  if (fl <= 0.01) return;
  const huntAmp = (t < 1.76) ? 1 : Math.max(0, 1 - (t - 1.76) / 0.4);
  const hunt = (Math.sin(t * 2.3 + 1.9) * 0.62 + Math.sin(t * 4.1 + 0.7) * 0.38) * 9 * huntAmp;
  const bx = cx + hunt, ax = cx + hunt * 0.35;
  const ty = -12; /* drawFxOverlay calls the cone with topY=-12 (the app's top) */
  ctx.save();
  const cg = ctx.createLinearGradient(0, ty, 0, cy + 2);
  cg.addColorStop(0, "rgba(255,240,170,0)");
  cg.addColorStop(0.55, `rgba(255,230,130,${0.05 * fl})`);
  cg.addColorStop(1, `rgba(255,221,0,${0.16 * fl})`);
  ctx.beginPath();
  ctx.moveTo(ax - 3.5, ty); ctx.lineTo(ax + 3.5, ty);
  ctx.lineTo(bx + 25, cy + 1); ctx.lineTo(bx - 25, cy + 1);
  ctx.closePath(); ctx.fillStyle = cg; ctx.fill();
  ctx.restore();
}

/* ----------------- Hub comets + bokeh (clone 3458–3567) ----------------- */
const HUB_COMETS = [
  { side: -1, t0: 0.17, dur: 0.80, tail: 1.15, col: "255,51,85" },
  { side: 1, t0: 0.47, dur: 0.69, tail: 0.55, col: "255,138,61" },
  { side: -1, t0: 0.85, dur: 0.61, tail: 1.30, col: "255,210,61" },
  { side: 1, t0: 1.18, dur: 0.52, tail: 0.50, col: "61,220,116" },
  { side: -1, t0: 1.54, dur: 0.44, tail: 0.95, col: "61,155,255" },
  { side: 1, t0: 1.84, dur: 0.36, tail: 0.70, col: "138,61,255" },
];
function gelHubHash(n: number): number { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function wheelFrac(a: number): number { return 0.475 * a - 0.025 * a * a; } /* clone wheelFrac */
function gelHubComets(ctx: Ctx, cx: number, cy: number, halfW: number, now: number, landAt: number) {
  if (landAt < 0) return;
  const hbt = (now - landAt) / 1000; if (hbt < 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let ci = 0; ci < HUB_COMETS.length; ci++) {
    const cm = HUB_COMETS[ci], mt = cm.t0 + cm.dur;
    if (hbt >= mt && hbt < mt + 0.5) {
      const mp = (hbt - mt) / 0.5;
      ctx.beginPath(); ctx.arc(cx, cy, 8 + 52 * mp, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${cm.col},${0.40 * (1 - mp)})`;
      ctx.lineWidth = 2.2 * (1 - mp) + 0.6; ctx.stroke();
      const mg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30);
      mg.addColorStop(0, `rgba(255,255,255,${0.34 * (1 - mp)})`);
      mg.addColorStop(0.4, `rgba(${cm.col},${0.20 * (1 - mp)})`);
      mg.addColorStop(1, `rgba(${cm.col},0)`);
      ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.fillStyle = mg; ctx.fill();
    }
    const pr = (hbt - cm.t0) / cm.dur;
    if (pr < 0 || pr > 1) continue;
    const pe = Math.pow(pr, 1.6);
    const ho = cm.side * 2.45 * (1 - pe);
    const env = Math.min(1, pr / 0.10) * (1 - gelSmooth(0.92, 1, pr) * 0.55);
    if (env < 0.02) continue;
    const NN = 16;
    for (let j = NN; j >= 0; j--) {
      const bk = j / NN;
      const o = ho + cm.side * cm.tail * Math.pow(bk, 1.25);
      const ao = Math.abs(o); if (ao > 2.5) continue;
      const u = (o < 0 ? -1 : 1) * wheelFrac(ao);
      const X = cx + u * halfW, Y = cy + 3.2 * u * u;
      const tr = 1 - bk;
      const rr = 0.7 + 3.1 * tr * tr;
      const ta = env * (j === 0 ? 0.85 : 0.34 * Math.pow(tr, 1.7));
      if (ta < 0.01) continue;
      const tg2 = ctx.createRadialGradient(X, Y, 0, X, Y, rr * 2.6);
      tg2.addColorStop(0, `rgba(${cm.col},${ta})`);
      tg2.addColorStop(1, `rgba(${cm.col},0)`);
      ctx.beginPath(); ctx.arc(X, Y, rr * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = tg2; ctx.fill();
    }
    const hu = (ho < 0 ? -1 : 1) * wheelFrac(Math.abs(ho));
    const hX = cx + hu * halfW, hY = cy + 3.2 * hu * hu;
    const hg3 = ctx.createRadialGradient(hX, hY, 0, hX, hY, 15);
    hg3.addColorStop(0, `rgba(255,255,255,${0.75 * env})`);
    hg3.addColorStop(0.25, `rgba(${cm.col},${0.55 * env})`);
    hg3.addColorStop(1, `rgba(${cm.col},0)`);
    ctx.beginPath(); ctx.arc(hX, hY, 15, 0, Math.PI * 2);
    ctx.fillStyle = hg3; ctx.fill();
  }
  ctx.restore();
}
function gelHubBokeh(ctx: Ctx, cx: number, cy: number, now: number, W: number, H: number, landAt: number, rain: number) {
  const hbt = landAt > 0 ? (now - landAt) / 1000 : -1;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let ci = 0; ci < HUB_COMETS.length; ci++) {
    const cm = HUB_COMETS[ci], mt = cm.t0 + cm.dur;
    const age = hbt - mt; let env = 0;
    if (age > 0 && age < 1.6) env = Math.min(1, age / 0.12) * (1 - gelSmooth(0.55, 1.6, age));
    if (ci === HUB_COMETS.length - 1 && rain > 0.02) env = Math.max(env, rain * 0.40 * (0.6 + 0.4 * Math.sin(now / 520)));
    if (env < 0.02) continue;
    for (let k = 0; k < 5; k++) {
      const s1 = gelHubHash(ci * 13.7 + k * 3.1), s2 = gelHubHash(ci * 7.3 + k * 5.7), s3 = gelHubHash(ci * 3.9 + k * 9.3), s4 = gelHubHash(ci * 11.1 + k * 1.7);
      const bx = cx + (s1 - 0.5) * W * 0.94;
      const by = cy + (s2 - 0.5) * H * 0.52 - 20 - Math.max(0, age) * 6 * (s4 - 0.3);
      const brad = 24 + s3 * 100; /* 24–124px: bokeh answers to no size limit */
      const ba = env * (0.5 + 0.5 * s4);
      if (ba < 0.015) continue;
      const bgd = ctx.createRadialGradient(bx, by, brad * 0.55, bx, by, brad);
      bgd.addColorStop(0, `rgba(${cm.col},${0.05 * ba})`);
      bgd.addColorStop(0.45, `rgba(${cm.col},${0.05 * ba})`);
      bgd.addColorStop(0.78, `rgba(${cm.col},${0.13 * ba})`);
      bgd.addColorStop(0.93, `rgba(255,255,255,${0.10 * ba})`);
      bgd.addColorStop(1, `rgba(${cm.col},0)`);
      ctx.beginPath(); ctx.arc(bx, by, brad, 0, Math.PI * 2);
      ctx.fillStyle = bgd; ctx.fill();
    }
  }
  ctx.restore();
}

/* ----------------- Hoüz key (clone gelHouzKeyDraw 2325–2385) ----------------- */
interface HouzPhys { a1: number; v1: number; a2: number; v2: number; drop: number; dropVel: number; sq: number; sqVel: number; landed: boolean }
interface HouzSession { mode: "idle" | "in" | "hold" | "out"; t: number; outMode: "absorb" | "fade"; phys: HouzPhys }
const freshPhys = (): HouzPhys => ({ a1: -0.9, v1: 0, a2: -0.9, v2: 0, drop: 0, dropVel: 0, sq: 0, sqVel: 0, landed: false });
function gelHouzKeyDraw(ctx: Ctx, ax: number, ay: number, hz: HouzSession) {
  if (hz.mode === "idle") return;
  const t = hz.t; let a: number, g: number;
  if (hz.mode === "in") {
    a = Math.min(1, t / 0.35);
    const gt = Math.min(1, t / 0.85); g = 1 - Math.pow(1 - gt, 3);
  } else if (hz.mode === "hold") { a = 1; g = 1; }
  else {
    /* clone gelHouzKeyDraw out branch: absorb runs 0.5s and SHRINKS
       back into the box (g = smoothstep of op); fade runs 0.65s and
       only loses alpha (g stays 1). */
    const dur = hz.outMode === "absorb" ? 0.5 : 0.65;
    const op = Math.min(1, t / dur); if (op >= 1) return;
    a = 1 - op;
    g = hz.outMode === "absorb" ? 1 - op * op * (3 - 2 * op) : 1;
  }
  if (a <= 0.004 || g <= 0.01) return;
  const ph = hz.phys;
  const drop = ph.drop * (hz.mode === "out" ? a : 1);
  const jx = 1 + ph.sq, jy = 1 - ph.sq;
  const neckR = 3.8 * (1 - g);
  if (neckR > 0.35) {
    ctx.save(); ctx.globalAlpha = a;
    const nGrad = ctx.createLinearGradient(ax, ay - neckR - 1, ax, ay + neckR + 1);
    nGrad.addColorStop(0, "#00ffff"); nGrad.addColorStop(1, "#ffffff");
    ctx.beginPath(); ctx.arc(ax, ay, neckR + 1.1, 0, Math.PI * 2);
    ctx.fillStyle = nGrad; ctx.fill(); ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = "rgba(0,255,255,0.35)"; ctx.shadowBlur = 5 * a;
  const kGrad = ctx.createLinearGradient(ax, ay - 4, ax, ay + 30);
  kGrad.addColorStop(0, "#00ffff"); kGrad.addColorStop(1, "#ffffff");
  ctx.fillStyle = kGrad; ctx.strokeStyle = kGrad;
  /* joint 1: the ring at its contact point on the box */
  ctx.translate(ax, ay + drop);
  ctx.scale(Math.max(0.02, g * jx), Math.max(0.02, g * jy));
  ctx.save();
  ctx.rotate(ph.a1 * 0.45);
  ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
  ctx.lineWidth = 1.7; ctx.stroke();
  ctx.restore();
  /* joint 2: the key hangs from the ring's lower edge */
  ctx.translate(0, 3.1);
  ctx.rotate(ph.a2 - ph.a1 * 0.45);
  ctx.fillRect(-1.1, -0.6, 2.2, 3.4);
  ctx.beginPath();
  ctx.arc(0, 7.4, 4.9, 0, Math.PI * 2);
  ctx.arc(0, 7.4, 2.2, 0, Math.PI * 2);
  ctx.fill("evenodd");
  ctx.fillRect(-1.6, 11.2, 3.2, 11.4);
  ctx.fillRect(1.6, 16.8, 3.8, 2.7);
  ctx.fillRect(1.6, 20.4, 3.0, 2.7);
  ctx.restore();
}

/* ============================ component ============================ */

export default function OverlayLayer({ gelState, anchorRef, runtime, reduced }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ gelState, reduced });
  propsRef.current = { gelState, reduced };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, raf = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    /* clone signature state (gel.* fields, kept across frames) */
    const smoke: SmokeP[] = [];
    let smokeAcc = 0, smokeLast = 0, smokeLastSpawn = 0;
    let tirePrevAng = 0, tirePrevLand = 0, brakePuffed = false;
    const houz: HouzSession = { mode: "idle", t: 0, outMode: "fade", phys: freshPhys() };
    let prevHouzLand = 0;
    let lastT = performance.now();

    const spawnSmoke = (cx: number, cy: number, now: number, n: number, spread: number) => {
      smokeLastSpawn = now;
      for (let si = 0; si < n; si++) {
        if (smoke.length > 110) smoke.shift();
        smoke.push({
          x0: cx + (Math.random() - 0.5) * 10, y0: cy - 11 - Math.random() * 4,
          vx: -(10 + Math.random() * 22) * (spread || 1), vy: -(4 + Math.random() * 9),
          born: now + Math.random() * 60, life: 1000 + Math.random() * 900,
          col: gelSmokeCols[Math.floor(Math.random() * gelSmokeCols.length)],
          seed: Math.random() * 7,
        });
      }
    };

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const rt = runtime.current;
      if (rt.paused || W === 0 || document.hidden) return;
      const { gelState: gsRef, reduced: rm } = propsRef.current;
      const gs = gsRef.current;
      const now = performance.now();
      let dt = (now - lastT) / 1000;
      lastT = now;
      if (dt > 0.05) dt = 0.05; if (dt <= 0) dt = 0.016;

      /* Flicker scope: GelState.flicker applies ONLY to the steam
         drawing below (the clone applies the level to the gel +
         steam canvases only) — NOT to this whole canvas. Comets,
         bokeh, smoke, cone and the Hoüz key render at full opacity. */
      const landOf = (k: string) => gs.landAts[k] || 0;

      /* Hoüz session clock (clone gelFrame): a NEW landAts.houz
         stamp starts "in" (outMode preset to 'fade', the clone's
         landing default); "in" → "hold" at 0.95s and the hold has
         NO auto-out. The hold ends when motion starts / the stamp
         clears: scrolling away is the ABSORB out (0.5s, clone's
         moving branch sets outMode='absorb'); an out that begins
         without motion (stamp gone, moving false) keeps the 'fade'
         out (0.65s, alpha only, g stays 1). */
      const hLand = landOf("houz");
      if (!rm && hLand > 0 && hLand !== prevHouzLand && houz.mode === "idle") {
        houz.mode = "in"; houz.t = 0; houz.outMode = "fade"; houz.phys = freshPhys();
      }
      if ((houz.mode === "in" || houz.mode === "hold") && (gs.moving || (prevHouzLand > 0 && hLand === 0))) {
        houz.mode = "out"; houz.t = 0;
        houz.outMode = gs.moving ? "absorb" : "fade";
      }
      prevHouzLand = hLand;
      if (houz.mode === "in") { houz.t += dt; if (houz.t >= 0.95) houz.mode = "hold"; }
      else if (houz.mode === "out") {
        houz.t += dt;
        if (houz.t >= (houz.outMode === "absorb" ? 0.5 : 0.65)) houz.mode = "idle";
      }

      const anchor = anchorRef.current;
      ctx.clearRect(0, 0, W, H);
      if (!anchor) return;
      const { x: ax, y: ay } = anchor;
      const halfW = W / 2; /* the clone's gel canvas spans the full app width */

      /* ---------------- ZayDark steam wall (overlay) ----------------
         Runs off landAts.zaydark; upstream clears the stamp the
         moment motion starts, so the steam stops then — not at the
         next landing. Its dim reads GelState.zdOff directly. */
      const zdLand = landOf("zaydark");
      if (!rm && zdLand > 0) {
        const ageS = (now - zdLand) / 1000;
        if (ageS >= 0 && ageS <= 5.2) {
          /* The flicker level multiplies the steam alphas only. */
          ctx.save();
          ctx.globalAlpha = gs.flicker;
          gelSteam(ctx, ax, ay, now, halfW, zdLand, gs.zdOff);
          ctx.restore();
        }
      }

      /* ---------------- FX overlay: Afterz cone ---------------- */
      const azLand = landOf("afterz");
      if (!rm && azLand > 0) {
        const ageS = (now - azLand) / 1000;
        if (ageS >= 0 && ageS <= 2.88) gelAfterzSpotCone(ctx, ax, ay, now, azLand, rm);
      }

      /* ---------------- FX overlay: Ridez smoke ----------------
         Spawn runs only while landAts.ridez stands (motion clears
         it); live particles keep drawing until they die, as the
         clone's smoke lingers after the stop. */
      const rzLand = landOf("ridez");
      if (rzLand > 0) {
        const ageS = (now - rzLand) / 1000;
        const tang = gelRidezTireAngle(now, rzLand, rm);
        const sdt2 = smokeLast ? Math.min(0.05, (now - smokeLast) / 1000) : 0;
        smokeLast = now;
        if (tirePrevLand !== rzLand) { tirePrevLand = rzLand; tirePrevAng = tang; brakePuffed = false; }
        const tspd = sdt2 > 0 ? Math.abs(tang - tirePrevAng) / sdt2 : 0;
        tirePrevAng = tang;
        if (!rm && (gs.sels["ridez"] || 0) > 0.25) {
          if (tspd > 1.1) {
            smokeAcc += tspd * sdt2 * 2.1;
            const snw = Math.floor(smokeAcc); smokeAcc -= snw;
            if (snw > 0) spawnSmoke(ax, ay, now, Math.min(snw, 5), 1);
          }
          if (!brakePuffed && ageS >= 1.9 && ageS < 2.8) { brakePuffed = true; spawnSmoke(ax, ay, now, 9, 1.35); }
        }
      } else if (smoke.length) {
        smokeLast = now;
      }
      if (!rm && (smoke.length || (smokeLastSpawn && now - smokeLastSpawn < 1500))) {
        gelRidezSmoke(ctx, now, ax, ay, smoke, smokeLastSpawn);
      }

      /* ---------------- FX overlay: Hub comets + bokeh ----------------
         hubRain is GelState's single source (no local duplicate). */
      const hbLand = landOf("hub");
      if (!rm && hbLand > 0) {
        gelHubComets(ctx, ax, ay, halfW, now, hbLand);
        gelHubBokeh(ctx, ax, ay, now, W, H, hbLand, gs.hubRain);
      }

      /* ---------------- Hoüz key (top layer above FX) ---------------- */
      if (!rm && houz.mode !== "idle") {
        /* two-joint pendulum, integrated substepped ×2 (clone
           gelFrame): drop spring, coupled sin-gravity joints,
           speed-growing air drag, squash spring on landing — fed
           CONTINUOUSLY by the clone's per-frame terms
             a1 += −wheelAcc·0.045 − sheetVel·0.0012
             a2 += −wheelAcc·0.075 − sheetVel·0.002
           with GelState.wheelAcc in world-units/s² and
           GelState.sheetVel in px/s, used directly (the old
           invented impulse kicks v1+=1.2 / v2−=0.9 are gone).
           All other pendulum constants are as ported. */
        const ph = houz.phys;
        if (houz.mode !== "out") {
          const sdt = dt / 2;
          for (let sub = 0; sub < 2; sub++) {
            const dAcc2 = (4.6 - ph.drop) * 110 - ph.dropVel * 8.5;
            ph.dropVel += dAcc2 * sdt; ph.drop += ph.dropVel * sdt;
            if (!ph.landed && ph.drop >= 4.45 && ph.dropVel > 0) { ph.landed = true; ph.sqVel -= 2.8; ph.v2 += 0.6; }
            const a1A = -26 * Math.sin(ph.a1) - (0.80 + 0.45 * Math.abs(ph.v1)) * ph.v1 + 6 * Math.sin(ph.a2 - ph.a1) - gs.wheelAcc * 0.045 - gs.sheetVel * 0.0012;
            const a2A = -34 * Math.sin(ph.a2) - (0.70 + 0.40 * Math.abs(ph.v2)) * ph.v2 - 9 * Math.sin(ph.a2 - ph.a1) - gs.wheelAcc * 0.075 - gs.sheetVel * 0.002;
            ph.v1 += a1A * sdt; ph.a1 += ph.v1 * sdt;
            ph.v2 += a2A * sdt; ph.a2 += ph.v2 * sdt;
            const sqA = -150 * ph.sq - 10 * ph.sqVel;
            ph.sqVel += sqA * sdt; ph.sq += ph.sqVel * sdt;
          }
        }
        /* the anchor: the selector box's bottom-right corner —
           clone drawHouzKeyOverlay: (cx+34-4, cy+7.6-1.5) */
        gelHouzKeyDraw(ctx, ax + 34 - 4, ay + 7.6 - 1.5, houz);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [anchorRef, runtime]);

  return <canvas ref={canvasRef} className="wheel-overlay" aria-hidden="true" />;
}
