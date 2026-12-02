import { useEffect, useState, type CSSProperties } from "react";
import { api, type EventRow, type BusinessRow, type DestinationCard } from "../api";
import { DrawerMiniCard } from "../components/board/DrawerMiniCard";
import DrawerCollection from "../components/DrawerCollection";
import { useEventClock } from "../shared/eventCountdown";
import { parsePacificDateTime } from "../shared/pacific";
import { WHEEL_WORLDS } from "../wheel/worlds";
import type { Nav } from "../store";

const portlandDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
// The art-directed Outzide destinations from the live Home Today rail.
const featuredOutdoors = new Set([
  "bc-garibaldi",
  "silver-falls",
  "rooster-rock",
  "usfs-6485821010602",
  "usfs-5435010324",
  "dayuse-or-smith-rock-state-park",
  "dayuse-wa-palouse-falls-state-park-heritage-site",
  "cape-disappointment",
  "hurricane-hill",
  "sol-duc-falls",
  "usfs-5250.005571",
  "usfs-7682.004621",
  "dayuse-or-latourell-falls-trailhead-guy-w-talbot",
  "cape-lookout",
  "bc-brandywine",
]);
type PlacePick = {
  title: string;
  room: "Placez" | "Outzide";
  art: string | null;
  go: () => void;
  id: string;
};
type Tile = { event: EventRow } | { place: PlacePick };
type Catalogue = {
  events: EventRow[];
  places: (BusinessRow & { status?: string; active?: number })[];
  outdoors: DestinationCard[];
  failed: boolean;
};
function dailyPicks<T extends { id: number | string }>(list: T[], date: string) {
  function score(row: T) {
    let hash = 2166136261;
    for (const c of date + ":" + row.id) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
    return hash >>> 0;
  }
  return [...list].sort((a, b) => score(a) - score(b)).slice(0, 3);
}
function HomeTile({ pick }: { pick: PlacePick }) {
  const edge = pick.room === "Outzide" ? "var(--w-outzide)" : "var(--w-placez)";
  const [loadedArt, setLoadedArt] = useState<string | null>(null);
  const fallback = WHEEL_WORLDS.find((w) => w.slot === pick.room)!.hero660;
  return (
    <article className="drawer-mini" data-card-size="small" style={{ "--c": edge } as CSSProperties}>
      <div
        className="drawer-mini__art"
        aria-hidden="true"
        style={{
          backgroundImage: "url(" + fallback + ")",
          backgroundPosition: "center",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      >
        {pick.art && (
          <img
            loading="lazy"
            alt=""
            src={pick.art}
            onLoad={() => setLoadedArt(pick.art)}
            onError={() => setLoadedArt(null)}
            style={{ opacity: loadedArt === pick.art ? 1 : 0 }}
          />
        )}
      </div>
      <button type="button" className="drawer-mini__open" onClick={pick.go} aria-label={"Open " + pick.title}>
        <span className="drawer-mini__meta">
          <strong className="drawer-mini__title">{pick.title}</strong>
          <span className="drawer-mini__count">{pick.room}</span>
        </span>
      </button>
    </article>
  );
}
export default function HomeRails({ nav, openWorld }: { nav: Nav; openWorld: (key: string) => void }) {
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null),
    [attempt, retry] = useState(0);
  const now = useEventClock(),
    today = portlandDay.format(now);
  useEffect(() => {
    let active = true,
      revision = 0;
    const read = async () => {
      if (document.hidden) return;
      const current = ++revision;
      const [events, places, outdoors] = await Promise.allSettled([
        api.events(200),
        api.businesses(),
        api.destinations(),
      ]);
      if (!active || revision !== current) return;
      setCatalogue({
        events: events.status === "fulfilled" ? events.value : [],
        places: places.status === "fulfilled" ? places.value : [],
        outdoors:
          outdoors.status === "fulfilled"
            ? [
                ...new Map(
                  [...outdoors.value.featured, ...outdoors.value.directory].map((d) => [d.id, d]),
                ).values(),
              ]
            : [],
        failed: [events, places, outdoors].some((d) => d.status === "rejected"),
      });
    };
    void read();
    window.addEventListener("focus", read);
    window.addEventListener("catalogue-changed", read);
    return () => {
      active = false;
      window.removeEventListener("focus", read);
      window.removeEventListener("catalogue-changed", read);
    };
  }, [today, attempt]);
  const events = (catalogue?.events || [])
    .filter((e) => {
      const start = parsePacificDateTime(e.date_start),
        end = parsePacificDateTime(e.date_end) || start;
      return start !== null && portlandDay.format(start) === today && end !== null && end > now;
    })
    .sort((a, b) => parsePacificDateTime(a.date_start)! - parsePacificDateTime(b.date_start)!);
  const out = dailyPicks(
    (catalogue?.outdoors || []).filter((d) => featuredOutdoors.has(d.id)),
    today,
  ).map((d): PlacePick => ({
    id: "out:" + d.id,
    room: "Outzide",
    title: d.name,
    art:
      d.id === "silver-falls"
        ? import.meta.env.BASE_URL + "outzide-art/silver-falls-summer-day-640.webp"
        : d.photo,
    go: () => nav.openDestination(d.id),
  }));
  const place = dailyPicks(
    (catalogue?.places || []).filter((p) => p.status !== "CLOSED" && p.active !== 0),
    today,
  ).map((p): PlacePick => ({
    id: "place:" + p.id,
    room: "Placez",
    title: p.name,
    art: p.venueHero || p.logoSvg || p.image_url,
    go: () => nav.openPlace(p.id),
  }));
  const locations = Array.from({ length: Math.max(out.length, place.length) }, (_, i) => [out[i], place[i]])
    .flat()
    .filter((p): p is PlacePick => !!p);
  const items: Tile[] = [];
  for (let i = 0; i <= events.length; i++) {
    locations.forEach((pick, j) => {
      if (Math.round((j * events.length) / Math.max(1, locations.length - 1)) === i)
        items.push({ place: pick });
    });
    if (events[i]) items.push({ event: events[i] });
  }
  return (
    <div aria-label="Home drawer">
      <DrawerCollection
        title="Tonight"
        rows={items}
        render={(row) =>
          "event" in row ? (
            <DrawerMiniCard
              key={"event:" + row.event.id}
              event={row.event}
              now={now}
              onOpen={(e) => nav.openEvent(e.id)}
            />
          ) : (
            <HomeTile key={row.place.id} pick={row.place} />
          )
        }
      />
      {!items.length && (
        <section className="world-collection">
          <header>
            <h2 className="eyebrow">Tonight</h2>
          </header>
          <p role="status">
            {!catalogue
              ? "Loading Portland listings…"
              : catalogue.failed
                ? "Tonight’s listings are unavailable."
                : "No Portland listings for today."}
          </p>
        </section>
      )}
      {catalogue?.failed && (
        <button className="btn-word" onClick={() => retry((n) => n + 1)}>
          Retry Tonight listings
        </button>
      )}
      <button className="btn-word" onClick={nav.openFlyerWall}>
        All events
      </button>
      <DrawerCollection
        title="Worlds"
        rows={WHEEL_WORLDS}
        render={(w) => (
          <button
            type="button"
            key={w.key}
            aria-label={"Enter " + w.slot}
            className="world-front"
            style={
              {
                "--wheel-accent": "var(" + w.token + ")",
                padding: 0,
                alignContent: "center",
                background: "var(--z-black)",
              } as CSSProperties
            }
            onClick={() => openWorld(w.key)}
          >
            <img
              loading="lazy"
              src={w.hero660}
              alt={w.slot}
              style={{ display: "block", width: "100%", height: "auto", color: "var(" + w.token + ")" }}
            />
          </button>
        )}
      />
    </div>
  );
}
