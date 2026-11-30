// Per-destination adaptation of pdx-pride-guide/server/outzClosures.ts.
// Match both official record ID and site name; an ambiguous match is unknown.
const source="https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecreationOpportunities_01/MapServer/0/query";
export async function destinationAccess(place, fetcher=fetch) {
  let recId;
  try {
    const site=new URL(place.officialUrl || place.url);
    if (/(^|\.)fs\.usda\.gov$/.test(site.hostname)) recId=site.searchParams.get("recid");
  } catch { /* A catalog record may only have a federal infrastructure ID. */ }
  const infra=/^usfs-([\d.]+)$/.exec(place.id)?.[1];
  const conditions=[];
  if(recId && /^\d+$/.test(recId)) conditions.push("recareaid="+recId);
  if(infra) conditions.push("infra_cn='"+infra+"'");
  if(!conditions.length) return null;
  const url=new URL(source);
  url.search=new URLSearchParams({f:"json",where:conditions.join(" OR "),outFields:"recareaid,recareaname,openstatus,infra_cn",returnGeometry:"false"}).toString();
  const r=await fetcher(url,{signal:AbortSignal.timeout(4500),redirect:"error"});
  if(!r.ok) return null;
  const payload=await r.json();
  if(!Array.isArray(payload.features) || payload.exceededTransferLimit) return null;
  const normalize=s=>String(s||"").toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]/g,"");
  const rows=payload.features.map(f=>f.attributes).filter(a=>a && normalize(a.recareaname)===normalize(place.name) && ((recId && String(a.recareaid)===recId) || (infra && String(a.infra_cn)===infra)));
  const status=new Set(rows.map(a=>String(a.openstatus||"").trim().toLowerCase()));
  if(status.size!==1) return null;
  const [state]=status;
  const value=({open:"Open", closed:"Closed","temporarily closed":"Temporarily closed","seasonally closed":"Seasonally closed","closed for season":"Seasonally closed","seasonal closure":"Seasonally closed"})[state];
  return value ? {access:value, accessSource:url.href} : null;
}
