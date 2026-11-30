import { EventArtwork } from "../components/EventArtwork";
import EventCalendar from "../components/EventCalendar";
import { eventDate } from "../shared/pacific";
import { useEffect, useState, type CSSProperties } from "react";
import { api, type EventRow } from "../api";
import { useStore } from "../store";
import type { Nav } from "../store";
import { fmtDayTime } from "./shared";

// My Schedule = the events the user has RSVP'd to, resolved against the
// real snapshot. Upcoming first (soonest first), then a past group.
export default function SchedulePage({ nav }: { nav?: Nav }) {
  const { rsvps, toggleRsvp, toast } = useStore();
  const [events, setEvents] = useState<EventRow[] | null>(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const ids = [...rsvps];
      if (ids.length === 0) {
        if (live) setEvents([]);
        return;
      }
      const byId = new Map<number, EventRow>();
      try {
        const list = await api.events(200);
        for (const e of list) byId.set(e.id, e);
      } catch { /* per-id fetches below still run */ }
      const missing = ids.filter((id) => !byId.has(id));
      await Promise.all(
        missing.map((id) =>
          api.event(id).then((e) => { byId.set(e.id, e); }).catch(() => {})
        )
      );
      if (live) setEvents(ids.map((id) => byId.get(id)).filter((e): e is EventRow => !!e));
    })();
    return () => { live = false; };
  }, [rsvps]);

  if (events === null) return <p className="you-hint you-page">Loading your schedule…</p>;

  if (rsvps.size === 0) {
    return (
      <div className="you-page">
        <div className="stub-note">
          <b>NOTHING HERE YET</b>
          When you RSVP to an event — tap “You're in” on any event card — it lands
          on this list. Nothing has been added for you.
        </div>
      </div>
    );
  }

  const now = Date.now();
  const sorted = [...events].sort((a, b) => a.date_start.localeCompare(b.date_start));
  const upcoming = sorted.filter((e) => eventDate(e.date_end || e.date_start).getTime() >= now);
  const past = sorted
    .filter((e) => eventDate(e.date_end || e.date_start).getTime() < now)
    .reverse();
  const unresolved = rsvps.size - events.length;

  const Row = ({ e }: { e: EventRow }) => (
    <div className="schedule-item"><div className="you-row">
      <EventArtwork event={e} small className="you-row-thumb" />
      <button
        type="button"
        className="you-row-main"
        onClick={() => nav?.openEvent(e.id)}
        disabled={!nav}
      >
        <span className="you-row-title">{e.title}</span>
        <span className="you-row-sub">
          {fmtDayTime(e.date_start)}
          {e.venue_name ? ` · ${e.venue_name}` : ""}
        </span>
      </button>
      <span className="chip" style={{ "--chip-edge": "var(--acid-green)" } as CSSProperties}>
        YOU'RE IN
      </span>
      <button
        type="button"
        className="you-icon-btn"
        aria-label={`Remove ${e.title} from your schedule`}
        title="Can't go anymore"
        onClick={() => {
          void toggleRsvp(e.id);
        }}
      >
        ✕
      </button>
    </div><EventCalendar event={e} /></div>
  );

  return (
    <div className="you-page">
      {upcoming.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Coming up · {upcoming.length}</h2>
          {upcoming.map((e) => <Row key={e.id} e={e} />)}
        </section>
      )}
      {past.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Already happened · {past.length}</h2>
          {past.map((e) => <Row key={e.id} e={e} />)}
        </section>
      )}
      {upcoming.length === 0 && past.length === 0 && (
        <div className="stub-note">
          <b>NOTHING TO SHOW</b>
          Your RSVPs point at events that are no longer in the snapshot window.
        </div>
      )}
      {unresolved > 0 && (
        <p className="you-hint">
          {unresolved} RSVP{unresolved === 1 ? "" : "s"} couldn't be matched to a snapshot event.
        </p>
      )}
    </div>
  );
}
