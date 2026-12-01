import DrawerCollection from "../components/DrawerCollection";
import { useState, type ReactNode } from "react";
import type { BusinessRow } from "../api";
import { directorySubcategories } from "../shared/directorySubcategories";

export default function DirectoryFilter({rows,render}:{rows:BusinessRow[];render:(row:BusinessRow)=>ReactNode}){
  const [area,setArea]=useState(""),[type,setType]=useState("");
  const areas=[...new Set(rows.map(b=>b.neighborhood).filter(Boolean))].sort();
  const categories=new Map(rows.flatMap(b=>directorySubcategories(b)).map(c=>[c.id,c.label]));
  const matches=rows.filter(b=>(!area||b.neighborhood===area)&&(!type||directorySubcategories(b).some(c=>c.id===type)));
  return <div>
    <div className="inbox-actions">
      {!!areas.length&&<label>Neighborhood <select className="catalog-filter" value={area} onChange={e=>setArea(e.target.value)}>
        <option value="">All areas</option>{areas.map(a=><option key={a}>{a}</option>)}</select></label>}
      {!!categories.size&&<label>Offering <select className="catalog-filter" value={type} onChange={e=>setType(e.target.value)}>
        <option value="">All offerings</option>{[...categories].map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>}
    </div>
    <DrawerCollection key={area+type} title="Places" rows={matches} size={8} layout="list" render={render}/>{!matches.length&&<p>No places match these filters.</p>}
  </div>;
}
