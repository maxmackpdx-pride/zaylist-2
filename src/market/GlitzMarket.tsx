import {useEffect,useState} from "react";
import {api} from "../api";
import {useAccount,openAccount} from "../you/account";
import {useResource,request,reasonText,staticPreview} from "../community/client";
import {AccessMessage} from "../community/Controls";
import ListingEditor from "./ListingEditor";
import ListingDetail from "./ListingDetail";
import {changed,previewMarket,money,type Listing,type Family,type MarketTarget} from "./data";
import "./market.css";

export default function GlitzMarket({pendingMarket,clearPendingMarket}:{pendingMarket?:MarketTarget|null;clearPendingMarket?:()=>void}){
  const [family,setFamily]=useState<Family>(pendingMarket?.family || "sellz"),[selected,setSelected]=useState<string|null>(null),[compose,setCompose]=useState(false);
  const [query,setQuery]=useState(""),[view,setView]=useState("browse"),[category,setCategory]=useState(""),[condition,setCondition]=useState(""),[max,setMax]=useState("");
  const [artist,setArtist]=useState("");
  const account=useAccount(), {data,error,refresh}=useResource<Listing[]>("/api/market/"+family);
  const follow=useResource<{following:boolean}>(account ? "/api/market/"+family+"/follow":null);
  const settings=useResource<{giftsOpen:boolean;manage:boolean}>(family==="giftz"?"/api/market/settings":null);
  const [baked,setBaked]=useState<Listing[]>([]),[bakeError,setBakeError]=useState(false),[gateError,setGateError]=useState("");
  const list=staticPreview?(family==="sellz"?baked:[]):data;
  useEffect(()=>{if(staticPreview)api.sellz().then(r=>setBaked(r.map(previewMarket))).catch(()=>setBakeError(true));},[]);
  useEffect(()=>{if(!pendingMarket)return;setCompose(false);setFamily(pendingMarket.family);setSelected(String(pendingMarket.id));clearPendingMarket?.();},[pendingMarket,clearPendingMarket]);
  useEffect(()=>{window.addEventListener("zaylist:market-changed",refresh);return()=>window.removeEventListener("zaylist:market-changed",refresh);},[refresh]);
  function switchFamily(f:Family){setFamily(f);setSelected(null);setCompose(false);setQuery("");setArtist("");setCategory("");setCondition("");setMax("");setView("browse");}
  const filtered=(list||[]).filter(l=>{
    const searchable=[l.title,l.neighborhood,l.category,l.artist].filter(Boolean).join(" ").toLowerCase();
    return (!artist || l.artistHandle===artist) && searchable.includes(query.trim().toLowerCase()) && (!category || l.category===category) && (!condition || l.condition===condition) && (!max || l.cents!=null && l.cents<=Number(max)*100) &&
      (view==="saved"?l.saved:view==="mine"?l.mine:view==="archive"?["sold","found","gifted","expired"].includes(l.status):!["sold","found","gifted","expired"].includes(l.status));
  });
  async function toggleGate(){
    try{await request("/api/market/settings","PUT",{giftsOpen:!settings.data?.giftsOpen});settings.refresh();setGateError("");}catch(e){setGateError(reasonText(e));}
  }
  if(compose)return <ListingEditor family={family} onClose={()=>setCompose(false)} onSaved={l=>{setCompose(false);setSelected(l.id);refresh();}}/>;
  if(selected)return <ListingDetail key={family+selected} family={family} id={selected} preview={list?.find(l=>l.id===selected)} onArtist={handle=>{setArtist(handle);setQuery("");setCategory("");setView("browse");setSelected(null);}} onBack={()=>{setSelected(null);refresh();}}/>;
  return <div className="glitz-market">
    <div className="glitz-tabs" aria-label="Glitz sections" role="tablist">{(["artitz","giftz","sellz"] as const).map(f=><button key={f} type="button" role="tab" aria-selected={family===f} className={"glitz-tab display"+(family===f?" on":"")} onClick={()=>switchFamily(f)}>{f==="artitz"?"Artitz":f==="giftz"?"Giftz":"Sellz"}</button>)}</div>
    {staticPreview ? <p className="stub-note">Static preview. Member galleries, posting and pickup use the server-backed sandbox.</p> :
      <div className="community-actions">{(family!=="giftz" || settings.data?.giftsOpen) && <button className="btn-word" onClick={()=>account?setCompose(true):openAccount()}>{family==="artitz"?"Publish artwork":family==="giftz"?"Post to Giftz":"List an item"}</button>}
        {family==="giftz" && settings.data && !settings.data.giftsOpen && <p>New Giftz posts are paused. Existing pickups stay open.</p>}
        {follow.data && <button className="btn-word" aria-pressed={follow.data.following} onClick={async()=>{try{await request("/api/market/"+family+"/follow","PUT",{following:!follow.data.following});follow.refresh();}catch(e){setGateError(reasonText(e));}}}>{follow.data.following?"Following "+family:"Follow "+family}</button>}
        {settings.data?.manage && <button className="btn-word" onClick={toggleGate}>{settings.data.giftsOpen?"Pause new Giftz posts":"Open Giftz posting"}</button>}
        {gateError && <p role="alert">{gateError}</p>}
      </div>}
    {(list?.length||0)>0 && <div className="community-form">
      {family==="artitz" && <label>Artist gallery<select value={artist} onChange={e=>setArtist(e.target.value)}><option value="">All artists</option>{Array.from(new Map((list||[]).filter(l=>l.artistHandle).map(l=>[l.artistHandle,l.artist])).entries()).map(([handle,name])=><option key={handle} value={handle}>{name} (@{handle})</option>)}</select></label>}
      <label>Search {family==="artitz"?"art or artists":"listings"}<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <details><summary>Filters</summary><div className="glitz-filter-fields">
        {!staticPreview && <label>Show<select value={view} onChange={e=>setView(e.target.value)}><option value="browse">Browse</option>{account && <><option value="mine">My posts</option><option value="saved">Saved</option></>}{family!=="artitz" && <option value="archive">Archive</option>}</select></label>}
        <label>{family==="artitz"?"Medium":"Category"}<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All</option>{[...new Set(list?.map(l=>l.category).filter(Boolean))].map(c=><option key={c}>{c}</option>)}</select></label>
        {family==="sellz" && <><label>Condition<select value={condition} onChange={e=>setCondition(e.target.value)}><option value="">Any</option>{[...new Set(list?.map(l=>l.condition).filter(Boolean))].map(c=><option key={c}>{c}</option>)}</select></label>
          <label>Maximum price in dollars<input type="number" min="0" step=".01" value={max} onChange={e=>setMax(e.target.value)}/></label></>}
      </div></details>
    </div>}
    {error || bakeError ? <AccessMessage error={error||new Error("Snapshot listings could not be loaded.")} retry={refresh}/> : !list ? <p role="status">Loading…</p> : !filtered.length ? <p>{list.length?"No matches for these filters.":family==="artitz"?"No artwork published yet.":family==="giftz"?"No gifts or requests yet.":"No items listed yet."}</p> :
      filtered.map(item=><button type="button" key={item.id} className="dir-row glitz-listing" onClick={()=>setSelected(item.id)}>
        <span className="dir-row-main"><strong className="dir-row-name">{item.title}</strong><span className="dir-row-sub">{[item.artist,item.type,item.category,item.neighborhood].filter(Boolean).join(" · ")}</span></span>
        {item.cents!=null && <span className="sellz-price mono">{money(item.cents)}</span>}
      </button>)}
  </div>;
}

export function MarketReports(){
  const {data,error,refresh}=useResource<{id:number;family:Family;ref:string;reason:string}[]>("/api/market/moderation");
  const [failure,setFailure]=useState(""),[busy,setBusy]=useState(false);
  async function resolve(id:number,outcome:string){setBusy(true);try{await request("/api/market/moderation/"+id,"POST",{outcome});refresh();changed();}catch(e){setFailure(reasonText(e));}finally{setBusy(false);}}
  if(error || !data?.length)return null;
  return <section className="community-reports"><h3>Glitz listing reports</h3>{data.map(r=><article key={r.id}>
    <h4>{r.family} · {r.ref}</h4><p>{r.reason}</p><div className="community-actions"><button className="btn-word" disabled={busy} onClick={()=>resolve(r.id,"remove")}>Remove listing</button><button className="btn-word" disabled={busy} onClick={()=>resolve(r.id,"dismiss")}>Dismiss</button></div>
  </article>)}{failure && <p role="alert">{failure}</p>}</section>;
}
