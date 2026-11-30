import { useEffect, useRef, useState, type CSSProperties } from "react";
import { EventArtwork } from "../components/EventArtwork";
import { downloadScheduleStory } from "./ScheduleStory";
import { calendarLabel, dayTokens, mondayOf, packDay, shiftDay, todayPacific, weekLabel, type ScheduleItem } from "./scheduleDates";
import "./schedule.css";

export default function ScheduleWeek({ items, open, toast }: {
  items: ScheduleItem[]; open: (item: ScheduleItem) => void; toast: (message: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const [exporting, setExporting] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const today = todayPacific();
  const week = selected ?? mondayOf(items.find(item => item.endMs >= Date.now())?.day ?? today);
  const nextWeek = shiftDay(week, 7);
  const entries = items.filter(item => item.day >= week && item.day < nextWeek);
  const hourPx = compact ? 58 : 74;
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = shiftDay(week, i);
    const matches = entries.filter(item => item.day === date);
    return {date, matches, ...packDay(matches, (44 + 8) * 60 / hourPx)};
  });
  const blocks = days.flatMap(day => day.blocks);
  const first = Math.floor(Math.min(10 * 60, ...blocks.map(b => b.start)) / 60);
  const last = Math.ceil(Math.max(24 * 60, ...blocks.map(b => b.end)) / 60);
  const hours = Array.from({ length: last - first }, (_, i) => i + first);
  const hasUntimed = entries.some(item => item.start === null);
  const firstPlan = entries.find(item => item.endMs >= Date.now()) ?? entries[0];
  const firstKey = firstPlan?.key;
  useEffect(() => {
    if (firstPlan) focusDay(days.findIndex(day => day.date === firstPlan.day));
  }, [week, firstKey, compact]);
  function focusDay(index: number) {
    const el = scroller.current;
    const column = el?.querySelector<HTMLElement>('[data-day-index="' + index + '"]');
    if (!el || !column) return;
    el.scrollLeft = column.offsetLeft - 50;
    const firstBlock = days[index].blocks[0];
    el.scrollTop = firstBlock && !days[index].matches.some(item => item.start === null)
      ? Math.max(0, (firstBlock.start / 60 - first) * hourPx - 12) : 0;
  }
  async function exportWeek() {
    if (exporting || !entries.length) return;
    setExporting(true);
    try {
      await downloadScheduleStory(week, entries);
      toast("Schedule PNG ready for Stories.");
    } catch { toast("Couldn’t export your schedule. Try again."); }
    finally { setExporting(false); }
  }
  return <section className="schedule-week" aria-label="Weekly calendar">
    <nav className="schedule-period" aria-label="Schedule week">
      <button className="you-icon-btn" aria-label="Previous week" onClick={() => setSelected(shiftDay(week, -7))}>‹</button>
      <strong aria-live="polite">{weekLabel(week)}</strong>
      <button className="you-icon-btn" aria-label="Next week" onClick={() => setSelected(nextWeek)}>›</button>
      <button className="btn-word" onClick={() => { setSelected(mondayOf(today)); requestAnimationFrame(() => focusDay((new Date(today + "T12:00:00Z").getUTCDay() + 6) % 7)); }}>This week</button>
    </nav>
    {entries.length > 0 && <div className="schedule-days" role="group" aria-label="Days this week">{days.map((day, i) =>
      <button key={day.date} type="button" className="schedule-day-btn" aria-label={calendarLabel(day.date) + ", " + day.matches.length + " plans"}
        aria-current={day.date === today ? "date" : undefined}
        style={{ "--day": "var(--" + dayTokens[i] + ")" } as CSSProperties} onClick={() => focusDay(i)}>
        <span>{calendarLabel(day.date).slice(0, 1)}</span>{Number(day.date.slice(-2))}
      </button>)}</div>}
    {entries.length > 0 && <div className="schedule-tools">
      <button className="btn-word" aria-pressed={compact} onClick={() => setCompact(!compact)}>Compact view</button>
      <button className="btn-word" disabled={exporting} onClick={exportWeek}>{exporting ? "Exporting…" : "Export to Stories"}</button>
    </div>}
    {entries.length === 0 && <p className="you-hint">No plans this week.</p>}
    {entries.length > 0 && <div className="schedule-grid" ref={scroller} tabIndex={0} aria-label="Weekly timeline, Pacific time"
      style={{ "--hour": hourPx + "px" } as CSSProperties}>
      <div className="schedule-axis">
        <div className="schedule-col-head">PT</div>
        {hasUntimed && <div className="schedule-day-plan-label">Day plan</div>}
        {hours.map(h => <div className="schedule-hour" key={h}>{h % 12 || 12}{h % 24 < 12 ? "a" : "p"}</div>)}
      </div>
      {days.map((day, i) => <div key={day.date} className="schedule-col" data-day-index={i}
        style={{ width: Math.max(compact ? 124 : 155, day.lanes * (compact ? 122 : 145)) + "px", "--day": "var(--" + dayTokens[i] + ")" } as CSSProperties}>
        <h3 className="schedule-col-head">{calendarLabel(day.date)}</h3>
        {hasUntimed && <div className="schedule-untimed">{day.matches.filter(item => item.start === null).map(item =>
          <button key={item.key} className="btn-word" onClick={() => open(item)}>{item.title}</button>)}</div>}
        <div className="schedule-hours" style={{ height: hours.length * hourPx }}>
          {day.blocks.map(({item,start,end,lane}) => <button className="schedule-block" key={item.key} onClick={() => open(item)}
            aria-label={item.title + ", " + item.time} style={{
              top: (start / 60 - first) * hourPx, height: (end - start) / 60 * hourPx - 8,
              left: 'calc(' + lane / day.lanes * 100 + '% + 4px)', width: 'calc(' + 100 / day.lanes + '% - 8px)',
            }}>
            {item.event && <EventArtwork event={item.event} small className="schedule-block-art"/>}
            <span>{item.time}</span><b>{item.title}</b>
          </button>)}
        </div>
      </div>)}
    </div>}
  </section>;
}
