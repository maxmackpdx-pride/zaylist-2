import HomeRails from "./shell/HomeRails";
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
import Gigz from "./worlds/Gigz";
import { WHEEL_WORLDS } from "./wheel/worlds";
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
  const [screen, setScreen] = useState<"home" | WorldKey>(import.meta.env.VITE_PREVIEW ? "placez" : "home");
  const [hub, setHub] = useState<HubName | null>(null);
  const [youPage, setYouPage] = useState<YouPage | null>(null);
  // Apply a saved Calm Mode from cold start (the Settings page owns the toggle).
  useEffect(() => {
    getSettings()
      .then((s) => applyCalmMode(s.calmMode))
      .catch(() => {});
  }, []);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [detent, setDetentState] = useState<Detent>(import.meta.env.VITE_PREVIEW ? "rest" : "closed");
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
  const [inboxThreadOpen,setInboxThreadOpen]=useState(false);
  useEffect(()=>{
    const thread=(e:Event)=>setInboxThreadOpen((e as CustomEvent<boolean>).detail===true);
    window.addEventListener("zaylist:inbox-thread",thread);
    return ()=>window.removeEventListener("zaylist:inbox-thread",thread);
  },[]);
  useEffect(() => {
    function reset() { setDockChannel(null); setMailThread(null); }
    window.addEventListener("account-changed", reset);
    return () => window.removeEventListener("account-changed", reset);
  },[]);

  const nav: Nav = useMemo(() => {
    const depart = (next: () => void) => dropRef.current.depart(() => {setDockChannel(null);setInboxThreadOpen(false);next();});
    function world(key: WorldKey | HubName | "gigz") {
      const isHub = ["hub", "scenez", "glitz", "needz", "mizzed"].includes(key);
      setHub(isHub ? key as HubName : null);
      setScreen(isHub || key === "gigz" ? "placez" : key as WorldKey);
      setWheelStop(key);
      setDetentState(key === "mizzed" ? "full" : "rest");
      setDrawerTab("world");
      setOverlay(null);
      setYouPage(null);
    }
    return {
      goHome: () => depart(() => {
        if (accountRef.current) { world("hub"); return; }
        world("placez"); setScreen("home"); setDetentState("closed");
      }),
      goWorld: key => depart(() => world(key)),
      openGigz: () => depart(() => world("gigz")),
      openHub: key => depart(() => world(key)),
      closeHub: () => depart(() => world("placez")),
      openFlyerWall: () => {
        setOverlay(null);
        dropRef.current.open({id:"flyer-wall", title:"Events · Flyer Wall", presentation:"panel", content:<FlyerWall nav={nav}/>});
      },
      closeFlyerWall: () => dropRef.current.close("flyer-wall"),
      openSearch: () => depart(() => setOverlay("search")),
      closeSearch: () => setOverlay(o => o === "search" ? null : o),
      openAbout: () => depart(() => { setDrawerTab("world"); setDetentState("tall"); setOverlay(o => o === "about" ? null : "about"); }),
      closeAbout: () => setOverlay(o => o === "about" ? null : o),
      openDestination: id => depart(() => { world("outzide"); setPendingDest(id); }),
      openPlace: id => depart(() => { world("placez"); setPendingBizId(id); }),
      openPass: id => depart(() => { world("hub"); setPendingPassId(String(id)); }),
      openEvent: id => depart(() => { world("placez"); setPendingEventId(id); }),
      openYou: page => depart(() => { setOverlay(null); setYouPage(page); }),
      closeYou: () => setYouPage(null),
      setDetent: d => setDetentState(d),
    };
  }, []);

  // All twelve rooms share the same dock and sheet.
  const landStop = (key: string) => dropRef.current.depart(() => {
    setDockChannel(null);setInboxThreadOpen(false);
    setOverlay(null);
    setWheelStop(key);
    setDrawerTab("world");
    setDetentState(d => key === "mizzed" ? "full" : d === "closed" ? "rest" : d);
    if (["hub", "scenez", "needz", "glitz", "mizzed"].includes(key)) {
      setHub(key as HubName);
    } else {
      setHub(null);
      setScreen(key === "gigz" ? "placez" : key as WorldKey);
    }
  });

  // Initial landing, once the session resolves: signed in → home is
  // the Hub; signed out stays on the globe.
  const homeInitRef = useRef(false);
  const lastSession=useRef<number|null|undefined>(undefined);
  useEffect(()=>{
    if(account===undefined)return;
    const id=account?.id??null, previous=lastSession.current;
    lastSession.current=id;
    if(previous!==undefined && previous!==id && !location.hash.startsWith("#invite="))nav.goHome();
  },[account,nav]);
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
      else if(params.get("open")==="our-hauz") {
        const listing=Number(params.get("listing"));
        if(Number.isSafeInteger(listing)&&listing!==0)setPendingHouzId(listing);
        nav.goWorld("houz");
      }
      else if(WHEEL_WORLDS.some(w=>w.key===params.get("open"))) {
        const key=params.get("open")!;
        if(key==="gigz") nav.openGigz?.();
        else if(["hub","scenez","mizzed","glitz","needz"].includes(key)) nav.openHub(key as HubName);
        else nav.goWorld(key as WorldKey);
      }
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
    if (t.kind === "event") {
      nav.openEvent(Number(t.refId));
    } else if (t.kind === "scenez") {
      sessionStorage.setItem("zaylist:open-club",String(t.refId));
      nav.openHub("scenez");
      window.dispatchEvent(new Event("open-club"));
    } else if (t.kind === "mizzed") {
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
      nav.openGigz?.();
    }
  };

  const notifications: NotifRow[] = inbox.rows.map(n => ({
    id:String(n.id), title:n.title, sub:n.sub, unread:!n.seen,
    target:{kind:n.kind,refId:n.refId}, onTap:()=>openNotifTarget({kind:n.kind,refId:n.refId}),
  }));
  const badge = Math.max(0, inbox.unread - inbox.mailUnread);

  const overlayOpen = overlay !== null || youPage !== null || dockChannel !== null || drop.activeId !== null;
  const globeHome = !hub && screen === "home";
  const mapWorld = hub || screen === "home" ? "placez" : screen;


  function selectDockChannel(channel: DockChannel) {
    dropRef.current.depart(() => { nav.closeSearch(); setInboxThreadOpen(false); setDockChannel(channel); });
  }
  // The avatar tap, in any sheet: raise to rest on the YOU view.
  const openYouView = () => {
    dropRef.current.depart(() => { setDockChannel(null); setOverlay(null); setDrawerTab(t => t === "you" ? "world" : "you"); setDetentState("rest"); });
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
    <div ref={phoneRef} className="phone" data-world={wheelStop}>
      {/* Map behind everything on world screens; home hides it behind the globe. */}
      {!globeHome && hub==="glitz" && <div className="map-wrap market-map-idle" role="img" aria-label="Portland map">
        <small><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noreferrer">© OpenMapTiles</a> · <a href="https://openfreemap.org/" target="_blank" rel="noreferrer">OpenFreeMap</a></small>
      </div>}
      {!globeHome && hub!=="glitz" && (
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
        <Home nav={nav} sheetEngaged={drawerTab !== "world" || detent !== "closed"} />
      )}

        <WheelDock
          stop={wheelStop}
          onLand={landStop}
          onHome={nav.goHome}
          onSearch={overlay === "search" ? nav.closeSearch : nav.openSearch}
          search={overlay === "search" ? <Search nav={nav} /> : null}
          onAbout={nav.openAbout}
          detent={drop.expanded || dockChannel && inboxThreadOpen ? "full" : dockChannel ? "tall" : detent}
          onDetent={drop.activeId ? d => drop.depart(() => setDetentState(d)) : setDetentState}
          tab={drawerTab}
          badge={badge}
          mailBadge={inbox.mailUnread}
          onNotifications={() => selectDockChannel("notifications")}
          onMail={() => { setMailThread(null); selectDockChannel("mail"); }}
          onYou={() => { nav.closeSearch(); openYouView(); }}
          youMenu={youMenu}
          overlayOpen={overlay === "search" || youPage !== null}
          showHero={!globeHome && overlay !== "about"}
        >
          {overlay === "about" ? <AboutOverlay nav={nav}/> : hub === "mizzed" ? (
            <Mizzed nav={nav} pendingPostId={pendingMizzedId} clearPendingPost={clearPendingMizzed} />
          ) : hub ? (
            <HubContent nav={nav} hub={hub} pendingMarket={pendingMarket} clearPendingMarket={() => setPendingMarket(null)}
              pendingPassId={pendingPassId} clearPendingPass={() => setPendingPassId(null)} />
          ) : wheelStop === "gigz" ? (
            <Gigz nav={nav} active pendingGigId={pendingGigId} clearPendingGig={clearPendingGig}/>
          ) : globeHome ? (
            detent === "closed" ? null : <HomeRails nav={nav} openWorld={landStop}/>
          ) : (
            <>
              <div style={{ display: screen === "placez" ? "block" : "none" }}>
                <Placez
                  nav={nav}
                  active={screen === "placez"}
                  pendingBizId={pendingBizId}
                  pendingEventId={pendingEventId}
                  pendingGigId={null}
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
