import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {WorldCard,worldInk} from "./WorldCard";
import {RideComposer} from "./Ridez";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type {Map as LibreMap, MapMouseEvent} from "maplibre-gl";
import { api, type DestinationCard, type DestinationDetail, type Waypoint } from "../api";
import type { Nav } from "../store";
import { useStore } from "../store";
import { AccessMessage, ConversationView, ReportButton } from "../community/Controls";
import DayPlan from "../community/DayPlan";
import { request, staticPreview, reasonText } from "../community/client";
import MapView, {type MapRenderer} from "../components/MapView";
import {installPublicTrails} from "../mapz/terrain";
import DestinationBlend from "../mapz/DestinationBlend";
import DestinationConditions from "../components/DestinationConditions";
import BoardPushPin from "../mizzed/BoardPushPin";
import "../mizzed/push-pins.css";
import "../mizzed/distortion.css";
import "./outzide.css";

/* OUTZIDE — flagship world. Featured destinations in the new ground-up card
   design (front = decision only), card-open law: open fills the drawer.
   Categories are tap-and-swap pages: FAVORITES / PEOPLE / RIDES / BOARD.
   Buddy lives under PEOPLE, never its own category. */

type Page = "favorites" | "people" | "rides" | "board";
type Panel = "chat" | "plan" | "host" | null;
type OpenTab = "info" | "maps" | "people" | "more" | "nearby";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const cssVar = (name: string, value: string) => ({ [name]: value }) as CSSProperties;

/* Destination accent arrives as a hex string from the snapshot; map the
   known token hexes back to their token vars so UI CSS stays token-only.
   Anything unrecognized falls back to the Outzide orange. */
function accentVar(hex: string | null | undefined): string {
  switch ((hex || "").toLowerCase()) {
    case "#ff1fa0": return "var(--magenta)";
    case "#2bff00": return "var(--acid-green)";
    case "#ff7b00": return "var(--orange)";
    case "#0066ff": return "var(--blue)";
    case "#00ffff": return "var(--cyan)";
    case "#7b00ff": return "var(--violet)";
    case "#ff0000": return "var(--red)";
    case "#d4ff00": return "var(--acid-yellow)";
    case "#ffdd00": return "var(--afterz-yellow)";
    default: return "var(--orange)";
  }
}

/* Simple white activity glyphs drawn inside the shield, in a 48×48 box.
   Stored as SVG inner markup so the exact same glyph renders in React
   and in the MapLibre DOM marker. */
const GLYPHS: Record<string, string> = {
  swim: '<path d="M14 28c3-3 6-3 9 0s6 3 9 0"/><path d="M14 34c3-3 6-3 9 0s6 3 9 0"/><circle cx="29" cy="17" r="3"/>',
  camp: '<path d="M24 13 L36 35 H12 Z"/><path d="M24 24 L29.5 35 H18.5 Z"/>',
  boot: '<path d="M18 11h7v11l7 5v6H14v-5l4-5z"/>',
  sun: '<circle cx="24" cy="24" r="5"/><path d="M24 12v4M24 32v4M12 24h4M32 24h4M15.5 15.5l2.8 2.8M29.7 29.7l2.8 2.8M32.5 15.5l-2.8 2.8M18.3 29.7l-2.8 2.8"/>',
  fish: '<path d="M13 24c4-5 8-7 12-7 5 0 8 3 10 7-2 4-5 7-10 7-4 0-8-2-12-7z"/><path d="M13 24l-3.5-5v10z"/>',
  boat: '<path d="M24 11v15"/><path d="M24 12l8 10h-8z"/><path d="M13 30h22l-3.5 6h-15z"/>',
  snow: '<path d="M24 12v24M13.5 18l21 12M34.5 18l-21 12M24 12l-4.5 4M24 12l4.5 4M24 36l-4.5-4M24 36l4.5-4"/>',
  spring: '<path d="M13 33c3.5-3 7-3 11 0s7 3 11 0"/><path d="M19 25c-2.2-3.2 2.2-5 0-8.5M25 25c-2.2-3.2 2.2-5 0-8.5M31 25c-2.2-3.2 2.2-5 0-8.5"/>',
  atv: '<circle cx="17" cy="31" r="4.5"/><circle cx="32" cy="31" r="4.5"/><path d="M17 31l6-10h6l3 10M23 21l-3.5-4.5H15"/>',
  stay: '<path d="M13 26L24 15l11 11"/><path d="M18 23.5V35h12V23.5"/>',
  pin: '<path d="M24 12c-5.2 0-8.5 3.6-8.5 8.2C15.5 26.5 24 35 24 35s8.5-8.5 8.5-14.8C32.5 15.6 29.2 12 24 12z"/><circle cx="24" cy="20.5" r="3.2"/>',
};
const glyphMarkup = (glyph: string) => GLYPHS[glyph] || GLYPHS.pin;

function Shield({ card, size = 46 }: { card: DestinationCard; size?: number }) {
  return (
    <svg
      className="oz-shield"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      style={cssVar("--oz-accent", accentVar(card.accent))}
    >
      <path
        d="M24 3 41 9v15c0 10-7.5 17.5-17 21C14.5 41.5 7 34 7 24V9Z"
        fill="var(--z-black)"
        stroke="var(--oz-accent)"
        strokeWidth="2.5"
      />
      <g
        stroke="var(--ink)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: glyphMarkup(card.glyph) }}
      />
    </svg>
  );
}

function shieldMarkerHTML(card: DestinationCard): string {
  const accent = card.accent || "#FF7B00"; // map DOM marker = artwork, hex ok
  return (
    `<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">` +
    `<path d="M24 3 41 9v15c0 10-7.5 17.5-17 21C14.5 41.5 7 34 7 24V9Z" fill="#050506" stroke="${accent}" stroke-width="2.5"/>` +
    `<g stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${glyphMarkup(card.glyph)}</g></svg>`
  );
}

function HeartBtn({ id }: { id: string }) {
  const { hearts, toggleHeart } = useStore();
  const on = hearts.has(`destination:${id}`);
  return (
    <button
      type="button"
      className={`heart-btn${on ? " on" : ""}`}
      aria-label={on ? "Remove from favorites" : "Save to favorites"}
      aria-pressed={on}
      onClick={(e) => {
        e.stopPropagation();
        toggleHeart("destination", id);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="heart-fill" d={HEART_PATH} />
      </svg>
    </button>
  );
}

function Artwork({ card, full = false }: { card: DestinationCard; full?: boolean }) {
  const [printFailed,setPrintFailed]=useState(false);
  const [failed,setFailed]=useState<string|null>(null);
  const [failedMotif,setFailedMotif]=useState<string|null>(null);
  if (card.id === "silver-falls" && !printFailed) {
    const image = {
      src: (import.meta.env.BASE_URL+"outzide-art/silver-falls-") + "summer-day.webp",
      srcSet: (import.meta.env.BASE_URL+"outzide-art/silver-falls-") + "summer-day-640.webp 640w, " + (import.meta.env.BASE_URL+"outzide-art/silver-falls-") + "summer-day.webp 1280w",
      sizes: full ? "(max-width: 600px) 100vw, 600px" : "(max-width: 600px) 90vw, 400px",
    };
    return (
      <div className="art-screenprint oz-art oz-silver-print">
        <div className="art-sky" aria-hidden="true"><img className="art-sky-img" {...image} alt="" loading="lazy" /></div>
        <img className="art-img art-fg" {...image} alt="A summer screenprint of South Falls dropping past the basalt ledge into its forest pool." loading="lazy" onError={()=>setPrintFailed(true)} />
      </div>
    );
  }
  const src = full ? card.photoFull || card.photo : card.photo;
  if (src && src!==failed) {
    return (
      <div className="art-screenprint oz-art">
        {/* Two-layer treatment of the one photo: the sky layer (full frame,
            oversized) parallaxes against the foreground band as the sheet
            moves — driven by --sky-p from the Outzide parallax loop. */}
        <div className="art-sky" aria-hidden="true">
          <img className="art-sky-img" src={src} alt="" loading="lazy" onError={()=>setFailed(src)} />
        </div>
        <img className="art-img art-fg" src={src} alt={card.photoAlt || card.name} loading="lazy" onError={()=>setFailed(src)} />
        {card.overlay && <img className="oz-art-overlay" src={card.overlay} alt="" loading="lazy" onError={e=>{e.currentTarget.hidden=true;}}/>}
        {card.glow && <img className="oz-art-overlay oz-art-glow" src={card.glow} alt="" loading="lazy" onError={e=>{e.currentTarget.hidden=true;}}/>}
        <div className="art-mesh" />
        <DestinationBlend id={card.id}/>
      </div>
    );
  }
  return (
    <div className="art-screenprint oz-art">
      {card.motif && failedMotif!==card.motif
        ? <img className="oz-motif" src={card.motif} alt="" loading="lazy" onError={()=>setFailedMotif(card.motif || null)}/>
        : <div className="art-contour" />}
      <div className="art-mesh" />
    </div>
  );
}

/* ---------- board (paper posts, no pins — pins belong to Mizzed/Boardz) --- */

interface BoardPost {
  id: number;
  world: string;
  kind: string;
  body: string;
  author: string;
  created_at: string;
}

const PEOPLE_KINDS = new Set(["people", "person", "buddy", "looking"]);

function sortBoard(posts: BoardPost[]): BoardPost[] {
  return [...posts].sort((a, b) => {
    const pa = PEOPLE_KINDS.has(a.kind) ? 0 : 1;
    const pb = PEOPLE_KINDS.has(b.kind) ? 0 : 1;
    if (pa !== pb) return pa - pb;
    return String(b.created_at).localeCompare(String(a.created_at));
  });
}

function BoardSection({
  world,
  kind,
  placeholder,
  buttonLabel,
}: {
  world: string;
  kind: string;
  placeholder: string;
  buttonLabel: string;
}) {
  const { toast } = useStore();
  const {open}=useDropIns();
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [draft, setDraft] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let live = true;
    api
      .board(world)
      .then((rows) => {
        if (live) {
          setPosts(sortBoard(rows as BoardPost[]));
          setLoaded(true);
        }
      })
      .catch(() => setLoaded(true));
    return () => {
      live = false;
    };
  }, [world]);

  const submit = async () => {
    const body = draft.trim();
    if (!body) return;
    try {
      const row = (await api.postBoard(world, kind, body)) as BoardPost;
      setPosts((prev) => sortBoard([row, ...prev]));
      setDraft("");
      toast("Posted to the board");
    } catch {
      toast("Could not post — try again");
    }
  };

  return (
    <div className="oz-board">
      <div className="oz-postbox glass" style={cssVar("--glass-edge", "var(--orange)")}>
        <label className="eyebrow" htmlFor={`oz-post-${world}`}>
          Post to this board
        </label>
        <textarea
          id={`oz-post-${world}`}
          className="oz-textarea"
          rows={3}
          maxLength={280}
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button
          type="button"
          className="btn-word oz-post-btn"
          style={cssVar("--btn-edge", "var(--orange)")}
          onClick={submit}
          disabled={!draft.trim()}
        >
          {buttonLabel}
        </button>
      </div>
      {loaded && posts.length === 0 && (
        <p className="oz-empty">Nothing pinned here yet. The first post is yours.</p>
      )}
      <DrawerCollection title="Posts" rows={posts} render={(p,i) => (
          <button type="button" key={p.id} className={`oz-paper oz-paper-${i % 3}`} onClick={()=>open({id:world+":post:"+p.id,title:"Outzide board post",accent:"var(--w-outzide)",content:<article className="wz"><p className="eyebrow">{p.author || "Outzide"} · {p.kind}</p><p>{p.body}</p></article>})}>
            <p className="oz-paper-body">{p.body}</p>
            <footer className="oz-paper-meta mono">
              <span>{p.author || "you"}</span>
              <span>{p.kind}</span>
            </footer>
          </button>
        )}/>
    </div>
  );
}

/* ---------- destination front card (decision only) ---------- */

function DestFrontCard({
  card,
  onOpen,
}: {
  card: DestinationCard;
  onOpen: (id: string) => void;
}) {
  return (
    <article className="oz-card" data-dest-id={card.id}>
      <div className="oz-card-art">
        <Artwork card={card} />
        <div className="oz-card-shield">
          <Shield card={card} />
        </div>
      </div>
      <div className="oz-card-block">
        <p className="eyebrow oz-card-eyebrow">OUTZIDE · {card.region}</p>
        <h3 className="display oz-card-name">{card.name}</h3>
        <p className="mono oz-card-data">
          {card.distMi ?? "—"} MI · {card.driveMin==null?"—":"~"+card.driveMin+" MIN DRIVE"} · GO-TIME {card.goTime}
        </p>
        <p className="oz-card-kind">{card.kindLabel}</p>
        <p className="oz-card-hook">{card.hook}</p>
        <div className="oz-card-actions">
          <button
            type="button"
            className="btn-word oz-view-btn"
            style={cssVar("--btn-edge", "var(--orange)")}
            onClick={() => onOpen(card.id)}
          >
            View Details
          </button>
          <HeartBtn id={card.id} />
        </div>
      </div>
    </article>
  );
}

/* ---------- area map (graphic map state + MAPS tab) ---------- */

/* Only source-mapped public trails appear on the area map. */
function AreaMap({detail,onTip,onMapClick}: {
  detail:DestinationDetail; onTip:(wp:Waypoint)=>void;
  onMapClick?:(ll:{lat:number;lng:number})=>void;
}) {
  const [map,setMap]=useState<LibreMap|null>(null);
  const renderer=useRef<MapRenderer|null>(null);
  useEffect(()=>{
    if(!map) return;
    return installPublicTrails(map);
  },[map]);
  useEffect(()=>{
    if(!map || !renderer.current) return;
    const dest:[number,number]=[detail.lng,detail.lat];
    const el=document.createElement("div");
    el.className="oz-shield-marker";
    el.innerHTML=shieldMarkerHTML(detail);
    const marker=new renderer.current.Marker({element:el}).setLngLat(dest).addTo(map);
    map.jumpTo({center:dest});
    return ()=>{marker.remove();};
  },[map,detail.id,detail.lat,detail.lng]);
  useEffect(()=>{
    const library=renderer.current;
    if(!map || !library) return;
    const markers=detail.waypoints.map(wp=>{
      const dot=document.createElement("button");
      dot.type="button";dot.className="oz-wp-dot";dot.setAttribute("aria-label","Waypoint tip");
      dot.addEventListener("click",e=>{e.stopPropagation();onTip(wp);});
      return new library.Marker({element:dot}).setLngLat([wp.lng,wp.lat]).addTo(map);
    });
    return ()=>{markers.forEach(marker=>marker.remove());};
  },[map,detail.waypoints,onTip]);
  useEffect(()=>{
    if(!map || !onMapClick) return;
    const click=(e:MapMouseEvent)=>onMapClick({lat:e.lngLat.lat,lng:e.lngLat.lng});
    map.on("click",click);
    return ()=>{map.off("click",click);};
  },[map,onMapClick]);
  return <MapView center={[detail.lng,detail.lat]} zoom={13} onReady={(m,library)=>{renderer.current=library;setMap(m);}} onDispose={()=>setMap(null)} className="oz-map"/>;
}

/* Paper trail-tip card body — the production glitch pin seated on the
   paper's top edge. Shared by the graphic's overlay card and the MAPS tab's
   in-flow card; the tip itself only ever appears after its waypoint is
   tapped (tips are not a list). */
function TipBody({ wp, onClose }: { wp: Waypoint; onClose: () => void }) {
  return (
    <>
      <span
        className="oz-tip-pin boardz-punk-scope fx"
        style={{ "--c": "var(--orange)", "--day-thu": "var(--orange)" } as CSSProperties}
        aria-hidden="true"
      >
        <BoardPushPin postKey={`tip-${wp.id}`} />
      </span>
      <button type="button" className="oz-tip-close" aria-label="Close tip" onClick={onClose}>
        ✕
      </button>
      {wp.sample ? <span className="oz-sample-tag">Sample Tip</span> : null}
      <p className="oz-tip-text">{wp.tip}</p>
      <p className="oz-tip-author">{wp.author}</p>
      <ReportButton key={wp.id} kind="waypoint" id={wp.id}/>
    </>
  );
}

/* ---------- open destination (fills the drawer) ---------- */

function Stars({ average }: { average: number | null }) {
  const filled = average == null ? 0 : Math.round(average);
  return (
    <span className="oz-stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= filled ? "oz-star on" : "oz-star"}>
          ★
        </span>
      ))}
    </span>
  );
}

function counterText(n: number): string {
  return n > 0 ? String(n) : "—";
}

function OpenDestination({
  detail,
  onClose,
  onRefresh,
  onGoPeople,
  onCarpool,
  nearby,
  onOpenDest,
}: {
  detail: DestinationDetail;
  onClose: () => void;
  onRefresh: (d: DestinationDetail) => void;
  onGoPeople: () => void;
  onCarpool:()=>void;
  nearby: { card: DestinationCard; nearMi: number }[];
  onOpenDest: (id: string) => void;
}) {
  const { hearts, toggleHeart, toast } = useStore();
  const [graphic, setGraphic] = useState<"art" | "map">("art");
  const [panel, setPanel] = useState<Panel>(null);
  const [tipWp, setTipWp] = useState<Waypoint | null>(null);
  const [armDrop, setArmDrop] = useState(false);
  const [dropAt, setDropAt] = useState<{ lat: number; lng: number } | null>(null);
  const [dropTip, setDropTip] = useState("");
  const [hostTitle, setHostTitle] = useState("");
  const [hostDate,setHostDate]=useState("");
  const outingKey=useRef("");
  const [busy, setBusy] = useState(false);
  const [tabSel, setTabSel] = useState<OpenTab>("info");
  const [tabTip, setTabTip] = useState<Waypoint | null>(null);
  const tabsBarRef = useRef<HTMLDivElement>(null);

  const armRef = useRef(false);
  armRef.current = armDrop;
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  const hearted = hearts.has(`destination:${detail.id}`);
  const accent = accentVar(detail.accent);
  const hasCoordinates=Number.isFinite(detail.lat) && Number.isFinite(detail.lng);
  // The rating payload flags seeded sandbox ratings so they never read as real.
  const ratingSample = detail.rating.sample === true;

  const refreshDetail = useCallback(async () => {
    try {
      onRefresh(await api.destination(detail.id));
    } catch {
      /* keep current detail */
    }
  }, [detail.id, onRefresh]);

  const handleGraphicMapClick = useCallback((ll: { lat: number; lng: number }) => {
    if (!armRef.current) return;
    setDropAt(ll);
    setArmDrop(false);
  }, []);

  // The six card tabs (FEED / INFO / MAPS / PEOPLE / MORE / NEARBY) live
  // inside the filled card; only tabs with real records render. FEED has no
  // per-destination records in the API, so it never appears. INFO is the
  // starting tab when it has records, per the card-open law.
  const tabs = useMemo(() => {
    const list: { key: OpenTab; label: string }[] = [];
    if (detail.facts.length > 0 || detail.note || detail.hook)
      list.push({ key: "info", label: "Info" });
    if (Number.isFinite(detail.lat) && Number.isFinite(detail.lng))
      list.push({ key: "maps", label: "Maps" });
    if (detail.counters.buddies > 0 || detail.counters.checkins > 0 || detail.waypoints.length > 0)
      list.push({ key: "people", label: "People" });
    if (detail.photoCredit || detail.sourceName || detail.officialUrl)
      list.push({ key: "more", label: "More" });
    if (nearby.length > 0) list.push({ key: "nearby", label: "Nearby" });
    return list;
  }, [detail, nearby]);
  const activeTab: OpenTab = tabs.some((t) => t.key === tabSel)
    ? tabSel
    : tabs[0]?.key ?? "info";

  // The graphic's counter chips are doors, not duplicate actions: CHECK-INS
  // and BUDDIES both land on the card's PEOPLE tab (Buddy lives under
  // People); the buddy toggle itself lives only in the action bar.
  const goPeopleTab = useCallback(() => {
    if (tabs.some((t) => t.key === "people")) {
      setTabSel("people");
      requestAnimationFrame(() => {
        tabsBarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      onGoPeople();
    }
  }, [tabs, onGoPeople]);

  const leaveWaypoint = async () => {
    if (!dropAt || !dropTip.trim() || busy) return;
    setBusy(true);
    try {
      await api.waypoint({ destId: detail.id, lat: dropAt.lat, lng: dropAt.lng, tip: dropTip.trim() });
      setDropAt(null);
      setDropTip("");
      toast("Waypoint dropped");
      await refreshDetail();
      // Remount the map so the new marker paints.
      setGraphic("art");
      requestAnimationFrame(() => setGraphic("map"));
    } catch {
      toast("Could not drop that waypoint");
    } finally {
      setBusy(false);
    }
  };

  const doCheckin = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const r = await api.checkin(detail.id);
      onRefresh({ ...detail, counters: r.counters, checkedIn: true });
      toast("Checked in");
    } catch {
      toast("Check-in failed — try again");
    } finally {
      setBusy(false);
    }
  };

  const {open:openDrop}=useDropIns();
  const openBuddy=()=>openDrop({id:"outzide:buddy:"+detail.id,title:"Buddy · "+detail.name,accent:"var(--w-outzide)",content:<BuddyDetail id={detail.id} />});
  useEffect(()=>{
    const updated=(event:Event)=>{if((event as CustomEvent).detail===detail.id)void refreshDetail();};
    window.addEventListener("outzide-buddy",updated);
    return ()=>window.removeEventListener("outzide-buddy",updated);
  },[detail.id,refreshDetail]);
  const doHost = async () => {
    const title = hostTitle.trim();
    if (!title || busy) return;
    setBusy(true);
    try {
      if(staticPreview) {
        await api.postBoard("outzide", "outing", `${detail.name}: ${title}`);
      } else {
        if(!hostDate){toast("Choose a start time."); return;}
        outingKey.current ||= crypto.randomUUID();
        await request("/api/community/destinations/"+encodeURIComponent(detail.id)+"/outings","POST",{title,startsAt:new Date(hostDate).toISOString(),requestId:outingKey.current});
        outingKey.current="";setHostDate("");
        await refreshDetail();
      }
      setHostTitle("");
      setPanel(null);
      toast(staticPreview ? "Outing saved to the preview board" : "Outing published in Placez and search");
    } catch(e) {
      toast(reasonText(e));
    } finally {
      setBusy(false);
    }
  };

  const doRate = async (stars: number) => {
    if (busy) return;
    setBusy(true);
    try {
      const r = await api.rating(detail.id, stars);
      onRefresh({ ...detail, rating: r.rating });
      toast(`Rated ${stars} star${stars === 1 ? "" : "s"}`);
    } catch {
      toast("Rating failed — try again");
    } finally {
      setBusy(false);
    }
  };

  const onGraphicPointerDown = (e: ReactPointerEvent) => {
    dragRef.current = { x: e.clientX, y: e.clientY };
  };
  const onGraphicPointerUp = (e: ReactPointerEvent) => {
    const start = dragRef.current;
    dragRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    // Swipe switches art -> map only. In map state the dots switch back, so
    // horizontal map panning never flips the graphic by accident.
    if (hasCoordinates && graphic === "art" && dx < -48 && Math.abs(dx) > Math.abs(dy)) {
      setGraphic("map");
      setTipWp(null);
    }
  };

  const togglePanel = (p: Panel) => setPanel((cur) => (cur === p ? null : p));

  return (
    <article className="oz-open">
      {/* GRAPHIC — art ⇄ map, swipeable. Full bleed at the top of the filled
          card: no frame, no topbar; the close rides the art's corner. */}
      <div
        className="oz-graphic"
        onPointerDown={onGraphicPointerDown}
        onPointerUp={onGraphicPointerUp}
      >
        {graphic === "art" ? (
          <>
            <Artwork card={detail} full />
            <div className="oz-graphic-shield">
              <Shield card={detail} size={52} />
            </div>
            <div className="oz-graphic-scrim">
              <h2 className="display oz-graphic-name">{detail.name}</h2>
              <p className="mono oz-graphic-region">{detail.region}</p>
              <div className="oz-chip-row">
                <span className="chip" style={cssVar("--chip-edge", "var(--magenta)")}>
                  {detail.kindLabel}
                </span>
                <span className="chip oz-rating-chip" style={cssVar("--chip-edge", "var(--afterz-yellow)")}>
                  <Stars average={detail.rating.average} />
                  {detail.rating.count > 0
                    ? `${detail.rating.average} · ${detail.rating.count} RATINGS${ratingSample ? " · SAMPLE" : ""}`
                    : "NO RATINGS YET"}
                </span>
              </div>
              <div className="oz-chip-row">
                <button
                  type="button"
                  className="chip oz-counter-chip"
                  style={cssVar("--chip-edge", "var(--orange)")}
                  aria-label="Check-ins — see People"
                  onClick={goPeopleTab}
                >
                  CHECK-INS {counterText(detail.counters.checkins)}
                </button>
                <button
                  type="button"
                  className="chip oz-counter-chip"
                  style={cssVar("--chip-edge", "var(--magenta)")}
                  aria-label="Buddies — see People"
                  onClick={goPeopleTab}
                >
                  BUDDIES {counterText(detail.counters.buddies)}
                </button>
                <button
                  type="button"
                  className="chip oz-counter-chip"
                  style={cssVar("--chip-edge", "var(--acid-green)")}
                  aria-label="Events — plan your day"
                  aria-expanded={panel === "plan"}
                  onClick={() => setPanel("plan")}
                >
                  EVENTS {counterText(detail.counters.events)}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <AreaMap detail={detail} onTip={setTipWp} onMapClick={handleGraphicMapClick} />
            <div className="oz-map-tools">
              <button
                type="button"
                className={`btn-word oz-drop-btn${armDrop ? " armed" : ""}`}
                style={cssVar("--btn-edge", "var(--orange)")}
                aria-pressed={armDrop}
                onClick={() => {
                  setArmDrop((v) => !v);
                  setDropAt(null);
                }}
              >
                {armDrop ? "Tap the map…" : "Drop a Waypoint"}
              </button>
            </div>
            {tipWp && (
              <div className="oz-tip-card">
                <TipBody wp={tipWp} onClose={() => setTipWp(null)} />
              </div>
            )}
            {dropAt && (
              <div className="oz-drop-form glass" style={cssVar("--glass-edge", "var(--orange)")}>
                <label className="eyebrow" htmlFor="oz-drop-tip">
                  Waypoint tip
                </label>
                <textarea
                  id="oz-drop-tip"
                  className="oz-textarea"
                  rows={3}
                  maxLength={280}
                  placeholder="What should people know about this spot?"
                  value={dropTip}
                  onChange={(e) => setDropTip(e.target.value)}
                />
                <div className="oz-drop-actions">
                  <button
                    type="button"
                    className="btn-word"
                    style={cssVar("--btn-edge", "var(--orange)")}
                    onClick={leaveWaypoint}
                    disabled={!dropTip.trim() || busy}
                  >
                    Leave It
                  </button>
                  <button
                    type="button"
                    className="btn-word oz-ghost-btn"
                    style={cssVar("--btn-edge", "var(--line)")}
                    onClick={() => setDropAt(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        <button
          type="button"
          className="oz-close oz-graphic-close"
          aria-label="Close destination"
          onClick={onClose}
        >
          ✕
        </button>
        {hasCoordinates && <div className="oz-dots" role="tablist" aria-label="Graphic view">
          <button
            type="button"
            role="tab"
            aria-selected={graphic === "art"}
            aria-label="Show artwork"
            className={`oz-dot${graphic === "art" ? " on" : ""}`}
            onClick={() => setGraphic("art")}
          />
          <button
            type="button"
            role="tab"
            aria-selected={graphic === "map"}
            aria-label="Show map"
            className={`oz-dot${graphic === "map" ? " on" : ""}`}
            onClick={() => setGraphic("map")}
          />
        </div>}
      </div>

      <div className="oz-open-body">
        <DestinationConditions detail={detail} />

      <button
        type="button"
        className="btn-word oz-checkin"
        style={cssVar("--btn-edge", "var(--orange)")}
        onClick={doCheckin}
        disabled={busy}
      >
        {detail.checkedIn ? "Check In Again" : "Check In"}
      </button>

      {/* Action bar — five word actions, one panel at a time */}
      <nav className="oz-actions" aria-label="Destination actions">
        <button
          type="button"
          className={`oz-action${panel === "chat" ? " on" : ""}`}
          aria-expanded={panel === "chat"}
          onClick={() => togglePanel("chat")}
        >
          <span>Join Location Chat</span>
        </button>
        <button
          type="button"
          className={`oz-action${panel === "plan" ? " on" : ""}`}
          aria-expanded={panel === "plan"}
          onClick={() => togglePanel("plan")}
        >
          <span>Plan Your Day</span>
        </button>
        <button
          type="button"
          className={`oz-action${detail.buddyMarked ? " on" : ""}`}
          onClick={openBuddy}
        >
          <span>{detail.buddyMarked ? "Buddy Marked" : "Find a Buddy"}</span>
        </button>
        <button type="button" className="oz-action" onClick={onCarpool}>Plan a carpool</button>
        <button
          type="button"
          className={`oz-action${panel === "host" ? " on" : ""}`}
          aria-expanded={panel === "host"}
          onClick={() => togglePanel("host")}
        >
          <span>Host an Outing</span>
        </button>
        {hasCoordinates && !detail.directionsDisabled && <a
          className="oz-action"
          href={`https://www.google.com/maps/dir/?api=1&destination=${detail.lat},${detail.lng}`}
          target="_blank"
          rel="noreferrer"
        >
          <span>Directions</span>
        </a>}
      </nav>

      {panel === "chat" && (
        <div className="oz-panel">
          {staticPreview ? <AccessMessage/> : detail.checkedIn ? <ConversationView path={"/api/community/rooms/destination/"+encodeURIComponent(detail.id)}/> : <p>Check in above to join the chat at {detail.name}.</p>}
        </div>
      )}
      {panel === "plan" && (
        <div className="oz-panel oz-plan">
          <p className="mono oz-plan-gotime">
            GO-TIME {detail.goTime} · {detail.distMi ?? "—"} MI · {detail.driveMin==null?"—":"~"+detail.driveMin+" MIN DRIVE"}
          </p>
          <p className="mono oz-plan-events">
            EVENTS NEAR HERE {counterText(detail.counters.events)}
          </p>
          <DayPlan key={detail.id} id={detail.id}/>
        </div>
      )}
      {panel === "host" && (
        <div className="oz-panel oz-host">
          <label className="eyebrow" htmlFor="oz-host-title">
            Outing title
          </label>
          <input
            id="oz-host-title"
            className="oz-input"
            type="text"
            maxLength={120}
            placeholder="Sunset swim + picnic, Saturday"
            value={hostTitle}
            onChange={(e) => {setHostTitle(e.target.value);outingKey.current="";}}
          />
          {!staticPreview && <label className="community-form">Start time<input type="datetime-local" className="oz-input" value={hostDate} onChange={e=>{setHostDate(e.target.value);outingKey.current="";}}/></label>}
          <button
            type="button"
            className="btn-word"
            style={cssVar("--btn-edge", "var(--orange)")}
            onClick={doHost}
            disabled={!hostTitle.trim() || (!staticPreview && !hostDate) || busy}
          >
            Post Outing
          </button>
        </div>
      )}

      {/* Card tabs — only tabs with real records render (see tabs list). */}
      {tabs.length > 0 && (
        <div className="oz-tabs-wrap">
          <div className="oz-tabs" role="tablist" aria-label="Destination sections" ref={tabsBarRef}>
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={activeTab === t.key}
                className={`oz-tab-btn${activeTab === t.key ? " on" : ""}`}
                onClick={() => setTabSel(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === "info" && (
            <div className="oz-tab-panel">
              <p className="oz-note">{detail.note || detail.hook}</p>
              {detail.facts.length > 0 ? (
                <ul className="oz-facts">
                  {detail.facts.map((f, i) => (
                    <li key={i} className="oz-fact">
                      <span className="oz-fact-label">{f.label}</span>
                      <span className="oz-fact-value">
                        {f.href ? (
                          <a href={f.href} target="_blank" rel="noreferrer">
                            {f.value}
                          </a>
                        ) : (
                          f.value
                        )}
                        {f.source ? <span className="oz-fact-source"> · {f.source}</span> : null}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="oz-empty">No day facts on file for this destination yet.</p>
              )}
              <section className="oz-rate" aria-label="Rate this place">
                <span className="eyebrow">Rate this place</span>
                <div className="oz-rate-row">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`oz-rate-btn${detail.rating.average != null && n <= Math.round(detail.rating.average) ? " on" : ""}`}
                      aria-label={`Rate ${n} star${n === 1 ? "" : "s"}`}
                      onClick={() => doRate(n)}
                      disabled={busy}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === "maps" && (
            <div className="oz-tab-panel">
              <div className="oz-tab-map">
                <AreaMap detail={detail} onTip={setTabTip} />
              </div>
              {tabTip ? (
                <div className="oz-tip-inline">
                  <TipBody wp={tabTip} onClose={() => setTabTip(null)} />
                </div>
              ) : (
                <p className="oz-empty">
                  Tap a waypoint dot to read the tip left there. To leave your own,
                  swipe the picture at the top to its map and drop a waypoint.
                </p>
              )}
            </div>
          )}

          {activeTab === "people" && (
            <div className="oz-tab-panel">
              {!staticPreview && detail.buddyMarked && <section><h3>Buddy chat</h3><ConversationView path={"/api/community/rooms/buddy/"+encodeURIComponent(detail.id)}/></section>}
              {detail.waypoints.length > 0 && (
                <p className="oz-empty">
                  People have left {detail.waypoints.length} trail waypoint
                  {detail.waypoints.length === 1 ? "" : "s"} here — a tip shows only
                  when you tap its waypoint on the map.
                </p>
              )}
              <p className="oz-empty">
                {detail.counters.buddies} looking for a buddy · {detail.counters.checkins} check-ins
              </p>
              <button
                type="button"
                className="btn-word"
                style={cssVar("--btn-edge", "var(--orange)")}
                onClick={onGoPeople}
              >
                Find hiking buddies
              </button>
            </div>
          )}

          {activeTab === "more" && (
            <div className="oz-tab-panel">
              {detail.id==="silver-falls" ? <p className="mono oz-credit">South Falls summer artwork from Bonnie Moreland’s public-domain photograph.</p> : detail.photoCredit ? (
                <p className="mono oz-credit">
                  Photo: {detail.photoCredit.author} · {detail.photoCredit.license} — shown
                  with the Outzide screenprint treatment.
                </p>
              ) : (
                <p className="mono oz-credit">
                  Artwork: contour field — no photo on file for this destination.
                </p>
              )}
              {detail.sourceName ? (
                <p className="mono oz-credit">Destination data: {detail.sourceName}</p>
              ) : null}
              <p className="mono oz-credit">
                {detail.region}{hasCoordinates ? " · "+detail.lat.toFixed(4)+", "+detail.lng.toFixed(4) : ""}
              </p>
            </div>
          )}

          {activeTab === "nearby" && (
            <div className="oz-tab-panel">
              <div className="oz-dir-list">
                {nearby.map(({ card, nearMi }) => (
                  <button
                    key={card.id}
                    type="button"
                    className="oz-dir-row"
                    data-dest-id={card.id}
                    onClick={() => onOpenDest(card.id)}
                  >
                    <span className="oz-dir-name">{card.name}</span>
                    <span className="mono oz-dir-meta">
                      {card.region} · {nearMi.toFixed(1)} MI FROM HERE
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <footer className="oz-open-footer">
        <button
          type="button"
          className="btn-word oz-save-btn"
          style={cssVar("--btn-edge", accent)}
          aria-pressed={hearted}
          onClick={() => toggleHeart("destination", detail.id)}
        >
          Save This Destination
        </button>
        <HeartBtn id={detail.id} />
      </footer>
      </div>
    </article>
  );
}


function BuddyDetail({id}:{id:string}) {
  const [row,setRow]=useState<DestinationDetail|null>(null),[failed,fail]=useState(false),[busy,working]=useState(false),[attempt,retry]=useState(0);
  const [error,setError]=useState("");
  useEffect(()=>{
    let live=true; fail(false);
    api.destination(id).then(d=>{if(live)setRow(d);}).catch(()=>{if(live)fail(true);});
    return ()=>{live=false;};
  },[id,attempt]);
  async function toggle(){
    if(!row || busy)return;
    working(true);setError("");
    try {
      const next=await api.buddy(id);
      setRow({...row,...next});
      window.dispatchEvent(new CustomEvent("outzide-buddy",{detail:id}));
    } catch {setError("Couldn’t update your buddy mark. Try again.");}
    finally {working(false);}
  }
  if(failed)return <p role="alert">Couldn’t load this destination. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>;
  if(!row)return <p role="status">Loading buddy details…</p>;
  return <section className="wz world-form-stack" style={worldInk("var(--w-outzide)")}>
    <p className="eyebrow">{row.region} · Hiking buddies</p>
    <h3 className="display">{row.name}</h3>
    <p>{row.counters.buddies===0?"No buddy marks yet":row.counters.buddies+" looking for a buddy"}</p>
    <p>{staticPreview?"Buddy marks are saved in this browser.":"Add your buddy mark to meet other people planning this destination."}</p>
    <button className="btn-word" disabled={busy} aria-pressed={row.buddyMarked} onClick={toggle}>{row.buddyMarked?"Remove my buddy mark":"Look for a buddy here"}</button>
    {error && <p role="alert">{error}</p>}
    {row.buddyMarked && !staticPreview && <section><h4 className="eyebrow">Buddy chat</h4><ConversationView path={"/api/community/rooms/buddy/"+encodeURIComponent(id)}/></section>}
  </section>;
}

function nearbyFor(d:DestinationDetail,cards:DestinationCard[]){
      if(!Number.isFinite(d.lat) || !Number.isFinite(d.lng)) return [];
      const byId = new Map<string, DestinationCard>();
      for (const c of cards) {
        if (!byId.has(c.id)) byId.set(c.id, c);
      }
      const rad = (x: number) => (x * Math.PI) / 180;
      const distMi = (lat: number, lng: number) => {
        const dLat = rad(lat - d.lat);
        const dLng = rad(lng - d.lng);
        const h =
          Math.sin(dLat / 2) ** 2 +
          Math.cos(rad(d.lat)) * Math.cos(rad(lat)) * Math.sin(dLng / 2) ** 2;
        return 2 * 3959 * Math.asin(Math.sqrt(h));
      };
      return [...byId.values()]
        .filter((c) => c.id !== d.id && Number.isFinite(c.lat) && Number.isFinite(c.lng))
        .map((c) => ({ card: c, nearMi: distMi(c.lat, c.lng) }))
        .sort((a, b) => a.nearMi - b.nearMi)
        .slice(0, 4);

}

function DestinationDetailCard({id,cards,nav}:{id:string;cards:DestinationCard[];nav:Nav}){
  const [detail,setDetail]=useState<DestinationDetail|null>(null),[failed,fail]=useState(false),[attempt,retry]=useState(0);
  const {open,close}=useDropIns();
  useEffect(()=>{
    let live=true;fail(false);
    api.destination(id).then(row=>{if(live)setDetail(row);}).catch(()=>{if(live)fail(true);});
    return ()=>{live=false;};
  },[id,attempt]);
  if(failed)return <p role="alert">Couldn’t open this destination. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>;
  if(!detail)return <p role="status">Loading destination…</p>;
  return <div className="oz-scroll oz-open-state"><OpenDestination detail={detail} onClose={()=>close("outzide:"+id)} onRefresh={setDetail}
    onCarpool={()=>open({id:"ridez:compose:"+id,title:"Carpool · "+detail.name,accent:"var(--w-ridez)",content:<RideComposer nav={nav} destination={detail.name}/>})}
    onGoPeople={()=>open({id:"outzide:buddy:"+id,title:"Buddy · "+detail.name,accent:"var(--w-outzide)",content:<BuddyDetail id={id}/>})}
    nearby={nearbyFor(detail,cards)} onOpenDest={next=>open({id:"outzide:"+next,title:cards.find(c=>c.id===next)?.name||"Destination",accent:"var(--w-outzide)",content:<DestinationDetailCard id={next} cards={cards} nav={nav}/>})}/></div>;
}

export default function Outzide({nav,active,pendingDest,clearPendingDest}:{nav:Nav;active:boolean;pendingDest:string|null;clearPendingDest:()=>void}){
  const {open}=useDropIns();
  const {hearts}=useStore();
  const [page,setPage]=useState<Page>("favorites");
  const [featured,setFeatured]=useState<DestinationCard[]>([]),[directory,setDirectory]=useState<DestinationCard[]>([]);
  const [state,setState]=useState<"loading"|"ready"|"error">("loading"),[attempt,retry]=useState(0);
  useEffect(()=>{
    if(!active)return;let live=true;
    setState("loading");api.destinations().then(value=>{if(live){setFeatured(value.featured);setDirectory(value.directory);setState("ready");}})
      .catch(()=>{if(live)setState("error");});
    return ()=>{live=false;};
  },[active,attempt]);
  const cards=useMemo(()=>Array.from(new Map([...featured,...directory].map(row=>[row.id,row])).values()),[featured,directory]);
  const openDestination=useCallback((id:string)=>open({id:"outzide:"+id,title:cards.find(c=>c.id===id)?.name||"Destination",accent:"var(--w-outzide)",content:<DestinationDetailCard id={id} cards={cards} nav={nav}/>}),[open,cards,nav]);
  useEffect(()=>{if(active && pendingDest && state!=="loading"){openDestination(pendingDest);clearPendingDest();}},[pendingDest,active,state,clearPendingDest,openDestination]);
  const front=(row:DestinationCard)=><DestFrontCard key={row.id} card={row} onOpen={openDestination}/>;
  const boards:Record<string,[string,string,string]>={people:["outzide-people","people","Looking for a hiking buddy Saturday?"],rides:["outzide-rides","carpool","Where and when are you headed?"],board:["outzide","post","Trail conditions, lost gear, plans taking shape…"]};
  return <div className="oz-scroll" style={worldInk("var(--w-outzide)")}>
    <div className="oz-chips world-action-rail" role="group" aria-label="Outzide categories">
      {([["favorites","Destinations"],["people","Hiking buddies"],["rides","Carpools"],["board","Board"]] as const).map(([key,label])=><button type="button" key={key} aria-pressed={page===key} className={"oz-chip-btn"+(page===key?" on":"")} onClick={()=>setPage(key)}>{label}</button>)}
    </div>
    {state==="loading" && <p role="status">Loading destinations…</p>}
    {state==="error" && <p role="alert">Couldn’t load destinations. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
    {page==="favorites" && <>
      <DrawerCollection title="Saved destinations" rows={cards.filter(c=>hearts.has("destination:"+c.id))} render={front}/>
      <DrawerCollection title="Featured destinations" rows={featured} render={front}/>
      <DrawerCollection title="Destination directory" layout="list" rows={directory} render={c=><WorldCard key={c.id} kind={c.kindLabel} title={c.name} meta={c.region} onOpen={()=>openDestination(c.id)}/>}/>
    </>}
    {page==="people" && <DrawerCollection title="Find a hiking buddy" rows={cards} render={c=><WorldCard key={c.id} kind={c.region} title={c.name} meta="See buddy marks or add yours" art={<Artwork card={c}/>}
      onOpen={()=>open({id:"outzide:buddy:"+c.id,title:"Buddy · "+c.name,accent:"var(--w-outzide)",content:<BuddyDetail id={c.id}/>})}/>}/>}
    {page==="rides" && <DrawerCollection title="Carpool to a destination" rows={cards} render={c=><WorldCard key={c.id} kind={c.region} title={c.name} meta="Request a seat or offer a ride" art={<Artwork card={c}/>}
      onOpen={()=>open({id:"ridez:compose:"+c.id,title:"Carpool · "+c.name,accent:"var(--w-ridez)",content:<RideComposer nav={nav} destination={c.name}/>})}/>}/>}
    {boards[page] && <BoardSection key={page} world={boards[page][0]} kind={boards[page][1]} placeholder={boards[page][2]} buttonLabel="Post"/>}
  </div>;
}
