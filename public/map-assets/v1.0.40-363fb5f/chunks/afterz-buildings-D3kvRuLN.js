import { r as e } from "./maplibre-gl-DDp2wooO.js";
function t(e) {
	let t = Math.max(0, Math.min(1, (e - 12) / 3));
	return t * t * (3 - 2 * t);
}
var n = [[-122.86, 45.42], [-122.46, 45.655]];
function r(e) {
	return e.cameraForBounds(n, {
		bearing: 0,
		pitch: 0,
		maxZoom: 12,
		absolutePadding: !0,
		padding: {
			top: 96,
			left: 25,
			right: 25,
			bottom: 108
		}
	});
}
function i(n) {
	let i = n.getContainer(), a = n.getMinZoom(), o = new globalThis.Map(), s = () => {
		for (let e of n.getStyle()?.layers ?? []) {
			if (e.type !== "fill-extrusion" || e.id.startsWith("demo-afterz-") || o.has(e.id)) continue;
			let t = e.minzoom ?? 0, r = e.maxzoom ?? 24;
			t >= 12 || r <= 12 || (o.set(e.id, [t, r]), n.setLayerZoomRange(e.id, 12, r));
		}
	}, c = () => {
		o = new globalThis.Map(), s();
	}, l = () => {
		let e = r(n);
		e?.zoom != null && n.setMinZoom(e.zoom);
	}, u = () => {
		let e = n.getZoom();
		i.classList.toggle("afterz-flat", e < 12), i.style.setProperty("--afterz-extra", `${(t(e) * 29).toFixed(2)}px`);
	}, d = () => {
		let t = r(n);
		t?.zoom == null || n.getZoom() > t.zoom + .01 || t.center && n.getCenter().distanceTo(e.convert(t.center)) < 25 && n.getPitch() < .1 && Math.abs(n.getBearing()) < .1 || n.jumpTo({
			...t,
			pitch: 0,
			bearing: 0
		});
	};
	return s(), l(), u(), n.on("style.load", c), n.on("resize", l), n.on("zoom", u), n.on("zoomend", d), () => {
		n.off("style.load", c), n.off("resize", l), n.off("zoom", u), n.off("zoomend", d), i.classList.remove("afterz-flat"), i.style.removeProperty("--afterz-extra"), n.setMinZoom(a);
		for (let [e, [t, r]] of o) n.getLayer(e) && n.setLayerZoomRange(e, t, r);
	};
}
// src/map/afterz-buildings.ts
var a = "#FFDD00", o = {
	source: "demo-afterz-building-selection",
	flat: "demo-afterz-building-flat",
	solid: "demo-afterz-building-solid",
	basePrefix: "demo-afterz-basemap-"
};
function s(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.layers) {
		if (n.id.startsWith("demo-") || !("source" in n) || typeof n.source != "string" || !("source-layer" in n)) continue;
		let r = n["source-layer"];
		if (!r || !/^buildings?$/.test(r) || e.sources[n.source]?.type !== "vector") continue;
		let i = `${n.source}/${r}`, a = t.get(i);
		t.set(i, {
			source: n.source,
			sourceLayer: r,
			hasExtrusion: !!a?.hasExtrusion || n.type === "fill-extrusion"
		});
	}
	return [...t.values()];
}
function c(e) {
	if (typeof e != "number" && !(typeof e == "string" && /^\d+(\.\d+)?$/.test(e.trim()))) return null;
	let t = Number(e);
	return Number.isFinite(t) && t >= 0 && t <= 2e3 ? t : null;
}
function l(e, t) {
	for (let n of t) {
		let t = c(e?.[n]);
		if (t !== null) return t;
	}
	return null;
}
function u(e) {
	return e.length >= 4 && e.every((e) => e.length >= 2 && e.slice(0, 2).every(Number.isFinite) && Math.abs(e[0]) <= 180 && Math.abs(e[1]) <= 90) && e[0][0] === e.at(-1)[0] && e[0][1] === e.at(-1)[1];
}
function d(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (Number(r?.properties?.layer) < 0) continue;
		let e = r?.geometry;
		if (!e || !["Polygon", "MultiPolygon"].includes(e.type)) continue;
		let i = e.type === "Polygon" ? [e.coordinates] : e.coordinates;
		if (!Array.isArray(i) || !i.length || i.some((e) => !Array.isArray(e) || !e.length || e.some((e) => !Array.isArray(e) || !u(e)))) continue;
		let a = l(r.properties, ["render_height", "height"]), o = l(r.properties, ["render_min_height", "min_height"]) ?? 0, s = `${t.source}/${t.sourceLayer}/${r.id ?? JSON.stringify(e)}`, c = n.get(s), d = a !== null && a > o ? a : null;
		if (c) {
			let e = c.parts, t = new Map(e.map((e) => [JSON.stringify(e.geometry.coordinates), e]));
			for (let n of i) {
				let r = JSON.stringify(n), i = t.get(r);
				if (i) (i.height !== d || i.base !== o) && (i.height = null);
				else {
					let i = {
						geometry: {
							type: "Polygon",
							coordinates: structuredClone(n)
						},
						height: d,
						base: o
					};
					e.push(i), t.set(r, i);
				}
			}
			c.geometry = {
				type: "MultiPolygon",
				coordinates: e.map((e) => e.geometry.coordinates)
			}, (c.height !== d || c.base !== o) && (c.height = null);
		} else {
			let r = structuredClone(e), i = (r.type === "Polygon" ? [r.coordinates] : r.coordinates).map((e) => ({
				geometry: {
					type: "Polygon",
					coordinates: e
				},
				height: d,
				base: o
			}));
			n.set(s, {
				key: s,
				source: t.source,
				sourceLayer: t.sourceLayer,
				geometry: r,
				height: d,
				base: o,
				parts: i
			});
		}
	}
	return [...n.values()];
}
function f(e, t, n) {
	let r = n[0] - t[0], i = n[1] - t[1], a = (e[0] - t[0]) * i - (e[1] - t[1]) * r;
	return Math.abs(a) < 1e-15 && e[0] >= Math.min(t[0], n[0]) && e[0] <= Math.max(t[0], n[0]) && e[1] >= Math.min(t[1], n[1]) && e[1] <= Math.max(t[1], n[1]);
}
function p(e, t) {
	let n = !1;
	for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
		let a = t[r], o = t[i];
		if (f(e, a, o)) return !0;
		a[1] > e[1] != o[1] > e[1] && e[0] < (o[0] - a[0]) * (e[1] - a[1]) / (o[1] - a[1]) + a[0] && (n = !n);
	}
	return n;
}
function m(e, t) {
	return (t.type === "Polygon" ? [t.coordinates] : t.coordinates).some((t) => p(e, t[0]) && !t.slice(1).some((t) => p(e, t)));
}
function h(e, t, n, r = !0) {
	return e.map((e) => {
		let i = t.flatMap((t) => {
			let { parts: n, ...r } = t, i = n ?? (t.geometry.type === "Polygon" ? [t.geometry.coordinates] : t.geometry.coordinates).map((e) => ({
				geometry: {
					type: "Polygon",
					coordinates: e
				},
				height: t.height,
				base: t.base
			}));
			return i.filter((t) => m(e.coordinate, t.geometry)).map((e) => ({
				...r,
				...e,
				key: i.length === 1 ? t.key : `${t.key}/footprint/${JSON.stringify(e.geometry.coordinates)}`
			}));
		});
		return i.length > 1 ? {
			...e,
			status: "ambiguous"
		} : i.length === 1 ? {
			...e,
			status: i[0].height === null ? "flat" : "matched",
			building: i[0]
		} : {
			...e,
			status: r ? n ? "missing" : "loading" : "unavailable"
		};
	});
}
var g = /* @__PURE__ */ new WeakMap();
function _(e) {
	for (let t of e.getStyle()?.layers || []) (t.id.startsWith(o.basePrefix) || [o.flat, o.solid].includes(t.id)) && e.removeLayer(t.id);
	e.getSource(o.source) && e.removeSource(o.source), g.delete(e);
}
export { d as a, h as i, s as n, i as o, _ as r, a as t };
