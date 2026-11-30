import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { api } from "../api";
import type { Nav } from "../store";
import "./worlds.css";

const SKIP_KEYS = new Set(["id", "created_at", "updated_at", "status", "author_id", "user_id", "lat", "lng", "photo_urls"]);

function lines(row: any, full = false): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  for (const [k, v] of Object.entries(row || {})) {
    if (SKIP_KEYS.has(k) || v === null || v === undefined || v === "") continue;
    if (typeof v === "object") continue;
    // JSON-encoded list fields ("[]", "[\"Southeast\"]") aren't readable copy.
    if (typeof v === "string" && v.trim().startsWith("[")) continue;
    out.push({ label: k.replace(/_/g, " ").toUpperCase(), value: String(v) });
  }
  return full ? out : out.slice(0, 6);
}

function listingTitle(r: any): string {
  return r?.title || r?.name || r?.headline || "Housing post";
}

export default function Houz({ nav, active, pendingHouzId, clearPendingHouz }: {
  nav: Nav;
  active: boolean;
  /* Deep link from the inbox: open this listing on landing. */
  pendingHouzId?: number | null;
  clearPendingHouz?: () => void;
}) {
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
    api.housing().then(setRows).catch(() => {}).finally(() => setLoaded(true));
  }, [active]);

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
    if (found) openListing(found);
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
          <p className="wz-row-sub">House thread lives on this listing — message the house from here in production; the sandbox carries the listing record only.</p>
        </article>
      </div>
    );
  }

  return (
    <div className="wz hz" ref={rootRef}>
      {!loaded && <p className="wz-empty">Loading listings…</p>}
      {loaded && rows.length === 0 && <p className="wz-empty">No housing posts in the snapshot.</p>}
      {rows.map((r, i) => {
        const title = listingTitle(r);
        const rest = lines(r).filter((l) => l.value !== String(title));
        return (
          <article key={r?.id ?? i} className="hz-card glass" data-listing-id={r?.id ?? ""}
            style={{ "--glass-edge": "var(--cyan)", cursor: "pointer" } as CSSProperties}
            onClick={() => openListing(r)}>
            <h3 className="display hz-title">{title}</h3>
            {r?.body && <p className="hz-body">{r.body}</p>}
            {r?.description && r.description !== r.body && <p className="hz-body">{r.description}</p>}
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
