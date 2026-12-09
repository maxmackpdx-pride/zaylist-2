import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {useEffect,useId,useState} from "react";
import {api} from "../api";
import {useAccount,openAccount} from "../you/account";
import {useResource,request,reasonText,staticPreview} from "../community/client";
import {AccessMessage} from "../community/Controls";
import ListingEditor from "./ListingEditor";
import {demoListings,demoFollow} from "./previewMarket";
import ListingDetail from "./ListingDetail";
import {takeMarketFocus,changed,previewMarket,money,type Listing,type Family,type MarketTarget} from "./data";
import "./market.css";

export default function GlitzMarket({pendingMarket,clearPendingMarket}:{pendingMarket?:MarketTarget|null;clearPendingMarket?:()=>void}){
  const tabId = useId();
  const families = ["artitz", "giftz", "sellz"] as const;
  const [family,setFamily]=useState<Family>(pendingMarket?.family || "artitz"),[selected,setSelected]=useState<string|null>(null),[compose,setCompose]=useState(false);
  const [intent,setIntent]=useState(""),[view,setView]=useState("browse"),[category,setCategory]=useState(""),[condition,setCondition]=useState(""),[max,setMax]=useState("");
  const [artist,setArtist]=useState("");
  const {open,close}=useDropIns();
  const account=useAccount(), {data,error,refresh}=useResource<Listing[]>("/api/market/"+family);
  const follow=useResource<{following:boolean}>(account ? "/api/market/"+family+"/follow":null);
  const settings=useResource<{giftsOpen:boolean;manage:boolean}>(family==="giftz"?"/api/market/settings":null);
  const [baked,setBaked]=useState<Listing[]|null>(null),[bakeError,setBakeError]=useState(false),[gateError,setGateError]=useState("");
  const [bakeAttempt,setBakeAttempt]=useState(0);
  const [,refreshLocal]=useState(0);
  useEffect(()=>{const update=()=>refreshLocal(n=>n+1);window.addEventListener("zaylist:market-changed",update);return()=>window.removeEventListener("zaylist:market-changed",update);},[]);
  const list=staticPreview?(family==="sellz" && !baked?null:demoListings(family,baked||[])):data;
  useEffect(()=>{
    if(!staticPreview)return;
    let active=true;
    setBakeError(false);
    api.sellz().then(r=>{if(active)setBaked(r.map(previewMarket));}).catch(()=>{if(active)setBakeError(true);});
    return ()=>{active=false;};
  },[bakeAttempt]);
  useEffect(()=>{
    const receive=()=>{const target=takeMarketFocus();if(target){setCompose(false);setFamily(target.family);setSelected(String(target.id));}};
    receive();
    window.addEventListener("market-focus",receive);
    return ()=>window.removeEventListener("market-focus",receive);
  },[]);
  useEffect(()=>{if(!pendingMarket)return;setCompose(false);setFamily(pendingMarket.family);setSelected(String(pendingMarket.id));clearPendingMarket?.();},[pendingMarket,clearPendingMarket]);
  useEffect(()=>{window.addEventListener("zaylist:market-changed",refresh);return()=>window.removeEventListener("zaylist:market-changed",refresh);},[refresh]);
  function switchFamily(f:Family){if (f===family) return; setFamily(f);setSelected(null);setCompose(false);setIntent("");setArtist("");setCategory("");setCondition("");setMax("");setView("browse");}
  function clearFilters(){setArtist("");setIntent("");setCategory("");setCondition("");setMax("");setView("browse");}
  const filtered=(list||[]).filter(l=>{
    return (!artist || l.artistHandle===artist) && (!intent || l.type===intent) && (!category || l.category===category) && (!condition || l.condition===condition) && (!max || l.cents!=null && l.cents<=Number(max)*100) &&
      (view==="saved"?l.saved:view==="mine"?l.mine:view==="archive"?["sold","found","gifted","expired"].includes(l.status):!["sold","found","gifted","expired"].includes(l.status));
  });
  async function toggleGate(){
    try{await request("/api/market/settings","PUT",{giftsOpen:!settings.data?.giftsOpen});settings.refresh();setGateError("");}catch(e){setGateError(reasonText(e));}
  }
  useEffect(()=>{
    if(!selected || (staticPreview && list===null))return;
    const id="market:"+family+":"+selected;
    const item=list?.find(row=>row.id===selected);
    open({id,remember:true,title:item?.title || "Listing",accent:"var(--w-glitz)",content:
      <ListingDetail family={family} id={selected} preview={item}
        onArtist={handle=>{setArtist(handle);setIntent("");setCategory("");setView("browse");close(id);}}
        onBack={()=>{close(id);changed();}}/>});
    setSelected(null);
  },[selected,family,list,open,close]);

  const filterCount = [artist, intent, category, condition, max, view === "browse" ? "" : view].filter(Boolean).length;
  const galleryTitle = family === "artitz" ? "Artist gallery" : family === "giftz" ? "Community gifts" : "For sale";
  const showComposer = staticPreview || family !== "giftz" || settings.data?.giftsOpen;
  return <div className="glitz-market" data-family={family}>
    <div className="room-switch" aria-label="Glitz sections" role="tablist">
      {families.map((f, index)=>
        <button key={f} type="button" role="tab" id={tabId + f} aria-controls={tabId + "panel"}
          aria-selected={family===f} tabIndex={family===f ? 0 : -1} onClick={()=>switchFamily(f)}
          onKeyDown={e=>{
            const keys: Record<string, number> = {ArrowLeft:(index+2)%3, ArrowRight:(index+1)%3, Home:0, End:2};
            const nextIndex = keys[e.key];
            if(nextIndex===undefined) return;
            e.preventDefault();
            const next = families[nextIndex];
            document.getElementById(tabId + next)?.focus();
            switchFamily(next);
          }}>
          {f==="artitz"?"Artitz":f==="giftz"?"Giftz":"Sellz"}
        </button>)}
    </div>
    <section className="market-family-panel" role="tabpanel" id={tabId + "panel"} aria-labelledby={tabId + family}>
    {account && compose && <ListingEditor family={family} onClose={()=>setCompose(false)} onSaved={l=>{setCompose(false);setSelected(l.id);refresh();}}/>}
    <header className="market-gallery-heading">
      <h2>{galleryTitle}</h2>
      {showComposer && <button className="btn-word" onClick={()=>account?setCompose(true):openAccount()}>
        {family==="artitz"?"Publish artwork":family==="giftz"?"Post to Giftz":"List an item"}
      </button>}
    </header>
    {family==="giftz" && settings.data && !settings.data.giftsOpen && <p>New Giftz posts are paused. Existing pickups stay open.</p>}
    {account && <div className="community-actions market-management">
      {staticPreview && <button className="btn-word" aria-pressed={demoFollow(family)} onClick={()=>demoFollow(family,!demoFollow(family))}>{demoFollow(family)?"Following":"Follow"} {family}</button>}
      {follow.data && <button className="btn-word" aria-pressed={follow.data.following} onClick={async()=>{try{await request("/api/market/"+family+"/follow","PUT",{following:!follow.data.following});follow.refresh();}catch(e){setGateError(reasonText(e));}}}>{follow.data.following?"Following "+family:"Follow "+family}</button>}
      {settings.data?.manage && <button className="btn-word" onClick={toggleGate}>{settings.data.giftsOpen?"Pause new Giftz posts":"Open Giftz posting"}</button>}
    </div>}
    {gateError && <p role="alert">{gateError}</p>}
    {(list?.length||0)>0 && <details key={family} className="market-filters">
      <summary>Filters{filterCount>0 && <span className="market-filter-count">{filterCount}</span>}</summary>
      <div className="community-form glitz-filter-fields">
        {family==="artitz" && <label>Artist gallery<select value={artist} onChange={e=>setArtist(e.target.value)}><option value="">All artists</option>{Array.from(new Map((list||[]).filter(l=>l.artistHandle).map(l=>[l.artistHandle,l.artist])).entries()).map(([handle,name])=><option key={handle} value={handle}>{name} (@{handle})</option>)}</select></label>}
        {family==="giftz" && <label>Gift intent<select value={intent} onChange={e=>setIntent(e.target.value)}>
          <option value="">All gifts</option><option value="GIFT">Giving</option><option value="ISO">Looking for</option>
        </select></label>}
        <label>Show<select value={view} onChange={e=>setView(e.target.value)}><option value="browse">Browse</option>{account && <><option value="mine">My posts</option><option value="saved">Saved</option></>}{family!=="artitz" && <option value="archive">Archive</option>}</select></label>
        <label>{family==="artitz"?"Medium":"Category"}<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All</option>{[...new Set(list?.map(l=>l.category).filter(Boolean))].map(c=><option key={c}>{c}</option>)}</select></label>
        {family==="sellz" && <><label>Condition<select value={condition} onChange={e=>setCondition(e.target.value)}><option value="">Any</option>{[...new Set(list?.map(l=>l.condition).filter(Boolean))].map(c=><option key={c}>{c}</option>)}</select></label>
          <label>Maximum price in dollars<input type="number" min="0" step=".01" value={max} onChange={e=>setMax(e.target.value)}/></label></>}
      </div>
    </details>}
    {error || bakeError ? <AccessMessage error={error||new Error("Snapshot listings could not be loaded.")} retry={staticPreview?()=>setBakeAttempt(n=>n+1):refresh}/> : !list ? <p role="status">Loading…</p> : !filtered.length ? <p>{list.length?<>{family==="artitz"?"No artwork fits these filters yet.":family==="giftz"?"No gifts or requests fit these filters yet.":"Nothing listed fits these filters yet."} <button type="button" className="btn-word" onClick={clearFilters}>Clear filters</button></>:family==="artitz"?"No artwork published yet.":family==="giftz"?"No gifts or requests yet.":"No items listed yet."}</p> :
      <DrawerCollection title={galleryTitle} showHeading={false} rows={filtered}
        key={[family,view,artist,category,condition,max,intent].join("|")} render={item=>
          <button type="button" key={item.id} className="market-front" onClick={()=>setSelected(item.id)}>
            {item.photos[0] ? <img className="market-photo" src={item.photos[0]} alt="" loading="lazy"/> :
              <img className="market-wordmark" src={import.meta.env.BASE_URL+"brand/"+(family==="artitz"?"sections/glitz-market.svg":"family/"+family+".svg")} alt=""/>}
            <span className="market-caption">
              <small>{[item.category,item.type==="ISO"?"Looking for":item.type==="GIFT"?"Giving":item.type].filter(Boolean).join(" · ")}</small>
              <strong>{item.title}</strong>
              <span>{[family==="artitz"?item.artist:"",item.cents!=null?money(item.cents):"",item.neighborhood].filter(Boolean).join(" · ")}</span>
            </span>
          </button>}/>}
    </section>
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
