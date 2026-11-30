import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { EventArtwork } from "../components/EventArtwork";
import EventCalendar from "../components/EventCalendar";
import { api, type EventRow } from "../api";
import { staticPreview, useResource } from "../community/client";
import { useStore, type Nav } from "../store";
import { fmtDayTime } from "./shared";
import ScheduleWeek from "./ScheduleWeek";
import { beachItem, byDate, eventItem, type BeachPlan, type ScheduleItem } from "./scheduleDates";

export default function SchedulePage({ nav }: { nav?: Nav }) {
  const { hearts, rsvps, toggleHeart, toggleRsvp, toast } = useStore();
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<"week" | "list">("week");
  const beach = useResource<{ plans: BeachPlan[] }>(staticPreview ? null : "/api/community/beach/schedule");
  const ids = useMemo(() => {
    const selected = new Set(rsvps);
    for (const key of hearts) if (/^event:-?\d+$/.test(key)) selected.add(Number(key.slice(6)));
    return selected;
  }, [hearts, rsvps]);

  useEffect(() => {
    let active = true;
    if (!ids.size) { setEvents([]); setLoading(false); return; }
    setLoading(true);
    (async () => {
      const byId = new Map<number, EventRow>();
      try {
        for (const e of await api.events(200)) if (ids.has(e.id)) byId.set(e.id, e);
      } catch { /* Individual reads can still resolve events. */ }
      await Promise.all([...ids].filter(id => !byId.has(id)).map(async id => {
        try { const e = await api.event(id); if (e.id === id) byId.set(id, e); }
        catch { /* Removed and inaccessible events cannot appear in the calendar. */ }
      }));
      if (active) { setEvents([...byId.values()]); setLoading(false); }
    })();
    return () => { active = false; };
  }, [ids]);

  const current = events.filter(e => ids.has(e.id));
  const items = [...current.map(eventItem).filter((item): item is ScheduleItem => !!item),
    ...(beach.data?.plans ?? []).map(beachItem)].sort(byDate);
  function open(item: ScheduleItem) {
    if (item.event) nav?.openEvent(item.event.id);
    if (item.destination) nav?.openDestination(item.destination);
  }
  function row(item: ScheduleItem) {
    const e = item.event, going = !!e && rsvps.has(e.id);
    return <div className="schedule-item" key={item.key}><div className="you-row">
      {e && <EventArtwork event={e} small className="you-row-thumb"/>}
      <button type="button" className="you-row-main" disabled={!nav} onClick={() => open(item)}>
        <span className="you-row-title">{item.title}</span>
        <span className="you-row-sub">{e ? fmtDayTime(e.date_start) : item.day + " · " + item.time}{item.place && " · " + item.place}</span>
      </button>
      {e && <><span className="chip" style={{ "--chip-edge": going ? "var(--acid-green)" : "var(--red)" } as CSSProperties}>{going ? "YOU'RE IN" : "SAVED"}</span>
        <button type="button" className="you-icon-btn" aria-label={going ? "Cancel RSVP for " + e.title : "Remove heart from " + e.title}
          onClick={() => { if (going) void toggleRsvp(e.id); else void toggleHeart("event", e.id); }}>✕</button></>}
    </div>{e && <EventCalendar event={e}/>}</div>;
  }
  const now = Date.now();
  const upcoming = items.filter(item => item.endMs >= now), past = items.filter(item => item.endMs < now).reverse();
  return <div className="you-page">
    <div className="schedule-views" role="group" aria-label="Schedule view">
      <button className="btn-word" aria-pressed={view === "week"} onClick={() => setView("week")}>Week</button>
      <button className="btn-word" aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
    </div>
    {view === "week" && <ScheduleWeek items={items} open={open} toast={toast}/>}
    {view === "list" && <>
      {upcoming.length > 0 && <section><h2 className="you-group-title eyebrow you-section-title">Coming up · {upcoming.length}</h2>{upcoming.map(row)}</section>}
      {past.length > 0 && <section><h2 className="you-group-title eyebrow you-section-title">Already happened · {past.length}</h2>{past.map(row)}</section>}
    </>}
    {loading && <p className="you-hint">Loading your schedule…</p>}
    {!loading && !items.length && <p className="you-hint">Heart an event or RSVP to add it to your schedule.</p>}
    {!loading && ids.size > current.length && <p className="you-hint">{ids.size - current.length} saved or RSVP’d event{ids.size - current.length === 1 ? " is" : "s are"} unavailable.</p>}
    {beach.error && <p className="you-hint">Beach plans could not load. <button className="btn-word" onClick={beach.refresh}>Retry</button></p>}
  </div>;
}
