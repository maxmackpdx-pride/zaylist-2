// Demo B hosts the pinned production renderer in a same-origin frame. The
// frame owns MapLibre and its worker. Demo B owns navigation and catalogue data.
import { parsePacificDateTime } from "./map-event-time.js";

(() => {
  "use strict";
  const release = "v1.0.40-80a3886";
  const versioned = new URL("./map-engine/" + release + "/", import.meta.url);
  const assets = new URL("../", import.meta.url);
  const savedStreets = new URL("maps/portland-streets.webp", assets).href;
  const providers = [
    ["https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json", "© OpenStreetMap contributors · © CARTO"],
    ["https://tiles.openfreemap.org/styles/dark", "© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap"],
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const city = { center: [-122.6757, 45.5241], zoom: 14.2, pitch: 45, bearing: -12 };
  const outdoor = { center: [-122.42, 45.54], zoom: 9, pitch: 35, bearing: 0 };
  const cameras = {
    outzide: outdoor,
    afterz: { ...city, zoom: 13.8 },
    zaydark: { ...city, zoom: 11.5, pitch: 0, bearing: 0 },
    houz: { ...city, zoom: 10.5, pitch: 0, bearing: 0 },
  };
  const modes = { outzide: "outzide", afterz: "afterz", zaydark: "zaydark", houz: "boardz" };
  const empty = [];
  const savedStyle = {
    version: 8,
    sources: {
      portland: {
        type: "image", url: savedStreets,
        coordinates: [[-122.783203125, 45.6140374], [-122.51953125, 45.6140374],
          [-122.51953125, 45.39845], [-122.783203125, 45.39845]],
      },
    },
    layers: [
      { id: "ground", type: "background", paint: { "background-color": "#0b0e12" } },
      { id: "portland-street-sheet", type: "raster", source: "portland" },
    ],
  };
  const savedProvider = {
    style: savedStyle, attribution: "Saved Portland basemap · © OpenStreetMap contributors · OpenFreeMap",
  };
  let providerRequest;
  function loadProvider() {
    return providerRequest ??= (async () => {
      for (const [url, attribution] of providers) {
        try {
          const response = await fetch(url, { signal: AbortSignal.timeout(5500) });
          if (!response.ok) continue;
          const style = await response.json();
          if (style.version !== 8 || !style.sources || !Array.isArray(style.layers)) continue;
          const absolute = value => new URL(value, url).href.replaceAll("%7B", "{").replaceAll("%7D", "}");
          if (typeof style.sprite === "string") style.sprite = absolute(style.sprite);
          if (style.glyphs) style.glyphs = absolute(style.glyphs);
          for (const source of Object.values(style.sources)) {
            if (source.url) source.url = absolute(source.url);
            if (source.tiles) source.tiles = source.tiles.map(absolute);
          }
          style.sources.portland = savedStyle.sources.portland;
          const lines = style.layers.findIndex(layer => layer.type === "line" || layer.type === "symbol");
          style.layers.splice(lines === -1 ? style.layers.length : lines, 0, savedStyle.layers[1]);
          return { style, attribution };
        } catch { /* Try the next production provider. */ }
      }
      providerRequest = undefined;
      return savedProvider;
    })();
  }

  function mount(container, options = {}) {
    const listeners = new Set();
    const frame = document.createElement("iframe");
    frame.className = "demo-map-frame";
    frame.title = options.title || "Interactive Zaylist map";
    frame.allow = "geolocation 'none'; camera 'none'; microphone 'none'";
    frame.style.cssText = "display:block;width:100%;height:100%;border:0";
    let mounted, disposed = false, provider = savedProvider;
    let state = { mode: "mapz", items: empty, holograms: false, terrain: false, ...options.state };
    let snapshot;
    function update(patch) {
      state = { ...state, ...patch };
      const activeProvider = state.mode === "zaydark"
        ? { ...provider, style: { ...provider.style, layers: provider.style.layers.filter(layer => layer.type !== "symbol") } }
        : provider;
      // Preserve provider identity across record updates so they do not reload the style.
      if (snapshot?.mode === state.mode && snapshot.sourceProvider === provider) {
        snapshot = { ...snapshot, ...state };
      } else {
        snapshot = { ...state, provider: activeProvider, sourceProvider: provider };
      }
      snapshot.time ??= new Date().toISOString();
      snapshot.quality = reduced.matches ? "low" : "balanced";
      for (const listener of listeners) listener();
    }
    update({});
    const fail = () => { if (!disposed) options.onUnavailable?.(); };
    frame.onload = () => {
      if (disposed) return;
      try {
        mounted = frame.contentWindow.mountPlatformMap({
          read: () => snapshot,
          subscribe: listener => {
            listeners.add(listener);
            return () => listeners.delete(listener);
          },
          onReady: (map, renderer) => options.onReady?.(map, renderer),
          onCamera: () => options.onCamera?.(),
          onSelect: (id, event) => options.onSelect?.(id, event),
          onRuntime: runtime => {
            if (runtime.engine) frame.dataset.mapEngine = runtime.engine;
            if (runtime.webgl2 === false) fail();
          },
        });
      } catch { fail(); }
    };
    frame.onerror = fail;
    frame.src = new URL("scene.html", versioned).href;
    container.append(frame);
    const onMotion = () => update({});
    reduced.addEventListener("change", onMotion);
    const refreshProvider = () => void loadProvider().then(value => {
      if (disposed || provider === value) return;
      provider = value;
      update({});
    });
    refreshProvider();
    window.addEventListener("online", refreshProvider);
    return {
      update,
      dispose() {
        disposed = true;
        reduced.removeEventListener("change", onMotion);
        window.removeEventListener("online", refreshProvider);
        mounted?.unmount();
        frame.remove();
        listeners.clear();
      },
    };
  }
  window.DemoBMap = { mount };

  const container = document.getElementById("liveMap");
  const sheet = document.getElementById("sheet");
  const status = document.getElementById("liveMapStatus");
  const zoomIn = document.getElementById("mapZoomIn");
  const zoomOut = document.getElementById("mapZoomOut");
  const locate = document.getElementById("mapLocate");
  const controls = [zoomIn, zoomOut, locate];
  const positions = new Map();
  let room = container.dataset.room || "eventz", map, padTimer, lastPad;
  let places = empty, events = empty, destinations = empty, resources = empty;
  function records(room) {
    if (room === "outzide") return destinations;
    if (room === "placez") return places;
    if (room === "eventz") return events;
    if (room === "needz") return resources;
    return empty;
  }
  function mapState() {
    return {
      mode: modes[room] || "mapz",
      items: document.getElementById("app").classList.contains("pins-off") ? empty : records(room),
      terrain: room === "outzide",
      holograms: room === "eventz",
    };
  }
  function moveTo(position, animated = false) {
    if (!map) return;
    map.stop();
    if (animated && !reduced.matches) map.easeTo({ ...position, duration: 280 });
    else map.jumpTo(position);
  }
  function initialPose() {
    return cameras[room] || city;
  }
  function syncPadding() {
    if (!map) return;
    const height = container.clientHeight;
    const bottom = Math.round(Math.min(height * .64, height - sheet.getBoundingClientRect().top + 14));
    if (lastPad === bottom) return;
    lastPad = bottom;
    map.setPadding({ top: 88, bottom, left: 14, right: 14 });
    window.__padCalls++;
  }
  window.__padCalls = 0;
  window.__settlePad = { delayMs: 120, calls: () => window.__padCalls };
  const padding = new ResizeObserver(() => {
    clearTimeout(padTimer);
    padTimer = setTimeout(syncPadding, 120);
  });
  padding.observe(sheet);
  padding.observe(container);

  /* The renderer sizes its canvas from the frame at mount and only
     re-measures on its own resize observer. On iOS the frame's final
     height can settle after mount (browser chrome, a webview growing
     to full screen), which leaves the canvas stuck at the height it
     first measured: the map renders in the top slice of the screen
     with black below it (Tucker, Dec 16, 2026). The host owns the
     frame, so the host re-points the map at its real size whenever
     the frame's world moves. resize() is a no-op when the size
     already matches, so these pokes cost nothing when all is well. */
  /* DRAFT FIX (Dec 16 investigation, NOT shipped): a single 120ms poke
     measures whatever intermediate size iOS Safari happens to be at
     while its chrome / home-screen webview is still settling, and then
     never fires again. Replace it with a burst across the whole settle
     window, plus a ResizeObserver on the map container itself (the
     container can change size without any window event, e.g. the demo
     clearance or display-mode changing), plus a repaint. */
  let resizeTimers = [];
  function pokeResize() {
    if (!map) return;
    try { map.resize(); map.triggerRepaint?.(); } catch { /* renderer gone; nothing to size */ }
  }
  function queueResize() {
    for (const t of resizeTimers) clearTimeout(t);
    resizeTimers = [0, 120, 350, 800, 1600].map(ms => setTimeout(pokeResize, ms));
  }
  const containerResize = new ResizeObserver(() => { syncPadding(); queueResize(); });
  containerResize.observe(container);
  window.addEventListener("resize", queueResize);
  window.visualViewport?.addEventListener("resize", queueResize);
  window.visualViewport?.addEventListener("scroll", queueResize);
  window.addEventListener("orientationchange", queueResize);
  window.addEventListener("pageshow", queueResize);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) queueResize();
  });

  function openRecord(id, eventId) {
    if (!records(room).some(row => row.id === id)) return;
    if (room === "outzide") {
      if (!window.OzDetails?.openPin(id)) window.DemoFlows.open("G23", { id });
      return;
    }
    if (room === "eventz") {
      const event = String(eventId || id).replace(/^e/, "");
      if (window.EventzDrawer?.records[event]) {
        window.__snapTo("full");
        window.EventzDrawer.open(event);
        return;
      }
    }
    if (room === "needz") {
      const resource=resources.find(row=>row.id===id);
      if(resource?.providerId && document.querySelector('needz-demo')?.shadowRoot?.querySelector('.nz-directory')){
        window.__snapTo('full');
        window.dispatchEvent(new CustomEvent('needz-focus',{detail:{id:resource.providerId}}));
      } else window.DemoFlows.open("G29", { resource: id });
    }
    else window.DemoFlows.open("G30", { record: eventId || id });
  }
  const scene = mount(container, {
    state: mapState(),
    onSelect: openRecord,
    onReady(next) {
      map = next;
      window.__liveMap = next;
      controls.forEach(button => { button.disabled = !next; });
      if (!next) return;
      status.hidden = true;
      lastPad = undefined;
      moveTo(positions.get(room) || initialPose());
      syncPadding();
      pokeResize();
      queueResize();
      setTimeout(pokeResize, 2500);
      setTimeout(pokeResize, 4000);
    },
    onUnavailable() {
      status.textContent = "Map unavailable. Browse this room in the drawer.";
      status.hidden = false;
      controls.forEach(button => { button.disabled = true; });
    },
  });
  controls.forEach(button => { button.disabled = true; });
  zoomIn.addEventListener("click", () => map?.zoomIn({ duration: reduced.matches ? 0 : 280 }));
  zoomOut.addEventListener("click", () => map?.zoomOut({ duration: reduced.matches ? 0 : 280 }));
  locate.addEventListener("click", () => moveTo(initialPose(), true));
  document.addEventListener("demo:map-room", () => {
    const next = container.dataset.room;
    if (next === room) return;
    if (map) {
      const { lng, lat } = map.getCenter();
      positions.set(room, { center: [lng, lat], zoom: map.getZoom(), pitch: map.getPitch(), bearing: map.getBearing() });
    }
    room = next;
    scene.update(mapState());
    moveTo(positions.get(room) || initialPose());
    queueResize();
  });
  document.addEventListener("demo:map-pins", () => scene.update(mapState()));

  function load(name, assign) {
    fetch(new URL("data/" + name + ".json", assets))
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(data => {
        const previous = records(room);
        assign(data);
        if (records(room) !== previous) scene.update(mapState());
      })
      .catch(() => { /* The map and the other catalogues remain available. */ });
  }
  function entity(row, data) {
    const { lng, lat } = row;
    if (lng == null || lat == null || !Number.isFinite(+lng) || !Number.isFinite(+lat) ||
        Math.abs(+lng) > 180 || Math.abs(+lat) > 85) return [];
    return [{
      coordinates: [+lng, +lat], sourceLabel: "Demo catalogue", synthetic: false,
      tags: [], events: [], accent: "#ffffff", mode: "mapz", ...data,
    }];
  }
  function publicImage(path) {
    if (!path) return undefined;
    const url = new URL(path.replace(/^\//, ""), assets);
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  }
  const placeCategories = new Set(["bar", "cafe", "shop", "restaurant", "adult", "venue", "needz", "service"]);
  load("businesses", rows => {
    places = rows.filter(row => row.active && !/^closed$/i.test(row.status)).flatMap(row => entity(row, {
      id: "p" + row.id, name: row.name, description: row.description || "",
      category: placeCategories.has(row.type) ? row.type : "venue", logo: publicImage(row.logoSvg),
    }));
  });
  load("events", rows => {
    const venues = new Map();
    for (const row of rows) {
      if (!row.is_public || row.is_private || row.is_house_party || row.status !== "LIVE") continue;
      const start = parsePacificDateTime(row.date_start);
      if (start == null) continue;
      const id = "e" + row.id;
      const key = [row.venue_name, row.lng, row.lat].join("|");
      if (!venues.has(key)) {
        const [venue] = entity(row, { id, name: row.venue_name || row.title, category: "venue" });
        if (!venue) continue;
        venues.set(key, venue);
      }
      venues.get(key).events.push({
        id, title: row.title, startAt: new Date(start).toISOString(), timeLabel: "", poster: publicImage(row.poster_image_url),
      });
    }
    events = [...venues.values()];
  });
  load("destinations", data => {
    const catalogue = new Map([...data.directory, ...data.featured].map(row => [row.id, row]));
    destinations = [...catalogue.values()].flatMap(row => entity(row, {
      id: row.id, name: row.name, mode: "outzide", category: row.kind, accent: row.accent || "#ff7b00",
      description: row.hook || "",
    }));
  });
  load("needz", data => {
    resources = (data.resources || []).flatMap((row, index) => entity(row, {
      id: "n" + index, providerId:row.id, name: row.name, category: "needz", accent: "#2bff00",
    }));
  });
})();
