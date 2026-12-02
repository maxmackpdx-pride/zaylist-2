import type {WaypointId} from "../components/livingMapWaypointMarkup";
export interface MapEvent {id:string; title:string; startAt:string; poster?:string; timeLabel:string; accent?:string}
export type BoardFamily = "house"|"gig"|"mizzed"|"giftz"|"sellz";
export type MapLayer = "Places"|"Events"|"Resources"|"Mizzed"|"Gigz"|"Giftz"|"Sellz";
export interface Entity {
  id:string; name:string; mode:"mapz"|"outzide"|"houz"; category:string;
  coordinates:[number,number]; accent:string; events:MapEvent[]; logo?:string;
  seeker?: {photo?:string; blurb:string};
  waypoint:WaypointId; layer?:MapLayer;
  target:{kind:"place"|"event"|"destination"|"resource"|BoardFamily; id:number|string};
}
