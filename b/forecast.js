(() => {
  const zone = "America/Los_Angeles";
  const today = () => new Intl.DateTimeFormat("sv-SE", {timeZone: zone}).format(new Date());
  const portland = {lat:45.52, lng:-122.68};
  const cache = new Map();
  const ttl = 15 * 60 * 1000;
  const catalogs = new Map();

  function catalog(name) {
    if (!catalogs.has(name)) {
      catalogs.set(name, fetch("../data/" + name + ".json")
        .then(response => response.json()).catch(() => {
          catalogs.delete(name);
          return null;
        }));
    }
    return catalogs.get(name);
  }

  async function locationFor(line) {
    if (line.hasAttribute("today")) return portland;
    if (line.dataset.spot) {
      if (line.dataset.spot === "Trillium Lake") return {lat:45.27, lng:-121.74};
      const data = await catalog("destinations");
      const places = [...(data?.featured || []), ...(data?.directory || [])];
      if (line.dataset.spot === "Timberline Trail") return places.find(p => p.id === "winter-timberline");
      return places.find(p => p.name === line.dataset.spot || p.id === line.dataset.spot);
    }
    const events = await catalog("events");
    const event = events?.find(e => String(e.id) === line.dataset.event && e.is_public && !e.is_private);
    if (Number.isFinite(event?.lat) && Number.isFinite(event.lng)) return event;
    if (line.hasAttribute("portland")) return portland;
  }

  function forecast({lat, lng}) {
    const key = lat.toFixed(2) + "," + lng.toFixed(2);
    const previous = cache.get(key);
    if (previous && previous.until > Date.now()) return previous.request;
    const query = new URLSearchParams({
      latitude:lat.toFixed(2), longitude:lng.toFixed(2), timezone:zone,
      current:"temperature_2m,weather_code", temperature_unit:"fahrenheit",
      daily:"weather_code,temperature_2m_max,temperature_2m_min", forecast_days:"16"
    });
    const request = fetch("https://api.open-meteo.com/v1/forecast?" + query,
      {referrerPolicy:"no-referrer", signal:AbortSignal.timeout(9000)})
      .then(response => {
        if (!response.ok) throw Error("Forecast unavailable");
        return response.json();
      }).catch(error => {
        cache.delete(key);
        throw error;
      });
    cache.set(key, {until:Date.now()+ttl, request});
    return request;
  }

  function condition(code) {
    if (code <= 3) return ["Clear","Mostly clear","Partly cloudy","Overcast"][code];
    if (code < 50) return "Fog";
    if ([56,57,66,67].includes(code)) return "Freezing rain";
    if (code < 60) return "Drizzle";
    if (code < 70) return "Rain";
    if (code < 80) return "Snow";
    if (code < 85) return "Showers";
    if (code < 90) return "Snow showers";
    return "Thunderstorms";
  }

  const degree = value => Math.round(value) + "°";
  class LocalForecast extends HTMLElement {
    connectedCallback() {
      this.update();
    }
    async update() {
      const home = this.hasAttribute("today");
      const date = home ? today() : this.dataset.date;
      const days = (Date.parse(date) - Date.parse(today())) / 86400000;
      if (!(days >= 0 && days < 16)) {
        this.replaceChildren();
        return;
      }
      try {
        const place = await locationFor(this);
        if (!Number.isFinite(place?.lat) || !Number.isFinite(place.lng)) return;
        const {current, daily} = await forecast(place);
        const i = daily.time.indexOf(date);
        const high = daily.temperature_2m_max[i], low = daily.temperature_2m_min[i];
        const code = home ? current.weather_code : daily.weather_code[i];
        if (![high,low,code].every(Number.isFinite) ||
            (home && (!Number.isFinite(current.temperature_2m) || !current.time.startsWith(date)))) throw Error();
        const title = document.createElement("strong");
        title.textContent = home ? "Portland · " + degree(current.temperature_2m) + "F" : "Forecast";
        const source = document.createElement("a");
        source.href = "https://open-meteo.com/";
        source.target = "_blank";
        source.rel = "noreferrer";
        source.textContent = "Open-Meteo";
        const details = document.createElement("span");
        details.textContent = condition(code) + " · H " + degree(high) + "  L " + degree(low);
        this.replaceChildren(title, details, source);
      } catch {
        this.textContent = home ? "Portland · Weather unavailable" : "";
      }
    }
  }
  customElements.define("local-forecast", LocalForecast);
  function refresh() {
    if (!document.hidden) document.querySelectorAll("local-forecast").forEach(line => line.update());
  }
  setInterval(refresh, ttl);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);

  window.ForecastLine = {
    event(start, id, address, spot) {
      if (!start) return "";
      const line = document.createElement("local-forecast");
      // Demo dates are venue wall times, even when the viewer travels.
      line.dataset.date = start instanceof Date ? start.toLocaleDateString("sv-SE") : start.slice(0,10);
      line.dataset.event = id;
      if (spot) line.dataset.spot = spot;
      if (/\bPortland\b|\b972\d\d\b/i.test(address) || ["locker","ruff"].includes(id)) {
        line.setAttribute("portland","");
      }
      return line.outerHTML;
    }
  };
})();
