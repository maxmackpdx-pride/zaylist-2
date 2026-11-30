import {destinationAccess} from "./destinationAccess.js";
// Port of pdx-pride-guide/server/outzWinter.ts's NWS point-to-forecast lookup.
// Only a destination from our public catalog can select coordinates or links.
const NWS = "https://api.weather.gov";
const MINUTE = 60000;

export function createConditionsService({ lookup, fetcher = fetch, clock = Date.now }) {
  const cache = new Map();
  const inFlight = new Map();

  async function fromNws(place) {
    const signal = AbortSignal.timeout(6000);
    const headers = { "User-Agent": "Zaylist Outzide (+https://www.zaylist.com)", Accept: "application/geo+json" };
    async function load(url) {
      if (new URL(url).origin !== NWS) throw Error("Unavailable");
      const response = await fetcher(url, { headers, signal, redirect: "error" });
      if (!response.ok) throw Error("Unavailable");
      return (await response.json()).properties;
    }
    const point = await load(NWS + "/points/" + place.lat.toFixed(4) + "," + place.lng.toFixed(4));
    const forecast = await load(point.forecast);
    const now = clock();
    const period = forecast.periods?.find(p => Date.parse(p.startTime) <= now && now < Date.parse(p.endTime));
    const updated = Date.parse(forecast.updateTime || forecast.updated);
    if (!period || !Number.isFinite(updated) || updated > now + MINUTE * 5 || now - updated > 24 * 60 * MINUTE) throw Error("Unavailable");
    const temperature = Number.isFinite(period.temperature) && ["C", "F"].includes(period.temperatureUnit)
      ? period.temperature + "°" + period.temperatureUnit : null;
    return {weather: [temperature, period.shortForecast].filter(Boolean).join(" · ") || null,
      wind: [period.windDirection, period.windSpeed].filter(Boolean).join(" ") || null,
      updatedAt: new Date(updated).toISOString(), validUntil: period.endTime, forecastUrl: point.forecast};
  }
  return async function conditions(id) {
    const place = lookup(id);
    if (!place) return null;
    const old = cache.get(id);
    if (old && old.expires > clock()) return old.value;
    if (inFlight.has(id)) return inFlight.get(id);
    const empty = {weather:null, wind:null, access:null, officialUrl:place.officialUrl, forecastUrl:null, updatedAt:null};
    const promise = (async () => {
      try {
        const [forecast, access] = await Promise.all([fromNws(place).catch(()=>null), destinationAccess(place,fetcher).catch(()=>null)]);
        const value = {...empty, ...forecast, ...access};
        const life = forecast || access ? 5 * MINUTE : MINUTE;
        cache.set(id, {value, expires:Math.min(forecast ? Date.parse(forecast.validUntil) : Infinity, clock() + life)});
        return value;
      } catch {
        cache.set(id, {value:empty, expires:clock() + MINUTE});
        return empty;
      } finally { inFlight.delete(id); }
    })();
    inFlight.set(id, promise);
    return promise;
  };
}

export function mountDestinationConditions(app, placeById) {
  const conditions = createConditionsService({lookup: id => placeById.get(id)});
  app.get("/api/destination/:id/conditions", async (req, res) => {
    const result = await conditions(req.params.id);
    if (!result) return res.status(404).json({error:"Destination not found"});
    res.json(result);
  });
}
