import {Activity, useState, type ReactNode} from "react";

// Activity retains each visited drawer's local controls and DOM, disconnecting
// its subscriptions and removing it from navigation while another room is open.
export default function RoomDrawers({room, render}: {
  room: string | null;
  render: (room: string) => ReactNode;
}) {
  const [visited,setVisited]=useState<string[]>([]);
  if(room && !visited.includes(room))setVisited([...visited,room]);
  return visited.map(key=>
    <Activity key={key} mode={room===key?"visible":"hidden"}>
      <section data-room-drawer={key}>{render(key)}</section>
    </Activity>
  );
}
