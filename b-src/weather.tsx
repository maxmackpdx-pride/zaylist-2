import {useEffect, useState} from "react";
import {createRoot, type Root} from "react-dom/client";

type Location = {lat: number; lng: number};
type Destination = Location & {id: string; name: string};
type Listing = Location & {id: string | number; is_public: boolean; is_private: boolean; is_house_party?: boolean};
type Outlook = {
  current: {temperature_2m: number; weather_code: number; time: string};
  daily: {time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; weather_code: number[]};
};
type Target = {date: string; home: boolean; portland: boolean; eventId?: string; spot?: string};
type Reading = {temperature: number; high: number; low: number; code: number};
type WeatherAPI = {event: typeof eventLine; refresh: typeof refresh};

declare global {
  interface Window {
    ZLWeather: WeatherAPI;
    ForecastLine: WeatherAPI;
  }
}

const zone = "America/Los_Angeles";
const pacificDate = new Intl.DateTimeFormat("sv-SE", {timeZone: zone});
const portland = {lat: 45.52, lng: -122.68};
const ttl = 15 * 60 * 1000;
const cache = new Map<string, {until: number; request: Promise<Outlook>}>();
const catalogs = new Map<string, Promise<unknown>>();

function catalog<T>(name: string): Promise<T> {
  let task = catalogs.get(name);
  if (!task) {
    task = fetch("../data/" + name + ".json").then(response => {
      if (!response.ok) throw Error("Catalogue unavailable");
      return response.json();
    }).catch(() => {
      catalogs.delete(name);
      return null;
    });
    catalogs.set(name, task);
  }
  return task as Promise<T>;
}

async function locationFor({eventId, home, spot, portland: local}: Target): Promise<Location | undefined> {
  if (home) return portland;
  if (spot) {
    if (spot === "Trillium Lake") return {lat: 45.27, lng: -121.74};
    const data = await catalog<{featured: Destination[]; directory: Destination[]}>("destinations");
    const places = [...(data?.featured || []), ...(data?.directory || [])];
    if (spot === "Timberline Trail") return places.find(p => p.id === "winter-timberline");
    return places.find(p => p.name === spot || p.id === spot);
  }
  const events = await catalog<Listing[]>("events");
  const listing = events?.find(e => String(e.id) === eventId && e.is_public && !e.is_private && !e.is_house_party);
  if (listing && Number.isFinite(listing.lat) && Number.isFinite(listing.lng)) return listing;
  return local ? portland : undefined;
}

function forecast({lat, lng}: Location) {
  const key = lat.toFixed(2) + "," + lng.toFixed(2);
  const previous = cache.get(key);
  if (previous && previous.until > Date.now()) return previous.request;
  const query = new URLSearchParams({
    latitude: lat.toFixed(2), longitude: lng.toFixed(2), timezone: zone,
    current: "temperature_2m,weather_code", temperature_unit: "fahrenheit",
    daily: "weather_code,temperature_2m_max,temperature_2m_min", forecast_days: "16"
  });
  const request: Promise<Outlook> = fetch("https://api.open-meteo.com/v1/forecast?" + query,
    {referrerPolicy: "no-referrer", signal: AbortSignal.timeout(9000)})
    .then(response => {
      if (!response.ok) throw Error("Forecast unavailable");
      return response.json();
    }).catch(error => {
      cache.delete(key);
      throw error;
    });
  cache.set(key, {until: Date.now() + ttl, request});
  return request;
}

function condition(code: number) {
  if (code <= 3) return ["Clear", "Mostly clear", "Partly cloudy", "Overcast"][code];
  if (code < 50) return "Fog";
  if ([56, 57, 66, 67].includes(code)) return "Freezing rain";
  if (code < 60) return "Drizzle";
  if (code < 70) return "Rain";
  if (code < 80) return "Snow";
  if (code < 85) return "Showers";
  if (code < 90) return "Snow showers";
  return "Thunderstorms";
}

async function readForecast(target: Target): Promise<Reading | null> {
  const place = await locationFor(target);
  if (!place || !Number.isFinite(place.lat) || !Number.isFinite(place.lng)) return null;
  const {current, daily} = await forecast(place);
  const i = daily.time.indexOf(target.date);
  const high = daily.temperature_2m_max[i], low = daily.temperature_2m_min[i];
  const code = target.home ? current.weather_code : daily.weather_code[i];
  if (![high, low, code].every(Number.isFinite) ||
      (target.home && (!Number.isFinite(current.temperature_2m) || !current.time.startsWith(target.date)))) return null;
  return {high, low, code, temperature: current?.temperature_2m};
}

const degree = (value: number) => Math.round(value) + "°";
function Weather({target}: {target: Target}) {
  const [data, setData] = useState<Reading | null>();
  useEffect(() => {
    let active = true;
    readForecast(target).then(
      reading => { if (active) setData(reading); },
      () => { if (active) setData(null); },
    );
    return () => { active = false; };
  }, [target]);
  if (!data) return target.home && data === null ? <>Portland · Weather unavailable</> : null;
  return <>
    <strong>{target.home ? "Portland · " + degree(data.temperature) + "F" : "Forecast"}</strong>
    <span>{condition(data.code) + " · H " + degree(data.high) + "  L " + degree(data.low)}</span>
    <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>
  </>;
}

// The drawer still creates and moves HTML card fragments. Keep the root alive
// across DOM moves, and release it when the card actually leaves the page.
class LocalForecast extends HTMLElement {
  private root?: Root;
  static observedAttributes = ["today", "data-date", "data-event", "data-spot", "portland"];
  connectedCallback() { this.update(); }
  attributeChangedCallback() { if (this.isConnected) this.update(); }
  disconnectedCallback() {
    queueMicrotask(() => {
      if (this.isConnected) return;
      this.root?.unmount();
      this.root = undefined;
    });
  }
  update() {
    const home = this.hasAttribute("today");
    const today = pacificDate.format(new Date());
    const date = home ? today : this.dataset.date || "";
    const days = (Date.parse(date) - Date.parse(today)) / 86400000;
    if (!(days >= 0 && days < 16)) {
      this.root?.render(null);
      return;
    }
    const target = {home, date, portland: this.hasAttribute("portland"), eventId: this.dataset.event, spot: this.dataset.spot};
    this.root ??= createRoot(this);
    this.root.render(<Weather key={JSON.stringify(target)} target={target}/>);
  }
}

function refresh() {
  if (!document.hidden) document.querySelectorAll<LocalForecast>("local-forecast").forEach(line => line.update());
}

function eventLine(start: Date | string, id: string | number, address = "", spot = "") {
  if (!start) return "";
  const line = document.createElement("local-forecast");
  // Demo Date objects carry venue wall time even when the viewer travels.
  line.dataset.date = start instanceof Date ? start.toLocaleDateString("sv-SE") : start.slice(0, 10);
  line.dataset.event = String(id);
  if (spot) line.dataset.spot = spot;
  if (/\bPortland\b|\b972\d\d\b/i.test(address) || ["locker","ruff"].includes(String(id))) {
    line.setAttribute("portland", "");
  }
  return line.outerHTML;
}

export function installWeather() {
  if (window.ZLWeather) return;
  window.ZLWeather = {event: eventLine, refresh};
  window.ForecastLine = window.ZLWeather;
  customElements.define("local-forecast", LocalForecast);
  window.setInterval(refresh, ttl);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);
}
