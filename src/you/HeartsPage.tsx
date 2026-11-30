import { useEffect, useState } from "react";
import { api, type BusinessRow, type DestinationCard, type EventRow } from "../api";
import { useStore, type Nav } from "../store";
import {request} from "../community/client";
import { fmtDayTime } from "./shared";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

interface Resolved {
  events: EventRow[];
  places: BusinessRow[];
  destinations: DestinationCard[];
  clubs: {id:string;name:string}[];
  missing: number;
}

// My Hearts = everything hearted in the store, grouped by kind and resolved
// against the real snapshot rows. Unresolvable hearts are counted, not hidden.
export default function HeartsPage({ nav }: { nav?: Nav }) {
  const { hearts, toggleHeart } = useStore();
  const [data, setData] = useState<Resolved | null>(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const want = { event: [] as string[], business: [] as string[], club: [] as string[], destination: [] as string[] };
      hearts.forEach((key) => {
        const [kind, ref] = key.split(":");
        if (kind === "event") want.event.push(ref);
        else if (kind === "business") want.business.push(ref);
        else if (kind === "club") want.club.push(ref);
        else if (kind === "destination") want.destination.push(ref);
      });
      let missing = 0;

      const events: EventRow[] = [];
      if (want.event.length) {
        const byId = new Map<number, EventRow>();
        try {
          for (const e of await api.events(200)) byId.set(e.id, e);
        } catch { /* per-id fetches below */ }
        for (const ref of want.event) {
          const hit = byId.get(Number(ref));
          if (hit) events.push(hit);
          else {
            try { events.push(await api.event(Number(ref))); }
            catch { missing += 1; }
          }
        }
        events.sort((a, b) => a.date_start.localeCompare(b.date_start));
      }

      const places: BusinessRow[] = [];
      if (want.business.length) {
        try {
          const all = await api.businesses();
          const byId = new Map(all.map((b) => [String(b.id), b]));
          for (const ref of want.business) {
            const hit = byId.get(ref);
            if (hit) places.push(hit); else missing += 1;
          }
        } catch { missing += want.business.length; }
      }

      const destinations: DestinationCard[] = [];
      if (want.destination.length) {
        try {
          const d = await api.destinations();
          const byId = new Map(
            [...d.featured, ...d.directory].map((c) => [c.id, c] as const)
          );
          for (const ref of want.destination) {
            const hit = byId.get(ref);
            if (hit) destinations.push(hit); else missing += 1;
          }
        } catch { missing += want.destination.length; }
      }

      let clubs:Resolved["clubs"]=[];
      if (want.club.length) {
        try {
          const directory=await request<{clubs:Resolved["clubs"]}>("/api/club-directory");
          clubs=directory.clubs.filter(club=>want.club.includes(club.id));
          missing+=want.club.length-clubs.length;
        } catch { missing+=want.club.length; }
      }
      if (live) setData({ events, places, destinations, clubs, missing });
    })();
    return () => { live = false; };
  }, [hearts]);

  if (data === null) return <p className="you-hint you-page">Loading your hearts…</p>;

  const total = data.events.length + data.places.length + data.destinations.length + data.clubs.length;
  if (hearts.size === 0) {
    return (
      <div className="you-page">
        <div className="stub-note">
          <b>NO HEARTS YET</b>
          Tap the heart on an event, place, destination, or club and it is kept here.
          Nothing has been added for you.
        </div>
      </div>
    );
  }

  const Unheart = ({ kind, id, name }: { kind: string; id: string | number; name: string }) => (
    <button
      type="button"
      className="heart-btn on you-row-heart"
      aria-label={`Remove heart from ${name}`}
      onClick={() => void toggleHeart(kind, id)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path className="heart-fill" d={HEART_PATH} /></svg>
    </button>
  );

  return (
    <div className="you-page">
      {data.events.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Events · {data.events.length}</h2>
          {data.events.map((e) => (
            <div className="you-row" key={`event:${e.id}`}>
              {e.poster_image_url ? (
                <img src={e.poster_image_url} alt="" className="you-row-thumb" loading="lazy" />
              ) : (
                <span className="you-row-thumb you-row-thumb-blank" aria-hidden="true" />
              )}
              <button type="button" className="you-row-main" onClick={() => nav?.openEvent(e.id)} disabled={!nav}>
                <span className="you-row-title">{e.title}</span>
                <span className="you-row-sub">
                  {fmtDayTime(e.date_start)}{e.venue_name ? ` · ${e.venue_name}` : ""}
                </span>
              </button>
              <Unheart kind="event" id={e.id} name={e.title} />
            </div>
          ))}
        </section>
      )}

      {data.places.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Places · {data.places.length}</h2>
          {data.places.map((b) => (
            <div className="you-row" key={`business:${b.id}`}>
              {b.logoSvg ? (
                <img src={b.logoSvg} alt="" className="you-row-thumb you-row-thumb-logo" loading="lazy" />
              ) : (
                <span className="you-row-thumb you-row-thumb-blank" aria-hidden="true" />
              )}
              <button type="button" className="you-row-main" onClick={() => nav?.openPlace(b.id)} disabled={!nav}>
                <span className="you-row-title">{b.name}</span>
                <span className="you-row-sub">
                  {b.type}{b.neighborhood ? ` · ${b.neighborhood}` : ""}
                </span>
              </button>
              <Unheart kind="business" id={b.id} name={b.name} />
            </div>
          ))}
        </section>
      )}

      {data.clubs.length > 0 && <section>
        <h2 className="you-group-title eyebrow you-section-title">Clubs · {data.clubs.length}</h2>
        {data.clubs.map(club=><div className="you-row" key={club.id}>
          <button type="button" className="you-row-main" onClick={()=>nav?.openClub(club.id)} disabled={!nav}>
            <span className="you-row-title">{club.name}</span>
          </button>
          <Unheart kind="club" id={club.id} name={club.name}/>
        </div>)}
      </section>}
      {data.destinations.length > 0 && (
        <section>
          <h2 className="you-group-title eyebrow you-section-title">Destinations · {data.destinations.length}</h2>
          {data.destinations.map((d) => (
            <div className="you-row" key={`destination:${d.id}`}>
              {d.photo ? (
                <img src={d.photo} alt="" className="you-row-thumb" loading="lazy" />
              ) : (
                <span className="you-row-thumb you-row-thumb-blank" aria-hidden="true" />
              )}
              <button type="button" className="you-row-main" onClick={() => nav?.openDestination(d.id)} disabled={!nav}>
                <span className="you-row-title">{d.name}</span>
                <span className="you-row-sub">{d.kindLabel} · {d.region}</span>
              </button>
              <Unheart kind="destination" id={d.id} name={d.name} />
            </div>
          ))}
        </section>
      )}

      {total === 0 && (
        <div className="stub-note">
          <b>NOTHING TO SHOW</b>
          Your hearts point at records that are no longer in the snapshot window.
        </div>
      )}
      {data.missing > 0 && (
        <p className="you-hint">
          {data.missing} heart{data.missing === 1 ? "" : "s"} couldn't be matched to a snapshot record.
        </p>
      )}
    </div>
  );
}
