// The River Brats trip window follows Portland calendar dates, including DST.
const formatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
});
export const beachDay = (date = new Date()) => formatter.format(date);
export const isBeach = id => id === "rooster-rock" || id === "sauvie-island";
export function dayOffset(day, amount) {
  return new Date(Date.parse(day + "T12:00:00Z") + amount * 86400000).toISOString().slice(0, 10);
}
export function tripDays(today = beachDay()) {
  return Array.from({length: 8}, (_, index) => dayOffset(today, index));
}
