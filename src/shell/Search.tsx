import {demoListings} from "../market/previewMarket";
import {focusMarket,previewMarket,type MarketHit} from "../market/data";
import {staticPreview,request} from "../community/client";
import { loadResources, matchResources, focusResource } from "../needz/Directory";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { api, type DestinationCard } from "../api";
import type { Nav } from "../store";

interface Results {
  events: any[];
  businesses: any[];
  destinations: DestinationCard[];
}

const EMPTY: Results = { events: [], businesses: [], destinations: [] };

export default function Search({ nav }: { nav: Nav }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!root.current?.contains(target) && !target.closest('[aria-label="Search"]')) nav.closeSearch();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [nav]);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Results>(EMPTY);
  const [market,setMarket]=useState<MarketHit[]>([]);
  const [resources,setResources] = useState<{id:string;name:string;scope:string}[]>([]);
  const [error,setError] = useState(false);
  const [attempt,retry] = useState(0);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const query = q.trim();
    setError(false);setMarket([]);setSearched(false);setResources([]);setResults(EMPTY);
    if (!query) {
      setResults(EMPTY);
      setSearched(false);
      return;
    }
    let live = true;
    const t = setTimeout(() => {
      const listings=staticPreview
        ? api.sellz().then(rows=>[...demoListings("artitz"),...demoListings("giftz"),...demoListings("sellz",rows.map(previewMarket))]
          .filter(r=>["open","reserved"].includes(r.status) && [r.title,r.category,r.neighborhood,r.artist].join(" ").toLowerCase().includes(query.toLowerCase())).slice(0,8))
        : request<MarketHit[]>("/api/market/search?q="+encodeURIComponent(query));
      listings.then(rows=>{if(live)setMarket(rows);}).catch(()=>{if(live)setError(true);});
      loadResources().then(d=>{if(live)setResources(matchResources(d.resources,query).slice(0,12));}).catch(()=>{if(live)setError(true);});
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
            setError(true);setSearched(true);
          }
        });
    }, 220);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [q,attempt]);

  const total = market.length + resources.length + results.events.length + results.businesses.length + results.destinations.length;

  return (
    <div className="wheel-search" role="search" aria-label="Search Zaylist" ref={root}>
      <div className="wheel-search-field">
        <input className="search-input" type="search" value={q} autoFocus
          onChange={e => setQ(e.target.value)} aria-label="Search Zaylist" />
        <button type="button" onClick={nav.closeSearch} aria-label="Close search">×</button>
      </div>
      <div className="wheel-search-results" hidden={!q.trim() || (!searched && !error && !resources.length && !market.length)}>
        {error && <p role="alert">Some results couldn’t load. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
        {searched && !error && total === 0 && (
          <p className="search-hint">Nothing matched “{q.trim()}” in the sandbox snapshot.</p>
        )}

        {resources.length>0 && <section><h2 className="search-group-title eyebrow">Needz</h2>{resources.map(r=>
          <button className="search-row" key={r.id} onClick={()=>{focusResource("",r.id);nav.openHub("needz");}}>
            <span className="search-row-main"><strong>{r.name}</strong><span>{r.scope}</span></span>
          </button>)}</section>}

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

        {market.length>0 && <section><h2 className="search-group-title eyebrow">Glitz Market</h2>{market.map(item=>(
          <button key={item.family+item.id} className="search-row" onClick={()=>{focusMarket(item);nav.openHub("glitz");}}>
            <span className="search-row-main"><strong>{item.title}</strong><span>{item.neighborhood}</span></span>
            <span className="chip">{item.family}</span>
          </button>))}</section>}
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
