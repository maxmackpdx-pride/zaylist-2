import type { ReactNode } from "react";
import { openAccount, useAccount } from "../you/account";

const entries = {
  afterz: { title: "Where’s the afterparty?", rule: "9 PM – 6 AM · Pacific", detail: "Request a spot. The host shares the meeting point when you’re in." },
  ridez: { title: "Where to?", rule: "Community rides", detail: "Find a seat to the event or offer someone a ride home." },
  zaydark: { title: "How do you want to show up?", rule: "Private · 18+", detail: "Choose your presence, set a radius and decide who can see you." },
};

export function RoomEntry({room, label}: {room: keyof typeof entries; label: string}) {
  const entry = entries[room];
  return <section className="room-entry" data-room={room}>
    <div className="room-entry-copy">
      <p className="room-entry-rule">{entry.rule}</p>
      <h2>{entry.title}</h2>
      <p className="room-entry-detail">{entry.detail}</p>
      <button type="button" className="btn-word" onClick={openAccount}>{label}<span aria-hidden="true">↗</span></button>
    </div>
  </section>;
}

export function MemberDoor({children, label = "Sign in to continue", room}: {
  children: ReactNode; label?: string; room?: keyof typeof entries;
}) {
  const account = useAccount();
  if (account === undefined) return <p role="status">Checking membership…</p>;
  if (account) return <>{children}</>;
  return room ? <RoomEntry room={room} label={label}/> : <button className="btn-word" onClick={openAccount}>{label}</button>;
}
