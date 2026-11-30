import FlyerWall from "./FlyerWall";
import { DrawerMiniCard } from "../components/board/DrawerMiniCard";
import EventPassLink from "../passes/EventPassLink";
import { AddPlace, PlaceClaimActions } from "../components/PlaceClaimActions";
import { ListingComposer, GigActions } from "./ListingActions";
import { EventArtwork } from "../components/EventArtwork";
import { eventStatus, useEventClock } from "../shared/eventCountdown";
import DirectoryFilter from "./DirectoryFilter";
import EventCalendar from "../components/EventCalendar";
import { admissionDisplayLabel, admissionEventLinkLabel } from "../shared/admission";
import { eventDate } from "../shared/pacific";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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
export function whenLabel(iso: string): string {
  const now = new Date();
  const d = eventDate(iso);
  if (!Number.isFinite(d.getTime())) return "";
  const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" });
  const today = dayFmt.format(now);
  const tomorrow = dayFmt.format(new Date(now.getTime() + 86400000));
  const target = dayFmt.format(d);
  if (target === today) return "TONIGHT";
  if (target === tomorrow) return "TOMORROW";
  return new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", month: "short", day: "numeric" }).format(d).toUpperCase();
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

const CATEGORIES = ["FAVORITES", "RIDEZ", "RESTAURANTS", "NEEDZ", "SERVICES AND SHOPS", "BOARD"] as const;
const shortcutIcons: Record<string,string> = {FAVORITES:"heart", RIDEZ:"car", RESTAURANTS:"food", NEEDZ:"hand", "SERVICES AND SHOPS":"shop"};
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

type EvTab = "INFO" | "MAPS" | "PEOPLE" | "MORE" | "NEARBY";

/* The poster is never stretched and never cropped: it renders at its
   natural aspect (measured on load), width-full, height-capped, letterboxed
   on black. A wide poster therefore sits over the black info section below
   it instead of being pulled tall. The snapshot carries ONE poster per
   event — there is no tall/wide pair to choose between here. */
function EventPoster({ e }: { e: EventRow }) {
  const [aspect, setAspect] = useState<number | null>(null);
  if (!e.poster_image_url) return null;
  const wide = aspect !== null && aspect >= 1.05;
  return (
    <EventArtwork
      event={e}
      className={`wz-ev-poster-img${wide ? " is-wide" : ""}`}
      onLoad={(ev) => {
        const im = ev.currentTarget;
        if (im.naturalHeight > 0) setAspect(im.naturalWidth / im.naturalHeight);
      }}
    />
  );
}

export function OpenEvent({ e, pool, upcoming, onClose, onOpen, onGigz, nav }: {
  e: EventRow;
  pool: EventRow[];
  upcoming: EventRow[];
  onClose(): void;
  onOpen(e: EventRow): void;
  onGigz(): void;
  nav: Nav;
}) {
  const { rsvps, toggleRsvp, toast } = useStore();
  const [tab, setTab] = useState<EvTab>("INFO");
  const closeButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);
  const rsvped = rsvps.has(e.id);
  const dc = dayColor(eventDayCode(e.date_start));

  const nearby = useMemo(() => pool
    .filter((x) => x.id !== e.id && (x.venue_name === e.venue_name
      || (!!e.neighborhood && x.neighborhood === e.neighborhood)))
    .sort((a, b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime())
    .slice(0, 6), [pool, e]);

  // Only tabs with real records render. FEED has no per-event records in the
  // snapshot API, so it never appears here.
  let eventTags:string[]=[];
  try { const tags=JSON.parse(e.event_types||"[]"); if(Array.isArray(tags)) eventTags=tags.filter(t=>typeof t==="string"); }
  catch { if(e.event_types?.trim()) eventTags=[e.event_types.trim()]; }
  const tabs: { key: EvTab; label: string }[] = [
    { key: "INFO", label: "INFO" },
    ...(e.lat != null && e.lng != null ? [{ key: "MAPS", label: "MAPS" } as const] : []),
    ...(e.going > 0 ? [{ key: "PEOPLE", label: "PEOPLE" } as const] : []),
    ...((eventTags.length || e.age_requirement?.trim()) ? [{ key: "MORE", label: "MORE" } as const] : []),
    ...(nearby.length > 0 ? [{ key: "NEARBY", label: "NEARBY" } as const] : []),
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
    <article className="wz-ev-open" onKeyDown={event => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault();
        onClose();
      }
    }}>
      <div className="wz-ev-posterzone">
        {e.poster_image_url ? (
          <EventPoster e={e} />
        ) : (
          <div className="wz-ev-posterless event-motif-ground">
            <EventArtwork event={e} className="event-motif-backdrop"/>
            <span className="wz-ev-tape" style={{ background: dc }} aria-hidden="true" />
            <p className="display wz-ev-posterless-title">{e.title}</p>
          </div>
        )}
        <button ref={closeButton} type="button" className="wz-ev-close" aria-label="Close event" onClick={onClose}>✕</button>
      </div>

      <div className="wz-ev-body">
        {/* Title prints once, in the black info section — never overlaid on
            the poster art. (Production suppresses this when flyer OCR says
            the art already carries the title; the snapshot has no such
            signal, so the info section is where the title lives.) */}
        {e.poster_image_url && <h2 className="display wz-ev-title">{e.title}</h2>}
        <p className="wz-ev-when">
          <span className="chip" style={{ "--chip-edge": dc } as CSSProperties}>{whenLabel(e.date_start)}</span>
          <span>{fmtTimeRange(e)}</span>
        </p>
        <p className="wz-ev-venue">
          {e.venue_name}{e.neighborhood ? ` · ${e.neighborhood}` : ""}
        </p>

        <div className="wz-ev-tabs" role="tablist" aria-label="Event sections">
          {tabs.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key}
              className={`wz-ev-tab display${tab === t.key ? " on" : ""}`}
              onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "INFO" && (
          <div role="tabpanel" className="wz-ev-panel">
            <EventCalendar event={e} />
            <EventPassLink eventId={e.id} openPass={nav.openPass} />
            {e.description && <p className="wz-ev-desc">{e.description}</p>}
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
            {/* Counters: gig_posts carry no event link and there is no
                carpool count source, so both read as a dash — never a
                fabricated number. The chips are doors into their lanes. */}
            <div className="wz-ev-counters">
              <button type="button" className="chip wz-ev-counter"
                style={{ "--chip-edge": "var(--violet)" } as CSSProperties}
                onClick={onGigz}>
                GIGZ · —
              </button>
              <button type="button" className="chip wz-ev-counter"
                style={{ "--chip-edge": "var(--orange)" } as CSSProperties}
                onClick={() => nav.goWorld("ridez")}>
                CARPOOL · —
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
            <p className="display wz-ev-going">{e.going} going</p>
            {rsvped && <p className="wz-ev-line">You&apos;re in — this is on your schedule.</p>}
          </div>
        )}

        {tab === "MORE" && (
          <div role="tabpanel" className="wz-ev-panel">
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

      <footer className="wz-ev-footer">
        <button type="button" className="wz-ev-arrow" aria-label="Previous event"
          disabled={!prev} onClick={() => prev && onOpen(prev)}>‹</button>
        <button type="button" className="wz-ev-arrow" aria-label="Next event"
          disabled={!next} onClick={() => next && onOpen(next)}>›</button>
        <button type="button" className="btn-word wz-ev-share" onClick={share}>Share</button>
        <button type="button"
          className={`btn-word wz-ev-sched${rsvped ? " is-on" : ""}`}
          onClick={() => toggleRsvp(e.id)}>
          {rsvped ? "On Your Schedule ✓" : "Add to Schedule"}
        </button>
        <HeartBtn kind="event" id={e.id} />
      </footer>
    </article>
  );
}

/* ---------- Placez world ---------- */

export default function Placez({ nav, active, boardOnly = false, pendingEventId, pendingBizId, pendingGigId, clearPendingEvent, clearPendingBiz, clearPendingGig }: {
  nav: Nav; active: boolean; boardOnly?: boolean;
  pendingEventId: number | null; pendingBizId: number | null; pendingGigId: number | null;
  clearPendingEvent(): void; clearPendingBiz(): void; clearPendingGig(): void;
}) {
  const { hearts, rsvps, toggleRsvp, toast } = useStore();
  const [events, setEvents] = useState<EventRow[]>([]);
  const [businesses, setBusinesses] = useState<BusinessRow[]>([]);
  const [openGig, setOpenGig] = useState<number|null>(null);
  const [gigs, setGigs] = useState<any[]>([]);
  const [bulletin, setBulletin] = useState(() => new URLSearchParams(location.search).get("open") === "bulletin");
  const swipeStart = useRef<{x:number;y:number} | null>(null);
  const [cat, setCat] = useState<Cat>("FAVORITES");
  const [openRow, setOpenRow] = useState<EventRow | null>(null);
  const [pinnedBiz, setPinnedBiz] = useState<BusinessRow | null>(null);
  const [boardPosts, setBoardPosts] = useState<any[]>([]);
  const [boardKind, setBoardKind] = useState("person");
  const [boardBody, setBoardBody] = useState("");
  const [loadError,setLoadError]=useState(false);
  const [attempt,retry]=useState(0);
  const [loaded, setLoaded] = useState(false);
  const [highlightGigId, setHighlightGigId] = useState<number | null>(null);
  const gigHiTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const savedScrollRef = useRef(0);
  const eventOpenerId = useRef<string | null>(null);
  const openRowRef = useRef<EventRow | null>(null);
  openRowRef.current = openRow;

  const sheetScroller = useCallback((): HTMLElement | null =>
    rootRef.current?.closest(".drawer-scroll") as HTMLElement | null, []);

  // Card-open law: the card grows from its slot and fills the drawer — the
  // sheet rises to full and the whole world view swaps to the opened card.
  // Closing shrinks it back into its exact slot: the list returns and the
  // saved scroll offset is restored.
  const openEventCard = useCallback((e: EventRow, opener?: HTMLElement) => {
    const swapping = openRowRef.current !== null;
    if (!swapping) {
      savedScrollRef.current = sheetScroller()?.scrollTop ?? 0;
      eventOpenerId.current = opener?.id || null;
    }
    setOpenRow(e);
    nav.setDetent("full");
    if (swapping) {
      requestAnimationFrame(() => {
        const s = sheetScroller();
        if (s) s.scrollTop = 0;
      });
    }
  }, [nav, sheetScroller]);

  const closeEventCard = useCallback(() => {
    setOpenRow(null);
    nav.setDetent("rest");
    const y = savedScrollRef.current;
    const openerId = eventOpenerId.current;
    eventOpenerId.current = null;
    // The Drawer zeroes its scroller on detent change; restore after it.
    requestAnimationFrame(() => {
      const s = sheetScroller();
      if (s) s.scrollTop = y;
      if (openerId && document.activeElement === document.body) {
        document.getElementById(openerId)?.focus({ preventScroll: true });
      }
    });
    setTimeout(() => {
      const s = sheetScroller();
      if (s) s.scrollTop = y;
    }, 90);
  }, [nav, sheetScroller]);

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

  useEffect(() => {
    if (!active || cat !== "BOARD") return;
    api.board("placez").then(setBoardPosts).catch(() => {});
  }, [active, cat]);

  // World switch resets the open card (App returns the sheet to rest).
  useEffect(() => {
    if (!active) {setOpenRow(null);setPinnedBiz(null);}
  }, [active]);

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
    clearPendingEvent();
    api.event(pendingEventId)
      .then((e) => { if (e) openEventCard(e); })
      .catch(() => toast("This event is unavailable."));
  }, [active, pendingEventId, events, loaded, openEventCard, clearPendingEvent]);

  useEffect(() => {
    let active = true;
    const refresh = () => api.businesses().then(rows => {
      if (!active) return;
      setBusinesses(rows);
      setPinnedBiz(old => old ? rows.find(row => row.id === old.id) || null : null);
    }).catch(() => {if(active) toast("Couldn’t refresh places.");});
    window.addEventListener("catalogue-changed",refresh);
    return () => {active=false;window.removeEventListener("catalogue-changed",refresh);};
  },[toast]);

  // An owner in another session may have just approved a new directory entry.
  useEffect(() => {
    if (!active || pendingBizId == null) return;
    const show = (place: BusinessRow) => {
      savedScrollRef.current = sheetScroller()?.scrollTop || 0;
      setOpenRow(null);
      setPinnedBiz(place);
      nav.setDetent("full");
      clearPendingBiz();
    };
    const cached = businesses.find(place => place.id === pendingBizId);
    if (cached) {
      show(cached);
      return;
    }
    if (!loaded) return;
    let current = true;
    api.businesses().then(rows => {
      if (!current) return;
      const place = rows.find(row => row.id === pendingBizId);
      if (place) {
        show(place);
        setBusinesses(rows);
      } else {
        toast("This place is unavailable.");
        clearPendingBiz();
      }
    }).catch(() => {
      if (current) {
        toast("Couldn’t load this place.");
        clearPendingBiz();
      }
    });
    return () => { current = false; };
  }, [active, pendingBizId, businesses, loaded]);

  // A pending gig (deep link from the inbox) lands on SERVICES AND SHOPS
  // with the gig row revealed and ringed. An id that resolves to nothing
  // still lands on the category — never a dead end.
  useEffect(() => {
    if (!active || pendingGigId == null) return;
    if (bulletin) { setBulletin(false); return; }
    if (openRow) {
      // An opened event card hides the list; close it and let the effect
      // run again against the restored list.
      setOpenRow(null);
      nav.setDetent("rest");
      return;
    }
    if (cat !== "SERVICES AND SHOPS") {
      setCat("SERVICES AND SHOPS");
      return;
    }
    if (!loaded) return; // wait for gigs before deciding it's missing
    const el = rootRef.current?.querySelector(`[data-gig-id="${pendingGigId}"]`);
    if (el) {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      setOpenGig(pendingGigId);
      setHighlightGigId(pendingGigId);
      if (gigHiTimer.current) clearTimeout(gigHiTimer.current);
      gigHiTimer.current = setTimeout(() => setHighlightGigId(null), 2600);
    }
    clearPendingGig();
  }, [active, bulletin, pendingGigId, openRow, cat, loaded, gigs, nav, clearPendingGig]);

  useEffect(()=>{
    let alive = true;
    const refresh = (event:Event) => {
      if ((event as CustomEvent).detail !== "gig") return;
      api.gigs().then(rows=>{if (alive) setGigs(rows);}).catch(()=>{if(alive) toast("Couldn’t refresh Gigz.");});
    };
    window.addEventListener("listing-changed",refresh);
    return ()=>{alive=false; window.removeEventListener("listing-changed",refresh);};
  },[toast]);

  const now = useEventClock(active);
  const upcoming = useMemo(() => {
    return [...events]
      .filter((e) => Number.isFinite(eventDate(e.date_start).getTime()) && eventDate(e.date_end || e.date_start).getTime() > now)
      .sort((a, b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime());
  }, [events, now]);
  const nearTerm = upcoming.filter(event => eventDate(event.date_start).getTime() < now + 3 * 86400000);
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
      <button className="wz-row-main wz-row-open" onClick={()=>{savedScrollRef.current=sheetScroller()?.scrollTop||0;setPinnedBiz(b);nav.setDetent("full");}}>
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
        <button id={`placez-event-${e.id}`} className="wz-event-head" onClick={event => openEventCard(e, event.currentTarget)}>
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

  if(pinnedBiz){
    const place=pinnedBiz;
    const atVenue=events.filter(e=>e.venue_name && e.venue_name.trim().toLowerCase()===place.name.trim().toLowerCase());
    return <div className="wz wz-open-state" ref={rootRef}><article className="wz-open-card">
      <div className="wz-pin-head"><h2 className="display">{place.name}</h2>
        <button className="wz-x" aria-label="Close place" onClick={()=>{setPinnedBiz(null);closeEventCard();}}>✕</button></div>
      {place.venueHero && <img className="place-venue-hero" src={place.venueHero} alt={place.name+" exterior artwork"} onError={e=>{e.currentTarget.hidden=true;}}/>}
      {place.logoSvg&&<img className="scenez-featured-logo" src={place.logoSvg} alt=""/>}
      {place.description&&<p>{place.description}</p>}
      {place.address&&<p>{place.address}</p>}{place.hours&&<p>{place.hours}</p>}
      {place.website&&/^https?:\/\//i.test(place.website)&&<a className="btn-word" href={place.website} target="_blank" rel="noreferrer">Visit website</a>}
      {atVenue.length>0&&<section><h3>Events here</h3>{atVenue.map(e=><button id={`placez-venue-event-${e.id}`} className="notif-row" key={e.id} onClick={event=>openEventCard(e, event.currentTarget)}>{e.title} · {fmtDayTime(e.date_start)}</button>)}</section>}
      <PlaceClaimActions key={place.id} place={place}/>
      <footer className="wz-ev-footer"><HeartBtn kind="business" id={place.id}/></footer>
    </article></div>;
  }
  return (
    <div ref={rootRef}>
      {openRow && <div className="wz wz-open-state"><OpenEvent
          key={openRow.id}
          e={openRow}
          pool={events}
          upcoming={upcoming}
          onClose={closeEventCard}
          onOpen={openEventCard}
          onGigz={() => { if(boardOnly) nav.goWorld("placez"); closeEventCard(); setBulletin(false); setCat("SERVICES AND SHOPS"); }}
          nav={nav}
        /></div>}
      <div className="wz" style={openRow ? { display: "none" } : undefined}
      onTouchStart={e => {
        const target = e.target as Element;
        if (boardOnly || target.closest(".board-rail,.wz-cats,.wz-rsvp-strip,input,select,textarea")) return;
        swipeStart.current = {x:e.touches[0].clientX, y:e.touches[0].clientY};
      }}
      onTouchCancel={() => { swipeStart.current = null; }}
      onTouchEnd={e => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 64 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
          setBulletin(dx < 0);
          sheetScroller()?.scrollTo({top:0});
        }
      }}>
      {loadError&&<p role="alert">Some listings couldn’t load. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {!boardOnly && <nav className="md-lips" aria-label="Placez drawer pages">
        <button type="button" className="md-lip" onClick={() => {setBulletin(!bulletin); sheetScroller()?.scrollTo({top:0});}}
          aria-label={bulletin ? "Previous drawer page: Discover" : "Next drawer page: Bulletin board"}>
          {bulletin ? "‹ Back" : "Bulletin board ›"}
        </button>
      </nav>}
      {boardOnly || bulletin ? <FlyerWall nav={nav} onPoster={openEventCard} /> : <>
      <p className="eyebrow">Placez + Events · Part of Zaylist</p>
      <button className="kit-search" onClick={nav.openSearch}>Search places, events, resources</button>
      <button className="kit-flyer-entry" onClick={()=>{setBulletin(true);sheetScroller()?.scrollTo({top:0});}}>
        <img src={import.meta.env.BASE_URL+"brand/headliners/eventz.webp"} alt=""/><strong>Flyer Wall</strong><span aria-hidden="true">›</span>
      </button>
      {/* Categories */}
      <div className="wz-cats" role="tablist" aria-label="Placez categories">
        {CATEGORIES.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c}
            className={`chip wz-cat-chip${cat === c ? " is-on" : ""}`}
            onClick={() => {setCat(c); requestAnimationFrame(()=>rootRef.current?.querySelector(".wz-cat-body")?.scrollIntoView({block:"start"}));}}>
            {shortcutIcons[c] && <img alt="" src={import.meta.env.BASE_URL+"brand/drawer-shortcuts/"+shortcutIcons[c]+".svg"}/>}
            {c}
          </button>
        ))}
      </div>

      {upcoming[0] && <section aria-label="What's next">
        <p className="eyebrow">What's next</p>
        <article className="drawer-count">
          <div className="drawer-count__art"><EventArtwork event={upcoming[0]} /></div>
          <button type="button" className="drawer-count__open" onClick={e => openEventCard(upcoming[0],e.currentTarget)}>
            <span>{eventStatus(upcoming[0],now)}</span><strong>{upcoming[0].title}</strong><span>{upcoming[0].venue_name}</span>
          </button>
        </article>
      </section>}
      <section aria-label="Upcoming event flyers">
        <p className="eyebrow">{nearTerm.length ? "Next 3 days" : "Coming up"}</p>
        <div className="board-rail discovery-rail">
          {(nearTerm.length ? nearTerm : upcoming).slice(0,12).map(e =>
            <DrawerMiniCard key={e.id} event={e} now={now} onOpen={openEventCard} />)}
        </div>
        {!upcoming.length && <p className="wz-empty">{loaded ? "No upcoming events." : "Loading events…"}</p>}
      </section>
      {/* Your RSVPs */}
      <section>
        <p className="eyebrow">Your RSVPs</p>
        {rsvpEvents.length === 0 ? (
          <p className="wz-empty">Nothing saved yet — tap ♡ on an event.</p>
        ) : (
          <div className="wz-rsvp-strip">
            {rsvpEvents.map((e) => (
              <button key={e.id} id={`placez-rsvp-${e.id}`} className="chip wz-rsvp-chip" onClick={event => openEventCard(e, event.currentTarget)}>
                {e.title} · {whenLabel(e.date_start)}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="wz-cat-body">
        {cat === "FAVORITES" && (
          favBiz.length === 0 && favEvents.length === 0 ? (
            <p className="wz-empty">No favorites yet — heart a place or an event and it lands here.</p>
          ) : (
            <>
              {favBiz.map(bizRow)}
              {favEvents.map((e) => (
                <div key={e.id} className="wz-row">
                  <button type="button" id={`placez-favorite-${e.id}`} className="wz-row-main wz-row-open" onClick={event => openEventCard(e, event.currentTarget)}>
                    <span className="wz-row-title">{e.title}</span>
                    <span className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</span>
                  </button>
                  <HeartBtn kind="event" id={e.id} />
                </div>
              ))}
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
            <p className="eyebrow wz-gigz-head" style={{ color: "var(--violet)" } as CSSProperties}>Gigz</p>
            {!import.meta.env.VITE_PREVIEW && <ListingComposer kind="gig" onSaved={()=>setOpenGig(null)}/>}
            {gigs.length === 0 ? (
              <p className="wz-empty">No gigs posted right now.</p>
            ) : gigs.map((g: any, i: number) => (
              <details key={g.id ?? i} className="wz-gig-row" data-gig-id={g.id ?? ""} open={openGig===g.id}
                onToggle={event=>{if(event.currentTarget.open)setOpenGig(g.id);else setOpenGig(prev=>prev===g.id?null:prev);}}
                style={highlightGigId != null && g.id === highlightGigId
                  ? { boxShadow: "0 0 0 2px var(--violet)", borderRadius: 12 } as CSSProperties
                  : undefined}>
                <summary className="wz-row wz-row-main">
                  <span className="wz-row-title">{g.title || g.role || g.name || "Gig"}</span>
                  <span className="wz-row-sub">
                    {[g.location, g.pay || g.compensation, g.gig_date].filter(Boolean).join(" · ") || "Details in the post"}
                  </span>
                </summary><p>{g.description}</p>
                {openGig===g.id && !import.meta.env.VITE_PREVIEW && <GigActions id={g.id}/>}
              </details>
            ))}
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
            {boardPosts.map((p: any, i: number) => {
              const label = p.day_label || p.dayLabel || eventDayCode(p.created_at || new Date().toISOString());
              return (
                <div key={p.id ?? i} className="wz-post-wrap"
                  style={{ "--c": dayColor(label), transform: `rotate(${((i % 5) - 2) * 0.8}deg)` } as CSSProperties}>
                  <BoardPushPin postKey={`pz-${p.id ?? i}`} />
                  <div className="wz-paper-post">
                    <span className="wz-paper-body">{p.body}</span>
                    <span className="chip wz-paper-kind">{p.kind === "ride" ? "RIDE" : "PERSON"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Events */}
      <section className="wz-events">
        {upcoming.length === 0 && <p className="wz-empty">{loaded ? "No upcoming events." : "Loading events…"}</p>}
        {upcoming.map((e) => eventCard(e))}
      </section>
      </>}
      </div>
    </div>
  );
}
