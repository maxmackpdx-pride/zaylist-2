const base = import.meta.env.BASE_URL;
export const memberPath = (handle:string) => base+"u/"+encodeURIComponent(handle.replace(/^@/,""));
export function openMember(handle:string) {
  history.pushState({ ...history.state, zayMember:true }, "", memberPath(handle));
  dispatchEvent(new Event("member-navigation"));
}
export function currentMember() {
  const path=location.pathname.slice(base.length);
  return /^u\/([a-z0-9_]{3,32})\/?$/i.exec(path)?.[1] || null;
}
export function closeMember() {
  if(history.state?.zayMember)history.back();
  else {history.replaceState(null,"",base);dispatchEvent(new Event("member-navigation"));}
}
export async function memberRequest<T>(path:string,body?:unknown):Promise<T> {
  const response=await fetch("/api/members/"+path,{
    method:body===undefined?"GET":"PUT",cache:"no-store",headers:{"Content-Type":"application/json"},
    body:body===undefined?undefined:JSON.stringify(body),
  });
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Profile unavailable.");
  return data;
}
