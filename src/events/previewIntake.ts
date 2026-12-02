import type {EventRow} from "../api";
export type IntakeKind="submit"|"suggest"|"edit"|"claim"|"promoter"|"join"|"talent";
export type Ticket={id:number;kind:IntakeKind;event:number|null;state:string;payload:Record<string,string>;eventResult?:number;decision?:string};
export type Desk={actions:IntakeKind[];lineup:{handle:string;role:string}[];mine:Ticket[];queue:Ticket[]};
type State={tickets:Ticket[];events:Record<string,EventRow>;host:number[];lineup:Record<string,Desk["lineup"]>;promoter:boolean};
const key="zaylist:demo:event-submissions:1";
function read():State {return JSON.parse(localStorage.getItem(key)||'{"tickets":[],"events":{},"host":[],"lineup":{},"promoter":false}');}
function save(d:State){localStorage.setItem(key,JSON.stringify(d));window.dispatchEvent(new Event("event-catalogue-changed"));}
export function previewCatalogue(rows:EventRow[]){const events=new Map(rows.map(e=>[e.id,e]));for(const e of Object.values(read().events))events.set(e.id,{...events.get(e.id),...e});return [...events.values()].sort((a,b)=>a.date_start.localeCompare(b.date_start));}
export function readDemoIntake(event:number|null,reviewer:boolean):Desk {
  const d=read(),host=event!==null && d.host.includes(event);
  const mine=d.tickets.filter(t=>event===null || t.event===event);
  const actions:IntakeKind[]=event===null?["submit","suggest",...(d.promoter?[]:["promoter" as const])]:host || reviewer?["edit","talent"]:["claim","join"];
  return {actions,lineup:d.lineup[String(event)]||[],mine,queue:mine.filter(t=>t.state==="pending" && (reviewer||host && t.kind==="join"))};
}
export function submitDemoIntake(kind:IntakeKind,event:number|null,payload:Record<string,string>,reviewer:boolean){
  if(!readDemoIntake(event,reviewer).actions.includes(kind))throw Error("This action is unavailable.");
  const d=read(),id=(d.tickets.at(-1)?.id||0)+1;
  d.tickets.push({id,kind,event,state:"pending",payload});save(d);
}
export function reviewDemoIntake(id:number,approve:boolean,reviewer:boolean){
  const d=read(),t=d.tickets.find(t=>t.id===id);
  if(!t || !readDemoIntake(t.event,reviewer).queue.some(r=>r.id===id))throw Error("Request unavailable.");
  if(approve){
    if(["submit","suggest","edit"].includes(t.kind)){
      const event=t.event||1000000000+id;
      const defaults=t.event?{}:{address:null,neighborhood:null,lat:null,lng:null,day_of_week:"",age_requirement:"",event_types:"[]",admission:"",is_public:1,is_house_party:0,poster_image_url:null,ticket_url:null,going:0};
      d.events[event]={...defaults,...d.events[event],...t.payload,id:event} as EventRow;
      t.eventResult=event;
      if(t.kind==="submit")d.host.push(event);
    }else if(t.kind==="claim" && t.event){if(d.host.includes(t.event))throw Error("This event already has a host.");d.host.push(t.event);}
    else if(t.kind==="promoter")d.promoter=true;
    else if(t.event){
      const lineup=d.lineup[t.event]||[],handle=t.payload.handle||"you";
      d.lineup[t.event]=[...lineup.filter(m=>m.handle!==handle),{handle,role:t.payload.role}];
    }
  }
  t.state=approve?"approved":"declined";save(d);
}
