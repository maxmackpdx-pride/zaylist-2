import ProjectLinks from "../components/ProjectLinks";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import type { Nav } from "../store";
import roadmapCss from "./about/AboutRoadmap.css?raw";
import roadmapMarkup from "./about/about-roadmap.fragment.html?raw";
import { mountAboutRoadmap } from "./about/AboutRoadmapRuntime";

// About: production's About page (site-live client/src/pages/About.tsx,
// routes /about + /aboutz — "From Portland's first community Pride Guide
// to the product and system roadmap behind Zaylist") ported as a
// full-screen overlay, rendered the way production renders it: a shadow
// root holding the roadmap stylesheet + fragment, with production's own
// mount runtime reorganizing the chapters into phases. The stylesheet
// and fragment in ./about/ are verbatim copies; the runtime carries two
// documented sandbox cuts (no analytics fetch, no auth redirect — see
// its header). Roadmap images are served from production — the sandbox
// payload is text-only, the same rewrite pattern previewApi uses for
// destination photos and event posters. The fragment's quick-nav "Hub"
// link (/dashboard) routes to the sandbox's Hub overlay instead of
// navigating the page away; its external links (Tucker's profile,
// contact, resume on zaylist.com) stay as production wrote them, and the contact controls take people to the official contact page.
const ASSET_BASE = "https://www.zaylist.com";

export default function AboutOverlay({ nav }: { nav: Nav }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const markup = roadmapMarkup.replaceAll(
      "/about-roadmap/assets/",
      `${ASSET_BASE}/about-roadmap/assets/`,
    );
    shadow.innerHTML = `<style>${roadmapCss}</style><div class="about-roadmap-page">${markup}</div>`;
    const dispose = mountAboutRoadmap(shadow);
    const onClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const link = target.closest?.('a[href="/dashboard"]');
      if (link) {
        event.preventDefault();
        nav.closeAbout();
        nav.openHub("hub");
      }
    };
    shadow.addEventListener("click", onClick);
    return () => {
      shadow.removeEventListener("click", onClick);
      dispose();
      shadow.innerHTML = "";
    };
  }, [nav]);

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
        <ProjectLinks />
      </div>
    </div>
  );
}
