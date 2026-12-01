import { useEffect, useState, type CSSProperties } from "react";
import { api } from "../api";
import type { Nav } from "../store";
import "./worlds.css";

const SKIP_KEYS = new Set(["id", "created_at", "updated_at", "status", "author_id", "lat", "lng"]);

function lines(row: any): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  for (const [k, v] of Object.entries(row || {})) {
    if (SKIP_KEYS.has(k) || v === null || v === undefined || v === "") continue;
    if (typeof v === "object") continue;
    out.push({ label: k.replace(/_/g, " ").toUpperCase(), value: String(v) });
  }
  return out.slice(0, 6);
}

export default function Houz({ nav, active }: { nav: Nav; active: boolean }) {
  const [rows, setRows] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!active) return;
    api.housing().then(setRows).catch(() => {}).finally(() => setLoaded(true));
  }, [active]);

  const hasPrice = rows.some((r) => r && (r.price != null || r.rent != null || r.amount != null));

  return (
    <div className="wz hz">
      {!loaded && <p className="wz-empty">Loading listings…</p>}
      {loaded && rows.length === 0 && <p className="wz-empty">No housing posts in the snapshot.</p>}
      {rows.map((r, i) => {
        const title = r?.title || r?.name || r?.headline || "Housing post";
        const rest = lines(r).filter((l) => l.value !== String(title));
        return (
          <article key={r?.id ?? i} className="hz-card glass" style={{ "--glass-edge": "var(--cyan)" } as CSSProperties}>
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
