import type { Nav } from "../store";
import AboutRedesign from "./about-redesign/AboutRedesign";

// The information button's About overlay now carries the finished About
// drawer redesign (ported by copy from the Muse space build, see
// about-redesign/). It replaces the old tabbed roadmap overlay: the
// redesign is the About, in full, at its natural height in the drawer
// scroll. The overlay header and close are the drawer's own chrome.
export default function AboutOverlay({ nav }: { nav: Nav }) {
  return (
    <section className="about-panel" aria-label="About Zaylist">
      <header>
        <h2 className="display">About Zaylist</h2>
        <button aria-label="Close About" onClick={nav.closeAbout}>
          ×
        </button>
      </header>
      <AboutRedesign />
    </section>
  );
}
