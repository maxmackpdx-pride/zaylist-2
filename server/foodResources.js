const ORIGIN='https://foodfinder.oregonfoodbank.org';
const TYPES={groceries:4,meals:2,produce:3,snap:null};
export const foodFinderUrl=(zip,type='groceries')=>`${ORIGIN}/?q=${encodeURIComponent(zip)}${type==='snap'?'&campaign=1':''}`;
export function foodText(v){return typeof v==='string'?v.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<\/(?:p|li|div)>|<br\s*\/?>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').trim().slice(0,3000):'';}
function link(v){try{const u=new URL(v);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function time(v){const m=typeof v==='string'&&v.match(/T(\d{2}):(\d{2})/);if(!m)return '';const h=+m[1];return `${h%12||12}:${m[2]} ${h>=12?'pm':'am'}`;}
export function normalizeFoodResource(r){
 if(!r||typeof r.id!=='string'||typeof r.name!=='string'||!('address' in r))return null;
 const websites=(Array.isArray(r.website)?r.website:[]).map(link).filter(Boolean);
 const hours=(r.grouped_location_hours||[]).map(h=>[(h.days||[]).map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).filter(Boolean).join(', '),[time(h.open_time),time(h.close_time)].filter(Boolean).join(' to '),foodText(h.comment)].filter(Boolean).join(' · '));
 const closures=(r.location_closures||[]).map(c=>typeof c==='string'?foodText(c):Object.entries(c||{}).filter(([k,v])=>/date|start|end|comment|reason|description/.test(k)&&typeof v==='string').map(([,v])=>foodText(v)).join(' · '));
 return {id:r.id,name:r.name,address:foodText(r.address).replace(/\s+/g,' '),phone:foodText(r.phone),website:websites[0]||null,sourceUrl:`${ORIGIN}/locations/${encodeURIComponent(r.id)}`,hours,notes:[foodText(r.hours_comment),foodText(r.comment),...closures.map(c=>'Closure: '+c)].filter(Boolean).join('\n'),serviceArea:(r.served_areas||[]).map(foodText).join('; '),categories:(r.location_categories||[]).map(c=>({2:'Free meals',3:'Free produce',4:'Free groceries',5:'Other programs',6:'SNAP grocery store',7:'SNAP farmers market',8:'SNAP CSA',9:'SNAP farm stand'}[c.id])).filter(Boolean),onlineUrl:websites.find(u=>/\/(?:order-online|online-order|order)(?:\/|$)/i.test(new URL(u).pathname))||null};
}
export function createFoodFinder(fetcher=fetch,now=Date.now){
 const cache=new Map(),pending=new Map();
 return async(zip,type='groceries',page=1)=>{
  const key=`${zip}:${type}:${page}`,hit=cache.get(key);if(hit&&now()-hit.at<1800000)return hit.value;if(pending.has(key))return pending.get(key);
  const task=(async()=>{try{
   const u=new URL('/api/v1/locations',ORIGIN);u.searchParams.set('user_search',zip);u.searchParams.set('locale','en');u.searchParams.set('page',page);
   if(type==='snap')u.searchParams.set('active_campaign','true');else u.searchParams.append('location_categories[]',TYPES[type]);
   const response=await fetcher(u,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error('Unavailable');
   const d=await response.json(),m=d.meta?.pagination;if(!Array.isArray(d.locations)||!m||!Number.isInteger(m.page)||!Number.isInteger(m.count)||!Number.isInteger(m.total_pages))throw Error('Invalid response');
   const resources=d.locations.slice((m.page-1)*m.count,m.page*m.count).filter(r=>type==='snap'||(r.location_categories||[]).some(c=>c.id===TYPES[type])).map(normalizeFoodResource).filter(Boolean);
   const value={resources,zip,type,page:m.page,totalPages:m.total_pages,fetchedAt:new Date(now()).toISOString(),stale:false,sourceUrl:foodFinderUrl(zip,type)};
   if(cache.size>=120)cache.delete(cache.keys().next().value);cache.set(key,{at:now(),value});return value;
  }catch(e){if(hit&&now()-hit.at<86400000)return {...hit.value,stale:true};throw e;}finally{pending.delete(key);}})();pending.set(key,task);return task;
 };
}
export function mountFoodResources(app,{finder=createFoodFinder()}={}){
 const requests=new Map();
 app.get('/api/food-resources',async(req,res)=>{
  const zip=String(req.query.zip||''),type=String(req.query.type||'groceries'),page=Number(req.query.page||1);
  res.set('Cache-Control','no-store');
  if(!/^\d{5}$/.test(zip)||!Object.hasOwn(TYPES,type)||!Number.isInteger(page)||page<1||page>100)return res.status(400).json({error:'Enter a five-digit ZIP Code and choose a food type.'});
  const now=Date.now(),key=req.ip,hit=requests.get(key),bucket=hit&&now<hit.until?hit:{count:0,until:now+60000};
  if(bucket.count>=30){res.set('Retry-After','60');return res.status(429).json({error:'Please wait a minute before searching again.',sourceUrl:foodFinderUrl(zip,type)});}
  bucket.count++;if(requests.size>=1000&&!requests.has(key))requests.delete(requests.keys().next().value);requests.set(key,bucket);
  try{res.json(await finder(zip,type,page));}catch{res.status(503).json({error:'Food Finder is unavailable. Try again or search Oregon Food Bank directly.',sourceUrl:foodFinderUrl(zip,type)});}
 });
}
