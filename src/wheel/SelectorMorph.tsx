// SelectorMorph — MECHANICAL PORT of the reference clone's selector
// morphs (ts-spaces/drawer-pages-prototype-muse-s-solve-clone/index.html,
// inline script: gelHeartPath/gelHeartStroke/gelHeartSelector,
// gelGigzFlip/gelGigzFace, gelMagnifierSelector, gelCompassSelector/
// gelCompassNeedle, gelWaypointSelector, gelRidezTireAngle/
// gelTireMarkings, gelCrescentSelector/gelAfterzHouse/gelAfterzSpot
// (pool half), gelHouseSelector, gelPlacezGlyph/gelPlacezIcons,
// gelEkgSelector, gelSparkles, gelDevilHorns, gelHouzSig).
//
// The clone draws ALL selector morphs on the gel canvas in the wheel's
// own coordinate system — its capsule is 68px wide × 15.2px tall, the
// centre dot's radius is 15.5px — so this component is a CANVAS centred
// on the wheel zone (the .wheel-morph hook keeps wheel.css layout),
// drawing at the clone's 1:1 pixel scale around its centre. The clone's
// drawGelBottom trigger conditions, sizes, easings (sel in 4.2 / out
// 6.5), jello and pump breath are carried over, not re-derived.
//
// Layering (the clone's drawGelBottom order, split around the
// GelWheel canvas which owns the beam + droplets): WheelDock renders
// this component TWICE inside .wheel-zone — layer="under" BEFORE the
// GelWheel canvas and layer="over" AFTER it.
//   under = drawGelBottom's pre-droplet selector block: the capsule,
//     heart selector, magnifier, compass bezel+ticks+letters,
//     waypoint outlines, crescent, Hub house (its centre-line bloom
//     is inside gelHouseSelector, so it is pre-droplet too), the
//     Needz EKG box selector, and the Afterz spotlight POOL (the
//     clone calls gelAfterzSpot 'pool' immediately before the
//     droplet loop).
//   over = drawGelBottom's post-droplet block, in clone order:
//     devil horns, compass needle, Afterz house icon, Ridez tire
//     markings, Placez inner icons, the Gigz engraving (the clone
//     draws it inside the droplet loop, over the centre droplet's
//     fill, scaled by the droplet's live rx/ry), and LAST the Hoüz
//     blueprint + keyhole (gelHouzSig is the final draw of
//     drawGelBottom, over the droplet).
// Signatures the clone puts on overlay canvases (steam wall, the
// Hoüz key, the Afterz cone, Ridez smoke, Hub comets + bokeh) live
// in OverlayLayer.tsx.
//
// ALL signature clocks/sessions key off the shared GelState (owned
// and updated by GelWheel's frame loop): age for world W is
// now − landAts[W], sel for W is sels[W] (already eased + motion-
// gated upstream). Morphs draw for EVERY world whose sel > 0.001,
// so departing morphs crossfade out exactly as the clone's do.

import { useEffect, useRef } from "react";
import { smooth } from "./timing";
import { bloomBlur, colorAt, colorHot, gigzFlip, jello } from "./gel";
import type { GelStateRef } from "./gelState";
import { WHEEL_WORLDS, wrapIdx } from "./worlds";

type Ctx = CanvasRenderingContext2D;

/* ------------------------- clone helpers ------------------------- */
/** gelSmooth in timing.ts is the clone's gelSmooth verbatim. */
const gelSmooth = smooth;
/** Clone gelBloomBlur(0, true, GEL_BLOOM_BOTTOM=8) = 8.8. */
const CENTRE_BLOOM = bloomBlur(0, true);
/** beamHalfAt(0) in the clone = 0.45 + 2.9 = 3.35 (zdW=0). */
const BEAM_HALF_0 = 3.35;

/* ------------------- Scenez heart (clone 995–1025) ------------------- */
function gelHeartPath(ctx: Ctx, cx: number, cy: number, size: number, rot: number): number {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const k0 = size / 16; const k = k0 < 0.05 ? 0.05 : k0; ctx.scale(k, k);
  ctx.beginPath();
  ctx.moveTo(0, 11);
  ctx.bezierCurveTo(-15, 1, -13, -10, -6.5, -10.5);
  ctx.bezierCurveTo(-2.5, -10.8, 0, -7.5, 0, -4.5);
  ctx.bezierCurveTo(0, -7.5, 2.5, -10.8, 6.5, -10.5);
  ctx.bezierCurveTo(13, -10, 15, 1, 0, 11);
  ctx.closePath();
  return k;
}
function gelHeartSelector(ctx: Ctx, cx: number, cy: number, size: number, rot: number, alpha: number, bloom: number) {
  const k = gelHeartPath(ctx, cx, cy, size, rot);
  ctx.fillStyle = `rgba(255,51,85,${0.08 * alpha})`; ctx.fill();
  ctx.strokeStyle = `rgba(255,51,85,${alpha})`;
  ctx.lineWidth = 1.6 / k;
  if (bloom > 0.15) { ctx.shadowColor = "#ff3355"; ctx.shadowBlur = bloom; }
  ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore();
}

/* ------------------- Gigz coin (clone 1061–1172) -------------------
   The flip clock itself is gel.ts's gigzFlip (the clone's gelGigzFlip
   verbatim); only the engraved faces live here. */
function gelGigzFace(ctx: Ctx, face: number) {
  ctx.strokeStyle = "rgba(26,32,6,0.88)";
  ctx.fillStyle = "rgba(26,32,6,0.88)";
  ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (face === 1) { /* RECORD */
    ctx.beginPath(); ctx.arc(0, 0, 9.4, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha *= 0.55;
    ctx.beginPath(); ctx.arc(0, 0, 6.9, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha /= 0.55;
    ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d4ff00";
    ctx.beginPath(); ctx.arc(0, 0, 0.85, 0, Math.PI * 2); ctx.fill();
  } else if (face === 2) { /* MIC — TILTED ~22° */
    ctx.save();
    ctx.translate(0, 0.6); ctx.rotate(-0.38); ctx.translate(0, -0.6);
    ctx.beginPath(); ctx.arc(0, -4.6, 4.6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4.6, -4.6); ctx.lineTo(4.6, -4.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3.9, -1.8); ctx.lineTo(3.9, -1.8); ctx.stroke();
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(-1.9, 0.6, 3.8, 9.2, 1.9); else ctx.rect(-1.9, 0.6, 3.8, 9.2);
    ctx.fill();
    ctx.beginPath(); ctx.moveTo(-4.4, -0.4); ctx.quadraticCurveTo(0, 3.4, 4.4, -0.4); ctx.stroke();
    ctx.restore();
  } else if (face === 3) { /* HIGH HEEL */
    ctx.beginPath();
    ctx.moveTo(-9.2, 3.4);
    ctx.quadraticCurveTo(-9.6, -0.6, -5.4, -1.2);
    ctx.quadraticCurveTo(-1.2, -1.7, 2.6, -4.9);
    ctx.quadraticCurveTo(5.6, -7.4, 7.6, -7.6);
    ctx.lineTo(8.6, 5.6);
    ctx.lineTo(5.9, 5.6);
    ctx.quadraticCurveTo(5.2, 1.2, 3.4, -0.4);
    ctx.quadraticCurveTo(0.4, 2.2, -3.4, 3.1);
    ctx.lineTo(-9.2, 3.4);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-9.4, 5.6); ctx.lineTo(8.8, 5.6); ctx.stroke();
  } else if (face === 4) { /* FANCY LIPS */
    ctx.beginPath();
    ctx.moveTo(-9.4, 0.2);
    ctx.bezierCurveTo(-6.2, -5.6, -3.4, -5.2, -1.2, -3.1);
    ctx.bezierCurveTo(-0.4, -2.3, 0.4, -2.3, 1.2, -3.1);
    ctx.bezierCurveTo(3.4, -5.2, 6.2, -5.6, 9.4, 0.2);
    ctx.bezierCurveTo(6.4, 6.4, 3.0, 7.6, 0, 7.6);
    ctx.bezierCurveTo(-3.0, 7.6, -6.4, 6.4, -9.4, 0.2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#d4ff00"; ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(-9.2, 0.2);
    ctx.bezierCurveTo(-4.5, 1.5, 4.5, 1.5, 9.2, 0.2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(26,32,6,0.88)";
    ctx.beginPath();
    ctx.moveTo(7.6, -8.6); ctx.lineTo(8.15, -6.9); ctx.lineTo(9.8, -6.35); ctx.lineTo(8.15, -5.8); ctx.lineTo(7.6, -4.1); ctx.lineTo(7.05, -5.8); ctx.lineTo(5.4, -6.35); ctx.lineTo(7.05, -6.9);
    ctx.closePath(); ctx.fill();
  } else if (face === 5) { /* PEACH */
    ctx.beginPath();
    ctx.moveTo(0, -7.2);
    ctx.bezierCurveTo(-6.8, -7.6, -9.6, -3.4, -9.3, 1.2);
    ctx.bezierCurveTo(-9.0, 6.4, -4.6, 9.6, 0, 9.6);
    ctx.bezierCurveTo(4.6, 9.6, 9.0, 6.4, 9.3, 1.2);
    ctx.bezierCurveTo(9.6, -3.4, 6.8, -7.6, 0, -7.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -6.9);
    ctx.bezierCurveTo(-1.7, -2.5, -1.7, 3.0, 0.1, 8.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0.2, -7.3);
    ctx.bezierCurveTo(1.4, -11.0, 5.6, -11.8, 8.6, -10.2);
    ctx.bezierCurveTo(6.6, -7.2, 2.8, -6.5, 0.2, -7.3);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -7.0); ctx.lineTo(-0.6, -9.0); ctx.stroke();
  } else if (face === 6) { /* MUSIC NOTES */
    ctx.beginPath();
    ctx.moveTo(-2.1, -5.6); ctx.lineTo(7.3, -7.5); ctx.lineTo(7.3, -4.7); ctx.lineTo(-2.1, -2.8);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(-2.1, -5.6, 1.7, 10.6);
    ctx.fillRect(5.6, -7.5, 1.7, 10.9);
    ctx.beginPath(); ctx.ellipse(-3.9, 6.2, 3.1, 2.3, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(3.9, 4.6, 3.1, 2.3, -0.35, 0, Math.PI * 2); ctx.fill();
  } else if (face === 7) { /* CAMERA */
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") ctx.roundRect(-9.2, -3.4, 18.4, 12.6, 2.4); else ctx.rect(-9.2, -3.4, 18.4, 12.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3.4, -3.4); ctx.lineTo(-2.2, -6.6); ctx.lineTo(2.6, -6.6); ctx.lineTo(3.8, -3.4);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0.4, 2.9, 4.7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0.4, 2.9, 2.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d4ff00";
    ctx.beginPath(); ctx.arc(0.4, 2.9, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(26,32,6,0.88)";
    ctx.beginPath(); ctx.arc(6.9, -1.2, 1.05, 0, Math.PI * 2); ctx.fill();
  }
}

/* ---------------- Mizzed magnifier (clone 1182–1203) ---------------- */
function gelMagnifierSelector(ctx: Ctx, cx: number, cy: number, rad: number, handleP: number, alpha: number, bloom: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff1fa0";
  ctx.fillStyle = "#ff1fa0";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  if (bloom > 0.15) { ctx.shadowColor = "#ff1fa0"; ctx.shadowBlur = bloom; }
  ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
  if (handleP > 0.02) {
    const hx = cx + rad * 0.7071, hy = cy + rad * 0.7071;
    const hl = 15 * handleP;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + hl * 0.7071, hy + hl * 0.7071);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(hx, hy, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Outzide compass (clone 1222–1338) ------------- */
function gelCompassSelector(ctx: Ctx, cx: number, cy: number, rad: number, alpha: number, bloom: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff7b00";
  ctx.lineCap = "round";
  if (bloom > 0.15) { ctx.shadowColor = "#ff7b00"; ctx.shadowBlur = bloom; }
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 0.8; ctx.globalAlpha = alpha * 0.55;
  ctx.beginPath(); ctx.arc(cx, cy, rad - 3.6, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = alpha; ctx.lineWidth = 1.6;
  for (let tk = 0; tk < 12; tk++) {
    const ta = tk * Math.PI / 6;
    const tl = (tk === 0) ? 5.6 : ((tk % 3 === 0) ? 4.4 : 2.4);
    const r1 = rad - 4.6, r0 = r1 - tl;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(ta) * r0, cy - Math.cos(ta) * r0);
    ctx.lineTo(cx + Math.sin(ta) * r1, cy - Math.cos(ta) * r1);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx, cy - (rad - 1.0));
  ctx.lineTo(cx - 2.6, cy - (rad - 5.2));
  ctx.lineTo(cx + 2.6, cy - (rad - 5.2));
  ctx.closePath(); ctx.fillStyle = "#ff7b00"; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.font = "800 9.5px \"Barlow Condensed\", sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#ff7b00";
  ctx.fillText("N", cx, cy - rad + 10.5);
  ctx.fillText("S", cx, cy + rad - 10.5);
  ctx.shadowColor = "rgba(255,123,0,0.85)"; ctx.shadowBlur = 5;
  ctx.fillStyle = "#000000";
  ctx.fillText("E", cx + rad - 4.5, cy);
  ctx.fillText("W", cx - rad + 4.5, cy);
  ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}
/** The needle — tip-bend included (clone gelCompassNeedle): the tip's
    angle lags the root's by bend = clamp(-v*0.045, ±0.38); the needle
    stretches longer and thinner with speed. nd = {a, v} spring state. */
function gelCompassNeedle(ctx: Ctx, cx: number, cy: number, alpha: number, now: number, landAt: number, nd: { a: number; v: number }) {
  const a = nd.a, v = nd.v || 0;
  let form = 1;
  if (landAt > 0) form = gelSmooth(0.05, 0.62, (now - landAt) / 1000);
  if (form < 0.02) return;
  const spd = Math.min(1, Math.abs(v) / 5.5);
  const bend = Math.max(-0.38, Math.min(0.38, -v * 0.045)); /* the tip trails the swing */
  const aT = a + bend;
  const L = 14.6 * form * (1 + 0.10 * spd);
  const wdt = 4.9 * form * (1 - 0.34 * spd);
  const nx = Math.sin(a), ny = -Math.cos(a);
  const tx = Math.sin(aT), ty = -Math.cos(aT);
  const px = -ny, py = nx;
  ctx.save();
  ctx.globalAlpha = alpha;
  /* SOUTH half: the dark kite */
  ctx.beginPath();
  ctx.moveTo(cx + px * wdt * 0.82, cy + py * wdt * 0.82);
  ctx.quadraticCurveTo(cx - nx * L * 0.40 + px * wdt * 0.30, cy - ny * L * 0.40 + py * wdt * 0.30, cx - tx * L * 0.74, cy - ty * L * 0.74);
  ctx.quadraticCurveTo(cx - nx * L * 0.40 - px * wdt * 0.30, cy - ny * L * 0.40 - py * wdt * 0.30, cx - px * wdt * 0.82, cy - py * wdt * 0.82);
  ctx.closePath();
  ctx.fillStyle = "rgba(12,9,7,0.94)"; ctx.fill();
  ctx.strokeStyle = "rgba(255,123,0,0.75)"; ctx.lineWidth = 0.9; ctx.stroke();
  ctx.shadowColor = "#ff7b00"; ctx.shadowBlur = 5 * alpha;
  /* NORTH half: the lit kite */
  ctx.beginPath();
  ctx.moveTo(cx - px * wdt * 0.82, cy - py * wdt * 0.82);
  ctx.quadraticCurveTo(cx + nx * L * 0.42 - px * wdt * 0.34, cy + ny * L * 0.42 - py * wdt * 0.34, cx + tx * L, cy + ty * L);
  ctx.quadraticCurveTo(cx + nx * L * 0.42 + px * wdt * 0.34, cy + ny * L * 0.42 + py * wdt * 0.34, cx + px * wdt * 0.82, cy + py * wdt * 0.82);
  ctx.closePath();
  ctx.fillStyle = "#ff7b00"; ctx.fill();
  /* the hot core line down the north half, following the bend */
  ctx.beginPath();
  ctx.moveTo(cx + nx * 1.5, cy + ny * 1.5);
  ctx.quadraticCurveTo(cx + nx * L * 0.45, cy + ny * L * 0.45, cx + tx * L * 0.80, cy + ty * L * 0.80);
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.3; ctx.lineCap = "round"; ctx.stroke();
  ctx.shadowBlur = 0;
  const pr2 = 2.9 + 0.5 * spd;
  ctx.beginPath(); ctx.arc(cx, cy, pr2, 0, Math.PI * 2); ctx.fillStyle = "#ff7b00"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, 1.25, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Waypoint — Ridez + Placez (clone 1349–1370) ------------- */
function gelWaypointSelector(ctx: Ctx, cx: number, cy: number, rad: number, pointP: number, alpha: number, bloom: number, col: string) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (bloom > 0.15) { ctx.shadowColor = col; ctx.shadowBlur = bloom; }
  const ccx2 = cx, ccy2 = cy - rad * 0.08;
  const tipY = ccy2 + rad * (1.02 + 0.48 * pointP);
  const a0 = Math.PI * 0.78, a1 = Math.PI * 2.22;
  const lx = ccx2 + Math.cos(a0) * rad, ly = ccy2 + Math.sin(a0) * rad;
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.arc(ccx2, ccy2, rad, a0, a1, false);
  ctx.quadraticCurveTo(ccx2 + rad * 0.52, ccy2 + rad * 0.82, ccx2, tipY);
  ctx.quadraticCurveTo(ccx2 - rad * 0.52, ccy2 + rad * 0.82, lx, ly);
  ctx.closePath();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Ridez tire (clone 1382–1437) ------------- */
function gelRidezTireAngle(now: number, landAt: number, reduced: boolean): number {
  if (reduced || landAt < 0) return 0;
  const t = (now - landAt) / 1000; if (t < 0) return 0;
  const TURNS = Math.PI * 4, T = 1.9;
  if (t < T) { const p = t / T; return (1 - Math.pow(1 - p, 3)) * TURNS; }
  const u = t - T; if (u > 1.1) return TURNS;
  return TURNS + Math.sin(u * 24) * 0.20 * Math.exp(-u * 4.2);
}
function gelTireMarkings(ctx: Ctx, cx: number, cy: number, rad: number, sel: number, rot: number) {
  const R = rad * (0.80 + 0.20 * sel);
  ctx.save();
  ctx.globalAlpha = 0.95 * sel;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#00ffff";
  ctx.shadowColor = "#00ffff"; ctx.shadowBlur = 4 * sel;
  ctx.lineWidth = 2.3;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.96, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.1;
  for (let tk = 0; tk < 10; tk++) {
    const ta = tk * Math.PI / 5 + 0.31 + (rot || 0);
    ctx.strokeStyle = (tk % 2 === 0) ? "#00ffff" : "#ffffff";
    ctx.shadowColor = (tk % 2 === 0) ? "#00ffff" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ta) * R * 0.68, cy + Math.sin(ta) * R * 0.68);
    ctx.lineTo(cx + Math.cos(ta) * R * 0.89, cy + Math.sin(ta) * R * 0.89);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.20, 0, Math.PI * 2); ctx.fill();
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Afterz crescent + house (clone 1554–1596) ------------- */
function gelCrescentSelector(ctx: Ctx, cx: number, cy: number, rad: number, alpha: number, bloom: number, fillCol?: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  const R = rad;
  ctx.beginPath();
  ctx.arc(0, 0, R, -0.927, 0.927, true);
  ctx.arc(R * 0.42, 0, R * 0.82, 1.349, Math.PI * 2 - 1.349, false);
  ctx.closePath();
  ctx.fillStyle = fillCol || "rgba(255,221,0,0.10)"; ctx.fill();
  ctx.strokeStyle = "#ffdd00"; ctx.lineWidth = 2.0; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (bloom > 0.15) { ctx.shadowColor = "#ffdd00"; ctx.shadowBlur = bloom; }
  ctx.stroke(); ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}
function gelAfterzHouse(ctx: Ctx, cx: number, cy: number, alpha: number) {
  if (alpha <= 0.01) return;
  const s = 15.5;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.52, cy + s * 0.02);
  ctx.lineTo(cx, cy - s * 0.55);
  ctx.lineTo(cx + s * 0.52, cy + s * 0.02);
  ctx.lineTo(cx + s * 0.36, cy + s * 0.02);
  ctx.lineTo(cx + s * 0.36, cy + s * 0.48);
  ctx.lineTo(cx - s * 0.36, cy + s * 0.48);
  ctx.lineTo(cx - s * 0.36, cy + s * 0.02);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffdd00";
  ctx.fillRect(cx - s * 0.11, cy + s * 0.14, s * 0.22, s * 0.34);
  ctx.restore(); ctx.globalAlpha = 1;
}
/** Afterz spotlight, POOL half only here (clone gelAfterzSpot with
    part='pool'; the cone is OverlayLayer's, part='cone', topY=-12). */
function gelAfterzSpotPool(ctx: Ctx, cx: number, cy: number, now: number, landAt: number, reduced: boolean) {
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
  const bx = cx + hunt;
  ctx.save();
  const pg = ctx.createRadialGradient(bx, cy, 0, bx, cy, 27);
  pg.addColorStop(0, `rgba(255,244,190,${0.30 * fl})`);
  pg.addColorStop(0.45, `rgba(255,221,0,${0.16 * fl})`);
  pg.addColorStop(1, "rgba(255,221,0,0)");
  ctx.save(); ctx.translate(bx, cy); ctx.scale(1, 0.42); ctx.translate(-bx, -cy);
  ctx.beginPath(); ctx.arc(bx, cy, 27, 0, Math.PI * 2);
  ctx.fillStyle = pg; ctx.fill(); ctx.restore();
  ctx.restore();
}

/* ------------- Hub house (clone 1688–1759) ------------- */
function gelHouseSelector(ctx: Ctx, cx: number, cy: number, size: number, alpha: number, bloom: number, rain: number) {
  const ov = size * 1.34, ww = size * 1.12, pk = size * 1.18, ev = size * 0.42, bs = size * 0.52;
  rain = rain || 0;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ffffff";
  ctx.fillStyle = `rgba(255,255,255,${0.07 * (1 - rain * 0.6)})`;
  ctx.lineWidth = 2.1; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (bloom > 0.15) { ctx.shadowColor = "#ffffff"; ctx.shadowBlur = bloom; }
  ctx.beginPath();
  ctx.moveTo(cx - ov, cy - ev);
  ctx.lineTo(cx, cy - pk);
  ctx.lineTo(cx + ov, cy - ev);
  ctx.lineTo(cx + ww, cy - ev);
  ctx.lineTo(cx + ww, cy + bs);
  ctx.lineTo(cx - ww, cy + bs);
  ctx.lineTo(cx - ww, cy - ev);
  ctx.closePath();
  ctx.fill();
  if (rain < 0.99) ctx.stroke();
  if (rain > 0.01) {
    const rg = ctx.createLinearGradient(cx - ov, cy, cx + ov, cy);
    rg.addColorStop(0, "#ff3355"); rg.addColorStop(0.2, "#ff7b00");
    rg.addColorStop(0.4, "#ffd23d"); rg.addColorStop(0.58, "#2bff00");
    rg.addColorStop(0.76, "#0066ff"); rg.addColorStop(0.9, "#7b00ff");
    rg.addColorStop(1, "#ff3355");
    ctx.save();
    ctx.globalAlpha = alpha * rain;
    ctx.strokeStyle = rg;
    ctx.beginPath();
    ctx.moveTo(cx - ov, cy - ev);
    ctx.lineTo(cx, cy - pk);
    ctx.lineTo(cx + ov, cy - ev);
    ctx.lineTo(cx + ww, cy - ev);
    ctx.lineTo(cx + ww, cy + bs);
    ctx.lineTo(cx - ww, cy + bs);
    ctx.lineTo(cx - ww, cy - ev);
    ctx.closePath();
    ctx.stroke();
    /* the THIN LINE IN THE CENTRE, slightly bloomed */
    ctx.lineWidth = 1.1;
    ctx.shadowColor = "#ffffff"; ctx.shadowBlur = Math.max(2, bloom * 0.8);
    ctx.beginPath();
    ctx.moveTo(cx - ww, cy);
    ctx.lineTo(cx + ww, cy);
    ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.1;
  const dw = size * 0.84;
  ctx.beginPath();
  ctx.moveTo(cx - dw, cy + bs);
  ctx.lineTo(cx - dw, cy - size * 0.05);
  ctx.arc(cx, cy - size * 0.05, dw, Math.PI, 0);
  ctx.lineTo(cx + dw, cy + bs);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Placez icons (clone 1773–1817): pin → heart → house ------------- */
function gelPlacezGlyph(ctx: Ctx, which: number) {
  ctx.beginPath();
  if (which === 0) { /* map pin */
    ctx.arc(0, -1.8, 4.4, 0, Math.PI * 2);
    ctx.moveTo(-3.9, 0.6); ctx.lineTo(3.9, 0.6); ctx.lineTo(0, 8.8); ctx.closePath();
  } else if (which === 1) { /* heart */
    ctx.moveTo(0, 7.6);
    ctx.bezierCurveTo(-10.5, 0.7, -9.1, -7.4, -4.6, -7.7);
    ctx.bezierCurveTo(-1.8, -7.9, 0, -5.2, 0, -3.1);
    ctx.bezierCurveTo(0, -5.2, 1.8, -7.9, 4.6, -7.7);
    ctx.bezierCurveTo(9.1, -7.4, 10.5, 0.7, 0, 7.6);
    ctx.closePath();
  } else { /* house */
    ctx.moveTo(0, -7.8); ctx.lineTo(8.2, -0.6); ctx.lineTo(5.9, -0.6);
    ctx.lineTo(5.9, 7.6); ctx.lineTo(-5.9, 7.6); ctx.lineTo(-5.9, -0.6);
    ctx.lineTo(-8.2, -0.6); ctx.closePath();
  }
  ctx.fill();
}
function gelPlacezIcons(ctx: Ctx, cx: number, cy: number, now: number, sel: number, landAt: number, reduced: boolean) {
  if (sel <= 0.005) return;
  const t = (reduced || landAt < 0) ? 99 : (now - landAt) / 1000;
  ctx.save();
  ctx.globalAlpha = 0.96 * sel;
  ctx.fillStyle = "#0a0b0e";
  if (t >= 2.4) {
    const dp = reduced ? 1 : Math.min(1, (t - 2.4) / 0.3);
    const e = gelSmooth(0, 1, dp);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 4.9 * (0.55 + 0.45 * e) * (1 + 0.22 * (1 - e)), 4.9 * (0.55 + 0.45 * e) * (1 - 0.18 * (1 - e)), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
    return;
  }
  let slot = Math.floor(t / 0.8); if (slot > 2) slot = 2;
  const lt = t - slot * 0.8; let sx = 1, sy = 1;
  if (lt < 0.28) { const p = gelSmooth(0, 1, lt / 0.28); sx = 1.32 - 0.32 * p; sy = 0.22 + 0.78 * p; }
  else if (lt > 0.52) { const p2 = gelSmooth(0, 1, (lt - 0.52) / 0.28); sx = 1 + 0.32 * p2; sy = 1 - 0.78 * p2; }
  ctx.translate(cx, cy); ctx.scale(sx, sy);
  gelPlacezGlyph(ctx, slot);
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ------------- Needz EKG box (clone 1828–1850) ------------- */
function gelQrs(s: number): number {
  const g = (c: number, w: number) => { const d = (s - c) / w; return Math.exp(-d * d); };
  return 0.16 * g(-0.52, 0.17) - 0.20 * g(-0.13, 0.075) + g(0, 0.085) - 0.30 * g(0.14, 0.085) + 0.24 * g(0.52, 0.19);
}
function gelEkgSelector(ctx: Ctx, cx: number, cy: number, alpha: number, bloom: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#2bff00";
  ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (bloom > 0.15) { ctx.shadowColor = "#2bff00"; ctx.shadowBlur = bloom; }
  ctx.beginPath();
  for (let px = -34; px <= 34; px += 2) {
    const y = cy - gelQrs(px / 19) * 19.5;
    if (px === -34) ctx.moveTo(cx + px, y); else ctx.lineTo(cx + px, y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore(); ctx.globalAlpha = 1;
}

/* Glitz sparkles + the landing pulse ring are GelWheel's layer
   (clone drawGelBottom draws them on the gel canvas itself) — they
   are NOT duplicated here. */

/* ------------- ZayDark devil horns (clone 2066–2092) ------------- */
function gelDevilHorns(ctx: Ctx, cx: number, cy: number, rad: number, devilP: number, zdOff: number) {
  const p = devilP;
  if (p <= 0.02) return;
  const grow = p > 1.18 ? 1.18 : p;
  const h = 16.5 * grow, w = 9.5 * grow;
  ctx.save();
  ctx.fillStyle = "#ff0000";
  ctx.shadowColor = "#ff0000";
  ctx.shadowBlur = CENTRE_BLOOM * grow * (1 + 0.15 * (zdOff || 0));
  for (let hs3 = -1; hs3 <= 1; hs3 += 2) {
    const bx = cx + hs3 * rad * 0.58, by = cy - rad * 0.70;
    ctx.beginPath(); ctx.arc(bx, by + 1.5, w * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx - w * 0.58, by + 3.5);
    ctx.bezierCurveTo(bx - w * 0.66, by - h * 0.42, bx + hs3 * w * 0.22, by - h * 0.76, bx + hs3 * w * 1.08, by - h);
    ctx.bezierCurveTo(bx + hs3 * w * 0.30, by - h * 0.50, bx + w * 0.58, by - h * 0.28, bx + w * 0.58, by + 3.5);
    ctx.bezierCurveTo(bx, by - 1.5, bx - w * 0.22, by - 1, bx - w * 0.58, by + 3.5);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ------------- Hoüz blueprint + keyhole (clone gelHouzSig 2133–2306) -------------
   The blueprint half of the Hoüz signature: pencil-sketch brackets
   snapping to the box, dashed extensions + dimension line, ruler
   ticks pacing in, long-short drafting centerlines through the
   keyhole, self-writing dimension numerals ("68"), ~4–5s fade. The
   KEY itself is OverlayLayer's (clone: drawHouzKeyOverlay). */
function gelHouzSig(ctx: Ctx, cx: number, cy: number, age: number, sessA: number, inPhase: boolean, khMul: number) {
  /* age = seconds since the Hoüz landing (the blueprint's own
     section clocks + its 4–5s fade run off it, clone hz.born);
     sessA = the session alpha (clone hz a: in → min(1,t/0.35),
     hold → 1, out → 1−op over the out duration); inPhase = the
     session is in its "in" mode (snap + keyhole grow run off the
     session t, which equals age while landed); khMul = the clone's
     absorb keyhole factor max(0, 1−t/0.22) during an absorb-out,
     1 otherwise. */
  const t = age;
  const a = sessA;
  if (a <= 0.004) return;
  const capHW = 34, capHH = 7.6;
  const bpFade = 1 - gelSmooth(4.0, 4.9, age);
  const bpA = a * bpFade;
  if (bpA > 0.004) {
    let snap: number;
    if (inPhase) {
      const st = Math.min(1, t / 0.8), c1 = 1.35;
      snap = 1 + (c1 + 1) * Math.pow(st - 1, 3) + c1 * Math.pow(st - 1, 2);
    } else snap = 1;
    let pad = 9 + (1 - snap) * 8; if (pad < 8.2) pad = 8.2;
    const bx0 = cx - capHW - pad, bx1 = cx + capHW + pad, by0 = cy - capHH - pad, by1 = cy + capHH + pad;
    const bl = 9;
    interface Seg { x1: number; y1: number; x2: number; y2: number; mx: number; my: number }
    const segs: Seg[] = [], dsegs: Seg[] = [], csegs: Seg[] = [];
    const seg = (list: Seg[], x1: number, y1: number, x2: number, y2: number, p: number, wob: number) => {
      if (p <= 0.004) return;
      if (p > 1) p = 1;
      list.push({ x1, y1, x2: x1 + (x2 - x1) * p, y2: y1 + (y2 - y1) * p, mx: (x1 + x2) / 2 + (wob || 0), my: (y1 + y2) / 2 - ((wob || 0) * 0.6) });
    };
    const pBr = gelSmooth(0.10, 0.80, age);
    const corners: [number, number, number, number, number][] = [
      [bx0, by0, 1, 1, 0.35], [bx1, by0, -1, 1, -0.3],
      [bx1, by1, -1, -1, 0.3], [bx0, by1, 1, -1, -0.35]];
    for (let ci = 0; ci < 4; ci++) {
      const cn = corners[ci], cp = Math.min(1, Math.max(0, pBr * 1.35 - ci * 0.12));
      seg(segs, cn[0], cn[1] + cn[3] * bl, cn[0], cn[1], Math.min(1, cp * 1.6), cn[4]);
      seg(segs, cn[0], cn[1], cn[0] + cn[2] * bl, cn[1], Math.min(1, Math.max(0, cp * 1.6 - 0.6)), cn[4] * 0.7);
    }
    const dimY = by0 - 5.5;
    const pDim = gelSmooth(0.60, 1.35, age);
    const pExt = Math.min(1, pDim * 2.2), pLine = Math.min(1, Math.max(0, pDim * 2.2 - 0.7)), pHead = Math.min(1, Math.max(0, pDim * 2.2 - 1.5));
    seg(dsegs, cx - capHW, cy - capHH - 1, cx - capHW, dimY - 2.5, pExt, 0.25);
    seg(dsegs, cx + capHW, cy - capHH - 1, cx + capHW, dimY - 2.5, pExt, -0.25);
    seg(segs, cx - capHW, dimY, cx + capHW, dimY, pLine, 0.2);
    seg(segs, cx - capHW, dimY + 2.6, cx - capHW, dimY - 2.6, pHead, 0);
    seg(segs, cx + capHW, dimY + 2.6, cx + capHW, dimY - 2.6, pHead, 0);
    seg(segs, cx - capHW, dimY, cx - capHW + 4.4, dimY - 1.7, pHead, 0);
    seg(segs, cx - capHW, dimY, cx - capHW + 4.4, dimY + 1.7, pHead, 0);
    seg(segs, cx + capHW, dimY, cx + capHW - 4.4, dimY - 1.7, pHead, 0);
    seg(segs, cx + capHW, dimY, cx + capHW - 4.4, dimY + 1.7, pHead, 0);
    const tickXs: number[] = [];
    for (let tx = bx0 + 6; tx < bx1 - 3; tx += 8.5) tickXs.push(tx);
    const pTick = gelSmooth(1.10, 1.80, age);
    for (let ti = 0; ti < tickXs.length; ti++) {
      const tp = Math.min(1, Math.max(0, pTick * tickXs.length - ti));
      const ttl = ((ti % 2) === 0) ? 5.5 : 3.8;
      seg(segs, tickXs[ti], by1 + 1.5, tickXs[ti], by1 + 1.5 + ttl, tp, (ti % 3 - 1) * 0.2);
    }
    const pCen = gelSmooth(0.35, 1.05, age);
    if (pCen > 0.004) {
      const chW = (capHW + pad + 8) * pCen, cvH = (capHH + pad + 8) * pCen;
      csegs.push({ x1: cx - chW, y1: cy, x2: cx + chW, y2: cy, mx: cx, my: cy });
      csegs.push({ x1: cx, y1: cy - cvH, x2: cx, y2: cy + cvH, mx: cx, my: cy });
    }
    ctx.save();
    ctx.lineWidth = 0.6;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(165,233,255,0.9)";
    for (let pass = 0; pass < 2; pass++) {
      ctx.globalAlpha = bpA * (pass === 0 ? 0.62 : 0.26);
      ctx.save();
      if (pass === 1) ctx.translate(0.45, 0.3);
      ctx.setLineDash([]);
      ctx.beginPath();
      for (const sg of segs) { ctx.moveTo(sg.x1, sg.y1); ctx.quadraticCurveTo(sg.mx, sg.my, sg.x2, sg.y2); }
      ctx.stroke();
      if (dsegs.length) {
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        for (const dg of dsegs) { ctx.moveTo(dg.x1, dg.y1); ctx.quadraticCurveTo(dg.mx, dg.my, dg.x2, dg.y2); }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (csegs.length) {
        ctx.setLineDash([8, 3, 2, 3]);
        ctx.beginPath();
        for (const cg of csegs) { ctx.moveTo(cg.x1, cg.y1); ctx.lineTo(cg.x2, cg.y2); }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    ctx.restore();
    /* self-writing dimension numerals: "68" */
    const numStr = "68";
    ctx.save();
    ctx.font = "600 7px \"JetBrains Mono\", monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    for (let ni = 0; ni < numStr.length; ni++) {
      const np = gelSmooth(0.95 + ni * 0.30, 1.30 + ni * 0.30, age);
      if (np <= 0.004) continue;
      ctx.save();
      ctx.globalAlpha = bpA * np * 0.85;
      ctx.translate(cx + (ni - (numStr.length - 1) / 2) * 5.2, dimY - 2.2);
      ctx.rotate((ni === 0 ? -0.07 : 0.06) * np);
      ctx.fillStyle = "rgba(165,233,255,0.95)";
      ctx.fillText(numStr[ni], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }
  /* the keyhole, dead centre of the centre dot */
  const khA = a * (inPhase ? gelSmooth(0, 0.5, t) : 1) * khMul;
  if (khA > 0.02) {
    ctx.save(); ctx.globalAlpha = khA;
    ctx.fillStyle = "rgba(2,13,15,0.95)";
    ctx.beginPath(); ctx.arc(cx, cy - 2.7, 3.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 2.1, cy - 1.4); ctx.lineTo(cx + 2.1, cy - 1.4);
    ctx.lineTo(cx + 3.3, cy + 4.7); ctx.lineTo(cx - 3.3, cy + 4.7);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

/* ============================ component ============================ */

interface Props {
  gelState: GelStateRef;
  reduced: boolean;
  /** "under" = pre-droplet selector block, drawn before the GelWheel
      canvas; "over" = post-droplet block, drawn after it. */
  layer: "under" | "over";
}

interface MorphState {
  needle: { a: number; v: number };
  needleLand: number;
  devilP: number; devilVel: number;
  /* GelState carries no ekgBeam field, so the Needz box crossfade
     keeps its local envelope — driven from landAts.needz, not from a
     local sel/stamp. */
  ekgBeam: number;
  /* Hoüz out-clock: armed when landAts.houz DISAPPEARS (motion
     clears the stamp upstream), whatever the sel value at that
     moment — houzAgeAtOut is the last age tracked while the stamp
     stood (lastHouzAge, updated every frame it is present). */
  houzPrevSel: number;
  houzPrevLand: number;
  lastHouzAge: number;
  houzOutAt: number;
  houzOutMode: "absorb" | "fade";
  houzAgeAtOut: number;
  lastT: number;
}

export default function SelectorMorph({ gelState, reduced, layer }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ gelState, reduced, layer });
  propsRef.current = { gelState, reduced, layer };
  const stRef = useRef<MorphState>({
    needle: { a: -2.35, v: 1.1 }, needleLand: 0,
    devilP: 0, devilVel: 0, ekgBeam: 0,
    houzPrevSel: 0, houzPrevLand: 0, lastHouzAge: 0, houzOutAt: 0, houzOutMode: "absorb", houzAgeAtOut: 0,
    lastT: 0,
  });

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

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (W === 0) return;
      const { gelState: gsRef, reduced: rm, layer: lay } = propsRef.current;
      const gs = gsRef.current;
      const now = performance.now();
      const st = stRef.current;
      if (!st.lastT) st.lastT = now;
      let dt = (now - st.lastT) / 1000;
      st.lastT = now;
      if (dt > 0.05) dt = 0.05; if (dt <= 0) dt = 0.016;

      /* Flicker unity (fix: the level is computed ONCE upstream):
         this canvas rides GelState.flicker as its CSS opacity, and
         the Hub glitch offsets translate the drawing origin — the
         same values GelWheel applies, so all layers move as one
         image. No local flicker/glitch computation remains. */
      canvas.style.opacity = String(gs.flicker);

      const selOf = (k: string) => gs.sels[k] || 0;
      const landOf = (k: string) => gs.landAts[k] || 0;

      /* Outzide needle: re-tossed on each NEW Outzide landing stamp,
         sprung while Outzide's sel is live (clone gelFrame). */
      const oLand = landOf("outzide");
      if (oLand > 0 && oLand !== st.needleLand) {
        st.needleLand = oLand;
        if (!rm) st.needle = { a: -2.35, v: 1.1 };
      }
      if (selOf("outzide") > 0.005 && oLand > 0 && !rm) {
        const ond = st.needle, odt = dt / 2;
        for (let osub = 0; osub < 2; osub++) {
          const oAcc = -58 * ond.a - 6.0 * ond.v;
          ond.v += oAcc * odt; ond.a += ond.v * odt;
        }
        if (Math.abs(ond.a) < 0.0015 && Math.abs(ond.v) < 0.004) { ond.a = 0; ond.v = 0; }
      }
      /* Devil horns spring (clone: acc = (tgt-p)*120 - vel*9.5; the
         target follows the sel/landAt state — landed ZayDark, not
         moving — so the horns melt back as the sel eases out). */
      const devilTgt = (!rm && gs.landedKey === "zaydark" && !gs.moving && landOf("zaydark") > 0) ? 1 : 0;
      if (rm) { st.devilP = devilTgt; st.devilVel = 0; }
      else {
        const dAcc = (devilTgt - st.devilP) * 120 - st.devilVel * 9.5;
        st.devilVel += dAcc * dt; st.devilP += st.devilVel * dt;
        if (devilTgt === 0 && st.devilP < 0.004 && Math.abs(st.devilVel) < 0.02) { st.devilP = 0; st.devilVel = 0; }
      }
      /* Needz whole-line heartbeat envelope for the box crossfade
         (clone: nbt = age/1.15s, beam target 1 while nbt<3.05,
         rates 7.5 in / 3.0 out). */
      let nek = 0;
      {
        const nLand = landOf("needz");
        const nbt = nLand > 0 ? (now - nLand) / 1150 : 99;
        const nekTgt = (!rm && nLand > 0 && !gs.moving && nbt < 3.05) ? 1 : 0;
        st.ekgBeam += (nekTgt - st.ekgBeam) * Math.min(1, dt * (nekTgt > st.ekgBeam ? 7.5 : 3.0));
        if (Math.abs(nekTgt - st.ekgBeam) < 0.004) st.ekgBeam = nekTgt;
        nek = rm ? 0 : st.ekgBeam;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      if (gs.glitchX !== 0 || gs.glitchY !== 0) ctx.translate(gs.glitchX, gs.glitchY);

      /* Seat: the morph centre rides the clone's arcY seat,
         ccy = H/2 − 3.2 (the beam's centre at the middle of the
         track), NOT the canvas's raw centre. */
      const ccx = W / 2, ccy = H / 2 - 3.2;
      const jel = jello(now, gs.pulseAt, 0, rm);
      const jelSx = jel ? jel.sx : 1, jelSy = jel ? jel.sy : 1;
      const pump = (s: number) => 1 + 0.045 * Math.sin(((now / 1500) % 1) * Math.PI * 2) * s;
      const tether = (rx: number, s: number) => {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(ccx, ccy, rx, BEAM_HALF_0 + 3.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = colorAt(gs.disp, 0.38 * s); ctx.fill();
        ctx.restore();
      };
      const lights = { zdOff: gs.zdOff, azOff: gs.azOff, hubGrey: gs.hubGrey, hubOff: gs.hubOff };

      if (lay === "under") {
        /* ---- the landing capsule: 68 wide (clone — NOT 92), 15.2
           tall, outline 1.4, bloom = centre ×0.90, ×1.15 on
           zaydark/afterz. Its colour runs through gel.ts's
           colorHot(disp) with the GelState lights values, so the
           capsule melts with the lights-off states as the clone's
           gelColorHot(disp) does. morph = the max of EVERY live
           sel (departing worlds included) plus the EKG envelope. */
        let morph = nek;
        for (const w of WHEEL_WORLDS) { const s = selOf(w.key); if (s > morph) morph = s; }
        if (morph < 0.995) {
          const cw = (68 - 20 * morph) * (1 + 0.30 * gs.zdW), chh = 15.2 * (1 - 0.34 * gs.zdW), cr = chh / 2;
          ctx.beginPath();
          ctx.moveTo(ccx - cw / 2 + cr, ccy - chh / 2);
          ctx.lineTo(ccx + cw / 2 - cr, ccy - chh / 2); ctx.arc(ccx + cw / 2 - cr, ccy, cr, -Math.PI / 2, Math.PI / 2);
          ctx.lineTo(ccx - cw / 2 + cr, ccy + chh / 2); ctx.arc(ccx - cw / 2 + cr, ccy, cr, Math.PI / 2, Math.PI * 1.5);
          ctx.closePath();
          ctx.fillStyle = colorHot(gs.disp, 0.07 * (1 - morph), lights); ctx.fill();
          ctx.strokeStyle = colorHot(gs.disp, 0.9 * (1 - morph), lights); ctx.lineWidth = 1.4;
          ctx.shadowColor = WHEEL_WORLDS[wrapIdx(Math.round(gs.disp))].wheel;
          /* Capsule bloom ×1.15 gate keys to the DISPLAYED world
             (round(disp)), not the landed key. */
          ctx.shadowBlur = CENTRE_BLOOM * 0.90 * (1 - morph) * ((() => { const dk = WHEEL_WORLDS[wrapIdx(Math.round(gs.disp))].key; return dk === "zaydark" || dk === "afterz"; })() ? 1.15 : 1);
          ctx.stroke(); ctx.shadowBlur = 0;
        }

        /* ---- per-world selector morphs, EVERY world whose sel is
           live (clone drawGelBottom selector block order) ---- */
        const hs = selOf("scenez");
        if (hs > 0.005) {
          const hSize = (24 + 8 * hs) * jelSx * pump(hs);
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(ccx, ccy, hSize * 0.92, BEAM_HALF_0 + 3.2, 0, 0, Math.PI * 2);
          ctx.fillStyle = colorAt(gs.disp, 0.38 * hs); ctx.fill();
          const hgr = ctx.createRadialGradient(ccx, ccy, 0, ccx, ccy, hSize * 1.05);
          hgr.addColorStop(0, `rgba(255,51,85,${0.20 * hs})`);
          hgr.addColorStop(1, "rgba(255,51,85,0)");
          ctx.beginPath(); ctx.arc(ccx, ccy, hSize * 1.05, 0, Math.PI * 2);
          ctx.fillStyle = hgr; ctx.fill();
          ctx.restore();
          gelHeartSelector(ctx, ccx, ccy, hSize, -0.30, 0.95 * hs, CENTRE_BLOOM * 0.90 * hs);
        }
        const ms = selOf("mizzed");
        if (ms > 0.005) {
          const mRad = (17.5 + 4.5 * ms) * jelSx * pump(ms);
          tether(mRad * 0.92, ms);
          gelMagnifierSelector(ctx, ccx, ccy, mRad, gelSmooth(0.35, 1, ms), 0.95 * ms, CENTRE_BLOOM * 0.90 * ms);
        }
        const os = selOf("outzide");
        if (os > 0.005) {
          const oRad = (18 + 3.5 * os) * jelSx * pump(os);
          tether(oRad * 0.92, os);
          gelCompassSelector(ctx, ccx, ccy, oRad, 0.95 * os, CENTRE_BLOOM * 0.90 * os);
        }
        const rs = selOf("ridez");
        if (rs > 0.005) {
          const wRad = (18 + 3 * rs) * jelSx * pump(rs);
          tether(wRad * 0.92, rs);
          gelWaypointSelector(ctx, ccx, ccy, wRad, gelSmooth(0.30, 1, rs), 0.95 * rs, CENTRE_BLOOM * 0.90 * rs, "#ff7b00");
        }
        const azs = selOf("afterz");
        if (azs > 0.005) {
          const cRad = (19 + 4 * azs) * jelSx * pump(azs);
          tether(cRad * 0.92, azs);
          gelCrescentSelector(ctx, ccx, ccy, cRad, 0.95 * azs, CENTRE_BLOOM * 0.90 * azs);
        }
        const ps = selOf("placez");
        if (ps > 0.005) {
          const pwRad = (18 + 3 * ps) * jelSx * pump(ps);
          tether(pwRad * 0.92, ps);
          gelWaypointSelector(ctx, ccx, ccy, pwRad, gelSmooth(0.30, 1, ps), 0.95 * ps, CENTRE_BLOOM * 0.90 * ps, "#ffffff");
        }
        const hubs = selOf("hub");
        if (hubs > 0.005) {
          const hbSize = (15 + 3.5 * hubs) * jelSx * pump(hubs);
          tether(hbSize * 1.05, hubs);
          gelHouseSelector(ctx, ccx, ccy, hbSize, 0.95 * hubs, CENTRE_BLOOM * 0.90 * hubs, gs.hubRain);
        }
        const ns = selOf("needz");
        if (ns > 0.005 && nek < 0.6) {
          const nA = 0.95 * ns * (1 - nek);
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(ccx, ccy, 31, BEAM_HALF_0 + 3.2, 0, 0, Math.PI * 2);
          ctx.fillStyle = colorAt(gs.disp, 0.38 * ns * (1 - nek)); ctx.fill();
          ctx.restore();
          ctx.save();
          ctx.translate(ccx, ccy);
          ctx.scale(jelSx * pump(ns) * (0.55 + 0.45 * ns), jelSy);
          ctx.translate(-ccx, -ccy);
          gelEkgSelector(ctx, ccx, ccy, nA, CENTRE_BLOOM * 0.90 * ns);
          ctx.restore();
        }

        /* Afterz spotlight POOL — the clone draws it in
           drawGelBottom immediately BEFORE the droplet loop, so
           it lives in this under layer (the cone is OverlayLayer's). */
        const azLand = landOf("afterz");
        if (azLand > 0) gelAfterzSpotPool(ctx, ccx, ccy, now, azLand, rm);
      } else {
        /* ---- over-the-droplet signatures (clone's post-droplet
           block, in clone order) ---- */
        if (!rm && st.devilP > 0.02) gelDevilHorns(ctx, ccx, ccy, 15.5, st.devilP, gs.zdOff);
        const os = selOf("outzide");
        if (!rm && os > 0.005) gelCompassNeedle(ctx, ccx, ccy, 0.95 * os, now, landOf("outzide"), st.needle);
        const azs = selOf("afterz");
        if (azs > 0.005) gelAfterzHouse(ctx, ccx, ccy, 0.95 * azs);
        const rs = selOf("ridez");
        if (rs > 0.005) {
          const tang = gelRidezTireAngle(now, landOf("ridez"), rm);
          gelTireMarkings(ctx, ccx, ccy, 15.5 * jelSx, rs, tang);
        }
        const ps = selOf("placez");
        if (ps > 0.005) gelPlacezIcons(ctx, ccx, ccy, now, ps, landOf("placez"), rm);
        /* Gigz engraving — the clone draws it inside the droplet
           loop, over the centre droplet's fill, scaled by the
           droplet's LIVE flip-squashed rx/ry (here GelState's
           centreRx/centreRy over centreRad), alpha = centreAlpha ·
           vis, vis = smooth(0.22, 0.62, |c|) from gigzFlip's c —
           so it must live in this over layer to read. */
        const gLand = landOf("gigz");
        if (gLand > 0 && !rm) {
          const gf = gigzFlip(now, gLand);
          if (gf.on && gf.face >= 1 && gf.face <= 7) {
            const vis = gf.vis; /* gigzFlip's own vis = gelSmooth(0.22, 0.62, |c|) */
            if (vis > 0.02) {
              const rad = gs.centreRad > 0 ? gs.centreRad : 15.5;
              ctx.save();
              ctx.globalAlpha = gs.centreAlpha * vis;
              ctx.translate(ccx, ccy);
              ctx.scale(Math.max(0.06, gs.centreRx / rad), Math.max(0.06, gs.centreRy / rad));
              gelGigzFace(ctx, gf.face);
              ctx.restore(); ctx.globalAlpha = 1;
            }
          }
        }
        /* Hoüz blueprint + keyhole — gelHouzSig is the LAST draw of
           the clone's drawGelBottom (over the droplet), so it lives
           in this over layer, drawn while houz sel > 0 and through
           the out phase (the local out-clock below). */
        if (!rm) {
          const hSel = selOf("houz"), hLand = landOf("houz");
          /* Track the Hoüz age every frame its stamp stands. */
          if (hLand > 0) {
            st.lastHouzAge = (now - hLand) / 1000;
            st.houzOutAt = 0;
            st.houzAgeAtOut = st.lastHouzAge;
          } else if (st.houzPrevLand > 0 && st.houzOutAt === 0 && hSel > 0.005) {
            /* The stamp just disappeared (motion started): arm the
               out-clock from the LAST tracked age, regardless of
               the sel value at this moment (no sel ≥ 0.99 gate). */
            st.houzOutAt = now;
            st.houzOutMode = gs.moving ? "absorb" : "fade";
            st.houzAgeAtOut = st.lastHouzAge;
          }
          st.houzPrevLand = hLand;
          st.houzPrevSel = hSel;
          if (hLand > 0 && hSel > 0.005) {
            const age = (now - hLand) / 1000;
            const inPhase = age < 0.95;
            gelHouzSig(ctx, ccx, ccy, age, inPhase ? Math.min(1, age / 0.35) : 1, inPhase, 1);
          } else if (st.houzOutAt > 0) {
            const tOut = (now - st.houzOutAt) / 1000;
            const dur = st.houzOutMode === "absorb" ? 0.5 : 0.65;
            const op = Math.min(1, tOut / dur);
            if (op < 1) {
              const khMul = st.houzOutMode === "absorb" ? Math.max(0, 1 - tOut / 0.22) : 1;
              gelHouzSig(ctx, ccx, ccy, st.houzAgeAtOut + tOut, 1 - op, false, khMul);
            } else st.houzOutAt = 0;
          }
        }
      }
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className="wheel-morph" aria-hidden="true" />;
}
