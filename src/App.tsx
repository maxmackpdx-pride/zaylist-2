import { useOverlayFocus } from "./shell/useOverlayFocus";
import SectionMark from "./components/SectionMark";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import WorldMap from "./components/WorldMap";
import MemberProfileOverlay from "./you/MemberProfileOverlay";
import AccountDialog from "./you/AccountDialog";
import { useInbox } from "./inbox/Inbox";
import { useStore, type Detent, type HubName, type Nav, type WorldKey, type YouPage } from "./store";
import Worldmark from "./shell/Worldmark";
import WheelDock from "./shell/WheelDock";
import { useAccount } from "./you/account";
import type { KeyLensHandle } from "./shell/keyLens";
import { InboxStatus, YouMenu, type NotifRow, type NotifTarget } from "./shell/Drawer";
import Home from "./shell/Home";
import AboutOverlay from "./shell/AboutOverlay";
import Search from "./shell/Search";
import HubOverlay from "./shell/Hubs";
import Placez from "./worlds/Placez";
import Outzide from "./worlds/Outzide";
import Afterz from "./worlds/Afterz";
import Ridez from "./worlds/Ridez";
import Houz from "./worlds/Houz";
import ZayDark from "./worlds/ZayDark";
import FlyerWall from "./worlds/FlyerWall";
import Mizzed from "./mizzed/Mizzed";
import YouOverlay from "./you/YouOverlay";
import { applyCalmMode, getSettings } from "./you/youApi";
import "./shell/shell.css";

const HUB_ACCENTS: Record<HubName, string> = {
  scenez: "var(--red)",
  mizzed: "var(--magenta)",
  hub: "var(--cyan)",
  needz: "var(--acid-green)",
  glitz: "var(--acid-yellow)",
};

type Overlay = "flyerwall" | "search" | "about" | null;
type DrawerTab = "world" | "notifications" | "you";

export default function App() {
  const phoneRef = useRef<HTMLDivElement>(null);
  useOverlayFocus(phoneRef);
  const { toastMsg } = useStore();
  const [screen, setScreen] = useState<"home" | WorldKey>("home");
  const [hub, setHub] = useState<HubName | null>(null);
  const [youPage, setYouPage] = useState<YouPage | null>(null);
  // Apply a saved Calm Mode from cold start (the Settings page owns the toggle).
  useEffect(() => {
    getSettings()
      .then((s) => applyCalmMode(s.calmMode))
      .catch(() => {});
  }, []);
  const [overlay, setOverlay] = useState<Overlay>(null);
  // The unified dock starts in its brief start state: drawer closed,
  // all five apps visible (the "apps" position).
  const [detent, setDetentState] = useState<Detent>("apps");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("world");
  // The gel wheel's stop (shell/WheelDock). App owns it so wheel
  // landings and the shell's own navigation stay in sync both ways.
  const [wheelStop, setWheelStop] = useState("placez");
  const suppressWheelSync = useRef(false);
  // The account drives the home rule: signed out → the globe page,
  // signed in → the Hub. undefined while the session resolves.
  const account = useAccount();
  const accountRef = useRef(account);
  accountRef.current = account;
  const [pendingDest, setPendingDest] = useState<string | null>(null);
  const [pendingBizId, setPendingBizId] = useState<number | null>(null);
  const [pendingEventId, setPendingEventId] = useState<number | null>(null);
  // Inbox deep links: each notification row carries a typed target; tapping
  // it sets the matching pending id and navigates (the pending-id pattern
  // the event/business deep links already use).
  const [pendingMizzedId, setPendingMizzedId] = useState<number | string | null>(null);
  const [pendingRideOfferId, setPendingRideOfferId] = useState<string | null>(null);
  const [pendingHouzId, setPendingHouzId] = useState<number | null>(null);
  const [pendingAfterzId, setPendingAfterzId] = useState<string | null>(null);
  const [pendingPassId,setPendingPassId] = useState<string | null>(null);
  const [pendingMarket, setPendingMarket] = useState<{family:"giftz"|"sellz";id:string|number}|null>(null);
  const [pendingGigId, setPendingGigId] = useState<number | null>(null);
  const [bgMap, setBgMap] = useState<maplibregl.Map | null>(null);
  // Key-lens feed: the dock's glass refracts the ACTUAL map. Two feeds:
  // a LIVE one — every map render event hands the lens the map canvas
  // itself, uploaded inside that event (the documented snapshot
  // window), so while the camera moves the glass refracts the frame
  // just drawn — and the settled snapshot below (moveend capture, the
  // canvas's display filter baked in), which retakes the texture when
  // the camera comes to rest. The snapshot is viewport-sized, so the
  // lens texture stays registered to the viewport either way.
  const [lensImage, setLensImage] = useState<HTMLImageElement | null>(null);
  const lensCapPending = useRef(false);
  const lensApiRef = useRef<KeyLensHandle | null>(null);
  useEffect(() => {
    setLensImage(null);
    if (!bgMap || screen === "home") return;
    let alive = true;
    let objectUrl: string | null = null;
    const capture = () => {
      if (lensCapPending.current) return;
      lensCapPending.current = true;
      bgMap.once("render", () => {
        lensCapPending.current = false;
        if (!alive) return;
        try {
          const src = bgMap.getCanvas();
          const c = document.createElement("canvas");
          c.width = src.width;
          c.height = src.height;
          const ctx = c.getContext("2d");
          if (!ctx) return;
          ctx.filter = src.style.filter || "none";
          ctx.drawImage(src, 0, 0);
          ctx.filter = "none";
          c.toBlob((b) => {
            if (!b || !alive) return;
            const url = URL.createObjectURL(b);
            const img = new Image();
            img.onload = () => {
              if (!alive) {
                URL.revokeObjectURL(url);
                return;
              }
              if (objectUrl) URL.revokeObjectURL(objectUrl);
              objectUrl = url;
              setLensImage(img);
            };
            img.src = url;
          }, "image/png");
        } catch {
          /* best-effort: the lens falls back to its dark backdrop */
        }
      });
      bgMap.triggerRepaint();
    };
    // Live feed: MapLibre fires "render" after every frame it draws —
    // during a pan that is every animation frame. Handing the canvas
    // over inside the event lets the lens upload the fresh frame while
    // its drawing buffer is still readable, so the chrome glass tracks
    // the moving map instead of the last moveend snapshot.
    const feedLive = () => {
      const api = lensApiRef.current;
      if (!api) return;
      try { api.setLiveCanvas(bgMap.getCanvas()); } catch { /* best-effort */ }
    };
    bgMap.on("render", feedLive);
    bgMap.on("moveend", capture);
    capture();
    return () => {
      alive = false;
      lensCapPending.current = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      bgMap.off("render", feedLive);
      bgMap.off("moveend", capture);
      lensApiRef.current?.setLiveCanvas(null);
    };
  }, [bgMap, screen]);

  const inbox = useInbox();
  const [notifRead, setNotifRead] = useState(false);

  const nav: Nav = useMemo(
    () => ({
      goHome() {
        setScreen("home");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
        // Home's dock rests at the apps position, on its HOME tab.
        setDetentState("apps");
        setDrawerTab("world");
        // Home rule: signed in → the Hub is home; signed out → the
        // globe page (screen "home" above) with the wheel at Placez.
        if (accountRef.current) {
          setHub("hub");
          setWheelStop("hub");
        } else {
          setWheelStop("placez");
        }
      },
      goWorld(w: WorldKey) {
        setScreen(w);
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openHub(h: HubName) {
        setHub(h);
        setYouPage(null);
        setOverlay(null);
      },
      closeHub() {
        setHub(null);
      },
      openFlyerWall() {
        setOverlay("flyerwall");
      },
      closeFlyerWall() {
        setOverlay((o) => (o === "flyerwall" ? null : o));
      },
      openSearch() {
        setOverlay("search");
      },
      closeSearch() {
        setOverlay((o) => (o === "search" ? null : o));
      },
      openAbout() {
        setOverlay("about");
      },
      closeAbout() {
        setOverlay((o) => (o === "about" ? null : o));
      },
      openDestination(id: string) {
        setPendingDest(id);
        setScreen("outzide");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openPlace(id: number) {
        setPendingBizId(id);
        setScreen("placez");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openPass(id: number) {
        setPendingPassId(String(id));
        setOverlay(null);
        setYouPage(null);
        setHub("hub");
      },
      openEvent(id: number) {
        setPendingEventId(id);
        setScreen("placez");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openYou(p: YouPage) {
        setYouPage(p);
      },
      closeYou() {
        setYouPage(null);
      },
      setDetent(d: Detent) {
        setDetentState(d);
      },
    }),
    []
  );

  // A wheel landing becomes shell navigation. Gigz has no shell
  // surface of its own — gigs live in Placez — so its stop lands there
  // while the wheel itself stays on Gigz.
  const landStop = (key: string) => {
    suppressWheelSync.current = true;
    setWheelStop(key);
    if (key === "gigz") {
      nav.goWorld("placez");
    } else if (key === "placez" || key === "afterz" || key === "outzide" || key === "ridez" || key === "houz" || key === "zaydark") {
      nav.goWorld(key as WorldKey);
    } else {
      nav.openHub(key as HubName);
    }
  };

  // The reverse direction: shell navigation that did NOT come from the
  // wheel (deep links, notification targets, hub close buttons) moves
  // the wheel to the stop the shell is actually showing. A landing's
  // own navigation is suppressed exactly once (the clear effect below
  // runs after every commit, so the flag can never go stale).
  const shellStop = hub ?? (screen === "home" ? null : screen);
  useEffect(() => {
    if (!shellStop || shellStop === wheelStop) return;
    if (suppressWheelSync.current) return;
    setWheelStop(shellStop);
  }, [shellStop, wheelStop]);
  useEffect(() => {
    suppressWheelSync.current = false;
  });

  // Initial landing, once the session resolves: signed in → home is
  // the Hub; signed out stays on the globe.
  const homeInitRef = useRef(false);
  useEffect(() => {
    if (homeInitRef.current || account === undefined) return;
    homeInitRef.current = true;
    if (account) {
      setHub("hub");
      setWheelStop("hub");
    }
  }, [account]);

  useEffect(()=>{
    const openLink=()=>{
      const url = new URL(window.location.href);
      if (/^#invite=[A-Za-z0-9_-]{43}$/.test(url.hash)) { nav.openHub("hub"); return; }
      const params=url.searchParams;
      const eventId=Number(params.get("event"));
      if(params.has("event") && Number.isSafeInteger(eventId) && eventId!==0) nav.openEvent(eventId);
      else if(params.get("open")==="events") nav.openFlyerWall();
      else if(params.get("open")==="inbox") {setDetentState("rest");setDrawerTab("notifications");}
    };
    openLink();
    window.addEventListener("hashchange", openLink);
    return () => window.removeEventListener("hashchange", openLink);
  },[nav]);

  const clearPendingDest = useMemo(() => () => setPendingDest(null), []);
  const clearPendingBiz = useMemo(() => () => setPendingBizId(null), []);
  const clearPendingEvent = useMemo(() => () => setPendingEventId(null), []);
  const clearPendingMizzed = useMemo(() => () => setPendingMizzedId(null), []);
  const clearPendingRideOffer = useMemo(() => () => setPendingRideOfferId(null), []);
  const clearPendingHouz = useMemo(() => () => setPendingHouzId(null), []);
  const clearPendingGig = useMemo(() => () => setPendingGigId(null), []);

  // Resolve a notification's typed target into its landing. Every kind
  // lands on the real object it concerns; opening a row marks the inbox
  // read (the same badge behavior as opening the tab).
  const openNotifTarget = (t: NotifTarget) => {
    setNotifRead(true);
    if (t.kind === "mizzed") {
      setPendingMizzedId(t.refId);
      nav.openHub("mizzed");
    } else if (t.kind === "ride") {
      setPendingRideOfferId(String(t.refId));
      nav.goWorld("ridez");
    } else if (t.kind === "house") {
      setPendingHouzId(Number(t.refId));
      nav.goWorld("houz");
    } else if (t.kind === "pass") {
      nav.openHub("hub");
      setPendingPassId(String(t.refId));
    } else if (t.kind === "afterz") {
      nav.goWorld("afterz");
      setPendingAfterzId(String(t.refId));
    } else if (t.kind === "zaydark") {
      nav.goWorld("zaydark");
    } else if (t.kind === "giftz" || t.kind === "sellz") {
      setPendingMarket({family:t.kind,id:t.refId});
      nav.openHub("glitz");
    } else if (t.kind === "gig") {
      setPendingGigId(Number(t.refId));
      nav.goWorld("placez");
    }
  };

  // Sample rows, but every target is a real object in the data the app
  // loads: the seeded Mizzed post at Rooster Rock, Ridez's standing
  // incoming offer, the Sunnyside housing listing, and the Zaylist gig
  // posting in Services & Shops.
  const notifications: NotifRow[] = import.meta.env.VITE_PREVIEW ? [
    {
      id: "mizzed-reply",
      title: "Mizzed reply",
      sub: "New reply on your post · Rooster Rock",
      target: { kind: "mizzed", refId: 1 },
      onTap: () => openNotifTarget({ kind: "mizzed", refId: 1 }),
    },
    {
      id: "ride-offer",
      title: "Ride offer",
      sub: "Alex offered you a ride · Going",
      target: { kind: "ride", refId: "offer-alex" },
      onTap: () => openNotifTarget({ kind: "ride", refId: "offer-alex" }),
    },
    {
      id: "house-chat",
      title: "House chat",
      sub: "New message in the Sunnyside thread",
      target: { kind: "house", refId: 1 },
      onTap: () => openNotifTarget({ kind: "house", refId: 1 }),
    },
    {
      id: "gig-reply",
      title: "Gig reply",
      sub: "New reply · Site Admins Needed: Zaylist",
      target: { kind: "gig", refId: 5 },
      onTap: () => openNotifTarget({ kind: "gig", refId: 5 }),
    },
  ] : inbox.rows.map(n => ({id:String(n.id), title:n.title, sub:n.sub, unread:!n.seen,
    target:{kind:n.kind,refId:n.refId}, onTap:()=>openNotifTarget({kind:n.kind,refId:n.refId})}));
  const badge = import.meta.env.VITE_PREVIEW ? (notifRead ? 0 : notifications.length) : inbox.unread;

  const overlayOpen = hub !== null || overlay !== null || youPage !== null;
  const activeWorld = screen === "home" ? null : screen;

  const pickTab = (t: DrawerTab) => {
    setDrawerTab(t);
    if (t === "notifications") setNotifRead(true);
  };

  // The dock's bell / inbox buttons: open the Notifications view in
  // place (the build's standing behavior for the inbox disc), raising
  // the dock to the open position when it is tucked or at apps.
  const worldInbox = () => {
    pickTab("notifications");
    setDetentState((d) => (d === "peek" || d === "apps" ? "rest" : d));
  };

  // Home's dock: the bell (or the Notifications tab) raises it to rest;
  // returning to the HOME tab restores the apps position. The badge
  // count is the notifications list itself, so it can never drift from
  // the queue.
  const homeTab = (t: DrawerTab) => {
    setDrawerTab(t);
    if (t === "notifications") {
      setNotifRead(true);
      setDetentState("rest");
    } else if (t === "you") {
      setDetentState("rest");
    } else {
      setDetentState("apps");
    }
  };

  // The avatar tap, in any sheet: raise to rest on the YOU view.
  const openYouView = () => {
    setDrawerTab("you");
    setDetentState("rest");
  };

  useEffect(()=>{
    function escape(event:KeyboardEvent){
      if(event.key!=="Escape"||event.defaultPrevented||document.querySelector("dialog[open]"))return;
      if(youPage) nav.closeYou();
      else if(overlay) setOverlay(null);
      else if(hub) nav.closeHub();
    }
    document.addEventListener("keydown",escape);
    return ()=>document.removeEventListener("keydown",escape);
  },[nav,youPage,overlay,hub]);
  const youMenu = <YouMenu nav={nav} />;

  return (
    <InboxStatus.Provider value={inbox.state}><div ref={phoneRef} className="phone">
      {/* Map behind everything on world screens; home hides it behind the globe. */}
      {screen !== "home" && (
        <div className="map-wrap">
          <WorldMap key={screen === "zaydark" ? "private" : "public"} world={screen} nav={nav} onReady={setBgMap}
            onBoard={(kind,refId)=>openNotifTarget({kind,refId})} />
        </div>
      )}
      {screen !== "home" && <div className="map-top-scrim" aria-hidden="true" />}

      <Worldmark
        variant={screen === "home" ? "home" : "world"}
        hidden={overlayOpen}
        onTap={nav.goHome}
      />

      <div className="sandbox-chip mono" aria-hidden="true">
        {import.meta.env.VITE_PREVIEW ? "SANDBOX · PREVIEW" : "SANDBOX"}
      </div>

      {/* Search lives in the dock's lip now (the brief's top shortcuts).
          Home's top bar is gone entirely (Tucker, Nov 29, 2026): only
          the worldmark stays at the top — Home, About, Search and the
          avatar all live in the top of the drawer. */}

      {screen === "home" && (
        <Home nav={nav} sheetEngaged={drawerTab !== "world" || detent !== "apps"} />
      )}

      {/* The shell's drawer: the gel wheel is its navigation now
          (shell/WheelDock.tsx), wired to the same plumbing the old
          dock used — the inbox context and its badge, the You view,
          the key-lens feed, the detent ladder. On Home its reveal
          carries the home note; on worlds it carries the active world. */}
      {(screen === "home" || activeWorld) && (
        <WheelDock
          stop={wheelStop}
          onLand={landStop}
          onHome={nav.goHome}
          onSearch={nav.openSearch}
          onAbout={nav.openAbout}
          detent={detent}
          onDetent={(d) => setDetentState(d)}
          tab={drawerTab}
          badge={badge}
          onInbox={() => (screen === "home" ? homeTab("notifications") : worldInbox())}
          notifications={notifications}
          onYou={openYouView}
          youMenu={youMenu}
          lensImage={lensImage}
          lensHandleRef={lensApiRef}
          overlayOpen={overlayOpen}
          showHero={screen !== "home"}
        >
          {screen === "home" ? (
            <p className="home-sheet-note">The worlds wait on the slider below.</p>
          ) : (
            <>
              <div style={{ display: screen === "placez" ? "block" : "none" }}>
                <Placez
                  nav={nav}
                  active={screen === "placez"}
                  pendingBizId={pendingBizId}
                  pendingEventId={pendingEventId}
                  pendingGigId={pendingGigId}
                  clearPendingBiz={clearPendingBiz}
                  clearPendingEvent={clearPendingEvent}
                  clearPendingGig={clearPendingGig}
                />
              </div>
              <div style={{ display: screen === "afterz" ? "block" : "none" }}>
                <Afterz nav={nav} active={screen === "afterz"} pendingRoomId={pendingAfterzId} clearPendingRoom={()=>setPendingAfterzId(null)} />
              </div>
              <div style={{ display: screen === "outzide" ? "block" : "none" }}>
                <Outzide
                  nav={nav}
                  active={screen === "outzide"}
                  pendingDest={pendingDest}
                  clearPendingDest={clearPendingDest}
                />
              </div>
              <div style={{ display: screen === "ridez" ? "block" : "none" }}>
                <Ridez
                  nav={nav}
                  active={screen === "ridez"}
                  pendingOfferId={pendingRideOfferId}
                  clearPendingOffer={clearPendingRideOffer}
                />
              </div>
              <div style={{ display: screen === "houz" ? "block" : "none" }}>
                <Houz
                  nav={nav}
                  active={screen === "houz"}
                  pendingHouzId={pendingHouzId}
                  clearPendingHouz={clearPendingHouz}
                />
              </div>
              <div style={{ display: screen === "zaydark" ? "block" : "none" }}>
                <ZayDark nav={nav} active={screen === "zaydark"} />
              </div>
            </>
          )}
        </WheelDock>
      )}

      {hub && hub !== "mizzed" && (
        <HubOverlay
          hub={hub}
          pendingMarket={pendingMarket} clearPendingMarket={()=>setPendingMarket(null)}
          pendingPassId={pendingPassId} clearPendingPass={()=>setPendingPassId(null)}
          nav={nav}
          badge={badge}
          notifications={notifications}
          onInboxSeen={() => setNotifRead(true)}
        />
      )}

      {hub === "mizzed" && (
        <div className="overlay" role="dialog" aria-label="Mizzed">
          <header
            className="overlay-header"
            style={{ "--overlay-accent": HUB_ACCENTS.mizzed } as CSSProperties}
          >
            <span className="overlay-title display"><SectionMark name="mizzed" label="Mizzed" /></span>
            <button type="button" className="overlay-close" onClick={nav.closeHub} aria-label="Close Mizzed">
              ✕
            </button>
          </header>
          <div className="overlay-body">
            <Mizzed nav={nav} pendingPostId={pendingMizzedId} clearPendingPost={clearPendingMizzed} />
          </div>
        </div>
      )}

      {overlay === "flyerwall" && (
        <div className="overlay" role="dialog" aria-label="Flyer Wall">
          <header
            className="overlay-header"
            style={{ "--overlay-accent": "var(--ink)" } as CSSProperties}
          >
            <span className="overlay-title display"><SectionMark name="flyerwall" label="Flyer Wall" /></span>
            <button type="button" className="overlay-close" onClick={nav.closeFlyerWall} aria-label="Close Flyer Wall">
              ✕
            </button>
          </header>
          <div className="overlay-body">
            <FlyerWall nav={nav} />
          </div>
        </div>
      )}

      {overlay === "search" && <Search nav={nav} />}

      {overlay === "about" && <AboutOverlay nav={nav} />}

      {youPage && (
        <YouOverlay page={youPage} onClose={nav.closeYou} onNavigate={nav.openYou} nav={nav} />
      )}

      <MemberProfileOverlay />
      <AccountDialog />
      {toastMsg && (
        <div className="shell-toast" role="status">
          {toastMsg}
        </div>
      )}
    </div></InboxStatus.Provider>
  );
}
