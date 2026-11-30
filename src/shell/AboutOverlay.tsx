import ProjectLinks from "../components/ProjectLinks";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import type { Nav } from "../store";
// About: production's About page (site-live client/src/pages/About.tsx,
// routes /about + /aboutz — "From Portland's first community Pride Guide
// to the product and system roadmap behind Zaylist") ported as a
// full-screen overlay, rendered the way production renders it: a shadow
// root holding the roadmap stylesheet + fragment, with production's own
// mount runtime reorganizing the chapters into phases. The stylesheet
// and fragment in ./about/ are verbatim copies; the runtime carries two
// documented sandbox cuts (no analytics fetch, no auth redirect — see
// its header). The roadmap loads its bundled source-relative artwork on
// demand. Externally hosted source images retain their original URLs.
// The fragment's quick-nav "Hub"
// link (/dashboard) routes to the sandbox's Hub overlay instead of
// navigating the page away; its external links (Tucker's profile,
// contact, resume on zaylist.com) stay as production wrote them, and the contact controls take people to the official contact page.

export default function AboutOverlay({ nav }: { nav: Nav }) {
  const hostRef = useRef<HTMLDivElement>(null);

  const [attempt,setAttempt]=useState(0);
  const [failed,setFailed]=useState(false);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let active = true;
    let dispose: undefined | (() => void);
    setFailed(false);
    import("./about/mountRoadmap").then(({mountRoadmap}) => {
      if (active) dispose = mountRoadmap(host, nav);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
      dispose?.();
    };
  }, [nav,attempt]);

  return (
    <div className="overlay" role="dialog" aria-label="About">
      <header
        className="overlay-header"
        style={{ "--overlay-accent": "var(--ink)" } as CSSProperties}
      >
        <span className="overlay-title display">About</span>
        <button
          type="button"
          className="overlay-close"
          onClick={nav.closeAbout}
          aria-label="Close About"
        >
          ✕
        </button>
      </header>
      <div className="overlay-body about-overlay-body">
        <div ref={hostRef} className="about-roadmap-host" />
        {failed && <p role="alert">Couldn’t load the roadmap. <button type="button" className="btn-word" onClick={()=>setAttempt(n=>n+1)}>Retry</button></p>}
        <ProjectLinks />
      </div>
    </div>
  );
}
