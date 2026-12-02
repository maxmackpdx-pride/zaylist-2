import { n as e, t } from "./OutzDetails-CzHBvPDu.js";
// src/getting-there/destination.ts
function n(e) {
	return !!e && e.length === 2 && Number.isFinite(e[0]) && Number.isFinite(e[1]) && Math.abs(e[0]) <= 180 && Math.abs(e[1]) <= 90;
}
function r(e) {
	return !!e && !e.synthetic && (e.mode === "mapz" || e.mode === "outzide");
}
function i(e) {
	return e.details?.directionsDisabled === !0 || e.category === "stay";
}
function a(e) {
	if (!r(e) || !n(e.coordinates)) return null;
	let [t, a] = e.coordinates, o = `${a},${t}`, s = i(e), c = new URL(s ? "https://www.google.com/maps/search/" : "https://www.google.com/maps/dir/");
	c.searchParams.set("api", "1"), c.searchParams.set(s ? "query" : "destination", o);
	let l = new URL("https://maps.apple.com/");
	return s ? (l.searchParams.set("ll", o), l.searchParams.set("q", e.name)) : l.searchParams.set("daddr", o), {
		apple: l.href,
		google: c.href,
		mapOnly: s
	};
}
function o(e, t) {
	if (!n(e) || !n(t)) return null;
	let r = (e) => e * Math.PI / 180, [i, a] = e, [o, s] = t, c = Math.sin(r(s - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(s)) * Math.sin(r(o - i) / 2) ** 2;
	return 7917.5226 * Math.atan2(Math.sqrt(Math.min(1, c)), Math.sqrt(Math.max(0, 1 - c)));
}
var s = (e) => e === null ? "Not calculated" : e < .1 ? "<0.1 mi" : `${e < 100 ? e.toFixed(1) : Math.round(e)} mi`, c = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), l = (e) => typeof e == "string" && !e.split("/").includes("..") ? e.startsWith("./data/") || e.startsWith("./card-assets/") ? e : e.startsWith("assets/photos/") ? "./card-assets/outzide-map/" + e : "" : "", u = (e, t = !1) => Array.isArray(e) ? e.filter((e) => e && typeof e == "object" && l(e.src) && (t ? /\.(?:webp|avif|png|jpe?g|svg)$/i : /\.(?:webp|avif|png|jpe?g)$/i).test(e.src) && Number.isInteger(e.width) && e.width > 0 && e.width <= 8192).map((e) => l(e.src) + " " + e.width + "w").join(", ") : "";
function d(e) {
	if (!e || typeof e != "object") return "";
	let { cx: t, cy: n, rx: r, ry: i } = e;
	if (![
		t,
		n,
		r,
		i
	].every((e) => typeof e == "number" && Number.isFinite(e)) || r <= 0 || i <= 0 || t - r < 0 || t + r > 1 || n - i < 0 || n + i > 1) return "";
	let a = Math.PI * r * i * .94 ** 2;
	return a < .3 || a > .45 ? "" : [
		["x", t],
		["y", n],
		["rx", r],
		["ry", i]
	].map(([e, t]) => "--quiet-" + e + ":" + (t * 100).toFixed(4) + "%").join(";");
}
var f = /* @__PURE__ */ new Set();
function p(e, t = "", n = "") {
	if (!l(e?.src)) return "";
	let r = u(e.variants), i = u(e.overlayVariants, !0), a = d(e.quiet), o = (t, n, a = "") => {
		let o = n === "base" ? r : n === "overlay" ? i : "";
		return "<img class=\"outz-photo__" + n + "\" src=\"" + c(l(t)) + "\"" + (o ? " srcset=\"" + c(o) + "\" sizes=\"(max-width: 800px) 100vw, 800px\"" : "") + " alt=\"" + c(a) + "\" width=\"" + (Number(e.width) || 1600) + "\" height=\"" + (Number(e.height) || 1e3) + "\" loading=\"lazy\" decoding=\"async\"" + (n === "base" ? "" : " aria-hidden=\"true\"") + ">";
	};
	return "<span class=\"outz-photo " + c(t) + "\"" + (f.has(n) ? " data-blend-place=\"" + c(n) + "\"" : "") + " data-outz-photo" + (a ? " data-photo-quiet=\"true\"" : "") + " data-photo-rank=\"" + (Number(e.rank) || 999) + "\" style=\"--photo-position:" + c(e.position || "center") + (a ? ";" + a : "") + "\">" + o(e.src, "base", e.alt) + (l(e.overlaySrc) ? "<span class=\"outz-photo__graphics\">" + o(e.overlaySrc, "overlay") + (l(e.overlayGlowSrc) && e.rank <= 20 ? o(e.overlayGlowSrc, "nodes") : "") + "</span>" : "") + "</span>";
}
var m, h;
typeof window < "u" && window.addEventListener("pagehide", (e) => {
	e.persisted || (m?.dispose(), m = void 0, h?.dispose(), h = void 0);
});
// src/legacy/card-runtime/ui-icons.js
var g = {
	"arrow-up-right": "<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>",
	"share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>",
	x: "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
	star: "<path d=\"m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z\"/>",
	"map-pin": "<path d=\"M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 0 1 18 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"
};
function _(e, t = 18) {
	if (!Object.hasOwn(g, e)) throw Error(`Unknown icon: ${e}`);
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e === "map-pin" ? 2.2 : 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${g[e]}</svg>`;
}
// src/legacy/card-runtime/motion.js
function v(e = globalThis) {
	let t = e.matchMedia?.("(prefers-reduced-motion: reduce)"), n = !1;
	try {
		n = e.localStorage?.getItem("pdx-calm-mode") === "true";
	} catch {}
	let r = /* @__PURE__ */ new Set(), i = {
		get matches() {
			return !!(t?.matches || n);
		},
		addEventListener(e, t) {
			e === "change" && r.add(t);
		},
		removeEventListener(e, t) {
			e === "change" && r.delete(t);
		},
		dispose() {
			e.removeEventListener?.("storage", o), t?.removeEventListener("change", a), r.clear();
		}
	};
	function a() {
		for (let e of r) e({ matches: i.matches });
	}
	function o(t) {
		if (t.key !== null && t.key !== "pdx-calm-mode" || t.storageArea && t.storageArea !== e.localStorage) return;
		let r = i.matches;
		n = t.key !== null && t.newValue === "true", r !== i.matches && a();
	}
	return e.addEventListener?.("storage", o), t?.addEventListener("change", a), i;
}
var y = v(), b = "./card-assets/motif-recipes.json", x = "http://www.w3.org/2000/svg", S = [
	"back",
	"middle",
	"front"
], C = null, w = null, T = 0, E = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new WeakSet();
function O(e) {
	let t = [];
	return e.art === "assets/motifs/adventure-map-alpine-waypoints.svg" && t.push("outzide-adventure-map-alpine-waypoints"), t;
}
function k(e) {
	let t = Math.max(0, Math.floor(e));
	return {
		set: t % 2 == 0 ? "a" : "b",
		orientation: [
			"normal",
			"mirror-x",
			"half-turn",
			"mirror-y"
		][(t + Math.floor(t / 4)) % 4]
	};
}
var A = (e) => Array.from(e).reduce((e, t) => Math.imul(e, 31) + t.charCodeAt(0) >>> 0, 7), j = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function M(e, t) {
	let n = O(e);
	return n.length ? "<img class=\"" + t + "\" data-outzide-motif-ids=\"" + j(n.join(" ")) + "\" alt=\"\" loading=\"lazy\" decoding=\"async\">" : "";
}
function N(e) {
	return "<span class=\"outzide-network\" data-outzide-network=\"" + j(e) + "\" aria-hidden=\"true\"></span>";
}
function P(e) {
	if (!e || typeof e.release != "string" || !e.assets || !e.networkSets) throw Error("Invalid Library motif release");
	for (let [t, n] of Object.entries(e.assets)) {
		if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(t) || !n || n.id !== t) throw Error("Invalid Library motif ID");
		let e = new URL(n.url), r = typeof n.sha256 == "string" && /^[a-f0-9]{64}$/.test(n.sha256) && e.searchParams.get("v") === n.sha256.slice(0, 16) && [...e.searchParams.keys()].length === 1;
		if (e.origin !== "https://zaylist-foundation-library.maxmackpdx.workers.dev" || e.pathname !== "/api/design/v1/motifs/" + t + "/file" || e.search && !r || e.hash) throw Error("Unregistered motif URL");
	}
	for (let t of ["a", "b"]) if (!Array.isArray(e.networkSets[t]) || e.networkSets[t].length !== 3 || e.networkSets[t].some((t) => !e.assets[t])) throw Error("Incomplete network triptych");
	return e;
}
function F() {
	return w ||= (async () => {
		for (let e of [b]) try {
			let t = await fetch(e, {
				credentials: "omit",
				signal: AbortSignal.timeout(8e3)
			});
			if (!t.ok) continue;
			return P(await t.json());
		} catch {}
		return null;
	})(), w;
}
var I = typeof IntersectionObserver == "function" ? new IntersectionObserver((e) => {
	for (let t of e) t.target.dataset.visible = String(t.isIntersecting), L(t.target);
}, { threshold: 0 }) : null;
function L(e) {
	e.style.setProperty("--outzide-motif-playing", !document.hidden && !y.matches && e.dataset.visible === "true" ? "running" : "paused");
}
function R(e, t = {}) {
	let n = document.createElementNS(x, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}
function ee(e, t) {
	let n = document.createElement("span");
	n.className = "outzide-network__orientation";
	let r = A(e.dataset.outzideNetwork || "outzide");
	for (let e = 0; e < 3; e++) {
		let r = C.assets[C.networkSets[t][e]], i = document.createElement("span");
		i.className = "outzide-network__plane outzide-network__plane--" + S[e], i.dataset.networkDepth = S[e];
		let a = R("svg", {
			viewBox: "0 0 1280 1066",
			preserveAspectRatio: "none"
		});
		if (r.alpha) a.append(R("image", {
			href: r.url,
			crossorigin: "anonymous",
			x: 0,
			y: 0,
			width: 1280,
			height: 1066,
			preserveAspectRatio: "none",
			"data-native-alpha": "true"
		}));
		else {
			let e = R("defs"), t = "outzide-network-" + ++T, n = R("mask", {
				id: t,
				maskUnits: "userSpaceOnUse",
				x: 0,
				y: 0,
				width: 1280,
				height: 1066
			});
			n.style.maskType = "luminance", n.append(R("image", {
				href: r.url,
				crossorigin: "anonymous",
				x: 0,
				y: 0,
				width: 1280,
				height: 1066,
				preserveAspectRatio: "none"
			})), e.append(n), a.append(e, R("rect", {
				width: 1280,
				height: 1066,
				fill: "white",
				mask: "url(#" + t + ")"
			}));
		}
		i.append(a), n.append(i);
	}
	e.replaceChildren(n), e.style.setProperty("--outzide-motif-phase", -(r % 37) + "s"), e.dataset.release = C.release, e.dataset.networkSet = t, D.add(e);
}
function z() {
	for (let e of E) e.isConnected || (I?.unobserve(e), E.delete(e));
	if ([...document.querySelectorAll("[data-outzide-network]")].forEach((e, t) => {
		let { set: n, orientation: r } = k(t);
		e.dataset.networkOrientation = r, C && (!D.has(e) || e.dataset.release !== C.release || e.dataset.networkSet !== n) && ee(e, n), E.has(e) || (E.add(e), e.dataset.visible = I ? "false" : "true", I?.observe(e)), L(e);
	}), C) for (let e of document.querySelectorAll("[data-outzide-motif-ids]")) {
		let t = e.dataset.outzideMotifIds.split(" ").map((e) => C.assets[e]).find(Boolean);
		t && (e.getAttribute("src") !== t.url && (e.src = t.url), e.dataset.motifId = t.id);
	}
}
document.addEventListener("visibilitychange", () => E.forEach(L)), y.addEventListener("change", () => E.forEach(L)), F().then((e) => {
	C = e, z();
});
// src/legacy/card-runtime/outz-detail.js
var B = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), V = (e, t) => e && /^https?:\/\//.test(e) ? `<a href="${B(e)}" target="_blank" rel="noopener noreferrer">${B(t || "Source")}</a>` : "", H = (e) => e ? Number.isNaN(new Date(e).getTime()) ? B(e) : new Date(e).toLocaleString() : "Date unavailable", U = (e) => (/* @__PURE__ */ new Date(e + "T12:00:00")).toLocaleDateString(void 0, {
	month: "short",
	day: "numeric"
}), W = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), G = {
	winter: "Winter sports",
	dayuse: "Day use",
	fishing: "Fishing",
	boating: "Boating",
	atv: "ATV",
	watercamp: "Lake / river camp",
	coastcamp: "Coastal camp",
	spring: "Hot spring",
	trail: "Trail",
	camp: "Camp + hike",
	stay: "Community stay",
	beach: "Nude beach"
}, K = {
	TRIP_NOTE: "Trail notes",
	LOOKING_FOR_COMPANY: "Find company",
	HIKE_BUDDY: "Hike buddies",
	CAMP_BUDDY: "Camp buddies",
	CARPOOL_OFFER: "Ride offers",
	CARPOOL_REQUEST: "Ride requests",
	MISSED_CONNECTION: "Missed connections"
}, q = /* @__PURE__ */ new Set(), J = (e) => "<img width=\"30\" height=\"30\" alt=\"\" src=\"./waypoints/package/mini-outzide-" + B(e === "dayuse" ? "day-use" : ["watercamp", "coastcamp"].includes(e) ? "camp" : e) + ".svg\">", Y = (e) => B(e), X = () => !1, Z = () => "", Q = () => "", te = (e) => "<section class=\"card-trail-section\"><h3>Location preview</h3><p class=\"card-map-caption\">" + B(e.region || e.name) + ". This accessible summary uses no second map.</p><button data-action=\"view-mapz\">Show on shared map</button></section>";
function $(e, t, n) {
	if (!e) return "unavailable";
	if (e.state === "unavailable" || e.state === "loading") return e.state;
	let r = n - Date.parse(e.retrievedAt || "");
	return e.state === "stale" || Number.isFinite(r) && r > t ? "stale" : e.state;
}
var ne = {
	Low: "#2BFF00",
	Moderate: "#00FFFF",
	High: "#FFDD00",
	"Very High": "#FF7B00",
	Extreme: "#FF0000"
};
function re(e, t) {
	let n = (t?.fire || []).filter((t) => t.region === e.state);
	return (n.length ? n : [null]).map((n) => {
		let r = n?.areas || [], i = $(n, 12e5, t?.now ?? Date.now()), a = !n && t?.loading || i === "loading" ? "Loading fire danger…" : i === "unavailable" ? "Fire danger unavailable" : r.length ? r.map((e) => e.properties.level).join(" / ") : "Not reported for this location";
		return "<section class=\"fire-card-panel\" aria-label=\"Fire and restrictions\"><div class=\"fire-card-heading\"><strong>Fire & restrictions</strong><b style=\"--fire-color:" + (i === "stale" ? "#bcb3a1" : ne[r[0]?.properties.level] || "#899798") + "\">" + B(a) + (i === "stale" ? " · Stale" : "") + "</b></div>" + r.map((e) => "<p class=\"fire-area\">" + B(e.properties.area) + "</p>" + (e.properties.burn ? "<p><strong>Burn restrictions:</strong> " + B(e.properties.burn) + "</p>" : "") + (e.properties.notes ? "<details><summary>Read current restriction notice</summary><p>" + B(e.properties.notes) + "</p></details>" : "")).join("") + "<p class=\"fire-meta\">" + (n ? B(n.provider) + (n.retrievedAt ? " · Retrieved " + H(n.retrievedAt) : " · No successful retrieval") + ". Retrieval time, not an observation time." : "No point-matched ODF / DNR data connected for this location.") + "</p>" + (n?.error ? "<p class=\"notice\">Refresh failed: " + B(n.error) + (r.length ? ". Last successful ratings remain visible." : "") + "</p>" : "") + "<p class=\"fire-meta\">" + B(n?.coverage || "Only returned ODF / DNR protection areas are covered.") + " No rating does not mean low danger. " + (e.state === "OR" ? "Public campfire restrictions are not included in this feed. " : "") + "Protection-area rating; land-manager rules may differ. Not active fires, evacuations, trail safety or campfire permission.</p><div class=\"fire-panel-actions\">" + V(n?.restrictionUrl, "Check official restrictions") + "<button type=\"button\" data-action=\"refresh-fire\" " + (t?.loading ? "disabled" : "") + ">Refresh</button></div></section>";
	}).join("");
}
function ie(e) {
	let t = e?.weather, n = t?.data, r = n?.current, i = n?.current_units || {}, a = n?.daily, o = n?.daily_units || {};
	return {
		facts: r ? [
			["Air temperature", "temperature_2m"],
			["Wind speed", "wind_speed_10m"],
			["Precipitation", "precipitation"],
			["Weather code (WMO)", "weather_code"]
		].filter(([, e]) => Number.isFinite(r[e])).map(([e, n]) => ({
			label: e,
			value: String(r[n]) + (i[n] ? " " + i[n] : ""),
			source: "Open-Meteo",
			href: t.source,
			asOfLabel: r.time ? String(r.time).replace("T", " ") + " America/Los_Angeles" : null
		})) : [],
		forecast: (a?.time || []).slice(0, 7).map((e, t) => ({
			date: e,
			highF: a.temperature_2m_max?.[t],
			lowF: a.temperature_2m_min?.[t],
			summary: Number.isFinite(a.weather_code?.[t]) ? "WMO weather code " + a.weather_code[t] : "Weather description unavailable",
			rainChance: a.precipitation_probability_max?.[t],
			wind: Number.isFinite(a.wind_speed_10m_max?.[t]) ? "Wind max " + a.wind_speed_10m_max[t] + " " + (o.wind_speed_10m_max || "") : ""
		})),
		fetchedAt: t?.retrievedAt,
		forecastUpdatedAt: t?.retrievedAt,
		weather: t,
		weatherState: !t && e?.loading ? "loading" : $(t, 9e5, e?.now ?? Date.now()),
		forecastUnit: o.temperature_2m_max || "°F",
		loading: e?.loading
	};
}
function ae(n, r, i, c) {
	let l = {
		...n.details,
		id: n.id,
		name: n.name,
		kind: n.category,
		region: n.region || n.state || "",
		state: n.state || "",
		detail: n.description,
		note: n.safetyNote || "Confirm current access and conditions with the managing agency.",
		officialUrl: n.sourceUrl,
		sourceName: n.sourceLabel,
		lat: n.coordinates?.[1],
		lng: n.coordinates?.[0],
		photo: n.image ? {
			src: n.image,
			alt: n.imageAlt,
			sourceUrl: n.imageSourceUrl,
			author: n.photoCredit,
			license: n.imageLicense
		} : null,
		special: ["rooster-rock", "sauvie-island"].includes(n.id)
	}, u = ie(c), d = i, f = {
		selected: l,
		tab: r,
		tripDates: i.tripDates || [W()],
		editPost: null
	}, m = /* @__PURE__ */ new Map([[l.id, i]]), h = /* @__PURE__ */ new Map([[l.id, { posts: i.posts }]]), g = /* @__PURE__ */ new Map([[l.id, i.followed]]), v = () => n.accent;
	function y(e) {
		let t = a(n);
		return t ? "<details class=\"directions-choice\"><summary>" + (t.mapOnly ? "Public area in maps" : "Directions") + " " + _("arrow-up-right", 14) + "</summary><div class=\"directions-options\">" + (t.mapOnly ? "<p>Public area only, not a confirmed entrance. Contact the operator for arrival instructions.</p>" : "<p>Choose a maps app. Only this public waypoint is sent, never your location.</p>") + V(t.apple, "Apple Maps") + V(t.google, "Google Maps") + "</div></details>" : "<span class=\"directions-contact\">Contact the operator for arrival directions.</span>";
	}
	function b(e) {
		if (e.collection !== "outz-bc-2026" && ![
			"fishing",
			"boating",
			"atv",
			"dayuse",
			"winter"
		].includes(e.kind)) return "";
		let t = e.locationPrecision === "approximate-area";
		return "<section class=\"activity-info\"><div class=\"activity-tags\"><span>" + B(G[e.kind]) + "</span><span>" + B(e.state) + "</span></div>" + ((e.activityFacts || []).length ? "<div class=\"fact-grid\">" + e.activityFacts.map((e) => "<div><span>" + B(e.label) + "</span><strong>" + B(e.value) + "</strong></div>").join("") + "</div>" : "") + "<p class=\"detail-footnote\">" + (t ? "Approximate destination-area pin." : "Agency-published destination-area pin.") + " Use the official map for parking, shoreline access, launches or trail entrances.</p><p class=\"detail-footnote\">Curated destination · " + B(e.sourceName) + " · Source checked " + H(e.sourceCheckedAt) + ". This is not a live opening-status report.</p>" + V(e.activitySource || e.officialUrl, "Activity & access guide") + (e.coordinateSource ? " " + V(e.coordinateSource, "Location source") : "") + "</section>";
	}
	function x(e, t) {
		let r = o(c?.location?.origin, n.coordinates), i = t.rating?.average;
		return `<div class="action-row"><button data-open-tab="community">Find people to go with</button></div>${w(e)}${S(e)}${te(e)}<p class="intro">${B(e.detail || e.region)}</p>${b(e)}${e.kind === "trail" && e.routeIds ? `<div class="fact-grid"><div><span>Mapped length</span><strong>${e.routeMiles} mi</strong></div><div><span>Trail surface</span><strong>${e.routeSurface === "NATIVE MATERIAL" ? "Natural" : e.routeSurface ? "Mixed" : "—"}</strong></div><div><span>Typical grade</span><strong>${B((e.routeGrade || "—").replace(/^TG\d+\s*-\s*\+?/, ""))}</strong></div></div><div class="route-badge">${e.routeMatch ? "CYAN TRACE" : "NEARBY MAPPED ROUTE"} / ${B(e.routeName)}</div><p class="detail-footnote">${e.routeMatch ? "The trace follows Forest Service route geometry." : "Nearest published route: " + B(e.routeName) + ". Its connection to this trailhead has not been verified; confirm the route with the managing agency."} Mapped segment mileage is not necessarily the length of an out-and-back trip.</p><div class="action-row"><button class="primary" data-action="explore-route">Explore the route</button><button data-action="fit-route">Fit route</button></div>` : ""}
 ${Number.isFinite(e.lat) ? "<div class=\"terrain-reading\"><span>Waypoint elevation</span><strong id=\"terrain-elevation\">Terrain estimate unavailable in this isolated preview</strong><small>Use the shared map for terrain</small></div>" : ""}${e.kind === "trail" && !e.routeIds ? "<p class=\"detail-footnote\">No verified route is linked to this waypoint yet. Nearby OpenStreetMap paths appear on the map as dashed lines.</p>" : ""}
 ${e.kind === "beach" ? `<div class="fact-grid"><div><span>On the water</span><strong>${B(e.waterBody || "Columbia")}</strong></div><div><span>Beach area</span><strong>${B(e.beachArea || (e.id === "rooster-rock" ? "Rooster" : "Collins"))}</strong></div><div><span>Clothing</span><strong>${B(e.clothingStatus || "Optional")}</strong></div></div>` : ""}
 ${e.referenceUrl ? V(e.referenceUrl, e.kind === "beach" ? "Beach background & access reporting" : "About this stay") : ""}<h3>Before you go</h3><p>${B(e.note)}</p>${e.address ? `<p class="detail-footnote">${B(e.address)}</p>` : ""}${e.policiesUrl ? V(e.policiesUrl, "Visitor policies") : ""}${e.inclusionNote ? `<h3>Why it’s here</h3><p>${B(e.inclusionNote)}</p>` : ""}${e.officialNotice ? `<div class="notice"><strong>Source notice · ${H(e.officialNotice.checkedAt)}</strong><br>${B(e.officialNotice.summary)}<br>${V(e.officialNotice.sourceUrl, "Recheck current access")}</div>` : ""}
 ${e.special ? `<div class="notice info">${e.id === "rooster-rock" ? "Open Conditions for source-reported river, water temperature and air-quality readings. Check timestamps and the original sources before departure." : "Open Conditions for source-reported water tests and parking details. Check sample dates and current official access before making the island drive."}</div>` : ""}

 <div class="fact-grid"><div><span>Straight-line from you</span><strong>${s(r)}</strong></div><div><span>Community</span><strong>${i == null ? "Unrated" : i.toFixed(1) + " / 5"}</strong></div><div><span>Region</span><strong>${e.state}</strong></div></div>${Number.isFinite(e.lat) ? "<button data-action=\"locate-detail\" " + (c?.location?.pending ? "disabled" : "") + ">" + (c?.location?.pending ? "Finding your location…" : c?.location?.origin ? "Update my location" : "Use my location") + "</button>" : ""}<p class="detail-footnote">Distance is straight-line to the published waypoint, not a route or travel time. Location is requested only when you tap, kept in memory, and never shared. ${e.kind === "stay" ? "Private stays use published town or region points. Confirm the exact arrival location with the operator." : e.kind === "trail" ? "The pin is the source’s published waypoint. Route endpoints and parking entrances may differ." : "Confirm current access and parking with the managing agency."}${Number.isFinite(e.lat) ? "" : " This place has no public waypoint."}</p>${c?.location?.origin ? "<button data-action=\"forget-location\">Forget my location</button>" : ""}${c?.location?.message ? "<p class=\"detail-footnote\" role=\"status\">" + B(c.location.message) + "</p>" : ""}<div class="action-row"><button data-open-tab="community">Check in + join the chat</button><button data-open-tab="conditions">Weather + spot details</button></div>`;
	}
	function S(e) {
		return t(e, c);
	}
	function C(e, t) {
		return `${S(e)}<h3>7-day forecast</h3><p class="detail-footnote">Open-Meteo · ${B(t.weatherState)}${t.forecastUpdatedAt ? " · " + H(t.forecastUpdatedAt) : ""}. Retrieval time, not an observation time. Recheck before departure.</p>${t.weather?.error ? `<p class="notice">Refresh failed: ${B(t.weather.error)}${t.weather.data ? ". Last successful readings remain visible." : ""}</p>` : ""}<div class="action-row">${Number.isFinite(e.lat) ? `<button data-action="refresh-weather" ${t.loading ? "disabled" : ""}>Refresh weather</button>${V(t.weather?.source, "Open-Meteo forecast data")}${e.state === "BC" ? V("https://weather.gc.ca/canada_e.html", "Environment Canada forecast") : V(`https://forecast.weather.gov/MapClick.php?lat=${e.lat}&lon=${e.lng}`, "National Weather Service")}` : ""}</div>${t.forecast?.length ? `<div class="forecast" role="region" aria-label="Seven-day forecast" tabindex="0">${t.forecast.map((e) => `<div><time datetime="${B(e.date)}">${(/* @__PURE__ */ new Date(e.date + "T12:00:00")).toLocaleDateString(void 0, { weekday: "short" })}<br>${U(e.date)}</time><strong>${e.highF == null ? "—" : Math.round(e.highF) + "°"} / ${e.lowF == null ? "—" : Math.round(e.lowF) + "°"}</strong><span>${B(e.summary)}</span>${e.rainChance == null ? "" : `<small>${B(e.rainChance)}% rain</small>`}<small>${B(e.wind || "")}</small></div>`).join("")}</div><p class="detail-footnote">High / low in ${B(t.forecastUnit)}. A dash means that period is unavailable.</p>` : `<p class="empty">${Number.isFinite(e.lat) ? "Forecast unavailable for this location. Refresh weather or open the official forecast." : "A public waypoint is needed for a local forecast. Check with the operator."}</p>`}
 <h3>At this spot</h3>${t.facts?.length ? `<dl class="fact-list">${t.facts.map((e) => `<div><dt>${B(e.label)}</dt><dd>${B(e.value)}<small>${e.href ? V(e.href, e.source) : B(e.source)}${e.asOfLabel ? " · " + B(e.asOfLabel) : e.asOf ? " · " + H(e.asOf) : ""}</small></dd></div>`).join("")}</dl><p class="detail-footnote">Retrieved ${H(t.fetchedAt)}. Readings retain their source timestamps. Use the source links for current conditions.</p>` : "<p>No additional verified spot readings were published for this location.</p>"}${e.alerts?.length ? `<h3>Captured weather alerts</h3>${e.alerts.map((e) => `<div class="notice">${B(e.headline)}${e.endsAt ? " · Ends " + H(e.endsAt) : ""}</div>`).join("")}` : ""}${e.officialNotice ? `<div class="notice">${B(e.officialNotice.summary)}<br>${V(e.officialNotice.sourceUrl, "Current official notice")}</div>` : ""}${e.officialUrl ? `<div class="action-row">${V(e.officialUrl, "Current access + permits")}</div>` : ""}`;
	}
	function w(e) {
		if (e.special) return "";
		let t = h.get(e.id)?.posts, n = t == null ? "<p class=\"wall-quiet\" role=\"status\">Loading the wall…</p>" : t.length ? t.slice(0, 3).map((e) => D(e)).join("") : "<p class=\"wall-quiet\">No posts yet. Start the wall.</p>";
		return `<section id="overview-wall" class="overview-wall"><h3>Wall</h3><form id="post-form" class="wall-compose"><input type="hidden" name="kind" value="TRIP_NOTE"><input name="body" maxlength="300" required placeholder="Post a comment on ${B(e.name)}" aria-label="Post a comment on ${B(e.name)}"><button class="primary">Post</button></form>${n}${t && t.length > 3 ? `<button type="button" data-open-tab="community">See all ${t.length} posts</button>` : ""}</section>`;
	}
	function T(e) {
		let t = [
			"camp",
			"stay",
			"coastcamp",
			"watercamp"
		].includes(e.kind);
		return `<div class="community-actions" role="group" aria-label="Plan a trip here"><button type="button" data-community-act="buddy" data-buddy-kind="${t ? "CAMP_BUDDY" : "HIKE_BUDDY"}"><strong>Find a trip buddy</strong><small>${t ? "Camp" : "Hike"} with someone going the same day.</small></button><button type="button" data-community-act="carpool"><strong>Post a carpool</strong><small>Offer or ask for a ride here.</small></button><button type="button" data-community-act="chat"><strong>Join the group chat</strong><small>Check in to enter. It shows up in your inbox.</small></button></div>`;
	}
	function E(e) {
		if (e.special) return `<h3>${B(e.name)} community</h3><p>Use the original beach community for your check-ins, beach chat and carpools.</p><div class="community-actions"><a href="https://www.zaylist.com/nude-beaches?tab=${B(e.id)}" target="_blank" rel="noopener noreferrer"><strong>Find a trip buddy</strong><small>Check in and see who is going.</small></a><a href="https://www.zaylist.com/nude-beaches?tab=${B(e.id)}" target="_blank" rel="noopener noreferrer"><strong>Post a carpool</strong><small>Offer or ask for a ride.</small></a><a href="https://www.zaylist.com/nude-beaches?tab=${B(e.id)}&chat=1" target="_blank" rel="noopener noreferrer"><strong>Join the group chat</strong><small>It shows up in your inbox.</small></a></div><a class="primary" href="https://www.zaylist.com/outzide/${B(e.id)}" target="_blank" rel="noopener noreferrer">Open beach community ${_("arrow-up-right", 14)}</a>`;
		let t = m.get(e.id);
		if (!t) return "<p role=\"status\">Loading destination community…</p>";
		if (t.error) return `<p role="alert">${B(t.error)}</p><button data-live-refresh>Try again</button>`;
		let n = f.tripDates || [W()], r = Array.from({ length: 16 }, (e, t) => t + 7);
		return `${T(e)}<h3>Check in. You’re in the chat.</h3><p>Plan your visit for the next seven days. Anonymous check-ins keep your identity private and do not unlock chat.</p>
 <form id="checkin-form"><div class="form-grid"><label class="wide">Trip day<div class="inline-form"><input id="trip-date" type="date" value="${n[n.length - 1]}" min="${W()}" required><button type="button" data-action="add-date">Add day</button></div></label><label>Arriving<select name="arrival">${r.slice(0, -1).map((e) => `<option value="${e}" ${e === 10 ? "selected" : ""}>${e}:00</option>`).join("")}</select></label><label>Leaving<select name="departure">${r.slice(1).map((e) => `<option value="${e}" ${e === 13 ? "selected" : ""}>${e}:00</option>`).join("")}</select></label><label class="wide">Trip note<input name="note" maxlength="80"></label></div><div class="date-chips">${n.map((e) => `<button type="button" data-remove-date="${e}">${U(e)} ${_("x", 14)}</button>`).join("")}</div><label class="check-row"><input type="checkbox" name="anonymous">Check in anonymously</label><button class="primary">Check in</button></form>
 ${Q(t.checkins.filter((e) => !e.masked && !e.isAnonymous), t.checkins.filter((e) => !e.masked && !e.isAnonymous).length)}<div>${t.checkins.map((e) => `<div class="checkin-record"><strong>${B(e.isMine ? "You" : e.displayName || e.username)} · ${U(e.calendarDate)}</strong><small>${e.arrivalHour}:00–${e.departHour}:00 · ${B(e.note || "")}</small>${e.isMine ? `<button data-live-uncheck="${e.id}">Remove check-in</button>` : ""}</div>`).join("")}</div>
 <h3>${B(e.name)} · Chat</h3><div class="chat-box">${t.chat.chatOpen ? t.chat.messages.map((e) => `<p><strong>${B(e.displayName || e.username || "You")}</strong> ${B(e.body)}</p>`).join("") || "<p>You’re in. Say hello.</p>" : "<p>Check in with your profile to enter the group chat.</p>"}</div>${t.chat.chatOpen ? "<form id=\"chat-form\" class=\"inline-form\"><input name=\"message\" maxlength=\"500\" placeholder=\"Say hi…\" required aria-label=\"Chat message\"><button>Send</button></form>" : ""}
 <h3>How was your trip?</h3><div class="stars" role="group" aria-label="Rate this trip">${[
			1,
			2,
			3,
			4,
			5
		].map((e) => `<button data-live-rating="${e}" aria-label="${e} out of 5 stars" aria-pressed="${(t.rating.mine || 0) >= e}">${_("star", 20)}</button>`).join("")}</div><p>${t.rating.average == null ? "No ratings yet" : t.rating.average.toFixed(1) + " / 5 · " + t.rating.count + " ratings"}</p>
 <h3>Trip wall</h3><form id="post-form" class="post-composer"><label>Post type<select name="kind">${[
			"TRIP_NOTE",
			"LOOKING_FOR_COMPANY",
			"HIKE_BUDDY",
			"CAMP_BUDDY",
			"CARPOOL_OFFER",
			"CARPOOL_REQUEST",
			...q.has(e.id) ? ["MISSED_CONNECTION"] : []
		].map((e) => `<option value="${e}">${B(K[e])}</option>`).join("")}</select></label><label data-mc-hide>Trip day<input name="date" type="date" value="${n[0]}" min="${W()}"></label><label data-mc-only hidden>When did you cross paths?<input name="moment" maxlength="90" placeholder="Saturday around 10am, by the trailhead"></label><textarea name="body" maxlength="500" required aria-label="Trip wall post" placeholder="Share a plan, ride or trail note…"></textarea><p class="mc-note" data-mc-only hidden>Anonymous on the board. No names, links, phone numbers or emails; replies stay private.</p><button class="primary">Post to wall</button></form>${t.posts.map(D).join("") || "<p>No posts yet.</p>"}`;
	}
	function D(e, { feedRow: t = !1 } = {}) {
		return `<article class="post">${t ? "" : `<header><strong>${B(e.author || e.displayName || e.username || "Community")}</strong><span>${B(K[e.postKind] || e.postKind || "Trail note")}</span></header>`}<p>${B(e.body)}</p><small>${e.tripDate ? U(e.tripDate) : "Dates flexible"}</small>${e.isMine ? `<div class="post-actions"><button data-live-edit="${e.id}">Edit</button><button data-live-delete="${e.id}">Remove my post</button></div>` : ""}${f.editPost === Number(e.id) ? `<form data-live-edit-form="${e.id}"><textarea name="body" maxlength="500" required>${B(e.body)}</textarea><button>Save changes</button></form>` : ""}${(e.comments || []).map((e) => `<p class="reply"><strong>${B(e.displayName || e.username)}</strong> ${B(e.body)}</p>`).join("")}<form class="inline-form" data-live-reply="${e.id}"><input name="body" maxlength="300" required aria-label="Reply to post" placeholder="Reply…"><button>Reply</button></form></article>`;
	}
	return `<header class="detail-hero${l.photo ? " has-photo" : ""}">${l.photo ? p(l.photo, "destination-photo", l.id) : N(l.id)}<span class="detail-waypoint" style="color:${v(l.kind)}">${J(l.kind)}</span>${X(l) ? "<div id=\"card-trail-map\" class=\"detail-hero-map\" role=\"region\" aria-label=\"" + B(l.name) + " trail map\"></div>" : l.photo ? "" : M(l, "detail-art")}<div class="detail-tools"><button data-action="share-place" aria-label="Share destination" title="Share destination">${_("share-2", 20)}</button><button class="minimize" data-action="minimize" aria-label="Minimize card to explore map" title="Minimize card"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 17h14"/></svg></button><button class="close" data-action="close-detail" aria-label="Close destination card" title="Close card"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="eyebrow">${G[l.kind]} ${l.special ? " / RIVER FAVORITE" : ""}</div><h2 id="detail-title" aria-label="${B(l.name)}">${Y(l.name, l.id)}</h2><p class="region">${B(l.region)}</p>${l.photo ? "<p class=\"photo-credit\">Photo: " + V(l.photo.sourceUrl, l.photo.author) + " · " + (l.photo.licenseUrl ? V(l.photo.licenseUrl, l.photo.license) : B(l.photo.license)) + " · Color & graphic treatment</p>" : ""}</header><div class="detail-tabs" role="tablist" aria-label="Destination details">${[
		"overview",
		"conditions",
		"community"
	].map((e) => `<button role="tab" id="tab-${e}" aria-controls="detail-panel" aria-selected="${f.tab === e}" tabindex="${f.tab === e ? 0 : -1}" data-tab="${e}">${e[0].toUpperCase() + e.slice(1)}</button>`).join("")}</div><div class="detail-body" id="detail-panel" role="tabpanel" aria-labelledby="tab-${f.tab}" tabindex="0">${e(l, c)}${re(l, c)}${["overview", "conditions"].includes(f.tab) ? Z(l) : ""}${f.tab === "overview" ? x(l, u) : f.tab === "conditions" ? C(l, u) : E(l, d)}</div><footer class="detail-footer pdx-glass-rebind" style="--c:var(--outz-orange)"><button type="button" data-action="view-mapz">View on PlaceZ</button><button type="button" data-action="follow-destination" aria-pressed="${g.get(l.id) === !0}">${g.get(l.id) === !0 ? "Following" : "Follow destination"}</button><button type="button" data-action="share-place">Share</button>${l.officialUrl ? V(l.officialUrl, l.kind === "stay" ? "Visit operator" : "Official details") : ""}${y(l)}</footer>`;
}
export { ae as renderOutzDetail };
