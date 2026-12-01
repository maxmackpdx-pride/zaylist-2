// GelWheel — the fluid world wheel, ported from the demo's gel canvas.
// Dots are droplets in honey: viscoelastic lag, stretch along travel,
// necks thinning between, swelling round by surface tension near center,
// a soft jello on landing. Nothing snaps. The math (pinch path, bloom
// taper, roundness, lights-off melt) is the demo's own — see gel.ts.
//
// The page owns progress (an unbounded float on the circular wheel) in a
// ref; this component owns the rAF loop and reads refs, so dragging and
// snap animations never re-render React.

import { useEffect, useRef, type MutableRefObject } from "react";
import { WHEEL_WORLDS, wrapIdx, circDelta } from "./worlds";
import {
  colorHot, rgbAt, rgba, roundness, bloomBlur, pinchPath, jello, dotFrac,
  type LightsState, NO_LIGHTS,
} from "./gel";
import { TIMING, clamp01 } from "./timing";

export interface WheelRuntime {
  /** World-units per second, signed (drives tails + wake ripples). */
  velocity: number;
  /** performance.now() of the last landing (jello + settle echo). */
  pulseAt: number;
  /** Pointer x in canvas CSS px while dragging the wheel, else null. */
  thumbX: number | null;
  dragging: boolean;
  /** Pause all drawing (drawer closed / tab hidden / offscreen). */
  paused: boolean;
}

export const newWheelRuntime = (): WheelRuntime => ({
  velocity: 0, pulseAt: 0, thumbX: null, dragging: false, paused: false,
});

interface Props {
  progressRef: MutableRefObject<number>;
  runtime: MutableRefObject<WheelRuntime>;
  lightsRef: MutableRefObject<LightsState>;
  /** Currently landed world key + when it landed (signatures read this). */
  landedRef: MutableRefObject<{ key: string; at: number }>;
  reduced: boolean;
  className?: string;
}

/** Screen fraction (0..1 of half-width) → world offset (inverse of the
    45%/85% dot spacing). */
function fracToOffset(frac: number): number {
  const a = Math.abs(frac);
  let o: number;
  if (a <= 0.45) o = a / 0.45;
  else if (a <= 0.85) o = 1 + (a - 0.45) / 0.4;
  else o = 2 + (a - 0.85) / 0.15;
  return frac < 0 ? -o : o;
}

interface Ripple { frac: number; born: number; side: number }

export default function GelWheel({ progressRef, runtime, lightsRef, landedRef, reduced, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, raf = 0;
    const ripples: Ripple[] = [];
    let lastRippleAt = 0;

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
      const rt = runtime.current;
      if (rt.paused || W === 0) return;
      const now = performance.now();
      const L = lightsRef.current ?? NO_LIGHTS;
      const prog = progressRef.current;
      const landed = landedRef.current;
      const landedAge = landed.at ? now - landed.at : Infinity;
      const cy = H / 2;
      const halfW = W / 2;
      ctx.clearRect(0, 0, W, H);

      const isZayDark = landed.key === "zaydark" && Math.abs(circDelta(wrapIdx(Math.round(prog)) - WHEEL_WORLDS.findIndex(w => w.key === "zaydark"))) < 0.5;
      const stretch = isZayDark ? 1.15 : 1; // ZayDark's wheel runs wider…
      const thin = isZayDark ? 0.7 : 1;     // …and thinner. ZayDark ONLY.
      const fracOf = (offset: number) => dotFrac(offset) * stretch;

      /* ---------- Needz: the whole wheel becomes the EKG line ---------- */
      const ekgActive = landed.key === "needz" && landedAge < TIMING.ekgBeats * TIMING.ekgBeatMs && !reducedRef.current;
      if (ekgActive) {
        const beatMs = TIMING.ekgBeatMs;
        const headFrac = ((landedAge % beatMs) / beatMs); // writing head sweep
        const headX = headFrac * W;
        const col = rgbAt(prog);
        ctx.lineWidth = 2;
        for (let x = 0; x <= W; x += 3) {
          // P-Q-R-S-T complex, repeated; the centre peak runs ~2.4×.
          const beatPos = ((x / W) * TIMING.ekgBeats) % 1;
          let v = 0;
          v += 0.14 * Math.exp(-Math.pow((beatPos - 0.18) / 0.045, 2));       // P
          v -= 0.12 * Math.exp(-Math.pow((beatPos - 0.30) / 0.02, 2));        // Q
          v += 1.0 * Math.exp(-Math.pow((beatPos - 0.36) / 0.016, 2));        // R
          v -= 0.22 * Math.exp(-Math.pow((beatPos - 0.43) / 0.022, 2));       // S
          v += 0.2 * Math.exp(-Math.pow((beatPos - 0.62) / 0.05, 2));         // T
          const centreBoost = 1 + 1.4 * Math.exp(-Math.pow((x - halfW) / (W * 0.16), 2)); // centre peak 2–3×
          const surge = 1 + 0.35 * Math.exp(-Math.pow((x - headX) / 60, 2));  // peaks grow as the pulse hits
          const y = cy - v * 15 * centreBoost * surge * 2;                    // trace runs 2× larger
          const behind = x <= headX ? 1 : 0.06;                               // phosphor fade behind the head
          ctx.strokeStyle = rgba(col, 0.25 + 0.75 * behind);
          ctx.beginPath();
          ctx.moveTo(x, cy);
          ctx.lineTo(x + 1.5, y);
          ctx.stroke();
        }
        // Monitor afterglow + the bright writing head.
        ctx.fillStyle = rgba(col, 0.9);
        ctx.beginPath(); ctx.arc(headX, cy, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = rgba(col, 0.05);
        ctx.fillRect(0, cy - 44, W, 88);
      } else {
        /* ------------------------------ beam ------------------------------ */
        const beamHalf = 3.4 * thin;
        const segs = 48;
        for (let s = 0; s < segs; s++) {
          const f0 = s / segs, f1 = (s + 1) / segs;
          const x0 = f0 * W, x1 = f1 * W;
          const midFrac = (f0 + f1) / 2 * 2 - 1; // -1..1
          const p = prog + fracToOffset(midFrac / stretch);
          // Thickest at centre, tapering away; thumb swell adds a bulge.
          let h = beamHalf * (1 - 0.62 * Math.pow(Math.abs(midFrac), 1.6));
          if (rt.thumbX != null) {
            const d = (x0 + x1) / 2 - rt.thumbX;
            h += 2.6 * Math.exp(-(d * d) / (2 * 46 * 46));
          }
          ctx.fillStyle = colorHot(p, 0.96, L);
          ctx.fillRect(x0, cy - h, x1 - x0 + 1, h * 2);
        }
        // Beam bloom at centre.
        const centreCol = colorHot(prog, 0.5, L);
        const bg = ctx.createRadialGradient(halfW, cy, 2, halfW, cy, 90);
        bg.addColorStop(0, centreCol);
        bg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bg;
        ctx.fillRect(halfW - 90, cy - 30, 180, 60);

        /* --------------------------- liquid pump --------------------------- */
        if (!reducedRef.current) {
          const pumpT = (now % 3400) / 3400;
          const pumpFrac = -0.92 + pumpT * 1.84;
          const pumpX = halfW + pumpFrac * halfW;
          const pCol = rgbAt(prog + fracToOffset(pumpFrac / stretch));
          const pg = ctx.createRadialGradient(pumpX, cy, 1, pumpX, cy, 17);
          pg.addColorStop(0, rgba(pCol, 0.5));
          pg.addColorStop(1, rgba(pCol, 0));
          ctx.fillStyle = pg;
          ctx.fillRect(pumpX - 17, cy - 17, 34, 34);
        }
      }

      /* ------------------------- settle echo ------------------------- */
      if (rt.pulseAt && !reducedRef.current) {
        const age = (now - rt.pulseAt) / TIMING.settleEchoMs;
        if (age >= 0 && age <= 1) {
          const ex = age * halfW * 0.94;
          const a = 0.4 * (1 - age);
          for (const sgn of [-1, 1]) {
            const x = halfW + sgn * ex;
            const g = ctx.createRadialGradient(x, cy, 0, x, cy, 16);
            g.addColorStop(0, colorHot(prog + fracToOffset((sgn * ex / halfW) / stretch), a, L));
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(x - 16, cy - 16, 32, 32);
          }
        }
      }

      /* --------------------- Scenez heart ripples --------------------- */
      // Red, heart-shaped, tilted left: three in succession, 950ms each,
      // 240ms stagger (spec). Drawn on the wheel layer around the centre.
      if (landed.key === "scenez" && rt.pulseAt && !reducedRef.current) {
        for (let i = 0; i < TIMING.scenezRipples; i++) {
          const start = rt.pulseAt + i * TIMING.scenezRippleStaggerMs;
          const ha = (now - start) / TIMING.scenezRippleMs;
          if (ha < 0 || ha > 1) continue;
          const s = 9 + ha * 52;
          ctx.save();
          ctx.translate(halfW, cy);
          ctx.rotate(-0.21); // tilted left
          ctx.strokeStyle = `rgba(255,51,85,${(0.85 * (1 - ha)).toFixed(3)})`;
          ctx.lineWidth = 2.4 * (1 - ha * 0.5);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.82);
          ctx.bezierCurveTo(-s * 1.1, s * 0.1, -s * 0.78, -s * 0.82, 0, -s * 0.35);
          ctx.bezierCurveTo(s * 0.78, -s * 0.82, s * 1.1, s * 0.1, 0, s * 0.82);
          ctx.stroke();
          ctx.restore();
        }
      }

      /* ------------------------- wake ripples ------------------------- */
      const speed = Math.abs(rt.velocity);
      if (speed > 1.4 && now - lastRippleAt > 90 && !reducedRef.current) {
        lastRippleAt = now;
        ripples.push({ frac: -Math.sign(rt.velocity) * 0.3, born: now, side: -Math.sign(rt.velocity) });
        if (ripples.length > 14) ripples.shift();
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const age = (now - r.born) / TIMING.wakeMs;
        if (age > 1) { ripples.splice(i, 1); continue; }
        const x = halfW + (r.frac + r.side * age * 0.24) * halfW;
        ctx.strokeStyle = colorHot(prog + fracToOffset(r.frac), 0.34 * (1 - age), L);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(x, cy, 5 + age * 15, 2.5 + age * 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      /* ---------------------------- droplets ---------------------------- */
      const nearest = Math.round(prog);
      for (let off = -4; off <= 4; off++) {
        const wi = wrapIdx(nearest + off);
        const worldOff = circDelta(wi - prog); // signed distance in worlds
        const ad = Math.abs(worldOff);
        if (ad > 2.9) continue;
        const frac = fracOf(worldOff);
        const x = halfW + frac * halfW;
        const col = WHEEL_WORLDS[wi];
        const rnd = roundness(ad);
        const isCentre = ad < 0.5;
        // Centre dot swells round by surface tension; second dots are
        // MORE stretched — pinched at both ends and pulled, sitting lower.
        let rx = 15 + 15 * rnd;
        let ry = (3.2 * thin) + 13 * rnd;
        let pinch = 0.25 + 0.55 * (1 - rnd);
        let yOff = 0;
        if (Math.abs(ad - 1) < 0.28) { rx *= 1.28; ry *= 0.82; pinch = Math.min(0.92, pinch + 0.22); yOff = 2.2; }
        if (ad > 1.5) { rx *= 1.1; }
        // Needz: the centre dot shrinks past 50% (~30%) and STAYS small.
        if (landed.key === "needz" && isCentre && landedAge > 300) {
          const s = reducedRef.current ? 0.3 : 0.3 + 0.7 * Math.max(0, 1 - (landedAge - 300) / 500);
          rx *= s; ry *= s;
        }
        // Gel stretch along travel: tail scales with velocity.
        const tailAmt = Math.min(0.34, Math.abs(rt.velocity) * 0.06) * (isCentre ? 0.6 : 1);
        const jel = jello(now, rt.pulseAt, ad, reducedRef.current);
        ctx.save();
        ctx.translate(x, cy + yOff);
        if (jel) ctx.scale(jel.sx, jel.sy);
        const blur = bloomBlur(Math.abs(frac), isCentre);
        if (blur > 0.15) { ctx.shadowColor = colorHot(wi, 0.9, L); ctx.shadowBlur = blur; }
        ctx.fillStyle = colorHot(wi, 0.98, L);
        pinchPath(ctx, 0, 0, rx, ry, pinch, -Math.sign(rt.velocity), tailAmt);
        ctx.fill();
        ctx.shadowBlur = 0;
        // Glitz / Scenez SHINE: a smaller white gradient centre — a shine,
        // not a core — arrival-only: full at centre, gone by the 2nd dot.
        if ((col.key === "glitz" || col.key === "scenez")) {
          const shineA = clamp01(1 - ad) * (landed.key === col.key ? 1 : 0.35);
          if (shineA > 0.02) {
            const sg = ctx.createRadialGradient(-rx * 0.18, -ry * 0.3, 0, 0, 0, rx * 0.62);
            sg.addColorStop(0, `rgba(255,255,255,${0.85 * shineA})`);
            sg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = sg;
            pinchPath(ctx, 0, 0, rx * 0.94, ry * 0.94, pinch, 0, 0);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [progressRef, runtime, lightsRef, landedRef]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
