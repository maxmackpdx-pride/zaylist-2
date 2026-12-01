// HeroHeader — one shared header box for every world, same dimensions,
// same vignette fading into OLED black on all edges. The framing itself
// (text height on the shared line slightly above centre, buffers, no
// white lines) is baked into the demo's processed banner assets — the
// port carries those assets, it does not re-frame them.
// Heroes crossfade between swipes, decode-gated: every banner is
// preloaded and decoded up front, and the box is backed in pure black,
// so no change frame can flash an undecoded image.

import { useEffect, useRef, useState } from "react";
import { WHEEL_WORLDS } from "./worlds";
import { TIMING } from "./timing";

export default function HeroHeader({ worldKey }: { worldKey: string }) {
  const [shown, setShown] = useState(worldKey);
  const [fading, setFading] = useState<string | null>(null);
  const alive = useRef(true);

  // Preload + decode all banners once (decode-gated crossfade).
  useEffect(() => {
    alive.current = true;
    for (const w of WHEEL_WORLDS) {
      const img = new Image();
      img.src = w.hero;
      img.decode?.().catch(() => {});
      const small = new Image();
      small.src = w.hero660;
      small.decode?.().catch(() => {});
    }
    return () => { alive.current = false; };
  }, []);

  useEffect(() => {
    if (worldKey === shown) return;
    const img = new Image();
    img.src = WHEEL_WORLDS.find((w) => w.key === worldKey)?.hero ?? "";
    let cancelled = false;
    (img.decode ? img.decode() : Promise.resolve())
      .catch(() => {})
      .then(() => {
        if (cancelled || !alive.current) return;
        setFading(worldKey);
        window.setTimeout(() => {
          if (!alive.current) return;
          setShown(worldKey);
          setFading(null);
        }, TIMING.heroFadeMs);
      });
    return () => { cancelled = true; };
  }, [worldKey, shown]);

  const w = WHEEL_WORLDS.find((x) => x.key === shown)!;
  const f = fading ? WHEEL_WORLDS.find((x) => x.key === fading) : null;
  return (
    <div className="wheel-hero" aria-hidden="true">
      <img className="wheel-hero-img" src={w.hero} srcSet={`${w.hero660} 660w, ${w.hero} 1320w`} sizes="480px" alt="" draggable={false} />
      {f && <img className="wheel-hero-img wheel-hero-in" src={f.hero} srcSet={`${f.hero660} 660w, ${f.hero} 1320w`} sizes="480px" alt="" draggable={false} />}
      <div className="wheel-hero-vignette" />
    </div>
  );
}
