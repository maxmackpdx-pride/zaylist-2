// Port of the personal 1080 × 1920 schedule export in production Schedule.tsx.
import { calendarLabel, dayTokens, shiftDay, weekLabel, type ScheduleItem } from "./scheduleDates";

export async function downloadScheduleStory(week: string, entries: ScheduleItem[]) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Image export unavailable");
  const style = getComputedStyle(document.documentElement);
  const token = (name: string) => style.getPropertyValue("--" + name).trim();
  const font = token("font-display");
  const text = (value: string, x: number, y: number, size: number, color: string, weight = 700) => {
    ctx.fillStyle = token(color);
    ctx.font = weight + " " + size + "px " + font;
    let shown = value;
    const limit = canvas.width - x - 74;
    if (ctx.measureText(shown).width > limit) {
      while (shown.length && ctx.measureText(shown + "…").width > limit) shown = shown.slice(0, -1);
      shown += "…";
    }
    ctx.fillText(shown, x, y);
  };
  ctx.fillStyle = token("z-black");
  ctx.fillRect(0, 0, 1080, 1920);
  const gradient = ctx.createLinearGradient(0, 0, 1080, 0);
  ["cyan", "acid-yellow", "magenta", "orange"].forEach((color, i) => gradient.addColorStop(i / 3, token(color)));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 16);
  ctx.fillRect(0, 1904, 1080, 16);
  const endYear = shiftDay(week, 6).slice(0, 4);
  const years = week.slice(0, 4) === endYear ? endYear : week.slice(0, 4) + "–" + endYear;
  text("PORTLAND · " + weekLabel(week).toUpperCase() + " · " + years, 74, 118, 34, "cyan");
  text("MY", 70, 250, 150, "ink", 800);
  text("SCHEDULE", 70, 388, 150, "ink", 800);
  text(entries.length + (entries.length === 1 ? " plan this week" : " plans this week"), 74, 452, 30, "ink-dim");
  const dates = Array.from({ length: 7 }, (_, i) => shiftDay(week, i));
  entries.slice(0, 12).forEach((entry, index) => {
    const y = 540 + 103 * index;
    const color = dayTokens[dates.indexOf(entry.day)];
    ctx.fillStyle = token(color);
    ctx.fillRect(74, y - 34, 8, 78);
    text(calendarLabel(entry.day).split(",")[0].toUpperCase() + "  " + entry.time.toUpperCase(), 104, y - 4, 27, color);
    text(entry.title.toUpperCase(), 104, y + 38, 40, "ink", 800);
    text(entry.place, 104, y + 72, 26, "ink-dim", 400);
  });
  if (entries.length > 12) text("+ " + (entries.length - 12) + " MORE ON ZAYLIST", 104, 1788, 30, "acid-yellow");
  text("ZAYLIST", 74, 1824, 40, "ink", 800);
  text("PRIDE IS A PROTEST. TAKE CARE OF EACH OTHER.", 74, 1864, 27, "magenta");
  const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
  if (!png) throw new Error("Image export unavailable");
  const url = URL.createObjectURL(png), link = document.createElement("a");
  link.href = url;
  link.download = "zaylist-schedule-" + week + ".png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
