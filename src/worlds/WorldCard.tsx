import type { CSSProperties, ReactNode } from "react";
import "./world-rails.css";

export function WorldCard({title, kind, meta, action, onOpen, art, id}: {
  title:string; kind:string; meta?:string; action?:string; onOpen:()=>void; art?:ReactNode; id?:string;
}) {
  return <button type="button" className="world-record-card glass" id={id} onClick={onOpen} aria-label={action ? action + ", " + title : title}>
    {art && <span className="world-record-art">{art}</span>}
    <span className="world-record-copy"><span className="eyebrow">{kind}</span>
      <strong className="display">{title}</strong>{meta && <span className="world-record-meta">{meta}</span>}</span>
    <span className="world-record-arrow" aria-hidden="true">↗</span>
  </button>;
}
export function RoomCapacity({spots}:{spots:number}){
  return <span className="world-room-spots" aria-hidden="true"><b>{spots}</b><small>{spots===1?"SPOT":"SPOTS"}</small></span>;
}
export const worldInk = (color:string) => ({"--world-edge":color,"--glass-edge":color,"--btn-edge":color,"--chip-edge":color} as CSSProperties);
