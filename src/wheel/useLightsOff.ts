// LightsOff — the shared flicker/off state machine (spec: docs/wheel-spec.md).
// One machine, per-world floors:
//   ZayDark — flicker, then STAYS OFF (full off; red lit and hot).
//   Afterz  — flicker, then NEAR off (the color math keeps a trace).
//   Hub     — grey under the glitch while the comets feed, then the wheel
//             turns WHITE and stays LIT (no dim, ever); scrolling away
//             fades full colour back on.
// The machine writes into a ref every frame; the GelWheel draw loop reads
// it, so there is exactly one rAF owner per consumer and no re-renders.

import { useEffect, useRef } from "react";
import { NO_LIGHTS, type LightsState } from "./gel";
import { TIMING, clamp01, smooth } from "./timing";

export function useLightsOff(worldKey: string, landedAt: number, reduced: boolean) {
  const ref = useRef<LightsState>({ ...NO_LIGHTS });
  const state = useRef({ zd: 0, az: 0, hubOff: 0, hubGrey: 0 });

  useEffect(() => {
    let raf = 0;
    const flick = (t: number) =>
      // Irregular mains flicker: layered sines + a hard drop pattern.
      Math.max(0, Math.min(1, 0.55 + 0.45 * Math.sin(t * 0.091) * Math.sin(t * 0.037 + 1.7) + (Math.sin(t * 0.53) > 0.86 ? -0.5 : 0)));
    const tick = () => {
      const now = performance.now();
      const s = state.current;
      const age = landedAt ? now - landedAt : Infinity;
      const target = (kind: "zd" | "az") => {
        const active = (kind === "zd" && worldKey === "zaydark") || (kind === "az" && worldKey === "afterz");
        if (!active || !landedAt) return 0;
        if (reduced) return 1;
        if (age < TIMING.flickerMs) return flick(age);
        return Math.min(1, (age - TIMING.flickerMs) / 260); // settle into off
      };
      const ease = (cur: number, tgt: number, rate: number) =>
        cur + (tgt - cur) * Math.min(1, rate);
      s.zd = target("zd") || ease(s.zd, 0, 0.12);
      s.az = target("az") || ease(s.az, 0, 0.12);
      if (worldKey === "hub" && landedAt) {
        // Grey while comets fly (~0–2.2s), then the house takes the
        // spectrum: grey lets go as the white (lit) takes over.
        const t = age / 1000;
        s.hubGrey = reduced ? 0 : clamp01(smooth(0.05, 0.3, t) * (1 - smooth(1.7, 2.3, t)));
        s.hubOff = reduced ? 1 : clamp01(smooth(1.8, 2.5, t));
      } else {
        s.hubGrey = ease(s.hubGrey, 0, 0.1);
        s.hubOff = ease(s.hubOff, 0, 0.08); // fade back on, on scroll away
      }
      ref.current = { zdOff: s.zd, azOff: s.az, hubOff: s.hubOff, hubGrey: s.hubGrey };
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [worldKey, landedAt, reduced]);

  return ref;
}
