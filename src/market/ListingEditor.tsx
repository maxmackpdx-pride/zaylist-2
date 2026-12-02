import {useRef,useState,type FormEvent} from "react";
import FormCard from "../components/dropins/FormCard";
import {writeDemoListing} from "./previewMarket";
import {request,reasonText,staticPreview} from "../community/client";
import {changed,resizePhoto,type Family,type Listing} from "./data";

export default function ListingEditor({family,listing,onSaved,onClose}:{family:Family;listing?:Listing;onSaved:(item:Listing)=>void;onClose:()=>void}){
  const [busy,setBusy]=useState(false),[error,setError]=useState(""),[pin,setPin]=useState(!!listing?.publicLocation);
  const key=useRef(crypto.randomUUID());
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy)return;
    setBusy(true);setError("");
    try{
      const data=new FormData(e.currentTarget), string=(name:string)=>String(data.get(name)??"").trim();
      const files=data.getAll("photos").filter((v):v is File=>v instanceof File && v.size>0);
      if(files.length>(family==="giftz"?2:6))throw Error(family==="giftz"?"Choose up to two photos.":"Choose up to six photos.");
      const payload={title:string("title"),description:string("description"),type:string("type"),category:string("category"),condition:string("condition"),neighborhood:string("neighborhood"),pickup:string("pickup"),
        cents:family==="sellz"?Math.round(Number(string("price"))*100):null,lat:pin?Number(string("lat")):null,lng:pin?Number(string("lng")):null,
        photos:await Promise.all(files.map(resizePhoto)),requestId:key.current};
      const path="/api/market/"+family+(listing?"/"+listing.id:"");
      const item=staticPreview ? writeDemoListing(family,listing,{...payload,photos:payload.photos.length?payload.photos:listing?.photos||[],publicLocation:pin?{lat:payload.lat!,lng:payload.lng!}:null}) : await request<Listing>(path,listing?"PUT":"POST",payload);
      changed();onSaved(item);
    }catch(e){setError(reasonText(e));}finally{setBusy(false);}
  }
  return <FormCard initiallyOpen onClose={onClose} title={listing?"Edit listing":family==="artitz"?"Publish artwork":family==="giftz"?"Post to Giftz":"List an item"}><form className="community-form glitz-form" onSubmit={submit}>
    {family==="giftz" && <label>Post type<select name="type" defaultValue={listing?.type||"GIFT"}><option value="GIFT">Giving</option><option value="ISO">Looking for</option></select></label>}
    <label>Title<input required name="title" maxLength={100} defaultValue={listing?.title}/></label>
    <label>Description<textarea name="description" required maxLength={1200} defaultValue={listing?.description} rows={3}/></label>
    <label>{listing?"Replace photos (optional)":family==="giftz"?"Photos (up to two, optional)":"Photos (one to six)"}<input name="photos" type="file" accept="image/*" multiple required={!listing && family!=="giftz"}/></label>
    <label>{family==="artitz"?"Medium":"Category"}<input name="category" maxLength={60} defaultValue={listing?.category}/></label>
    {family==="sellz" && <><label>Price in dollars<input name="price" type="number" step=".01" min="0" max="9999999.99" required defaultValue={listing?.cents==null?"":listing.cents/100}/></label>
      <label>Condition<select name="condition" defaultValue={listing?.condition||"Good"}>{["New","Like new","Good","Fair","For parts"].map(c=><option key={c}>{c}</option>)}</select></label></>}
    {family!=="artitz" && <><label>Neighborhood<input name="neighborhood" maxLength={80} defaultValue={listing?.neighborhood}/></label>
      <label>Pickup preference<input name="pickup" maxLength={100} defaultValue={listing?.pickup} placeholder="Public meetup, for example"/></label>
      <label className="glitz-check"><input type="checkbox" checked={pin} onChange={e=>setPin(e.target.checked)}/>Share a public meetup pin on Mapz</label>
      {pin && <div className="glitz-coordinates"><label>Public latitude<input type="number" name="lat" required step="any" min="-85" max="85" defaultValue={listing?.publicLocation?.lat}/></label>
        <label>Public longitude<input type="number" name="lng" required step="any" min="-180" max="180" defaultValue={listing?.publicLocation?.lng}/></label></div>}</>}
    <div className="community-actions"><button className="btn-word" disabled={busy}>{busy?"Saving…":listing?"Save changes":"Publish"}</button></div>
    {error && <p role="alert">{error}</p>}
  </form></FormCard>;
}
