import type {WaypointId} from "../components/livingMapWaypointMarkup";
export interface MapEvent {id:string; title:string; startAt:string; poster?:string; timeLabel:string; accent?:string}
export type BoardFamily = "house"|"gig"|"mizzed"|"giftz"|"sellz";
export type MapLayer = "Places"|"Events"|"Resources"|"Mizzed"|"Gigz"|"Giftz"|"Sellz"|"Hoüz";
export interface RideMarker {seatsLeft:number;departsAt:number|null;mySeat:boolean;acceptedCount:number|null;expires:number}
export interface Entity {
  id:string; name:string; mode:"mapz"|"outzide"|"houz"|"ridez"; category:string;
  coordinates:[number,number]; accent:string; events:MapEvent[]; logo?:string;
  ride?:RideMarker; waypoint:WaypointId; layer?:MapLayer;
  target:{kind:"ride"|"place"|"event"|"destination"|"resource"|BoardFamily; id:number|string};
}
