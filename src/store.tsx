import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { api } from "./api";

export type WorldKey = "placez" | "afterz" | "outzide" | "ridez" | "houz" | "zaydark";
export type HubName = "scenez" | "mizzed" | "hub" | "needz" | "glitz";
/* The full-screen You pages, opened from the drawer's YOU menu via
   nav.openYou and rendered by App as src/you/YouOverlay. The page state
   itself (youPage) lives in App; Nav carries only the verbs. */
export type YouPage = "edit-profile" | "settings" | "schedule" | "hearts" | "posts";

export type Detent = "closed" | "rest" | "tall" | "full";

export interface Nav {
  goHome(): void;
  goWorld(w: WorldKey): void;
  openGigz?(id?:number): void;
  openHub(h: HubName, section?:string): void;
  openInbox?():void;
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
  openPass(id: number): void;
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

async function runRequest(pending: Set<string>, key: string, task: () => Promise<void>) {
  pending.add(key);
  try {
    await task();
  } finally {
    pending.delete(key);
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hearts, setHearts] = useState<Set<string>>(new Set());
  const [rsvps, setRsvps] = useState<Set<number>>(new Set());
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const requests = useRef(new Set<string>());
  const generation = useRef(0);
  useEffect(() => {
    let active=true, sequence=0;
    const refresh = () => {
      sequence += 1;
      const current = sequence;
      api.state().then(s => {
        if(!active || current!==sequence) return;
        setHearts(new Set(s.hearts.map(h => h.kind+":"+h.ref_id)));
        setRsvps(new Set(s.rsvps));
      }).catch(()=>{});
    };
    const accountChanged=()=>{generation.current++;setHearts(new Set());setRsvps(new Set());refresh();};
    refresh(); window.addEventListener("account-changed",accountChanged);
    return () => {active=false;window.removeEventListener("account-changed",accountChanged);};
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const toggleHeart = useCallback(async (kind: string, refId: string | number) => {
    const key = `${kind}:${refId}`;
    if (requests.current.has(key) || (hearts.has(key) && !window.confirm("Remove this heart?"))) return;
    return runRequest(requests.current, key, async () => {
      const current=generation.current;
      const {hearted} = await api.heart(kind,refId);
      if(current!==generation.current)return;
      setHearts(prev=>{const next=new Set(prev); if(hearted) next.add(key); else next.delete(key); return next;});
    }).catch(e => toast((e as Error).message || "Couldn’t save this heart."));
  }, [hearts,toast]);

  const toggleRsvp = useCallback(async (id: number) => {
    const key="rsvp:"+id;
    if(requests.current.has(key) || (rsvps.has(id) && !window.confirm("Cancel this RSVP?"))) return;
    return runRequest(requests.current, key, async () => {
      const current=generation.current;
      const {rsvped}=await api.rsvp(id);
      if(current!==generation.current)return;
      setRsvps(prev=>{const next=new Set(prev); if(rsvped) next.add(id); else next.delete(id); return next;});
    }).catch(e => toast((e as Error).message || "Couldn’t save this RSVP."));
  }, [rsvps,toast]);

  return <Ctx.Provider value={{ hearts, toggleHeart, rsvps, toggleRsvp, toastMsg, toast }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("store missing");
  return s;
}
