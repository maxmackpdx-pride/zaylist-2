import EventSubmissions from "../events/EventSubmissions";
import {rideTo} from "./worldHandoffs";
import {PlaceRoom} from "../inbox/RoomChat";
import { useDropIns } from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";
import { DrawerMiniCard } from "../components/board/DrawerMiniCard";
import "./flyer-board.css";
import EventPassLink from "../passes/EventPassLink";
import { AddPlace, PlaceClaimActions } from "../components/PlaceClaimActions";
import { ListingComposer, GigActions } from "./ListingActions";
import EventActionRail from "./EventActionRail";
import EventBlendHeader from "./EventBlendHeader";
import { EventArtwork } from "../components/EventArtwork";
import { useEventClock, formatCardCountdown } from "../shared/eventCountdown";
import DirectoryFilter from "./DirectoryFilter";
import EventCalendar from "../components/EventCalendar";
import { admissionDisplayLabel, admissionEventLinkLabel } from "../shared/admission";
import { eventDate } from "../shared/pacific";
import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import type {Map as LibreMap} from "maplibre-gl";
import { focusResource } from "../needz/Directory";
import { api, type BusinessRow, type EventRow } from "../api";
import { useStore, type Nav } from "../store";
import MapView, {type MapRenderer} from "../components/MapView";
import BoardPushPin from "../mizzed/BoardPushPin";
import { dayColor } from "../mizzed/Mizzed";
import "../mizzed/push-pins.css";
import "../mizzed/distortion.css";
import "./worlds.css";

const HEART_PATH = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

export function HeartBtn({ kind, id }: { kind: string; id: string | number }) {
  const { hearts, toggleHeart } = useStore();
  const on = hearts.has(`${kind}:${id}`);
  return (
    <button className={`heart-btn${on ? " on" : ""}`} aria-label={on ? "Remove heart" : "Heart"}
      onClick={(e) => { e.stopPropagation(); toggleHeart(kind, id); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path className="heart-fill" d={HEART_PATH} /></svg>
    </button>
  );
}

const TZ = "America/Los_Angeles";
export function fmtDayTime(iso: string): string {
  const d = eventDate(iso);
  if (isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(d);
}
export function eventDayCode(iso: string): string {
  const date = eventDate(iso);
  if (!Number.isFinite(date.getTime())) return "";
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" }).format(date);
  return wd.slice(0, 3).toUpperCase();
}
function fmtTimeRange(e: EventRow): string {
  const start = fmtDayTime(e.date_start);
  const end = e.date_end ? eventDate(e.date_end) : null;
  if (!end || isNaN(end.getTime()) || end.getTime() <= eventDate(e.date_start).getTime()) return start;
  const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" });
  const timeOnly = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(end);
  return dayFmt.format(end) === dayFmt.format(eventDate(e.date_start))
    ? `${start} – ${timeOnly}`
    : `${start} – ${fmtDayTime(e.date_end)}`;
}

const CATEGORIES = ["ALL","EVENTS","PLACES", "FAVORITES", "RIDEZ", "RESTAURANTS", "NEEDZ", "SERVICES AND SHOPS", "BOARD"] as const;
type Cat = (typeof CATEGORIES)[number];

const NEED_ROWS: { label: string; action: "services" | "needz" }[] = [
  { label: "Food", action: "needz" },
  { label: "Housing Help", action: "needz" },
  { label: "Health & Dental", action: "needz" },
  { label: "Pet Help", action: "needz" },
  { label: "Legal Help", action: "needz" },
  { label: "Community", action: "needz" },
  { label: "Services", action: "services" },
];

/* ---------- opened event card (fills the drawer) ---------- */

type EvTab = "FEED" | "INFO" | "MAPS" | "PEOPLE" | "MORE" | "NEARBY";

function OpenEvent({ e, pool, upcoming, onOpen, onGigz, nav, venueId }: {
  e: EventRow; venueId?: number;
  pool: EventRow[];
  upcoming: EventRow[];
  onOpen(e: EventRow): void;
  onGigz(): void;
  nav: Nav;
}) {
  const { rsvps, toggleRsvp, toast } = useStore();
  const { collapse, activeId } = useDropIns();
  const [tab, setTab] = useState<EvTab>("INFO");
  const details = e.cardDetails;
  const rsvped = rsvps.has(e.id);
  const dc = "var(--red)";
  const now = useEventClock(activeId === "event:"+e.id && !details?.asOf);
  const at = details?.asOf ? eventDate(details.asOf).getTime() : now;
  const start = eventDate(e.date_start), end = eventDate(e.date_end);
  const relative = start.getTime()>at ? ["Starts in", formatCardCountdown(start.getTime()-at)]
    : end.getTime()>at ? ["Ends in",formatCardCountdown(end.getTime()-at)] : ["Event date", Number.isFinite(start.valueOf()) ? start.toLocaleDateString("en-US",{timeZone:TZ,month:"short",day:"numeric"}) : "See listing"];
  const time = (d:Date) => d.toLocaleTimeString("en-US",{timeZone:TZ,hour:"numeric",minute:"2-digit"});
  const facts = details?.glance ?? [
    Number.isFinite(start.getTime()) && ["Starts",time(start)],
    Number.isFinite(end.getTime()) && ["Ends",time(end)],
    e.admission && ["Admission",admissionDisplayLabel(e.admission)],
    e.age_requirement && e.age_requirement !== "UNKNOWN" && ["Age",e.age_requirement.replace("_PLUS","+").replaceAll("_"," ")]
  ].filter((entry): entry is string[] => Array.isArray(entry));

  const nearby = useMemo(() => pool
    .filter((x) => x.id !== e.id && (x.venue_name === e.venue_name
      || (!!e.neighborhood && x.neighborhood === e.neighborhood)))
    .sort((a, b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime())
    .slice(0, 6), [pool, e]);

  // Optional tabs appear only when the selected record supplies their content.
  let eventTags:string[]=[];
  try { const tags=JSON.parse(e.event_types||"[]"); if(Array.isArray(tags)) eventTags=tags.filter(t=>typeof t==="string"); }
  catch { if(e.event_types?.trim()) eventTags=[e.event_types.trim()]; }
  const tabs: { key: EvTab; label: string }[] = [
    ...(details?.feed?.length ? [{key:"FEED",label:"FEED"} as const] : []),
    { key: "INFO", label: "INFO" },
    ...(e.lat != null && e.lng != null ? [{ key: "MAPS", label: "MAPS" } as const] : []),
    ...(e.going > 0 || details?.people?.length ? [{ key: "PEOPLE", label: "PEOPLE" } as const] : []),
    {key:"MORE",label:"MORE"},
    ...(nearby.length > 0 || details?.nearby?.length ? [{ key: "NEARBY", label: "NEARBY" } as const] : []),
  ];

  const idx = upcoming.findIndex((x) => x.id === e.id);
  const prev = idx > 0 ? upcoming[idx - 1] : null;
  const next = idx >= 0 && idx < upcoming.length - 1 ? upcoming[idx + 1] : null;

  const handleMap = useCallback((map: LibreMap, renderer:MapRenderer) => {
    if (e.lat == null || e.lng == null) return;
    const el = document.createElement("div");
    el.className = "wz-ev-map-dot";
    el.style.background = dc;
    new renderer.Marker({ element: el }).setLngLat([e.lng, e.lat]).addTo(map);
  }, [e.id, e.lat, e.lng, dc]);

  const share = async () => {
    const url=new URL(import.meta.env.BASE_URL, location.origin);url.searchParams.set("event",String(e.id));
    const text = `${e.title} · ${e.venue_name} · ${fmtDayTime(e.date_start)}`;
    if (navigator.share) {
      try { await navigator.share({ title: e.title, text, url:url.href }); return; }
      catch (err) { if ((err as Error)?.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url.href); toast("Event details copied to share"); }
    catch { toast("Couldn't share this event"); }
  };

  return (
    <article className="wz-ev-open">
      <div className="event-sheet-scroll">
      <EventBlendHeader key={e.id} event={e} when={fmtDayTime(e.date_start)} onVenue={venueId == null ? undefined : ()=>nav.openPlace(venueId)}/>
      <EventActionRail event={e} nav={nav} collapse={collapse} openMap={()=>setTab("MAPS")} share={share}/>
      <div className="wz-ev-body">
        <div className="wz-ev-tabs" role="tablist" aria-label="Event sections">
          {tabs.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key}
              className={`wz-ev-tab display${tab === t.key ? " on" : ""}`}
              onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "FEED" && <div role="tabpanel" className="wz-ev-panel">
          {details?.feed?.map(([heading,body])=><section key={heading} className="event-inset"><strong>{heading}</strong><p>{body}</p></section>)}
        </div>}
        {tab === "INFO" && (
          <div role="tabpanel" className="wz-ev-panel">
            <div className="event-inset event-attendance"><strong>{rsvped ? "Going" : "Attendance"}{e.is_public ? " · Public" : ""}</strong>
              <small>{rsvped ? "On your schedule." : "Add this event to your schedule."}</small></div>
            <h3 className="event-section-label">Event details</h3>
            <div className="event-countdown event-inset">
              <span>{details?.venueMark || e.venue_name?.charAt(0)}<small>{details?.venueLabel || e.venue_name}</small></span>
              <span><small>{relative[0]}</small><b>{relative[1]}</b></span>
              <strong>{details?.eventMark || e.title}</strong>
            </div>
            {facts.length>0 && <><h3 className="event-section-label">Night at a glance</h3>
              <dl className="event-glance event-inset">{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></>}
            {e.description && <><h3 className="event-section-label">About this night</h3><p className="wz-ev-desc">{e.description}</p></>}
            {details?.prices && <section className="event-inset"><h3 className="event-section-label">Tickets</h3>{details.prices.map(([name,price])=><p key={name}>{name} · {price}</p>)}</section>}
            <EventCalendar event={e} />
            <EventPassLink eventId={e.id} openPass={id=>{collapse(); nav.openPass(id);}} />
            {!e.ticket_url && e.admission && (
              <p className="wz-ev-line">Admission: {admissionDisplayLabel(e.admission)}</p>
            )}
            {e.ticket_url && (
              <section className="wz-ev-tickets" aria-label="Tickets">
                <p className="eyebrow">Tickets</p>
                {e.admission && <p className="wz-ev-line">{admissionDisplayLabel(e.admission)}</p>}
                <a className="btn-word wz-ev-ticket-btn" href={e.ticket_url} target="_blank" rel="noreferrer">
                  {admissionEventLinkLabel(e.admission)}
                </a>
              </section>
            )}
            <div className="wz-ev-counters">
              <button type="button" className="chip wz-ev-counter"
                style={{ "--chip-edge": "var(--violet)" } as CSSProperties}
                onClick={onGigz}>
                Gigz
              </button>

            </div>
          </div>
        )}

        {tab === "MAPS" && e.lat != null && e.lng != null && (
          <div role="tabpanel" className="wz-ev-panel">
            <div className="wz-ev-map">
              <MapView center={[e.lng, e.lat]} zoom={14} onReady={handleMap} className="wz-ev-map-view" />
            </div>
            <p className="wz-ev-line">{e.venue_name}</p>
            <p className="wz-ev-line mono">{e.address ?? "Address not listed"}</p>
          </div>
        )}

        {tab === "PEOPLE" && (
          <div role="tabpanel" className="wz-ev-panel">
            {details?.people?.map(([name,role])=><div key={name} className="event-inset"><strong>{name}</strong><p>{role}</p></div>)}
            {e.going>0 && <p className="display wz-ev-going">{e.going} going</p>}
            {rsvped && <p className="wz-ev-line">You&apos;re in — this is on your schedule.</p>}
          </div>
        )}

        {tab === "MORE" && (
          <div role="tabpanel" className="wz-ev-panel">
            <EventSubmissions event={e} nav={nav}/>
            {details?.asOf && <p className="wz-ev-line">Design preview · Event information and countdown as shown in the original Yes Coach demo.</p>}
            <dl className="wz-ev-facts">
              {eventTags.length>0 && (
                <div className="wz-ev-fact">
                  <dt className="wz-ev-fact-label">Event types</dt>
                  <dd className="wz-ev-fact-value">{eventTags.join(" · ")}</dd>
                </div>
              )}
              {e.age_requirement?.trim() && (
                <div className="wz-ev-fact">
                  <dt className="wz-ev-fact-label">Age</dt>
                  <dd className="wz-ev-fact-value">{e.age_requirement}</dd>
                </div>
              )}
              {e.day_of_week?.trim() && (
                <div className="wz-ev-fact">
                  <dt className="wz-ev-fact-label">Day</dt>
                  <dd className="wz-ev-fact-value">{e.day_of_week}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {tab === "NEARBY" && (
          <div role="tabpanel" className="wz-ev-panel">
            {details?.nearby?.map(([name,meta])=><div key={name} className="event-inset"><strong>{name}</strong><p>{meta}</p></div>)}
            {nearby.map((n) => (
              <button key={n.id} type="button" className="wz-ev-nearby-row" onClick={() => onOpen(n)}>
                <EventArtwork event={n} small className="wz-event-thumb" loading="lazy"/>
                <span className="wz-event-head-main">
                  <span className="wz-row-title">{n.title}</span>
                  <span className="wz-row-sub">{n.venue_name} · {fmtDayTime(n.date_start)}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      </div>
      <footer className="wz-ev-footer">
        <button type="button" className="wz-ev-arrow" aria-label="Previous event"
          disabled={!prev} onClick={() => prev && onOpen(prev)}>‹</button>
        <button type="button" className="wz-ev-arrow" aria-label="Next event"
          disabled={!next} onClick={() => next && onOpen(next)}>›</button>
        <button type="button" className="wz-ev-arrow wz-ev-share" aria-label="Share event" onClick={share}>↥</button>
        <button type="button"
          aria-pressed={rsvped} className={`btn-word wz-ev-sched${rsvped ? " is-on" : ""}`}
          onClick={() => toggleRsvp(e.id)}>
          {rsvped ? "Interested ✓" : "I’m interested"}
        </button>
        <HeartBtn kind="event" id={e.id} />
      </footer>
    </article>
  );
}

function VenueArtwork({place, compact = false}: {place: BusinessRow; compact?: boolean}) {
  const [index, setIndex] = useState(0);
  const packagedHero = place.venueHero?.match(/\/placez-six\/([\w-]+-hero-720\.webp)$/)?.[1];
  const sources = [...new Set([
    packagedHero ? import.meta.env.BASE_URL + "placez-six/" + packagedHero : place.venueHero,
    place.image_url, place.logoSvg
  ].filter((url): url is string => Boolean(url)))];
  const src = sources[index];
  if (!src) return null;
  return <img src={src} alt="" loading="lazy" decoding="async"
    className={compact ? undefined : src === place.logoSvg ? "scenez-featured-logo" : "place-venue-hero"}
    onError={() => setIndex(i => i + 1)}/>;
}

function OpenPlace({ initial, events, onEvent, nav }: {
  nav:Nav;
  initial: BusinessRow; events: EventRow[]; onEvent(row: EventRow): void;
}) {
  const [place,setPlace] = useState(initial);
  const [tab,setTab] = useState<"info" | "events" | "manage" | "chat">("info");
  useEffect(() => {
    let live = true;
    const refresh = () => api.businesses().then(rows => {
      const next = rows.find(row => row.id === initial.id);
      if (next && live) setPlace(next);
    }).catch(() => {});
    window.addEventListener("catalogue-changed", refresh);
    return () => { live = false; window.removeEventListener("catalogue-changed",refresh); };
  }, [initial.id]);
  const atVenue = events.filter(e => e.venue_name?.trim().toLowerCase() === place.name.trim().toLowerCase());
  const destination = place.address || (place.lat != null && place.lng != null ? [place.lat, place.lng].join(",") : "");
  return <article className="wz-open-card place-detail-card">
    <VenueArtwork key={place.id} place={place}/>
    <div className="wz-ev-info">
      <p className="eyebrow">{[place.type,place.neighborhood].filter(Boolean).join(" · ")}</p>
      <div className="world-section-rail" role="group" aria-label="Place sections">
        {(["info","events","chat","manage"] as const).filter(t=>t!=="manage" || !import.meta.env.VITE_PREVIEW).map(t=><button type="button" key={t} className="chip" aria-pressed={tab===t}
          onClick={()=>setTab(t)}>{t === "chat" ? "Location chat" : t === "manage" ? "Venue tools" : t === "events" ? "Events here" : "Info"}</button>)}
      </div>
      {tab === "chat" && <PlaceRoom refId={String(place.id)} title={place.name}/>}
      {tab === "info" && <>
        {place.description && <p>{place.description}</p>}
        {place.address && <p>{place.address}</p>}{place.hours && <p>{place.hours}</p>}
        <div className="place-detail-actions"><button className="btn-word" onClick={()=>rideTo(nav,place.name)}>Get a ride here</button><HeartBtn kind="business" id={place.id}/>
          {destination && <a className="btn-word" href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination)} target="_blank" rel="noreferrer">Directions</a>}
          {place.website && /^https?:\/\//i.test(place.website) && <a className="btn-word" href={place.website} target="_blank" rel="noreferrer">Website</a>}
          {place.instagram && /^https?:\/\//i.test(place.instagram) && <a className="btn-word" href={place.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        </div>
      </>}
      {tab === "events" && (atVenue.length ? <DrawerCollection title="Events here" rows={atVenue} layout="list" render={e=><button key={e.id} className="world-front" onClick={()=>onEvent(e)}><strong>{e.title}</strong><small>{fmtDayTime(e.date_start)}</small></button>}/> : <p>No upcoming events listed here.</p>)}
      {tab === "manage" && <PlaceClaimActions key={place.id} place={place}/>}
    </div>
  </article>;
}

/* ---------- Placez world ---------- */

export default function Placez({ nav, active, gigz, pendingEventId, pendingBizId, pendingGigId, clearPendingEvent, clearPendingBiz, clearPendingGig }: {
  nav: Nav; active: boolean; gigz?: boolean;
  pendingEventId: number | null; pendingBizId: number | null; pendingGigId: number | null;
  clearPendingEvent(): void; clearPendingBiz(): void; clearPendingGig(): void;
}) {
  const { hearts, rsvps, toggleRsvp, toast } = useStore();
  const [events, setEvents] = useState<EventRow[]>([]);
  const [businesses, setBusinesses] = useState<BusinessRow[]>([]);
  const [gigs, setGigs] = useState<any[]>([]);
  const [cat, setCat] = useState<Cat>("ALL");
  const [hostingOnly, setHostingOnly] = useState(false);
  const [boardPosts, setBoardPosts] = useState<any[]>([]);
  const [boardKind, setBoardKind] = useState("person");
  const [boardBody, setBoardBody] = useState("");
  const [loadError,setLoadError]=useState(false);
  const [attempt,retry]=useState(0);
  const [loaded, setLoaded] = useState(false);
  const { open, collapse } = useDropIns();
  const now = useEventClock(active);
  const upcoming = useMemo(() => events
    .filter(e => eventDate(e.date_end || e.date_start).getTime() > now)
    .sort((a,b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime()), [events,now]);
  const nextAtVenue = useMemo(() => {
    const byName = new Map<string, EventRow>();
    for (const event of upcoming) {
      const name = event.venue_name?.trim().toLowerCase();
      if (name && !byName.has(name)) byName.set(name, event);
    }
    return byName;
  }, [upcoming]);
  const feed=useMemo(()=>{
    const items:({event:EventRow}|{place:BusinessRow})[]=[],seen=new Set<number>();
    const byName=new Map(businesses.map(place=>[place.name.trim().toLowerCase(),place]));
    for(const event of upcoming){
      items.push({event});
      const place=byName.get(event.venue_name?.trim().toLowerCase());
      if(place&&!seen.has(place.id)){seen.add(place.id);items.push({place});}
    }
    for(const place of businesses)if(!seen.has(place.id))items.push({place});
    return items;
  },[businesses,upcoming]);
  const hosting = businesses.filter(place => nextAtVenue.has(place.name.trim().toLowerCase()));
  const openEventCard = useCallback(function show(e: EventRow) {
    open({ id: "event:"+e.id, title:e.title, chrome:"on-art", accent:"var(--red)",
      content:<OpenEvent key={e.id} e={e} venueId={businesses.find(b=>b.name.trim().toLowerCase()===e.venue_name?.trim().toLowerCase())?.id} pool={upcoming} upcoming={upcoming} onOpen={show}
        onGigz={()=>{
          if (nav.openGigz) nav.openGigz();
          else { collapse(); nav.goWorld("placez"); setCat("SERVICES AND SHOPS"); }
        }} nav={nav}/> });
  }, [open,upcoming,collapse,nav,businesses]);
  const openPlace = useCallback((place: BusinessRow) => open({ id:"place:"+place.id, title:place.name,
    content:<OpenPlace nav={nav} initial={place} events={upcoming} onEvent={openEventCard}/> }),[open,upcoming,openEventCard]);
  const openGig = useCallback((g: any) => open({ id:"gig:"+g.id, title:g.title || g.role || g.name,
    accent:"var(--w-gigz)", content:<article className="place-gig-detail">
      <p className="eyebrow">{[g.location,g.gig_date].filter(Boolean).join(" · ")}</p>
      {g.pay || g.compensation ? <p className="chip">{g.pay || g.compensation}</p> : null}
      <p>{g.description}</p>{!import.meta.env.VITE_PREVIEW && <GigActions id={g.id}/>}
    </article> }),[open]);

  useEffect(() => {
    if (!active) return;
    let current=true;
    setLoadError(false);
    Promise.allSettled([api.events(200), api.businesses(), api.gigs()]).then(([e, b, g]) => {
      if(!current)return;
      setLoadError([e,b,g].some(r=>r.status==="rejected"));
      if (e.status === "fulfilled") setEvents(e.value);
      if (b.status === "fulfilled") setBusinesses(b.value);
      if (g.status === "fulfilled") setGigs(g.value);
      setLoaded(true);
    });
    return ()=>{current=false;};
  }, [active,attempt]);

  useEffect(()=>{const reload=()=>retry(n=>n+1);window.addEventListener("event-catalogue-changed",reload);return()=>window.removeEventListener("event-catalogue-changed",reload);},[]);

  useEffect(() => {
    if (!active || cat !== "BOARD") return;
    api.board("placez").then(setBoardPosts).catch(() => {});
  }, [active, cat]);

  // Deep-links: a pending event opens straight into the filled card.
  // Prefer the already-loaded record; fall back to a direct fetch. An id
  // that resolves to nothing clears pending and shows no card.
  useEffect(() => {
    if (!active || pendingEventId == null) return;
    const found = events.find((e) => e.id === pendingEventId);
    if (found) {
      openEventCard(found);
      clearPendingEvent();
      return;
    }
    if (!loaded) return; // wait for the list before deciding it's missing
    let current = true;
    api.event(pendingEventId).then(e => {
      if (!current) return;
      if (e) openEventCard(e);
      else toast("This event is unavailable.");
    }).catch(() => {
      if (current) toast("This event is unavailable.");
    }).finally(() => {
      if (current) clearPendingEvent();
    });
    return () => {current = false;};
  }, [active, pendingEventId, events, loaded, openEventCard, clearPendingEvent, toast]);

  useEffect(() => {
    let active = true;
    const refresh = () => api.businesses().then(rows => {
      if (!active) return;
      setBusinesses(rows);
    }).catch(() => {if(active) toast("Couldn’t refresh places.");});
    window.addEventListener("catalogue-changed",refresh);
    return () => {active=false;window.removeEventListener("catalogue-changed",refresh);};
  },[toast]);

  // A pending business pins its row (heart works through the store).
  // There is no single-business endpoint, so the loaded list is the only source.
  useEffect(() => {
    if (!active || pendingBizId == null) return;
    const found = businesses.find((b) => b.id === pendingBizId);
    if (found) {
      openPlace(found);
      clearPendingBiz();
      return;
    }
    if (!loaded) return;
    toast("This place is unavailable.");clearPendingBiz();
  }, [active, pendingBizId, businesses, loaded, openPlace, clearPendingBiz, toast]);

  useEffect(() => {
    if (!active || pendingGigId == null || !loaded) return;
    const match = gigs.find(row => row.id === pendingGigId);
    if (match) openGig(match);
    else toast("This gig is unavailable.");
    clearPendingGig();
  }, [active,pendingGigId,loaded,gigs,openGig,toast,clearPendingGig]);

  useEffect(()=>{
    let alive = true;
    const refresh = (event:Event) => {
      if ((event as CustomEvent).detail !== "gig") return;
      api.gigs().then(rows=>{if (alive) setGigs(rows);}).catch(()=>{if(alive) toast("Couldn’t refresh Gigz.");});
    };
    window.addEventListener("listing-changed",refresh);
    return ()=>{alive=false; window.removeEventListener("listing-changed",refresh);};
  },[toast]);

  const rsvpEvents = upcoming.filter((e) => rsvps.has(e.id));
  const favBiz = businesses.filter((b) => hearts.has(`business:${b.id}`));
  const favEvents = upcoming.filter((e) => hearts.has(`event:${e.id}`));
  const restaurants = businesses.filter((b) => b.type === "restaurant" || b.type === "cafe");
  const services = businesses.filter((b) => b.type === "service" || b.type === "shop");

  const bizRow = (b: BusinessRow) => (
    <div key={b.id} className="wz-row">
      {b.logoSvg && (
        <img className="wz-row-logo" src={b.logoSvg} alt="" loading="lazy" />
      )}
      <button className="wz-row-main wz-row-open" onClick={()=>openPlace(b)}>
        <span className="wz-row-title">{b.name}</span>
        {b.neighborhood && <span className="wz-row-sub">{b.neighborhood}</span>}
      </button>
      <HeartBtn kind="business" id={b.id} />
    </div>
  );

  const postBoard = async () => {
    if (!boardBody.trim()) return;
    try {
      const created: any = await api.postBoard("placez", boardKind, boardBody.trim());
      if (!created?.id) throw new Error("post not saved");
      setBoardPosts((prev) => [created, ...prev]);
      setBoardBody("");
    } catch {
      // No fabricated local posts: show the failure, keep the text for a retry.
      toast("Couldn't post to the board — check your connection and try again.");
    }
  };

  // Front = decision only: name, when, venue, cost/status. The heart means
  // "I'm interested"; the word button is the RSVP (schedule) toggle. Every
  // action appears once — the full anatomy lives in the opened card.
  const eventCard = (e: EventRow) => {
    const rsvped = rsvps.has(e.id);
    return (
      <article key={e.id} className="wz-event">
        <button className="wz-event-head" onClick={() => openEventCard(e)}>
          <EventArtwork event={e} small className="wz-event-thumb" loading="lazy"/>
          <span className="wz-event-head-main">
            <span className="wz-row-title">{e.title}</span>
            <span className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</span>
          </span>
        </button>
        <div className="wz-event-actions">
          <HeartBtn kind="event" id={e.id} />
          <button className={`btn-word wz-rsvp-btn${rsvped ? " is-on" : ""}`}
            onClick={() => toggleRsvp(e.id)}>
            {rsvped ? "You're in ✓" : "RSVP"}
          </button>
          {e.admission && <span className="chip wz-event-cost">{admissionDisplayLabel(e.admission)}</span>}
        </div>
      </article>
    );
  };

  const gigRail = <><DrawerCollection title="Available gigs" rows={gigs} render={g=>
    <button key={g.id} className="world-front gig-front" onClick={()=>openGig(g)}>
      <small>{[g.role,g.location].filter(Boolean).join(" · ")}</small><strong>{g.title || g.name}</strong>
      <small>{[g.pay || g.compensation,g.gig_date].filter(Boolean).join(" · ")}</small>
    </button>}/>
    {loaded && !gigs.length && !loadError && <p>No gigs posted right now.</p>}
    {!import.meta.env.VITE_PREVIEW && <ListingComposer kind="gig" onSaved={()=>{}}/>}
  </>;
  if (gigz) return <div className="wz">{!loaded && <p role="status">Loading gigs…</p>}
    {loadError && <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry listings</button>}
    {gigRail}</div>;
  return (
    <div className="wz placez-drawer">
      {loadError&&<p role="alert">Some listings couldn’t load. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {/* Categories */}
      <div className="wz-cats" role="tablist" aria-label="Placez categories">
        {CATEGORIES.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c}
            className={`chip wz-cat-chip${cat === c ? " is-on" : ""}`}
            onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <button type="button" className="placez-flyer-entry glass" aria-label="Events · Open Flyer Wall" onClick={nav.openFlyerWall}>
        <img src={import.meta.env.BASE_URL+"brand/headliners/eventz.webp"} alt="Events" />
        <span>Flyer Wall</span><b aria-hidden="true">⌄</b>
      </button>
      {cat==="ALL" && <DrawerCollection title="Up next" rows={feed} render={v=>"event" in v?<DrawerMiniCard key={"e"+v.event.id} event={v.event} now={now} onOpen={openEventCard}/>:<button className="placez-front" key={"p"+v.place.id} onClick={()=>openPlace(v.place)}><VenueArtwork compact place={v.place}/><span><small>{v.place.type}</small><strong>{v.place.name}</strong></span></button>}/>}
      {cat==="PLACES" && businesses.length > 0 && <div className="placez-directory">
        <div className="world-section-rail" role="group" aria-label="Place directory filters">
          <button className="chip" aria-pressed={!hostingOnly} onClick={()=>setHostingOnly(false)}>All places</button>
          <button className="chip" aria-pressed={hostingOnly} onClick={()=>setHostingOnly(true)}>Hosting events · {hosting.length}</button>
        </div>
        <DrawerCollection key={String(hostingOnly)} title="Places" rows={hostingOnly ? hosting : businesses} render={b=>{
          const next = nextAtVenue.get(b.name.trim().toLowerCase());
          return <button key={b.id} className="placez-front" onClick={()=>openPlace(b)}>
            <VenueArtwork place={b} compact/>
            <span><small>{[b.type,b.neighborhood].filter(Boolean).join(" · ")}</small><strong>{b.name}</strong>
              {next && <small className="placez-next-event">Next · {next.title}</small>}
            </span>
          </button>;
        }}/>
        {hostingOnly && !hosting.length && <p className="wz-empty">No places have an upcoming event in this collection.</p>}
      </div>}
      <DrawerCollection title="Your RSVPs" rows={rsvpEvents} render={e=><button key={e.id} className="world-front" onClick={()=>openEventCard(e)}><strong>{e.title}</strong><small>{fmtTimeRange(e)}</small></button>}/>


      <section className="wz-cat-body">
        {cat === "EVENTS" && <>
      <DrawerCollection title="Upcoming events" rows={upcoming} size={6} layout="list" render={eventCard}/>
      {!upcoming.length && !loadError && <p className="wz-empty">{loaded ? "No upcoming events." : "Loading events…"}</p>}
        </>}
        {cat === "FAVORITES" && (
          favBiz.length === 0 && favEvents.length === 0 ? (
            <p className="wz-empty">No favorites yet — heart a place or an event and it lands here.</p>
          ) : (
            <>
              <DrawerCollection title="Favorite places" rows={favBiz} layout="list" render={bizRow}/>
              <DrawerCollection title="Favorite events" rows={favEvents} layout="list" render={(e) => (
                <div key={e.id} className="wz-row">
                  <button type="button" className="wz-row-main wz-row-open" onClick={() => openEventCard(e)}>
                    <span className="wz-row-title">{e.title}</span>
                    <span className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</span>
                  </button>
                  <HeartBtn kind="event" id={e.id} />
                </div>
              )}/>
            </>
          )
        )}

        {cat === "RIDEZ" && (
          <div className="wz-ridez-call">
            <p className="wz-empty">Rides live in the Ridez world — request, match, route.</p>
            <button className="btn-word" style={{ "--btn-edge": "var(--orange)" } as CSSProperties}
              onClick={() => nav.goWorld("ridez")}>
              Open Ridez
            </button>
          </div>
        )}

        {cat === "RESTAURANTS" && (
          restaurants.length === 0
            ? <p className="wz-empty">{loaded ? "No restaurants in the snapshot." : "Loading…"}</p>
            : <DirectoryFilter rows={restaurants} render={bizRow}/>
        )}

        {cat === "NEEDZ" && (
          <div className="wz-needz glass" style={{ "--glass-edge": "var(--acid-green)" } as CSSProperties}>
            <div className="wz-needz-head">
              <h3 className="display">What do you need?</h3>
              <button className="wz-x" aria-label="Close Needz" onClick={() => setCat("FAVORITES")}>✕</button>
            </div>
            {NEED_ROWS.map((r) => (
              <button key={r.label} className="wz-need-row"
                onClick={() => { if (r.action === "services") setCat("SERVICES AND SHOPS"); else { focusResource(({Food:"food","Housing Help":"housing","Health & Dental":"health","Pet Help":"pet","Legal Help":"legal",Community:"community"} as Record<string,string>)[r.label]); nav.openHub("needz"); } }}>
                {r.label}
              </button>
            ))}
            <button className="wz-need-row wz-need-all" onClick={() => nav.openHub("needz")}>
              See all resources →
            </button>
          </div>
        )}

        {cat === "SERVICES AND SHOPS" && (
          <>
            <AddPlace onChoose={nav.openPlace}/>
            {services.length === 0
              ? <p className="wz-empty">{loaded ? "No services or shops in the snapshot." : "Loading…"}</p>
              : <DirectoryFilter rows={services} render={bizRow}/>}
            {gigRail}
          </>
        )}

        {cat === "BOARD" && (
          <div className="wz-board boardz-punk-scope fx">
            <div className="wz-board-composer">
              <select value={boardKind} onChange={(e) => setBoardKind(e.target.value)} aria-label="Post kind">
                <option value="person">Person post</option>
                <option value="ride">Ride post</option>
              </select>
              <input value={boardBody} onChange={(e) => setBoardBody(e.target.value)} maxLength={240}
                placeholder="Post to the Placez board…" aria-label="Board post" />
              <button className="btn-word" onClick={postBoard} disabled={!boardBody.trim()}>Post</button>
            </div>
            {boardPosts.length === 0 && <p className="wz-empty">No board posts yet — rides and people posts only here.</p>}
            <DrawerCollection title="Placez posts" rows={boardPosts} layout="list" render={(p: any, i: number) => {
              const label = p.day_label || p.dayLabel || eventDayCode(p.created_at || new Date().toISOString());
              const title = p.kind === "ride" ? "Ride post" : "Person post";
              return (
                <div key={p.id ?? i} className="wz-post-wrap"
                  style={{ "--c": dayColor(label), transform: `rotate(${((i % 5) - 2) * 0.8}deg)` } as CSSProperties}>
                  <BoardPushPin postKey={`pz-${p.id ?? i}`} />
                  <button className="wz-paper-post" aria-label={`Open ${title.toLowerCase()}: ${p.body}`}
                    onClick={() => open({id:"placez-post:"+p.id, title, accent:dayColor(label),
                      content:<article className="place-board-detail">{p.created_at && <p className="eyebrow">{fmtDayTime(p.created_at)}</p>}<p>{p.body}</p></article>})}>
                    <span className="wz-paper-body">{p.body}</span>
                    <span className="chip wz-paper-kind">{p.kind === "ride" ? "RIDE" : "PERSON"}</span>
                  </button>
                </div>
              );
            }}/>
          </div>
        )}
      </section>


    </div>
  );
}
