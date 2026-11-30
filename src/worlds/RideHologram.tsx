import type {RideMarker} from "../mapz/types";
import "./ride-hologram.css";

type Props={seats:number;ride?:RideMarker;now?:number;grouped?:boolean};
export function RideHologram({seats,ride,now=Date.now(),grouped=false}:Props) {
  const minutes=ride?.departsAt?Math.ceil((ride.departsAt-now)/60000):null;
  const departure=minutes===null?"":minutes>0?"Leaves in "+minutes+" min":"Scheduled "+new Date(ride!.departsAt!).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
  const status=ride?.mySeat?"Seat confirmed":ride?.acceptedCount?ride.acceptedCount+" joined":"";
  return <span className="ride-holo">
    <span className="ride-seat">{grouped?"••":seats}</span>
    <span className="ride-car" aria-hidden="true"><i/><b/><em/><em/></span>
    {grouped?<small>Choose ride</small>:<>
      {!ride && <small>{seats===1?"Seat open":seats>0?"Seats open":"Ride filled"}</small>}
      {status && <small>{status}</small>}{departure && <small>{departure}</small>}
    </>}
  </span>;
}
