import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { api } from "../api";
import {HousingActions,ListingComposer} from "./ListingActions";
import { useStore, type Nav } from "../store";
import "./worlds.css";

const LABELS: Record<string,string>={rent:"Monthly rent",budget:"Budget",deposit:"Deposit",areas:"Areas",move_in:"Move-in",move_timeline:"Timing",beds:"Bedrooms",baths:"Bathrooms",parking:"Parking",outdoor:"Outdoor space",tags:"Tags",seeking:"Seeking",access:"Access",culture:"Household",living_style:"Living style"};
function lines(row:any,full=false) {
  const keys=full?Object.keys(LABELS):["rent","budget","areas","move_in"];
  return keys.flatMap(k=>{
    let value=row[k];
    if(value===null||value===undefined||value==="")return [];
    if(typeof value==="string" && value.trim().startsWith("[")){try{value=JSON.parse(value).join(", ");}catch{return [];}}
    return value!==""?[{label:LABELS[k],value:String(value)}]:[];
  });
}
function listingTitle(r:any){return r.headline||r.title||r.name||"Housing post";}

export default function Houz({ nav, active, pendingHouzId, clearPendingHouz }: {
  nav: Nav;
  active: boolean;
  /* Deep link from the inbox: open this listing on landing. */
  pendingHouzId?: number | null;
  clearPendingHouz?: () => void;
}) {
  const {toast}=useStore();
  const [failed,setFailed]=useState(false);
  const [attempt,retry]=useState(0);
  const [rows, setRows] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [openRow, setOpenRow] = useState<any | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const savedScrollRef = useRef(0);
  const openRowRef = useRef<any | null>(null);
  openRowRef.current = openRow;

  const sheetScroller = useCallback((): HTMLElement | null =>
    rootRef.current?.closest(".drawer-scroll") as HTMLElement | null, []);

  useEffect(() => {
    if (!active) return;
    let current=true;setFailed(false);
    api.housing().then(r=>{if(current)setRows(r);}).catch(()=>{if(current)setFailed(true);}).finally(()=>{if(current)setLoaded(true);});
    return ()=>{current=false;};
  }, [active,attempt]);

  useEffect(()=>{
    const refresh=(e:Event)=>{if((e as CustomEvent).detail==="housing") retry(n=>n+1);};
    window.addEventListener("listing-changed",refresh);return ()=>window.removeEventListener("listing-changed",refresh);
  },[]);
  useEffect(()=>{
    if(openRowRef.current){const next=rows.find(r=>r.id===openRowRef.current?.id);if(next)setOpenRow(next);}
  },[rows]);
  // Card-open law, same as the event cards: the listing grows to fill the
  // drawer (sheet to full); closing returns to the list at the saved scroll.
  const openListing = useCallback((r: any) => {
    if (openRowRef.current === null) savedScrollRef.current = sheetScroller()?.scrollTop ?? 0;
    setOpenRow(r);
    nav.setDetent("full");
  }, [nav, sheetScroller]);

  const closeListing = useCallback(() => {
    setOpenRow(null);
    nav.setDetent("rest");
    const y = savedScrollRef.current;
    requestAnimationFrame(() => {
      const s = sheetScroller();
      if (s) s.scrollTop = y;
    });
    setTimeout(() => {
      const s = sheetScroller();
      if (s) s.scrollTop = y;
    }, 90);
  }, [nav, sheetScroller]);

  // World switch resets the open listing (App returns the sheet to rest).
  useEffect(() => {
    if (!active) setOpenRow(null);
  }, [active]);

  // Pending deep link: once listings are loaded, open the target. An id
  // that resolves to nothing clears pending and stays on the list.
  useEffect(() => {
    if (!active || pendingHouzId == null || !loaded) return;
    const found = rows.find((r) => r?.id === pendingHouzId);
    if (found) openListing(found); else toast("This listing is unavailable.");
    clearPendingHouz?.();
  }, [active, pendingHouzId, loaded, rows, openListing, clearPendingHouz]);

  const hasPrice = rows.some((r) => r && (r.price != null || r.rent != null || r.amount != null));

  if (openRow) {
    const title = listingTitle(openRow);
    const rest = lines(openRow, true).filter((l) => l.value !== String(title));
    return (
      <div className="wz hz" ref={rootRef}>
        <article className="hz-card glass hz-open" data-open-listing={openRow?.id ?? ""}
          style={{ "--glass-edge": "var(--cyan)" } as CSSProperties}>
          <div className="wz-pin-head">
            <h3 className="display hz-title">{title}</h3>
            <button className="wz-x" aria-label="Close listing" onClick={closeListing}>✕</button>
          </div>
          {openRow?.headline && openRow.headline !== title && <p className="hz-body">{openRow.headline}</p>}
          {openRow?.body && <p className="hz-body">{openRow.body}</p>}
          {openRow?.description && openRow.description !== openRow.body && <p className="hz-body">{openRow.description}</p>}
          <dl className="hz-lines">
            {rest.filter((l) => l.label !== "BODY" && l.label !== "DESCRIPTION" && l.label !== "TITLE" && l.label !== "HEADLINE" && l.label !== "NAME").map((l) => (
              <div key={l.label} className="hz-line">
                <dt className="mono">{l.label}</dt>
                <dd>{l.value}</dd>
              </div>
            ))}
          </dl>
          {openRow.sandbox && openRow.photo_urls && JSON.parse(openRow.photo_urls)[0] && <img alt={title+" cover"} src={JSON.parse(openRow.photo_urls)[0]} style={{maxWidth:"100%",maxHeight:"32dvh",objectFit:"contain"}}/>}
          <HousingActions id={openRow.id} onArchived={()=>{closeListing();retry(n=>n+1);}}/>
        </article>
      </div>
    );
  }

  return (
    <div className="wz hz" ref={rootRef}>
      <ListingComposer kind="housing" onSaved={()=>retry(n=>n+1)}/>
      {failed&&<p role="alert">Couldn’t load housing. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {!loaded && <p className="wz-empty">Loading listings…</p>}
      {loaded && !failed && rows.length === 0 && <p className="wz-empty">No housing posts in the snapshot.</p>}
      {rows.map((r, i) => {
        const title = listingTitle(r);
        const rest = lines(r).filter((l) => l.value !== String(title));
        return (
          <article key={r?.id ?? i} className="hz-card glass" data-listing-id={r?.id ?? ""}
            style={{ "--glass-edge": "var(--cyan)", cursor: "pointer" } as CSSProperties}
            >
            <button className="card-hit-area" aria-label={"Open "+title} onClick={()=>openListing(r)} />
            <h3 className="display hz-title">{title}</h3>
            <dl className="hz-lines">
              {rest.filter((l) => l.label !== "BODY" && l.label !== "DESCRIPTION" && l.label !== "TITLE").map((l) => (
                <div key={l.label} className="hz-line">
                  <dt className="mono">{l.label}</dt>
                  <dd>{l.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        );
      })}
      {loaded && rows.length > 0 && !hasPrice && (
        <p className="stub-note">
          <b>Snapshot data</b>
          These snapshot rows carry no price field — none is shown rather than invented.
        </p>
      )}
      <span className="wz-nav-sink" aria-hidden="true" data-nav={nav ? "ok" : ""} />
    </div>
  );
}
