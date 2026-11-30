import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { api } from "./api";

export type WorldKey = "placez" | "afterz" | "outzide" | "ridez" | "houz" | "zaydark";
export type HubName = "scenez" | "mizzed" | "hub" | "needz" | "glitz";
/* The full-screen You pages, opened from the drawer's YOU menu via
   nav.openYou and rendered by App as src/you/YouOverlay. The page state
   itself (youPage) lives in App; Nav carries only the verbs. */
export type YouPage = "edit-profile" | "settings" | "schedule" | "hearts" | "posts";

/* The unified dock's positions, low to high: peek = apps tucked,
   apps = apps visible (the start state), rest = drawer open at the
   brief's depth, full = drawer open tall (card-open). */
export type Detent = "peek" | "apps" | "rest" | "full";

export interface Nav {
  goHome(): void;
  goWorld(w: WorldKey): void;
  openHub(h: HubName): void;
  closeHub(): void;
  openFlyerWall(): void;
  closeFlyerWall(): void;
  openSearch(): void;
  closeSearch(): void;
  openAbout(): void;
  closeAbout(): void;
  openDestination(id: string): void;
  openPlace(id: number): void;
  openEvent(id: number): void;
  openYou(page: YouPage): void;
  closeYou(): void;
  setDetent(d: Detent): void;
}

interface Store {
  hearts: Set<string>; // "kind:refId"
  toggleHeart(kind: string, refId: string | number): Promise<void>;
  rsvps: Set<number>;
  toggleRsvp(id: number): Promise<void>;
  toastMsg: string | null;
  toast(msg: string): void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hearts, setHearts] = useState<Set<string>>(new Set());
  const [rsvps, setRsvps] = useState<Set<number>>(new Set());
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    api.state().then((s) => {
      setHearts(new Set(s.hearts.map((h) => `${h.kind}:${h.ref_id}`)));
      setRsvps(new Set(s.rsvps));
    }).catch(() => {});
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const toggleHeart = useCallback(async (kind: string, refId: string | number) => {
    const key = `${kind}:${refId}`;
    setHearts((prev) => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n; });
    try { await api.heart(kind, refId); } catch { /* optimistic UI stands in sandbox */ }
  }, []);

  const toggleRsvp = useCallback(async (id: number) => {
    setRsvps((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    try { await api.rsvp(id); } catch { /* optimistic */ }
  }, []);

  return <Ctx.Provider value={{ hearts, toggleHeart, rsvps, toggleRsvp, toastMsg, toast }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("store missing");
  return s;
}
