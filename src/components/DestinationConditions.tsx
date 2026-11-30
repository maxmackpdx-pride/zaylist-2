import {useEffect, useState} from "react";
import type {DestinationDetail} from "../api";

type Conditions = { weather: string | null; wind: string | null; access: string | null; forecastUrl: string | null; accessSource?: string };
export default function DestinationConditions({detail}: {detail: DestinationDetail}) {
  const [result, setResult] = useState<{id:string; data:Conditions} | null>(null);
  useEffect(() => {
    if (import.meta.env.VITE_PREVIEW) return;
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/destination/" + encodeURIComponent(detail.id) + "/conditions", {signal:controller.signal});
        if (!response.ok) throw Error("Conditions unavailable");
        const data:Conditions = await response.json();
        if (!controller.signal.aborted) setResult({id:detail.id, data});
      } catch {
        if (!controller.signal.aborted) setResult(null);
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 15 * 60000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [detail.id]);
  const current = result?.id === detail.id ? result.data : null;
  return <>
    <section className="oz-conditions" aria-label="Conditions">
      {([["Weather",current?.weather],["Wind",current?.wind],["Access",current?.access]] as const).map(([label,value]) =>
        <div key={label} className="oz-cond"><span className="eyebrow">{label}</span><span className="oz-cond-value">{value || "Unavailable"}</span></div>
      )}
    </section>
    {current?.accessSource && <a className="oz-official" href={current.accessSource} target="_blank" rel="noreferrer">Forest Service access status ↗</a>}
    {current?.forecastUrl && <a className="oz-official" href={current.forecastUrl} target="_blank" rel="noreferrer">National Weather Service forecast ↗</a>}
    {detail.officialUrl && <a className="oz-official" href={detail.officialUrl} target="_blank" rel="noreferrer">Official destination information ↗</a>}
  </>;
}
