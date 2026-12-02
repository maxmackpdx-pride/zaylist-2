import {useEffect, useState} from "react";
import {accountRequest, useAccount} from "../you/account";

type Spot = {id:number;state:string};

export default function EventPassLink({eventId,openPass}:{eventId:number;openPass:(id:number)=>void}) {
  const account = useAccount();
  const [spot, setSpot] = useState<Spot|null>(null);
  useEffect(()=>{
    setSpot(null);
    if (import.meta.env.VITE_PREVIEW || !account || eventId <= 0) return;
    let active = true;
    accountRequest<{spot:Spot|null}>(`/api/passes/events/${eventId}/mine`)
      .then(result=>{if(active)setSpot(result.spot);})
      .catch(()=>{if(active)setSpot(null);});
    return ()=>{active=false;};
  },[account?.id,eventId]);
  if (!account || !spot) return null;
  return <button type="button" className="btn-word" onClick={()=>openPass(spot.id)}>
    {spot.state==="pending" ? "View your invitation" : "Open your guest pass"}
  </button>;
}
