import { admissionDisplayLabel } from "../shared/admission";
import { EventArtwork } from "../components/EventArtwork";
import { eventStatus, useEventClock } from "../shared/eventCountdown";
import { eventDate } from "../shared/pacific";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { api, type EventRow } from "../api";
import type { Nav } from "../store";
import BoardPushPin from "../mizzed/BoardPushPin";
import { dayColor } from "../mizzed/Mizzed";
import { fmtDayTime, eventDayCode } from "./Placez";
import "../mizzed/push-pins.css";
import "../mizzed/distortion.css";
import "./worlds.css";

const TZ = "America/Los_Angeles";
type Filter = "ALL" | "TODAY" | "WEEKEND";

function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" }).format(d);
}
const pacificDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
});
function dayNumber(date: Date) {
  const parts = pacificDate.formatToParts(date);
  const part = (type: string) => Number(parts.find(entry => entry.type === type)?.value);
  return Date.UTC(part("year"), part("month") - 1, part("day")) / 86400000;
}

const EVENT_FILTERS=["SEX POSITIVE","NUDITY OK","FREE","TICKETED","DOOR FEE","21+","ALL AGES","PUBLIC","HOUSE PARTY"];
function eventFilterTags(e:EventRow) {
  return [e.admission?.replace(/_/g," "), e.age_requirement==="21_PLUS"?"21+":e.age_requirement?.replace(/_/g," "),
    e.is_public&&"PUBLIC",e.is_house_party&&"HOUSE PARTY",e.is_sex_positive&&"SEX POSITIVE",e.nudity_ok&&"NUDITY OK"].filter(Boolean);
}

export default function FlyerWall({ nav }: { nav: Nav }) {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [gigCount, setGigCount] = useState<number | null>(null);
  const [mizzedCount, setMizzedCount] = useState<number | null>(null);
  const [mizzedPosts, setMizzedPosts] = useState<any[]>([]);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [tag,setTag]=useState("");
  const [catalogState,setCatalogState]=useState("loading");
  const [attempt,retry]=useState(0);
  const [limit, setLimit] = useState(12);
  const [submitMsg, setSubmitMsg] = useState(false);

  useEffect(() => {
    setCatalogState("loading");
    api.events(200).then(rows=>{setEvents(rows);setCatalogState("ready");}).catch(()=>setCatalogState("error"));
    api.gigs().then((g) => setGigCount(g.length)).catch(() => {});
    api.mizzed().then((m) => { setMizzedCount(m.length); setMizzedPosts(m.slice(0, 3)); }).catch(() => {});
  }, [attempt]);

  const now = useEventClock();
  const in3h = now + 3 * 3600000;
  const todayKey = dayKey(new Date(now));
  const today = dayNumber(new Date(now));
  const weekday = new Date(today * 86400000).getUTCDay();
  const saturday = today + (weekday === 0 ? -1 : 6 - weekday);
  const thisWeekend = (date: Date) => {
    const day = dayNumber(date);
    return day === saturday || day === saturday + 1;
  };

  const passes = (e: EventRow) => {
    if(tag && !eventFilterTags(e).includes(tag)) return false;
    if (filter === "ALL") return true;
    const s = eventDate(e.date_start);
    if (!Number.isFinite(s.getTime())) return false;
    if (filter === "TODAY") return dayKey(s) === todayKey;
    return thisWeekend(s);
  };

  const upcoming = useMemo(() =>
    [...events]
      .filter((e) => Number.isFinite(eventDate(e.date_start).getTime()) && eventDate(e.date_end || e.date_start).getTime() > now)
      .sort((a, b) => eventDate(a.date_start).getTime() - eventDate(b.date_start).getTime()),
    [events,now]); // eslint-disable-line react-hooks/exhaustive-deps

  const visible = upcoming.filter(passes);
  const happeningNow = visible.filter((e) => {
    const s = eventDate(e.date_start).getTime();
    const en = eventDate(e.date_end || e.date_start).getTime();
    return (s <= now && now <= en) || (s > now && s <= in3h);
  });
  const laterToday = visible.filter((e) => !happeningNow.includes(e)
    && dayKey(eventDate(e.date_start)) === todayKey && eventDate(e.date_start).getTime() > now);
  const weekend = visible.filter((e) => !happeningNow.includes(e) && !laterToday.includes(e)
    && thisWeekend(eventDate(e.date_start)));
  const planAhead = visible.filter((e) => !happeningNow.includes(e) && !laterToday.includes(e) && !weekend.includes(e));
  const planShown = planAhead.slice(0, limit);

  const countdown = (event: EventRow) => {
    const label = eventStatus(event, now);
    return label && <span className="fw-countdown mono" role="timer">{label}</span>;
  };

  const eventRow = (e: EventRow) => (
    <button key={e.id} className="fw-row" onClick={()=>nav.openEvent(e.id)}>
      <EventArtwork event={e} small className="fw-row-thumb" loading="lazy"/>
      <div className="wz-row-main">
        <span className="wz-row-title">{e.title}</span>
        {countdown(e)}
        <span className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</span>
      </div>
      {e.admission && <span className="chip">{admissionDisplayLabel(e.admission)}</span>}
    </button>
  );

  const posterCard = (e: EventRow) => {
    const dc = dayColor(eventDayCode(e.date_start));
    return (
      <article key={e.id} className="fw-card-wrap boardz-punk-scope fx"
        style={{ "--c": dc } as CSSProperties}>
        <button className="card-hit-area" aria-label={"Open "+e.title} onClick={()=>nav.openEvent(e.id)} />
        <BoardPushPin postKey={`fw-${e.id}`} />
        {e.poster_image_url ? (
          <div className="fw-card">
            <EventArtwork event={e} className="fw-card-img" loading="lazy"/>
            <div className="fw-card-tags">
              {countdown(e)}
              {e.admission && <span className="chip fw-tag">{admissionDisplayLabel(e.admission)}</span>}
            </div>
            <p className="fw-card-title">{e.title}</p>
            <p className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</p>
          </div>
        ) : (
          <div className="fw-card fw-card-posterless event-motif-ground">
            <EventArtwork event={e} className="event-motif-backdrop" loading="lazy"/>
            <span className="fw-tape" style={{ background: dc }} aria-hidden="true" />
            <p className="display fw-card-bigtitle">{e.title}</p>
            <p className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</p>
            <div className="fw-card-tags">
              {countdown(e)}
              {e.admission && <span className="chip fw-tag">{admissionDisplayLabel(e.admission)}</span>}
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="fw">
      <div className="fw-filters" role="tablist" aria-label="Flyer filter">
        {(["ALL", "TODAY", "WEEKEND"] as Filter[]).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f}
            className={`chip wz-cat-chip${filter === f ? " is-on" : ""}`}
            onClick={() => { setFilter(f); setLimit(12); }}>
            {f}
          </button>
        ))}
        <label className="fw-type">Event type<select value={tag} onChange={e=>setTag(e.target.value)}><option value="">All types</option>{EVENT_FILTERS.map(t=><option key={t}>{t}</option>)}</select></label>
        {catalogState==="ready" && <span className="fw-count mono">{visible.length} EVENTS</span>}
      </div>

      {catalogState==="error" && <p role="alert">Couldn’t load events. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {catalogState==="loading" && <p role="status">Loading events…</p>}
      <div className="fw-counters">
        <span className="chip" style={{ "--chip-edge": "var(--violet)" } as CSSProperties}>
          GIGZ · {gigCount && gigCount > 0 ? gigCount : "—"}
        </span>
        <span className="chip" style={{ "--chip-edge": "var(--orange)" } as CSSProperties}>
          CARPOOL · —
        </span>
        <span className="chip" style={{ "--chip-edge": "var(--magenta)" } as CSSProperties}>
          MIZZED · {mizzedCount && mizzedCount > 0 ? mizzedCount : "—"}
        </span>
      </div>

      {happeningNow.length > 0 && (
        <section>
          <p className="eyebrow fw-section-head">Now and starting soon</p>
          {happeningNow.map(eventRow)}
        </section>
      )}
      {laterToday.length > 0 && (
        <section>
          <p className="eyebrow fw-section-head">Happening Later</p>
          {laterToday.map(eventRow)}
        </section>
      )}
      {weekend.length > 0 && (
        <section>
          <p className="eyebrow fw-section-head">Happening This Weekend</p>
          {weekend.map(eventRow)}
        </section>
      )}

      <hr className="seam fw-seam" />

      <section>
        <p className="eyebrow fw-section-head">Plan Ahead</p>
        {planShown.length === 0 && <p className="wz-empty">Nothing further out under this filter.</p>}
        <div className="fw-grid">
          {planShown.map(posterCard)}
          {[0, 1].map((i) => (
            <button key={`submit-${i}`} className="fw-submit-card"
              onClick={() => setSubmitMsg(true)}>
              <span className="display">Submit Your Event</span>
              <span className="wz-row-sub">Pin your flyer here</span>
            </button>
          ))}
        </div>
        {submitMsg && (
          <p className="stub-note fw-submit-note">
            <b>Sandbox</b>
            Event submission is not wired in the sandbox — this card shows where it lives.
          </p>
        )}
        {planAhead.length > limit && (
          <button className="btn-word fw-more" onClick={() => setLimit((l) => l + 12)}>
            Load More
          </button>
        )}
      </section>

      {mizzedPosts.length > 0 && (
        <button className="fw-mizzed-pile" onClick={() => nav.openHub("mizzed")}>
          <span className="eyebrow">Mizzed Pile</span>
          {mizzedPosts.map((p: any, i: number) => (
            <span key={p.id ?? i} className="fw-pile-card" style={{ transform: `rotate(${((i % 3) - 1) * 2.5}deg)` }}>
              {p.body}
            </span>
          ))}
          <span className="wz-row-sub">Open Mizzed Connections →</span>
        </button>
      )}
    </div>
  );
}
