import EventSubmissions from "../events/EventSubmissions";
import {rideTo} from "./worldHandoffs";
import {PlaceRoom} from "../inbox/RoomChat";
import { useDropIns, type DropIn } from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";
import {GrowingGrid,venueIndex} from "./PlacezGrid";
import venuePhotos from "./venue-photos.json";
import "./placez-grid.css";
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

function OpenEvent({ e, pool, upcoming, onOpen, onGigz, nav, onVenue }: {
  e: EventRow; onVenue?:()=>void;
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
    Number.isFinite(end.getTime()) && ["Ends",time(end)],
    e.address && ["Address", e.address]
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
    <article className={"wz-ev-open"+(details?" reference-event":" listed-event")}>
      <div className="event-sheet-scroll">
      <EventBlendHeader key={e.id} event={e} when={fmtDayTime(e.date_start)} onVenue={onVenue}/>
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
            {details && <div className="event-inset event-attendance"><strong>{rsvped ? "Going" : "Attendance"}{e.is_public ? " · Public" : ""}</strong>
              <small>{rsvped ? "On your schedule." : "Add this event to your schedule."}</small></div>}
            {details ? <><h3 className="event-section-label">Event details</h3>
            <div className="event-countdown event-inset">
              <span>{details?.venueMark || e.venue_name?.charAt(0)}<small>{details?.venueLabel || e.venue_name}</small></span>
              <span><small>{relative[0]}</small><b>{relative[1]}</b></span>
              <strong>{details?.eventMark || e.title}</strong>
            </div>
            </> : <p className="event-time-left"><span>{relative[0]}</span><strong>{relative[1]}</strong></p>}
            {facts.length>0 && <>{details && <h3 className="event-section-label">Night at a glance</h3>}
              <dl className="event-glance event-inset">{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></>}
            {e.description && <><h3 className="event-section-label">About this night</h3><p className="wz-ev-desc">{e.description}</p></>}
            {details?.prices && <section className="event-inset"><h3 className="event-section-label">Tickets</h3>{details.prices.map(([name,price])=><p key={name}>{name} · {price}</p>)}</section>}
            <EventCalendar event={e} />
            <EventPassLink eventId={e.id} openPass={id=>{collapse(); nav.openPass(id);}} />
            {details && !e.ticket_url && e.admission && (
              <p className="wz-ev-line">Admission: {admissionDisplayLabel(e.admission)}</p>
            )}
            {e.ticket_url && (
              <section className="wz-ev-tickets" aria-label="Tickets">
                <p className="eyebrow">Tickets</p>
                {details && e.admission && <p className="wz-ev-line">{admissionDisplayLabel(e.admission)}</p>}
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

type VenuePhoto = {file:string; street:string; caption?:string; year:string; author:string; source:string; license:string; licenseUrl:string};
const photoByName:Record<string,VenuePhoto> = venuePhotos;
function venueVisual(place:BusinessRow) {
  const photo = photoByName[place.name];
  const street = place.address?.split(",")[0].trim().toLowerCase();
  if (photo && street === photo.street.toLowerCase()) return {file:photo.file,photo};
  if (place.name === "Hawks PDX" && street === "335 se 99th ave") return {file:"hawks-pdx.webp",photo:null};
  return null;
}

function VenueArtwork({place, compact = false, lead = false}: {place: BusinessRow; compact?: boolean; lead?: boolean}) {
  const [index, setIndex] = useState(0);
  const visual = venueVisual(place);
  const photoUrl = visual && import.meta.env.BASE_URL+"placez-photos/"+visual.file;
  const hero = place.venueHero?.match(/\/placez-six\/([\w-]+-hero-720\.webp)$/)?.[1];
  const sources = [
    photoUrl && {url:photoUrl,mark:false},
    place.venueHero && {url:hero ? import.meta.env.BASE_URL+"placez-six/"+hero : place.venueHero,mark:false},
    place.logoSvg && {url:place.logoSvg,mark:true},
    place.image_url && {url:place.image_url,mark:/logo/i.test(place.image_url)}
  ].filter((item):item is {url:string;mark:boolean}=>!!item);
  const source = sources[index];
  if (!source) return compact ? <span className="venue-initial" aria-hidden="true">{place.name.trim()[0]}</span> : null;
  const url = compact && !lead && source.url===photoUrl ? source.url.replace(".webp","-thumb.webp") : source.url;
  return <img src={url} alt="" loading={lead?"eager":"lazy"} decoding="async"
    className={source.mark ? compact ? "place-mark" : "scenez-featured-logo" : "place-venue-hero"}
    onError={() => setIndex(i => i + 1)}/>;
}

function VenueCredit({place}:{place:BusinessRow}) {
  const visual = venueVisual(place);
  if (!visual) return null;
  const photo = visual.photo;
  return <details className="place-image-credit"><summary>{photo ? "Photo credit" : "Artwork credit"}</summary>
    {photo ? <p>{photo.caption ? photo.caption+" · " : ""}{photo.year} · <a href={photo.source} target="_blank" rel="noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>. Resized for display.</p>
    : <p>Exterior illustration based on the <a href="https://hawkspdx.com/our-new-location" target="_blank" rel="noreferrer">Hawks PDX location photograph</a>.</p>}
  </details>;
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
  const atVenue = events;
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
        <VenueCredit place={place}/>
      </>}
      {tab === "events" && (atVenue.length ? <DrawerCollection title="Events here" rows={atVenue} layout="list" render={e=><button key={e.id} className="world-front" onClick={()=>onEvent(e)}><strong>{e.title}</strong><small>{fmtDayTime(e.date_start)}</small></button>}/> : <p>No upcoming events listed here.</p>)}
      {tab === "manage" && <PlaceClaimActions key={place.id} place={place}/>}
    </div>
  </article>;
}

function placeCard(place:BusinessRow,events:EventRow[],nav:Nav,onEvent:(event:EventRow)=>void):DropIn{
  return {id:"place:"+place.id,title:place.name,presentation:"place",content:<OpenPlace initial={place} events={events} nav={nav} onEvent={onEvent}/>};
}

export function useOpenEventCard(nav:Nav,places:BusinessRow[],upcoming:EventRow[]){
  const {open}=useDropIns(),index=useMemo(()=>venueIndex(places,upcoming),[places,upcoming]);
  return useCallback(function show(e:EventRow){
    const venue=index.venues.get(e.id) || venueIndex(places,[e]).venues.get(e.id);
    const onVenue=venue?()=>open(placeCard(venue,index.shows.get(venue.id)||[],nav,show)):undefined;
    open({id:"event:"+e.id,title:e.title,chrome:"on-art",accent:"var(--red)",presentation:"event",
      content:<OpenEvent key={e.id} e={e} onVenue={onVenue} pool={upcoming} upcoming={upcoming} onOpen={show}
        onGigz={()=>nav.openGigz?nav.openGigz():nav.goWorld("placez")} nav={nav}/>});
  },[open,index,nav,upcoming,places]);
}

const whenDate=new Intl.DateTimeFormat("en-US",{timeZone:TZ,weekday:"short",month:"short",day:"numeric"});
const whenTime=new Intl.DateTimeFormat("en-US",{timeZone:TZ,hour:"numeric",minute:"2-digit"});
function VenueProgram({place,shows,lead,now,seePlace,seeEvent}:{place:BusinessRow;shows:EventRow[];lead:boolean;now:number;seePlace:()=>void;seeEvent:(e:EventRow)=>void}){
  const soonest=shows[0],featured=shows.find(e=>e.poster_image_url && e.date_start.slice(0,10)===soonest.date_start.slice(0,10))||soonest;
  const start=eventDate(featured.date_start), hasScene=!!(venueVisual(place)||place.venueHero);
  return <article className={"place-program"+(lead?" is-lead":"")}>
    <button type="button" className="program-event" aria-label={"Open event: "+featured.title} onClick={()=>seeEvent(featured)}>
      <span className="program-media" aria-hidden="true">{lead && hasScene
        ? <VenueArtwork place={place} compact lead/>
        : <EventArtwork event={featured} small loading={lead?"eager":"lazy"}/>}</span>
      <span className="program-event-copy"><time dateTime={featured.date_start}>{start.getTime()<=now?"On now":whenDate.format(start)+" · "+whenTime.format(start)}</time>
        <strong>{featured.title}</strong></span>
    </button>
    <button type="button" className="program-venue" onClick={seePlace} aria-label={"Open venue: "+place.name}>
      <span>{place.name}</span><span className="program-location">{place.neighborhood}</span><span className="venue-arrow" aria-hidden="true">↗</span>
    </button>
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
  const [moreOpen,setMoreOpen]=useState(false);
  const [hostingOnly, setHostingOnly] = useState(false);
  const [boardPosts, setBoardPosts] = useState<any[]>([]);
  const [boardKind, setBoardKind] = useState("person");
  const [boardBody, setBoardBody] = useState("");
  const [loadError,setLoadError]=useState(false);
  const [attempt,retry]=useState(0);
  const [loaded, setLoaded] = useState(false);
  const { open } = useDropIns();
  const now = useEventClock(active);
  const upcoming = useMemo(() => events
    .filter(e => eventDate(e.date_end || e.date_start).getTime() > now)
    .sort((a,b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime()), [events,now]);
  const programme=useMemo(()=>venueIndex(businesses,upcoming),[businesses,upcoming]);
  const hosting=useMemo(()=>[...programme.shows.keys()].map(id=>businesses.find(p=>p.id===id)!).filter(Boolean),[programme,businesses]);
  const directory=useMemo(()=>[...businesses].sort((a,b)=>{
    const first=programme.shows.get(a.id)?.[0],second=programme.shows.get(b.id)?.[0];
    if(first && second)return eventDate(first.date_start).getTime()-eventDate(second.date_start).getTime();
    return Number(Boolean(second))-Number(Boolean(first)) || Number(!!venueVisual(b))-Number(!!venueVisual(a)) || Number(Boolean(b.venueHero))-Number(Boolean(a.venueHero)) || a.name.localeCompare(b.name);
  }),[businesses,programme]);
  const unlisted=useMemo(()=>upcoming.filter(e=>!programme.venues.has(e.id)).slice(0,3),[upcoming,programme]);
  const openEventCard=useOpenEventCard(nav,businesses,upcoming);
  const openPlace=useCallback((place:BusinessRow)=>open(placeCard(place,programme.shows.get(place.id)||[],nav,openEventCard)),[open,programme,openEventCard,nav]);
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
            <time className="placez-list-date" dateTime={e.date_start}>{fmtDayTime(e.date_start)}</time>
            <span className="wz-row-title">{e.title}</span>
            <span className="wz-row-sub">{e.venue_name}</span>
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
  const wallLink=<button type="button" className="placez-wall-link" aria-label="Events · Open Flyer Wall" onClick={nav.openFlyerWall}>
    <span>Flyer Wall</span><span aria-hidden="true">↗</span></button>;
  if (gigz) return <div className="wz">{!loaded && <p role="status">Loading gigs…</p>}
    {loadError && <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry listings</button>}
    {gigRail}</div>;
  return (
    <div className="wz placez-drawer">
      {loadError&&<p role="alert">Some listings couldn’t load. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {/* Categories */}
      <div className="placez-nav" onKeyDown={e=>{if(e.key==="Escape")setMoreOpen(false);}}>
        <div className="placez-nav-primary" role="tablist" aria-label="Placez categories">
          {CATEGORIES.slice(0,3).map(c=><button key={c} type="button" role="tab" aria-selected={cat===c}
            className="chip" onClick={()=>{setCat(c);setMoreOpen(false);}} aria-label={c}>{c.charAt(0)+c.slice(1).toLowerCase()}</button>)}
          <button type="button" className="chip placez-more-toggle" aria-expanded={moreOpen} aria-controls="placez-more-pages"
            onClick={()=>setMoreOpen(v=>!v)}>{CATEGORIES.slice(3).some(c=>cat===c)?cat==="SERVICES AND SHOPS"?"Services":cat:"More"} <span aria-hidden="true">{moreOpen?"⌃":"⌄"}</span></button>
        </div>
        {moreOpen&&<div className="placez-nav-more" id="placez-more-pages" role="group" aria-label="More Placez pages">
          {CATEGORIES.slice(3).map(c=><button key={c} type="button" aria-pressed={cat===c} onClick={()=>{setCat(c);setMoreOpen(false);}} aria-label={c}>{c.charAt(0)+c.slice(1).toLowerCase()}</button>)}
        </div>}
      </div>
      {cat==="ALL"&&<div className="placez-feed-head"><h2 className="placez-section-title">On the calendar</h2>{wallLink}</div>}
      {cat!=="ALL"&&cat!=="PLACES"&&cat!=="EVENTS"&&wallLink}
      {cat==="ALL"&&(hosting.length>0||unlisted.length>0)&&<section aria-label="Venues and upcoming events" className="place-programmes">
        {hosting.slice(0,3).map((p,i)=><VenueProgram key={p.id} lead={i===0} place={p} shows={programme.shows.get(p.id)!} now={now} seePlace={()=>openPlace(p)} seeEvent={openEventCard}/>)}
        {unlisted.map(e=><button type="button" key={e.id} className="placez-unlisted-event" onClick={()=>openEventCard(e)}>
          <EventArtwork event={e} small loading="lazy"/><span><small>{e.venue_name} · {fmtDayTime(e.date_start)}</small><strong>{e.title}</strong></span></button>)}
      </section>}
      {(cat==="PLACES"||cat==="ALL")&&<section className="placez-directory">
        <header className="placez-directory-head"><h2 className="placez-section-title">Places</h2>
          {cat==="PLACES"&&wallLink}{cat==="PLACES"&&<button type="button" className="chip" aria-pressed={hostingOnly} onClick={()=>setHostingOnly(!hostingOnly)}>Hosting events</button>}
          {cat==="ALL"&&<button type="button" className="directory-more" onClick={()=>setCat("PLACES")}>All places ↗</button>}</header>
        <GrowingGrid key={cat+String(hostingOnly)} items={cat==="ALL"?directory.filter(p=>!programme.shows.has(p.id)).slice(0,9):hostingOnly?hosting:directory} label="Places" className="placez-venue-grid" render={p=><article key={p.id} className="placez-tile">
          <button type="button" className="placez-venue-link" onClick={()=>openPlace(p)} aria-label={"Open venue: "+p.name}>
            <span className="placez-venue-art"><VenueArtwork place={p} compact/></span>
            <strong>{p.name}</strong><small>{p.neighborhood||p.type}</small>
          </button>
          {programme.shows.has(p.id)&&<button type="button" className="placez-venue-next" onClick={()=>openEventCard(programme.shows.get(p.id)![0])} aria-label={"Open next event: "+programme.shows.get(p.id)![0].title}><span>Next ↗</span>{programme.shows.get(p.id)![0].title}</button>}
        </article>}/>
        {hostingOnly&&cat==="PLACES"&&!hosting.length&&loaded&&<p className="wz-empty">No venues have upcoming events in this collection.</p>}
      </section>}
      <DrawerCollection title="Your RSVPs" rows={rsvpEvents} render={e=><button key={e.id} className="world-front" onClick={()=>openEventCard(e)}><strong>{e.title}</strong><small>{fmtTimeRange(e)}</small></button>}/>


      <section className="wz-cat-body">
        {cat === "EVENTS" && <>
          <header className="placez-feed-head"><h2 className="placez-section-title">Upcoming events</h2>{wallLink}</header>
          <DrawerCollection title="Upcoming events" showHeading={false} rows={upcoming} size={6} layout="list" render={eventCard}/>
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
