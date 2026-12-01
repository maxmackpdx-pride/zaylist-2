import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, type CSSProperties, type ReactNode } from "react";
import "./dropins.css";

export type DropIn = { id: string; title: string; accent?: string; chrome?: "on-art"; content: ReactNode };
type Entry = DropIn & { opener: HTMLElement | null };
type Stack = { entries: Entry[]; activeId: string | null; limitReached: boolean };
const EMPTY: Stack = { entries: [], activeId: null, limitReached: false };
const MAX_CARDS = 5;
type Action = { type: "open"; entry: Entry } | { type: "focus" | "close"; id: string } | { type: "clear" | "collapse" };
function reduce(stack: Stack, action: Action): Stack {
  switch (action.type) {
    case "clear": return EMPTY;
    case "collapse": return { ...stack, activeId: null, limitReached: false };
    case "open": {
      const remaining = stack.entries.filter(entry => entry.id !== action.entry.id);
      if (remaining.length >= MAX_CARDS) return { ...stack, activeId: stack.entries.at(-1)!.id, limitReached: true };
      return { entries: [...remaining, action.entry], activeId: action.entry.id, limitReached: false };
    }
    case "close": {
      const entries = stack.entries.filter(entry => entry.id !== action.id);
      return { entries, activeId: stack.activeId === action.id ? entries.at(-1)?.id ?? null : stack.activeId, limitReached: false };
    }
    case "focus": {
      const entry = stack.entries.find(item => item.id === action.id);
      if (!entry) return stack;
      return { entries: [...stack.entries.filter(item => item !== entry), entry], activeId: entry.id, limitReached: false };
    }
  }
}
type API = {
  activeId: string | null;
  open(card: DropIn): void;
  close(id: string): void;
  collapse(): void;
  clear(): void;
};
const Controls = createContext<API | null>(null);
const Display = createContext<{ stack: Stack; focus(id: string): void } | null>(null);
export function useDropIns(): API {
  const api = useContext(Controls);
  if (!api) throw new Error("DropInProvider is required.");
  return api;
}
export function DropInProvider({children}: {children: ReactNode}) {
  const [stack, dispatch] = useReducer(reduce, EMPTY);
  const open = useCallback((card: DropIn) => dispatch({ type: "open", entry: {
    ...card, opener: document.activeElement instanceof HTMLElement ? document.activeElement : null
  }}), []);
  const close = useCallback((id: string) => dispatch({type:"close", id}), []);
  const clear = useCallback(() => dispatch({type:"clear"}), []);
  const collapse = useCallback(() => dispatch({type:"collapse"}), []);
  const focus = useCallback((id: string) => dispatch({type:"focus", id}), []);
  useEffect(() => {
    window.addEventListener("account-changed", clear);
    return () => window.removeEventListener("account-changed", clear);
  }, [clear]);
  const api = useMemo(() => ({ activeId: stack.activeId, open, close, collapse, clear }), [stack.activeId, open, close, collapse, clear]);
  return <Controls.Provider value={api}><Display.Provider value={{stack,focus}}>{children}</Display.Provider></Controls.Provider>;
}

export function DropInHost() {
  const { stack, focus } = useContext(Display)!;
  const { close, collapse } = useDropIns();
  const shell = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastActive = useRef<Entry | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const headingId = useId();
  const {entries,activeId} = stack;
  const active = entries.find(card => card.id === activeId);
  useLayoutEffect(() => {
    if (active) {
      if (active.opener?.isConnected && !shell.current?.contains(active.opener)) lastTrigger.current = active.opener;
      if (lastActive.current?.id !== active.id) heading.current?.focus({preventScroll:true});
    } else if (lastActive.current) {
      const trigger = lastTrigger.current;
      if (trigger?.isConnected && trigger.getClientRects().length && !trigger.closest("[inert]")) trigger.focus({preventScroll:true});
      else document.querySelector<HTMLElement>(".wheel-zone")?.focus({preventScroll:true});
    }
    lastActive.current = active ?? null;
  }, [active]);
  useEffect(() => {
    if (!activeId) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || document.querySelector("dialog:modal, .overlay[role=dialog], .mz-flip[role=dialog]")) return;
      event.preventDefault(); event.stopImmediatePropagation(); close(activeId!);
    }
    document.addEventListener("keydown", escape, true);
    return () => document.removeEventListener("keydown", escape, true);
  }, [activeId,close]);
  if (!entries.length) return null;
  return <aside ref={shell} className={'dropin-host' + (active?.chrome === 'on-art' ? ' event-sheet' : '') + (active ? '' : ' is-shelved')} aria-label="Open cards">
    {entries.some(card => card.id !== activeId) && <nav className="dropin-fan" aria-label="Switch open card">
      {entries.filter(card=>card.id !== activeId).map((card,i) => <button key={card.id} type="button"
        style={{"--card-edge":card.accent ?? "var(--ink)", "--tilt":(i%2 ? 1.4 : -1.4)+"deg"} as CSSProperties}
        onClick={()=>focus(card.id)} title={card.title} aria-label={'Switch to '+card.title}>{card.title}</button>)}
    </nav>}
    {stack.limitReached && <p className="dropin-limit" role="status">Five cards are open. Close one to open another.</p>}
    {active && <header className={"dropin-head" + (active.chrome === "on-art" ? " dropin-head--on-art" : "")} style={{"--card-edge":active.accent ?? "var(--ink)"} as CSSProperties}>
      <h2 id={headingId} tabIndex={-1} ref={heading}>{active.title}</h2>
      {(active.chrome !== "on-art" || entries.length>1) && <button type="button" onClick={collapse} aria-label="Minimize open cards" title="Minimize cards">⌄</button>}
      <button type="button" onClick={()=>close(active.id)} aria-label={'Close '+active.title} title="Close card">×</button>
    </header>}
    {entries.map(card=><section key={card.id} className={"dropin-body" + (card.chrome === "on-art" ? " dropin-body--event" : "")} hidden={card.id!==activeId}
      aria-labelledby={card.id===activeId ? headingId : undefined} aria-label={card.id!==activeId ? card.title : undefined} style={{"--card-edge":card.accent ?? "var(--ink)"} as CSSProperties}>{card.content}</section>)}
  </aside>;
}
