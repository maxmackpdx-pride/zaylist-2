import SectionMark from "../components/SectionMark";
import { useEffect, useRef } from "react";
import type { WorldKey } from "../store";

type HeroKey = WorldKey | "home" | "notifications" | "you";

export function DrawerHero({ view, title, onBack }: {
  view: HeroKey;
  title: string;
  onBack?: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = root.current;
    const scroller = hero?.parentElement;
    if (!hero || !scroller) return;
    let height = hero.offsetHeight;
    const update = () => {
      const progress = Math.min(1, Math.max(0, scroller.scrollTop / Math.max(1, height)));
      hero.style.setProperty("--hero-blur", (progress * 12).toFixed(1) + "px");
      hero.style.setProperty("--hero-opacity", String(1 - progress * 0.78));
    };
    const observer = new ResizeObserver(() => {height = hero.offsetHeight; update();});
    observer.observe(hero);
    update();
    scroller.addEventListener("scroll", update, {passive:true});
    return () => { observer.disconnect(); scroller.removeEventListener("scroll", update); };
  }, [view]);
  const file = view === "outzide" ? "outzide-art/silver-falls-summer-day-640.webp" : "drawer-heroes/" + view + ".webp";
  return <header ref={root} className="drawer-hero" data-view={view}>
    <img src={import.meta.env.BASE_URL + file} alt="" className="drawer-hero-image"/>
    {onBack && <button className="drawer-hero-back" aria-label="Back to drawer" onClick={onBack}>‹</button>}
    {view !== "home" && <h2 className="display"><SectionMark name={view} label={title}/></h2>}
  </header>;
}
