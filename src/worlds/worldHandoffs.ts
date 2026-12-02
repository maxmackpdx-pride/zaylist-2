import type {Nav} from "../store";
import type {EventRow} from "../api";
let ride:string|null=null,after:EventRow|null=null;
export function rideTo(nav:Nav,destination:string){ride=destination;nav.goWorld("ridez");window.dispatchEvent(new Event("ridez-destination"));}
export function takeRideDestination(){const dest=ride;ride=null;return dest;}
export function hostAfter(nav:Nav,event:EventRow){after=event;nav.goWorld("afterz");window.dispatchEvent(new Event("afterz-event"));}
export function takeAfterEvent(){const event=after;after=null;return event;}
