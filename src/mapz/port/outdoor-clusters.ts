// Presentation port from zaylist-maps, source 80a3886.
import type {Entity} from '../types';
/** Smaller than the production cluster radius at discovery scale. Keep real
 * nearby pins separate; only broad overviews mix activity types. CSS pixels,
 * independent of device pixel ratio. */
export function outdoorClusterRadius(zoom:number,mobile=false){return zoom>=14?0:zoom<7?(mobile?100:84):zoom<8?(mobile?72:60):zoom<10?(mobile?46:40):zoom<12?(mobile?34:30):24;}
/** Deterministic projected-distance clustering. Optional viewport culling keeps
 * offscreen catalog points out of pairwise comparisons and DOM work. */
export function clusterOutdoorPlaces(places:Entity[],project:(coordinates:[number,number])=>{x:number;y:number},zoom:number,selectedId:string|null,mobile=false,viewport?:{width:number;height:number},minimumRadius=0){
 const groups:{kind:string;x:number;y:number;lng:number;lat:number;members:Entity[]}[]=[];
 const radius=Math.max(minimumRadius,outdoorClusterRadius(zoom,mobile)),mixedKinds=zoom<7,overscan=Math.max(100,radius*2);
 for(const place of [...places].sort((a,b)=>a.id.localeCompare(b.id))){
  if(!place.coordinates||!place.coordinates.every(Number.isFinite))continue;const [lng,lat]=place.coordinates,point=project([lng,lat]);
  if(!Number.isFinite(point.x)||!Number.isFinite(point.y)||viewport&&(point.x< -overscan||point.y< -overscan||point.x>viewport.width+overscan||point.y>viewport.height+overscan))continue;
  let nearest:typeof groups[number]|null=null,distance=radius;
  if(place.id!==selectedId&&radius)for(const group of groups){if(group.members[0].id===selectedId||(!mixedKinds&&group.kind!==place.category))continue;const d=Math.hypot(point.x-group.x,point.y-group.y);if(d<distance){nearest=group;distance=d;}}
  if(!nearest)groups.push({kind:place.category,x:point.x,y:point.y,lng,lat,members:[place]});
  else{const n=nearest.members.length;nearest.x=(nearest.x*n+point.x)/(n+1);nearest.y=(nearest.y*n+point.y)/(n+1);nearest.lng=(nearest.lng*n+lng)/(n+1);nearest.lat=(nearest.lat*n+lat)/(n+1);if(nearest.kind!==place.category)nearest.kind='mixed';nearest.members.push(place);}
 }
 return groups;
}
