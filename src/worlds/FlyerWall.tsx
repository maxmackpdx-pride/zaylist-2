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
function isWeekendDay(d: Date): boolean {
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" }).format(d);
  return wd === "Sat" || wd === "Sun";
}

export default function FlyerWall({ nav }: { nav: Nav }) {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [gigCount, setGigCount] = useState<number | null>(null);
  const [mizzedCount, setMizzedCount] = useState<number | null>(null);
  const [mizzedPosts, setMizzedPosts] = useState<any[]>([]);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [limit, setLimit] = useState(12);
  const [submitMsg, setSubmitMsg] = useState(false);

  useEffect(() => {
    api.events(120).then(setEvents).catch(() => {});
    api.gigs().then((g) => setGigCount(g.length)).catch(() => {});
    api.mizzed().then((m) => { setMizzedCount(m.length); setMizzedPosts(m.slice(0, 3)); }).catch(() => {});
  }, []);

  const now = Date.now();
  const in3h = now + 3 * 3600000;
  const todayKey = dayKey(new Date());

  const passes = (e: EventRow) => {
    if (filter === "ALL") return true;
    const s = new Date(e.date_start);
    if (filter === "TODAY") return dayKey(s) === todayKey;
    return isWeekendDay(s);
  };

  const upcoming = useMemo(() =>
    [...events]
      .filter((e) => new Date(e.date_end || e.date_start).getTime() >= now - 3600000)
      .sort((a, b) => new Date(a.date_start).getTime() - new Date(b.date_start).getTime()),
    [events]); // eslint-disable-line react-hooks/exhaustive-deps

  const visible = upcoming.filter(passes);
  const happeningNow = visible.filter((e) => {
    const s = new Date(e.date_start).getTime();
    const en = new Date(e.date_end || e.date_start).getTime();
    return (s <= now && now <= en) || (s > now && s <= in3h);
  });
  const laterToday = visible.filter((e) => !happeningNow.includes(e)
    && dayKey(new Date(e.date_start)) === todayKey && new Date(e.date_start).getTime() > now);
  const weekend = visible.filter((e) => !happeningNow.includes(e) && !laterToday.includes(e)
    && isWeekendDay(new Date(e.date_start)));
  const planAhead = visible.filter((e) => !happeningNow.includes(e) && !laterToday.includes(e) && !weekend.includes(e));
  const planShown = planAhead.slice(0, limit);

  const eventRow = (e: EventRow) => (
    <div key={e.id} className="fw-row">
      {e.poster_image_url
        ? <img className="fw-row-thumb" src={e.poster_image_url} alt="" />
        : <span className="fw-row-thumb fw-row-fallback" style={{ borderColor: dayColor(eventDayCode(e.date_start)) }}>
            <span className="display">{e.title.slice(0, 2)}</span>
          </span>}
      <div className="wz-row-main">
        <span className="wz-row-title">{e.title}</span>
        <span className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</span>
      </div>
      {e.admission && <span className="chip">{e.admission}</span>}
    </div>
  );

  const posterCard = (e: EventRow) => {
    const dc = dayColor(eventDayCode(e.date_start));
    return (
      <article key={e.id} className="fw-card-wrap boardz-punk-scope fx"
        style={{ "--c": dc } as CSSProperties}>
        <BoardPushPin postKey={`fw-${e.id}`} />
        {e.poster_image_url ? (
          <div className="fw-card">
            <img className="fw-card-img" src={e.poster_image_url} alt={e.title} />
            <div className="fw-card-tags">
              <span className="chip fw-tag">Share</span>
              {e.admission && <span className="chip fw-tag">{e.admission}</span>}
            </div>
            <p className="fw-card-title">{e.title}</p>
            <p className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</p>
          </div>
        ) : (
          <div className="fw-card fw-card-posterless">
            <span className="fw-tape" style={{ background: dc }} aria-hidden="true" />
            <p className="display fw-card-bigtitle">{e.title}</p>
            <p className="wz-row-sub">{e.venue_name} · {fmtDayTime(e.date_start)}</p>
            <div className="fw-card-tags">
              <span className="chip fw-tag">Share</span>
              {e.admission && <span className="chip fw-tag">{e.admission}</span>}
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="fw">
      <div className="fw-head">
        <h2 className="display fw-title">Flyer Wall</h2>
        <button className="wz-x fw-close" aria-label="Close Flyer Wall" onClick={() => nav.closeFlyerWall()}>✕</button>
      </div>

      <div className="fw-filters" role="tablist" aria-label="Flyer filter">
        {(["ALL", "TODAY", "WEEKEND"] as Filter[]).map((f) => (
          <button key={f} role="tab" aria-selected={filter === f}
            className={`chip wz-cat-chip${filter === f ? " is-on" : ""}`}
            onClick={() => { setFilter(f); setLimit(12); }}>
            {f}
          </button>
        ))}
        <span className="fw-count mono">{visible.length} EVENTS</span>
      </div>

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
          <p className="eyebrow fw-section-head">Happening Now</p>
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
