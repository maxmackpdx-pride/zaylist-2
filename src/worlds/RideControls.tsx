import {useState} from "react";
export function RideSafety(){
  return <aside className="ride-safety"><strong>Before you ride</strong><p>Meet in view of other people, don’t wait alone in a car, check the driver and car match this trip, and share your trip with a trusted contact. Never ride alone with just one stranger if you can help it. Seat limits and group rides exist for a reason. Your safety check-in is armed from the Ridez page.</p></aside>;
}
export interface TipHandles {cash:string;venmo:string;attach:boolean}
export function TipForm({initial,save}:{initial?:TipHandles|null;save:(v:TipHandles)=>Promise<boolean>|boolean}){
  const [done,setDone]=useState(""),[busy,setBusy]=useState(false);
  return <form className="wz rz world-form-stack" onSubmit={async e=>{
    e.preventDefault();if(busy)return;setBusy(true);setDone("");const d=new FormData(e.currentTarget);
    try {setDone(await save({cash:String(d.get("cash")||"").trim(),venmo:String(d.get("venmo")||"").trim(),attach:d.get("attach")==="on"})?"Tip handles saved.":"Couldn’t save handles. Try again.");}
    finally{setBusy(false);}
  }}>
    <label>Payment handles or links<textarea name="cash" className="wz-input" maxLength={500} placeholder="Your handle or payment link" defaultValue={[initial?.cash,initial?.venmo].filter(Boolean).join("\n")}/></label>
    <label className="world-check"><input type="checkbox" name="attach" defaultChecked={!!initial?.attach}/> Attach to my offers</label>
    <p>Only confirmed riders see attached handles when the ride ends.</p><button className="btn-word" disabled={busy}>Save handles</button>{done&&<p role="status">{done}</p>}
  </form>;
}
