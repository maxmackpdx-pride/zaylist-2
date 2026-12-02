import {useState} from "react";
import {useDropIns} from "../../components/dropins/DropIns";
import {demoState} from "./demoState";
import {resizePhoto} from "../../market/data";

type PreviewHome={id:number;type:string;headline:string;body:string;areas:string;rent:string;budget:string;move_in:string;seeking:number;photo_urls:string;created_at:string;mine:true};
export const housingDrafts=demoState<PreviewHome[]>("housing.posts",[]);
const asks=demoState<Record<number,string>>("housing.requests",{});
const ink="var(--w-houz)";
export function PreviewHouseForm({onSaved,initial}:{onSaved:()=>void;initial?:PreviewHome}){
  const [kind,setKind]=useState(initial?.type||"OFFERING"),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();if(busy)return;
    const d=new FormData(e.currentTarget),s=(k:string)=>String(d.get(k)||"").trim();setBusy(true);
    try{const f=d.get("photo") as File,price=s("price");
      const photo_urls=f?.size?JSON.stringify([await resizePhoto(f)]):initial?.photo_urls||"[]";
      const row:PreviewHome={id:initial?.id??-Date.now(),type:kind,headline:s("headline"),body:s("body"),areas:s("area"),move_in:s("move"),seeking:kind==="FORMING"?Number(s("openings")):0,rent:kind==="LOOKING"?"":price,budget:kind==="LOOKING"?price:"",photo_urls,created_at:initial?.created_at||new Date().toISOString(),mine:true};
      housingDrafts.update(all=>[row,...all.filter(h=>h.id!==row.id)]);onSaved();
    }catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }}><label>Post type<select className="wz-input" value={kind} onChange={e=>setKind(e.target.value)}>{[["OFFERING","Offering a place"],["LOOKING","Looking for a room"],["FORMING","Forming a household"]].map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <label>Headline<input className="wz-input" name="headline" required maxLength={120} defaultValue={initial?.headline}/></label>
    <label>Description<textarea className="wz-input" name="body" required maxLength={4000} defaultValue={initial?.body}/></label>
    <label>Neighborhood or area<input className="wz-input" name="area" required maxLength={80} defaultValue={initial?.areas}/></label>
    <label>{kind==="LOOKING"?"Monthly budget":"Monthly rent"}<input className="wz-input" name="price" required maxLength={80} defaultValue={initial?.rent||initial?.budget}/></label>
    <label>Move-in date<input className="wz-input" type="date" name="move" required defaultValue={initial?.move_in}/></label>
    {kind==="FORMING"&&<label>Openings<input name="openings" type="number" className="wz-input" required min={0} max={12} defaultValue={initial?.seeking||1}/></label>}
    <label>Cover photo<input className="wz-input" type="file" name="photo" accept="image/*" required={kind!=="FORMING"&&!initial?.photo_urls}/></label>
    <small>This listing stays in your demo session.</small>{error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>{initial?"Save changes":"Publish listing"}</button></form>;
}
export function PreviewHouseActions({row}:{row:PreviewHome}){
  const {open,close}=useDropIns(),states=asks.useValue(),ask=states[row.id],id="houz:ask:"+row.id;
  if(row.mine)return <div className="world-action-rail"><button className="btn-word" onClick={()=>open({id:"houz:edit",title:"Edit housing post",accent:ink,presentation:"form",content:<PreviewHouseForm initial={row} onSaved={()=>close("houz:edit")}/>})}>Edit listing</button>
    <button className="btn-word" onClick={()=>{housingDrafts.update(all=>all.filter(v=>v.id!==row.id));close("houz:"+row.id);}}>Close listing</button></div>;
  if(row.type==="MANAGED")return <p className="wz-row-sub">Money and rental applications are arranged off Zaylist.</p>;
  if(ask)return <><p role="status">Demo request pending · {ask}</p><button className="btn-word" onClick={()=>asks.update(({[row.id]:_,...rest})=>rest)}>Withdraw request</button></>;
  const action=row.type==="FORMING"?(row.seeking?"Ask to join":"Join the waitlist"):"Request chat";
  return <button className="btn-word" onClick={()=>open({id,title:action,presentation:"form",accent:ink,content:<form className="world-form-stack" onSubmit={e=>{e.preventDefault();const msg=String(new FormData(e.currentTarget).get("note")||"").trim();if(!msg)return;asks.update(a=>({...a,[row.id]:msg}));close(id);}}>
    <label>Note to the household<textarea className="wz-input" name="note" required maxLength={1000}/></label><small>This demo request stays in your session.</small><button className="btn-word">Send request</button></form>})}>{action}</button>;
}
