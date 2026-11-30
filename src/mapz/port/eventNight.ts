// zaylist-maps/src/data/eventNight.ts. City nights roll over at 2 AM Pacific.
const formatter = new Intl.DateTimeFormat("en-US", {timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"});
export function eventNight(instant:string | Date) {
  const values = Object.fromEntries(formatter.formatToParts(new Date(instant)).map(p=>[p.type,p.value]));
  const day = new Date(Date.UTC(Number(values.year), Number(values.month)-1, Number(values.day)-(Number(values.hour)<2?1:0)));
  return day.toISOString().slice(0,10);
}
