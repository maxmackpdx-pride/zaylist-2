import type { EventRow } from "../api";
import { parsePacificDateTime } from "../shared/pacificTime.js";

const zone = "America/Los_Angeles";
const dateKey = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" });
const clock = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" });
const dayLabel = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
const monthDay = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" });
const dayMs = 86400000;
export const dayTokens = ["violet", "blue", "afterz-yellow", "cyan", "magenta", "acid-green", "orange"];
export const todayPacific = () => dateKey.format(Date.now());
const atNoon = (day: string) => Date.parse(day + "T12:00:00Z");
export const shiftDay = (day: string, n: number) => new Date(atNoon(day) + n * dayMs).toISOString().slice(0, 10);
export const mondayOf = (day: string) => shiftDay(day, -((new Date(atNoon(day)).getUTCDay() + 6) % 7));
export const calendarLabel = (day: string) => dayLabel.format(atNoon(day));
export const weekLabel = (day: string) => monthDay.formatRange(atNoon(day), atNoon(shiftDay(day, 6)));

export interface ScheduleItem {
  key: string;
  title: string;
  place: string;
  day: string;
  time: string;
  start: number | null;
  end: number | null;
  endMs: number;
  event?: EventRow;
  destination?: string;
}

function minutesAt(ms: number) {
  const [hour, minute] = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).format(ms).split(":").map(Number);
  return hour * 60 + minute;
}

export function eventItem(event: EventRow): ScheduleItem | null {
  const ms = parsePacificDateTime(event.date_start);
  if (ms == null) return null;
  const endMs = parsePacificDateTime(event.date_end) ?? ms;
  const day = dateKey.format(ms), start = minutesAt(ms);
  const crossedDays = (atNoon(dateKey.format(endMs)) - atNoon(day)) / dayMs;
  const end = Math.min(24 * 60 + 6 * 60, crossedDays * 1440 + minutesAt(endMs));
  return { key: "event:" + event.id, title: event.title, place: event.venue_name || "", event,
    day, start, end: end > start ? end : start + 60, endMs, time: clock.format(ms) };
}

export interface BeachPlan { id: string; name: string; day: string; start?: string; end?: string }
export function beachItem(plan: BeachPlan): ScheduleItem {
  const startMs = plan.start && parsePacificDateTime(plan.day + "T" + plan.start);
  const endMs = plan.end && parsePacificDateTime(plan.day + "T" + plan.end);
  const start = startMs ? minutesAt(startMs) : null;
  return { key: "beach:" + plan.id + ":" + plan.day, title: plan.name, place: "Beach plan", destination: plan.id, day: plan.day,
    time: startMs ? clock.format(startMs) : "Day plan", start, end: start === null ? null : Math.max(start + 30, endMs ? minutesAt(endMs) : start + 60),
    endMs: endMs || parsePacificDateTime(shiftDay(plan.day, 1) + "T00:00")! };
}

export function byDate(a: ScheduleItem, b: ScheduleItem) {
  return a.day.localeCompare(b.day) || (a.start ?? -1) - (b.start ?? -1) || a.title.localeCompare(b.title);
}

// Production Schedule's leftmost-free-lane rule. Reserve the rendered touch
// target as well as the interval so back-to-back short events stay tappable.
export function packDay(items: ScheduleItem[], minimumMinutes: number) {
  const ends: number[] = [];
  const blocks = items.filter(item => item.start !== null).sort(byDate).map(item => {
    const start = item.start!, end = Math.max(item.end!, start + minimumMinutes);
    const available = ends.findIndex(value => value <= start);
    const lane = available < 0 ? ends.length : available;
    ends[lane] = end;
    return { item, start, end, lane };
  });
  return { blocks, lanes: Math.max(1, ends.length) };
}
