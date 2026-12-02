// HeroHeader — one shared header box for every world, ported
// faithfully from the clone's hero (drawer-pages-prototype-muse-s-
// solve-clone/index.html: .hero-media / .hero .banner-img CSS and
// heroSrcset / heroPreload / heroFadeTo in the script).
//
// The box (.wheel-hero in wheel.css) is the clone's .hero-media:
// height clamp(168px, 25vh, 200px), background pure black, and the
// banner renders object-fit: contain at object-position 50% 28.6%
// (the clone's buffer balance: top buffer halved, bottom +25%).
// The shared vignette is the clone's .hero-media::after, carried as
// .wheel-hero::after in wheel.css — there is no vignette div.
//
// Crossfade, the clone's heroFadeTo on a SINGLE banner <img> (not a
// stacked pair): the sequence bumps before the already-showing
// check, so a stale pending fade can never swap another world's
// banner in afterwards; on the already-showing path the pending
// timer is cancelled and the banner restored to rest. Otherwise the
// fade waits for the target banner's decode (heroPreload: every
// world's banner is loaded + decoded up front, cached, with a
// 900ms fallback), then the outgoing banner fades out while it
// swells to scale(1.04), the srcset/src swap happens at 190ms, and
// the incoming banner fades in as it settles back to scale(1) —
// the motion rides the CSS transition on .wheel-hero-img
// (opacity .26s ease, transform .5s cubic-bezier(.22,1,.3,1)).
// Under prefers-reduced-motion the swap is instant. Hero assets
// are byte-identical to the clone's; the framing lives in the
// files themselves.

import { useEffect, useRef, useState } from "react";
import { WHEEL_WORLDS, worldIndex } from "./worlds";

interface HeroEntry {
  img: HTMLImageElement;
  decoded: boolean;
  when: Promise<void>;
}

/** The clone's heroSrcset: the two renditions of the same master. */
function heroSrcset(key: string): string {
  const w = WHEEL_WORLDS[worldIndex(key)];
  return `${w.hero660} 660w, ${w.hero} 1320w`;
}

export default function HeroHeader({ worldKey }: { worldKey: string }) {
  // The banner element is driven imperatively, exactly like the
  // clone's bannerImg: React renders the opening world once and
  // heroFadeTo owns every later swap.
  const [initialKey] = useState(worldKey);
  const imgRef = useRef<HTMLImageElement>(null);
  const shownRef = useRef(worldKey);
  const cacheRef = useRef(new Map<string, HeroEntry>());
  const seqRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const aliveRef = useRef(true);

  // The clone's heroPreload: load + decode once, cached, and the
  // preloaded decode is the very rendition the <img> will paint
  // (sizes 100vw, the same srcset pair).
  const heroPreload = (key: string): HeroEntry => {
    const cache = cacheRef.current;
    const hit = cache.get(key);
    if (hit) return hit;
    const w = WHEEL_WORLDS[worldIndex(key)];
    const img = new Image();
    const entry: HeroEntry = { img, decoded: false, when: Promise.resolve() };
    entry.when = new Promise<void>((done) => {
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        entry.decoded = true;
        done();
      };
      img.onload = finish;
      img.onerror = finish;
      img.sizes = "100vw";
      img.srcset = heroSrcset(key);
      img.src = w.hero;
      if (img.decode) img.decode().then(finish, finish);
      window.setTimeout(finish, 900);
    });
    cache.set(key, entry);
    return entry;
  };

  // The clone's heroFadeTo.
  const heroFadeTo = (name: string) => {
    const bannerImg = imgRef.current;
    if (!bannerImg) return;
    const w = WHEEL_WORLDS[worldIndex(name)];
    if (!w) return;
    const seq = ++seqRef.current;
    if (name === shownRef.current) {
      if (timerRef.current) { window.clearTimeout(timerRef.current); timerRef.current = null; }
      bannerImg.style.opacity = "1";
      bannerImg.style.transform = "scale(1)";
      return;
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bannerImg.srcset = heroSrcset(name);
      bannerImg.src = w.hero;
      shownRef.current = name;
      return;
    }
    const begin = () => {
      if (seq !== seqRef.current || !aliveRef.current) return; /* a newer world already won */
      bannerImg.style.opacity = "0";
      bannerImg.style.transform = "scale(1.04)";
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (seq !== seqRef.current || !aliveRef.current) return;
        bannerImg.srcset = heroSrcset(name);
        bannerImg.src = w.hero;
        shownRef.current = name;
        bannerImg.style.opacity = "1";
        bannerImg.style.transform = "scale(1)";
      }, 190);
    };
    const entry = heroPreload(name);
    if (entry.decoded) begin();
    else entry.when.then(begin);
  };
  const fadeRef = useRef(heroFadeTo);
  fadeRef.current = heroFadeTo;

  // Warm the cache: every world's banner loads and decodes before
  // anyone swipes to it (the clone's preload loop).
  useEffect(() => {
    aliveRef.current = true;
    for (const w of WHEEL_WORLDS) heroPreload(w.key);
    return () => {
      aliveRef.current = false;
      seqRef.current += 1;
      if (timerRef.current) { window.clearTimeout(timerRef.current); timerRef.current = null; }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fadeRef.current(worldKey);
  }, [worldKey]);

  const w = WHEEL_WORLDS[worldIndex(initialKey)] ?? WHEEL_WORLDS[0];
  return (
    <div className="wheel-hero" data-world={worldKey} aria-hidden="true">
      {worldKey==="houz" && <div className="hauz-sign">
        <div className="hauz-blueprint" style={{backgroundImage:`url("${WHEEL_WORLDS[worldIndex("houz")].hero}")`}}/>
        <div className="hauz-lettering"><span>Our</span> Haü<i className="hauz-chrome-letter">z</i></div>
      </div>}
      <img
        ref={imgRef}
        className="wheel-hero-img"
        src={w.hero}
        srcSet={heroSrcset(w.key)}
        sizes="100vw"
        alt=""
        draggable={false}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}
