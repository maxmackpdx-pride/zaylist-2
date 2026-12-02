export type Family="artitz"|"giftz"|"sellz";
export type MarketTarget={family:Family;id:number|string};
export type Point={lat:number;lng:number};
export type Listing={id:string;family:Family;source:"sandbox"|"snapshot";title:string;description:string;type:string;category:string;condition:string;cents:number|null;neighborhood:string;pickup?:string;photos:string[];status:string;mine:boolean;saved:boolean;createdAt:string;publicLocation:Point|null;artist?:string;artistHandle?:string;offerCount?:number;expiresAt?:string|null;holdOfferId?:number|null;holdUntil?:string|null;holdsGift?:boolean;received?:boolean;queuePosition?:number|null;offered?:boolean;selected?:boolean;offers?:{id:number;name:string;note:string;cents:number|null;selected:boolean}[];handoff?:{id:number;mine:boolean;body:string;lat:number|null;lng:number|null}[]};
export const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n/100);
export const changed=()=>{window.dispatchEvent(new Event("zaylist:market-changed"));window.dispatchEvent(new Event("inbox-changed"));};
export function previewMarket(r:any):Listing{
  let images:string[]=[];try{images=JSON.parse(r.photo_urls||"[]").filter((s:string)=>/^https:\/\//i.test(s)||s.startsWith("/")&&!s.startsWith("//")).map((s:string)=>s.startsWith("/sellz/demo/")?import.meta.env.BASE_URL+s.slice(1):s.startsWith("/")?"https://www.zaylist.com"+s:s);}catch{}
  return {id:String(r.id),family:"sellz",source:"snapshot",title:r.title,description:r.description,type:"",category:r.category||"",condition:r.condition||"",cents:r.price_cents,neighborhood:r.neighborhood||"",photos:images,status:r.status||"snapshot",mine:false,saved:false,createdAt:r.created_at,publicLocation:null};
}
export async function resizePhoto(file:File):Promise<string>{
  if(!file.type.startsWith("image/") || file.size>20*1024*1024)throw Error("Choose an image smaller than 20 MB.");
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=url;await img.decode();
    const canvas=document.createElement("canvas"),factor=Math.min(1,960/Math.max(img.width,img.height));
    canvas.width=Math.max(1,Math.round(img.width*factor));canvas.height=Math.max(1,Math.round(img.height*factor));
    const ctx=canvas.getContext("2d");if(!ctx)throw Error("Could not prepare this photo.");
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    let data=canvas.toDataURL("image/jpeg",0.78);
    if(data.length>148000)data=canvas.toDataURL("image/jpeg",0.5);
    if(data.length>148000){const small=document.createElement("canvas");small.width=Math.max(1,Math.round(canvas.width*.6));small.height=Math.max(1,Math.round(canvas.height*.6));small.getContext("2d")?.drawImage(canvas,0,0,small.width,small.height);data=small.toDataURL("image/jpeg",.65);}
    if(data.length>148000)throw Error("This photo is too large. Choose a smaller image.");
    return data;
  }finally{URL.revokeObjectURL(url);}
}

export type MarketHit = {id:string;family:Family;title:string;neighborhood:string};
let dockTarget:MarketTarget|null=null;
export function focusMarket(target:MarketTarget) {
  dockTarget=target;
  window.dispatchEvent(new Event("market-focus"));
}
export function takeMarketFocus() {
  const target=dockTarget;
  dockTarget=null;
  return target;
}
