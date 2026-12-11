import { useEffect, useRef, useState, type FormEvent } from 'react';
type FoodRow={id:string;name:string;address:string;phone:string;website:string|null;sourceUrl:string;hours:string[];notes:string;serviceArea:string;categories:string[];onlineUrl:string|null};
type Results={resources:FoodRow[];zip:string;type:string;page:number;totalPages:number;fetchedAt:string;stale:boolean;sourceUrl:string};
const types=[['groceries','Pantries'],['meals','Meals'],['produce','Produce'],['snap','Use SNAP']] as const;
export default function Food(){
 const [zip,setZip]=useState(''),[type,setType]=useState('groceries'),[request,setRequest]=useState<{zip:string;type:string;page:number;retry:number}|null>(null),[data,setData]=useState<Results|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const result=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!request)return;const controller=new AbortController();setBusy(true);setError('');setData(null);
 const base=import.meta.env.BASE_URL==='../'?new URL('../api/food-resources',location.href):new URL('api/food-resources',new URL(import.meta.env.BASE_URL,location.origin));
 base.search=new URLSearchParams({zip:request.zip,type:request.type,page:String(request.page)}).toString();
 fetch(base,{signal:controller.signal}).then(async r=>{if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error('unavailable');const d=await r.json();if(!Array.isArray(d.resources))throw Error('unavailable');return d as Results;}).then(d=>{if(!controller.signal.aborted)setData(d);}).catch(()=>{if(!controller.signal.aborted)setError('Food search is unavailable here. Open Oregon Food Bank’s Food Finder for current listings, or try again.');}).finally(()=>{if(!controller.signal.aborted)setBusy(false);});return()=>controller.abort();},[request]);
 function search(e:FormEvent){e.preventDefault();setRequest({zip,type,page:1,retry:0});}
 const source=`https://foodfinder.oregonfoodbank.org/?q=${encodeURIComponent(request?.zip||zip)}${type==='snap'?'&campaign=1':''}`;
 return <section className="nz-food" aria-label="Food and groceries">
 <h3>Food & groceries</h3><p>Find food near you, or get help with benefits.</p>
 <form onSubmit={search}><label htmlFor="food-zip">ZIP Code</label><div className="nz-zip"><input id="food-zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} required placeholder="97215" value={zip} onChange={e=>setZip(e.target.value.replace(/\D/g,''))}/><button className="nz-contact" type="submit">Find food</button></div>
 <div className="nz-options" role="group" aria-label="Food type">{types.map(([id,name])=><button key={id} type="button" aria-pressed={type===id} onClick={()=>{setType(id);if(request)setRequest({zip:request.zip,type:id,page:1,retry:0});}}>{name}</button>)}</div></form>
 <div className="nz-food-results" ref={result} aria-live="polite" aria-busy={busy}>
 {busy&&<p role="status">Looking for food near {request?.zip}…</p>}
 {error&&<div role="alert"><p>{error}</p><button className="nz-contact" onClick={()=>setRequest(r=>r&&({...r,retry:r.retry+1}))}>Retry</button></div>}
 {data&&<><p className="nz-food-source">{data.stale?'Saved results':'Source refreshed'} {new Date(data.fetchedAt).toLocaleString('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})} PT · Oregon Food Bank. Confirm hours and availability with the provider.</p>
 {!data.resources.length&&<p>No matching food programs on this page. Try another food type or Food Finder directly.</p>}
 {data.resources.map(r=><article key={r.id} className="nz-food-row"><small>{r.categories.join(' · ')}</small><h4>{r.name}</h4><p>{r.address}</p>{r.hours.map((h,i)=><p key={i}>{h}</p>)}{r.serviceArea&&<p>Serves: {r.serviceArea}</p>}{r.notes&&<p className="nz-food-notes">{r.notes}</p>}<div className="nz-actions">{r.phone&&<a href={'tel:'+r.phone.replace(/[^+\d]/g,'')}>{r.phone}</a>}<a href={r.website||r.sourceUrl} target="_blank" rel="noreferrer">{r.website?'Resource website':'Food Finder listing'} ↗</a>{r.onlineUrl&&<a href={r.onlineUrl} target="_blank" rel="noreferrer">Online options ↗</a>}</div></article>)}
 {data.totalPages>1&&<div className="nz-actions"><button className="nz-contact" disabled={data.page<=1} onClick={()=>setRequest(r=>r&&({...r,page:r.page-1}))}>Previous</button><span>Page {data.page} of {data.totalPages}</span><button className="nz-contact" disabled={data.page>=data.totalPages} onClick={()=>setRequest(r=>r&&({...r,page:r.page+1}))}>Next</button></div>}</>}
 </div>
 <a className="nz-more" href={source} target="_blank" rel="noreferrer">Search Oregon Food Bank ↗</a>
 <section className="nz-benefits"><h4>Help paying for groceries</h4><p>SNAP helps pay for food. Double Up Food Bucks can stretch eligible SNAP purchases at participating locations.</p><div className="nz-actions"><a href="https://www.oregon.gov/odhs/food/Pages/snap.aspx" target="_blank" rel="noreferrer">Oregon SNAP ↗</a><a href="https://doubleuporegon.org/how-it-works/" target="_blank" rel="noreferrer">Double Up Food Bucks ↗</a><a href="https://www.dshs.wa.gov/esa/community-services-offices/basic-food" target="_blank" rel="noreferrer">Washington Basic Food ↗</a></div></section>
 </section>;
}
