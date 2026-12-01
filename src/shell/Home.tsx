import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import type { Nav } from "../store";
import { api } from "../api";
import { PortlandMetroGlobe } from "../components/PortlandMetroGlobe";

// Home: the real production Portland metro globe (PortlandMetroGlobe,
// ported from site-live) as the layer behind the sandbox worldmark, with
// the approved composition around it — the stage is sized so the sphere
// runs full-bleed like production's phone home (see .globe-wrap and
// --home-header-height in shell.css): BETA above the mark, the long
// spectrum seam, the "Not your daddies Craigslist" tagline, a dismissible
// glass welcome pop-up floating centered over the home (a pop-up, not a
// drawer), and the Explore pills peeking out from behind the pop-up's
// bottom edge — they settle at the pop-up's center once it is dismissed.
// Below the tagline sits production's counter bar (Nov 29, 2026): real
// snapshot counts in production's stat-strip style; the globe stage gave
// up ~70px of height to fund it, so the sphere's center rides higher
// (~38% of frame) and the worldmark keeps its production offset above it.
// The globe canvas draws its own Portland marker, river label and floating
// hologram/waypoint tiles, so the old hand-drawn CSS globe (dot field,
// clusters, rim nodes, HTML Portland marker) is gone.
//
// The top bar is production's phone-home row (Tucker, Nov 29, 2026: "On
// top Glow avatar over on right. Home and about top left."): HOME / ABOUT
// glass pills at the left — HOME active with the acid-yellow edge, ABOUT
// opening the ported production About page as a full-screen overlay —
// and at the right the search button (moved here from its top-left spot;
// App still renders it there on world screens). The glow avatar started
// in this bar but moved onto the drawer sheet the same day (Tucker's
// ruling: the avatar sits on top of the drawer) — it lives in the sheet's
// lip now, rendered by Drawer as the shared YouButton.
//
// active/still mirror production's HomeFlight driver: active while the
// globe is on screen and the document is visible; still while the user
// prefers reduced motion. Production also ORs in its calm-mode theme,
// which the sandbox does not have — matchMedia is the sandbox equivalent
// (the global CSS rule in tokens.css cannot stop a canvas on its own).
function usePrefersStillMotion() {
  const [still, setStill] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  return still;
}

export default function Home({
  nav,
  aboutOpen,
  sheetEngaged,
}: {
  nav: Nav;
  aboutOpen: boolean;
  // True once the user engages the Home sheet (raises it, or opens the
  // Notifications / You views): engaging the sheet dismisses the welcome
  // pop-up so it never floats over the sheet's own content.
  sheetEngaged?: boolean;
}) {
  const [welcome, setWelcome] = useState(true);
  useEffect(() => {
    if (sheetEngaged) setWelcome(false);
  }, [sheetEngaged]);
  // Counter bar (production's home stat strip, Tucker, Nov 29, 2026).
  // Both numbers are REAL, counted from the snapshot data the app already
  // loads: EVENTZ = snapshot events starting within the next 7 days
  // (today included), PLACEZ = the businesses/places the API serves.
  // Production's third column (NEW USERS WITHIN 90 DAYS) is a live
  // analytics value — it is not baked into the ported About fragment and
  // the sandbox has no user data — so the column is OMITTED rather than
  // invented. The bar renders only once the counts land (never a fake 0).
  const [counts, setCounts] = useState<{ events: number; placez: number } | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all([api.events(200), api.businesses()])
      .then(([events, businesses]) => {
        if (!live) return;
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const end = new Date(start.getTime() + 7 * 24 * 60 * 60 * 1000);
        const inWindow = events.filter((e) => {
          const t = new Date(e.date_start.replace(" ", "T"));
          return t >= start && t < end;
        }).length;
        setCounts({ events: inWindow, placez: businesses.length });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const explore = () => nav.goWorld("placez");
  const still = usePrefersStillMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;
    let visible = false;
    const sync = () => setActive(visible && !document.hidden);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(element);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="home home-front">
      <div className="home-topbar">
        <div className="home-topbar-left">
          <button
            type="button"
            className="topbar-pill glass topbar-pill-active"
            onClick={nav.goHome}
            aria-current="page"
          >
            Home
          </button>
          <button
            type="button"
            className={`topbar-pill glass${aboutOpen ? " topbar-pill-active" : ""}`}
            onClick={nav.openAbout}
          >
            About
          </button>
        </div>
        <div className="home-topbar-right">
          <button
            type="button"
            className="search-fab glass topbar-search"
            onClick={nav.openSearch}
            aria-label="Search"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="globe-wrap" ref={wrapRef}>
        <PortlandMetroGlobe active={active} still={still} />
        <p className="globe-beta home-front__beta">BETA</p>
        <div className="home-front__flight-credit">
          ©{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            OpenStreetMap contributors
          </a>
          {" · "}
          <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">
            OpenMapTiles
          </a>
        </div>
      </div>
      <hr className="seam home-seam" aria-hidden="true" />
      <p className="home-tagline">Not your daddies Craigslist</p>

      {counts && (
        <div className="home-counters" aria-label="Zaylist right now">
          <div
            className="home-counter"
            style={{ "--counter-color": "var(--cyan)" } as CSSProperties}
          >
            <span className="home-counter-num">{counts.events}</span>
            <span className="home-counter-label">Eventz · Next 7 days</span>
          </div>
          <div
            className="home-counter"
            style={{ "--counter-color": "var(--acid-green)" } as CSSProperties}
          >
            <span className="home-counter-num">{counts.placez}</span>
            <span className="home-counter-label">Placez to back</span>
          </div>
        </div>
      )}

      <div className="home-welcome">
        {welcome && (
          <div
            className="home-popup glass"
            style={{ "--glass-edge": "var(--cyan)" } as CSSProperties}
            role="dialog"
            aria-label="Welcome"
          >
            <button
              type="button"
              className="home-popup-x"
              onClick={() => setWelcome(false)}
              aria-label="Dismiss welcome"
            >
              ✕
            </button>
            <p className="eyebrow">Same home · New name</p>
            <h1 className="display home-popup-title">Welcome to Zaylist</h1>
            <p className="home-popup-body">
              {"Same home, new name — year-round for Portland's LGBTQ+ community. Places, events, scenes, rides and resources, all behind one front door: this page. The worlds wait on the slider below."}
            </p>
          </div>
        )}

        <div className={`home-actions${welcome ? "" : " home-actions-up"}${sheetEngaged ? " home-actions-gone" : ""}`}>
          <button
            type="button"
            className="btn-word"
            style={{ "--btn-edge": "var(--acid-yellow)" } as CSSProperties}
            onClick={explore}
          >
            Explore
          </button>
          <button
            type="button"
            className="btn-word"
            style={{ "--btn-edge": "var(--cyan)" } as CSSProperties}
            onClick={explore}
          >
            Let&rsquo;s go
          </button>
        </div>
      </div>
    </div>
  );
}
