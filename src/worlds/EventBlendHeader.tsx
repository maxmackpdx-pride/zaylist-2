import { useRef, useState } from "react";
import type { EventRow } from "../api";
import { posterUrl } from "../components/EventArtwork";
import { previewPoster } from "../components/board/previewPoster";
import { admissionDisplayLabel } from "../shared/admission";
import "./event-blend-header.css";

function ageLabel(value: string) {
  return value?.trim().replace(/_PLUS$/i, "+").replace(/_/g, " ");
}

export default function EventBlendHeader({event, when}: {event: EventRow; when: string}) {
  const original = posterUrl(event.poster_image_url);
  const copy = previewPoster(original);
  const sources = [copy, original].filter((url): url is string => !!url);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [fullSource, setFullSource] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const poster = sources[sourceIndex];
  const chips = [
    event.admission && event.admission !== "UNKNOWN" && admissionDisplayLabel(event.admission),
    event.age_requirement && event.age_requirement !== "UNKNOWN" && ageLabel(event.age_requirement),
    event.is_sex_positive ? "Sex-positive" : null,
    event.is_house_party ? "House party" : null
  ].filter((value): value is string => !!value);
  const openPoster = () => {
    setFullSource(original ?? poster);
    dialog.current?.showModal();
  };
  return <header className={"event-blend-header" + (poster ? "" : " without-poster")}>
    {poster && <button type="button" className="event-blend-poster" onClick={openPoster} aria-label={"View full flyer for " + event.title}>
      <img alt="" src={poster} decoding="async" onError={()=>setSourceIndex(i=>i+1)}/>
      <span className="event-blend-zoom" aria-hidden="true">⛶</span>
    </button>}
    <div className="event-blend-facts">
      <h2 className="display">{event.title}</h2>
      <p>{when}{when && event.venue_name && " · "}<b>{event.venue_name}</b></p>
      {chips.length>0 && <div className="event-blend-chips">{chips.map(chip=><span key={chip}>{chip}</span>)}</div>}
    </div>
    {poster && <dialog ref={dialog} className="event-original-dialog" aria-label={event.title + " full flyer"} onClose={()=>setFullSource(null)}>
      <header><strong>{event.title}</strong><button type="button" autoFocus onClick={()=>dialog.current?.close()} aria-label="Close full flyer">×</button></header>
      {fullSource && <img src={fullSource} alt={event.title + " original flyer"} onError={()=>{if(fullSource!==poster) setFullSource(poster);}}/>}
      {fullSource && <a className="btn-word" href={fullSource} target="_blank" rel="noreferrer">Open image</a>}
    </dialog>}
  </header>;
}
