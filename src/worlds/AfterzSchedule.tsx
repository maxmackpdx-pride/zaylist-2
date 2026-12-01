import {useEffect,useState} from "react";
import {useStore,type Nav} from "../store";
import {api,type EventRow} from "../api";
import DrawerCollection from "../components/DrawerCollection";
import {DrawerMiniCard} from "../components/board/DrawerMiniCard";

function ScheduledCard({id,nav}:{id:number;nav:Nav}){
  const [event,setEvent]=useState<EventRow|null>(null),[failed,fail]=useState(false);
  useEffect(()=>{
    let current=true;
    api.event(id).then(row=>{if(current)setEvent(row);}).catch(()=>{if(current)fail(true);});
    return ()=>{current=false;};
  },[id]);
  if(failed)return <p className="wz-empty">This event is unavailable.</p>;
  if(!event)return <p role="status">Loading event…</p>;
  return <DrawerMiniCard event={event} now={Date.now()} onOpen={()=>nav.openEvent(id)}/>;
}
export default function AfterzSchedule({nav}:{nav:Nav}){
  const {rsvps}=useStore();
  return <DrawerCollection title="Your RSVPs" rows={[...rsvps]} render={id=><ScheduledCard key={id} id={id} nav={nav}/>}/>;
}
