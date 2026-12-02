import { Activity, createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./dropins.css";

type Presentation = "grow" | "form" | "float" | "panel" | "flip" | "event" | "place" | "destination";
const directional = (mode: Presentation | undefined) => mode === "event" || mode === "place" || mode === "destination";
export type DropIn = { id: string; title: string; accent?: string; chrome?: "on-art"; content: ReactNode; remember?: boolean; presentation?: Presentation };
type Entry = DropIn & { key: number; opener: HTMLElement | null; slot: DOMRect | null; returnTo: Entry | null };
type API = {
  activeId: string | null;
  expanded: boolean;
  open(card: DropIn): void;
  close(id: string): void;
  collapse(): void;
  clear(): void;
  depart(next: () => void): void;
  leaveRoom(next: () => void): void;
  restoreRoom(room: string | null, session: string | null): void;
};
const Controls = createContext<API | null>(null);
type Surface = {
  card: Entry | null;
  parked: ReadonlyMap<string, Entry>;
  leaving: boolean;
  dismiss(): void;
  finish(): void;
  dirty(): void;
};
const Display = createContext<Surface | null>(null);
export function useDropIns(): API {
  const api = useContext(Controls);
  if (!api) throw new Error("DropInProvider is required.");
  return api;
}

export function DropInProvider({children}: {children: ReactNode}) {
  const [card, setCard] = useState<Entry | null>(null);
  const [leaving, setLeaving] = useState(false);
  const entry = useRef<Entry | null>(null);
  const sequence = useRef(0);
  const owner = useRef<{room: string | null; session: string | null}>({room:null, session:null});
  const parked = useRef(new Map<string, Entry>());
  const [saved, setSaved] = useState<ReadonlyMap<string, Entry>>(parked.current);
  const publishSaved = useCallback(() => setSaved(new Map(parked.current)), []);
  const next = useRef<(() => void) | null>(null);
  const modified = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);
  const install = useCallback((value: Entry | null) => {
    entry.current = value;
    modified.current = false;
    next.current = null;
    setCard(value);
    setLeaving(false);
  }, []);
  const clear = useCallback(() => install(null), [install]);
  useEffect(() => {
    function capture(e: MouseEvent) {
      trigger.current = e.composedPath().find(el => el instanceof HTMLElement && el.matches('button, a[href], [role="button"]')) as HTMLElement || null;
      // Only an action taken by this click can claim its geometry.
      const element = trigger.current;
      setTimeout(() => { if (element === trigger.current) trigger.current = null; }, 0);
    }
    document.addEventListener("click", capture, true);
    function resetSession() {
      parked.current.clear();
      publishSaved();
      clear();
    }
    window.addEventListener("account-changed", resetSession);
    return () => { document.removeEventListener("click", capture, true); window.removeEventListener("account-changed", resetSession); };
  }, [clear, publishSaved]);
  const canDiscard = () => !modified.current || window.confirm("Discard your unsaved changes?");
  const open = useCallback((options: DropIn) => {
    if (entry.current?.id === options.id || !canDiscard()) return;
    const target = trigger.current ?? (document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null);
    const parent = entry.current;
    const nested = !!parent && !!target?.closest(".dropin-host");
    // Moving between events or nearby destinations replaces a sibling card.
    // Moving into a venue, a flyer or a form preserves its originating surface.
    const sibling = nested && directional(options.presentation) && options.presentation === parent.presentation;
    const opener = sibling ? parent.opener : target;
    for (let ancestor = nested ? parent.returnTo : null; ancestor; ancestor = ancestor.returnTo) {
      if (ancestor.id === options.id) { install(ancestor); return; }
    }
    const rect = opener?.getBoundingClientRect();
    install({...options, key: ++sequence.current, opener, slot: sibling ? parent.slot : rect?.width && rect.height ? rect : null,
      returnTo: nested ? (sibling ? parent.returnTo : parent) : null});
  }, [install]);
  const depart = useCallback((action: () => void) => {
    if (!entry.current) { action(); return; }
    if (!next.current && !canDiscard()) return;
    next.current = action;
    setLeaving(true);
  }, []);
  // A room switch can park a browsing card and its path back to the drawer.
  // Forms and offers still use their normal confirmation and dismissal paths.
  const leaveRoom = useCallback((action: () => void) => {
    const active = entry.current;
    const room = owner.current.room;
    let browse = active;
    while (browse && !browse.remember) browse = browse.returnTo;
    if (!room || !browse) { depart(action); return; }
    const keep = browse;
    const park = () => {
      parked.current.set(room, keep);
      publishSaved();
      install(null);
      action();
    };
    if (active === keep) park();
    else depart(park);
  }, [depart, install, publishSaved]);

  const restoreRoom = useCallback((room: string | null, session: string | null) => {
    const previous = owner.current;
    owner.current = {room, session};
    if (previous.session !== session && previous.session !== null) {
      parked.current.clear();
      publishSaved();
      install(null);
      return;
    }
    const stored = room && parked.current.get(room);
    if (!stored || !room) return;
    parked.current.delete(room);
    publishSaved();
    if (!entry.current) install(stored);
  }, [install, publishSaved]);
  const close = useCallback((id: string) => {
    const current = entry.current;
    if (current?.id !== id || next.current) return;
    next.current = () => {
      install(current.returnTo);
      // React reveals the retained parent and clears its inert state on commit.
      requestAnimationFrame(() => {
        const opener = current.opener;
        if (entry.current === current.returnTo && opener?.isConnected && !opener.closest("[inert],[hidden]"))
          opener.focus({preventScroll:true});
      });
    };
    setLeaving(true);
  }, [install]);
  const dismiss = useCallback(() => {
    if (entry.current && canDiscard()) close(entry.current.id);
  }, [close]);
  const collapse = useCallback(() => depart(() => {}), [depart]);
  const finish = useCallback(() => {
    const after = next.current;
    if (!after) return;
    clear();
    after();

  }, [clear]);
  let sheetCard = card;
  while (sheetCard && directional(sheetCard.presentation)) sheetCard = sheetCard.returnTo;
  const expanded = !!sheetCard && (!leaving || sheetCard !== card);
  const api = useMemo(() => ({activeId:card?.id ?? null, expanded, open, close, collapse, clear, depart, leaveRoom, restoreRoom}), [card,expanded,open,close,collapse,clear,depart,leaveRoom,restoreRoom]);
  return <Controls.Provider value={api}><Display.Provider value={{card,parked:saved,leaving,dismiss,finish,dirty:()=>{modified.current=true;}}}>{children}</Display.Provider></Controls.Provider>;
}

function entrance(card: Entry, frame: DOMRect): Keyframe {
  switch (card.presentation) {
    case "event": return {transform:"translateX(106%)"};
    case "place": return {transform:"translateY(-120%)"};
    case "destination": return {transform:"translateY(120%)"};
    case "form": return {transform:"translateX(-106%)"};
    case "float": return {transform:"translateY(16px) scale(.96)",opacity:0};
    case "panel": return {transform:"translateY(-8%)",clipPath:"inset(0 0 100% 0)"};
    case "flip": return {transform:"perspective(900px) rotateY(-90deg)"};
  }
  const slot = card.slot;
  if (!slot || !frame.width || !frame.height) return {opacity:0};
  return {transform:`translate(${slot.left-frame.left}px, ${slot.top-frame.top}px) scale(${slot.width/frame.width}, ${slot.height/frame.height})`};
}

export function DropInHost() {
  const {card,parked,leaving,dismiss,finish,dirty} = useContext(Display)!;
  const frames: {entry: Entry; asleep: boolean}[] = [];
  for (const top of [...parked.values(), card]) {
    const path: Entry[] = [];
    for (let item = top; item; item = item.returnTo) path.unshift(item);
    for (const item of path) frames.push({entry:item, asleep:top !== card});
  }
  return <>
    {card && directional(card.presentation) && <div className="detail-scrim" aria-hidden="true" onClick={dismiss}/>}
    {frames.map(({entry, asleep}) =>
      <Activity key={entry.key} mode={asleep ? "hidden" : "visible"}>
        <DropInFrame card={entry} active={entry === card} leaving={entry === card && leaving}
          dismiss={dismiss} finish={finish} dirty={dirty}/>
      </Activity>)}
  </>;
}

function DropInFrame({card,active,leaving,dismiss,finish,dirty}: Omit<Surface, "card" | "parked"> & {card:Entry; active:boolean}) {
  const host = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const drag = useRef<{x:number;y:number;t:number} | null>(null);
  const headingId = useId();
  const seen = useRef(false);
  useLayoutEffect(() => {
    const el = host.current;
    if (!active || !el) return;
    const rect = el.getBoundingClientRect();
    if (!leaving) {
      if (!seen.current || !document.activeElement?.matches('[role="slider"]')) title.current?.focus({preventScroll:true});
      seen.current = true;
    }
    if (!el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm-mode")) {
      if (leaving) finish();
      return;
    }
    const from = entrance(card, rect);
    const to: Keyframe = {transform:"none",opacity:1,clipPath:"inset(0)"};
    const anim = el.animate(leaving ? [to,card.presentation === "event" ? {transform:"translateX(-112%)"} : from] : [from,to], {
      duration:leaving ? 260 : 360, easing:leaving ? "cubic-bezier(.4,0,.6,1)" : "cubic-bezier(.2,.8,.25,1)",fill:"backwards",
    });
    if (leaving) anim.onfinish = finish;
    return () => anim.cancel();
  }, [card,active,leaving,finish]);
  useEffect(() => {
    if (!active) return;
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape" || document.querySelector("dialog:modal, .overlay[role=dialog], .mz-flip[role=dialog]")) return;
      e.preventDefault(); e.stopImmediatePropagation(); dismiss();
    }
    document.addEventListener("keydown",escape,true);
    return () => document.removeEventListener("keydown",escape,true);
  }, [active,dismiss]);

  const mode = card.presentation ?? "grow";
  return <aside key={card.id} ref={host} hidden={!active} role={active && directional(card.presentation) ? "dialog" : undefined}
    className={(active ? "dropin-host" : "dropin-stored") + (card.chrome === "on-art" ? " event-sheet" : "")}
    data-presentation={mode} aria-label={card.title} style={{"--card-edge":card.accent ?? "var(--ink)"} as CSSProperties}
    onInputCapture={e => { if (mode === "form" && e.target instanceof Element && e.target.matches("input,select,textarea,[contenteditable]")) dirty(); }}
    onChangeCapture={() => { if (mode === "form") dirty(); }}
    onTouchStart={e => {
      if ((mode !== "form" && mode !== "event") || e.touches.length !== 1 || (e.target as Element).closest('input,textarea,select,[contenteditable], [data-no-swipe]')) {drag.current=null;return;}
      drag.current={x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now()};
    }}
    onTouchCancel={() => {drag.current=null;}}
    onTouchEnd={e => {
      const start=drag.current; drag.current=null;
      if (!start || !e.changedTouches.length) return;
      const dx=start.x-e.changedTouches[0].clientX, dy=Math.abs(start.y-e.changedTouches[0].clientY);
      if (dx > dy*1.6 && (dx > Math.max(80,e.currentTarget.clientWidth*.3) || (dx > 48 && dx/(performance.now()-start.t) > .65))) dismiss();
    }}>
    <header className={"dropin-head" + (card.chrome === "on-art" ? " dropin-head--on-art" : "")}>
      <h2 id={headingId} tabIndex={-1} ref={title}>{card.title}</h2>
      <button type="button" onClick={dismiss} aria-label={"Close "+card.title} title="Close">×</button>
    </header>
    <section className={"dropin-body" + (card.chrome === "on-art" ? " dropin-body--event" : "")} aria-labelledby={headingId}>{card.content}</section>
  </aside>;
}
