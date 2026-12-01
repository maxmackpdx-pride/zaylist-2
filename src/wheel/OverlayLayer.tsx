// OverlayLayer — ONE top-layer canvas manager for every effect that
// renders above the chrome (layer law: effects never go under the hero;
// steam, smoke and the key sit on the highest layer). It draws, by world:
//   ZayDark — the steam WALL across the whole wheel (varied heights and
//             transparency, organic uneven skyline, not a curtain).
//   Ridez   — liquid-born smoke: vapour masses off the tire, cyan/white/
//             a-whisper-of-pink braid, rate following the spin.
//   Afterz  — the subtle follow-spot: soft cone + pool, hunting a little,
//             steady for a breath at the end, then gone (~2.9s).
//   Hub     — bokeh circular lens flares while the comets feed.
//   Glitz   — glitter sparkles around the centre dot.
//   Hoüz    — the key: grows out of the box's liquid on its ring, falls
//             RIGHT FROM THE START, two-joint pendulum sway, ring resting
//             ON the box; absorbed back into the box on scroll away.
// Pauses when the drawer is closed, the tab is hidden, or reduced motion
// is on (then signatures snap to their resting state / skip).

import { useEffect, useRef, type MutableRefObject } from "react";
import { TIMING, clamp01, smooth } from "./timing";

export interface OverlayRuntime {
  /** Bump this to kick the Hoüz key pendulum (drawer/wheel movement). */
  impulse: number;
  paused: boolean;
}
export const newOverlayRuntime = (): OverlayRuntime => ({ impulse: 0, paused: false });

interface Props {
  worldKey: string;
  landedAt: number;
  /** Anchor = wheel centre in overlay CSS px (the page measures it). */
  anchorRef: MutableRefObject<{ x: number; y: number } | null>;
  runtime: MutableRefObject<OverlayRuntime>;
  reduced: boolean;
}

interface Blob { x: number; w: number; h: number; ph: number; sp: number }

export default function OverlayLayer({ worldKey, landedAt, anchorRef, runtime, reduced }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ worldKey, landedAt, reduced });
  propsRef.current = { worldKey, landedAt, reduced };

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

    // Steam masses: fixed organic skyline (varied heights/transparency).
    const steam: Blob[] = Array.from({ length: 26 }, (_, i) => ({
      x: (i + 0.5) / 26, w: 46 + ((i * 37) % 40), h: TIMING.steamMinH + ((i * 53) % (TIMING.steamMaxH - TIMING.steamMinH)),
      ph: (i * 0.77) % (Math.PI * 2), sp: 0.5 + ((i * 29) % 50) / 60,
    }));
    const smoke: Blob[] = Array.from({ length: 16 }, (_, i) => ({
      x: 0, w: 30 + ((i * 41) % 46), h: 12 + ((i * 17) % 14), ph: (i * 1.13) % (Math.PI * 2), sp: 0.6 + ((i * 31) % 40) / 50,
    }));
    const flareCols = ["#ff2a2a", "#ff7b00", "#ffdd00", "#2bff00", "#00cfff", "#7b00ff"];
    const flares = Array.from({ length: 7 }, (_, i) => ({
      x: 0.12 + ((i * 149) % 76) / 100, y: 0.3 + ((i * 89) % 42) / 100,
      r: 26 + ((i * 67) % 58), col: flareCols[i % flareCols.length], ph: (i * 0.9) % 6.28,
    }));
    // Hoüz key pendulum state (two joints: ring swing + key sway).
    const key = { th1: 0.5, w1: 0, th2: 0.9, w2: 0, lastImpulse: 0, born: 0, gone: 0 };

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const rt = runtime.current;
      if (rt.paused || W === 0 || document.hidden) return;
      const { worldKey: wk, landedAt: la, reduced: rm } = propsRef.current;
      const anchor = anchorRef.current;
      ctx.clearRect(0, 0, W, H);
      if (!anchor || !la) return;
      const now = performance.now();
      const age = now - la;
      const { x: ax, y: ay } = anchor;

      /* ------------------------------ steam ------------------------------ */
      if (wk === "zaydark" && age < TIMING.steamMs && !rm) {
        const env = clamp01(age / 700) * (1 - smooth(TIMING.steamMs * 0.72, TIMING.steamMs, age));
        for (const b of steam) {
          const rise = ((age / 1000) * 9 * b.sp) % 26;
          const bx = b.x * W + Math.sin(age / 1900 + b.ph) * 7;
          const by = ay - 8 - rise - Math.sin(age / 1400 + b.ph) * 3;
          const cool = clamp01(age / TIMING.steamMs); // cools to ash grey
          const g = ctx.createRadialGradient(bx, by, 2, bx, by, b.w);
          const tone = Math.round(225 - 60 * cool);
          g.addColorStop(0, `rgba(${tone},${tone},${tone + 4},${(TIMING.steamPeakAlpha * env * (0.55 + 0.45 * Math.sin(b.ph))).toFixed(3)})`);
          g.addColorStop(1, "rgba(160,160,165,0)");
          ctx.fillStyle = g;
          ctx.save();
          ctx.translate(bx, by);
          ctx.scale(1, (b.h / b.w) * 1.5);
          ctx.translate(-bx, -by);
          ctx.fillRect(bx - b.w, by - b.w, b.w * 2, b.w * 2);
          ctx.restore();
        }
      }

      /* ------------------------------ smoke ------------------------------ */
      if (wk === "ridez" && !rm) {
        const spinAge = age;
        const active = spinAge < TIMING.tireSpinMs + 1600; // haze lingers
        if (active) {
          const rate = spinAge < TIMING.tireSpinMs ? 1 - spinAge / TIMING.tireSpinMs : 0.12;
          const cols = ["rgba(0,255,255,", "rgba(255,255,255,", "rgba(255,199,227,"]; // cyan, white, whisper of pink
          smoke.forEach((b, i) => {
            const life = ((age / 1000) * b.sp + i / smoke.length) % 1;
            const bx = ax - life * 120 - 8;             // drifts backward off the top
            const by = ay - 16 - life * 54 + Math.sin(b.ph + age / 900) * 5;
            const a = 0.26 * rate * Math.sin(life * Math.PI) + 0.03;
            if (a <= 0.01) return;
            const g = ctx.createRadialGradient(bx, by, 1, bx, by, b.w * (0.7 + life));
            g.addColorStop(0, cols[i % 3] + a.toFixed(3) + ")");
            g.addColorStop(1, cols[i % 3] + "0)");
            ctx.fillStyle = g;
            ctx.save();
            ctx.translate(bx, by);
            ctx.scale(1.9, 0.62); // wide stretched vapour masses — fluid, not particles
            ctx.translate(-bx, -by);
            ctx.fillRect(bx - b.w * 2, by - b.w * 2, b.w * 4, b.w * 4);
            ctx.restore();
          });
        }
      }

      /* ---------------------------- spotlight ---------------------------- */
      if (wk === "afterz" && age < TIMING.spotlightMs && !rm) {
        const t = age / TIMING.spotlightMs;
        const widen = smooth(0, 0.3, t);
        const hold = t > 0.78; // steady for a breath at the end
        const hunt = hold ? 0 : Math.sin(age / 130) * 7 * (1 - t) + Math.sin(age / 47) * 2.4 * (1 - t);
        const flick = hold ? 1 : 0.82 + 0.18 * Math.sin(age / 31) * Math.sin(age / 17);
        const fade = 1 - smooth(0.9, 1, t);
        const topX = ax + hunt * 0.4, botX = ax + hunt;
        const grd = ctx.createLinearGradient(0, 0, 0, ay);
        grd.addColorStop(0, `rgba(255,221,0,${0.13 * widen * flick * fade})`);
        grd.addColorStop(1, `rgba(255,221,0,${0.05 * widen * flick * fade})`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.moveTo(topX - 5, 0);
        ctx.lineTo(topX + 5, 0);
        ctx.lineTo(botX + 52 * widen, ay);
        ctx.lineTo(botX - 52 * widen, ay);
        ctx.closePath();
        ctx.fill();
        const pool = ctx.createRadialGradient(botX, ay, 2, botX, ay, 56 * widen);
        pool.addColorStop(0, `rgba(255,221,0,${0.3 * flick * fade})`);
        pool.addColorStop(1, "rgba(255,221,0,0)");
        ctx.fillStyle = pool;
        ctx.fillRect(botX - 60, ay - 26, 120, 52);
      }

      /* --------------------------- hub comets --------------------------- */
      // Six RGB comets stream in from both sides along the wheel, bright
      // head in front, tail trailing off along the wheel's shape, feeding
      // the centre. Faster timing (Dec 1, 2026): first launch ~0.17s,
      // last merge ~2.2s.
      if (wk === "hub" && !rm) {
        const comets = [
          { side: -1, t0: 0.17, dur: 0.8, col: "#ff2a2a", len: 0.34 },
          { side: 1, t0: 0.3, dur: 0.62, col: "#ff7b00", len: 0.22 },
          { side: -1, t0: 0.52, dur: 0.52, col: "#ffdd00", len: 0.4 },
          { side: 1, t0: 0.78, dur: 0.44, col: "#2bff00", len: 0.26 },
          { side: -1, t0: 1.05, dur: 0.4, col: "#00cfff", len: 0.3 },
          { side: 1, t0: 1.4, dur: 0.8, col: "#7b00ff", len: 0.44 }, // last merge ≈ 2.2s
        ];
        const t = age / 1000;
        for (const c of comets) {
          const lt = (t - c.t0) / c.dur;
          if (lt < 0 || lt > 1) continue;
          const e = lt * lt * (3 - 2 * lt); // accelerating feed
          const startX = c.side < 0 ? -10 : W + 10;
          const hx = startX + (ax - startX) * e;
          const tailX = hx - c.side * c.len * W * 0.5 * (0.4 + 0.6 * lt);
          const grad = ctx.createLinearGradient(tailX, ay, hx, ay);
          grad.addColorStop(0, c.col + "00");
          grad.addColorStop(1, c.col + "cc");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(tailX, ay); ctx.lineTo(hx, ay); ctx.stroke();
          const hg = ctx.createRadialGradient(hx, ay, 0, hx, ay, 11);
          hg.addColorStop(0, "#ffffff");
          hg.addColorStop(0.35, c.col);
          hg.addColorStop(1, c.col + "00");
          ctx.fillStyle = hg;
          ctx.beginPath(); ctx.arc(hx, ay, 11, 0, Math.PI * 2); ctx.fill();
        }
      }

      /* --------------------------- hub bokeh --------------------------- */
      if (wk === "hub" && age < TIMING.hubSequenceMs && !rm) {
        for (const f of flares) {
          const pulse = 0.5 + 0.5 * Math.sin(age / 260 + f.ph);
          const a = 0.16 + 0.2 * pulse * (1 - age / TIMING.hubSequenceMs);
          const g = ctx.createRadialGradient(f.x * W, f.y * H, 1, f.x * W, f.y * H, f.r);
          g.addColorStop(0, f.col + "00");
          g.addColorStop(0.55, f.col + Math.round(a * 255).toString(16).padStart(2, "0"));
          g.addColorStop(0.8, f.col + "22");
          g.addColorStop(1, f.col + "00");
          // bokeh: soft ring, transparent centre — circular, highest layer
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.r, 0, Math.PI * 2); ctx.fill();
        }
      }

      /* --------------------------- glitz glitter --------------------------- */
      if (wk === "glitz" && age < TIMING.glitzGlitterMs && !rm) {
        for (let i = 0; i < 22; i++) {
          const ph = i * 2.39996; // golden-angle scatter
          const rr = 26 + ((i * 47) % 62);
          const sx = ax + Math.cos(ph) * rr, sy = ay + Math.sin(ph) * rr * 0.62;
          const tw = Math.pow(Math.max(0, Math.sin(age / 170 + i * 1.7)), 6);
          const a = tw * (1 - age / TIMING.glitzGlitterMs);
          if (a < 0.03) continue;
          const s = 3.4 + 3 * tw;
          ctx.fillStyle = i % 3 ? `rgba(255,255,255,${a})` : `rgba(255,206,61,${a})`;
          ctx.beginPath(); // four-point star
          ctx.moveTo(sx, sy - s); ctx.quadraticCurveTo(sx, sy, sx + s, sy);
          ctx.quadraticCurveTo(sx, sy, sx, sy + s); ctx.quadraticCurveTo(sx, sy, sx - s, sy);
          ctx.quadraticCurveTo(sx, sy, sx, sy - s);
          ctx.fill();
        }
      }

      /* ------------------------------ the key ------------------------------ */
      if (wk === "houz") {
        if (!key.born) { key.born = now; key.th1 = 0.55; key.th2 = 1.0; key.w1 = 0; key.w2 = 0; }
        key.gone = 0;
        const grow = rm ? 1 : clamp01((now - key.born) / 480); // grows out of the liquid…
        // …and FALLS right from the start: gravity acts from frame one.
        const dt = 1 / 60;
        const g = 22, L1 = 0.55, L2 = 0.8;
        key.w1 += (-(g / L1) * Math.sin(key.th1) - 0.55 * key.w1) * dt;
        key.w2 += (-(g / L2) * Math.sin(key.th2 - key.th1) - 0.8 * key.w2 + 0.6 * key.w1) * dt;
        if (rt.impulse !== key.lastImpulse) { key.lastImpulse = rt.impulse; key.w1 += 1.5; key.w2 -= 1.1; }
        key.th1 += key.w1 * dt; key.th2 += key.w2 * dt;
        // Ring rests ON the box: pivot at the box's bottom-right corner.
        const px = ax + 36, py = ay + 12;
        const ringR = 7;
        const jx = px + Math.sin(key.th1) * 10, jy = py + Math.cos(key.th1) * 10;
        const kx = jx + Math.sin(key.th2) * 13, ky = jy + Math.cos(key.th2) * 13;
        const grad = ctx.createLinearGradient(px, py, kx, ky + 22);
        grad.addColorStop(0, "#00ffff"); // cyan at top → white at bottom
        grad.addColorStop(1, "#ffffff");
        ctx.strokeStyle = grad;
        ctx.fillStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = grow;
        ctx.beginPath(); ctx.arc(px, py, ringR, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px, py + ringR - 1); ctx.lineTo(jx, jy); ctx.stroke();
        // Key: bow at the joint, shaft hanging, two teeth.
        ctx.save();
        ctx.translate(jx, jy);
        ctx.rotate(key.th2 - key.th1 + Math.PI / 2 + Math.PI);
        ctx.beginPath(); ctx.arc(0, 0, 4.6, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 4.4); ctx.lineTo(0, 21); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(4.6, 15); ctx.moveTo(0, 20); ctx.lineTo(5.6, 20); ctx.stroke();
        ctx.restore();
        ctx.globalAlpha = 1;
      } else if (key.born && key.gone < 1) {
        // Scroll away: absorbed back into the box (fade+shrink, quick).
        key.gone = Math.min(1, key.gone + 0.06);
        if (key.gone >= 1) key.born = 0;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [anchorRef, runtime]);

  return <canvas ref={canvasRef} className="wheel-overlay" aria-hidden="true" />;
}
