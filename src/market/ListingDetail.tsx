import {useRef,useState,type FormEvent} from "react";
import {useAccount,openAccount} from "../you/account";
import {request,reasonText,staticPreview,useResource} from "../community/client";
import {AccessMessage} from "../community/Controls";
import {changed,money,type Family,type Listing} from "./data";
import ListingEditor from "./ListingEditor";

function Picture({src,alt}:{src:string;alt:string}){const [failed,setFailed]=useState(false);return failed?<p>Photo unavailable.</p>:<img className="glitz-photo" src={src} alt={alt} onError={()=>setFailed(true)}/>;}
export default function ListingDetail({family,id,preview,onBack,onArtist}:{family:Family;id:string;preview?:Listing;onBack:()=>void;onArtist:(handle:string)=>void}){
  const account=useAccount(),path="/api/market/"+family+"/"+encodeURIComponent(id);
  const {data,error,refresh}=useResource<Listing>(staticPreview?null:path,true), listing=staticPreview?preview:data;
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState(""),[status,setStatus]=useState("");
  const [editing,setEditing]=useState(false),[report,setReport]=useState(false),[confirm,setConfirm]=useState(false),[pin,setPin]=useState(false);
  const requestId=useRef("");
  async function act(action:string,body:object={},message="",after?:()=>void){
    if(busy)return;if(!account){openAccount();return;}
    setBusy(true);setFailure("");setStatus("");
    try{await request(path+"/"+action,"POST",body);refresh();changed();setStatus(message);after?.();}catch(e){setFailure(reasonText(e));}finally{setBusy(false);}
  }
  if(staticPreview && !listing)return <div><button className="btn-word" onClick={onBack}>Back to {family}</button><p>This listing is unavailable in the static preview.</p></div>;
  if(!listing||error)return <div><button className="btn-word" onClick={onBack}>Back to {family}</button><AccessMessage error={error} retry={refresh}/></div>;
  if(editing)return <ListingEditor family={family} listing={listing} onClose={()=>setEditing(false)} onSaved={()=>{setEditing(false);refresh();}}/>;
  function offer(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);void act("offer",{note:f.get("note"),cents:f.get("price")?Math.round(Number(f.get("price"))*100):null},"Response sent.");}
  function handoff(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=e.currentTarget,f=new FormData(form);requestId.current ||= crypto.randomUUID();
    void act("handoff",{body:f.get("body"),lat:pin?Number(f.get("lat")):null,lng:pin?Number(f.get("lng")):null,requestId:requestId.current},"Pickup message sent.",()=>{form.reset();setPin(false);requestId.current="";});}
  const member=listing.source==="sandbox",open=listing.status==="open",selected=listing.selected||listing.offers?.some(o=>o.selected);
  return <article className="glitz-detail">
    <button className="btn-word" onClick={onBack}>Back to {family}</button>
    <header><h3 className="display">{listing.title}</h3><p className="mono">{[listing.artist,listing.type,listing.category,listing.condition,listing.neighborhood,listing.cents!=null?money(listing.cents):"",family==="artitz"?null:listing.status].filter(Boolean).join(" · ")}</p></header>
    {listing.artistHandle && <button className="btn-word" onClick={()=>onArtist(listing.artistHandle!)}>View artist gallery</button>}
    {listing.photos.map((src,i)=><Picture key={src} src={src} alt={listing.title+" photo "+(i+1)}/>)}
    <p>{listing.description}</p>{listing.pickup && <p>{listing.pickup}</p>}
    {listing.publicLocation && <a className="btn-word" href={`https://www.google.com/maps/dir/?api=1&destination=${listing.publicLocation.lat},${listing.publicLocation.lng}`} target="_blank" rel="noreferrer">Directions to public meetup</a>}
    {!member && <p className="stub-note">Snapshot listing. Contact and handoff are available on member listings.</p>}
    {!staticPreview && <div className="community-actions"><button className="btn-word" aria-pressed={listing.saved} disabled={busy} onClick={()=>act("save",{saved:!listing.saved})}>{listing.saved?"Unsave":"Save"}</button>
      <button className="community-minor" onClick={()=>account?setReport(!report):openAccount()}>Report listing</button></div>}
    {report && <form className="community-form" onSubmit={e=>{e.preventDefault();void act("report",{reason:new FormData(e.currentTarget).get("reason")},"Report received.",()=>setReport(false));}}>
      <label>Reason<textarea name="reason" required maxLength={240}/></label><button className="btn-word" disabled={busy}>Send report</button></form>}
    {member && family!=="artitz" && !listing.mine && open && (!listing.offered ? <form className="community-form" onSubmit={offer}>
      {family==="giftz" && listing.type==="GIFT" && <p>{listing.offerCount} of 3 hands up</p>}
      <label>Note to the poster<textarea name="note" required maxLength={400}/></label>
      {family==="sellz" && <label>Your offer in dollars (optional)<input type="number" name="price" step=".01" min="0" max="9999999.99"/></label>}
      <button className="btn-word" disabled={busy}>{family==="sellz"?"Message seller":listing.type==="ISO"?"Offer an item":"Raise my hand"}</button>
    </form>:<button className="btn-word" disabled={busy} onClick={()=>act("withdraw",{},"Response withdrawn.")}>Withdraw response</button>)}
    {listing.mine && <div className="community-roster"><h4>Your listing</h4>
      {listing.offers?.map(o=><div key={o.id}><b>{o.name}{o.cents!=null?" · "+money(o.cents):""}</b><p>{o.note}</p>{open && <button className="btn-word" disabled={busy} onClick={()=>act("choose",{offerId:o.id},"Pickup opened with "+o.name+".")}>Choose {o.name}</button>}{o.selected && <p>Selected for pickup</p>}</div>)}
      <div className="community-actions">{open && <button className="btn-word" onClick={()=>setEditing(true)}>Edit</button>}
        {family==="sellz" && open && <button className="btn-word" disabled={busy} onClick={()=>act("reserve")}>Reserve listing</button>}
        {family!=="artitz" && <>{["open","expired"].includes(listing.status) && <button className="btn-word" disabled={busy} onClick={()=>act("renew",{},"Renewed for 30 days.")}>Renew 30 days</button>}
          {!open && <button className="btn-word" disabled={busy} onClick={()=>act("reopen",{},"Listing reopened.")}>Reopen</button>}
          {["open","reserved"].includes(listing.status) && <button className="btn-word" disabled={busy} onClick={()=>act("finish")}>Mark {family==="sellz"?"sold":listing.type==="ISO"?"found":"gifted"}</button>}</>}
        <button className="btn-word" onClick={()=>setConfirm(!confirm)}>Remove listing</button>
      </div>{confirm && <div className="community-actions"><button className="btn-word" disabled={busy} onClick={()=>act("remove",{},"",onBack)}>Confirm removal</button><button className="btn-word" onClick={()=>setConfirm(false)}>Keep listing</button></div>}
    </div>}
    {selected && <section className="community-room"><h4>Private pickup</h4>{listing.handoff?.map(m=><div key={m.id}><small>{m.mine?"You":"Pickup partner"}</small><p>{m.body}</p>
      {m.lat!=null && m.lng!=null && <a className="btn-word" href={`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`} target="_blank" rel="noreferrer">Directions to pickup</a>}</div>)}
      {listing.status==="reserved" && <form className="community-form" onSubmit={handoff} onChange={()=>{requestId.current="";}}><label>Pickup message<textarea required name="body" maxLength={500}/></label>
        <label className="glitz-check"><input type="checkbox" checked={pin} onChange={e=>setPin(e.target.checked)}/>Share a pickup point with this person</label>
        {pin && <div className="glitz-coordinates"><label>Pickup latitude<input required type="number" name="lat" min="-85" max="85" step="any"/></label><label>Pickup longitude<input required type="number" name="lng" min="-180" max="180" step="any"/></label></div>}
        <button className="btn-word" disabled={busy}>Send pickup message</button></form>}</section>}
    {failure && <p role="alert">{failure}</p>}{status && <p role="status">{status}</p>}
  </article>;
}
