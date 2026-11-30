import { accountRequest } from "../you/account";
import { parsePacificDateTime } from "../shared/pacific";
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
// There is no top bar anymore (Tucker, Nov 29, 2026, later): everything
// it held — HOME / ABOUT pills, the search button, the glow avatar —
// lives in the top of the drawer now (the dock's lip carries Home,
// Search, bell, inbox and the avatar; About sits in the You menu).
// Only the logo stays at the top: the worldmark. The bar this comment
// replaced (HOME / ABOUT pills top-left, search top-right, avatar
// top-right before it moved onto the drawer) is removed, not hidden.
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
  sheetEngaged,
}: {
  nav: Nav;
  // True once the user engages the Home sheet (raises it, or opens the
  // Notifications / You views): engaging the sheet dismisses the welcome
  // pop-up so it never floats over the sheet's own content.
  sheetEngaged?: boolean;
}) {
  const [welcome, setWelcome] = useState(true);
  useEffect(() => {
    if (sheetEngaged) setWelcome(false);
  }, [sheetEngaged]);
  const [counts,setCounts] = useState<{events:number;placez:number}|null>(null);
  const [signups,setSignups] = useState<number|null>(null);
  useEffect(() => {
    let active = true;
    const loadSignups = () => accountRequest<{count:number}>("/api/metrics/signups")
      .then(row=>{if(active) setSignups(row.count);}).catch(()=>{if(active) setSignups(null);});
    if (import.meta.env.VITE_PREVIEW) {
      Promise.all([api.events(200),api.businesses()]).then(([events,places])=>{
        const today = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
        const start = parsePacificDateTime(today);
        const lastDay = new Date(Date.parse(today+"T12:00:00Z")+7*86400000).toISOString().slice(0,10);
        const end = parsePacificDateTime(lastDay);
        if (active && start!==null && end!==null) setCounts({events:events.filter(e=>{const t=parsePacificDateTime(e.date_start);return t!==null && t>=start && t<end;}).length,placez:places.length});
      }).catch(()=>{});
    } else {
      accountRequest<{eventsNext7:number;places:number}>("/api/catalogue/stats").then(row=>{if(active) setCounts({events:row.eventsNext7,placez:row.places});}).catch(()=>{});
      void loadSignups();
      window.addEventListener("account-changed",loadSignups);
    }
    return ()=>{active=false;window.removeEventListener("account-changed",loadSignups);};
  },[]);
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

      {(
        <div className="home-counters" aria-label="Zaylist right now">
          <div
            className="home-counter"
            style={{ "--counter-color": "var(--cyan)" } as CSSProperties}
          >
            <span className="home-counter-num">{counts?.events ?? "—"}</span>
            <span className="home-counter-label">Eventz · Next 7 days</span>
          </div>
          <div
            className="home-counter"
            style={{ "--counter-color": "var(--acid-green)" } as CSSProperties}
          >
            <span className="home-counter-num">{counts?.placez ?? "—"}</span>
            <span className="home-counter-label">Placez to back</span>
          </div>
          {!import.meta.env.VITE_PREVIEW && <div className="home-counter" style={{"--counter-color":"var(--magenta)"} as CSSProperties}>
            <span className="home-counter-num">{signups ?? "—"}</span>
            <span className="home-counter-label">New users within 90 days</span>
          </div>}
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

        <div
          className={`home-actions${welcome ? "" : " home-actions-up"}${sheetEngaged ? " home-actions-gone" : ""}`}
          inert={sheetEngaged}
        >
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
