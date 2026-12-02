import { useLayoutEffect, type RefObject } from "react";

const scopeSelector = ".dropin-host[role=dialog], .overlay[role=dialog], .mz-flip[role=dialog]";
const controls = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]';
const usable = (node: HTMLElement) => node.tabIndex >= 0 && !node.closest('[inert],[hidden]') && node.getClientRects().length > 0;

function tabStops(parent: HTMLElement | ShadowRoot): HTMLElement[] {
  // About contains the original production page in an open shadow root.
  const result: HTMLElement[] = [];
  for (const el of parent.querySelectorAll<HTMLElement>('*')) {
    if (el.matches(controls) && usable(el)) result.push(el);
    if (el.shadowRoot) result.push(...tabStops(el.shadowRoot));
  }
  return result;
}

export function useOverlayFocus(rootRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const openers = new WeakMap<HTMLElement, HTMLElement>();
    const managed = new Set<HTMLElement>();
    let active: HTMLElement | null = null;
    let trigger: HTMLElement | null = null;

    const rememberTrigger = (e: MouseEvent) => {
      trigger = e.composedPath().find(el => el instanceof HTMLElement && el.matches(controls)) as HTMLElement || null;
    };
    function update() {
      const next = Array.from(root!.querySelectorAll<HTMLElement>(scopeSelector)).at(-1) ?? null;
      if (next === active) return;
      for (const el of managed) el.inert = false;
      managed.clear();
      if (active) active.removeAttribute("aria-modal");

      const previous = active;
      active = next;
      const returning = previous && !previous.isConnected ? openers.get(previous) : null;
      if (active) {
        const entering = !openers.has(active);
        if (entering && trigger && !active.contains(trigger)) openers.set(active, trigger);
        active.setAttribute("aria-modal", "true");
        // Leave the toast live region and native account dialog under their own
        // accessibility behavior. The browser isolates a showModal() dialog.
        for (let node = active; node !== root; node = node.parentElement!) {
          for (const sibling of node.parentElement!.children) {
            if (!(sibling instanceof HTMLElement) || sibling === node || sibling.inert || sibling.matches('dialog,.shell-toast,.sandbox-chip,.detail-scrim')) continue;
            sibling.inert = true;
            managed.add(sibling);
          }
        }
      }
      trigger = null;
      if (document.querySelector("dialog:modal")) return;
      if (returning && returning.isConnected && usable(returning)) {
        returning.focus({ preventScroll: true });
      } else if (active && !active.contains(document.activeElement)) {
        const first = active.querySelector<HTMLElement>('.overlay-close, [data-modal-close]') ?? tabStops(active)[0];
        first?.focus({ preventScroll: true });
      } else if (!active && previous && document.activeElement === document.body) {
        root!.querySelector<HTMLElement>('.wz-ev-close, .mdock-handle')?.focus({ preventScroll: true });
      }
    }
    const cycle = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.defaultPrevented) return;
      const scope = root.querySelector<HTMLElement>("dialog:modal") ?? active;
      if (!scope) return;
      const stops = tabStops(scope);
      if (!stops.length) return;
      const current = e.composedPath()[0];
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (current === edge || !scope.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    };
    const observer = new MutationObserver(records => {
      if (records.some(record => record.type === "attributes" || [...record.addedNodes, ...record.removedNodes].some(
        node => node instanceof Element && (node.matches(scopeSelector) || node.querySelector(scopeSelector))
      ))) update();
    });
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["role","hidden"] });
    root.addEventListener("click", rememberTrigger, true);
    root.addEventListener("keydown", cycle);
    update();
    return () => {
      observer.disconnect();
      root.removeEventListener("click", rememberTrigger, true);
      root.removeEventListener("keydown", cycle);
      managed.forEach(el => { el.inert = false; });
      active?.removeAttribute("aria-modal");
    };
  }, [rootRef]);
}
