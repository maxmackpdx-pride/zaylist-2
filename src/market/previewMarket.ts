// The public demo has one local member. Sample listings and messages stay on this device.
import {changePreviewMessage, setPreviewRoom} from "../inbox/previewRooms";
import {hasDemoMember,openAccount} from "../you/account";
import {changed,type Family,type Listing} from "./data";

const storageKey="zaylist:glitz-demo:1";
const day=86400000;
const base=import.meta.env.BASE_URL;
const empty:Listing={id:"",family:"giftz",title:"",description:"",type:"GIFT",source:"sandbox",category:"",condition:"",cents:null,neighborhood:"Inner SE",photos:[],status:"open",mine:false,saved:false,createdAt:"",publicLocation:null};
const seeds:Listing[]=[
  {...empty,id:"studio-print",family:"artitz",type:"",title:"Portland after midnight",artist:"Rose City Press",artistHandle:"rosecitypress",category:"Print & zine",description:"An artist-made selection of independent Portland prints and zines. Pick up at a market or ask about a commission.",photos:[base+"sellz/demo/queer-zines.webp"]},
  {...empty,id:"gift-zines",title:"Queer zine bundle",category:"Books & art",description:"A bundle of Portland zines for one reader. We can meet at a public spot.",photos:[base+"sellz/demo/queer-zines.webp"]},
  {...empty,id:"gift-iso",type:"ISO",title:"Looking for a winter coat",category:"Clothing",description:"A warm coat in size L would help for the cold months.",neighborhood:"North Portland"},
];
type State={rows:Listing[]; following:Partial<Record<Family,boolean>>};
function read():State {return JSON.parse(localStorage.getItem(storageKey)||'{"rows":[],"following":{}}');}
function requireMember(){if(!hasDemoMember()){openAccount();throw Error("Enter your demo profile to continue.");}}
function save(state:State){localStorage.setItem(storageKey,JSON.stringify(state));changed();}
export function demoListings(family:Family,baked:Listing[]=[]){
  const state=read();
  const byId=new Map<string,Listing>();
  for(const row of [...seeds,...baked.map(l=>({...l,source:"sandbox" as const,status:"open"})),...state.rows])if(row.family===family)byId.set(row.id,row);
  return [...byId.values()].filter(l=>l.status!=="removed").map(l=>{
    if(!hasDemoMember())l={...l,mine:false,saved:false,holdsGift:false,queuePosition:null,selected:false,offered:false,offers:undefined,handoff:undefined,holdUntil:null,holdOfferId:null,received:undefined,offerCount:undefined};
    if(l.holdsGift && Date.parse(l.holdUntil||"")<=Date.now()) return {...l,holdsGift:false,holdUntil:null,offered:false,queuePosition:null};
    return l.status==="open" && l.expiresAt && Date.parse(l.expiresAt)<=Date.now()?{...l,status:"expired"}:l;
  });
}
export function demoFollow(family:Family,enabled?:boolean){const state=read();if(enabled!==undefined){requireMember();state.following[family]=enabled;save(state);}return hasDemoMember() && !!state.following[family];}
export function writeDemoListing(family:Family,listing:Listing|undefined,values:Partial<Listing>):Listing{
  requireMember();
  const state=read(),id=listing?.id??crypto.randomUUID();
  if(listing && !listing.mine)throw Error("This listing is unavailable.");
  const row:Listing={...empty,...listing,...values,id,family,source:"sandbox",mine:true,createdAt:listing?.createdAt||new Date().toISOString(),expiresAt:family==="artitz"?null:new Date(Date.now()+30*day).toISOString(),
    artist:family==="artitz"?"Your studio":undefined,artistHandle:family==="artitz"?"you":undefined};
  state.rows=[row,...state.rows.filter(l=>l.id!==id || l.family!==family)];save(state);return row;
}
export function demoAction(initial:Listing,action:string,payload:Record<string,unknown>={}){
  requireMember();
  const state=read(),row=demoListings(initial.family,[initial]).find(l=>l.id===initial.id);
  if(!row)throw Error("Listing unavailable.");
  const listing={...row};
  const note=String(payload.note || payload.body || "").trim();
  switch(action){
    case "save":listing.saved=Boolean(payload.saved);break;
    case "report":break;
    case "confirm-receipt":
      if(!listing.selected||listing.mine||listing.family!=="giftz"||listing.type!=="GIFT"||!["gifted","reserved"].includes(listing.status))throw Error("Only the selected recipient can confirm a completed gift.");
      listing.received=true;listing.status="gifted";break;
    case "withdraw":listing.holdsGift=false;listing.offered=false;listing.queuePosition=null;listing.holdUntil=null;break;
    case "offer":
    case "message":{
      if(listing.mine || !note)throw Error("Add a note to the poster.");
      if(action==="offer" && listing.status!=="open")throw Error("This listing is no longer open.");
      if(action==="offer" && listing.family==="giftz" && listing.type==="GIFT" && !listing.offered){
        if(demoListings("giftz").filter(g=>g.holdsGift).length>=3)throw Error("Finish or release one of your three gift holds first.");
        listing.holdsGift=true;listing.holdUntil=new Date(Date.now()+day).toISOString();listing.queuePosition=1;
      }
      if(action==="offer")listing.offered=true;
      const thread="market:"+listing.family+":"+listing.id;
      setPreviewRoom("dm",thread,listing.title,true);
      changePreviewMessage("dm",thread,"send",note);
      break;
    }
    default:
      if(!listing.mine)throw Error("This action is unavailable.");
      if(action==="renew" || action==="reopen"){listing.status="open";listing.expiresAt=new Date(Date.now()+30*day).toISOString();}
      else if(action==="finish") listing.status=listing.family==="sellz"?"sold":listing.type==="ISO"?"found":"gifted";
      else if(action==="reserve")listing.status="reserved";
      else if(action==="remove")listing.status="removed";
      else throw Error("This action is unavailable.");
  }
  state.rows=[listing,...state.rows.filter(l=>l.id!==listing.id || l.family!==listing.family)];save(state);
  return listing;
}
