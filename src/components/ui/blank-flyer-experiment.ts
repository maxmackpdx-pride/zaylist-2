/** Temporary blank-paper experiment. Remove the call in build-cloth.mjs to restore.
 * Original markup is also saved in experiments/flyer-wall-blank/original-wall.html.
 */
export function blankFlyerExperiment(root: HTMLElement) {
  const snapshots = new Map<
    HTMLElement,
    {
      content: HTMLTemplateElement;
      aspect: string;
      role: string | null;
      label: string | null;
      tab: string | null;
    }
  >();
  const selector = ".fx-poster, .fx-blank";
  function strip() {
    root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (snapshots.has(el)) return;
      const content = document.createElement("template");
      const aspect = el.style.aspectRatio;
      const width = el.offsetWidth,
        height = el.offsetHeight;
      // Empty sheets keep the space their original flyer occupied.
      if (width && height) el.style.aspectRatio = width + " / " + height;
      const snapshot = {
        content,
        aspect,
        role: el.getAttribute("role"),
        label: el.getAttribute("aria-label"),
        tab: el.getAttribute("tabindex"),
      };
      while (el.firstChild) content.content.append(el.firstChild);
      content.dataset.flyerContentBackup = "";
      el.append(content);
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", "Blank flyer for cloth experiment");
      el.setAttribute("tabindex", "-1");
      snapshots.set(el, snapshot);
    });
  }
  const stopAction = (event: Event) => {
    if ((event.target as Element).closest(selector)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };
  strip();
  const observer = new MutationObserver(strip);
  observer.observe(root, { childList: true, subtree: true });
  root.addEventListener("click", stopAction, true);
  return () => {
    observer.disconnect();
    root.removeEventListener("click", stopAction, true);
    snapshots.forEach((saved, el) => {
      saved.content.remove();
      el.append(saved.content.content);
      el.style.aspectRatio = saved.aspect;
      for (const [name, value] of [
        ["role", saved.role],
        ["aria-label", saved.label],
        ["tabindex", saved.tab],
      ]) {
        if (value === null) el.removeAttribute(name!);
        else el.setAttribute(name!, value!);
      }
    });
  };
}
