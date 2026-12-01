// The event face from the live map drawer's DrawerMiniCard.
import type { CSSProperties } from "react";
import type { EventRow } from "../../api";
import { EventArtwork } from "../EventArtwork";
import { eventStatus } from "../../shared/eventCountdown";
import { eventDayCode } from "../../worlds/Placez";

export function DrawerMiniCard({event, now, onOpen}: {
  event: EventRow;
  now: number;
  onOpen: (row: EventRow, opener: HTMLElement) => void;
}) {
  return (
    <article className="drawer-mini" data-card-size="small" data-card-category="eventz"
      style={{"--c": "var(--day-" + eventDayCode(event.date_start).toLowerCase() + ", var(--cyan))"} as CSSProperties}>
      <div className="drawer-mini__art" aria-hidden="true"><EventArtwork small event={event}/></div>
      <button type="button" id={"placez-mini-"+event.id} className="drawer-mini__open"
        aria-label={"Open "+event.title} onClick={e => onOpen(event, e.currentTarget)}>
        <span className="drawer-mini__meta">
          <span className="drawer-mini__title">{event.title}</span>
          <span className="drawer-mini__count">{eventStatus(event,now)}</span>
        </span>
      </button>
    </article>
  );
}
