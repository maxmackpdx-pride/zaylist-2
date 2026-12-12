import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";

export function mount(host, titleId, contents) {
  const root = createRoot(host);
  flushSync(() => root.render(
    <article className="gm-detail" aria-labelledby={titleId}
      dangerouslySetInnerHTML={{ __html: contents }} />
  ));
  return () => root.unmount();
}

// Read the final bounds after drawer navigation has restored its scroll position.
// Only the compositor transform changes during playback.
export function expand(card, from) {
  if (!card || !from || !card.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  card.style.animation = "none";
  const to = card.getBoundingClientRect();
  if (!from.width || !from.height || !to.width || !to.height) return;
  const transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  card.animate([
    { transformOrigin: "top left", transform },
    { transformOrigin: "top left", transform: "none" }
  ], { duration: 320, easing: "cubic-bezier(.2,.75,.22,1)" });
}
export { mountOuting } from './input-modal'
