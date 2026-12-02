import { r as e } from "./rolldown-runtime-QGRDbDUS.js";
import { n as t, t as n } from "./compiler-runtime-DSv9KxQr.js";
import { t as r } from "./jsx-runtime-BZGVOQKF.js";
// src/cards/outz-details.css
var i = /* @__PURE__ */ e(t(), 1), a = n(), o = {
	closures: "https://www.zaylist.com/api/outz/closures",
	water: "https://www.zaylist.com/api/nude-beaches",
	crossing: "https://roosterrockcrossing.com/",
	swimGuide: "https://www.theswimguide.org/beach/1792",
	parking: "https://myodfw.com/articles/parking-sauvie-island-wildlife-area"
}, s = 6e4, c = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function l(e) {
	if (typeof e == "string") try {
		let t = new URL(e);
		if (["https:", "http:"].includes(t.protocol) && !t.username && !t.password) return t.href;
	} catch {}
}
function u(e, t) {
	return typeof e == "string" && /^\d{4}-\d{2}-\d{2}T/.test(e) && Number.isFinite(Date.parse(e)) && Date.parse(e) <= t + s;
}
function d(e, t = Date.now()) {
	if (!c(e) || !u(e.checkedAt, t) || !Array.isArray(e.statuses)) throw Error("Invalid access response or source timestamp");
	let n = /* @__PURE__ */ new Set(), r = e.statuses.map((e) => {
		if (!c(e) || typeof e.placeId != "string" || !e.placeId || n.has(e.placeId) || ![
			"open",
			"closed",
			"seasonal",
			"unknown"
		].includes(e.status) || !u(e.checkedAt, t)) throw Error("Invalid destination access record");
		n.add(e.placeId);
		let r = l(e.sourceUrl);
		if (e.status !== "unknown" && !r) throw Error("Access report has no valid source link");
		return {
			placeId: e.placeId,
			status: e.status,
			checkedAt: e.checkedAt,
			sourceUrl: r,
			scope: typeof e.scope == "string" ? e.scope : void 0,
			expectedOpening: typeof e.expectedOpening == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.expectedOpening) && Number.isFinite(Date.parse(e.expectedOpening)) ? e.expectedOpening : void 0
		};
	});
	return {
		checkedAt: e.checkedAt,
		statuses: r
	};
}
function f(e, t, n) {
	if (!c(e) || typeof e.source != "string" || !e.source.trim()) throw Error("Water readings have no source attribution");
	let r = { source: e.source };
	for (let n of t) {
		if (e[n] != null && (typeof e[n] != "number" || !Number.isFinite(e[n]))) throw Error(`Invalid water reading: ${n}`);
		r[n] = e[n] ?? null;
	}
	for (let t of [...n, "error"]) {
		if (e[t] != null && typeof e[t] != "string") throw Error(`Invalid source detail: ${t}`);
		r[t] = e[t] ?? null;
	}
	return r;
}
function p(e, t = Date.now()) {
	if (!c(e) || !c(e.data) || !u(e.data.fetchedAt, t) || e.stale != null && typeof e.stale != "boolean") throw Error("Invalid water response or source timestamp");
	let n = f(e.data.roosterRock, [
		"riverLevelFt",
		"todayLowFt",
		"todayHighFt",
		"waterTempF"
	], [
		"riverLevelAt",
		"todayLowAt",
		"todayHighAt",
		"waterTempSite",
		"levelTrend",
		"depthEstimate",
		"crossingAdvice",
		"crossingWindowNote",
		"waterClarity",
		"airQuality"
	]);
	for (let e of [
		"riverLevelAt",
		"todayLowAt",
		"todayHighAt"
	]) if (n[e] && !u(n[e], t)) throw Error("Invalid river observation timestamp");
	let r = f(e.data.sauvieIsland, [], [
		"swimStatusLabel",
		"lastSampleAt",
		"swimSummary",
		"parkingStatusLabel",
		"parkingNote",
		"parkingHref"
	]);
	return r.parkingHref = l(r.parkingHref) ?? null, {
		data: {
			fetchedAt: e.data.fetchedAt,
			roosterRock: n,
			sauvieIsland: r
		},
		stale: e.stale === !0,
		fromCache: e.fromCache === !0
	};
}
function m(e, t = Date.now()) {
	if (!e) return "unavailable";
	if (e.state === "loading" || e.state === "unavailable") return e.state;
	let n = [e.sourceAt, e.retrievedAt].map((e) => Date.parse(e || ""));
	return e.state === "stale" || n.some((e) => !Number.isFinite(e) || t - e > 9e5 || e > t + s) ? "stale" : "current";
}
function h(e, t, n = Date.now()) {
	let r = e?.data?.statuses.find((e) => e.placeId === t), i = m(e, n);
	return r && n - Date.parse(r.checkedAt) > 9e5 && (i = "stale"), {
		row: r,
		state: i
	};
}
function g(e) {
	return {
		state: "loading",
		data: null,
		source: e,
		retrievedAt: null,
		sourceAt: null
	};
}
function _(e, t, n, r = () => !1, i = (...e) => fetch(...e), a = Date.now) {
	let o = null, s = null, c = -Infinity, l = null;
	return function(u = !1) {
		return l || (!u && o && a() - c < (m(o, a()) === "current" ? 9e5 : 6e4) ? Promise.resolve({
			...o,
			state: m(o, a())
		}) : (l = Promise.resolve().then(async () => {
			try {
				let c = await i(e, {
					method: "GET",
					credentials: "omit",
					cache: "no-store",
					referrerPolicy: "no-referrer",
					signal: AbortSignal.timeout(25e3)
				});
				if (!c.ok) throw Error(`Source returned HTTP ${c.status}`);
				let l = t(await c.json(), a()), u = {
					state: r(l) ? "stale" : "current",
					data: l,
					source: e,
					retrievedAt: new Date(a()).toISOString(),
					sourceAt: n(l)
				};
				u.state = m(u, a()), s = u, o = u;
			} catch (t) {
				o = {
					...s ?? g(e),
					state: s ? "stale" : "unavailable",
					error: t instanceof Error ? t.message : "Source unavailable"
				};
			} finally {
				c = a(), l = null;
			}
			return o;
		}), l));
	};
}
var v = _(o.closures, d, (e) => e.checkedAt), y = _(o.water, p, (e) => e.data.fetchedAt, (e) => e.stale);
// src/cards/outz-live.ts
function b(e, t) {
	let n = (0, a.c)(15), [r, o] = (0, i.useState)(x), [s, c] = (0, i.useState)(null), [l, u] = (0, i.useState)(!1), [d, f] = (0, i.useState)(!1), [p, m] = (0, i.useState)(Date.now), h = (0, i.useRef)(0), g;
	n[0] === Symbol.for("react.memo_cache_sentinel") ? (g = async (e) => {
		let t = e === void 0 || e, n = h.current;
		u(!0);
		let r = await v(t);
		n === h.current && (o(r), u(!1), m(Date.now()));
	}, n[0] = g) : g = n[0];
	let _ = g, b;
	n[1] === Symbol.for("react.memo_cache_sentinel") ? (b = async (e) => {
		let t = e === void 0 || e, n = h.current;
		f(!0);
		let r = await y(t);
		n === h.current && (c(r), f(!1), m(Date.now()));
	}, n[1] = b) : b = n[1];
	let S = b, C;
	n[2] === Symbol.for("react.memo_cache_sentinel") ? (C = () => {
		_(!1);
		let e = setInterval(() => m(Date.now()), 3e4);
		return () => {
			h.current += 1, clearInterval(e);
		};
	}, n[2] = C) : C = n[2];
	let w;
	n[3] === e ? w = n[4] : (w = [e, _], n[3] = e, n[4] = w), (0, i.useEffect)(C, w);
	let T, E;
	n[5] !== e || n[6] !== t ? (T = () => {
		f(!1), t && ["rooster-rock", "sauvie-island"].includes(e) && S(!1);
	}, E = [
		e,
		t,
		S
	], n[5] = e, n[6] = t, n[7] = T, n[8] = E) : (T = n[7], E = n[8]), (0, i.useEffect)(T, E);
	let D;
	return n[9] !== l || n[10] !== r || n[11] !== p || n[12] !== s || n[13] !== d ? (D = {
		closures: r,
		water: s,
		closureLoading: l,
		waterLoading: d,
		now: p,
		refreshClosures: _,
		refreshWater: S
	}, n[9] = l, n[10] = r, n[11] = p, n[12] = s, n[13] = d, n[14] = D) : D = n[14], D;
}
function x() {
	return g(o.closures);
}
var S = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), C = (e, t) => {
	let n = l(e);
	return n ? `<a href="${S(n)}" target="_blank" rel="noopener noreferrer">${S(t)}</a>` : "";
}, w = (e) => e ? S(e) : "Not supplied", T = (e, t) => e === "open" ? "Source reports open" : e === "closed" ? "Source reports closed" : e === "seasonal" ? t === "winter" ? "Winter season closed" : "Closed for the season" : "Status unknown";
function E(e, t) {
	let n = t?.closures, { row: r, state: i } = h(n, e.id, t?.now ?? Date.now()), a = i === "current" && r && r.status !== "unknown", o = t?.closureLoading || i === "loading", s = a ? T(r.status, r.scope) : o && !r ? "Checking access…" : "Current access unverified";
	return `<section class="closure-card${a && ["closed", "seasonal"].includes(r.status) ? " is-closed" : ""}" data-closure-card="${S(e.id)}" aria-live="polite"><strong>${s}</strong>
    ${r && !a ? `<p>Last reported: ${T(r.status, r.scope)}${i === "stale" ? " · Stale" : ""}. This is not a current opening-status report.</p>` : ""}
    ${r ? `<p>Source checked ${w(r.checkedAt)}. Source does not provide an observation time.</p>${r.expectedOpening ? `<p>Source expected opening: ${S(r.expectedOpening)}. Subject to conditions; not a confirmed opening.</p>` : ""}` : "<p>No current verified status is available for this destination. Check the managing agency before visiting.</p>"}
    ${n?.retrievedAt ? `<p class="detail-footnote">Retrieved ${w(n.retrievedAt)}. Source checks expire after 15 minutes.</p>` : ""}
    ${n?.error ? `<p class="notice">Access refresh failed: ${S(n.error)}${r ? ". Last successful report remains visible with its original timestamp." : "."}</p>` : ""}
    <div class="action-row">${C(r?.sourceUrl || e.officialUrl, "Check official status")}${C(n?.source, "Outzide access feed")}<button type="button" data-action="refresh-access" ${o ? "disabled" : ""}>${o ? "Checking access…" : "Refresh access"}</button></div>
    <p class="detail-footnote">A source report is not permission to enter, a route guarantee or a safety assessment.</p></section>`;
}
function D(e, t) {
	if (!["rooster-rock", "sauvie-island"].includes(e.id)) return "";
	let n = t?.water, r = n?.data?.data, i = e.id === "rooster-rock", a = i ? r?.roosterRock : r?.sauvieIsland, s = t?.now ?? Date.now(), c = m(n, s), l = !!t?.waterLoading, u = `<div class="action-row"><button type="button" data-action="refresh-beach" ${l ? "disabled" : ""}>${l ? "Refreshing…" : "Refresh water & access"}</button>${i ? C(o.crossing, "Crossing source") : C(r?.sauvieIsland.parkingHref || o.parking, "Parking & permits") + C(o.swimGuide, "Water testing source")}${C(e.officialUrl, "Managing agency")}</div>`;
	if (!a) return `<section class="beach-live"><h3>Water & access</h3><p>${l ? "Loading public water & access data…" : n?.error ? "Water & access feed unavailable." : "No water readings retrieved yet. Open Conditions or refresh to check the public source."}</p>${n?.error ? `<p class="notice">${S(n.error)}. No readings are inferred.</p>` : ""}${u}</section>`;
	let d = (e, t, n, r) => `<div><dt>${S(e)}</dt><dd>${t == null || t === "" ? "Unavailable" : S(t)}<small>${n ? `Source observation / sample: ${w(n)}` : "Observation time not supplied"}${r ? " · " + S(r) : ""}</small></dd></div>`, f = "";
	if (i) {
		let e = r.roosterRock, t = s - Date.parse(e.riverLevelAt || ""), n = Number.isFinite(t) && t > 9e5 ? "Observation older than 15 minutes; not a current crossing assessment" : "Gauge height is not crossing depth";
		f = d("River height", e.riverLevelFt == null ? null : e.riverLevelFt.toFixed(2) + " ft · gauge height", e.riverLevelAt, n) + d("Water temperature", e.waterTempF == null ? null : Math.round(e.waterTempF) + "°F", null, e.waterTempSite || void 0) + d("Source daily low", e.todayLowFt == null ? null : e.todayLowFt.toFixed(2) + " ft", e.todayLowAt) + d("Source daily high", e.todayHighFt == null ? null : e.todayHighFt.toFixed(2) + " ft", e.todayHighAt) + d("Source river trend", e.levelTrend) + d("Source crossing estimate", e.depthEstimate, null, "Source estimate, not a measured depth or recommendation") + d("Source crossing report", e.crossingAdvice) + d("Source crossing-window note", e.crossingWindowNote) + d("Source water clarity estimate", e.waterClarity) + d("Source air quality report", e.airQuality);
	} else {
		let e = r.sauvieIsland;
		f = d("Most recent reported water test", e.swimStatusLabel, e.lastSampleAt, "Past sample result; not a real-time swimming-safety determination") + d("Source water-testing summary", e.swimSummary) + d("Source parking permit status", e.parkingStatusLabel) + d("Source parking details", e.parkingNote);
	}
	return `<section class="beach-live"><h3>Water & access</h3><p class="detail-footnote">Outzide public feed · ${c === "stale" ? "Stale source response" : "Source response available"}${n.data.fromCache ? " · Source cache" : ""}<br>Source fetched ${w(r.fetchedAt)}<br>Retrieved ${w(n?.retrievedAt)}. Fetch times are not observation times.</p>
    <p class="detail-footnote">Reported sources: ${S(a.source)}</p>
    ${c === "stale" ? "<p class=\"notice\">These readings are stale. Recheck the original sources before planning travel, swimming or a crossing.</p>" : ""}
    ${n?.error ? `<p class="notice">Water refresh failed: ${S(n.error)}. Last successful readings retain their original timestamps.</p>` : ""}
    ${a.error ? `<p class="notice">Source reports a partial failure: ${S(a.error)}. Individual values may be missing or out of date.</p>` : ""}
    <dl class="fact-list">${f}</dl>
    <p class="detail-footnote">Conditions can change after a reading. Missing timestamps mean freshness is unverified. A crossing estimate, historical water test or permit listing does not establish safe access.</p>${u}${C(n?.source, "Outzide water feed")}</section>`;
}
// src/cards/OutzDetails.tsx
var O = r();
function k({ entity: e, onClose: t, onAction: n, live: r, onTabChange: a, onRefreshWeather: o, onRefreshFire: s }) {
	let c = e.details?.sourceKind === "outdoor-api", l = (0, i.useRef)(null), [u, d] = (0, i.useState)("overview"), [f, p] = (0, i.useState)({
		posts: [],
		checkins: [],
		chat: {
			chatOpen: !1,
			messages: []
		},
		rating: {
			mine: 0,
			average: null,
			count: 0
		},
		followed: !1
	}), [m, h] = (0, i.useState)("Loading original destination card…"), [g, _] = (0, i.useState)("Local demo. No messages or check-ins are published."), v = b(e.id, u === "conditions"), y = (0, i.useMemo)(() => ({
		...r,
		closures: v.closures,
		water: v.water,
		closureLoading: v.closureLoading,
		waterLoading: v.waterLoading,
		now: v.now
	}), [
		r,
		v.closures,
		v.water,
		v.closureLoading,
		v.waterLoading,
		v.now
	]);
	return (0, i.useEffect)(() => {
		let t = !0;
		return import("./outz-detail-DokiaAhZ.js").then((n) => {
			t && h(n.renderOutzDetail(e, u, f, y));
		}).catch(() => h("Source detail card unavailable.")), () => {
			t = !1;
		};
	}, [
		e,
		u,
		f,
		y
	]), (0, i.useEffect)(() => {
		let r = l.current;
		if (!r) return;
		let i = (r) => {
			let i = r.target.closest("button");
			if (!i) return;
			let l = i.dataset.tab || i.dataset.openTab;
			if (l) {
				d(l), a?.(l);
				return;
			}
			let u = i.dataset.action;
			u === "locate-detail" || u === "share-place" || u === "forget-location" ? n?.(u, e) : u === "refresh-access" ? v.refreshClosures() : u === "refresh-beach" ? v.refreshWater() : u === "refresh-weather" ? o?.() : u === "refresh-fire" ? s?.() : u === "view-mapz" ? n?.("show-on-map", e) : u === "close-detail" || u === "minimize" ? t?.() : c && (u === "follow-destination" || i.dataset.liveRating || i.dataset.communityAct || i.dataset.liveDelete || i.dataset.liveUncheck) ? _("Read-only map preview. No follow, rating, check-in or message was sent.") : u === "follow-destination" ? p((e) => ({
				...e,
				followed: !e.followed
			})) : i.dataset.liveRating ? p((e) => ({
				...e,
				rating: {
					...e.rating,
					mine: Number(i.dataset.liveRating)
				}
			})) : i.dataset.communityAct ? _("Use the check-in or trip-wall form below. This is local demo data.") : i.dataset.liveDelete ? p((e) => ({
				...e,
				posts: e.posts.filter((e) => String(e.id) !== i.dataset.liveDelete)
			})) : i.dataset.liveUncheck ? p((e) => ({
				...e,
				checkins: [],
				chat: {
					...e.chat,
					chatOpen: !1
				}
			})) : u && (n?.(u, e), _(`${u}: local preview only. Use official source links for current information.`));
		}, u = (e) => {
			if (e.preventDefault(), c) {
				_("Read-only map preview. No check-in or message was sent.");
				return;
			}
			let t = e.target, n = Object.fromEntries(new FormData(t));
			t.id === "checkin-form" ? p((e) => ({
				...e,
				checkins: [{
					id: 1,
					isMine: !0,
					isAnonymous: !!n.anonymous,
					calendarDate: t.querySelector("#trip-date")?.value,
					arrivalHour: n.arrival,
					departHour: n.departure,
					note: n.note
				}],
				chat: {
					...e.chat,
					chatOpen: !n.anonymous
				}
			})) : t.id === "chat-form" ? p((e) => ({
				...e,
				chat: {
					...e.chat,
					messages: [...e.chat.messages, {
						displayName: "You · demo",
						body: n.message
					}]
				}
			})) : t.id === "post-form" ? p((e) => ({
				...e,
				posts: [...e.posts, {
					id: Date.now(),
					displayName: "You · demo",
					body: n.body,
					postKind: n.kind,
					tripDate: n.date,
					isMine: !0,
					comments: []
				}]
			})) : t.dataset.liveReply && p((e) => ({
				...e,
				posts: e.posts.map((e) => String(e.id) === t.dataset.liveReply ? {
					...e,
					comments: [...e.comments, {
						displayName: "You · demo",
						body: n.body
					}]
				} : e)
			})), _("Saved only in this local preview.");
		};
		return r.addEventListener("click", i), r.addEventListener("submit", u), () => {
			r.removeEventListener("click", i), r.removeEventListener("submit", u);
		};
	}, [
		e,
		t,
		n,
		a,
		o,
		s,
		v.refreshClosures,
		v.refreshWater
	]), /* @__PURE__ */ (0, O.jsxs)("section", {
		className: "outz-location-card",
		children: [/* @__PURE__ */ (0, O.jsx)("div", {
			ref: l,
			className: "actual-outz-details",
			style: { "--c": e.accent },
			dangerouslySetInnerHTML: { __html: m }
		}), (u === "community" || g !== "Local demo. No messages or check-ins are published.") && /* @__PURE__ */ (0, O.jsx)("p", {
			className: "outz-local-status",
			role: "status",
			children: g
		})]
	});
}
export { k as OutzDetails, E as n, D as t };
