import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { api, type DestinationCard } from "../api";
import type { Nav } from "../store";

interface Results {
  events: any[];
  businesses: any[];
  destinations: DestinationCard[];
}

const EMPTY: Results = { events: [], businesses: [], destinations: [] };

export default function Search({ nav }: { nav: Nav }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Results>(EMPTY);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const query = q.trim();
    if (!query) {
      setResults(EMPTY);
      setSearched(false);
      return;
    }
    let live = true;
    const t = setTimeout(() => {
      api
        .search(query)
        .then((r) => {
          if (live) {
            setResults(r);
            setSearched(true);
          }
        })
        .catch(() => {
          if (live) {
            setResults(EMPTY);
            setSearched(true);
          }
        });
    }, 220);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [q]);

  const total = results.events.length + results.businesses.length + results.destinations.length;

  return (
    <div className="overlay" role="dialog" aria-label="Search">
      <header
        className="overlay-header"
        style={{ "--overlay-accent": "var(--cyan)" } as CSSProperties}
      >
        <span className="overlay-title display">Search</span>
        <button type="button" className="overlay-close" onClick={nav.closeSearch} aria-label="Close search">
          ✕
        </button>
      </header>
      <div className="overlay-body">
        <input
          className="search-input"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Events, places, destinations…"
          aria-label="Search Zaylist"
          autoFocus
        />

        {!searched && <p className="search-hint">Search events, places, and destinations.</p>}
        {searched && total === 0 && (
          <p className="search-hint">Nothing matched “{q.trim()}” in the sandbox snapshot.</p>
        )}

        {results.events.length > 0 && (
          <section>
            <h2 className="search-group-title eyebrow">Events</h2>
            {results.events.map((e) => (
              <button key={e.id} type="button" className="search-row" onClick={() => nav.openEvent(e.id)}>
                <span className="search-row-main">
                  <span className="search-row-title">{e.title}</span>
                  <span className="search-row-sub">{e.venue_name}</span>
                </span>
                <span className="chip search-tag" style={{ "--chip-edge": "var(--ink)" } as CSSProperties}>
                  PLACEZ
                </span>
              </button>
            ))}
          </section>
        )}

        {results.businesses.length > 0 && (
          <section>
            <h2 className="search-group-title eyebrow">Places</h2>
            {results.businesses.map((b) => (
              <button
                key={b.id}
                type="button"
                className="search-row"
                onClick={() => nav.openPlace(b.id)}
              >
                <span className="search-row-main">
                  <span className="search-row-title">{b.name}</span>
                  <span className="search-row-sub">
                    {b.type}
                    {b.neighborhood ? ` · ${b.neighborhood}` : ""}
                  </span>
                </span>
                <span className="chip search-tag" style={{ "--chip-edge": "var(--ink)" } as CSSProperties}>
                  PLACEZ
                </span>
              </button>
            ))}
          </section>
        )}

        {results.destinations.length > 0 && (
          <section>
            <h2 className="search-group-title eyebrow">Destinations</h2>
            {results.destinations.map((d) => (
              <button
                key={d.id}
                type="button"
                className="search-row"
                onClick={() => nav.openDestination(d.id)}
              >
                <span className="search-row-main">
                  <span className="search-row-title">{d.name}</span>
                  <span className="search-row-sub">
                    {d.kindLabel} · {d.region}
                  </span>
                </span>
                <span className="chip search-tag" style={{ "--chip-edge": "var(--orange)" } as CSSProperties}>
                  OUTZIDE
                </span>
              </button>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
