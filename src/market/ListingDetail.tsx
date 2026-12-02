import {useEffect,useRef,useState,type FormEvent} from "react";
import {useAccount,openAccount} from "../you/account";
import {request,reasonText,staticPreview,useResource} from "../community/client";
import {AccessMessage} from "../community/Controls";
import {changed,money,type Family,type Listing} from "./data";
import {demoAction,demoListings} from "./previewMarket";
import ListingEditor from "./ListingEditor";
import FormCard from "../components/dropins/FormCard";
import MapView from "../components/MapView";
import {RoomChat} from "../inbox/RoomChat";

function Meetup({lat,lng,shared=false}:{lat:number;lng:number;shared?:boolean}){
  const [shown,setShown]=useState(false);
  return <section><button className="btn-word" aria-expanded={shown} onClick={()=>setShown(!shown)}>{shared?"Private pickup point":"Public meetup point"}</button>
    {shown && <><div className="glitz-meetup-map"><MapView localOnly={shared} center={[lng,lat]} zoom={15} onReady={(map,renderer)=>{
        const mark=document.createElement("span");mark.className="glitz-meetup-dot";mark.setAttribute("aria-label",shared?"Private pickup point":"Public meetup point");
        new renderer.Marker({element:mark}).setLngLat([lng,lat]).addTo(map);
      }}/></div>
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`} target="_blank" rel="noreferrer">Directions</a></>}</section>;
}

export default function ListingDetail({family,id,preview,onBack,onArtist}:{family:Family;id:string;preview?:Listing;onBack:()=>void;onArtist:(handle:string)=>void}){
  const account=useAccount(),path="/api/market/"+family+"/"+encodeURIComponent(id);
  const {data,error,refresh}=useResource<Listing>(staticPreview?null:path,true);
  const [,update]=useState(0);
  useEffect(()=>{const listener=()=>update(n=>n+1);window.addEventListener("zaylist:market-changed",listener);return()=>window.removeEventListener("zaylist:market-changed",listener);},[]);
  const listing=staticPreview?demoListings(family,preview?[preview]:[]).find(l=>l.id===id):data;
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState(""),[status,setStatus]=useState("");
  const [form,setForm]=useState<"edit"|"offer"|"message"|"report"|"handoff"|null>(null);
  const [confirm,setConfirm]=useState(false),[pin,setPin]=useState(false),[chat,setChat]=useState(false);
  const key=useRef("");
  function begin(next:typeof form){
    if(!account){openAccount();return;}
    key.current=crypto.randomUUID();setFailure("");setForm(next);
  }
  async function act(action:string,body:Record<string,unknown>={},message="",after?:()=>void){
    if(busy || !listing)return;
    if(!account){openAccount();return;}
    setBusy(true);setFailure("");setStatus("");
    try{
      if(staticPreview)demoAction(listing,action,body);
      else await request(path+"/"+action,"POST",body);
      refresh();changed();setStatus(message);setForm(null);after?.();
    }catch(e){setFailure(reasonText(e));}finally{setBusy(false);}
  }
  if(!listing || error)return <AccessMessage error={error || (staticPreview ? Error("This listing is unavailable."):undefined)} retry={refresh}/>;
  const open=listing.status==="open",member=listing.source==="sandbox",gift=family==="giftz" && listing.type==="GIFT",selected=listing.selected||listing.offers?.some(o=>o.selected);
  const responseLabel=family==="sellz"?"Make an offer":gift?"Raise a hand":"Offer an item";
  const messageLabel=family==="artitz"?"Request a commission":"Message the poster";
  const formTitle=form==="report"?"Report listing":form==="handoff"?"Private pickup":form==="offer"?responseLabel:messageLabel;
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const fields=new FormData(e.currentTarget),val=(s:string)=>String(fields.get(s)||"").trim();
    if(form==="report"){void act("report",{reason:val("note")},"Report received.");return;}
    let note=val("note");
    if(form==="message" && family==="artitz")note=[val("size") && "Size: "+val("size"),val("medium") && "Medium: "+val("medium"),val("budget") && "Budget: "+val("budget"),note].filter(Boolean).join(" · ");
    if(/\b(shipping|ship it|deposit|wire transfer)\b/i.test(note) && !window.confirm("Glitz is local. Pay in person at pickup. Send this message?"))return;
    if(form==="handoff"){void act("handoff",{body:note,lat:pin?Number(val("lat")):null,lng:pin?Number(val("lng")):null,requestId:key.current},"Pickup message sent.");return;}
    void act(form==="offer"?"offer":"message",{note,cents:val("price")?Math.round(Number(val("price"))*100):null,requestId:key.current},"Sent to your conversation.");
  }
  return <article className="glitz-detail">
    {listing.photos.map((src,i)=><img className="glitz-photo" key={src} src={src} alt={listing.title+" photo "+(i+1)} loading="lazy"/>)}
    <p className="glitz-facts">{[family==="giftz"?(gift?"Free":"Looking for"):listing.cents==null?"":money(listing.cents),listing.condition,listing.category,listing.neighborhood].filter(Boolean).join(" · ")}</p>
    {listing.artistHandle && <button className="btn-word" onClick={()=>onArtist(listing.artistHandle!)}>{listing.artist || listing.artistHandle} · Gallery</button>}
    <p>{listing.description}</p>
    {listing.pickup && <p>{listing.pickup}</p>}
    {listing.publicLocation && <Meetup {...listing.publicLocation}/>}
    {family!=="artitz" && <p className="mono">{listing.status}{account && listing.holdsGift && listing.holdUntil?" · Your hold ends "+new Date(listing.holdUntil).toLocaleString():account && listing.queuePosition?" · You are #"+listing.queuePosition+" in line":""}</p>}
    {!member && <p>Archived catalogue entry.</p>}
    {member && !listing.mine && <div className="community-actions">
      {family!=="artitz" && (open || gift && listing.status==="reserved" && !selected) && (account && listing.offered?<button className="btn-word" disabled={busy} onClick={()=>act("withdraw",{},"Response withdrawn.")}>{listing.holdsGift?"Release hold":"Withdraw response"}</button>:<button className="btn-word" onClick={()=>begin("offer")}>{responseLabel}</button>)}
      <button className="btn-word" onClick={()=>begin("message")}>{messageLabel}</button>
      {staticPreview && account && (chat || status.includes("conversation") || listing.offered) && <button className="btn-word" onClick={()=>setChat(!chat)}>{chat?"Close conversation":"Open conversation"}</button>}
    </div>}
    {chat && <RoomChat kind="dm" refId={"market:"+family+":"+id} title={listing.title}/>}
    <div className="community-actions"><button className="btn-word" aria-pressed={!!account && listing.saved} disabled={busy} onClick={()=>act("save",{saved:!listing.saved})}>{account && listing.saved?"Unsave":"Save"}</button>
      {!listing.mine && <button onClick={()=>begin("report")}>Report listing</button>}</div>
    {account && listing.mine && <section className="community-roster"><h3>Your listing</h3>
      {listing.offers?.map(o=><div key={o.id}><b>{o.name}{o.cents!=null?" · "+money(o.cents):""}</b><p>{o.note}</p>
        {open && (!gift || listing.holdOfferId===o.id) && <button className="btn-word" disabled={busy} onClick={()=>act("choose",{offerId:o.id},"Pickup opened.")}>Confirm {o.name}</button>}
        {!!o.selected && <p>Selected for pickup</p>}</div>)}
      <div className="community-actions">{open && <button className="btn-word" onClick={()=>begin("edit")}>Edit listing</button>}
        {family==="sellz" && open && <button className="btn-word" disabled={busy} onClick={()=>act("reserve")}>Reserve</button>}
        {family!=="artitz" && <>{["open","expired"].includes(listing.status) && <button className="btn-word" disabled={busy} onClick={()=>act("renew",{},"Renewed for 30 days.")}>Renew 30 days</button>}
          {!open && <button className="btn-word" disabled={busy} onClick={()=>act("reopen")}>Reopen</button>}
          {["open","reserved"].includes(listing.status) && <button className="btn-word" disabled={busy} onClick={()=>act("finish")}>Mark {family==="sellz"?"sold":gift?"gifted":"found"}</button>}</>}
        <button className="btn-word" onClick={()=>setConfirm(!confirm)}>Remove listing</button>
      </div>{confirm && <div className="community-actions"><button className="btn-word" disabled={busy} onClick={()=>act("remove",{},"",onBack)}>Confirm removal</button><button className="btn-word" onClick={()=>setConfirm(false)}>Keep listing</button></div>}
    </section>}
    {account && listing.selected && !listing.mine && family==="giftz" && gift && ["gifted","reserved"].includes(listing.status) && (listing.received?<p>Receipt confirmed.</p>:<button className="btn-word" disabled={busy} onClick={()=>act("confirm-receipt",{},"Receipt confirmed.")}>I received this gift</button>)}
    {account && selected && <section><h3>Private pickup</h3>{listing.handoff?.map(m=><div key={m.id}><small>{m.mine?"You":"Pickup partner"}</small><p>{m.body}</p>
      {m.lat!=null && m.lng!=null && <Meetup shared lat={m.lat} lng={m.lng}/>}</div>)}
      {listing.status==="reserved" && <button className="btn-word" onClick={()=>begin("handoff")}>Arrange pickup</button>}</section>}
    {form==="edit" && <ListingEditor family={family} listing={listing} onClose={()=>setForm(null)} onSaved={()=>{setForm(null);refresh();}}/>}
    {form && form!=="edit" && <FormCard initiallyOpen title={formTitle} onClose={()=>setForm(null)}><form className="community-form glitz-form" onSubmit={submit}>
      {form==="message" && family==="artitz" && <><label>Size<input name="size" maxLength={65}/></label><label>Medium<input name="medium" maxLength={65}/></label><label>Budget<input name="budget" maxLength={65}/></label></>}
      <label>{form==="report"?"Reason":"Note"}<textarea required name="note" maxLength={form==="report"?240:400}/></label>
      {form==="offer" && family==="sellz" && <label>Offer in dollars<input name="price" type="number" min="0" step=".01" max="9999999.99"/></label>}
      {form==="handoff" && <><label className="glitz-check"><input type="checkbox" checked={pin} onChange={e=>setPin(e.target.checked)}/>Share a pickup point with this person</label>
        {pin && <div className="glitz-coordinates"><label>Latitude<input name="lat" type="number" required min="-85" max="85" step="any"/></label><label>Longitude<input name="lng" type="number" required min="-180" max="180" step="any"/></label></div>}</>}
      {(form==="offer" || form==="message") && <p>{family==="giftz"?"Free, local pickup.":"Pay in person at pickup."}</p>}
      <button className="btn-word" disabled={busy}>Send {form==="report"?"report":"message"}</button>
      {failure && <p role="alert">{failure}</p>}
    </form></FormCard>}
    {!form && failure && <p role="alert">{failure}</p>}{status && <p role="status">{status}</p>}
  </article>;
}
