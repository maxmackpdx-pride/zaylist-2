// Verify the calendar date without storing it. Compare in Portland for every client.
export function eligibleBirthDate(value,at=Date.now()) {
  if(typeof value!=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const birthday=new Date(value+"T12:00:00Z");
  if(!Number.isFinite(birthday.getTime()) || birthday.toISOString().slice(0,10)!==value)return false;
  const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(at));
  const date=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  const cutoff=String(Number(date.year)-18)+"-"+date.month+"-"+date.day;
  return value>= "0001-01-01" && value<=cutoff;
}
