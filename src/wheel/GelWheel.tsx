// GelWheel — the fluid world wheel, mechanically translated from the
// reference clone's drawGelBottom + gelFrame (drawer-pages-prototype-
// muse-s-solve-clone). The clone's numbers and logic are moved, not
// re-derived: the wheelFrac quadratic spacing, the continuous beam
// path with its arcY curve, beamHalfAt/beamAlphaAt tapers, the liquid
// pump, thumb-pressure swell, settle echo, wake ripples, the droplet
// springs and per-droplet lights-off fills, the Needz EKG branch
// (gelQrs stamped along the whole line, writing head, phosphor fade),
// and gelFrame's per-frame physics (wheel spring 135/10.8, droplet
// springs 95/9.6, press/zdWide/EKG easings, flicker hand-off).
//
// Ownership split in this build: WheelDock owns the TARGET progress
// (progressRef — animateTo sets the target only; this spring is the
// only motion); this component owns the clone's gelFrame state
// machine, published every frame into GelState (gelState.ts): disp /
// vel on the clone's spring, each droplet on its own softer spring,
// the moving test, ALL worlds' landing stamps (landAts), the
// per-world selector easings (sels), the lights-off amounts folded in
// here (zdOff / azOff / hubGrey / hubOff / hubRain — written out to
// lightsRef for the drawing), the flicker level, the Hub glitch
// offsets and the centre droplet's live geometry — plus the rAF loop.
// The selector capsule and the centre-dot signature overlays are
// SelectorMorph's layers here, not this canvas (the clone draws them
// in drawGelBottom's capsule block).

import { useEffect, useRef, type MutableRefObject } from "react";
import { WHEEL_WORLDS, NW, wrapIdx, circDelta, worldIndex } from "./worlds";
import {
  colorHot, colorAt, rgba, wheelRgb, roundness, dropletBloomBlur,
  pinchPath, jello, blendHalo, shine, heartStroke, sparkles, qrs,
  wheelFrac, wheelX, zdFlicker, azFlicker, HUB_COMETS, gigzFlip,
  type LightsState, NO_LIGHTS,
} from "./gel";
import type { GelStateRef } from "./gelState";
import { TIMING, clamp01, smooth } from "./timing";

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
  /** The shared gelFrame state machine this component publishes. */
  gelState: GelStateRef;
  reduced: boolean;
  className?: string;
}

interface Wake { xf: number; born: number; col: string; str: number }

const NO_LAND = -1e9;

export default function GelWheel({ progressRef, runtime, lightsRef, landedRef, gelState, reduced, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, raf = 0;

    /* ---- clone gel state (gelFrame's per-frame physics) ---- */
    let disp = progressRef.current;
    let vel = 0;
    let lastVel = 0;
    const dotDisp = new Array<number>(NW).fill(disp);
    const dotVel = new Array<number>(NW).fill(0);
    let lastT = 0;
    let pulseAt = NO_LAND;
    let lastLandedRefAt = 0;
    // Seeded true so the opening stop stamps its landing on the first
    // settled frame (the clone lands its initial world the same way).
    let wasMoving = true;
    let press = 0;
    let pressFrac = 0.5;
    let zdWide = 0;
    let zdLandAt = NO_LAND, afterzLandAt = NO_LAND, needzLandAt = NO_LAND, hubLandAt = NO_LAND;
    let ekgBeam = 0, ekgBeat = 0, ekgPhase = 0, ekgCycle = 0, ekgSmall = 0;
    let hubGlitch = 0;
    let lastFlick = 1;
    const wakes: Wake[] = [];
    const wakeLast = new Array<number>(NW).fill(0);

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
      if (rt.paused || W === 0) { lastT = 0; return; }
      const now = performance.now();
      const red = reducedRef.current;
      const L = lightsRef.current ?? NO_LIGHTS;
      const target = progressRef.current;

      /* ================= gelFrame: physics ================= */
      // Clone dt handling.
      if (!lastT) lastT = now;
      let dt = (now - lastT) / 1000;
      lastT = now;
      if (dt > 0.05) dt = 0.05;
      if (dt <= 0) dt = 0.016;

      if (red) {
        disp = target; vel = 0;
        for (let ri = 0; ri < NW; ri++) { dotDisp[ri] = disp; dotVel[ri] = 0; }
      } else {
        // The wheel spring (clone: acc=(target-disp)*135 − vel*10.8).
        // circDelta keeps the error the short way around the loop,
        // the clone's unbounded progress being equivalent locally.
        const acc = circDelta(target - disp) * TIMING.wheelSpringK - vel * TIMING.wheelSpringDamp;
        vel += acc * dt; disp += vel * dt;
        // Each droplet on its own softer spring (clone: 95 / 9.6).
        for (let i2 = 0; i2 < NW; i2++) {
          const acc2 = circDelta(disp - dotDisp[i2]) * TIMING.dotSpringK - dotVel[i2] * TIMING.dotSpringDamp;
          dotVel[i2] += acc2 * dt; dotDisp[i2] += dotVel[i2] * dt;
        }
      }
      // Thumb pressure eases in while dragging, relaxes on release
      // (clone: fast in at 11, soft out at 5.5). pressFrac is the
      // thumb's position along the bar, clamped to 0..1 (clone:
      // gel.pressFrac is seated from a clamped pointer fraction).
      const pressTarget = rt.dragging ? 1 : 0;
      if (rt.thumbX != null) pressFrac = clamp01(rt.thumbX / W);
      const pRate = pressTarget > press ? TIMING.pressInRate : TIMING.pressOutRate;
      press += (pressTarget - press) * Math.min(1, dt * pRate);
      if (Math.abs(press - pressTarget) < 0.004) press = pressTarget;

      const idx = wrapIdx(Math.round(disp));
      const landedKey = WHEEL_WORLDS[idx].key;

      /* ================= GelState machine (clone gelFrame) ===== */
      const gs = gelState.current;
      // wheelAcc lives HERE (the frame loop that owns vel/dt):
      // the spring velocity's own derivative, for the Hoüz pendulum.
      gs.wheelAcc = (vel - lastVel) / Math.max(dt, 0.008);
      lastVel = vel;
      // Landing: motion dies out on a stop → one pulse (clone). The
      // settle stamp keys off the TARGET's stop, per the clone.
      const moving = rt.dragging || Math.abs(vel) > 0.35 || Math.abs(circDelta(target - disp)) > 0.03;
      const settleKey = WHEEL_WORLDS[wrapIdx(Math.round(target))].key;
      if (moving) {
        wasMoving = true;
        // Moving again cancels EVERY world's landing signature (the
        // clone clears every *LandAt); pulseAt stays — the settle
        // echo still reads it.
        for (const k of Object.keys(gs.landAts)) delete gs.landAts[k];
      } else if (wasMoving) {
        wasMoving = false;
        pulseAt = now;
        gs.landAts[settleKey] = now;
        gs.pulseAt = now;
      }
      // Adopt WheelDock's landing stamp when it lands without a spring
      // transit of our own (initial mount, reduced-motion jumps):
      // landedRef is WheelDock's record of the landing; GelState's
      // landAts remain the signature stamps of record.
      if (landedRef.current.at !== lastLandedRefAt) {
        lastLandedRefAt = landedRef.current.at;
        const lk = landedRef.current.key;
        if (!moving && lk === settleKey && !gs.landAts[lk] && landedRef.current.at > 0) {
          /* Single landing clock: GelWheel is the ONLY stamping
             authority — the adoption stamps THIS frame's own
             timestamp, never WheelDock's landedRef.at. */
          gs.landAts[lk] = now;
          pulseAt = now;
          gs.pulseAt = pulseAt;
        }
      }
      const landAtOf = (key: string) => gs.landAts[key] ?? NO_LAND;
      zdLandAt = landAtOf("zaydark");
      afterzLandAt = landAtOf("afterz");
      needzLandAt = landAtOf("needz");
      hubLandAt = landAtOf("hub");
      // Publish the spring state.
      gs.disp = disp; gs.vel = vel; gs.target = target;
      gs.moving = moving; gs.dragging = rt.dragging;
      gs.landedKey = moving ? gs.landedKey : settleKey;
      if (gs.pulseAt !== pulseAt && pulseAt !== NO_LAND) gs.pulseAt = pulseAt;
      gs.press = press;

      /* Selector easings (clone gelFrame): per world, target 1 only
         while that world sits landed at centre and the wheel is at
         rest; in at 4.2/s, out at 6.5/s. Reduced motion snaps. */
      for (const w of WHEEL_WORLDS) {
        const selTgt = landedKey === w.key && !!gs.landAts[w.key] && !moving ? 1 : 0;
        const cur = gs.sels[w.key] ?? 0;
        if (red) gs.sels[w.key] = selTgt;
        else {
          let next = cur + (selTgt - cur) * Math.min(1, dt * (selTgt > cur ? 4.2 : 6.5));
          if (Math.abs(selTgt - next) < 0.004) next = selTgt;
          gs.sels[w.key] = next;
        }
      }

      /* Lights-off, folded in (the clone's gelFrame easings — this
         replaces the old useLightsOff hook's separate rAF):
         zdOff / azOff target 1 once the landed world's arrival
         flicker has finished (elapsed since its landAt > 0.55s),
         in at 7/s, out at 4/s — the out starts the frame motion
         starts, because moving clears landAts. Hub: hubGrey target
         hbt < 1.95 (3.4 in / 2.4 out), hubOff target hbt > 2.23
         (2.6 in / 3.2 out), hubRain target hbt > 1.90 at 2.6;
         away from Hub all three ease out at 3/s. Reduced: all zero. */
      const easeTo = (cur: number, tgt: number, rIn: number, rOut: number) => {
        const next = cur + (tgt - cur) * Math.min(1, dt * (tgt > cur ? rIn : rOut));
        return Math.abs(tgt - next) < 0.004 ? tgt : next;
      };
      if (red) {
        gs.zdOff = 0; gs.azOff = 0; gs.hubGrey = 0; gs.hubOff = 0; gs.hubRain = 0;
      } else {
        const zdElapsed = zdLandAt > 0 ? (now - zdLandAt) / 1000 : -1;
        const zdOffTgt = landedKey === "zaydark" && !moving && zdElapsed > 0.55 ? 1 : 0;
        gs.zdOff = easeTo(gs.zdOff, zdOffTgt, TIMING.offInRate, TIMING.offOutRate);
        const azElapsed = afterzLandAt > 0 ? (now - afterzLandAt) / 1000 : -1;
        const azOffTgt = landedKey === "afterz" && !moving && azElapsed > 0.55 ? 1 : 0;
        gs.azOff = easeTo(gs.azOff, azOffTgt, TIMING.offInRate, TIMING.offOutRate);
        if (hubLandAt > 0) {
          const hbt = Math.max(0, (now - hubLandAt) / 1000);
          gs.hubGrey = easeTo(gs.hubGrey, hbt < 1.95 ? 1 : 0, TIMING.hubGreyInRate, TIMING.hubGreyOutRate);
          gs.hubOff = easeTo(gs.hubOff, hbt > 2.23 ? 1 : 0, TIMING.hubOffInRate, TIMING.hubOffOutRate);
          gs.hubRain = easeTo(gs.hubRain, hbt > 1.90 ? 1 : 0, 2.6, 2.6);
        } else {
          gs.hubGrey = easeTo(gs.hubGrey, 0, TIMING.hubAwayRate, TIMING.hubAwayRate);
          gs.hubOff = easeTo(gs.hubOff, 0, TIMING.hubAwayRate, TIMING.hubAwayRate);
          gs.hubRain = easeTo(gs.hubRain, 0, TIMING.hubAwayRate, TIMING.hubAwayRate);
        }
      }
      // The drawing reads the lights through lightsRef, as before.
      const Lout = lightsRef.current;
      Lout.zdOff = gs.zdOff; Lout.azOff = gs.azOff; Lout.hubOff = gs.hubOff; Lout.hubGrey = gs.hubGrey;

      // ZayDark stretch easing (clone: in at 3.2, out at 5).
      const zdWideTgt = !red && landedKey === "zaydark" && !moving ? 1 : 0;
      zdWide += (zdWideTgt - zdWide) * Math.min(1, dt * (zdWideTgt > zdWide ? TIMING.zdWideInRate : TIMING.zdWideOutRate));
      if (Math.abs(zdWideTgt - zdWide) < 0.004) zdWide = zdWideTgt;
      gs.zdW = zdWide;

      /* Needz heartbeat easings (clone gelFrame): the LINE beats for
         ~3 cycles of 1.15s (beat–pause: the head sweeps the first
         ~45%, the line rests for the rest), then lets go; ekgSmall
         rises fast and HOLDS while Needz sits landed. */
      if (red) {
        ekgBeam = 0; ekgBeat = 0; ekgSmall = 0;
      } else {
        let nekTgt = 0;
        if (needzLandAt > 0) {
          const nbt = (now - needzLandAt) / TIMING.ekgBeatMs;
          nekTgt = nbt < 3.05 ? 1 : 0;
          ekgPhase = nbt - Math.floor(nbt);
          ekgCycle = Math.floor(nbt);
          ekgBeat = nbt < 3.2 ? Math.exp(-Math.pow((ekgPhase - 0.225) * 4.2, 2)) : 0;
          ekgSmall = smooth(0, 0.1, nbt);
        } else {
          ekgBeat = 0;
          ekgSmall += (0 - ekgSmall) * Math.min(1, dt * 7);
          if (ekgSmall < 0.004) ekgSmall = 0;
        }
        ekgBeam += (nekTgt - ekgBeam) * Math.min(1, dt * (nekTgt > ekgBeam ? TIMING.ekgBeamInRate : TIMING.ekgBeamOutRate));
        if (Math.abs(nekTgt - ekgBeam) < 0.004) ekgBeam = nekTgt;
      }

      /* Hub glitch envelope (clone gelFrame): a strike as each comet
         launches, a spike as each merges, the arrival strike on top —
         and silence between strikes. */
      if (red || hubLandAt <= 0) {
        hubGlitch = 0;
      } else {
        const hbt = Math.max(0, (now - hubLandAt) / 1000);
        let hgEnv = hbt < 0.3 ? 1 - hbt / 0.3 : 0;
        for (const hcm of HUB_COMETS) {
          const hmt = hcm.t0 + hcm.dur;
          if (hbt > hcm.t0 - 0.02 && hbt < hcm.t0 + 0.3) hgEnv = Math.max(hgEnv, 1 - Math.abs(hbt - (hcm.t0 + 0.13)) / 0.17);
          if (hbt > hmt - 0.06 && hbt < hmt + 0.34) hgEnv = Math.max(hgEnv, 1 - Math.abs(hbt - (hmt + 0.12)) / 0.22);
        }
        hgEnv = clamp01(hgEnv);
        const hgq = Math.floor(now / 53);
        let hgh = Math.sin(hgq * 127.1 + 311.7) * 43758.5453;
        hgh -= Math.floor(hgh);
        hubGlitch = hgEnv * (hgh < 0.5 ? 0.45 + 0.55 * (hgh / 0.5) : 0.15);
      }

      /* ================= drawGelBottom ================= */
      const cy = H / 2;
      ctx.clearRect(0, 0, W, H);

      // Hub glitch: a quantised sideways jitter while the comets feed.
      // The offsets are computed ONCE here and published to GelState
      // (SelectorMorph's layers consume the same values).
      gs.glitchX = 0; gs.glitchY = 0;
      if (hubGlitch > 0.02 && !red) {
        const gtq = Math.floor(now / 47);
        let gh1 = Math.sin(gtq * 127.1) * 43758.5453; gh1 -= Math.floor(gh1);
        let gh2 = Math.sin(gtq * 311.7) * 43758.5453; gh2 -= Math.floor(gh2);
        gs.glitchX = (gh1 - 0.5) * 7 * hubGlitch;
        gs.glitchY = (gh2 - 0.5) * 2.5 * hubGlitch;
        ctx.translate(gs.glitchX, gs.glitchY);
      }

      const arcY = (x: number) => { const t = (x - W / 2) / (W / 2); return cy - 3.2 * (1 - t * t); };
      // ZayDark stretch: every x pushed away from centre (zdWide).
      const zdW = zdWide;
      const sx = (x: number) => (zdW > 0.004 ? W / 2 + (x - W / 2) * (1 + 0.14 * zdW) : x);

      /* Needz heartbeat centreline displacement (clone ekgOff): the
         trace runs 2× larger (23 units of throw), side complexes at
         0.36, the centre at 0.88 (≈2.4×), each surging as the writing
         head crosses it; a soft knee caps the surging centre spike. */
      const nek = ekgBeam, nbeat = ekgBeat;
      const ekgOff = (x: number): number => {
        if (nek <= 0.004) return 0;
        const u = (x - W / 2) / (W / 2);
        const ekgPulse = (c: number) => { const d = (ekgPhase - c) * 4.2; return Math.exp(-d * d); };
        const tot = qrs((u + 0.63) / 0.17) * 0.36 * (1 + 0.5 * ekgPulse(0.09))
          + qrs((u - 0.63) / 0.17) * 0.36 * (1 + 0.5 * ekgPulse(0.36))
          + qrs(u / 0.17) * 0.88 * (1 + 0.62 * ekgPulse(0.225));
        let th = 23 * nek * tot;
        if (th > 24) th = 24 + (th - 24) * 0.35;
        else if (th < -24) th = -24 + (th + 24) * 0.35;
        return -th;
      };

      /* ---- the beam: one continuous fluid curve (clone) ---- */
      const speed = Math.min(1, Math.abs(vel) * 0.55);
      const neck = 1 - 0.38 * speed;
      const beamHalfAt = (a: number) => {
        const p = Math.exp(-(a * a) / 4.2);
        return (0.45 + 2.9 * p) * (1 - smooth(1.6, 2.41, a)) * (1 - 0.36 * zdW);
      };
      const beamAlphaAt = (a: number) => 0.95 * (1 - smooth(1.7, 2.41, a));
      const topPts: Array<[number, number]> = [];
      const botPts: Array<[number, number]> = [];
      const ekgPts: Array<[number, number]> = [];
      for (let d = -2.6; d <= 2.601; d += 0.06) {
        const x = sx(wheelX(d, W)), y = arcY(x) + ekgOff(x);
        if (nek > 0.004) ekgPts.push([x, y]);
        const ad = Math.abs(d);
        const prof = Math.exp(-(d * d) / 4.2);
        const taper = 1 - smooth(1.6, 2.41, ad);
        let half = beamHalfAt(ad);
        for (let i = 0; i < NW; i++) {
          const od = circDelta(i - disp), dd = d - od;
          half += roundness(Math.abs(od)) * 1.5 * Math.exp(-(dd * dd) / 0.035) * taper;
        }
        half *= 1 - (1 - neck) * (1 - prof);
        // Thumb-pressure swell: a soft gaussian bulge under the thumb.
        if (press > 0.01 && !red) {
          const pdx = x - pressFrac * W;
          half += 1.7 * press * Math.exp(-(pdx * pdx) / 2312);
        }
        // Settle echo: a swelling crest travels out both ways, ~0.9s.
        if (!red) {
          const et = (now - pulseAt) / TIMING.settleEchoMs;
          if (et > 0 && et < 1) {
            const eD = ad - et * 2.2;
            half += 1.2 * (1 - et) * Math.exp(-(eD * eD) / 0.015);
          }
        }
        // Liquid pump: a little pulse travels down the beam both ways.
        if (!red) {
          const pumpP = ((now / TIMING.pumpMs) % 1) * 1.45;
          const pumpD = Math.abs(d) - pumpP;
          half += 0.85 * (1 - pumpP / 1.45) * Math.exp(-(pumpD * pumpD) / 0.02) * (1 - nek);
        }
        // While the heartbeat owns the line it runs thinner.
        half *= 1 - 0.42 * nek;
        topPts.push([x, y - half]);
        botPts.push([x, y + half]);
      }
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      const gstops = [-2.45, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.45];
      for (const gd of gstops) {
        const ga = beamAlphaAt(Math.abs(gd));
        let off = wheelX(gd, W) / W;
        if (off < 0) off = 0;
        if (off > 1) off = 1;
        grad.addColorStop(off, colorHot(disp + gd, ga, L));
      }
      ctx.beginPath();
      ctx.moveTo(topPts[0][0], topPts[0][1]);
      for (let tp = 1; tp < topPts.length; tp++) ctx.lineTo(topPts[tp][0], topPts[tp][1]);
      for (let bp = botPts.length - 1; bp >= 0; bp--) ctx.lineTo(botPts[bp][0], botPts[bp][1]);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      /* ---- Needz ECG trace: writing head, phosphor fade, afterglow ---- */
      if (nek > 0.004 && ekgPts.length > 2 && !red) {
        const eph = ekgPhase, ecyc = ekgCycle;
        const headU = -1.05 + Math.min(1, eph / 0.45) * 2.1;
        const ekgGlow = (u: number): number => {
          let passP = 0.45 * (u + 1.05) / 2.1;
          if (passP < 0) passP = 0;
          if (passP > 0.45) passP = 0.45;
          let age: number;
          if (eph >= passP) age = (eph - passP) * 1.15;
          else { if (ecyc === 0) return 0; age = (eph + 1 - passP) * 1.15; }
          return Math.exp(-age / 0.5);
        };
        const nz = wheelRgb("needz"); // 166,255,62 — the trace's green
        ctx.save();
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        // Afterglow pass: wide and faint, blurred.
        ctx.shadowColor = rgba(nz, 1);
        ctx.shadowBlur = 13;
        for (let ep = 1; ep < ekgPts.length; ep++) {
          const eu = (ekgPts[ep][0] - W / 2) / (W / 2);
          const eg = ekgGlow(eu);
          if (eg < 0.02) continue;
          ctx.beginPath();
          ctx.moveTo(ekgPts[ep - 1][0], ekgPts[ep - 1][1]);
          ctx.lineTo(ekgPts[ep][0], ekgPts[ep][1]);
          ctx.strokeStyle = rgba(nz, 0.16 * eg * nek);
          ctx.lineWidth = 5;
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
        // Phosphor core pass (clone tint 196,255,120).
        for (let ep2 = 1; ep2 < ekgPts.length; ep2++) {
          const eu2 = (ekgPts[ep2][0] - W / 2) / (W / 2);
          const eg2 = ekgGlow(eu2);
          if (eg2 < 0.02) continue;
          ctx.beginPath();
          ctx.moveTo(ekgPts[ep2 - 1][0], ekgPts[ep2 - 1][1]);
          ctx.lineTo(ekgPts[ep2][0], ekgPts[ep2][1]);
          ctx.strokeStyle = `rgba(196,255,120,${0.75 * eg2 * nek})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        // The writing head: a hot white-green point riding the line.
        if (eph < 0.52) {
          const hx = sx(W / 2 + headU * (W / 2)), hy = arcY(hx) + ekgOff(hx);
          const hg2 = ctx.createRadialGradient(hx, hy, 0, hx, hy, 10);
          hg2.addColorStop(0, `rgba(240,255,225,${0.95 * nek})`);
          hg2.addColorStop(0.35, rgba(nz, 0.55 * nek));
          hg2.addColorStop(1, rgba(nz, 0));
          ctx.beginPath(); ctx.arc(hx, hy, 10, 0, Math.PI * 2);
          ctx.fillStyle = hg2; ctx.fill();
        }
        ctx.restore();
      }

      /* ---- Hot red heat haze (ZayDark only): spread at +15% ---- */
      const heat = Math.max(L.zdOff || 0, zdW * 0.25);
      if (heat > 0.01 && !red) {
        const hx0 = W / 2, hy0 = arcY(hx0), hRad = 52 * 1.15;
        const hg = ctx.createRadialGradient(hx0, hy0, 0, hx0, hy0, hRad);
        hg.addColorStop(0, `rgba(255,36,8,${0.15 * heat})`);
        hg.addColorStop(0.55, `rgba(255,0,0,${0.07 * heat})`);
        hg.addColorStop(1, "rgba(255,0,0,0)");
        ctx.save();
        ctx.translate(hx0, hy0); ctx.scale(1, 0.34); ctx.translate(-hx0, -hy0);
        ctx.beginPath(); ctx.arc(hx0, hy0, hRad, 0, Math.PI * 2);
        ctx.fillStyle = hg; ctx.fill();
        ctx.restore();
      }

      /* ---- Wake ripples, drawn on the beam (clone) ---- */
      if (!red && wakes.length) {
        for (let wi2 = wakes.length - 1; wi2 >= 0; wi2--) {
          const wk = wakes[wi2];
          const wa = (now - wk.born) / TIMING.wakeMs;
          if (wa >= 1) { wakes.splice(wi2, 1); continue; }
          if (wa < 0) continue;
          const wx = wk.xf * W, wy = arcY(wx);
          ctx.beginPath();
          ctx.ellipse(wx, wy, 6 + 20 * wa, (6 + 20 * wa) * 0.5, 0, 0, Math.PI * 2);
          const wrgb = wheelRgb(wk.col);
          ctx.strokeStyle = rgba(wrgb, 0.34 * (1 - wa) * wk.str);
          ctx.lineWidth = 1.5 - 1.0 * wa;
          ctx.stroke();
        }
      }

      /* ---- Landing pulse (clone): Scenez hearts / Glitz reduced /
            the standard ring, plus Glitz sparkles ---- */
      const pt = (now - pulseAt) / TIMING.landingPulseMs;
      if (landedKey === "scenez" && !red) {
        const hxp = wheelX(0, W), hyp = arcY(hxp);
        for (let hk = 2; hk >= 0; hk--) {
          const hpt = (now - pulseAt - hk * TIMING.scenezRippleStaggerMs) / TIMING.scenezRippleMs;
          if (hpt >= 0 && hpt < 1) heartStroke(ctx, hxp, hyp, 20 + 30 * hpt, -0.3, 0.5 * (1 - hpt) * (hk === 0 ? 1 : 0.72));
        }
      }
      if (pt >= 0 && pt < 1 && !red) {
        const cxp = wheelX(0, W), cyp = arcY(cxp);
        if (landedKey === "scenez") {
          // Hearts drawn above — three staggered ripples.
        } else if (landedKey === "glitz") {
          ctx.beginPath();
          ctx.ellipse(cxp, cyp, 15 + 19 * pt, (15 + 19 * pt) * 0.62, 0, 0, Math.PI * 2);
          ctx.strokeStyle = colorAt(disp, 0.18 * (1 - pt));
          ctx.lineWidth = 1.2; ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.ellipse(cxp, cyp, 20 + 30 * pt, (20 + 30 * pt) * 0.62, 0, 0, Math.PI * 2);
          ctx.strokeStyle = colorAt(disp, 0.5 * (1 - pt));
          ctx.lineWidth = 2; ctx.stroke();
        }
      }
      if (landedKey === "glitz" && !red) {
        const gst = (now - pulseAt) / 1000;
        if (gst >= 0 && gst < 1.25) {
          const gcx = wheelX(0, W);
          sparkles(ctx, gcx, arcY(gcx), gst, wheelRgb("glitz"));
        }
      }

      /* ---- Droplets (clone loop, far to near) ---- */
      for (let di = NW - 1; di >= 0; di--) {
        const od2 = circDelta(di - dotDisp[di]);
        const ad2 = Math.abs(od2);
        if (ad2 > 2.9) continue;
        const key = WHEEL_WORLDS[di].key;
        const dx = sx(wheelX(od2, W));
        let dy = arcY(dx);
        // Riding the heartbeat: 0 at the centre (the centre dot stays
        // put), full by the second-dot spot.
        const ekgRide = smooth(0.1, 0.42, ad2);
        dy += ekgOff(dx) * ekgRide;
        const round = roundness(ad2);
        let rad = 15.5 - 3.1 * ad2;
        if (rad < 6.5) rad = 6.5;
        const pos = Math.min(1, wheelFrac(ad2));
        const absorb = smooth(0, 0.9, pos);
        // Second dots rest MORE stretched: a pinch-pull peaked at |offset| = 1.
        const pinchG = Math.exp(-((ad2 - 1) * (ad2 - 1)) / 0.16);
        rad *= 1 + 0.07 * pinchG;
        let rx = rad * (1 + 0.85 * absorb) * (1 + 0.42 * pinchG);
        let ry = (rad + (beamHalfAt(ad2) - rad) * absorb) * (1 - 0.12 * pinchG);
        // Per-droplet velocity → squash & stretch.
        const st = Math.min(0.5, Math.abs(dotVel[di]) * 1.15);
        const dirv = dotVel[di] < 0 ? -1 : 1;
        rx *= 1 + st; ry *= 1 - st * 0.5;
        const shapePinch = Math.min(0.88, 0.68 * absorb + 0.24 * pinchG);
        ry *= 1 - 0.02 * shapePinch;
        dy += 0.85 * absorb;
        const tailAmt = red ? 0 : Math.min(0.2, Math.abs(dotVel[di]) * 0.085);
        const jel = jello(now, pulseAt, ad2, red);
        if (jel) { rx *= jel.sx; ry *= jel.sy; }
        // Needz: the centre dot shrinks MORE (~30%) and STAYS small,
        // with a jello squash on the shrink, pulsing on each R spike.
        if (key === "needz" && ad2 < 0.45 && (ekgSmall > 0.004 || nek > 0.004)) {
          const njt = needzLandAt > 0 ? (now - needzLandAt) / 1000 : 99;
          const njel = njt > 0 && njt < 1.35 ? Math.sin(njt * 23) * 0.17 * Math.exp(-njt * 3.1) : 0;
          const nsc = (1 - 0.7 * ekgSmall) * (1 + 0.16 * nbeat);
          rx *= nsc * (1 + njel); ry *= nsc * (1 - njel * 0.85);
        }
        let alpha = 1 - 0.48 * Math.pow(Math.min(1, ad2 / 2.6), 2);
        alpha = alpha + (beamAlphaAt(ad2) - alpha) * absorb;
        alpha *= 1 - 0.5 * nek * ekgRide;
        const col = WHEEL_WORLDS[di].wheel;
        const rgb = wheelRgb(key);
        // Comet tail smear: tighter and fainter, gone at rest.
        const tailLen = Math.min(42, Math.abs(dotVel[di]) * 118) * (0.5 + (1 - round));
        if (tailLen > 3 && !red) {
          const tg = ctx.createLinearGradient(dx, 0, dx - dirv * tailLen, 0);
          tg.addColorStop(0, rgba(rgb, 0.22 * alpha));
          tg.addColorStop(1, rgba(rgb, 0));
          ctx.beginPath();
          ctx.ellipse(dx - dirv * tailLen / 2, dy, tailLen / 2, ry * 0.56, 0, 0, Math.PI * 2);
          ctx.fillStyle = tg; ctx.fill();
        }
        // Wake ripples, spawned here (clone throttle/cap/strength).
        if (!red && Math.abs(dotVel[di]) > 1.05 && wakes.length < 26) {
          if (now - wakeLast[di] > 115) {
            wakeLast[di] = now;
            wakes.push({ xf: dx / W, born: now, col: key, str: Math.min(1, Math.abs(dotVel[di]) / 3) });
          }
        }
        // Thumb pressure, the dot half: contrast + a breath of size.
        if (press > 0.01 && !red) {
          const tdx = dx - pressFrac * W;
          const pBoost = press * Math.exp(-(tdx * tdx) / 4232);
          alpha = alpha + (1 - alpha) * 0.38 * pBoost;
          rx *= 1 + 0.09 * pBoost; ry *= 1 + 0.09 * pBoost;
        }
        ry *= 1 - 0.22 * zdW; // droplets run thinner on ZayDark too

        /* Per-droplet lights-off fills (clone order: ZayDark dark,
           Afterz near-off, Hub white, Hub grey — later wins). */
        let zdDark = 0, azDark = 0;
        let fillCol: string = col;
        if ((L.zdOff || 0) > 0.004) {
          const ddist = Math.abs(circDelta(di - worldIndex("zaydark")));
          zdDark = (L.zdOff || 0) * smooth(0.05, 2.7, ddist);
          if (zdDark > 0.004) {
            fillCol = `rgb(${Math.round(rgb[0] * (1 - zdDark * 0.94) + 10 * zdDark)},${Math.round(rgb[1] * (1 - zdDark * 0.95))},${Math.round(rgb[2] * (1 - zdDark * 0.95))})`;
          }
        }
        if ((L.azOff || 0) > 0.004) {
          const adist2 = Math.abs(circDelta(di - worldIndex("afterz")));
          azDark = (L.azOff || 0) * smooth(0.05, 2.7, adist2);
          if (azDark > 0.004) {
            fillCol = `rgb(${Math.round(rgb[0] * (1 - azDark * 0.94))},${Math.round(rgb[1] * (1 - azDark * 0.94))},${Math.round(rgb[2] * (1 - azDark * 0.94))})`;
          }
        }
        if ((L.hubOff || 0) > 0.004) {
          const hdist2 = Math.abs(circDelta(di - worldIndex("hub")));
          const hubWh = (L.hubOff || 0) * (0.9 - 0.28 * smooth(0, 2.6, hdist2));
          fillCol = `rgb(${Math.round(rgb[0] + (255 - rgb[0]) * hubWh)},${Math.round(rgb[1] + (255 - rgb[1]) * hubWh)},${Math.round(rgb[2] + (255 - rgb[2]) * hubWh)})`;
        }
        if ((L.hubGrey || 0) > 0.004) {
          const glum4 = (rgb[0] * 0.35 + rgb[1] * 0.5 + rgb[2] * 0.15) / 255;
          const gv4 = 92 + 78 * glum4, gm4 = L.hubGrey || 0;
          let grr4 = rgb[0] + (gv4 - rgb[0]) * gm4;
          let ggg4 = rgb[1] + (gv4 - rgb[1]) * gm4;
          let gbb4 = rgb[2] + (gv4 - rgb[2]) * gm4;
          if ((L.hubOff || 0) > 0.004) {
            const hdist3 = Math.abs(circDelta(di - worldIndex("hub")));
            const hw3 = (L.hubOff || 0) * (0.9 - 0.28 * smooth(0, 2.6, hdist3));
            grr4 = grr4 + (255 - grr4) * hw3; ggg4 = ggg4 + (255 - ggg4) * hw3; gbb4 = gbb4 + (255 - gbb4) * hw3;
          }
          fillCol = `rgb(${Math.round(grr4)},${Math.round(ggg4)},${Math.round(gbb4)})`;
        }

        /* GIGZ COIN FLIP, applied to the centre coin only (clone
           droplet loop): rx compresses through edge-on, a breath of
           extra height as the edge turns — before the pinch
           composition below, exactly where the clone applies it. */
        if (key === "gigz" && ad2 < 0.45) {
          const gf = gigzFlip(now, landAtOf("gigz"), red);
          if (gf.on && Math.abs(gf.c) < 0.999) {
            rx *= Math.max(0.10, Math.abs(gf.c));
            ry *= 1 + 0.05 * (1 - Math.abs(gf.c));
          }
        }
        // Publish the centre droplet's live geometry (post-jello,
        // post-squash) — SelectorMorph's engraved faces ride it.
        if (ad2 < 0.45) {
          gs.centreRx = rx; gs.centreRy = ry; gs.centreRad = rad; gs.centreAlpha = alpha;
        }

        const bloomB = dropletBloomBlur(pos, ad2 < 0.45, key, zdDark, azDark, L);
        if (bloomB > 0.15) { ctx.shadowColor = col; ctx.shadowBlur = bloomB; }
        else ctx.shadowBlur = 0;
        pinchPath(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fillCol;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        // The red reads HOT: a subtle warm core in the centre red dot.
        if (key === "zaydark" && ad2 < 0.45 && (L.zdOff || 0) > 0.01 && !red) {
          const hcg = ctx.createRadialGradient(dx, dy, 0, dx, dy, rx * 0.85);
          hcg.addColorStop(0, `rgba(255,122,52,${0.2 * (L.zdOff || 0)})`);
          hcg.addColorStop(0.6, `rgba(255,40,10,${0.08 * (L.zdOff || 0)})`);
          hcg.addColorStop(1, "rgba(255,0,0,0)");
          pinchPath(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt);
          ctx.fillStyle = hcg; ctx.fill();
        }
        // Two-tone worlds (Glitz gold, Scenez blue): seamless blend
        // halo + arrival-only sheen, from the live deformed rx/ry.
        if ((key === "glitz" || key === "scenez") && zdDark < 0.5 && azDark < 0.55) {
          blendHalo(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt, rgb, alpha);
          const sheenIn = 1 - smooth(0.12, 0.95, ad2);
          if (sheenIn > 0.02) shine(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt, alpha * sheenIn, sheenIn);
        }
      }

      /* ================= gelFrame: flicker level =================
         The clone applies ONE light level across the wheel's canvases
         (element opacity); past 0.55s the opacity returns to 1 and the
         off amounts inside the drawing hold the state. */
      const zdElapsed = zdLandAt > 0 ? (now - zdLandAt) / 1000 : -1;
      let flick = zdElapsed > 0.55 ? 1 : zdFlicker(now - zdLandAt, zdLandAt > 0 && landedKey === "zaydark", red);
      if (afterzLandAt > 0) {
        const azElapsed = (now - afterzLandAt) / 1000;
        const azFlick = azElapsed > 0.55 ? 1 : azFlicker(now - afterzLandAt, landedKey === "afterz", red);
        if (azFlick < 1 || flick < 1) flick = Math.min(flick, azFlick);
      }
      if (hubLandAt > 0 && !red) {
        const hbt2 = (now - hubLandAt) / 1000;
        if (hbt2 >= 0 && hbt2 < 2.6) {
          const hq2 = Math.floor(now / 61);
          let hh2 = Math.sin(hq2 * 269.5) * 43758.5453; hh2 -= Math.floor(hh2);
          let hf2 = 1;
          if (hbt2 < 0.26 && hh2 < 0.3) hf2 = Math.min(hf2, 0.5);
          for (const hcm2 of HUB_COMETS) {
            const hmt2 = hcm2.t0 + hcm2.dur;
            if (hbt2 > hcm2.t0 - 0.02 && hbt2 < hcm2.t0 + 0.28) {
              if (hh2 < 0.2) hf2 = Math.min(hf2, 0.3);
              else if (hh2 < 0.3) hf2 = Math.min(hf2, 0.62);
            }
            if (hbt2 > hmt2 - 0.04 && hbt2 < hmt2 + 0.3) hf2 = Math.min(hf2, 0.42);
          }
          flick = Math.min(flick, hf2);
        }
      }
      gs.flicker = flick;
      if (flick !== lastFlick) {
        lastFlick = flick;
        canvas.style.opacity = flick < 1 ? String(Math.round(flick * 1000) / 1000) : "";
      }
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [progressRef, runtime, lightsRef, landedRef, gelState]);

  return <canvas ref={canvasRef} className={className ? `wheel-canvas ${className}` : "wheel-canvas"} aria-hidden="true" />;
}
