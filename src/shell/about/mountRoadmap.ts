import type { Nav } from "../../store";
import roadmapCss from "./AboutRoadmap.css?raw";
import roadmapMarkup from "./about-roadmap.fragment.html?raw";
import { mountAboutRoadmap } from "./AboutRoadmapRuntime";

export function mountRoadmap(host:HTMLElement, nav:Nav) {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  const fragment = document.createElement("template");
  fragment.innerHTML = `<style>${roadmapCss}</style><div class="about-roadmap-page">${roadmapMarkup}</div>`;
  for (const image of fragment.content.querySelectorAll<HTMLImageElement>('img[src^="/"]')) {
    const path = image.getAttribute("src")!;
    image.src = import.meta.env.BASE_URL + path.slice(1);
    image.loading = "lazy";
  }
  shadow.replaceChildren(fragment.content);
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
}
