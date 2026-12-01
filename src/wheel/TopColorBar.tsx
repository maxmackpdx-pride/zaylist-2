// TopColorBar — the pure gradient line at the top of the drawer.
// Split 15/70/15: the centre 70% is the active world's colour, the outer
// 15% at each corner gradients into the prev/next world colours, and the
// colours pass by as you swipe. NO dots on it. Per Tucker's ruling it is
// left alone — no dark-state or other animation treatments; it only
// follows the wheel's progress. (Gradients are exempt from the token
// gate; the colours themselves are the wheel tokens via worlds.ts.)

import { useEffect, useRef, type MutableRefObject } from "react";
import { rgbAt, rgba } from "./gel";

export default function TopColorBar({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = ref.current;
      if (!el) return;
      const p = progressRef.current;
      const cur = rgba(rgbAt(p), 1);
      const prev = rgba(rgbAt(p - 1), 1);
      const next = rgba(rgbAt(p + 1), 1);
      el.style.background =
        `linear-gradient(90deg, ${prev} 0%, ${cur} 15%, ${cur} 85%, ${next} 100%)`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef]);

  return <div ref={ref} className="wheel-topbar" aria-hidden="true" />;
}
