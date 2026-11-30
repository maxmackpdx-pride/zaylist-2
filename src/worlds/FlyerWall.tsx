import { PosterCell } from "../components/board/EventFlyerFront";
import "./flyer-board.css";
import { useEventClock } from "../shared/eventCountdown";
import { eventDate } from "../shared/pacific";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { api, type EventRow } from "../api";
import type { Nav } from "../store";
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

export default function FlyerWall({ nav, onPoster }: { nav: Nav; onPoster?: (row: EventRow, origin: HTMLElement | null) => void }) {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [gigCount, setGigCount] = useState<number | null>(null);
  const [mizzedCount, setMizzedCount] = useState<number | null>(null);
  const [mizzedPosts, setMizzedPosts] = useState<any[]>([]);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [tag,setTag]=useState("");
  const [catalogState,setCatalogState]=useState("loading");
  const [attempt,retry]=useState(0);
  const [limit, setLimit] = useState(12);


  useEffect(() => {
    setCatalogState("loading");
    api.events(200).then(rows=>{setEvents(rows);setCatalogState("ready");}).catch(()=>setCatalogState("error"));
    api.gigs().then((g) => setGigCount(g.length)).catch(() => {});
    api.mizzed().then((m) => { const posts = m.filter(p => !p.sample); setMizzedCount(posts.length); setMizzedPosts(posts.slice(0, 3)); }).catch(() => {});
  }, [attempt]);

  const now = useEventClock();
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
  const nextThreeDays = visible.filter(e => dayNumber(eventDate(e.date_start)) < today + 3);
  const weekend = visible.filter(e => !nextThreeDays.includes(e) && thisWeekend(eventDate(e.date_start)));
  const planAhead = visible.filter(e => !nextThreeDays.includes(e) && !weekend.includes(e));
  const planShown = planAhead.slice(0, limit);

  const poster = (e: EventRow, i: number, rail: boolean) => (
    <PosterCell key={e.id} listing={e} index={i} tick={now} mtop={[0, 10, 4, 14, 2, 8][i % 6]}
      rail={rail} onOpenCard={onPoster ?? ((row) => nav.openEvent(row.id))}/>
  );
  const rail = (rows: EventRow[]) => <div className="board-rail">{rows.map((e,i) => poster(e,i,true))}</div>;

  return (
    <div className="fw fbx bulletin-board">
      <div className="bulletin-roof" aria-hidden="true"><i/></div>
      <img className="bulletin-kit-mark" src={import.meta.env.BASE_URL+"brand/headliners/boardz.webp"} alt="Boardz"/>
      <details className="bulletin-filters">
        <summary>Filters{filter !== "ALL" ? " · " + filter : ""}{tag && " · " + tag}</summary>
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

      </details>
      {catalogState==="error" && <p role="alert">Couldn’t load events. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {catalogState==="loading" && <p role="status">Loading events…</p>}
      {nextThreeDays.length > 0 && (
        <section>
          <p className="eyebrow fw-section-head">Next 3 days</p>
          {rail(nextThreeDays)}
        </section>
      )}
      {weekend.length > 0 && (
        <section>
          <p className="eyebrow fw-section-head">Happening This Weekend</p>
          {rail(weekend)}
        </section>
      )}

      <hr className="seam fw-seam" />

      <section>
        <p className="eyebrow fw-section-head">Plan Ahead</p>
        {planShown.length === 0 && <p className="wz-empty">Nothing further out under this filter.</p>}
        <div className="fw-grid">
          {planShown.map((e,i)=>poster(e,i,false))}
        </div>
        {planAhead.length > limit && (
          <button className="btn-word fw-more" onClick={() => setLimit((l) => l + 12)}>
            Load More
          </button>
        )}
      </section>

      <div className="fw-counters">
        <span className="chip" style={{ "--chip-edge": "var(--violet)" } as CSSProperties}>
          GIGZ · {gigCount && gigCount > 0 ? gigCount : "—"}
        </span>
        <span className="chip" style={{ "--chip-edge": "var(--magenta)" } as CSSProperties}>
          MIZZED · {mizzedCount && mizzedCount > 0 ? mizzedCount : "—"}
        </span>
      </div>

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
