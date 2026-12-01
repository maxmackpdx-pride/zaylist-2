// TopColorBar — the pure gradient line at the top of the drawer.
// Ported faithfully from the clone's top colour bar (the .sheet::before
// gradient in drawer-pages-prototype-muse-s-solve-clone/index.html,
// driven by gelFrame + setWorld there):
//
//   background: linear-gradient(90deg,
//     var(--top-prev) 0%,
//     var(--top-cur) var(--top-l, 13%),
//     var(--top-cur) var(--top-r, 87%),
//     var(--top-next) 100%)
//
// Resting split is 13/74/13 (Tucker ruled the clone's bar "really
// perfect" as it rests — the clone wins over the spec's 15/70/15).
// The three colours are the clone's gelColorAt at the live progress:
// prev = gelColorAt(p - 1, 1), cur = gelColorAt(p, 1),
// next = gelColorAt(p + 1, 1) — plain wheel colours only, never the
// lights-off treatments. gelColorAt is gel.ts's rgbAt/rgba (the same
// circular lerp between neighbouring wheel colours). gelFrame only
// repaints them when the wheel has moved more than 0.004.
// LIVING GRADIENT: the corner hint on the side you're travelling
// toward grows inward, scaled by wheel speed — heading to the next
// world the right stop moves 87% → 70%, heading back the left stop
// moves 13% → 30% (growT = min(1, |vel| * 0.55), engaged past
// |vel| 0.15), easing back to 13/87 at rest via
// top += (target - top) * min(1, dt * 6) per frame.
// NO dots on it. (Gradients are exempt from the token gate; the
// colours themselves are the wheel tokens via worlds.ts.)
//
// The bar reads the wheel's SPRING state (GelState.disp /
// GelState.vel, published by GelWheel's gelFrame) — the same live
// position and velocity the clone's gelFrame drives its bar from.

import { useEffect, useRef } from "react";
import { rgbAt, rgba } from "./gel";
import type { GelStateRef } from "./gelState";

export default function TopColorBar({ gelState }: { gelState: GelStateRef }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    // Clone state: gel.lastTopProg (null = repaint on next frame),
    // gel.topL / gel.topR (resting 13 / 87), gel.lastTopStops.
    let lastTopProg: number | null = null;
    let topL = 13;
    let topR = 87;
    let lastStops = "";
    let prev = "";
    let cur = "";
    let next = "";
    let lastT = performance.now();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = ref.current;
      if (!el) return;
      const now = performance.now();
      let dt = (now - lastT) / 1000;
      lastT = now;
      if (dt > 0.05) dt = 0.05;
      if (dt <= 0) dt = 0.016;
      const gs = gelState.current;
      const p = gs.disp;
      const vel = gs.vel;

      // Living gradient stops (clone gelFrame, verbatim formulas).
      const growT = Math.min(1, Math.abs(vel) * 0.55);
      let lT = 13;
      let rT = 87;
      if (vel > 0.15) rT = 87 - 17 * growT;
      else if (vel < -0.15) lT = 13 + 17 * growT;
      topL += (lT - topL) * Math.min(1, dt * 6);
      topR += (rT - topR) * Math.min(1, dt * 6);
      const stopsStr = `${topL.toFixed(2)}/${topR.toFixed(2)}`;

      // Colours repaint only when the wheel has actually moved a
      // touch (clone: |disp - lastTopProg| > 0.004, updating the
      // --top-* vars); the stops repaint when their string changes
      // (clone: --top-l / --top-r). Here both land in the one
      // background string the build's bar element carries.
      let dirty = false;
      if (lastTopProg === null || Math.abs(p - lastTopProg) > 0.004) {
        lastTopProg = p;
        prev = rgba(rgbAt(p - 1), 1);
        cur = rgba(rgbAt(p), 1);
        next = rgba(rgbAt(p + 1), 1);
        dirty = true;
      }
      if (stopsStr !== lastStops) {
        lastStops = stopsStr;
        dirty = true;
      }
      if (dirty && cur) {
        el.style.background =
          `linear-gradient(90deg, ${prev} 0%, ${cur} ${topL.toFixed(2)}%, ${cur} ${topR.toFixed(2)}%, ${next} 100%)`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [gelState]);

  return <div ref={ref} className="wheel-topbar" aria-hidden="true" />;
}
