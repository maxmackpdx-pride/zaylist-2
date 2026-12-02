import { useOverlayFocus } from "./shell/useOverlayFocus";
import { DropInProvider, DropInHost, useDropIns } from "./components/dropins/DropIns";
import { useEffect, useMemo, useRef, useState } from "react";
import WorldMap from "./components/WorldMap";
import MemberProfileOverlay from "./you/MemberProfileOverlay";
import AccountDialog from "./you/AccountDialog";
import { DockInbox, useInbox, type DockChannel } from "./inbox/Inbox";
import { useStore, type Detent, type HubName, type Nav, type WorldKey, type YouPage } from "./store";
import Worldmark from "./shell/Worldmark";
import WheelDock from "./shell/WheelDock";
import { useAccount } from "./you/account";
import { YouMenu, type NotifRow, type NotifTarget } from "./shell/Drawer";
import Home from "./shell/Home";
import AboutOverlay from "./shell/AboutOverlay";
import Search from "./shell/Search";
import HubContent from "./shell/Hubs";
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

type Overlay = "search" | "about" | null;
type DrawerTab = "world" | "you";

export default function App() {
  return <DropInProvider><AppShell /></DropInProvider>;
}
function AppShell() {
  const drop = useDropIns();
  const dropRef = useRef(drop);
  dropRef.current = drop;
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
  const [housingFilter,setHousingFilter] = useState("");
  const [pendingHouzId, setPendingHouzId] = useState<number | null>(null);
  const [pendingAfterzId, setPendingAfterzId] = useState<string | null>(null);
  const [pendingPassId,setPendingPassId] = useState<string | null>(null);
  const [pendingMarket, setPendingMarket] = useState<{family:"giftz"|"sellz";id:string|number}|null>(null);
  const [pendingGigId, setPendingGigId] = useState<number | null>(null);
  const inbox = useInbox();
  const [dockChannel,setDockChannel] = useState<DockChannel|null>(null);
  const [mailThread,setMailThread] = useState<number|null>(null);
  useEffect(() => {
    function reset() { setDockChannel(null); setMailThread(null); }
    window.addEventListener("account-changed", reset);
    return () => window.removeEventListener("account-changed", reset);
  },[]);
  const [notifRead, setNotifRead] = useState(false);

  const nav: Nav = useMemo(
    () => ({
      goHome() {
        dropRef.current.collapse();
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
          setDetentState("rest");
          setWheelStop("hub");
        } else {
          setWheelStop("placez");
        }
      },
      goWorld(w: WorldKey) {
        dropRef.current.collapse();
        setScreen(w);
        setWheelStop(w);
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openGigz() {
        nav.goWorld("placez");
        setWheelStop("gigz");
      },
      openHub(h: HubName) {
        dropRef.current.collapse();
        setHub(h);
        setWheelStop(h);
        setDrawerTab("world");
        setDetentState("rest");
        setYouPage(null);
        setOverlay(null);
      },
      closeHub() {
        setHub(null);
        setScreen("placez");
        setWheelStop("placez");
      },
      openFlyerWall() {
        setOverlay(null);
        dropRef.current.open({id:"flyer-wall", title:"Events · Flyer Wall", content:<FlyerWall nav={nav} />});
      },
      closeFlyerWall() {
        dropRef.current.close("flyer-wall");
      },
      openSearch() {
        dropRef.current.collapse();
        setOverlay("search");
      },
      closeSearch() {
        setOverlay((o) => (o === "search" ? null : o));
      },
      openAbout() {
        dropRef.current.collapse();
        setOverlay("about");
      },
      closeAbout() {
        setOverlay((o) => (o === "about" ? null : o));
      },
      openDestination(id: string) {
        setPendingDest(id);
        setScreen("outzide");
        setWheelStop("outzide");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openPlace(id: number) {
        setPendingBizId(id);
        setScreen("placez");
        setWheelStop("placez");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openPass(id: number) {
        setWheelStop("hub");
        setPendingPassId(String(id));
        setOverlay(null);
        setYouPage(null);
        setHub("hub");
        setDetentState("rest");
        setDrawerTab("world");
      },
      openEvent(id: number) {
        setPendingEventId(id);
        setScreen("placez");
        setWheelStop("placez");
        setDetentState("rest");
        setDrawerTab("world");
        setHub(null);
        setYouPage(null);
        setOverlay(null);
      },
      openYou(p: YouPage) {
        dropRef.current.collapse();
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
    setWheelStop(key);
    setDrawerTab("world");
    setDetentState(d => d === "peek" || d === "apps" ? "rest" : d);
    if (["hub", "scenez", "needz", "glitz", "mizzed"].includes(key)) {
      setHub(key as HubName);
    } else {
      setHub(null);
      setScreen(key === "gigz" ? "placez" : key as WorldKey);
    }
  };

  // Initial landing, once the session resolves: signed in → home is
  // the Hub; signed out stays on the globe.
  const homeInitRef = useRef(false);
  useEffect(() => {
    if (homeInitRef.current || account === undefined) return;
    homeInitRef.current = true;
    const landing = new URL(window.location.href);
    if (account && !landing.searchParams.has("event") && !landing.searchParams.has("open")) {
      setHub("hub");
      setDetentState("rest");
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
      else if(import.meta.env.VITE_PREVIEW && params.get("open")==="yes-coach") nav.openEvent(-311);
      else if(params.get("open")==="our-hauz") nav.goWorld("houz");
      else if(params.get("open")==="events") nav.openFlyerWall();
      else if(params.get("open")==="inbox") {
        const thread = Number(params.get("thread"));
        const valid = Number.isSafeInteger(thread) && thread>0;
        setMailThread(valid ? thread : null);
        setDockChannel(valid ? "mail" : "notifications");
        if (valid) { url.searchParams.delete("thread"); history.replaceState(history.state, "", url); }
      }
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
  const badge = import.meta.env.VITE_PREVIEW ? (notifRead ? 0 : notifications.length) : inbox.unread - inbox.mailUnread;

  const overlayOpen = overlay !== null || youPage !== null || dockChannel !== null || drop.activeId !== null;
  const globeHome = !hub && screen === "home";
  const mapWorld = hub || screen === "home" ? "placez" : screen;


  const resizeDock = useMemo(() => (next: Detent) => {
    if (globeHome && drawerTab === "world" && next !== "peek" && next !== "apps") {
      setScreen("placez");
    }
    setDetentState(next);
  }, [globeHome, drawerTab]);

  function selectDockChannel(channel: DockChannel) {
    nav.closeSearch();
    setDockChannel(channel);
    if (channel === "notifications") setNotifRead(true);
  }
  // The avatar tap, in any sheet: raise to rest on the YOU view.
  const openYouView = () => {
    dropRef.current.collapse();
    setDrawerTab("you");
    setDetentState("rest");
  };

  useEffect(()=>{
    function escape(event:KeyboardEvent){
      if(event.key!=="Escape"||event.defaultPrevented||dropRef.current.activeId||document.querySelector("dialog[open]"))return;
      if(youPage) nav.closeYou();
      else if(overlay) setOverlay(null);
      else if(hub) nav.closeHub();
    }
    document.addEventListener("keydown",escape);
    return ()=>document.removeEventListener("keydown",escape);
  },[nav,youPage,overlay,hub]);
  const youMenu = <YouMenu nav={nav} />;

  return (
    <div ref={phoneRef} className="phone">
      {/* Map behind everything on world screens; home hides it behind the globe. */}
      {!globeHome && (
        <div className="map-wrap">
          <WorldMap key={mapWorld === "zaydark" ? "private" : mapWorld === "houz" ? "houz" : "public"}
            world={mapWorld} nav={nav} housingFilter={housingFilter}
            onBoard={(kind,refId)=>{
              if(kind==="house"){setPendingHouzId(Number(refId));nav.goWorld("houz");}
              else openNotifTarget({kind,refId});
            }} />
        </div>
      )}
      {!globeHome && <div className="map-top-scrim" aria-hidden="true" />}

      <Worldmark
        variant={globeHome ? "home" : "world"}
        hidden={overlayOpen || detent === "full"}
        onTap={nav.goHome}
      />

      <div className="sandbox-chip mono" aria-hidden="true">
        {import.meta.env.VITE_PREVIEW ? "SANDBOX · PREVIEW" : "SANDBOX"}
      </div>

      {globeHome && (
        <Home nav={nav} sheetEngaged={drawerTab !== "world" || detent !== "apps"} />
      )}

        <WheelDock
          stop={wheelStop}
          onLand={landStop}
          onHome={nav.goHome}
          onSearch={overlay === "search" ? nav.closeSearch : nav.openSearch}
          search={overlay === "search" ? <Search nav={nav} /> : null}
          onAbout={nav.openAbout}
          detent={detent}
          onDetent={resizeDock}
          tab={drawerTab}
          badge={badge}
          mailBadge={inbox.mailUnread}
          onNotifications={() => selectDockChannel("notifications")}
          onMail={() => { setMailThread(null); selectDockChannel("mail"); }}
          onYou={() => { nav.closeSearch(); openYouView(); }}
          youMenu={youMenu}
          overlayOpen={overlayOpen}
          showHero={!globeHome}
        >
          {hub === "mizzed" ? (
            <Mizzed nav={nav} pendingPostId={pendingMizzedId} clearPendingPost={clearPendingMizzed} />
          ) : hub ? (
            <HubContent hub={hub} pendingMarket={pendingMarket} clearPendingMarket={() => setPendingMarket(null)}
              pendingPassId={pendingPassId} clearPendingPass={() => setPendingPassId(null)} />
          ) : globeHome ? (
            null
          ) : (
            <>
              <div style={{ display: screen === "placez" ? "block" : "none" }}>
                <Placez
                  nav={nav}
                  gigz={wheelStop === "gigz"}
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
                  filter={housingFilter} onFilter={setHousingFilter}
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

      <DropInHost />
      {dockChannel && <DockInbox channel={dockChannel} inbox={inbox} rows={notifications}
        threadId={mailThread} onSelect={selectDockChannel} onClose={()=>setDockChannel(null)} />}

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
    </div>
  );
}
