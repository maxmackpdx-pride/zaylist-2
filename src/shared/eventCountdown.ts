import { useEffect, useState } from "react";
import { parsePacificDateTime } from "./pacific";
import type { EventRow } from "../api";

// Production shared/drawerTop.ts, used by its TonightEventCard and holograms.
export function formatCardCountdown(remainingMs: number): string {
  const minutes = Math.max(0, Math.ceil(remainingMs / 60_000));
  const hours = Math.floor(minutes / 60);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
  return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

export function eventStatus(event: Pick<EventRow, "date_start" | "date_end">, now: number) {
  const start = parsePacificDateTime(event.date_start);
  if (start === null) return null;
  if (now < start) return `Starts in ${formatCardCountdown(start - now)}`;
  const end = parsePacificDateTime(event.date_end);
  return end !== null && now < end ? "On now" : null;
}

// One clock per visible list, following the original 30-second cadence.
export function useEventClock(active = true) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!active) return;
    const refresh = () => setNow(Date.now());
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [active]);
  return now;
}
