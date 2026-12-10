import { c as e, i as t, l as n, n as r, o as i, s as a, t as o } from "./chunks/maplibre-gl-Dg0u7JJc.js";
import { a as s, i as c, o as l, r as u, t as d } from "./chunks/afterz-buildings-zDaFYv2t.js";
// node_modules/react/cjs/react.production.js
var f = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function ee() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function te(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var k = /\/+/g;
	function ne(e, t) {
		return typeof e == "object" && e && e.key != null ? te("" + e.key) : t.toString(36);
	}
	function A(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ee, ee) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function re(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, re(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ne(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(k, "$&/") + "/"), re(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(k, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ne(a, u), c += re(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ne(a, u++), c += re(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return re(A(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function j(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return re(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ae = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function oe(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ee, ae);
		} catch (e) {
			ae(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function M(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else oe(M.bind(null, e));
	}
	var se = {
		map: j,
		forEach: function(e, t, n) {
			j(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return j(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return j(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = se, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = M, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = oe, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), p = /* @__PURE__ */ e(((e, t) => {
	t.exports = f();
})), m = /* @__PURE__ */ e(((e) => {
	var t = p().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	e.c = function(e) {
		return t.H.useMemoCache(e);
	};
})), h = /* @__PURE__ */ e(((e, t) => {
	t.exports = m();
})), g = /* @__PURE__ */ n(p(), 1), _ = h(), v = {
	fetchedAt: "2026-09-22T05:11:39.477Z",
	places: [
		{
			id: "rooster-rock",
			name: "Rooster Rock",
			lat: 45.544244,
			lng: -122.236095,
			kind: "beach",
			region: "Columbia River · Corbett, OR",
			state: "OR",
			detail: "Wide-open river days, sandy banks, and a familiar place to find your people.",
			note: "Check the river crossing, access to the clothing-optional area, parking, and weather before you go.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=126",
			sourceName: "Oregon State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=126",
			coordinateCheckedAt: "2026-09-22T23:02:50.430Z",
			special: !0
		},
		{
			id: "sauvie-island",
			name: "Sauvie Island",
			lat: 45.793,
			lng: -122.789,
			kind: "beach",
			region: "Collins Beach · Sauvie Island, OR",
			state: "OR",
			detail: "An island afternoon at Collins Beach. Slow down, settle in, and stay for the river.",
			note: "Check Collins Beach access, island parking permits, water quality, and weather before you go.",
			officialUrl: "https://myodfw.com/sauvie-island-wildlife-area-visitors-guide",
			sourceName: "Oregon Department of Fish and Wildlife",
			special: !0
		},
		{
			id: "silver-falls",
			name: "Silver Falls State Park",
			lat: 44.876667,
			lng: -122.64805,
			kind: "camp",
			region: "Campground · Trail of Ten Falls · Silverton, OR",
			state: "OR",
			detail: "Campground · Trail of Ten Falls · Silverton, OR",
			note: "Camping",
			officialUrl: "https://stateparks.oregon.gov/?do=park.profile&parkId=151",
			sourceName: "Oregon Parks and Recreation Department"
		},
		{
			id: "cape-lookout",
			name: "Cape Lookout State Park",
			lat: 45.36682,
			lng: -123.962148,
			kind: "coastcamp",
			region: "Camping · Cape Trail · Tillamook, OR",
			state: "OR",
			detail: "Camping · Cape Trail · Tillamook, OR",
			note: "Camping",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=134",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=134",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "beacon-rock",
			name: "Beacon Rock State Park",
			lat: 45.627945598453,
			lng: -122.02392006929,
			kind: "camp",
			region: "Camping · Gorge trails · Skamania, WA",
			state: "WA",
			detail: "Camping · Gorge trails · Skamania, WA",
			note: "Road access: Yes",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/beacon-rock-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/beacon-rock-state-park",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "stub-stewart",
			name: "L.L. \"Stub\" Stewart State Park",
			lat: 45.73905,
			lng: -123.199461,
			kind: "camp",
			region: "Camping · Multi-use trails · Oregon Coast Range",
			state: "OR",
			detail: "Camping · Multi-use trails · Oregon Coast Range",
			note: "Camping",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=75",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=75",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "memaloose",
			name: "Memaloose State Park",
			lat: 45.695222,
			lng: -121.3362411,
			kind: "watercamp",
			region: "Campground · Columbia River Gorge · Near The Dalles, OR",
			state: "OR",
			detail: "Campground · Columbia River Gorge · Near The Dalles, OR",
			note: "Camping",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=118",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=118",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "usfs-8156.004621",
			name: "370/380 Junction Trailhead",
			lat: 44.04868611,
			lng: -121.6553444,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38832",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: .1,
			routeName: "Metolious-Windigo Connector",
			routeIds: [8619817]
		},
		{
			id: "usfs-8157.004621",
			name: "370/4601 Junction Trailhead",
			lat: 44.05996111,
			lng: -121.5978111,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 5.9,
			routeName: "Mrazek",
			routeIds: [8590277]
		},
		{
			id: "usfs-6795235010602",
			name: "44 Trails Hub",
			lat: 45.419003,
			lng: -121.527552,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 13.5,
			routeName: "Surveyors Ridge",
			routeIds: [8570084]
		},
		{
			id: "usfs-5179010262",
			name: "Abbott Creek Campground",
			lat: 42.69711,
			lng: -122.49184,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=69654",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6961801010602",
			name: "Acker Divide",
			lat: 43.210278,
			lng: -122.516667,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status. The recreation waypoint and mapped trail are separated in the source data; confirm your arrival point with USFS.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 6.9,
			routeName: "Acker Divide",
			routeIds: [
				8600816,
				8601417,
				8601418
			]
		},
		{
			id: "usfs-5030010262",
			name: "Acorn Woman Lakes",
			lat: 42.03518674,
			lng: -123.0256072,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=70358",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5719010274",
			name: "Adams Fork Campground",
			lat: 46.339542,
			lng: -121.647473,
			kind: "camp",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31186",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6171012010602",
			name: "Adams Mountain",
			lat: 43.623383,
			lng: -122.7257,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 4.3,
			routeName: "Knott",
			routeIds: [8599583]
		},
		{
			id: "usfs-6155010414",
			name: "Alder Dune (Campground & Trailheads)",
			lat: 44.0683346,
			lng: -124.1017401,
			kind: "coastcamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42333",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5117010324",
			name: "Alder Flat",
			lat: 45.0812,
			lng: -122.0546,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52872",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .8,
			routeName: "Alder Flat",
			routeIds: [8572381]
		},
		{
			id: "usfs-3254060010602",
			name: "Alder Springs",
			lat: 44.433311,
			lng: -121.357779,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/ochoco/recarea/?recid=38278",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 2.8,
			routeName: "Alder Springs",
			routeIds: [8588181]
		},
		{
			id: "usfs-5017.005631",
			name: "Alder Springs",
			lat: 44.17788,
			lng: -121.91032,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4358",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5183010262",
			name: "Alkali Falls",
			lat: 43.0657,
			lng: -122.3634,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=69660",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 37.3,
			routeName: "West Ohv",
			routeIds: [8573516]
		},
		{
			id: "usfs-5326.004621",
			name: "Allen Springs",
			lat: 44.52814167,
			lng: -121.6273389,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38566",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5313.004621",
			name: "Allingham",
			lat: 44.4712,
			lng: -121.6377583,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38568",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5434010324",
			name: "Alpine",
			lat: 45.32198,
			lng: -121.70389,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53338",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5054.005621",
			name: "Alpine (1910/683)",
			lat: 43.80194444,
			lng: -122.49888889,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 15.4,
			routeName: "Alpine",
			routeIds: [8628030]
		},
		{
			id: "usfs-5094.005641",
			name: "Alpine (Lower)",
			lat: 43.7525,
			lng: -122.52111111,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 15.4,
			routeName: "Alpine",
			routeIds: [8628030]
		},
		{
			id: "usfs-5026.005621",
			name: "Alpine (Rd 1825/1912)",
			lat: 43.88333333,
			lng: -122.48944444,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 15.4,
			routeName: "Alpine",
			routeIds: [8628030]
		},
		{
			id: "usfs-5027.005621",
			name: "Alpine (Road 1912)",
			lat: 43.90166667,
			lng: -122.46444444,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 15.4,
			routeName: "Alpine",
			routeIds: [8628030]
		},
		{
			id: "usfs-5067.005621",
			name: "Alpine (Windy Pass)",
			lat: 43.83444444,
			lng: -122.48194444,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 15.4,
			routeName: "Alpine",
			routeIds: [8628030]
		},
		{
			id: "usfs-5129010262",
			name: "Alta Lake",
			lat: 42.705311,
			lng: -122.284382,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=69664",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 6.3,
			routeName: "Alta Lake",
			routeIds: [8580304, 8638830]
		},
		{
			id: "usfs-5164010262",
			name: "Anderson Mountain",
			lat: 42.975,
			lng: -122.4628,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 18,
			routeName: "Rogue Umpqua Divide",
			routeIds: [8600965]
		},
		{
			id: "usfs-296847010602",
			name: "Angel's Rest Trailhead",
			lat: 45.5606,
			lng: -122.1716,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4,
			routeName: "Angels Rest",
			routeIds: [8568887]
		},
		{
			id: "usfs-5031010372",
			name: "Annie Creek Campground And Sno-Park",
			lat: 42.760874,
			lng: -122.059064,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/fremont-winema/recarea/?recid=59833",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5136.004991",
			name: "Antelope Reservoir",
			lat: 44.00599967,
			lng: -120.3899244,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/ochoco/recarea/?recid=38784",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5254010381",
			name: "Antler Trailhead / Horse Camp",
			lat: 42.959298,
			lng: -121.247602,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/fremont-winema/recarea/?recid=59899",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 1.4,
			routeName: "Antler Loop Trail",
			routeIds: [8575384]
		},
		{
			id: "usfs-7632.004731",
			name: "Ape Canyon Trailhead",
			lat: 46.165526,
			lng: -122.09105,
			kind: "trail",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=47014",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3.9,
			routeName: "Ape Canyon",
			routeIds: [8577309]
		},
		{
			id: "usfs-5463010371",
			name: "Apple Creek",
			lat: 43.30522,
			lng: -122.6758,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/umpqua/recarea/?recid=63664",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6131010414",
			name: "Archie Knowles",
			lat: 44.02121,
			lng: -123.80313,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5156010324",
			name: "Armstrong",
			lat: 45.162761,
			lng: -122.152211,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52878",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-10990010371",
			name: "Ash Flat",
			lat: 43.04488,
			lng: -122.7316,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/umpqua/recreation/recarea/?recid=64838",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5029010372",
			name: "Aspen Point Campground",
			lat: 42.385356,
			lng: -122.213049,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/fremont-winema/recarea/?recid=59725",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5087.005641",
			name: "Aubrey Mountain",
			lat: 43.73444444,
			lng: -122.39055556,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .3,
			routeName: "Aubrey Mountain Tie",
			routeIds: [8595809]
		},
		{
			id: "usfs-5287010381",
			name: "Augur Creek",
			lat: 42.512278,
			lng: -120.707047,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/fremont-winema/recarea/?recid=59887",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 11.3,
			routeName: "Dead Horse Rim",
			routeIds: [8575716]
		},
		{
			id: "usfs-5231010526",
			name: "Azalea Lake East Trailhead",
			lat: 42.701,
			lng: -124.08,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=69998",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 1.4,
			routeName: "Azelea Lake",
			routeIds: [8614839]
		},
		{
			id: "usfs-11226010526",
			name: "Azalea Lake West Trailhead",
			lat: 42.219,
			lng: -123.786,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: .6,
			routeName: "Babyfoot Lake",
			routeIds: [8626503]
		},
		{
			id: "usfs-5315.005181",
			name: "Babyfoot Lake",
			lat: 42.22500001,
			lng: -123.79300001,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=70426",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.7,
			routeName: "Babyfoot Lake Rim",
			routeIds: [8629840]
		},
		{
			id: "usfs-6432979010602",
			name: "Bachelor Mountain",
			lat: 44.617772,
			lng: -122.034343,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recreation/recarea/?recid=4265",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.8,
			routeName: "Bachelor Mountain",
			routeIds: [8618872]
		},
		{
			id: "usfs-5993.004901",
			name: "Badger Creek",
			lat: 45.2574,
			lng: -121.3908,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 12.1,
			routeName: "Badger Creek",
			routeIds: [
				8568694,
				8568866,
				8571219,
				8572282
			]
		},
		{
			id: "usfs-5051010324",
			name: "Badger Lake",
			lat: 45.3038,
			lng: -121.5564,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52784",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6015.004901",
			name: "Badger Lake",
			lat: 45.28541652,
			lng: -121.5468118,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 6.1,
			routeName: "Boulder Creek",
			routeIds: [8571956]
		},
		{
			id: "usfs-4290630010602",
			name: "Bagby Campground",
			lat: 44.95402,
			lng: -122.17943,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=79271",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5147010324",
			name: "Bagby Trail Trailhead/Parking",
			lat: 44.95444444,
			lng: -122.1683333,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "OPEN",
			note: "OPEN",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52880",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 12.8,
			routeName: "Bagby",
			routeIds: [
				8567390,
				8567517,
				8567519,
				8567544,
				8567593,
				8568233,
				8568255,
				8568256,
				8569853,
				8570182,
				8571006,
				8571481,
				8572344
			]
		},
		{
			id: "usfs-6146010414",
			name: "Baker Beach (Trailhead & Campground)",
			lat: 44.087483,
			lng: -124.11836,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42345",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .4,
			routeName: "Baker Beach",
			routeIds: [8564809]
		},
		{
			id: "usfs-6433005010602",
			name: "Bald Butte",
			lat: 44.810387,
			lng: -121.881967,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: .4,
			routeName: "Rapidan",
			routeIds: [8626397]
		},
		{
			id: "usfs-11370010324",
			name: "Balfour-Klickitat",
			lat: 45.699444,
			lng: -121.291667,
			kind: "trail",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/crgnsa/recarea/?recid=29880",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .7,
			routeName: "Balfour-Klickitat Day Use",
			routeIds: [8567800]
		},
		{
			id: "usfs-5198.004991",
			name: "Bandit Spring Snopark",
			lat: 44.48649939,
			lng: -120.3971163,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/ochoco/recarea/?recid=38678",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 1.7,
			routeName: "Ponderosa Loop",
			routeIds: [8589110]
		},
		{
			id: "usfs-3254340010602",
			name: "Baneberry",
			lat: 44.34166666,
			lng: -120.3561111,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/ochoco/recarea/?recid=80975",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .8,
			routeName: "Baneberry",
			routeIds: [8589127]
		},
		{
			id: "usfs-5233010526",
			name: "Barklow Mountain",
			lat: 42.771,
			lng: -124.144,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=70010",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4,
			routeName: "Barklow Mountain",
			routeIds: [
				8580930,
				8589463,
				8593721
			]
		},
		{
			id: "usfs-11231010526",
			name: "Barklow Mountain North",
			lat: 42.752,
			lng: -124.156,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4,
			routeName: "Barklow Mountain",
			routeIds: [
				8580930,
				8589463,
				8593721
			]
		},
		{
			id: "usfs-11232010526",
			name: "Barklow Mountain West",
			lat: 42.747,
			lng: -124.182,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4,
			routeName: "Barklow Mountain",
			routeIds: [
				8580930,
				8589463,
				8593721
			]
		},
		{
			id: "usfs-5090010324",
			name: "Barlow Creek",
			lat: 45.236301,
			lng: -121.626001,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53134",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5081010324",
			name: "Barlow Crossing",
			lat: 45.2172,
			lng: -121.6114,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53136",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6433007010602",
			name: "Battle Axe",
			lat: 44.825247,
			lng: -122.124807,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4.3,
			routeName: "Battle Axe Creek",
			routeIds: [
				8618880,
				8618881,
				8618883,
				8626310
			]
		},
		{
			id: "usfs-6537271010602",
			name: "Battle Lake",
			lat: 45.30762,
			lng: -123.75,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recreation/recarea/?recid=80524",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .6,
			routeName: "Battle Lake",
			routeIds: [8565368]
		},
		{
			id: "usfs-5326.005181",
			name: "Bear Camp Ridge - Fsr 23",
			lat: 42.626,
			lng: -123.833,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=70438",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 5.3,
			routeName: "Bearcamp Ridge",
			routeIds: [8637874]
		},
		{
			id: "usfs-5357.005571",
			name: "Bear Mountain",
			lat: 43.5175,
			lng: -122.21888889,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.5,
			routeName: "Bear Mountain",
			routeIds: [
				8591325,
				8592481,
				8592482,
				8592654,
				8601291,
				8601382
			]
		},
		{
			id: "usfs-5076010324",
			name: "Bear Springs",
			lat: 45.116725,
			lng: -121.531659,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52786",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5347.004621",
			name: "Bear Valley T.H.",
			lat: 44.51999167,
			lng: -121.7641889,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=81750",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 2.5,
			routeName: "Minto Lake",
			routeIds: [8610971]
		},
		{
			id: "usfs-5452.005571",
			name: "Bearbones",
			lat: 43.545436,
			lng: -122.524128,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: .3,
			routeName: "Nfst-5850018",
			routeIds: [8602263]
		},
		{
			id: "usfs-10109010526",
			name: "Bearcamp Ridge - Brandy Peak",
			lat: 42.602163,
			lng: -123.881544,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=70440",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 5.3,
			routeName: "Bearcamp Ridge",
			routeIds: [8637874]
		},
		{
			id: "usfs-10110010526",
			name: "Bearcamp Ridge - High Ridge",
			lat: 42.6259164,
			lng: -123.8349326,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 5.3,
			routeName: "Bearcamp Ridge",
			routeIds: [8637874]
		},
		{
			id: "usfs-5615010274",
			name: "Beaver Campground",
			lat: 45.85663,
			lng: -121.95679,
			kind: "camp",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31708",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5663497010602",
			name: "Beaver Creek (Sweet Creek)",
			lat: 43.94119,
			lng: -123.891433,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recreation/recarea/?recid=42675&actid=50",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 2.1,
			routeName: "Sweet Creek",
			routeIds: [8596130]
		},
		{
			id: "usfs-5084010262",
			name: "Beaver Dam Campground",
			lat: 42.30401,
			lng: -122.36701,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/rogue-siskiyou/recarea/?recid=69670",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5344010371",
			name: "Beaver Swamp",
			lat: 43.09346,
			lng: -122.5171,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/umpqua/recarea/?recid=80574",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.1,
			routeName: "Beaver Swamp",
			routeIds: [8600815, 8601199]
		},
		{
			id: "usfs-5013.005621",
			name: "Bedrock Campground",
			lat: 43.97305556,
			lng: -122.5455556,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4485",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-7676.004621",
			name: "Benham West",
			lat: 43.93908333,
			lng: -121.4140306,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38292",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .2,
			routeName: "Benham Falls Overlook",
			routeIds: [8586772]
		},
		{
			id: "usfs-5444.005571",
			name: "Benson Lake Trailhead",
			lat: 44.21366667,
			lng: -121.89208333,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4.3,
			routeName: "Benson",
			routeIds: [8630230, 8636760]
		},
		{
			id: "usfs-7113.004731",
			name: "Berry Patch Trailhead",
			lat: 46.466922,
			lng: -121.526359,
			kind: "trail",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31198",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: .1,
			routeName: "Snowgrass",
			routeIds: [8578371]
		},
		{
			id: "usfs-5059.005641",
			name: "Betty Lake",
			lat: 43.67166667,
			lng: -122.01861111,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=81420",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.9,
			routeName: "Betty Lake",
			routeIds: [8630374]
		},
		{
			id: "usfs-5082.005641",
			name: "Big Bunchgrass",
			lat: 43.687185,
			lng: -122.160273,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 24.5,
			routeName: "Eugene To Pacific Crest",
			routeIds: [8636904]
		},
		{
			id: "usfs-5041.004621",
			name: "Big Cove Boat-In",
			lat: 43.84591944,
			lng: -121.867525,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38802",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-7674.004621",
			name: "Big Eddy",
			lat: 43.97721945,
			lng: -121.409925,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38302",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 3,
			routeName: "Deschutes River Mtn. Bike",
			routeIds: [8611217]
		},
		{
			id: "usfs-6124010414",
			name: "Big Elk",
			lat: 44.54416667,
			lng: -123.7219444,
			kind: "camp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42371",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6909.004731",
			name: "Big Hollow Trailhead",
			lat: 45.927063,
			lng: -121.980476,
			kind: "trail",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31988",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3,
			routeName: "Big Hollow",
			routeIds: [8578727]
		},
		{
			id: "usfs-6928.004731",
			name: "Big Huckleberry Pct Trailhead",
			lat: 45.82836,
			lng: -121.83437,
			kind: "trail",
			region: "National Forest · WA",
			state: "WA",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: null,
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !1,
			routeMiles: 37.9,
			routeName: "Pcnst",
			routeIds: [8577929]
		},
		{
			id: "usfs-5004.005631",
			name: "Big Lake",
			lat: 44.37807,
			lng: -121.87047,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4359",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5000.005631",
			name: "Big Lake West",
			lat: 44.3772749,
			lng: -121.8806893,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "Explore this Forest Service recreation site.",
			note: "Listed in the USFS recreation inventory. This is not a current access or closure status.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4361",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "we-moon-land",
			name: "We'Moon Land",
			kind: "stay",
			region: "Oregon · about an hour outside Portland",
			state: "OR",
			detail: "Private residential womyn's land community on 52 acres of forests and fields, hosting visitors, camping, retreats, workshops, and land workdays.",
			note: "This is a private residential community, not a walk-in campground. Contact the operator before planning a visit; its public site does not publish an exact visitor address.",
			officialUrl: "https://wemoonland.org/",
			sourceName: "Operator listing"
		},
		{
			id: "bamboo-acres",
			name: "Bamboo Acres",
			lat: 42.2457,
			lng: -122.7884,
			kind: "stay",
			region: "Talent, OR · Southern Oregon",
			state: "OR",
			detail: "Private, clothing-optional getaway in Talent with lodging, glamping, tent camping, and limited dry RV space.",
			note: "For men 21+; make reservations with the operator and confirm availability, arrival details, and dry-camping limits before driving.",
			officialUrl: "https://www.bambooacres.org/",
			sourceName: "Operator listing"
		},
		{
			id: "triangle-recreation-camp",
			name: "Triangle Recreation Camp",
			lat: 48.075589,
			lng: -121.59269,
			kind: "stay",
			region: "Granite Falls, WA · Pacific Northwest",
			state: "WA",
			detail: "LGBTQ+ owned and operated 80-acre campground with tent and RV camping, trails, mountain views, and river access in the Cascade foothills.",
			note: "For LGBTQ+ adults 21+. Book overnight camping or a day-use pass with the operator before visiting. The camp is open mid-April through early October; download directions before heading east of Granite Falls, where there is no cell service.",
			officialUrl: "https://www.camptrc.org/",
			sourceName: "Operator listing"
		},
		{
			id: "umpquas-last-resort",
			name: "Umpqua's Last Resort",
			lat: 43.304,
			lng: -122.804,
			kind: "stay",
			region: "Dry Creek · North Umpqua River, OR",
			state: "OR",
			detail: "Private RV park and campground with RV sites, glamping tents, cabins, and river access.",
			note: "Confirm reservations, seasonal conditions, and local access directly with the operator before driving.",
			officialUrl: "https://www.golastresort.com/about-us",
			sourceName: "Operator listing"
		},
		{
			id: "route-8579664",
			name: "Maple Pass",
			lat: 48.5166,
			lng: -120.7358,
			kind: "trail",
			region: "Washington · National Forest",
			state: "WA",
			detail: "Explore the Maple Pass trail in Washington.",
			note: "Waypoint marks the published access trailhead. Check current road access, permits and conditions with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=59387",
			sourceName: "USFS National Forest System Trails",
			locationPrecision: "agency-trailhead",
			coordinateSource: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?f=pjson&where=site_cn%3D%275236010553%27&outFields=site_name,latitude,longitude",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			routeMatch: !0,
			routeMiles: 6.2,
			routeName: "Maple Pass",
			routeIds: [8579664]
		},
		{
			id: "route-8594524",
			name: "Lake 22",
			lat: 48.07700001,
			lng: -121.7457,
			kind: "trail",
			region: "Washington · National Forest",
			state: "WA",
			detail: "Explore the Lake 22 trail in Washington.",
			note: "Waypoint marks the published access trailhead. Check current road access, permits and conditions with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/visit",
			sourceName: "USFS National Forest System Trails",
			locationPrecision: "agency-trailhead",
			coordinateSource: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?f=pjson&where=site_cn%3D%275363010357%27&outFields=site_name,latitude,longitude",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			routeMatch: !0,
			routeMiles: 2.9,
			routeName: "Lake 22",
			routeIds: [8594524, 8606676]
		},
		{
			id: "route-8569148",
			name: "Snow Lake",
			lat: 47.44565,
			lng: -121.42365,
			kind: "trail",
			region: "Alpental · Snoqualmie Pass, WA",
			state: "WA",
			detail: "Explore the Snow Lake trail in Washington.",
			note: "Waypoint marks the Forest Service Snow Lake trailhead at Alpental. Check permits, parking and current conditions before visiting.",
			officialUrl: "https://www.wta.org/go-hiking/hikes/snow-lake-1",
			sourceName: "USFS National Forest System Trails",
			locationPrecision: "agency-trailhead",
			coordinateSource: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?f=pjson&where=site_cn%3D%275137010357%27&outFields=site_name,latitude,longitude",
			coordinateCheckedAt: "2026-09-22T23:02:50.434Z",
			routeMatch: !0,
			routeMiles: 3.2,
			routeName: "Snow Lake",
			routeIds: [
				8676464,
				8679210,
				8692500
			]
		},
		{
			id: "route-8600563",
			name: "Chain Lakes",
			lat: 47.689784,
			lng: -121.055116,
			kind: "trail",
			region: "Washington · National Forest",
			state: "WA",
			detail: "Explore the Chain Lakes trail in Washington.",
			note: "The waypoint marks the mapped route endpoint. Confirm the trailhead, permits, and current conditions with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/visit",
			sourceName: "USFS National Forest System Trails",
			routeMatch: !0,
			routeMiles: 4.2,
			routeName: "Chain Lakes",
			routeIds: [8600563]
		},
		{
			id: "route-8580755",
			name: "Colchuck Lake",
			lat: 47.5278,
			lng: -120.8205,
			kind: "trail",
			region: "Washington · National Forest",
			state: "WA",
			detail: "Explore the Colchuck Lake trail in Washington.",
			note: "Waypoint marks the published access trailhead. Check current road access, permits and conditions with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=59019",
			sourceName: "USFS National Forest System Trails",
			locationPrecision: "agency-trailhead",
			coordinateSource: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?f=pjson&where=site_cn%3D%276221.005511%27&outFields=site_name,latitude,longitude",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			routeMatch: !0,
			routeMiles: 1.6,
			routeName: "Colchuck Lake",
			routeIds: [8580755]
		},
		{
			id: "route-8579996",
			name: "Heather Lake",
			lat: 47.869154,
			lng: -121.070069,
			kind: "trail",
			region: "Lake Wenatchee · Washington",
			state: "WA",
			detail: "Explore the Heather Lake trail in Washington.",
			note: "Waypoint marks the published access trailhead. Check current road access, permits and conditions with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=58793",
			sourceName: "USFS National Forest System Trails",
			locationPrecision: "agency-trailhead",
			coordinateSource: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?f=pjson&where=site_cn%3D%276304.005511%27&outFields=site_name,latitude,longitude",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			routeMatch: !0,
			routeMiles: 2.7,
			routeName: "Heather Lake",
			routeIds: [8579996]
		},
		{
			id: "usfs-5480010324",
			name: "Mirror Lake",
			lat: 45.31111111,
			lng: -121.7972222,
			kind: "trail",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Provides access to:; Mirror Lake Trail #664; which; accesses; Salmon-Huckleberry Wilderness. A new parking lot and plaza area was finished in the fall of 2018 located immediately adjacent to Skibowl west along Hwy 26 near Government Camp. The plaza area includes vaulted toilets, picnic table, information kiosk, bike racks, and trash receptacle. The parking area contains two accessible parking spaces, and 49 regular parking spaces. The trailhead is located behind the restroom.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53566",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.6,
			routeName: "Mirror Lake",
			routeIds: [8569785]
		},
		{
			id: "usfs-5441010324",
			name: "Ramona Falls",
			lat: 45.38694444,
			lng: -121.8311111,
			kind: "trail",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "The Ramona Falls Trailhead provides access to numerous trails including the Sandy River, Ramona Falls and Pacific Crest Trail. ; By combining all three of these trails, visitors can make the Ramona Falls Loop through the Mount Hood Wilderness. ; Ramona Falls is a jewel drawing visitors to the area. ; The Sandy River, a designated Wild and Scenic River, is a dramatic example of the forces that a glacial fed river can bring forth to change the landscape. Physical signs of a volcanic debris flow from over 200 years ago are evident where the trail is near the Sandy River. Provides access to:; Ramona Falls Trail #797; which enters Mt. Hood Wilderness. From the Ramona Falls trailhead, visitors take the Sandy River Trail one-mile eastward to where it crosses the Sandy river. There is no footbridge. Visitors will eventually come to the Ramona Falls \"loop\" itself. Large parking area accommodating more than 50 vehicles.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53600",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5447010324",
			name: "Salmon River West",
			lat: 45.28555556,
			lng: -121.9438889,
			kind: "trail",
			region: "Welches, OR · OR",
			state: "OR",
			detail: "This trail accesses the Salmon-Huckleberry Wilderness Area and travels through mossy old growth forest next to the wild and scenic Salmon River. ; Chinook and Coho salmon, along with Steelhead, Rainbow and Cutthroat trout are found in the river. ; There are several established campsites along the way making this trail an excellent choice for backpacking. Provides access to: Salmon River Trail; (west access point to the Salmon River Trail). Provides parking for roughly 10 medium sized vehicles. PICNIC TABLE, TOILET, INTERPERTIVE SIGN, GARBAGE CAN MAY15-OCT1",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53610",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5442010324",
			name: "Top Spur",
			lat: 45.4077,
			lng: -121.785938,
			kind: "trail",
			region: "Welches, OR · OR",
			state: "OR",
			detail: "This trail accesses the west side of the Mount Hood Wilderness from the Lolo Pass Area. ; Qualities of the trail itself include wildflowers in June and huckleberries in late August. It is heavily visited. ; You can connect to the Timberline Trail which has outstanding views of Mt. Hood. Provides access to: ; Top Spur Trail; which enters Mt. Hood Wilderness. PICNIC TABLE, TOILET, INTERPERTIVE SIGN, GARBAGE CAN MAY15-OCT1Capacity for around 10 medium sized vehicles; A steep, forested trail that is mainly an access route to the Timberline Trail and the Pacific Crest National Scenic Trail #2000. It is heavily visited.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53632",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .5,
			routeName: "Top Spur",
			routeIds: [8570265, 8571111]
		},
		{
			id: "usfs-5445010324",
			name: "Little Zigzag Falls",
			lat: 45.31416667,
			lng: -121.7947222,
			kind: "trail",
			region: "Welches, OR · OR",
			state: "OR",
			detail: "Provides access to: Little Zigzag Falls Trail #795C.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53552",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: .5,
			routeName: "Little Zigzag Falls",
			routeIds: [8569339]
		},
		{
			id: "usfs-1288168010602",
			name: "Sandy River Delta",
			lat: 45.545001,
			lng: -122.3769,
			kind: "trail",
			region: "Troutdale, OR · OR",
			state: "OR",
			detail: "This 1,500-acre natural area is a gateway from Portland to the Columbia River Gorge National Scenic Area that offers horseback riding, hiking, biking, wading, and fishing. Acquired by the Forest Service in 1991, the delta is managed to restore and protect scenic, cultural, recreational, and natural resources in the river bottomlands where the Sandy River meets the Columbia River. The delta 's forests and meadows have been under ecological restoration for decades and in 2013, an old dike was removed from the Sandy River, restoring its natural channel and improving habitat for salmon and steelhead. A \"key viewing area,\" the delta offers spectacular views of the western Columbia Gorge. Rich in biological diversity, it was long the site of thriving native culture and was even visited by the Lewis and Clark expedition. Five miles of hiking, biking, and equestrian trails offer year round recreation. East of the buck and rail fence, a closed Wildlife Habitat Zone supports migratory birds and wildlife. Seasonal waterfowl hunting by shotgun at the site is only allowed on lands northeast of the buck and rail fence and powerlines, for those holding a valid state hunting license or exercising tribal rights. Please conserve and care for the Sandy River Delta by practicing \"Leave No Trace\" principles. This means keeping dogs under control, ensuring they do not alter the landscape by digging holes, and by packing out their waste. Pets must be leashed in the parking, bathroom, and picnic areas and along Confluence Trail. Multi-use trails include: Confluence Trail- A 1.25 mile gravel ADA trail leading to an elliptical bird blind designed by Maya Lin.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/crgnsa/recarea/?recid=29976",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5045.009041",
			name: "Eagle Creek Rec Area",
			lat: 45.640786,
			lng: -121.927006,
			kind: "trail",
			region: "Cascade Locks, OR · OR",
			state: "OR",
			detail: "This historic site is a great accessible spot for a picnic alongside the mouth of the stunning Eagle Creek slot canyon. Today 's picnic area was once the site of the first developed campground in the U.S. Forest Service, with facilities that were later rebuilt during the Great Depression by; the Civilian Conservation Corps structures. On site remains the famous historic restroom (currently closed) nicknamed \"Big John.\" The; 1916 structure was the first flush toilet in the U.S. Forest Service. Look for the historic Community Kitchen Pavilion perched on the; hillside, which is; wheelchair accessible. Stone ovens; and an old trail register sit on the road to the trailhead. All the site 's historic structures were saved by firefighters in 2017, when a massive wildfire known as Eagle Creek Fire; started on nearby Eagle Creek Trail #440.A lovely suspension bridge which once allowed hikers to cross Eagle Creek for the; Gorge Trail #400; and; Wauna Viewpoint Trail #402; did not fare so well in the fire. Intense heat snapped a cable, causing; the bridge to warp, so it was removed to prevent further damage to the downstream hatchery and other infrastructure. The Forest Service is working on plans to replace the bridge but there is no timeline yet for reopening. Due to post-fire hazards on the landscapes, many other area trails including; Ruckel Creek Trail #405; are still closed while crews clear; and stabilize; trails. The roads have; tight curves, so trailers longer than 20 feet trailer cannot fit into this recreation area. The paved Historic Columbia River Highway; State Trail, great for road biking or a scenic run, runs to the town of Cascade Locks to the east and runs west to connect with the Historic Columbia River Highway Waterfall Corridor (where bikes must share the road with cars). The state-run; Cascade Hatchery is located onsite, offering self-guided tours. During the fall, visitors can view chinook and coho salmon spawning at Eagle Creek. Plea",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/crgnsa/recarea/?recid=29910",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-7682.004621",
			name: "Tumalo Falls",
			lat: 44.03180278,
			lng: -121.5661556,
			kind: "trail",
			region: "Bend, OR · OR",
			state: "OR",
			detail: "This very popular site offers beautiful views of Tumalo Falls just a few minutes from the trailhead. There are areas for picnicking and access to hiking and mountain biking trails. The North Fork Trail is UPHILL ONLY for mountain bikes. Recreation Fee Site: Parking at this site requires a recreation pass. Passes are available at this site, but can also be purchased from Forest Service offices or vendors. Trails that leave from this site are: North Fork Trail, Bridge Creek Trail, Tumalo Creek Trail, and Farewell Trail.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38526",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5250.005571",
			name: "Proxy Falls",
			lat: 44.1681,
			lng: -121.9251,
			kind: "trail",
			region: "McKenzie Bridge, OR · OR",
			state: "OR",
			detail: "This trailhead provides access to Proxy Falls Trail #3532, which starts by heading west and immediately entering the Three Sisters Wilderness. The trail continues south over an old lava flow, then entering a mixed conifer forest. This loop trail meets 2 trail junctions before ending back at the Proxy Falls Trailhead. The trail at the western junction follows a short ridge to a viewpoint of Lower Proxy Falls. The trail at the eastern junction follows a creek bed uphill to the Upper Proxy Falls.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=80282",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1.3,
			routeName: "Proxy Falls",
			routeIds: [8622696, 8633480]
		},
		{
			id: "usfs-6485821010602",
			name: "Mckenzie River Trailhead (Tamolitch Falls)",
			lat: 44.2907,
			lng: -122.03537,
			kind: "trail",
			region: "McKenzie Bridge, Oregon · OR",
			state: "OR",
			detail: "This trailhead experiences heavy use, particularly during the spring/summer months. Please plan your visit accordingly and arrive early or late in the day when there is less traffic. Tamolitch Blue Pool can also be accessed from Carmen Smith Reservoir and hiking south along the McKenzie River Trail #3507.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=82063",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-7667.004621",
			name: "Southsister/Devils",
			lat: 44.03499166,
			lng: -121.7656861,
			kind: "trail",
			region: "Bend, OR · OR",
			state: "OR",
			detail: "Provides hiker and horse access to Three Sisters Wilderness via South Sister Climber Trail, Devils Lake Trail, or Wickiup Plains Trail. These trails enter the Three Sisters Wilderness shortly after leaving the trailhead. Wilderness permits are required for both day use and overnight stays from this trailhead. A non-wilderness trail leads through the forest to Quinn Meadow Horse Camp, passing some interesting lava formations. Facilities are available for equestrians. There is a small, walk-in campground at this trailhead with ten sites. There is no fee for this campground, but a recreation pass is required for parking. Recreation Fee Site: Parking at this site requires a recreation pass. Passes are available at this site, but can also be purchased from Forest Service offices or vendors.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38850",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-3009212010602",
			name: "Cloud Cap",
			lat: 45.402378,
			lng: -121.6551,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "CLOUD CAP (Trailhead)",
			note: "The waypoint marks the mapped Cloud Cap Saddle campground and trail access. Check the Forest Service for current road access, permits and closures.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53164",
			sourceName: "US Forest Service Recreation Sites",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/node/5015818380",
			coordinateCheckedAt: "2026-09-22T23:06:44.124Z"
		},
		{
			id: "usfs-5461010324",
			name: "Salmon Butte",
			lat: 45.27027778,
			lng: -121.9419444,
			kind: "trail",
			region: "National Forest · OR",
			state: "OR",
			detail: "SALMON BUTTE TRAILHEADS #791 (2) (Trailhead)",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275461010324%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 5.6,
			routeName: "Salmon Butte",
			routeIds: [8572117, 8573503]
		},
		{
			id: "usfs-5343010263",
			name: "Two Pan Trailhead",
			lat: 45.250306,
			lng: -117.37619,
			kind: "trail",
			region: "Enterprise, Oregon (28 miles); Lostine, Oregon (18 miles) · OR",
			state: "OR",
			detail: "The Two Pan Trailhead is located at the end of the Lostine Canyon Road on the edge of the Eagle Cap Wilderness. This large trailhead has a lower car and truck parking area, and an upper truck-trailer parking area with pull-through spaces. The upper area has stock water, hitchrails, and a loading ramp. Long term overnight camping for stock is located just a short distance north of the parking area and trailhead before reaching the end of the road. After several switchbacks, the trail opens into a beautiful valley with excellent opportunities for photography. The valley floor is full of lush vegetation and wildflowers with mountain ridges on both sides. Ivan Carper Pass #1661 overlooks the Lakes Basin area and affords you a panoramic view of Eagle Cap peak. The trail between Mirror and Minam Lake (#1661) is quite steep but passable to stock. Dispersed camping is available at Mirror and Minam Lakes but make sure you follow the Eagle Cap Wilderness Regulations. Blue Lake is located approximately 1 mile south of Minam Lake and surrounds you with beautiful scenery, but limited camping. The best fishing for brook trout is July through September, depending on weather conditions. There are two stream fords on the #1670 trail back down to the Two Pan Trailhead.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/wallowa-whitman/recarea/?recid=51599",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5435010324",
			name: "Trillium Lake",
			lat: 45.27006602,
			lng: -121.7358918,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Trillium Lake Campground is a beautiful and popular campground not far from the quaint town of Government Camp. It provides spectacular views of majestic Mt. Hood, Oregon 's highest point. The campground is well-known for its scenery and abundant recreational opportunities, as well as being a great, family-friendly place to camp. Natural Features: The campground is located about 40 miles southeast of Portland, in the Mt. Hood National Forest. It sits alongside Trillium Lake at an elevation of 3,600 feet, and is nestled in a shady, mixed conifer forest that provides privacy between campsites. Recreation: Boating, swimming and fishing are popular on 63-acre Trillium Lake. A small boat ramp is available within the campground and a larger ramp is available in the nearby day-use area. An accessible fishing pier is also available. Anglers cast for a variety of trout. The 2-mile Trillium Shoreline Trail circles the lake, and parts of it are accessible. Visitors also enjoy hiking and biking on other trails in the vicinity. Tours of the area 's historical sites are also popular. Facilities: The campground offers dozens of single and double sites for tent and RV camping. Some first-come, first-served sites are available, as well as some fully accessible sites. Parking surfaces are mostly paved, but some are gravel. Each site is equipped with a table and campfire ring with grill. Accessible vault toilets and drinking water are provided. An accessible picnic shelter is adjacent and can accommodate up to 30 people. Parking is available. An accessible amphitheater within the campground can be reserved for day use and can accommodate up to 30 people. Educational programs are held on weekends throughout the summer. Nearby Attractions: Timberline Lodge, a National Historic Landmark on Mt. Hood, is located within 10 miles of the campground. Fish Your National Forests: This site can be accessed by Passenger Car Fish available include: Trout, Native Trout Types o",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53634",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5008.005631",
			name: "Lost Lake",
			lat: 44.42988889,
			lng: -121.9127778,
			kind: "watercamp",
			region: "McKenzie Bridge, OR · OR",
			state: "OR",
			detail: "Lost Lake Campground is adjacent to Highway 20 near the summit of Santiam Pass. The rustic campground is located on the west shore of shallow Lost Lake. The water level of the lake fluctuates seasonally and is quite low in summer with water loving willows crowding the marshy shallows of the lake. This is a popular spot during fishing and hunting seasons. Please use caution around the area where Lost Lake drains. The hole may not be stable and could break under weight. Learn more about Lost Lake, a unique feature in the Oregon Cascades, from Oregon Public Broadcasting.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=13362",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5067010324",
			name: "Hoodview",
			lat: 45.112185,
			lng: -121.775596,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "The Hoodview Campground sits on the shores of Timothy Lake, in the shadow of Oregon ' s Mt. Hood. The surrounding forest setting offers spectacular views, several trails for exploration and abundant fishing. The boat launch is for registered campers only. Campground is wheelchair accessible and offers 14 barrier-free campsites for tent and RV camping. There are four hike-in campsites available as well.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53392",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5066010324",
			name: "Frog Lake",
			lat: 45.22338,
			lng: -121.69407,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Located on the north end of Frog Lake. Campground is wheelchair accessible.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53102",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5071010324",
			name: "Clear Lake",
			lat: 45.17945,
			lng: -121.69675,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Located on the eastern shore of Clear Lake. Wheelchair accessible. Clear Lake is not a natural lake but a reservoir created and managed under a long-term permit for agricultural irrigation off the forest. The lake usually becomes increasingly shallow beginning in early July in order to meet these agricultural water rights needs.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53058",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5543.004901",
			name: "North Arm",
			lat: 45.147769,
			lng: -121.772228,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "The North Arm Campground is tucked away on the north shore of Timothy Lake, in the shadow of Oregon ' s Mt. Hood. The campground contains an improved boat launch and dock, parking, and water. The campground offers 14 campsites for tent and RV camping. There are four hike-in campsites available as well. The campground offers fishing, swimming, and access to the popular Timothy Lake Trail.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53436",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5064010324",
			name: "Gone Creek",
			lat: 45.112185,
			lng: -121.775596,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Gone Creek Campground sits on the edge of the Timothy Lake, in the shadows of Mt. Hood, Oregon's highest peak. The lush, green forest surrounding the campground provides campers with ample recreational opportunities. Nearby is the Clackamas Lake Historic Cabin gives campers an old-fashioned cabin experience with its well-preserved features, including a massive rock chimney, knot-free interior paneling and hand-wrought iron work. It provides access to a number of outdoor recreation opportunities including the large Timothy Lake nearby, as well as its namesake lake. Campground is wheelchair accessible.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53108",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5063010324",
			name: "Oak Fork",
			lat: 45.114954,
			lng: -121.7771702,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Oak Fork Campground is located on the shores of Timothy Lake in the shadow of Mt. Hood. The surrounding forest setting offers spectacular views, several trails for exploration and abundant fishing. There is a large parking area on the lakeshore for boaters. Campground is wheelchair accessible.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53438",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5073010324",
			name: "Pine Point",
			lat: 45.112986,
			lng: -121.801772,
			kind: "watercamp",
			region: "Government Camp, OR · OR",
			state: "OR",
			detail: "Pine Point Campground is located on the shores of Timothy Lake in the shadow of Mt. Hood. It is a beautiful place for individuals, families and larger groups to camp and enjoy nature, as miles of scenic trails surround the campground and access to the lake provides endless recreation possibilities. On the southwest side Timothy Lake. There is a large parking area on the lakeshore for boaters. Campground is wheelchair accessible.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53450",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5545010616",
			name: "Jubilee Lake",
			lat: 45.83390747,
			lng: -117.96650415,
			kind: "watercamp",
			region: "National Forest · OR",
			state: "OR",
			detail: "This high elevation, spruce fir surrounded campground is the largest and most popular campground on the Umatilla National Forest. Jubilee Lake is nestled among the trees and the lake provides a beautiful setting for day-use as well as camping. This site is known for good fishing and swimming and is a wonderful way to escape the summer heat.Jubilee Lake campground offers a variety of recreational actitivies for visitors of all abilities, including fishing and hiking trails.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/umatilla/recarea/?recid=56973",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5022.005631",
			name: "Paradise Campground",
			lat: 44.18611,
			lng: -122.09611,
			kind: "watercamp",
			region: "McKenzie Bridge, Oregon · OR",
			state: "OR",
			detail: "Paradise Campground is indeed a campers paradise. Originally built by the Civilian Conservation Corps in the 1930s, it offers a rare opportunity to camp in the middle of a lush, old growth grove of Douglas fir and western red cedar while viewing the McKenzie River 's famous white water. A number of the 64 sites face the river, while many others are tucked into the scenic forest. Flush toilets are dispersed throughout the campground and parking spurs are paved.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4380",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5003.005631",
			name: "Coldwater Cove",
			lat: 44.3611489,
			lng: -121.989897,
			kind: "watercamp",
			region: "McKenzie Bridge, Oregon · OR",
			state: "OR",
			detail: "Stunning views of the turquoise-colored Clear Lake and 3000-year-old lava fields make this campground an ideal location. The campground sits on the south end of Clear Lake in a mix of maple, alder and Douglas fir trees. On a clear day, catch a glimpse of the Three Sisters Mountains and Mt. Washington. There are 34 campsites (31 single, 3 multiple). Sites #7 and #10 are accessible. Each site is equipped with a picnic table and campfire ring. Vault toilets and drinking water are provided. No hookups are available. Fishing, canoeing and boating are popular activities. Evening nature talks are conducted at the amphitheater in the Clear Lake Day Use Area. A general store and restaurant are located at the resort next door.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4362",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-11369010565",
			name: "North Waldo Campground",
			lat: 43.75833333,
			lng: -122.0027778,
			kind: "watercamp",
			region: "Oakridge, Oregon · OR",
			state: "OR",
			detail: "North Waldo is the most popular of the Waldo Lake campgrounds. There are 58 sites with fire rings and tables. The drier environment supports fewer mosquitoes, making the site more enjoyable in early summer. The campground offers a uniquely peaceful setting on the water and along remote shorelines. Campsites are situated within a fire recovery area, offering greater views of Waldo Lake and wildflowers than the more shaded Shado Bay. Recreation in the area is abundant with the lake an ideal location for water activities like sailing, canoeing, and swimming.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4504",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5239.005571",
			name: "Cove Creek",
			lat: 44.71202,
			lng: -122.15861,
			kind: "watercamp",
			region: "Detroit, Oregon · OR",
			state: "OR",
			detail: "With 63 sites and a 70 person group campground, Cove Creek Campground is the largest national forest Campground on Detroit Lake. Cove Creek Campground rests on the shores of Detroit Lake at an elevation of 1,600 feet. A mix of wooded and open sites are provided at the campground. Its location is near enough to the Detroit Reservoir to hear passing boats, but a little too far for unobstructed views of the lake. The reservoir covers 3,500 acres and is surrounded by groves of Douglas fir. The campground offers single and double-family campsites, as well as an accessible group site for up to 70 people. Accessible flush toilets, drinking water and coin-operated showers are available at Cove Creek. In the day use area, there is about 1,000 ft. of shoreline. There is a dock for launching, loading and unloading only. There is no mooring allowed. Detroit Lake is a popular destination for boating, jet skiing, swimming and fishing. Rainbow trout, Kokanee salmon and catfish are found in the lake. A boat ramp and dock are located next to the campground. The Stahlman Point Trail is a quarter-mile from the campground entrance road. The trail meanders through younger Douglas fir forests and offers some memorable views of Detroit Lake. Additional hiking trails can be found across the lake, including those that lead to Dome Rock and Needle Rock.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4216",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5510010263",
			name: "Anthony Lake Campground",
			lat: 44.962512,
			lng: -118.228574,
			kind: "watercamp",
			region: "Baker City, Oregon (35 Miles); La Grande, Oregon (45 miles) · OR",
			state: "OR",
			detail: "At an elevation of 7,100 feet, this campground sits among boulders and mixed conifers on a bluff over Anthony Lake. The Anthony Lake Campground is the largest of the 3 campgrounds in the Anthony Lakes Recreation Area. Located directly adjacent to Anthony Lake it offers spectacular views of Gunsight Peak and the Elkhorn Mountains. Popular activities include fishing, canoeing, day hiking, photography and just relaxing. Located nearby are Anthony Lakes Picnic Area and Boat Launch.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/wallowa-whitman/recarea/?recid=52199",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5104.004621",
			name: "East Lake",
			lat: 43.71763334,
			lng: -121.2109833,
			kind: "watercamp",
			region: "Sunriver / La Pine / Bend, OR · OR",
			state: "OR",
			detail: "Most sites in this campground are either on the lake or no more than a couple minute walk away. There are opportunities for bird watching, bicycling, sightseeing and boating. There are nearby hikes into the lava rock and close by waterfalls. Find a map of this campground here. There is a boat launch area within this campground.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/deschutes/recarea/?recid=38346",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5518010263",
			name: "Union Creek Campground",
			lat: 44.691679,
			lng: -118.02966,
			kind: "camp",
			region: "Baker City, Oregon (19 miles) · OR",
			state: "OR",
			detail: "One of Eastern Oregon's largest Forest Service campgrounds, Union Creek Campground is located 18 miles south of Baker City. Sitting along Phillips Reservoir's north shore, Union Creek Campground boasts many amenities including over 60 tent/trailer sites, some with full hookups. This campground is part of the Union Creek Recreation Area, which includes a picnic and day-use area. Union Creek Campground is set on three loops with separate walk-in tent camping, and it has four group sites that can accommodate large groups up to 60 people. Special activities for local and regional visitors include fishing, hiking, mountain biking, swimming, waterskiing, and boating.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/wallowa-whitman/recarea/?recid=52747",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5346010263",
			name: "Hurricane Creek Campground",
			lat: 45.33571,
			lng: -117.296289,
			kind: "camp",
			region: "Joseph, Oregon (4 miles); Enterprise, Oregon (8 miles) · OR",
			state: "OR",
			detail: "South of Joseph, Oregon, located along beautiful Hurricane Creek, Hurricane Creek Campground offers 12 campsites, 3 of which are accessible. The campsites include 4 tent/small trailer sites and 8 tent-only sites. The access road to this campground is rough and not recommended for low clearance RVs and trailers.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/wallowa-whitman/recarea/?recid=51483",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5021.005631",
			name: "Mckenzie Bridge Campground",
			lat: 44.17556,
			lng: -122.17405,
			kind: "watercamp",
			region: "McKenzie Bridge, Oregon · OR",
			state: "OR",
			detail: "This 20-site campground rests in the shade of a towering grove of Douglas-fir and western red cedar along the banks of the McKenzie River and provides an ideal atmosphere for relaxation, fishing, and bird watching. Enjoy the sights and sounds of the McKenzie River as you watch boaters and rafters float by. Campsites are nicely spaced and all have riverfront access. Vault toilets and drinking water are provided. Parking areas are gravel surfaced. At the campground, the river provides catch-and-release fishing for trout and steelhead. Kayaking and canoeing are also popular activities. A boat ramp is located on-site. The McKenzie River National Recreation Trail begins nearby, offering fun-filled hiking and biking opportunities. The 26-mile trail boasts wonderful scenery along the river and is an easy hike for all ages.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/willamette/recarea/?recid=4375",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5007010324",
			name: "Dog Mountain Trailhead",
			lat: 45.699196,
			lng: -121.708195,
			kind: "trail",
			region: "Home Valley, WA, White Salmon/Bingen, WA · OR",
			state: "WA",
			detail: "Dog Mountain Trailhead is the access point for two of the most scenic trails in the Gorge, Dog Mountain Trail #147 and Augspurger Trail #4407. These two trails form a popular loop hike, if you connect via the 1.5 mile Dog-Augspurger Tie Trail. The area is most popular for its spring-blooming yellow balsamroot meadows, which occur at its upper meadows. Look for other wildflowers, such as white phantom orchids, Indian paintbrush, chocolate lily and purple lupine that add color to the mix. During the peak spring wildflower season, each hiker on the Dog Mountain Trail System must carry a permit on Saturdays, Sundays and Memorial Day from mid-April through mid-June June. Get Your Permit early on recreation.gov. Dog Mountain Trail is one of the most strenuous hikes in the Gorge due to its unrelenting, steep climb. It passes through a stand of Douglas-fir, with an understory carpet of Oregon grape. Those who choose to loop around via Augspurger Trail will not be disappointed by glimpses of the Columbia River meandering around Wind Mountain towards the western Gorge. Be prepared for potentially dramatic weather changes as you approach the summit. The Dog Mountain fee site includes a gravel parking area, picnic table and vault toilet at the trailhead. For your safety, please remember that parking along Washington State Route 14 (SR-14) to access the Dog Mountain Trailhead is illegal and visitors who park illegally may be fined and towed. Walking along the railroad tracks is both dangerous and illegal. Park safely in a designated parking spot located in the parking area and allow room for emergency vehicle and transit access. Consider treating yourself to this hike on a weekday, as the lot tends to be full before 10 a.m. on weekends from late April - mid June.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/crgnsa/recarea/?recid=29902",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3,
			routeName: "Dog Mountain",
			routeIds: [8567399, 8567969]
		},
		{
			id: "usfs-6910.004731",
			name: "Silver Star Th",
			lat: 45.77215,
			lng: -122.242968,
			kind: "trail",
			region: "Battle Ground, Washington · WA",
			state: "WA",
			detail: "Provides access to Silver Star Trail #180 and Silver Star Summit #180D, which accesses other trails in the Silver Star area including: Ed's Trail #180A, Chinook Trail #180B, and Sturgeon Rock Trail #180C. Silver Star Trailhead is located at the end of Forest Road 4109, which is very rough and requires a high clearance vehicle.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=32122",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-6952.004731",
			name: "Falls Creek Falls Th",
			lat: 45.905867,
			lng: -121.938723,
			kind: "trail",
			region: "Carson, Washington · WA",
			state: "WA",
			detail: "Provides access to Falls Creek Falls Trail #152A and; Falls Creek Trail #152. This is the primary trailhead to access the falls. The trail follows Falls Creek, climbing through 30 to 60 year old forest for about 1.5 miles. The trail ends at the waterfall. Parking area for 20 vehicles. The road to trailhead is very rough; high clearance vehicles recommended.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%276952.004731%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5124010357",
			name: "Denny Creek",
			lat: 47.41595,
			lng: -121.4411528,
			kind: "trail",
			region: "North Bend · WA",
			state: "WA",
			detail: "DENNY CREEK TRAILHEAD (Trailhead)",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275124010357%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4.5,
			routeName: "Denny Creek",
			routeIds: [8594029, 8606524]
		},
		{
			id: "usfs-138847010602",
			name: "Franklin Falls",
			lat: 47.41333333,
			lng: -121.4413889,
			kind: "trail",
			region: "North Bend · WA",
			state: "WA",
			detail: "FRANKLIN FALLS TRAILHEAD (Trailhead)",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%27138847010602%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 1,
			routeName: "Franklin Falls",
			routeIds: [8605515]
		},
		{
			id: "usfs-5528010616",
			name: "Panjab (Main) Trailhead",
			lat: 46.17616471,
			lng: -117.7193786,
			kind: "trail",
			region: "Dayton, WA · WA",
			state: "WA",
			detail: "Provides access to:; Panjab Trail #3127; which accesses; Wenaha-Tucannon Wilderness.Trailhead facilities include loading docks, hitching rails, feed mangers, tables, and fire rings for visitors. Water is readily available for stock.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/umatilla/recarea/?recid=56813",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5171010357",
			name: "Lake Serene",
			lat: 47.80930556,
			lng: -121.5736389,
			kind: "trail",
			region: "Skykomish · WA",
			state: "WA",
			detail: "The trail begins by following an old logging road. To climb to Lake Serene you will begin a series of switchbacks and steps. Follow signs for a side trip to Bridal Veil Falls or continue to the Lake. This area is day-use only. No campfires are permitted.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275171010357%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 2.8,
			routeName: "Lake Serene",
			routeIds: [8593990, 8604645]
		},
		{
			id: "usfs-5421.005071",
			name: "Lena Lake Trailhead",
			lat: 47.59984434,
			lng: -123.150823,
			kind: "trail",
			region: "Hoodsport, WA · WA",
			state: "WA",
			detail: "Provides access to: Lena Lake Trail #810.The Lena lake trail also provides access to Upper Lena Lake Trail # 811 and The Brothers Trail # 821; which is within The Brothers Wilderness. Large parking area, on each side of the road. Toilet and water available at Lena Lake Campground during camping season.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/olympic/recarea/?recid=48045",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3.7,
			routeName: "Lena Lake",
			routeIds: [8578934, 8579582]
		},
		{
			id: "usfs-5451.005071",
			name: "Mt. Ellinor (Upper)",
			lat: 47.510466,
			lng: -123.247912,
			kind: "trail",
			region: "Hoodsport, WA · WA",
			state: "WA",
			detail: "Provides access to: Mt. Ellinor Trail #812; which enters; Mount Skokomish Wilderness. Parking available.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/olympic/recarea/?recid=48059",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3.2,
			routeName: "Mt. Ellinor",
			routeIds: [8580422]
		},
		{
			id: "usfs-6217.005511",
			name: "Icicle Gorge",
			lat: 47.6078,
			lng: -120.89501,
			kind: "trail",
			region: "Leavenworth, Washington · WA",
			state: "WA",
			detail: "This heavily-used trailhead provides access to Icicle Gorge Loop Trail #1596, which follows along Icicle Creek. The trailhead is located close to Chatter Creek Campground and guard station. There is a vault toilet on-site.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=58807",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 3.4,
			routeName: "Icicle Gorge",
			routeIds: [8581050]
		},
		{
			id: "usfs-5182010416",
			name: "Rachel Lake",
			lat: 47.4007,
			lng: -121.2839,
			kind: "trail",
			region: "Cle Elum and North Bend · WA",
			state: "WA",
			detail: "Provides access to Rachel Lake Trail #1313 within the Alpine Lakes Wilderness.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=57749",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 4.6,
			routeName: "Rachel Lake",
			routeIds: [8588035]
		},
		{
			id: "usfs-5228010553",
			name: "Blue Lake",
			lat: 48.51901,
			lng: -120.6742,
			kind: "trail",
			region: "Winthrop, Washington · WA",
			state: "WA",
			detail: "This trailhead gives access to Blue Lake Trail 314 and climbing trails that access Liberty Bell and Early Winter Spires. This trailhead is located directly off of North Cascades Highway (State Highway 20). The parking area is paved with about 20 designated parking spots, including one accessible parking spot. The parking is often full. If you choose to park outside the designated parking area, park outside the fog line along the highway. This is a very high use trailhead.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=59115",
			sourceName: "US Forest Service Recreation Sites",
			routeMatch: !0,
			routeMiles: 2.4,
			routeName: "Blue Lake",
			routeIds: [8600736]
		},
		{
			id: "usfs-5723010274",
			name: "Takhlakh Lake Cg",
			lat: 46.28083,
			lng: -121.59861,
			kind: "watercamp",
			region: "Randle, WA; Packwood WA · WA",
			state: "WA",
			detail: "A very popular campground close to the shore of Takhlakh Lake. The Campground includes ten walk-in sites. The views across the lake of Mt. Adams are outstanding. The northern trails of the Mt. Adams Wilderness are nearby. Takhlakh Loop Trail # 134 originates in the campground and encircles the lake. It's a 1.1 mile flat hike around the lake. You can also connect to the Takh Takh Meadows trail #136 that leads you to an old lava flow. Great views abound from the top of the lava field. Mosquitos can be numerous in the early season.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31432",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5562010274",
			name: "Iron Creek",
			lat: 46.430952,
			lng: -121.98409,
			kind: "camp",
			region: "Randle, WA; Packwood WA · WA",
			state: "WA",
			detail: "This large campground (98 sites) is on a flat along the Cispus River and is located in an old growth stand of Douglas fir, Hemlock, and Cedar. Lush vegetation and ample space between sites makes them quite private. This is a great place to camp while exploring the more remote side of Mount St. Helens. Iron Creek Campground Loop encircles the campground and is perfect for a stroll through the big trees and offers great views of the Cispus River. View a Iron Creek Campground Loop map; (.pdf)Nearby Recreation Sites Iron Creek Picnic Site Woods Creek Watchable Wildlife Area Mount St. Helens East Side; Accessible Adventures Video",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31306",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5714010274",
			name: "Lower Falls Recreation Area",
			lat: 46.15664,
			lng: -121.878452,
			kind: "watercamp",
			region: "Cougar, WA; Trout Lake, WA · WA",
			state: "WA",
			detail: "The campground is located in a pleasantly wooded setting on the Lewis River next to Lower Falls. The campsites are tucked in among the trees creating a sense of seclusion. The campground road is paved and shaded by large evergreen trees. A trailhead for the Lewis River Trail #31 is located in the campground. Lewis River Trail is a multi-use trail (hiking, mountain biking and horseback riding) that follows the bank of the river through old growth and past several striking waterfalls. The river is open to catch and release fishing and kayaking. Lower Falls Day Use Area is within the campground. Lower Falls Campground offers 43 standard sites that accommodate both tents and RVs (60 feet), but no hookups are available. Picnic tables and campfire rings with grills are provided, as are toilets and drinking water. There are falls viewing opportunities at Lower Lewis River Falls, Curly Creek Falls, Big Creek Falls, and Middle Falls, all within 15 minutes of the campground. Lewis River Horse Camp is 5 miles away.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31590",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5637010274",
			name: "Panther Creek Cg",
			lat: 45.82058,
			lng: -121.87946,
			kind: "camp",
			region: "Carson, WA · WA",
			state: "WA",
			detail: "Panther Creek Campground offers wooded campsites within walking distance of Panther Creek. Panther Creek Falls is about four miles north of the campground on Forest Road 65. There is access to hiking on the Pacific Crest Trail which runs close to the campground. During the operating season the campground has drinking water and a host.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31866",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5647010274",
			name: "Paradise Creek Cg",
			lat: 45.9502,
			lng: -121.9378,
			kind: "camp",
			region: "Carson, WA · WA",
			state: "WA",
			detail: "Paradise Creek Campground is a serene area that is heavily shaded by large old-growth evergreen trees and located on Paradise Creek. An easy short trail winds through the campground. It is about 5 miles from the Falls Creek Falls Trailhead making the campground a good location for waterfall lovers. There is drinking water and a host during the season. View a map of Paradise Creek Campground (.pdf)",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31870",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5613010274",
			name: "La Wis Wis Cg",
			lat: 46.67389,
			lng: -121.58778,
			kind: "watercamp",
			region: "Randle, WA; Packwood, WA · WA",
			state: "WA",
			detail: "This large campground (109 sites) is located right off of US Highway 12 at the junction of the Clear Fork of the Cowlitz and the Ohanapecosh Rivers. It is situated in an old growth stand of Douglas Fir, Hemlock and Cedar. Most sites offer good privacy. The Purcell Falls Trail #162A and the Blue Hole Trail #167 originate from the campground and offer views of the falls and the Blue Hole along the Ohanapecosh. This is a great destination for those traveling through looking for an overnight stay and also makes a great central location for an extended stay while exploring the local area.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/giffordpinchot/recarea/?recid=31342",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5168010416",
			name: "Kachess",
			lat: 47.35622,
			lng: -121.246487,
			kind: "watercamp",
			region: "Easton, Washington and Cle Elum, Washington · WA",
			state: "WA",
			detail: "Kachess Campground is a pleasant 5-1/2 mile drive from Interstate 90, Exit 62. The 92 acre Forest Service facility is located on the northwest shore of Kachess Lake with Little Kachess Lake to the immediate north. Set in dense old-growth evergreens and surrounded by high mountains, Kachess Campground has over 100 campsites and one group campsite (by reservation only). It is an excellent location for family camping. There are two boat launches and a picnic area. These water access points accommodate cartoppers and trailer boats and there is parking for vehicles & trailers. The south boat launch is paved and the north boat launch is maintained gravel. On busy summer weekends, the boat launch and day use parking areas fill up fast.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=57595",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5107010357",
			name: "Denny Creek",
			lat: 47.4106639,
			lng: -121.4428498,
			kind: "camp",
			region: "North Bend · WA",
			state: "WA",
			detail: "Situated near the south fork of the Snoqualmie River in Mt. Baker-Snoqualmie National Forest, Denny Creek Campground offers visitors stunning scenery and easy access to an abundance of recreational activities in the Northern Cascade Range. Campsites sit beneath a canopy of forest, and a few are sprinkled at the banks of Lodge Creek, which flows into the Snoqualmie.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275107010357%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5106010357",
			name: "Tinkham",
			lat: 47.402305,
			lng: -121.566678,
			kind: "watercamp",
			region: "North Bend · WA",
			state: "WA",
			detail: "Tinkham Campground is located along the South Fork Snoqualmie River in Mt. Baker-Snoqualmie National Forest. It offers some of the most stunning scenery in Washington's North Cascades, as well as easy access to an abundance of recreational activities.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275106010357%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5328010357",
			name: "Gold Basin",
			lat: 48.07833,
			lng: -121.7375,
			kind: "watercamp",
			region: "Granite Falls · WA",
			state: "WA",
			detail: "Gold Basin Group Campground sits near the banks of the South Fork of the Stillaguamish River, close to many hiking trails, offering visitors opportunities to experience both the serene and wild aspects of the Cascade region.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?f=pjson&where=site_cn+%3D+%275328010357%27&outFields=*&returnGeometry=false",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5516010616",
			name: "Panjab Campground",
			lat: 46.20418188,
			lng: -117.7058205,
			kind: "camp",
			region: "Pomeroy, WA · WA",
			state: "WA",
			detail: "Panjab Campground offers opportunities for hunting, hiking, swimming and bicycling. Just beyond the campground is the trailhead for; Rattlesnake Trail #3129; that accesses Wenaha-Tucannon Wilderness. This campground is located along Tucannon Springs River; which is a favorite area for mushrooming, hiking, and just relaxing listening to nature. . No camping with stock at Panjab Campground. Stock facilities are available 3 miles up Forest Service Road 4713 at; Panjab Trailhead. Please; Leave-No-Trace.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/umatilla/recarea/?recid=56809",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5166010416",
			name: "Salmon La Sac Campground",
			lat: 47.403628,
			lng: -121.098686,
			kind: "watercamp",
			region: "Roslyn, Cle Elum, WA · WA",
			state: "WA",
			detail: "This popular campground is located between the Cle Elum and Cooper Rivers, and offers 69 sites for both tent and RV camping. Some sites are pull through for larger vehicles. Prime location for hiking, fishing, swimming, and mountain biking in summer and early fall.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=57777",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5304010416",
			name: "Nason Creek",
			lat: 47.8001,
			lng: -120.7147,
			kind: "watercamp",
			region: "Leavenworth, WA · WA",
			state: "WA",
			detail: "This campground is located near the southeastern end of Lake Wenatchee and is situated on both sides of Nason Creek. Electrical outlets are available in the restrooms. Some campsites can now be reserved through www.recreation.gov. 60% of the sites are now reservation sites and 40% are first come, first serve. Reservations must be made at least three days in advance of the date of arrival.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=58905",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5186010555",
			name: "Willaby",
			lat: 47.46266,
			lng: -123.85776,
			kind: "watercamp",
			region: "Aberdeen, WA · WA",
			state: "WA",
			detail: "Willaby Campground is located on the south shore of Lake Quinault in a beautiful temperate rainforest. Sitka spruce, Douglas-fir, western hemlock and western red cedar provide dense shade for this beautiful setting. The forested slopes of the Olympic National Park provide a scenic backdrop across the Quinault Lake. There are 19 campsites that accommodate tents, trailers and RV's and 2 walk-in tent sites.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/olympic/recarea/?recid=47781",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5116010555",
			name: "Coho",
			lat: 47.3904512,
			lng: -123.6069312,
			kind: "watercamp",
			region: "Montesano, WA · WA",
			state: "WA",
			detail: "Coho Campground is located on the west shore of Wynoochee Lake. Evergreen conifers and hardwoods provide a beautiful wooded setting. For general lake info call 1- (888) 502-8690. Campsites: There are 46 campsites that will accommodate tents, trailers, and RVs. There are also 8 walk-in tent camp units and one walk-in group site that will accommodate 12 persons. Yurts: Three yurts are available for reservation with each accommodating a maximum of six people and two vehicles. Yurt sites #57 and #58 do not allow additional tents, trailers, or RV camping. Yurt site #50 will accommodate an additional tent, trailer, or RV. The yurts are non-smoking units. The structures, 16-feet in diameter, are permanent tents made of vinyl canvas stretched over a wooden lattice. Each is built on an elevated platform with a deck that overlooks the lake and equipped with heat, electric lights, a futon couch, a bunk bed, a table and chairs. Picnic tables and fire rings are located outside. Campers must supply their own bedding (beds are twin, full, and queen sizes) and cooking supplies. Recreation: Working Forest Interpretive Trail and Coho Day Use/Picnic Area are within the campground. Questions about Coho Campground? Contact Wilderness Adventures at dobbsjs@msn.comAlert! There are no commercial services available at Wynoochee Lake or Coho Campground. Motorists should have sufficient fuel for the return trip.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/olympic/recarea/?recid=47807",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "usfs-5249010553",
			name: "Klipchuck",
			lat: 48.5966,
			lng: -120.5128,
			kind: "camp",
			region: "Mazama, Washington · WA",
			state: "WA",
			detail: "This forested campground is located along Early Winters Creek and has majestic trees with a stream and good hiking opportunities nearby. Access to the Driveway Butte Trail 481 is adjacent to the campground, and nearby Cedar Creek Trail 476 provides access to a short hike to a waterfall or longer hike beyond. Also a good base for other trails in the scenic highway corridor.",
			note: "Check the managing agency for current access, closures, permits, and reservations.",
			officialUrl: "https://www.fs.usda.gov/recarea/okawen/recarea/?recid=59281",
			sourceName: "US Forest Service Recreation Sites"
		},
		{
			id: "forest-park",
			name: "Forest Park · Wildwood Trails",
			lat: 45.5727,
			lng: -122.7389,
			kind: "trail",
			region: "Portland · Northwest hills",
			state: "OR",
			detail: "Forest trails through Portland’s wooded hills. Pick your starting point using the park trail map.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.portland.gov/parks/forest-park",
			sourceName: "www.portland.gov"
		},
		{
			id: "hoyt-arboretum",
			name: "Hoyt Arboretum Trails",
			lat: 45.5176,
			lng: -122.7167,
			kind: "trail",
			region: "Portland · Washington Park",
			state: "OR",
			detail: "Walking trails through a living collection of trees.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.portland.gov/parks/hoyt-arboretum",
			sourceName: "www.portland.gov"
		},
		{
			id: "powell-butte",
			name: "Powell Butte Nature Park",
			lat: 45.4905,
			lng: -122.4976,
			kind: "trail",
			region: "Portland · Eastside",
			state: "OR",
			detail: "Meadows, forest paths, and Cascade views on an extinct cinder cone.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.portland.gov/parks/powell-butte-nature-park",
			sourceName: "www.portland.gov"
		},
		{
			id: "mount-tabor",
			name: "Mt. Tabor Park Trails",
			lat: 45.5119,
			lng: -122.5943,
			kind: "trail",
			region: "Portland · Southeast",
			state: "OR",
			detail: "Wooded loops, reservoirs, and city views around the volcanic hill.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.portland.gov/parks/mt-tabor-park",
			sourceName: "www.portland.gov"
		},
		{
			id: "fort-stevens",
			name: "Fort Stevens State Park",
			lat: 46.18422,
			lng: -123.95682,
			kind: "coastcamp",
			region: "Astoria area · Oregon coast",
			state: "OR",
			detail: "Coastal camping, dune trails, and historic military sites near the Columbia River mouth.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=129",
			sourceName: "stateparks.oregon.gov",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=129",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "saddle-mountain",
			name: "Saddle Mountain",
			lat: 45.90623,
			lng: -123.745565,
			kind: "trail",
			region: "Astoria area · Coast Range",
			state: "OR",
			detail: "A steep summit hike in the Clatsop County Coast Range.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=140",
			sourceName: "stateparks.oregon.gov",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=140",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "fort-clatsop",
			name: "Fort Clatsop · Fort to Sea Trail",
			lat: 46.134,
			lng: -123.88,
			kind: "trail",
			region: "Astoria area · Lewis and Clark National Historical Park",
			state: "OR",
			detail: "Forest and wetland walking between the historic fort area and the coast.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/thingstodo/fort-to-sea-trail.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "kalaloch",
			name: "Kalaloch Campground",
			lat: 47.612,
			lng: -124.375,
			kind: "coastcamp",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An established Olympic National Park campground. Check its current season and reservation requirements with the park.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/camping.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "mora",
			name: "Mora Campground",
			lat: 47.916,
			lng: -124.603,
			kind: "coastcamp",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An established Olympic National Park campground. Check its current season and reservation requirements with the park.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/camping.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "hoh-camp",
			name: "Hoh Rain Forest Campground",
			lat: 47.86,
			lng: -123.935,
			kind: "watercamp",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An established Olympic National Park campground. Check its current season and reservation requirements with the park.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/camping.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "heart-hills",
			name: "Heart O’ the Hills Campground",
			lat: 48.035,
			lng: -123.43,
			kind: "camp",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An established Olympic National Park campground. Check its current season and reservation requirements with the park.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/camping.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "sol-duc-camp",
			name: "Sol Duc Campground",
			lat: 47.969,
			lng: -123.855,
			kind: "watercamp",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An established Olympic National Park campground. Check its current season and reservation requirements with the park.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/camping.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "hall-mosses",
			name: "Hall of Mosses",
			lat: 47.861,
			lng: -123.934,
			kind: "trail",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An old-growth rainforest loop among moss-draped trees.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/visiting-the-hoh.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "hurricane-hill",
			name: "Hurricane Hill",
			lat: 47.97,
			lng: -123.498,
			kind: "trail",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "An alpine ridge walk with Olympic mountain views.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/visiting-hurricane-ridge.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "marymere",
			name: "Marymere Falls",
			lat: 48.058,
			lng: -123.79,
			kind: "trail",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "Forest paths to a waterfall near Lake Crescent.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/visiting-lake-crescent.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "sol-duc-falls",
			name: "Sol Duc Falls",
			lat: 47.954,
			lng: -123.816,
			kind: "trail",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "A forest trail to a cascading river waterfall.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/visiting-the-sol-duc-valley.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "rialto",
			name: "Rialto Beach · Hole-in-the-Wall",
			lat: 47.922,
			lng: -124.638,
			kind: "trail",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "A coastal beach walk. Check tides and access notices before setting out.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/visiting-mora-and-rialto.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "cape-disappointment",
			name: "Cape Disappointment State Park",
			lat: 46.29182434,
			lng: -124.0667267,
			kind: "coastcamp",
			region: "Lower Columbia coast · Washington",
			state: "WA",
			detail: "Coastal camping, forest trails, and lighthouse views at the mouth of the Columbia.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/cape-disappointment-state-park",
			sourceName: "parks.wa.gov",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/cape-disappointment-state-park",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "grayland-beach",
			name: "Grayland Beach State Park",
			lat: 46.7940511,
			lng: -124.0941813,
			kind: "coastcamp",
			region: "Washington coast · Grayland",
			state: "WA",
			detail: "A campground among shore pines and dunes with access to the ocean beach.",
			note: "Use the official map for the exact entrance and check current access, permits, and reservations. The waypoint identifies the public park or visitor area.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/grayland-beach-state-park",
			sourceName: "parks.wa.gov",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/grayland-beach-state-park",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "bagby-hot-springs",
			name: "Bagby Hot Springs",
			lat: 44.9358,
			lng: -122.1739,
			kind: "spring",
			region: "Mt. Hood National Forest",
			state: "OR",
			detail: "Forest bathing facilities reached on foot. Check the operator’s hours, fees, and maintenance notices.",
			note: "Check the official source before visiting. This is a destination waypoint, not a navigation route.",
			officialUrl: "https://www.fs.usda.gov/r06/mthood/recreation/bagby-hot-springs",
			sourceName: "www.fs.usda.gov"
		},
		{
			id: "umpqua-hot-springs",
			name: "Umpqua Hot Springs",
			lat: 43.295,
			lng: -122.365,
			kind: "spring",
			region: "North Umpqua · Oregon",
			state: "OR",
			detail: "Hillside pools above the North Umpqua River. Check road access and site restrictions.",
			note: "Check the official source before visiting. This is a destination waypoint, not a navigation route.",
			officialUrl: "https://www.fs.usda.gov/r06/umpqua/conditions",
			sourceName: "www.fs.usda.gov"
		},
		{
			id: "terwilliger-hot-springs",
			name: "Terwilliger Hot Springs",
			lat: 44.083,
			lng: -122.236,
			kind: "spring",
			region: "McKenzie River · Oregon",
			state: "OR",
			detail: "Forest soaking pools near Cougar Reservoir. Confirm day-use hours, fees, and current access.",
			note: "Check the official source before visiting. This is a destination waypoint, not a navigation route.",
			officialUrl: "https://www.recreation.gov/camping/poi/244166",
			sourceName: "www.fs.usda.gov"
		},
		{
			id: "sol-duc-hot-springs",
			name: "Sol Duc Hot Springs",
			lat: 47.969,
			lng: -123.863,
			kind: "spring",
			region: "Olympic National Park · Washington",
			state: "WA",
			detail: "Managed mineral pools at Sol Duc Hot Springs Resort. Check seasonal operation, sessions, and reservations.",
			note: "Check the official source before visiting. This is a destination waypoint, not a navigation route.",
			officialUrl: "https://www.nps.gov/places/000/sol-duc-hot-springs-resort.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "goldmyer-hot-springs",
			name: "Goldmyer Hot Springs",
			lat: 47.484,
			lng: -121.392,
			kind: "spring",
			region: "Middle Fork Snoqualmie · Washington",
			state: "WA",
			detail: "Privately managed wilderness springs. Arrange reservations and use the operator’s current route and access instructions.",
			note: "Check the official source before visiting. This is a destination waypoint, not a navigation route.",
			officialUrl: "https://www.goldmyer.org/",
			sourceName: "www.goldmyer.org"
		},
		{
			id: "usfs-6492.004291",
			name: "Bunny Flat",
			lat: 41.35444173,
			lng: -122.232888,
			kind: "trail",
			region: "Mt. Shasta, CA · CA",
			state: "CA",
			detail: "This very popular trailhead provides access to hiking on Mt Shasta. Please look up local conditions and regulations before hiking from this area.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/stnf/recreation/camping-cabins/recarea/?recid=6575&actid=34",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5386.004291",
			name: "Castle Lake Campground",
			lat: 41.2356673,
			lng: -122.3790052,
			kind: "watercamp",
			region: "Mt. Shasta, CA · CA",
			state: "CA",
			detail: "This small primitive campground is nestled in a thick mixed conifer forest approximately ¿¿ mile below Castle Lake. There are 6 sites with tables, fire rings and vault toilets. Bring your own water. There is a 3-night limit and the campground is not recommended for large vehicles or trailers. Usually opens around the end of June depending on when the snow melts, and usually is closed by snow around the first of November. Visitors may walk or drive the short distance to the lake. Castle Lake is a pristine glacial cirque lake with granite cliffs and clear water, one of the most popular attractions in the Mt. Shasta area. Hiking, swimming, fishing, and flat-water kayaking are favorite activities here. There are a few hiking trails to explore including the short and easy Shoreline Trail on the west side of the lake and the trail up to Heart Lake overlooking Castle Lake.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/stnf/recarea/?recid=6571",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5388.004291",
			name: "Panther Meadows Campground",
			lat: 41.35501402,
			lng: -122.2018076,
			kind: "camp",
			region: "Mt. Shasta, CA · CA",
			state: "CA",
			detail: "This is a walk-in campground is located near timberline on Mt. Shasta at 7500 feet. There are 15 sites, all within a short walk of your vehicle. There are tables, fire-rings, and vault toilets. Bring your own water or purify the creek water nearby. 3 day limit, per person, per year. No fee. No reservations. Self-register on site. Usually opens around July 1st, depending on winter snowpack, and closes November 1st. Features: Highest campground on the mountain with open views and vistas. There are two small sub-alpine heather meadows a short distance from the campground. Because of the fragile nature of the meadows, great care must be given by all who visit not to incur damage. In recent years, a major effort has been made by local tribes, volunteers, and the Forest Service to re-vegetate the native species and improve the trail system to minimize erosion.",
			note: "Confirm the current season, road access, and permits with the Forest Service.",
			officialUrl: "https://www.fs.usda.gov/recarea/stnf/recarea/?recid=6576",
			sourceName: "US Forest Service"
		},
		{
			id: "jedediah-smith",
			name: "Jedediah Smith Campground",
			lat: 41.796,
			lng: -124.084,
			kind: "watercamp",
			region: "Redwood parks · Northern California",
			state: "CA",
			detail: "Camping beneath redwoods near the Smith River. Check campground reservations and seasonal access.",
			note: "Confirm current access, camping or parking reservations, and seasonal restrictions with the managing park.",
			officialUrl: "https://www.nps.gov/redw/planyourvisit/developedcampgrounds.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "elk-prairie",
			name: "Elk Prairie Campground",
			lat: 41.362,
			lng: -124.024,
			kind: "coastcamp",
			region: "Prairie Creek · Northern California",
			state: "CA",
			detail: "A redwood forest campground beside Elk Prairie. Use the official campground map and reservation details.",
			note: "Confirm current access, camping or parking reservations, and seasonal restrictions with the managing park.",
			officialUrl: "https://www.nps.gov/redw/planyourvisit/developedcampgrounds.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "fern-canyon",
			name: "Fern Canyon Loop",
			lat: 41.4,
			lng: -124.066,
			kind: "trail",
			region: "Prairie Creek · Northern California",
			state: "CA",
			detail: "Walk through a canyon lined with ferns. Check creek crossings and seasonal parking reservation requirements.",
			note: "Confirm current access, camping or parking reservations, and seasonal restrictions with the managing park.",
			officialUrl: "https://www.nps.gov/thingstodo/ferncanyon.htm",
			sourceName: "www.nps.gov"
		},
		{
			id: "usfs-6108010414",
			name: "Tillicum Beach Campground",
			lat: 44.3662,
			lng: -124.0911,
			kind: "coastcamp",
			region: "Oregon Coast · Yachats, OR",
			state: "OR",
			detail: "Tillicum Beach Campground is popular for many reasons, but the number one is that most of the 61 campsites have beachfront views. The campground offers several single-family campsites, a few of which have both electric and water hookups.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42443",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6072010414",
			name: "Cape Perpetua Campground",
			lat: 44.28237,
			lng: -124.10685,
			kind: "coastcamp",
			region: "Oregon Coast · Yachats, OR",
			state: "OR",
			detail: "Cape Perpetua Campground is in the Cape Perpetua Scenic Area off Highway 101. Nestled along the banks of Cape Creek, surrounded by large sitka spruce, Douglas fir, and alder trees, this campground provides visitors easy access to recreation sites in the Cape Perpetua Scenic Area.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42273",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6121010414",
			name: "Waxmyrtle Campground",
			lat: 43.876133,
			lng: -124.143661,
			kind: "coastcamp",
			region: "Oregon Coast · Florence, OR",
			state: "OR",
			detail: "Waxmyrtle Campground is located near the Siltcoos River among shore pine, huckleberry, and other coastal shrubs and conifers. Many sites are surrounded by a thick wall of coastal shrubbery, providing ample privacy from neighboring sites.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42563",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6042010414",
			name: "Tahkenitch Campground",
			lat: 43.795806,
			lng: -124.148957,
			kind: "coastcamp",
			region: "Oregon Coast · Reedsport, OR",
			state: "OR",
			detail: "Tahkenitch Campground is a beautiful campground located in the Oregon Dunes National Recreation Area, 8 miles north of Reedsport. The campground offers 30 sites.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42573",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6059010414",
			name: "Horsfall Beach Campground",
			lat: 43.453666,
			lng: -124.276294,
			kind: "coastcamp",
			region: "Oregon Coast · North Bend, OR",
			state: "OR",
			detail: "Horsfall Beach Campground is ideal for off-road vehicle (OHV) riders or for visitors looking to take it easy on the beach. Flush toilets, drinking water, a picnic area, and an accessible beach viewing platform are available at this 34-site campground.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42625",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6138010414",
			name: "Sutton Campground",
			lat: 44.0542,
			lng: -124.1077,
			kind: "coastcamp",
			region: "Oregon Coast · Florence, OR",
			state: "OR",
			detail: "Sutton Campground is located just off the Pacific Coast in Oregon, 1.5 miles from Sutton Beach and 2 miles from Sutton Lake. The 80-site campground is set among scenic coastal pine, Douglas-fir, spruce, wax myrtle and huckleberry.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42427",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6130010414",
			name: "Drift Creek Falls",
			lat: 44.93573,
			lng: -123.8544,
			kind: "trail",
			region: "Oregon Coast · Lincoln City, OR",
			state: "OR",
			detail: "This is the trailhead for Drift Creek Falls Trail #1378, a family-friendly hike offering something for everyone. Hike through a coastal forest to a 75-foot waterfall, and a suspension bridge 100 feet above the canyon floor (don't worry, the bridge can support 165,000 pounds!).",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42683",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6143010414",
			name: "Cummins Creek Trail",
			lat: 44.26756,
			lng: -124.10232,
			kind: "trail",
			region: "Oregon Coast · Yachats, OR",
			state: "OR",
			detail: "This is the trailhead for Cummins Creek Trail #1382 and Cummins Creek Loop Trail #1382.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42291",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5663296010602",
			name: "Cape Perpetua Trails",
			lat: 44.28072,
			lng: -124.108,
			kind: "trail",
			region: "Oregon Coast · Yachats, OR",
			state: "OR",
			detail: "Conveniently located at the Cape Perpetua Visitor Center, this trailhead is the perfect place to begin your explorations of the unique coastal forest of Cape Perpetua Scenic Area. This is the trailhead for: Whispering Spruce Trail #1305, Cape Cove Trail #1363, Discovery Loop Trail #1387, Giant Spruce Trail #1365, Oregon Coast Trail #1308",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recreation/recarea/?recid=42309",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-27.005251",
			name: "Tahkenitch Creek Trail",
			lat: 43.813788,
			lng: -124.153529,
			kind: "trail",
			region: "Oregon Coast · Reedsport, OR",
			state: "OR",
			detail: "This is the trailhead for Tahkenitch Creek Trail #1336 and provides access to Tahkenitch Dunes Trail #1353.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recarea/?recid=42579",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5661111010602",
			name: "Waxmyrtle Trail",
			lat: 43.8772264,
			lng: -124.1433594,
			kind: "trail",
			region: "Oregon Coast · Florence, OR",
			state: "OR",
			detail: "Trailhead for the Waxmyrtle Trail #1337.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/siuslaw/recreation/recarea/?recid=42567&actid=50",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5122010324",
			name: "Riverside Campground",
			lat: 45.04305,
			lng: -122.061711,
			kind: "watercamp",
			region: "Clackamas River · Estacada, OR",
			state: "OR",
			detail: "Riverside Campground is a charming and rustic campground, situated alongside the Wild and Scenic Clackamas River in Mt. Hood National Forest.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53014",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5128010324",
			name: "Ripplebrook Campground",
			lat: 45.0801,
			lng: -122.042531,
			kind: "watercamp",
			region: "Clackamas River · Estacada, OR",
			state: "OR",
			detail: "Ripplebrook Campground is a charming facility for nature enthusiasts and lies in a beautiful forest setting. Fly fishing and whitewater rafting are popular near the campground, as it neighbors the Clackamas Wild and Scenic River.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=53010",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-5137010324",
			name: "Lake Harriet Campground",
			lat: 45.0737,
			lng: -121.9578,
			kind: "watercamp",
			region: "Lake Harriet · Estacada, OR",
			state: "OR",
			detail: "Lake Harriet Campground sits on the eastern shores of Lake Harriet. It is located between the Oak Grove Fork of the Clackamas River, which flows into the lake, and the nearby forest highway.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52956",
			sourceName: "US Forest Service"
		},
		{
			id: "usfs-6982.004901",
			name: "Clackamas River Trail · Fish Creek",
			lat: 45.15722222,
			lng: -122.15,
			kind: "trail",
			region: "Clackamas River · Estacada, OR",
			state: "OR",
			detail: "CLOSED DUE TO RIVERSIDE FIRE; Parking area in campground, overflow parking on the Highway 224 road. Provides access to: Clackamas River Trail #715 which enters Clackamas Canyon Wilderness.",
			note: "Check the managing agency for current access, seasonal openings, reservations, and fire restrictions.",
			officialUrl: "https://www.fs.usda.gov/recarea/mthood/recarea/?recid=52902",
			sourceName: "US Forest Service"
		},
		{
			id: "molalla-river-trails",
			name: "Molalla River Shared Use Trails",
			lat: 45.104,
			lng: -122.487,
			kind: "trail",
			region: "Molalla River corridor, OR",
			state: "OR",
			detail: "Forest trails for hiking, biking, and horseback riding in the Molalla River corridor.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.blm.gov/visit/molalla",
			sourceName: "Official park / land manager"
		},
		{
			id: "feyrer-park",
			name: "Feyrer Park Campground",
			lat: 45.126,
			lng: -122.537,
			kind: "watercamp",
			region: "Molalla River · Molalla, OR",
			state: "OR",
			detail: "County campground and day-use park beside the Molalla River.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.clackamas.us/parks/feyrer",
			sourceName: "Official park / land manager"
		},
		{
			id: "sandy-river-park",
			name: "Sandy River Park Trails",
			lat: 45.407,
			lng: -122.269,
			kind: "trail",
			region: "Sandy, OR",
			state: "OR",
			detail: "Woodland trails descend toward the Sandy River. Day-use hiking; not a campground.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.ci.sandy.or.us/parks-rec/page/sandy-river-park",
			sourceName: "Official park / land manager"
		},
		{
			id: "wildwood-recreation",
			name: "Wildwood Recreation Site Trails",
			lat: 45.349,
			lng: -121.987,
			kind: "trail",
			region: "Sandy / Welches · Salmon River, OR",
			state: "OR",
			detail: "Explore forest paths and wetland boardwalks along the Salmon River. Day-use recreation.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.blm.gov/visit/wildwood-recreation-site",
			sourceName: "Official park / land manager"
		},
		{
			id: "eagle-fern",
			name: "Eagle Fern Park Trails",
			lat: 45.322,
			lng: -122.293,
			kind: "trail",
			region: "Eagle Creek · Estacada, OR",
			state: "OR",
			detail: "Old-growth forest and walking trails beside Eagle Creek. Day-use park.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.clackamas.us/parks/eaglefern",
			sourceName: "Official park / land manager"
		},
		{
			id: "twin-harbors",
			name: "Twin Harbors State Park Campground",
			lat: 46.858,
			lng: -124.108,
			kind: "coastcamp",
			region: "Washington Coast · Westport, WA",
			state: "WA",
			detail: "Coastal camping with trails through the dunes to the Pacific shore.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://parks.wa.gov/node/1084",
			sourceName: "Official park / land manager"
		},
		{
			id: "second-beach-trail",
			name: "Second Beach Trail",
			lat: 47.8981666667,
			lng: -124.623816667,
			kind: "trail",
			region: "Olympic Coast · La Push, WA",
			state: "WA",
			detail: "A forest trail to the Olympic coast and sea stacks. Check tides before exploring the shore.",
			note: "Approximate park-area waypoint. Use the official park map for entrances and current access, camping reservations, or permits.",
			officialUrl: "https://www.nps.gov/olym/planyourvisit/second-beach-trail.htm",
			sourceName: "Official park / land manager",
			locationPrecision: "published-trailhead",
			coordinateSource: "https://www.wta.org/go-hiking/hikes/second-beach",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z"
		},
		{
			id: "denny-blaine",
			name: "Denny Blaine Park",
			lat: 47.62,
			lng: -122.28028,
			kind: "beach",
			region: "Lake Washington · Seattle, WA",
			state: "WA",
			detail: "A lakeside gathering place with a longstanding connection to Seattle’s LGBTQ+ community.",
			note: "Use the marked clothing-optional area. Other parts of the park require clothing; follow current signs and Seattle Parks updates.",
			officialUrl: "https://www.seattle.gov/parks/parks/denny-blaine-park",
			sourceName: "Seattle Parks and Recreation",
			special: !1
		},
		{
			id: "howell-park",
			name: "Howell Park",
			lat: 47.6175,
			lng: -122.28056,
			kind: "beach",
			region: "Lake Washington · Madrona, Seattle, WA",
			state: "WA",
			detail: "A small, secluded Lake Washington beach traditionally used for nude recreation.",
			note: "Seattle Parks does not designate this park clothing-optional on its park page. The public approach starts between private driveways; respect neighboring property and follow current posted rules.",
			officialUrl: "https://www.seattle.gov/parks/parks/howell-park",
			sourceName: "Seattle Parks and Recreation",
			special: !1
		},
		{
			id: "glass-bar-island",
			name: "Glass Bar Island · BRING Beach",
			lat: 44.0203,
			lng: -123.018,
			kind: "beach",
			region: "Willamette River confluence · Eugene–Springfield, OR",
			state: "OR",
			detail: "A longstanding nude-recreation spot near the meeting of the Coast Fork and Middle Fork of the Willamette River, also known as Glassbar Island or BRING Beach.",
			note: "River access only is reported. Former land access is closed; the map pin identifies the island, not a parking lot or walking entrance. Confirm current access with Oregon State Parks before visiting.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=194",
			sourceName: "Oregon State Parks · Willamette River Greenway",
			special: !1,
			directionsDisabled: !0
		},
		{
			id: "fishing-or-barton-park",
			name: "Barton Park",
			lat: 45.38118,
			lng: -122.41148,
			kind: "fishing",
			region: "Clackamas River · Barton, OR",
			state: "OR",
			detail: "Riverbank fishing east of Portland.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-bethany-pond",
			name: "Bethany Pond",
			lat: 45.55635,
			lng: -122.86798,
			kind: "fishing",
			region: "Bethany · Washington County, OR",
			state: "OR",
			detail: "An easy neighborhood pond outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-commonwealth-lake",
			name: "Commonwealth Lake",
			lat: 45.51093,
			lng: -122.81037,
			kind: "fishing",
			region: "Beaverton · Washington County, OR",
			state: "OR",
			detail: "A city lake for a short fishing trip.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-dorman-pond",
			name: "Dorman Pond",
			lat: 45.61343,
			lng: -123.24612,
			kind: "fishing",
			region: "Forest Grove · Coast Range, OR",
			state: "OR",
			detail: "A small pond beside the Coast Range foothills.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-estacada-lake",
			name: "Estacada Lake",
			lat: 45.29778,
			lng: -122.34599,
			kind: "fishing",
			region: "Clackamas River · Estacada, OR",
			state: "OR",
			detail: "Reservoir fishing near Estacada.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-faraday-lake",
			name: "Faraday Lake",
			lat: 45.26571,
			lng: -122.31473,
			kind: "fishing",
			region: "Estacada · Clackamas County, OR",
			state: "OR",
			detail: "A bank-fishing reservoir near town.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-gilbert-river",
			name: "Gilbert River",
			lat: 45.79151,
			lng: -122.7988,
			kind: "fishing",
			region: "Sauvie Island · Multnomah County, OR",
			state: "OR",
			detail: "A river-fishing destination on Sauvie Island.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-henry-hagg-lake",
			name: "Henry Hagg Lake",
			lat: 45.47517,
			lng: -123.19965,
			kind: "fishing",
			region: "Gaston · Washington County, OR",
			state: "OR",
			detail: "A lake outing in the western Portland foothills.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-north-fork-reservoir",
			name: "North Fork Reservoir",
			lat: 45.22379,
			lng: -122.2459,
			kind: "fishing",
			region: "Clackamas River · Estacada, OR",
			state: "OR",
			detail: "A reservoir fishing base above Estacada.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-sandy-hatchery",
			name: "Sandy Hatchery",
			lat: 45.40677,
			lng: -122.25545,
			kind: "fishing",
			region: "Sandy River · Sandy, OR",
			state: "OR",
			detail: "River access in the Sandy area.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-st-louis-ponds",
			name: "St. Louis Ponds",
			lat: 45.11334,
			lng: -122.93203,
			kind: "fishing",
			region: "Gervais · Marion County, OR",
			state: "OR",
			detail: "A collection of fishing ponds north of Salem.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-vernonia-lake",
			name: "Vernonia Lake",
			lat: 45.85691,
			lng: -123.17488,
			kind: "fishing",
			region: "Vernonia · Columbia County, OR",
			state: "OR",
			detail: "A lake-fishing stop in the northern Coast Range.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "fishing-or-crane-prairie-reservoir",
			name: "Crane Prairie Reservoir",
			lat: 43.796477,
			lng: -121.759458,
			kind: "fishing",
			region: "Cascade Lakes · Deschutes County, OR",
			state: "OR",
			detail: "A Cascade Lakes fishing destination.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-wickiup-reservoir",
			name: "Wickiup Reservoir",
			lat: 43.677634,
			lng: -121.688977,
			kind: "fishing",
			region: "La Pine · Deschutes County, OR",
			state: "OR",
			detail: "A large reservoir fishing outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-davis-lake",
			name: "Davis Lake",
			lat: 43.588415,
			lng: -121.853743,
			kind: "fishing",
			region: "Crescent · Central Oregon",
			state: "OR",
			detail: "A lake destination for fly anglers.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-three-creeks-lake",
			name: "Three Creeks Lake",
			lat: 44.096077,
			lng: -121.624628,
			kind: "fishing",
			region: "Sisters · Central Oregon",
			state: "OR",
			detail: "A mountain-lake fishing trip above Sisters.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-hosmer-lake",
			name: "Hosmer Lake",
			lat: 43.96265,
			lng: -121.784161,
			kind: "fishing",
			region: "Cascade Lakes · Central Oregon",
			state: "OR",
			detail: "A sheltered lake setting for fly anglers.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-big-lava-lake",
			name: "Big Lava Lake",
			lat: 43.914612,
			lng: -121.767354,
			kind: "fishing",
			region: "Cascade Lakes · Central Oregon",
			state: "OR",
			detail: "A mountain-lake fishing destination.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-south-twin-lake",
			name: "South Twin Lake",
			lat: 43.714674,
			lng: -121.770841,
			kind: "fishing",
			region: "La Pine · Central Oregon",
			state: "OR",
			detail: "A smaller lake for a relaxed fishing outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-suttle-lake",
			name: "Suttle Lake",
			lat: 44.427103,
			lng: -121.7304096,
			kind: "fishing",
			region: "Sisters · Central Oregon",
			state: "OR",
			detail: "A forested lake near Santiam Pass.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-metolius-river-wizard-falls",
			name: "Metolius River · Wizard Falls",
			lat: 44.522557,
			lng: -121.632568,
			kind: "fishing",
			region: "Camp Sherman · Central Oregon",
			state: "OR",
			detail: "A spring-fed river destination for experienced fly anglers.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-fall-river",
			name: "Fall River",
			lat: 43.797739,
			lng: -121.574621,
			kind: "fishing",
			region: "Sunriver · Central Oregon",
			state: "OR",
			detail: "A clear spring-fed fishing river.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "fishing-or-diamond-lake",
			name: "Diamond Lake",
			lat: 43.165,
			lng: -122.145,
			kind: "fishing",
			region: "Umpqua National Forest · Southern Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/recreation-report/fishing-report/southwest-zone",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-lake-of-the-woods",
			name: "Lake of the Woods",
			lat: 42.377,
			lng: -122.209,
			kind: "fishing",
			region: "Klamath County · Southern Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/recreation-report/fishing-report/southwest-zone",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-fish-lake",
			name: "Fish Lake",
			lat: 42.385,
			lng: -122.336,
			kind: "fishing",
			region: "Jackson County · Southern Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/recreation-report/fishing-report/southwest-zone",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-lost-creek-reservoir",
			name: "Lost Creek Reservoir",
			lat: 42.683,
			lng: -122.657,
			kind: "fishing",
			region: "Rogue River · Southern Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/recreation-report/fishing-report/southwest-zone",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-tenmile-lakes",
			name: "Tenmile Lakes",
			lat: 43.583,
			lng: -124.165,
			kind: "fishing",
			region: "Lakeside · Oregon Coast",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/recreation-report/fishing-report/southwest-zone",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-siltcoos-lake",
			name: "Siltcoos Lake",
			lat: 43.88,
			lng: -124.115,
			kind: "fishing",
			region: "Florence · Oregon Coast",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/fall-coastal-salmon-management",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-wallowa-lake",
			name: "Wallowa Lake",
			lat: 45.303,
			lng: -117.212,
			kind: "fishing",
			region: "Joseph · Northeast Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/summer-fishing-outlook-dry-year",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-or-phillips-reservoir",
			name: "Phillips Reservoir",
			lat: 44.667,
			lng: -118.012,
			kind: "fishing",
			region: "Baker County · Eastern Oregon",
			state: "OR",
			detail: "A regional fishing destination. Use the official report to plan your outing.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://myodfw.com/articles/summer-fishing-outlook-dry-year",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "approximate-area"
		},
		{
			id: "fishing-wa-lake-washington",
			name: "Lake Washington",
			lat: 47.61146096413376,
			lng: -122.2716666866253,
			kind: "fishing",
			region: "King County · Washington",
			state: "WA",
			detail: "Lake fishing in King County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=42943&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-sammamish",
			name: "Lake Sammamish",
			lat: 47.59474336015241,
			lng: -122.09766192194334,
			kind: "fishing",
			region: "King County · Washington",
			state: "WA",
			detail: "Lake fishing in King County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=15721&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-green-lake",
			name: "Green Lake",
			lat: 47.67811467966786,
			lng: -122.3384643161061,
			kind: "fishing",
			region: "King County · Washington",
			state: "WA",
			detail: "Lake fishing in King County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=14983&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-angle-lake",
			name: "Angle Lake",
			lat: 47.427504283634526,
			lng: -122.28683438176986,
			kind: "fishing",
			region: "King County · Washington",
			state: "WA",
			detail: "Lake fishing in King County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=20616&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-pine-lake",
			name: "Pine Lake",
			lat: 47.58744821013871,
			lng: -122.04476253965154,
			kind: "fishing",
			region: "King County · Washington",
			state: "WA",
			detail: "Lake fishing in King County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=17082&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-american-lake",
			name: "American Lake",
			lat: 47.13289125423283,
			lng: -122.56196496925051,
			kind: "fishing",
			region: "Pierce County · Washington",
			state: "WA",
			detail: "Lake fishing in Pierce County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=24851&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-spanaway-lake",
			name: "Spanaway Lake",
			lat: 47.11022866303798,
			lng: -122.44804451731858,
			kind: "fishing",
			region: "Pierce County · Washington",
			state: "WA",
			detail: "Lake fishing in Pierce County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=25131&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-kapowsin",
			name: "Lake Kapowsin",
			lat: 46.9738530065227,
			lng: -122.22726097685451,
			kind: "fishing",
			region: "Pierce County · Washington",
			state: "WA",
			detail: "Lake fishing in Pierce County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=27948&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-goodwin",
			name: "Lake Goodwin",
			lat: 48.13479791564891,
			lng: -122.29406803864578,
			kind: "fishing",
			region: "Snohomish County · Washington",
			state: "WA",
			detail: "Lake fishing in Snohomish County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=8314&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-stevens",
			name: "Lake Stevens",
			lat: 48.00438180339133,
			lng: -122.08470922884595,
			kind: "fishing",
			region: "Snohomish County · Washington",
			state: "WA",
			detail: "Lake fishing in Snohomish County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=10030&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-roesiger",
			name: "Lake Roesiger",
			lat: 47.99456811297653,
			lng: -121.90897912389671,
			kind: "fishing",
			region: "Snohomish County · Washington",
			state: "WA",
			detail: "Lake fishing in Snohomish County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=10306&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-whatcom",
			name: "Lake Whatcom",
			lat: 48.740189373605254,
			lng: -122.34578674270176,
			kind: "fishing",
			region: "Whatcom County · Washington",
			state: "WA",
			detail: "Lake fishing in Whatcom County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=2190&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-padden",
			name: "Lake Padden",
			lat: 48.70290338751171,
			lng: -122.45336297139868,
			kind: "fishing",
			region: "Whatcom County · Washington",
			state: "WA",
			detail: "Lake fishing in Whatcom County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=2629&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-pass-lake",
			name: "Pass Lake",
			lat: 48.42034402202213,
			lng: -122.6360579213582,
			kind: "fishing",
			region: "Skagit County · Washington",
			state: "WA",
			detail: "Lake fishing in Skagit County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=5231&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-battle-ground-lake",
			name: "Battle Ground Lake",
			lat: 45.804756117418385,
			lng: -122.49404478792268,
			kind: "fishing",
			region: "Clark County · Washington",
			state: "WA",
			detail: "Lake fishing in Clark County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=40584&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lacamas-lake",
			name: "Lacamas Lake",
			lat: 45.616843712716744,
			lng: -122.4258001746401,
			kind: "fishing",
			region: "Clark County · Washington",
			state: "WA",
			detail: "Lake fishing in Clark County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=41537&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-merwin",
			name: "Lake Merwin",
			lat: 45.97914307543772,
			lng: -122.44777687505947,
			kind: "fishing",
			region: "Cowlitz County · Washington",
			state: "WA",
			detail: "Lake fishing in Cowlitz County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=39528&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-yale-reservoir",
			name: "Yale Reservoir",
			lat: 45.99954076605395,
			lng: -122.31983028818145,
			kind: "fishing",
			region: "Cowlitz County · Washington",
			state: "WA",
			detail: "Lake fishing in Cowlitz County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=39145&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-silver-lake-cowlitz-county",
			name: "Silver Lake · Cowlitz County",
			lat: 46.28964624605629,
			lng: -122.79957909694285,
			kind: "fishing",
			region: "Cowlitz County · Washington",
			state: "WA",
			detail: "Lake fishing in Cowlitz County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=36856&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-kress-lake",
			name: "Kress Lake",
			lat: 46.04705023785386,
			lng: -122.85095339500374,
			kind: "fishing",
			region: "Cowlitz County · Washington",
			state: "WA",
			detail: "Lake fishing in Cowlitz County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=39155&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-riffe-lake",
			name: "Riffe Lake",
			lat: 46.47777642005644,
			lng: -122.29584114143842,
			kind: "fishing",
			region: "Lewis County · Washington",
			state: "WA",
			detail: "Lake fishing in Lewis County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=34809&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-mayfield-lake",
			name: "Mayfield Lake",
			lat: 46.54464079607174,
			lng: -122.52939435314221,
			kind: "fishing",
			region: "Lewis County · Washington",
			state: "WA",
			detail: "Lake fishing in Lewis County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=34658&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-black-lake-thurston-county",
			name: "Black Lake · Thurston County",
			lat: 46.982951640708805,
			lng: -122.98156373283759,
			kind: "fishing",
			region: "Thurston County · Washington",
			state: "WA",
			detail: "Lake fishing in Thurston County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=27101&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-lake-chelan",
			name: "Lake Chelan",
			lat: 48.03069082796324,
			lng: -120.34546731873388,
			kind: "fishing",
			region: "Chelan County · Washington",
			state: "WA",
			detail: "Lake fishing in Chelan County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=6287&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-banks-lake",
			name: "Banks Lake",
			lat: 47.85360454093857,
			lng: -119.1730516395931,
			kind: "fishing",
			region: "Grant County · Washington",
			state: "WA",
			detail: "Lake fishing in Grant County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=10989&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-potholes-reservoir",
			name: "Potholes Reservoir",
			lat: 46.99640775851659,
			lng: -119.29831218202493,
			kind: "fishing",
			region: "Grant County · Washington",
			state: "WA",
			detail: "Lake fishing in Grant County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=25729&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-moses-lake",
			name: "Moses Lake",
			lat: 47.18455548423423,
			lng: -119.35898381061278,
			kind: "fishing",
			region: "Grant County · Washington",
			state: "WA",
			detail: "Lake fishing in Grant County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=23863&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-franklin-roosevelt-lake",
			name: "Franklin Roosevelt Lake",
			lat: 47.837103595707234,
			lng: -118.420710133149,
			kind: "fishing",
			region: "Stevens County · Washington",
			state: "WA",
			detail: "Lake fishing in Stevens County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=946&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-curlew-lake",
			name: "Curlew Lake",
			lat: 48.73354196963192,
			lng: -118.66597461293992,
			kind: "fishing",
			region: "Ferry County · Washington",
			state: "WA",
			detail: "Lake fishing in Ferry County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=2204&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "fishing-wa-conconully-reservoir",
			name: "Conconully Reservoir",
			lat: 48.544926050303786,
			lng: -119.7509356124857,
			kind: "fishing",
			region: "Okanogan County · Washington",
			state: "WA",
			detail: "Lake fishing in Okanogan County. Choose a permitted shoreline or launch using the agency map.",
			note: "Check the current fishing report, species rules, license requirements and fish-consumption advisories before casting. Access and seasons can change.",
			officialUrl: "https://wdfw.wa.gov/fishing/locations/lowland-lakes",
			sourceName: "Washington Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://geodataservices.wdfw.wa.gov/arcgis/rest/services/ApplicationServices/FishWA_2014_AllLakes_PROD/MapServer/2/query?objectIds=4124&outFields=*&outSR=4326&f=pjson"
		},
		{
			id: "boating-or-chinook-landing-marine-park",
			name: "Chinook Landing Marine Park",
			lat: 45.56089,
			lng: -122.44116,
			kind: "boating",
			region: "Columbia River · Fairview, OR",
			state: "OR",
			detail: "A Portland-area launch for a Columbia River outing.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "boating-or-cedaroak-boat-ramp",
			name: "Cedaroak Boat Ramp",
			lat: 45.39045,
			lng: -122.62973,
			kind: "boating",
			region: "Willamette River · West Linn, OR",
			state: "OR",
			detail: "A river launch south of Portland.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "boating-or-cook-park",
			name: "Cook Park",
			lat: 45.39447,
			lng: -122.77155,
			kind: "boating",
			region: "Tualatin River · Tigard, OR",
			state: "OR",
			detail: "A river destination for a paddling day.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "boating-or-scappoose-bay",
			name: "Scappoose Bay",
			lat: 45.82796,
			lng: -122.83787,
			kind: "boating",
			region: "Scappoose · Columbia County, OR",
			state: "OR",
			detail: "A sheltered lower-river boating destination.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "boating-or-willamette-park-portland-launch",
			name: "Willamette Park · Portland Launch",
			lat: 45.47539,
			lng: -122.66925,
			kind: "boating",
			region: "Willamette River · Portland, OR",
			state: "OR",
			detail: "A city launch for time on the Willamette.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-60-minutes-portland",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=1cx0x3-agEyK28iKr5_WjjX2-dDc"
		},
		{
			id: "boating-or-lake-billy-chinook-crooked-river-launch",
			name: "Lake Billy Chinook · Crooked River Launch",
			lat: 44.55531,
			lng: -121.262316,
			kind: "boating",
			region: "Culver · Central Oregon",
			state: "OR",
			detail: "A canyon-reservoir boating base.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "boating-or-cultus-lake-boating-site",
			name: "Cultus Lake Boating Site",
			lat: 43.828165,
			lng: -121.8378,
			kind: "boating",
			region: "Cascade Lakes · Central Oregon",
			state: "OR",
			detail: "A mountain-lake launch for a day on the water.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "boating-or-elk-lake-boating-site",
			name: "Elk Lake Boating Site",
			lat: 43.980436,
			lng: -121.805822,
			kind: "boating",
			region: "Cascade Lakes · Central Oregon",
			state: "OR",
			detail: "A Cascade Lakes sailing and boating destination.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "boating-or-paulina-lake-little-crater-launch",
			name: "Paulina Lake · Little Crater Launch",
			lat: 43.713798,
			lng: -121.242709,
			kind: "boating",
			region: "Newberry Caldera · Central Oregon",
			state: "OR",
			detail: "A caldera-lake boating base.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "boating-or-prineville-reservoir-boating",
			name: "Prineville Reservoir Boating",
			lat: 44.127005,
			lng: -120.722848,
			kind: "boating",
			region: "Prineville · Central Oregon",
			state: "OR",
			detail: "A high-desert reservoir outing.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://myodfw.com/articles/50-places-go-fishing-within-90-minutes-bend",
			sourceName: "Oregon Department of Fish and Wildlife",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.google.com/maps/d/viewer?mid=10LVou9jmOzYPq-Qjzutac7vgj18"
		},
		{
			id: "boating-or-fern-ridge-lake-richardson-park",
			name: "Fern Ridge Lake · Richardson Park",
			lat: 44.1180142,
			lng: -123.3194646,
			kind: "boating",
			region: "Eugene · Willamette Valley, OR",
			state: "OR",
			detail: "A lake boating destination. Confirm the active launch and reservoir level before travelling.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://www.nwp.usace.army.mil/Missions/Recreation/Willamette-Valley/",
			sourceName: "Public land manager",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/way/966255815",
			coordinateCheckedAt: "2026-09-22T23:06:44.124Z"
		},
		{
			id: "boating-or-dexter-reservoir-lowell",
			name: "Dexter Reservoir · Lowell",
			lat: 43.918,
			lng: -122.786,
			kind: "boating",
			region: "Lowell · Willamette Valley, OR",
			state: "OR",
			detail: "A lake boating destination. Confirm the active launch and reservoir level before travelling.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://www.nwp.usace.army.mil/Missions/Recreation/Willamette-Valley/",
			sourceName: "Public land manager",
			locationPrecision: "approximate-area"
		},
		{
			id: "boating-or-detroit-lake-boating",
			name: "Detroit Lake Boating",
			lat: 44.729984,
			lng: -122.176582,
			kind: "boating",
			region: "Detroit · North Santiam, OR",
			state: "OR",
			detail: "A lake boating destination. Confirm the active launch and reservoir level before travelling.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=65",
			sourceName: "Public land manager",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=65",
			coordinateCheckedAt: "2026-09-22T23:02:50.431Z"
		},
		{
			id: "boating-or-wallowa-lake-state-park-launch",
			name: "Wallowa Lake · State Park Launch",
			lat: 45.282,
			lng: -117.212,
			kind: "boating",
			region: "Joseph · Northeast Oregon",
			state: "OR",
			detail: "A lake boating destination. Confirm the active launch and reservoir level before travelling.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=20",
			sourceName: "Public land manager",
			locationPrecision: "approximate-area"
		},
		{
			id: "boating-or-emigrant-lake-boating",
			name: "Emigrant Lake Boating",
			lat: 42.156,
			lng: -122.605,
			kind: "boating",
			region: "Ashland · Southern Oregon",
			state: "OR",
			detail: "A lake boating destination. Confirm the active launch and reservoir level before travelling.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://www.jacksoncountyor.gov/Document%20Center/Departments/Parks/General%20Information/About%20Us/Parks%20Brochure.pdf",
			sourceName: "Public land manager",
			locationPrecision: "approximate-area"
		},
		{
			id: "boating-wa-lake-chelan-state-park-boating",
			name: "Lake Chelan State Park · Boating",
			lat: 47.87255,
			lng: -120.19661,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/lake-chelan-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/lake-chelan-state-park"
		},
		{
			id: "boating-wa-lake-sammamish-state-park-boating",
			name: "Lake Sammamish State Park · Boating",
			lat: 47.556941651825,
			lng: -122.06324418214,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/lake-sammamish-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/lake-sammamish-state-park"
		},
		{
			id: "boating-wa-deception-pass-state-park-boating",
			name: "Deception Pass State Park · Boating",
			lat: 48.39733,
			lng: -122.64602,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/deception-pass-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/deception-pass-state-park"
		},
		{
			id: "boating-wa-lake-wenatchee-state-park-boating",
			name: "Lake Wenatchee State Park · Boating",
			lat: 47.810127258301,
			lng: -120.7236251831,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/lake-wenatchee-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/lake-wenatchee-state-park"
		},
		{
			id: "boating-wa-steamboat-rock-state-park-boating",
			name: "Steamboat Rock State Park · Boating",
			lat: 47.8659,
			lng: -119.1276,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/steamboat-rock-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/steamboat-rock-state-park"
		},
		{
			id: "boating-wa-potholes-state-park-boating",
			name: "Potholes State Park · Boating",
			lat: 46.98055267,
			lng: -119.3417435,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/potholes-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/potholes-state-park"
		},
		{
			id: "boating-wa-sun-lakes-dry-falls-state-park-boating",
			name: "Sun Lakes-Dry Falls State Park · Boating",
			lat: 47.59168,
			lng: -119.36197,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/sun-lakes-dry-falls-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/sun-lakes-dry-falls-state-park"
		},
		{
			id: "boating-wa-lincoln-rock-state-park-boating",
			name: "Lincoln Rock State Park · Boating",
			lat: 47.5349,
			lng: -120.2833,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/lincoln-rock-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/lincoln-rock-state-park"
		},
		{
			id: "boating-wa-daroga-state-park-boating",
			name: "Daroga State Park · Boating",
			lat: 47.709224700928,
			lng: -120.20222473144,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/daroga-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/daroga-state-park"
		},
		{
			id: "boating-wa-twenty-five-mile-creek-state-park-boating",
			name: "Twenty-Five Mile Creek State Park · Boating",
			lat: 47.99247,
			lng: -120.25912,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/twenty-five-mile-creek-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/twenty-five-mile-creek-state-park"
		},
		{
			id: "boating-wa-curlew-lake-state-park-boating",
			name: "Curlew Lake State Park · Boating",
			lat: 48.71892548,
			lng: -118.6606674,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/curlew-lake-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/curlew-lake-state-park"
		},
		{
			id: "boating-wa-pearrygin-lake-state-park-boating",
			name: "Pearrygin Lake State Park · Boating",
			lat: 48.4937,
			lng: -120.1583,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/pearrygin-lake-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/pearrygin-lake-state-park"
		},
		{
			id: "boating-wa-ike-kinswa-state-park-boating",
			name: "Ike Kinswa State Park · Boating",
			lat: 46.55535,
			lng: -122.52999,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/ike-kinswa-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/ike-kinswa-state-park"
		},
		{
			id: "boating-wa-twanoh-state-park-boating",
			name: "Twanoh State Park · Boating",
			lat: 47.3749,
			lng: -122.9738,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/twanoh-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/twanoh-state-park"
		},
		{
			id: "boating-wa-joemma-beach-state-park-boating",
			name: "Joemma Beach State Park · Boating",
			lat: 47.22538376,
			lng: -122.8055115,
			kind: "boating",
			region: "Washington State Parks",
			state: "WA",
			detail: "A state-park boating destination listed in Washington’s public launch directory.",
			note: "Check launch access, water levels, wind and local boat restrictions before departure. Confirm permits and the right launch for your watercraft.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/joemma-beach-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/joemma-beach-state-park"
		},
		{
			id: "atv-or-tillamook-state-forest-ohv-areas",
			name: "Tillamook State Forest OHV Areas",
			lat: 45.612596,
			lng: -123.349543,
			kind: "atv",
			region: "Tillamook, Washington County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=3",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-sand-lake-recreation-area",
			name: "Sand Lake Recreation Area",
			lat: 45.2866036907,
			lng: -123.957320005,
			kind: "atv",
			region: "Tillamook County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=2",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-oregon-dunes-national-recreation-area",
			name: "Oregon Dunes National Recreation Area",
			lat: 44.010596,
			lng: -124.113007,
			kind: "atv",
			region: "Coos, Douglas, Lane County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=9",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-winchester-bay",
			name: "Winchester Bay",
			lat: 43.670107,
			lng: -124.188266,
			kind: "atv",
			region: "Douglas County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=51",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-shotgun-creek-ohv-area",
			name: "Shotgun Creek OHV Area",
			lat: 44.2457467,
			lng: -122.8634267,
			kind: "atv",
			region: "Lane County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=24",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-cline-buttes-ohv-trail-system",
			name: "Cline Buttes OHV Trail System",
			lat: 44.290558,
			lng: -121.333866,
			kind: "atv",
			region: "Deschutes County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=48",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-east-fort-rock-ohv-trail-system",
			name: "East Fort Rock OHV Trail System",
			lat: 43.779095,
			lng: -120.997665,
			kind: "atv",
			region: "Deschutes County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=28",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-millican-valley-ohv-trail-system",
			name: "Millican Valley OHV Trail System",
			lat: 44.062401,
			lng: -120.909,
			kind: "atv",
			region: "Crook, Deschutes County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=35",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-morrow-grant-county-ohv-park",
			name: "Morrow/Grant County OHV Park",
			lat: 45.0226444,
			lng: -119.6756556,
			kind: "atv",
			region: "Grant, Morrow County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=40",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-or-virtue-flat-ohv-area",
			name: "Virtue Flat OHV Area",
			lat: 44.797288,
			lng: -117.673316,
			kind: "atv",
			region: "Baker County · Oregon",
			state: "OR",
			detail: "A designated Oregon riding destination. Pick routes suitable for your vehicle and experience.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.rideatvoregon.org/wheretoride/view/dsp_location.cfm?siteid=44",
			sourceName: "Oregon Parks and Recreation · Ride ATV Oregon",
			locationPrecision: "agency-area",
			coordinateSource: "https://www.rideatvoregon.org/wheretoride/cfcs/ridingGW.cfc?method=trailSearch&queryformat=column&returnformat=json"
		},
		{
			id: "atv-wa-walker-valley-orv-area",
			name: "Walker Valley ORV Area",
			lat: 48.375329,
			lng: -122.169678,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/reiter-foothills-and-walker-valley",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-reiter-foothills-orv-area",
			name: "Reiter Foothills ORV Area",
			lat: 47.841336,
			lng: -121.604182,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/reiter-foothills-and-walker-valley",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-tahuya-state-forest-elfendahl-pass",
			name: "Tahuya State Forest · Elfendahl Pass",
			lat: 47.438681,
			lng: -122.9003,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/green-mountain-and-tahuya-state-forest",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-capitol-forest-rock-candy",
			name: "Capitol Forest · Rock Candy",
			lat: 47.031898,
			lng: -123.0932561,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/capitol-state-forest",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-jones-creek-orv-trailhead",
			name: "Jones Creek ORV Trailhead",
			lat: 45.6669051,
			lng: -122.3109694,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/yacolt-burn-state-forest",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-sadie-creek-multi-use-trails",
			name: "Sadie Creek Multi-Use Trails",
			lat: 48.1338994,
			lng: -123.9076991,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.dnr.wa.gov/OlympicPeninsula",
			sourceName: "Public land manager",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/node/10721972637",
			coordinateCheckedAt: "2026-09-22T23:06:44.124Z"
		},
		{
			id: "atv-wa-ahtanum-state-forest-ahtanum-camp",
			name: "Ahtanum State Forest · Ahtanum Camp",
			lat: 46.517052,
			lng: -121.017655,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/ahtanum-state-forest",
			sourceName: "Public land manager",
			locationPrecision: "agency-area"
		},
		{
			id: "atv-wa-beverly-dunes",
			name: "Beverly Dunes",
			lat: 46.8284136,
			lng: -119.8961327,
			kind: "atv",
			region: "Washington · Dune riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://dnr.wa.gov/forest-and-trust-lands/naneum-ridge-state-forest",
			sourceName: "Public land manager",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/relation/21157779",
			coordinateCheckedAt: "2026-09-22T23:06:44.124Z"
		},
		{
			id: "atv-wa-moses-lake-sand-dunes",
			name: "Moses Lake Sand Dunes",
			lat: 47.065,
			lng: -119.321,
			kind: "atv",
			region: "Washington · Dune riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://www.grantcountywa.gov/459/Moses-Lake-Sand-Dunes",
			sourceName: "Public land manager",
			locationPrecision: "approximate-area"
		},
		{
			id: "atv-wa-riverside-state-park-orv-area",
			name: "Riverside State Park · ORV Area",
			lat: 47.746,
			lng: -117.527,
			kind: "atv",
			region: "Washington · Forest riding",
			state: "WA",
			detail: "A public off-road riding destination. Use the official trail map to choose ATV-compatible routes.",
			note: "Use the land manager’s current motor-vehicle map. Check vehicle-class and width limits, permits, seasonal closures and fire restrictions before riding.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/riverside-state-park",
			sourceName: "Public land manager",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-bc-cypress",
			name: "Cypress Mountain",
			lat: 49.396,
			lng: -123.204,
			kind: "winter",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "North Shore skiing and snowboarding.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.cypressmountain.com/",
			sourceName: "Cypress Mountain",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "winter-bc-grouse",
			name: "Grouse Mountain",
			lat: 49.38,
			lng: -123.081,
			kind: "winter",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Lift-accessed winter recreation above Vancouver.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.grousemountain.com/",
			sourceName: "Grouse Mountain",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "winter-bc-seymour",
			name: "Mt Seymour",
			lat: 49.367,
			lng: -122.949,
			kind: "winter",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "North Shore ski, snowboard and snowshoe outings.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://mtseymour.ca/",
			sourceName: "Mt Seymour",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-wreck",
			name: "Wreck Beach",
			lat: 49.262,
			lng: -123.262,
			kind: "beach",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Clothing-optional shoreline below the University of British Columbia.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. Use the signed clothing-optional area and official beach access.",
			officialUrl: "https://metrovancouver.org/services/regional-parks/park/pacific-spirit-regional-park",
			sourceName: "Metro Vancouver",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-lynn",
			name: "Lynn Headwaters Regional Park",
			lat: 49.36,
			lng: -123.027,
			kind: "trail",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Forest trails following Lynn Creek into the North Shore mountains.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://metrovancouver.org/services/regional-parks/Documents/lynn-headwaters-regional-park-map.pdf",
			sourceName: "Metro Vancouver",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-stanley",
			name: "Stanley Park",
			lat: 49.301,
			lng: -123.141,
			kind: "dayuse",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Seawall walks, forest paths and waterfront picnic stops.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://vancouver.ca/parks-recreation-culture/stanley-park.aspx",
			sourceName: "City of Vancouver",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-golden-ears",
			name: "Golden Ears Campgrounds",
			lat: 49.327,
			lng: -122.458,
			kind: "watercamp",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Designated camping near Alouette Lake and forest trails.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/golden-ears-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-porteau",
			name: "Porteau Cove Campground",
			lat: 49.559,
			lng: -123.235,
			kind: "coastcamp",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Waterfront camping beside Howe Sound.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/porteau-cove-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-buntzen",
			name: "Buntzen Lake",
			lat: 49.351,
			lng: -122.856,
			kind: "fishing",
			region: "Vancouver & Lower Mainland · BC, Canada",
			state: "BC",
			detail: "Lakeside fishing and forest scenery near Anmore.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. Check the applicable British Columbia fishing licence and current fishing regulations.",
			officialUrl: "https://www.bchydro.com/community/recreation_areas/buntzen_lake.html",
			sourceName: "BC Hydro",
			locationPrecision: "approximate-area",
			browseRegion: "vancouver"
		},
		{
			id: "bc-east-sooke",
			name: "East Sooke Coast Trail",
			lat: 48.3269817,
			lng: -123.6390874,
			kind: "trail",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Rocky coastal hiking from the East Sooke park trail network.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/east-sooke-regional-park",
			sourceName: "Capital Regional District",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/way/162579100",
			coordinateCheckedAt: "2026-09-22T23:06:44.124Z",
			browseRegion: "south-island"
		},
		{
			id: "bc-jordan-river",
			name: "Jordan River Campground",
			lat: 48.421,
			lng: -124.056,
			kind: "coastcamp",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Oceanfront camping on the southern island coast.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/jordan-river-regional-park",
			sourceName: "Capital Regional District",
			locationPrecision: "approximate-area",
			browseRegion: "south-island"
		},
		{
			id: "bc-island-view",
			name: "Island View Beach Campground",
			lat: 48.574,
			lng: -123.367,
			kind: "coastcamp",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Seasonal camping and shoreline walks on the Saanich Peninsula.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/island-view-beach-regional-park",
			sourceName: "Capital Regional District",
			locationPrecision: "approximate-area",
			browseRegion: "south-island"
		},
		{
			id: "bc-goldstream",
			name: "Goldstream Campground",
			lat: 48.4621928,
			lng: -123.5629335,
			kind: "camp",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Forest camping near Goldstream’s river and walking trails.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/goldstream-park/",
			sourceName: "BC Parks",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/way/164113984",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			browseRegion: "south-island"
		},
		{
			id: "bc-sooke-potholes",
			name: "Spring Salmon Place Campground",
			lat: 48.461831,
			lng: -123.7389582,
			kind: "watercamp",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Seasonal camping at the north end of Sooke Potholes Regional Park.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/sooke-potholes-regional-park",
			sourceName: "Capital Regional District / T’Sou-ke Nation",
			locationPrecision: "mapped-site",
			coordinateSource: "https://www.openstreetmap.org/relation/2742794",
			coordinateCheckedAt: "2026-09-22T23:04:46.842Z",
			browseRegion: "south-island"
		},
		{
			id: "bc-thetis",
			name: "Thetis Lake Regional Park",
			lat: 48.461,
			lng: -123.462,
			kind: "dayuse",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Freshwater beaches and wooded lakeside paths west of Victoria.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/thetis-lake-regional-park",
			sourceName: "Capital Regional District",
			locationPrecision: "approximate-area",
			browseRegion: "south-island"
		},
		{
			id: "bc-elk-lake",
			name: "Elk Lake Fishing Pier",
			lat: 48.531,
			lng: -123.4,
			kind: "fishing",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Freshwater fishing access in Elk/Beaver Lake Regional Park.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. Check the applicable British Columbia fishing licence and current fishing regulations.",
			officialUrl: "https://www.crd.ca/parks-recreation/find-park-or-trail/elkbeaver-lake-regional-park",
			sourceName: "Capital Regional District",
			locationPrecision: "approximate-area",
			browseRegion: "south-island"
		},
		{
			id: "bc-tod-inlet",
			name: "Tod Inlet",
			lat: 48.559,
			lng: -123.48,
			kind: "boating",
			region: "Southern Vancouver Island · BC, Canada",
			state: "BC",
			detail: "Paddling into a sheltered inlet within Gowlland Tod Park.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/gowlland-tod-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "south-island"
		},
		{
			id: "winter-bc-whistler-blackcomb",
			name: "Whistler Blackcomb",
			lat: 50.111,
			lng: -122.953,
			kind: "winter",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Skiing and snowboarding across Whistler and Blackcomb mountains.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.whistlerblackcomb.com/the-mountain/mountain-conditions/snow-and-weather-report/.aspx",
			sourceName: "Whistler Blackcomb",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "winter-bc-olympic-park",
			name: "Whistler Olympic Park",
			lat: 50.143,
			lng: -123.121,
			kind: "winter",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Nordic skiing and snowshoeing in the Callaghan Valley.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.whistlerolympicpark.com/",
			sourceName: "Whistler Olympic Park",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-lost-lake",
			name: "Lost Lake Park",
			lat: 50.13,
			lng: -122.934,
			kind: "dayuse",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "A lakeside day out with walking and cycling trails near the village.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.whistler.ca/parks-recreation-culture/parks/lost-lake-park/",
			sourceName: "Resort Municipality of Whistler",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-rainbow",
			name: "Rainbow Park — Alta Lake",
			lat: 50.116,
			lng: -122.982,
			kind: "boating",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Lake paddling and shoreline access on Alta Lake.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://www.whistler.ca/parks-recreation-culture/parks/rainbow-park/",
			sourceName: "Resort Municipality of Whistler",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-garibaldi",
			name: "Garibaldi Lake Trail",
			lat: 49.958,
			lng: -123.121,
			kind: "trail",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Alpine hiking from the Rubble Creek access area toward Garibaldi Lake.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/garibaldi-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-brandywine",
			name: "Brandywine Falls Trail",
			lat: 50.035,
			lng: -123.119,
			kind: "trail",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "A forest walk to the Brandywine Falls viewpoint.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/brandywine-falls-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-nairn",
			name: "Nairn Falls Campground",
			lat: 50.298,
			lng: -122.818,
			kind: "watercamp",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Camping above the Green River near Pemberton.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/nairn-falls-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-alice",
			name: "Alice Lake Campground",
			lat: 49.779,
			lng: -123.121,
			kind: "watercamp",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Lake camping and the Four Lakes trail network near Squamish.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. ",
			officialUrl: "https://bcparks.ca/alice-lake-park/",
			sourceName: "BC Parks",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "bc-callaghan-atv",
			name: "Callaghan Valley ATV Tours",
			lat: 50.118,
			lng: -122.955,
			kind: "atv",
			region: "Whistler & Sea-to-Sky · BC, Canada",
			state: "BC",
			detail: "Guided ATV outings with an operator-arranged meeting point in Whistler.",
			note: "Check the official operator for current access, reservations, restrictions and seasonal conditions. Guided tour booking required; this is not an unrestricted public riding area.",
			officialUrl: "https://www.canadianwilderness.com/home/",
			sourceName: "Canadian Wilderness Adventures",
			locationPrecision: "approximate-area",
			browseRegion: "whistler"
		},
		{
			id: "dayuse-or-dabney-state-recreation-area",
			name: "Dabney State Recreation Area",
			lat: 45.517659,
			lng: -122.352222,
			kind: "dayuse",
			region: "Sandy River · Troutdale, OR",
			state: "OR",
			detail: "Shaded riverside picnics, open lawns and disc golf near Portland.",
			note: "Pets are not permitted at Dabney. Check river conditions before entering the water. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=110",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=110"
		},
		{
			id: "dayuse-or-latourell-falls-trailhead-guy-w-talbot",
			name: "Latourell Falls Trailhead (Guy W. Talbot)",
			lat: 45.537324,
			lng: -122.227212,
			kind: "dayuse",
			region: "Columbia Gorge · Latourell, OR",
			state: "OR",
			detail: "A quiet picnic lawn and shelter beside the Latourell Falls trail access.",
			note: "Use the signed picnic and trail areas; waterfall paths can be slick. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=112",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=112"
		},
		{
			id: "dayuse-or-lewis-and-clark-state-recreation-site",
			name: "Lewis and Clark State Recreation Site",
			lat: 45.540962,
			lng: -122.379713,
			kind: "dayuse",
			region: "Sandy River · Troutdale, OR",
			state: "OR",
			detail: "A grassy riverside stop at the western entrance to the Columbia Gorge.",
			note: "River currents and water levels vary; check conditions before entering the water. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=116",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=116"
		},
		{
			id: "dayuse-or-hat-rock-state-park",
			name: "Hat Rock State Park",
			lat: 45.906128,
			lng: -119.159296,
			kind: "dayuse",
			region: "Columbia River · Umatilla, OR",
			state: "OR",
			detail: "Picnic grounds and open views beneath the distinctive Hat Rock landmark.",
			note: "Bring sun protection and check seasonal heat and fire restrictions. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=12",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=12"
		},
		{
			id: "dayuse-or-ecola-state-park",
			name: "Ecola State Park",
			lat: 45.923055,
			lng: -123.96777,
			kind: "dayuse",
			region: "North coast · Cannon Beach, OR",
			state: "OR",
			detail: "Ocean overlooks, forest walks and picnic spots above the Pacific.",
			note: "Check road and trail alerts before driving in; stay back from cliff edges. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=136",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=136"
		},
		{
			id: "dayuse-or-oswald-west-state-park",
			name: "Oswald West State Park",
			lat: 45.775274,
			lng: -123.945556,
			kind: "dayuse",
			region: "North coast · Arch Cape, OR",
			state: "OR",
			detail: "Forest paths lead to Short Sand Beach for a coastal day out.",
			note: "Check trail closures and tide conditions. Stay alert for incoming surf. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=139",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=139"
		},
		{
			id: "dayuse-or-smith-rock-state-park",
			name: "Smith Rock State Park",
			lat: 44.365891,
			lng: -121.137377,
			kind: "dayuse",
			region: "Central Oregon · Terrebonne, OR",
			state: "OR",
			detail: "Dramatic rock walls and Crooked River canyon views for a scenic day trip.",
			note: "Exposed trails can be hot. Bring water and check current trail and climbing closures. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=36",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=36"
		},
		{
			id: "dayuse-or-shore-acres-state-park",
			name: "Shore Acres State Park",
			lat: 43.323672,
			lng: -124.38192,
			kind: "dayuse",
			region: "South coast · Charleston, OR",
			state: "OR",
			detail: "Formal gardens and ocean viewpoints above rugged sandstone cliffs.",
			note: "Pets are not permitted. Use designated viewpoints and check garden access hours. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=68",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=68"
		},
		{
			id: "dayuse-or-willamette-mission-state-park",
			name: "Willamette Mission State Park",
			lat: 45.079727,
			lng: -123.030663,
			kind: "dayuse",
			region: "Willamette Valley · Gervais, OR",
			state: "OR",
			detail: "Riverfront picnic areas, birdwatching, open space and park trails.",
			note: "Check seasonal flooding and trail access before visiting. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=99",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=99"
		},
		{
			id: "dayuse-or-touvelle-state-recreation-site",
			name: "TouVelle State Recreation Site",
			lat: 42.438923,
			lng: -122.891084,
			kind: "dayuse",
			region: "Rogue Valley · Central Point, OR",
			state: "OR",
			detail: "Rogue River picnic grounds beneath Table Rock with easy nature-watching stops.",
			note: "Check river conditions and park alerts before entering the water. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=72",
			sourceName: "Oregon Parks and Recreation Department",
			locationPrecision: "agency-area",
			coordinateSource: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=72"
		},
		{
			id: "dayuse-wa-saltwater-state-park",
			name: "Saltwater State Park",
			lat: 47.3758,
			lng: -122.3231,
			kind: "dayuse",
			region: "Puget Sound · Des Moines, WA",
			state: "WA",
			detail: "A saltwater shoreline picnic stop with forest paths and beach views.",
			note: "Wood fires and alcohol are prohibited. Check tides before exploring the beach. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/saltwater-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/saltwater-state-park"
		},
		{
			id: "dayuse-wa-nolte-state-park",
			name: "Nolte State Park",
			lat: 47.2682,
			lng: -121.942,
			kind: "dayuse",
			region: "Cascade foothills · Enumclaw, WA",
			state: "WA",
			detail: "Deep Lake, shaded picnic grounds and an easy forested lakeside walk.",
			note: "Day use only; the boat launch is for non-motorized craft. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/nolte-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/nolte-state-park"
		},
		{
			id: "dayuse-wa-federation-forest-state-park",
			name: "Federation Forest State Park",
			lat: 47.1531,
			lng: -121.6893,
			kind: "dayuse",
			region: "White River · Greenwater, WA",
			state: "WA",
			detail: "Old-growth forest walks, interpretive stops and sheltered picnic areas.",
			note: "The published winter closure is October 1–April 30. Verify the seasonal schedule before visiting. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/federation-forest-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/federation-forest-state-park"
		},
		{
			id: "dayuse-wa-rockport-state-park",
			name: "Rockport State Park",
			lat: 48.487824,
			lng: -121.615596,
			kind: "dayuse",
			region: "Skagit Valley · Rockport, WA",
			state: "WA",
			detail: "Old-growth forest and quiet picnic areas beneath a dense evergreen canopy.",
			note: "Day use only. River access from within the park is prohibited. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/rockport-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/rockport-state-park"
		},
		{
			id: "dayuse-wa-lime-kiln-point-state-park",
			name: "Lime Kiln Point State Park",
			lat: 48.51625061,
			lng: -123.1498947,
			kind: "dayuse",
			region: "San Juan Island · Friday Harbor, WA",
			state: "WA",
			detail: "Rocky-shore picnics, a lighthouse and opportunities to watch passing marine life.",
			note: "Plan island transportation ahead. Wildlife sightings are not guaranteed; fires are prohibited. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/lime-kiln-point-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/lime-kiln-point-state-park"
		},
		{
			id: "dayuse-wa-peace-arch-historical-state-park",
			name: "Peace Arch Historical State Park",
			lat: 49.00144196,
			lng: -122.7525711,
			kind: "dayuse",
			region: "Salish coast · Blaine, WA",
			state: "WA",
			detail: "Gardens, open lawns and the historic arch at the international boundary.",
			note: "Review park boundary and border-access instructions before your visit. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/peace-arch-historical-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/peace-arch-historical-state-park"
		},
		{
			id: "dayuse-wa-palouse-falls-state-park-heritage-site",
			name: "Palouse Falls State Park Heritage Site",
			lat: 46.66492844,
			lng: -118.2264328,
			kind: "dayuse",
			region: "Eastern Washington · Washtucna, WA",
			state: "WA",
			detail: "Designated overlooks frame the waterfall and basalt canyon for a scenic day visit.",
			note: "Trails into the canyon and to the waterfall base are permanently closed. Parking is limited; no RVs or trailers. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/palouse-falls-state-park-heritage-site",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/palouse-falls-state-park-heritage-site"
		},
		{
			id: "dayuse-wa-ginkgo-petrified-forest-state-park",
			name: "Ginkgo Petrified Forest State Park",
			lat: 46.954521,
			lng: -119.988263,
			kind: "dayuse",
			region: "Columbia River · Vantage, WA",
			state: "WA",
			detail: "Petrified-wood interpretation and wide Columbia River views.",
			note: "Visitor-center and trail access vary seasonally. Bring water for exposed areas. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/ginkgo-petrified-forest-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/ginkgo-petrified-forest-state-park"
		},
		{
			id: "dayuse-wa-fort-casey-historical-state-park",
			name: "Fort Casey Historical State Park",
			lat: 48.1615471,
			lng: -122.6776712,
			kind: "dayuse",
			region: "Whidbey Island · Coupeville, WA",
			state: "WA",
			detail: "Historic batteries, a lighthouse, picnic tables and breezy coastal views.",
			note: "Confirm lighthouse hours and remain within open visitor areas. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/fort-casey-historical-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/fort-casey-historical-state-park"
		},
		{
			id: "dayuse-wa-scenic-beach-state-park",
			name: "Scenic Beach State Park",
			lat: 47.649214,
			lng: -122.84559,
			kind: "dayuse",
			region: "Hood Canal · Seabeck, WA",
			state: "WA",
			detail: "Shoreline picnics and Olympic Mountain views beneath tall trees.",
			note: "Check tides and park notices; shellfish harvesting is currently closed until further notice. Check the official park page for current hours, parking permits and closures.",
			officialUrl: "https://parks.wa.gov/find-parks/state-parks/scenic-beach-state-park",
			sourceName: "Washington State Parks",
			locationPrecision: "agency-area",
			coordinateSource: "https://parks.wa.gov/find-parks/state-parks/scenic-beach-state-park"
		},
		{
			id: "winter-meadows",
			name: "Mt. Hood Meadows",
			lat: 45.331,
			lng: -121.665,
			kind: "winter",
			region: "Mount Hood · OR",
			state: "OR",
			detail: "Alpine skiing, snowboarding and a Nordic center.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.skihood.com",
			sourceName: "Mt. Hood Meadows",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-bachelor",
			name: "Mt. Bachelor",
			lat: 43.998,
			lng: -121.678,
			kind: "winter",
			region: "Bend · OR",
			state: "OR",
			detail: "Lift-served volcanic terrain, snowboarding and Nordic skiing.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.mtbachelor.com",
			sourceName: "Mt. Bachelor",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-timberline",
			name: "Timberline Lodge & Ski Area",
			lat: 45.331,
			lng: -121.711,
			kind: "winter",
			region: "Government Camp · OR",
			state: "OR",
			detail: "Mount Hood skiing and snowboarding above the historic lodge.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.timberlinelodge.com",
			sourceName: "Timberline Lodge & Ski Area",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-skibowl",
			name: "Mt. Hood Skibowl",
			lat: 45.302,
			lng: -121.773,
			kind: "winter",
			region: "Government Camp · OR",
			state: "OR",
			detail: "Alpine slopes, night skiing and winter tubing.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://skibowl.com",
			sourceName: "Mt. Hood Skibowl",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-ashland",
			name: "Mt. Ashland Ski Area",
			lat: 42.081,
			lng: -122.704,
			kind: "winter",
			region: "Ashland · OR",
			state: "OR",
			detail: "Southern Oregon skiing and snowboarding in the Siskiyous.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.mtashland.com",
			sourceName: "Mt. Ashland Ski Area",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-hoodoo",
			name: "Hoodoo Ski Area",
			lat: 44.408,
			lng: -121.872,
			kind: "winter",
			region: "Santiam Pass · OR",
			state: "OR",
			detail: "Family skiing, snowboarding, Nordic trails and tubing.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://skihoodoo.com",
			sourceName: "Hoodoo Ski Area",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-willamette",
			name: "Willamette Pass Resort",
			lat: 43.6,
			lng: -122.036,
			kind: "winter",
			region: "Willamette Pass · OR",
			state: "OR",
			detail: "Alpine skiing and snowboarding east of Eugene.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.willamettepass.ski/",
			sourceName: "Willamette Pass Resort",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-anthony",
			name: "Anthony Lakes Mountain Resort",
			lat: 44.961,
			lng: -118.235,
			kind: "winter",
			region: "North Powder · OR",
			state: "OR",
			detail: "Eastern Oregon alpine and Nordic skiing among the Elkhorn Mountains.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://anthonylakes.com",
			sourceName: "Anthony Lakes Mountain Resort",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-crystal",
			name: "Crystal Mountain Resort",
			lat: 46.936,
			lng: -121.474,
			kind: "winter",
			region: "Enumclaw · WA",
			state: "WA",
			detail: "Cascade alpine terrain with views toward Mount Rainier.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.crystalmountainresort.com",
			sourceName: "Crystal Mountain Resort",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-stevens",
			name: "Stevens Pass",
			lat: 47.745,
			lng: -121.089,
			kind: "winter",
			region: "Stevens Pass · WA",
			state: "WA",
			detail: "Cascade skiing, snowboarding and Nordic options.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.stevenspass.com",
			sourceName: "Stevens Pass",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-summit",
			name: "The Summit at Snoqualmie & Alpental",
			lat: 47.422,
			lng: -121.413,
			kind: "winter",
			region: "Snoqualmie Pass · WA",
			state: "WA",
			detail: "Four mountain areas with alpine, Nordic and tubing options.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.summitatsnoqualmie.com",
			sourceName: "The Summit at Snoqualmie & Alpental",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-baker",
			name: "Mt. Baker Ski Area",
			lat: 48.862,
			lng: -121.682,
			kind: "winter",
			region: "Mount Baker · WA",
			state: "WA",
			detail: "North Cascades skiing and snowboarding at Heather Meadows.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.mtbaker.us",
			sourceName: "Mt. Baker Ski Area",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-whitepass",
			name: "White Pass Ski Area",
			lat: 46.638,
			lng: -121.391,
			kind: "winter",
			region: "White Pass · WA",
			state: "WA",
			detail: "Alpine and Nordic terrain along the southern Cascades.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://skiwhitepass.com",
			sourceName: "White Pass Ski Area",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-mission",
			name: "Mission Ridge",
			lat: 47.292,
			lng: -120.4,
			kind: "winter",
			region: "Wenatchee · WA",
			state: "WA",
			detail: "Eastern Cascade skiing and snowboarding above Wenatchee.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.missionridge.com",
			sourceName: "Mission Ridge",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-49north",
			name: "49° North Mountain Resort",
			lat: 48.301,
			lng: -117.563,
			kind: "winter",
			region: "Chewelah · WA",
			state: "WA",
			detail: "Northeast Washington alpine skiing and snowboarding.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://www.ski49n.com",
			sourceName: "49° North Mountain Resort",
			locationPrecision: "approximate-area"
		},
		{
			id: "winter-bluewood",
			name: "Bluewood",
			lat: 46.084,
			lng: -117.851,
			kind: "winter",
			region: "Dayton · WA",
			state: "WA",
			detail: "A Blue Mountains ski area with tree runs and family terrain.",
			note: "Check current lift operations, road access, parking requirements and avalanche information before traveling. Uphill and backcountry access follow separate rules.",
			officialUrl: "https://bluewood.com",
			sourceName: "Bluewood",
			locationPrecision: "approximate-area"
		}
	]
}, y = [
	{
		id: "rooster-rock",
		mode: "outzide",
		name: "Rooster Rock",
		coordinates: [-122.236095, 45.544244],
		category: "beach",
		accent: "#FF1FA0",
		description: "Wide-open river days, sandy banks, and a familiar place to find your people.",
		sourceLabel: "Oregon State Parks",
		sourceUrl: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=126",
		synthetic: !1,
		image: "./data/rooster-rock.webp",
		imageAlt: "Columbia River shoreline at Rooster Rock State Park at sunset",
		photoCredit: "Another Believer",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Rooster_Rock_State_Park,_Oregon,_2019_-_47.jpg",
		imageLicense: "CC BY-SA 4.0",
		tags: ["beach"],
		events: [],
		state: "OR",
		region: "Columbia River · Corbett, OR",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "agency-area",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	},
	{
		id: "sauvie-island",
		mode: "outzide",
		name: "Sauvie Island",
		coordinates: [-122.789, 45.793],
		category: "beach",
		accent: "#FF1FA0",
		description: "An island afternoon at Collins Beach. Slow down, settle in, and stay for the river.",
		sourceLabel: "Oregon Department of Fish and Wildlife",
		sourceUrl: "https://myodfw.com/sauvie-island-wildlife-area-visitors-guide",
		synthetic: !1,
		image: "./data/sauvie-island.webp",
		imageAlt: "Sauvie Island scenery with crisp HDR color and a subtle orange tint in the shadows.",
		photoCredit: "M.O. Stevens",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Sauvie_Island_and_the_Columbia_River_from_Skyline_-_Oregon.JPG",
		imageLicense: "CC BY-SA 3.0",
		tags: ["beach"],
		events: [],
		state: "OR",
		region: "Collins Beach · Sauvie Island, OR",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "public destination",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	},
	{
		id: "silver-falls",
		mode: "outzide",
		name: "Silver Falls State Park",
		coordinates: [-122.64805, 44.876667],
		category: "camp",
		accent: "#2BFF00",
		description: "Campground · Trail of Ten Falls · Silverton, OR",
		sourceLabel: "Oregon Parks and Recreation Department",
		sourceUrl: "https://stateparks.oregon.gov/?do=park.profile&parkId=151",
		synthetic: !1,
		image: "./data/silver-falls.webp",
		imageAlt: "South Falls in winter at Silver Falls State Park",
		photoCredit: "Bonnie Moreland from Oregon, United States",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Silver_Falls_State_Park,_Oregon_(32389069216).jpg",
		imageLicense: "CC0",
		tags: ["camp"],
		events: [],
		state: "OR",
		region: "Campground · Trail of Ten Falls · Silverton, OR",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "public destination",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	},
	{
		id: "forest-park",
		mode: "outzide",
		name: "Forest Park · Wildwood Trails",
		coordinates: [-122.7389, 45.5727],
		category: "trail",
		accent: "#FF7B00",
		description: "Forest trails through Portland’s wooded hills. Pick your starting point using the park trail map.",
		sourceLabel: "www.portland.gov",
		sourceUrl: "https://www.portland.gov/parks/forest-park",
		synthetic: !1,
		image: "./data/forest-park.webp",
		imageAlt: "Forest Park · Wildwood Trails scenery with crisp HDR color and a subtle orange tint in the shadows.",
		photoCredit: "EncMstr",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Forest_park_wildwood_trail_lazy_bend_P3861.jpeg",
		imageLicense: "CC BY-SA 3.0",
		tags: ["trail"],
		events: [],
		state: "OR",
		region: "Portland · Northwest hills",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "public destination",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	},
	{
		id: "mount-tabor",
		mode: "outzide",
		name: "Mt. Tabor Park Trails",
		coordinates: [-122.5943, 45.5119],
		category: "trail",
		accent: "#FF7B00",
		description: "Wooded loops, reservoirs, and city views around the volcanic hill.",
		sourceLabel: "www.portland.gov",
		sourceUrl: "https://www.portland.gov/parks/mt-tabor-park",
		synthetic: !1,
		image: "./data/mount-tabor.webp",
		imageAlt: "Mt. Tabor Park Trails scenery with crisp HDR color and a subtle orange tint in the shadows.",
		photoCredit: "Akos Kokai",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Reservoir_(8232972593).jpg",
		imageLicense: "CC BY 2.0",
		tags: ["trail"],
		events: [],
		state: "OR",
		region: "Portland · Southeast",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "public destination",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	},
	{
		id: "bagby-hot-springs",
		mode: "outzide",
		name: "Bagby Hot Springs",
		coordinates: [-122.1739, 44.9358],
		category: "spring",
		accent: "#36E5EF",
		description: "Forest bathing facilities reached on foot. Check the operator’s hours, fees, and maintenance notices.",
		sourceLabel: "www.fs.usda.gov",
		sourceUrl: "https://www.fs.usda.gov/r06/mthood/recreation/bagby-hot-springs",
		synthetic: !1,
		image: "./data/bagby-hot-springs.webp",
		imageAlt: "Wooden tub at Bagby Hot Springs — HDR photograph with a slight warm shadow tint",
		photoCredit: "ReinholdAndrus",
		imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Bagby_hot_springs_oregon.jpg",
		imageLicense: "Public domain",
		tags: ["spring"],
		events: [],
		state: "OR",
		region: "Mt. Hood National Forest",
		safetyNote: "Conditions and closure status are unknown until refreshed. Check the land manager before travel.",
		details: {
			catalogRetrievedAt: "2026-09-22T05:11:39.477Z",
			locationPrecision: "public destination",
			photoTreatment: "Source photograph from packaged catalog, not v3 generative artwork"
		}
	}
], b = {
	trail: "#FF7B00",
	stay: "#FF1FA0",
	beach: "#00FFFF",
	camp: "#2BFF00",
	coastcamp: "#00FFFF",
	watercamp: "#00FFFF",
	spring: "#00FFFF",
	fishing: "#00FFFF",
	boating: "#00FFFF",
	atv: "#FF0000",
	winter: "#7B00FF",
	dayuse: "#D4FF00"
};
v.fetchedAt;
var x = new Map(y.map((e) => [e.id, e]));
v.places.map((e) => {
	let t = x.get(e.id), n = Number.isFinite(e.lng) && Number.isFinite(e.lat) ? [e.lng, e.lat] : null;
	return {
		...t,
		id: e.id,
		mode: "outzide",
		name: e.name,
		coordinates: n,
		category: e.kind,
		accent: t?.accent || b[e.kind] || "#D4FF00",
		description: e.detail || "See official source for destination details.",
		sourceLabel: e.sourceName || "Production destination catalog",
		sourceUrl: e.officialUrl,
		synthetic: !1,
		tags: [e.kind],
		events: [],
		region: e.region,
		state: e.state,
		safetyNote: e.note || "Check current access with the land manager.",
		details: {
			...t?.details,
			browseRegion: e.browseRegion,
			locationPrecision: e.locationPrecision,
			directionsDisabled: e.directionsDisabled === !0,
			coordinateSource: e.coordinateSource,
			coordinateCheckedAt: e.coordinateCheckedAt,
			special: e.special === !0,
			routeMatch: e.routeMatch === !0,
			routeMiles: e.routeMiles,
			routeName: e.routeName,
			routeIds: e.routeIds
		}
	};
});
// src/data/production-adapters.ts
var S = "America/Los_Angeles";
new Intl.DateTimeFormat("en-US", {
	timeZone: S,
	timeZoneName: "longOffset"
}), new Intl.DateTimeFormat("en-US", {
	timeZone: S,
	weekday: "short",
	month: "short",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit"
});
// src/data/eventNight.ts
function C(e) {
	let t = new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Los_Angeles",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		hourCycle: "h23"
	}).formatToParts(new Date(e)), n = Object.fromEntries(t.map((e) => [e.type, e.value]));
	return new Date(Date.UTC(Number(n.year), Number(n.month) - 1, Number(n.day) - +(Number(n.hour) < 2))).toISOString().slice(0, 10);
}
// src/map/hologram-state.ts
function ee(e, t) {
	let n = Date.parse(t);
	if (!Number.isFinite(n)) return;
	let r = C(t), i = e.filter((e) => Number.isFinite(Date.parse(e.startAt)) && C(e.startAt) === r).sort((e, t) => Date.parse(e.startAt) - Date.parse(t.startAt));
	return i.find((e) => Date.parse(e.startAt) >= n) || i.at(-1);
}
function w(e, t) {
	let n = Date.parse(e.startAt) - Date.parse(t);
	if (!Number.isFinite(n)) return {
		text: "TIME UNAVAILABLE",
		live: !1
	};
	if (n <= 0) return {
		text: "LIVE / STARTED",
		live: !0
	};
	let r = Math.floor(n / 6e4), i = Math.floor(r / 60);
	return {
		text: `IN ${String(i).padStart(2, "0")}H ${String(r % 60).padStart(2, "0")}M`,
		live: !1
	};
}
function T(e) {
	let t = 7;
	for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) | 0;
	return Math.abs(t);
}
var E = new Intl.DateTimeFormat("en-US", {
	timeZone: "America/Los_Angeles",
	hour: "numeric",
	minute: "2-digit"
});
function D(e) {
	let t = Date.parse(e.startAt);
	return Number.isFinite(t) ? E.format(new Date(t)).replace(":00", "") : e.timeLabel;
}
var O = { tall: 249 }, te = { tall: 15 }, k = 34860, ne = .5, A = 2.25;
function re(e) {
	if (!e || !Number.isFinite(e) || e <= 0) return {
		w: 140,
		h: O.tall,
		d: 28
	};
	let t = Math.sqrt(k * Math.min(A, Math.max(ne, e))), n = k / t;
	return n > 260 && (n = 260, t = k / n), n < 120 && (n = 120, t = k / n), t > 280 && (t = 280, n = k / t), t < 120 && (t = 120, n = k / t), {
		w: Math.round(t),
		h: Math.round(n),
		d: 28
	};
}
function j(e) {
	return Math.max(188, e + 48);
}
function ie(e) {
	return Math.max(10, Math.floor(e / (188 / te.tall)));
}
function ae(e, t, n) {
	let r = re(n), i = ee(e.events, t)?.title || "", a = Math.min(2, Math.max(1, Math.ceil(i.length / ie(j(r.w)))));
	return { tall: r.h + 95 + a * 31 };
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var oe = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), M = (/* @__PURE__ */ e(((e, t) => {
	t.exports = oe();
})))(), se = (0, g.createContext)(void 0), ce = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, D());
			else {
				var t = n(l);
				t !== null && k(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, ee = 5, w = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - w < ee);
	}
	function E() {
		if (g = !1, S) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && k(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? D() : S = !1;
			}
		}
	}
	var D;
	if (typeof y == "function") D = function() {
		y(E);
	};
	else if (typeof MessageChannel < "u") {
		var O = new MessageChannel(), te = O.port2;
		O.port1.onmessage = E, D = function() {
			te.postMessage(null);
		};
	} else D = function() {
		_(E, 0);
	};
	function k(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, k(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, D()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), le = /* @__PURE__ */ e(((e, t) => {
	t.exports = ce();
})), ue = /* @__PURE__ */ e(((e) => {
	var t = p();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), de = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = ue();
})), fe = /* @__PURE__ */ e(((e) => {
	var t = le(), n = p(), r = de();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function m(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function h(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function g(e) {
		var t = [null, null], n = m(e);
		return n === null || _(t, e, n.child, { foundSelf: !1 }), t;
	}
	function _(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && _(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function v(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var y = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (y = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (y = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ee(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var w = Object.assign, T = Symbol.for("react.element"), E = Symbol.for("react.transitional.element"), D = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), te = Symbol.for("react.strict_mode"), k = Symbol.for("react.profiler"), ne = Symbol.for("react.consumer"), A = Symbol.for("react.context"), re = Symbol.for("react.forward_ref"), j = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), se = Symbol.for("react.legacy_hidden"), ce = Symbol.for("react.memo_cache_sentinel"), ue = Symbol.for("react.view_transition"), fe = Symbol.for("react.recoverable"), pe = Symbol.iterator;
	function me(e) {
		return typeof e != "object" || !e ? null : (e = pe && e[pe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var he = Symbol.for("react.client.reference");
	function ge(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === he ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case O: return "Fragment";
			case k: return "Profiler";
			case te: return "StrictMode";
			case j: return "Suspense";
			case ie: return "SuspenseList";
			case M: return "Activity";
			case ue: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case D: return "Portal";
			case A: return e.displayName || "Context";
			case ne: return (e._context.displayName || "Context") + ".Consumer";
			case re:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ae: return t = e.displayName || null, t === null ? ge(e.type) || "Memo" : t;
			case oe:
				t = e._payload, e = e._init;
				try {
					return ge(e(t));
				} catch {}
		}
		return null;
	}
	var _e = Array.isArray, N = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ye = [], be = -1;
	function xe(e) {
		return { current: e };
	}
	function Se(e) {
		0 > be || (e.current = ye[be], ye[be] = null, be--);
	}
	function F(e, t) {
		be++, ye[be] = e.current, e.current = t;
	}
	var Ce = xe(null), we = xe(null), Te = xe(null), Ee = xe(null);
	function De(e, t) {
		switch (F(Te, t), F(we, e), F(Ce, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? dp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = dp(t), e = fp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Se(Ce), F(Ce, e);
	}
	function Oe() {
		Se(Ce), Se(we), Se(Te);
	}
	function ke(e) {
		var t = e.memoizedState;
		t !== null && (ch._currentValue = t.memoizedState, F(Ee, e)), t = Ce.current;
		var n = fp(t, e.type);
		t !== n && (F(we, e), F(Ce, n));
	}
	function Ae(e) {
		we.current === e && (Se(Ce), Se(we)), Ee.current === e && (Se(Ee), ch._currentValue = ve);
	}
	var je, Me;
	function Ne(e) {
		if (je === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			je = t && t[1] || "", Me = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + je + e + Me;
	}
	var Pe = !1;
	function Fe(e, t) {
		if (!e || Pe) return "";
		Pe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Pe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ne(n) : "";
	}
	function Ie(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ne(e.type);
			case 16: return Ne("Lazy");
			case 13: return e.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
			case 19: return Ne("SuspenseList");
			case 0:
			case 15: return Fe(e.type, !1);
			case 11: return Fe(e.type.render, !1);
			case 1: return Fe(e.type, !0);
			case 31: return Ne("Activity");
			case 30: return Ne("ViewTransition");
			default: return "";
		}
	}
	function I(e) {
		try {
			var t = "", n = null;
			do
				t += Ie(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Le = Object.prototype.hasOwnProperty, Re = t.unstable_scheduleCallback, ze = t.unstable_cancelCallback, Be = t.unstable_shouldYield, Ve = t.unstable_requestPaint, R = t.unstable_now, He = t.unstable_getCurrentPriorityLevel, Ue = t.unstable_ImmediatePriority, We = t.unstable_UserBlockingPriority, Ge = t.unstable_NormalPriority, Ke = t.unstable_LowPriority, qe = t.unstable_IdlePriority, Je = t.log, Ye = t.unstable_setDisableYieldValue, Xe = null, Ze = null;
	function Qe(e) {
		if (typeof Je == "function" && Ye(e), Ze && typeof Ze.setStrictMode == "function") try {
			Ze.setStrictMode(Xe, e);
		} catch {}
	}
	var $e = Math.clz32 ? Math.clz32 : nt, et = Math.log, tt = Math.LN2;
	function nt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (et(e) / tt | 0) | 0;
	}
	var rt = 256, it = 262144, at = 4194304;
	function ot(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function st(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ot(n))) : i = ot(o) : i = ot(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ot(n))) : i = ot(o)) : i = ot(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ct(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function lt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - $e(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ut(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function dt() {
		var e = at;
		return at <<= 1, !(at & 62914560) && (at = 4194304), e;
	}
	function ft(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function pt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function mt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - $e(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ht(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ht(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - $e(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function gt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - $e(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function _t(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : vt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function vt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function yt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function bt() {
		var e = P.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : wh(e.type)) : e;
	}
	function xt(e, t) {
		var n = P.p;
		try {
			return P.p = e, t();
		} finally {
			P.p = n;
		}
	}
	var St = Math.random().toString(36).slice(2), z = "__reactFiber$" + St, Ct = "__reactProps$" + St, wt = "__reactContainer$" + St, Tt = "__reactEvents$" + St, Et = "__reactListeners$" + St, Dt = "__reactHandles$" + St, Ot = "__reactResources$" + St, kt = "__reactMarker$" + St, At = "__reactLoad$" + St;
	function jt(e) {
		delete e[z], delete e[Ct], delete e[Et], delete e[Dt];
	}
	function Mt(e) {
		var t;
		if (t = e[z]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[wt] || n[z]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pm(e); e !== null;) {
					if (n = e[z]) return n;
					e = pm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Nt(e) {
		if (e = e[z] || e[wt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Pt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Ft(e) {
		var t = e[Ot];
		return t ||= e[Ot] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function It(e) {
		e[kt] = !0;
	}
	function Lt(e) {
		e[At] = void 0;
	}
	var Rt = /* @__PURE__ */ new Set(), zt = {};
	function Bt(e, t) {
		Vt(e, t), Vt(e + "Capture", t);
	}
	function Vt(e, t) {
		for (zt[e] = t, e = 0; e < t.length; e++) Rt.add(t[e]);
	}
	var Ht = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ut = {}, Wt = {};
	function Gt(e) {
		return Le.call(Wt, e) ? !0 : Le.call(Ut, e) ? !1 : Ht.test(e) ? Wt[e] = !0 : (Ut[e] = !0, !1);
	}
	var B = !1;
	function Kt() {
		var e = B;
		return B = !1, e;
	}
	function qt(e, t, n) {
		if (Gt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Jt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Yt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Xt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Zt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Qt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function $t(e) {
		if (!e._valueTracker) {
			var t = Zt(e) ? "checked" : "value";
			e._valueTracker = Qt(e, t, "" + e[t]);
		}
	}
	function en(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Zt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var tn = /[\n"\\]/g;
	function nn(e) {
		return e.replace(tn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function rn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Xt(t)) : e.value !== "" + Xt(t) && (e.value = "" + Xt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : on(e, Xt(n)) : o === "number" && e.value == t ? on(e, Xt(e.value)) : on(e, Xt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Xt(s) : e.removeAttribute("name");
	}
	function an(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				$t(e);
				return;
			}
			n = n == null ? "" : "" + Xt(n), t = t == null ? n : "" + Xt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), $t(e);
	}
	function on(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function sn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Xt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function cn(e, t, n) {
		t != null && (t = "" + Xt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Xt(n);
	}
	function ln(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (_e(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Xt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), $t(e);
	}
	function un(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var dn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function fn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || dn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function pn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", B = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (fn(e, a, r), B = !0);
		} else for (var o in t) t.hasOwnProperty(o) && fn(e, o, t[o]);
	}
	function mn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var hn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), gn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function _n(e) {
		return gn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function vn() {}
	var yn = null;
	function bn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var xn = null, Sn = null;
	function Cn(e) {
		var t = Nt(e);
		if (t && (e = t.stateNode)) {
			var n = e[Ct] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (rn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + nn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Ct] || null;
								if (!a) throw Error(i(90));
								rn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && en(r);
					}
					break a;
				case "textarea":
					cn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && sn(e, !!n.multiple, t, !1);
			}
		}
	}
	var wn = !1;
	function V(e, t, n) {
		if (wn) return e(t, n);
		wn = !0;
		try {
			return e(t);
		} finally {
			if (wn = !1, (xn !== null || Sn !== null) && (Bd(), xn && (t = xn, e = Sn, Sn = xn = null, Cn(t), e))) for (t = 0; t < e.length; t++) Cn(e[t]);
		}
	}
	function Tn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Ct] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var En = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Dn = !1;
	if (En) try {
		var On = {};
		Object.defineProperty(On, "passive", { get: function() {
			Dn = !0;
		} }), window.addEventListener("test", On, On), window.removeEventListener("test", On, On);
	} catch {
		Dn = !1;
	}
	var kn = null, An = null, jn = null;
	function Mn() {
		if (jn) return jn;
		var e, t = An, n = t.length, r, i = "value" in kn ? kn.value : kn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return jn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Nn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Pn() {
		return !0;
	}
	function Fn() {
		return !1;
	}
	function In(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Pn : Fn, this.isPropagationStopped = Fn, this;
		}
		return w(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Pn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Pn);
			},
			persist: function() {},
			isPersistent: Pn
		}), t;
	}
	var Ln = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Rn = In(Ln), zn = w({}, Ln, {
		view: 0,
		detail: 0
	}), Bn = In(zn), Vn, Hn, Un, Wn = w({}, zn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: tr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Un && (Un && e.type === "mousemove" ? (Vn = e.screenX - Un.screenX, Hn = e.screenY - Un.screenY) : Hn = Vn = 0, Un = e), Vn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Hn;
		}
	}), Gn = In(Wn), Kn = In(w({}, Wn, { dataTransfer: 0 })), qn = In(w({}, zn, { relatedTarget: 0 })), Jn = In(w({}, Ln, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Yn = In(w({}, Ln, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Xn = In(w({}, Ln, { data: 0 })), Zn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Qn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, $n = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function er(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = $n[e]) ? !!t[e] : !1;
	}
	function tr() {
		return er;
	}
	var nr = In(w({}, zn, {
		key: function(e) {
			if (e.key) {
				var t = Zn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Nn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: tr,
		charCode: function(e) {
			return e.type === "keypress" ? Nn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Nn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), rr = In(w({}, Wn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), ir = In(w({}, Ln, { submitter: 0 })), ar = In(w({}, zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: tr
	})), or = In(w({}, Ln, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = In(w({}, Wn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), cr = In(w({}, Ln, {
		newState: 0,
		oldState: 0,
		source: 0
	})), lr = [
		9,
		13,
		27,
		32
	], ur = En && "CompositionEvent" in window, dr = null;
	En && "documentMode" in document && (dr = document.documentMode);
	var fr = En && "TextEvent" in window && !dr, pr = En && (!ur || dr && 8 < dr && 11 >= dr), mr = " ", hr = !1;
	function gr(e, t) {
		switch (e) {
			case "keyup": return lr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function _r(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var vr = !1;
	function yr(e, t) {
		switch (e) {
			case "compositionend": return _r(t);
			case "keypress": return t.which === 32 ? (hr = !0, mr) : null;
			case "textInput": return e = t.data, e === mr && hr ? null : e;
			default: return null;
		}
	}
	function br(e, t) {
		if (vr) return e === "compositionend" || !ur && gr(e, t) ? (e = Mn(), jn = An = kn = null, vr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return pr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var xr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Sr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!xr[e.type] : t === "textarea";
	}
	function Cr(e, t, n, r) {
		xn ? Sn ? Sn.push(r) : Sn = [r] : xn = r, t = Yf(t, "onChange"), 0 < t.length && (n = new Rn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var wr = null, Tr = null;
	function Er(e) {
		Hf(e, 0);
	}
	function Dr(e) {
		if (en(Pt(e))) return e;
	}
	function Or(e, t) {
		if (e === "change") return t;
	}
	var kr = !1;
	if (En) {
		var Ar;
		if (En) {
			var jr = "oninput" in document;
			if (!jr) {
				var Mr = document.createElement("div");
				Mr.setAttribute("oninput", "return;"), jr = typeof Mr.oninput == "function";
			}
			Ar = jr;
		} else Ar = !1;
		kr = Ar && (!document.documentMode || 9 < document.documentMode);
	}
	function Nr() {
		wr && (wr.detachEvent("onpropertychange", Pr), Tr = wr = null);
	}
	function Pr(e) {
		if (e.propertyName === "value" && Dr(Tr)) {
			var t = [];
			Cr(t, Tr, e, bn(e)), V(Er, t);
		}
	}
	function Fr(e, t, n) {
		e === "focusin" ? (Nr(), wr = t, Tr = n, wr.attachEvent("onpropertychange", Pr)) : e === "focusout" && Nr();
	}
	function Ir(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Dr(Tr);
	}
	function Lr(e, t) {
		if (e === "click") return Dr(t);
	}
	function Rr(e, t) {
		if (e === "input" || e === "change") return Dr(t);
	}
	function zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Br = typeof Object.is == "function" ? Object.is : zr;
	function Vr(e, t) {
		if (Br(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Le.call(t, i) || !Br(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Hr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Ur(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Wr(e, t) {
		var n = Ur(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Ur(n);
		}
	}
	function Gr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Gr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Kr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Hr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Hr(e.document);
		}
		return t;
	}
	function qr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Jr = En && "documentMode" in document && 11 >= document.documentMode, Yr = null, Xr = null, Zr = null, Qr = !1;
	function $r(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Qr || Yr == null || Yr !== Hr(r) || (r = Yr, "selectionStart" in r && qr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Zr && Vr(Zr, r) || (Zr = r, r = Yf(Xr, "onSelect"), 0 < r.length && (t = new Rn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Yr)));
	}
	function ei(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ti = {
		animationend: ei("Animation", "AnimationEnd"),
		animationiteration: ei("Animation", "AnimationIteration"),
		animationstart: ei("Animation", "AnimationStart"),
		transitionrun: ei("Transition", "TransitionRun"),
		transitionstart: ei("Transition", "TransitionStart"),
		transitioncancel: ei("Transition", "TransitionCancel"),
		transitionend: ei("Transition", "TransitionEnd")
	}, ni = {}, ri = {};
	En && (ri = document.createElement("div").style, "AnimationEvent" in window || (delete ti.animationend.animation, delete ti.animationiteration.animation, delete ti.animationstart.animation), "TransitionEvent" in window || delete ti.transitionend.transition);
	function ii(e) {
		if (ni[e]) return ni[e];
		if (!ti[e]) return e;
		var t = ti[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ri) return ni[e] = t[n];
		return e;
	}
	var ai = ii("animationend"), oi = ii("animationiteration"), si = ii("animationstart"), ci = ii("transitionrun"), li = ii("transitionstart"), ui = ii("transitioncancel"), di = ii("transitionend"), fi = /* @__PURE__ */ new Map(), pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	pi.push("scrollEnd");
	function mi(e, t) {
		fi.set(e, t), Bt(t, [e]);
	}
	var hi = 0;
	function gi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = xd.identifierPrefix;
		var n = hi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function _i(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = kd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function vi(e, t) {
		return e = _i(e), t = _i(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var yi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, bi = [], xi = 0, Si = 0;
	function Ci() {
		for (var e = xi, t = Si = xi = 0; t < e;) {
			var n = bi[t];
			bi[t++] = null;
			var r = bi[t];
			bi[t++] = null;
			var i = bi[t];
			bi[t++] = null;
			var a = bi[t];
			if (bi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Di(n, i, a);
		}
	}
	function wi(e, t, n, r) {
		bi[xi++] = e, bi[xi++] = t, bi[xi++] = n, bi[xi++] = r, Si |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ti(e, t, n, r) {
		return wi(e, t, n, r), Oi(e);
	}
	function Ei(e, t) {
		return wi(e, null, null, t), Oi(e);
	}
	function Di(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - $e(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Oi(e) {
		if (50 < Ad) throw Ad = 0, jd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ki = {};
	function Ai(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ji(e, t, n, r) {
		return new Ai(e, t, n, r);
	}
	function Mi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ni(e, t) {
		var n = e.alternate;
		return n === null ? (n = ji(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Pi(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Fi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Mi(r) && (s = 1);
		else if (typeof r == "string") s = Jm(e, n, Ce.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case M: return e = ji(31, n, t, a), e.elementType = M, e.lanes = o, e;
			case O: return Ii(n.children, a, o, t);
			case te:
				s = 8, a |= 24;
				break;
			case k: return e = ji(12, n, t, a | 2), e.elementType = k, e.lanes = o, e;
			case j: return e = ji(13, n, t, a), e.elementType = j, e.lanes = o, e;
			case ie: return e = ji(19, n, t, a), e.elementType = ie, e.lanes = o, e;
			case se:
			case ue: return e = a | 32, e = ji(30, n, t, e), e.elementType = ue, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case A:
						s = 10;
						break a;
					case ne:
						s = 9;
						break a;
					case re:
						s = 11;
						break a;
					case ae:
						s = 14;
						break a;
					case oe:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ji(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ii(e, t, n, r) {
		return e = ji(7, e, r, t), e.lanes = n, e;
	}
	function Li(e, t, n) {
		return e = ji(6, e, null, t), e.lanes = n, e;
	}
	function Ri(e) {
		var t = ji(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function zi(e, t, n) {
		return t = ji(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Bi = /* @__PURE__ */ new WeakMap();
	function Vi(e, t) {
		if (typeof e == "object" && e) {
			var n = Bi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: I(t)
			}, Bi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: I(t)
		};
	}
	var Hi = [], Ui = 0, Wi = null, Gi = 0, Ki = [], qi = 0, Ji = null, Yi = 1, Xi = "";
	function Zi(e, t) {
		Hi[Ui++] = Gi, Hi[Ui++] = Wi, Wi = e, Gi = t;
	}
	function Qi(e, t, n) {
		Ki[qi++] = Yi, Ki[qi++] = Xi, Ki[qi++] = Ji, Ji = e;
		var r = Yi;
		e = Xi;
		var i = 32 - $e(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - $e(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Yi = 1 << 32 - $e(t) + i | n << i | r, Xi = a + e;
		} else Yi = 1 << a | n << i | r, Xi = e;
	}
	function $i(e) {
		e.return !== null && (Zi(e, 1), Qi(e, 1, 0));
	}
	function ea(e) {
		for (; e === Wi;) Wi = Hi[--Ui], Hi[Ui] = null, Gi = Hi[--Ui], Hi[Ui] = null;
		for (; e === Ji;) Ji = Ki[--qi], Ki[qi] = null, Xi = Ki[--qi], Ki[qi] = null, Yi = Ki[--qi], Ki[qi] = null;
	}
	function ta(e, t) {
		Ki[qi++] = Yi, Ki[qi++] = Xi, Ki[qi++] = Ji, Yi = t.id, Xi = t.overflow, Ji = e;
	}
	var na = null, ra = null, H = !1, ia = null, aa = !1, oa = Error(i(519));
	function sa(e) {
		throw pa(Vi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), oa;
	}
	function ca(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[z] = e, t[Ct] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Bf.length; n++) Q(Bf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), an(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ln(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || tp(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = vn), t = !0) : t = !1, t || sa(e, !0);
	}
	function la(e) {
		for (na = e.return; na;) switch (na.tag) {
			case 5:
			case 31:
			case 13:
				aa = !1;
				return;
			case 27:
			case 3:
				aa = !0;
				return;
			default: na = na.return;
		}
	}
	function ua(e) {
		if (e !== na) return !1;
		if (!H) return la(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || mp(e.type, e.memoizedProps)), n = !n), n && ra && sa(e), la(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ra = fm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ra = fm(e);
		} else t === 27 ? (t = ra, Cp(e.type) ? (e = dm, dm = null, ra = e) : ra = t) : ra = na ? um(e.stateNode.nextSibling) : null;
		return !0;
	}
	function da() {
		ra = na = null, H = !1;
	}
	function fa() {
		var e = ia;
		return e !== null && (pd === null ? pd = e : pd.push.apply(pd, e), ia = null), e;
	}
	function pa(e) {
		ia === null ? ia = [e] : ia.push(e);
	}
	var ma = xe(null), ha = null, ga = null;
	function _a(e, t, n) {
		F(ma, t._currentValue), t._currentValue = n;
	}
	function va(e) {
		e._currentValue = ma.current, Se(ma);
	}
	function ya(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ba(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ya(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ya(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ya(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function xa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Br(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ee.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [ch] : e.push(ch));
			}
			a = a.return;
		}
		return e !== null && ba(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Sa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Br(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ca(e) {
		ha = e, ga = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function wa(e) {
		return Ea(ha, e);
	}
	function Ta(e, t) {
		return ha === null && Ca(e), Ea(e, t);
	}
	function Ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ga === null) {
			if (e === null) throw Error(i(308));
			ga = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ga = ga.next = t;
		return n;
	}
	var Da = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Oa = t.unstable_scheduleCallback, ka = t.unstable_NormalPriority, Aa = {
		$$typeof: A,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ja() {
		return {
			controller: new Da(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ma(e) {
		e.refCount--, e.refCount === 0 && Oa(ka, function() {
			e.controller.abort();
		});
	}
	function Na(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Pa = null;
	function Fa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ia = null, La = 0, Ra = 0, za = null;
	function Ba(e, t) {
		if (Ia === null) {
			var n = Ia = [];
			La = 0, Ra = Ff(), za = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return La++, t.then(Va, Va), t;
	}
	function Va() {
		if (--La === 0 && (Pa = null, Ia !== null)) {
			za !== null && (za.status = "fulfilled");
			var e = Ia;
			Ia = null, Ra = 0, za = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ha(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ua = N.S;
	N.S = function(e, t) {
		if (gd = R(), typeof t == "object" && t && typeof t.then == "function" && Ba(e, t), Pa !== null) for (var n = xf; n !== null;) Na(n, Pa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = xf; r !== null;) Na(r, n), r = r.next;
			if (Ra !== 0) {
				r = Pa, r === null && (r = Pa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ua !== null && Ua(e, t);
	};
	var Wa = xe(null);
	function Ga() {
		var e = Wa.current;
		return e === null ? ed.pooledCache : e;
	}
	function Ka(e, t) {
		t === null ? F(Wa, Wa.current) : F(Wa, t.pool);
	}
	function qa() {
		var e = Ga();
		return e === null ? null : {
			parent: Aa._currentValue,
			pool: e
		};
	}
	var Ja = Error(i(460)), Ya = Error(i(474)), Xa = Error(i(542)), Za = { then: function() {} };
	function Qa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function $a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ro(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(vn, vn);
				else {
					if (e = ed, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ro(e), e;
				}
				throw to = t, Ja;
		}
	}
	function eo(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (to = e, Ja) : e;
		}
	}
	var to = null;
	function no() {
		if (to === null) throw Error(i(459));
		var e = to;
		return to = null, e;
	}
	function ro(e) {
		if (e === Ja || e === Xa) throw Error(i(483));
	}
	var io = null, ao = 0;
	function oo(e) {
		var t = ao;
		return ao += 1, io === null && (io = []), $a(io, e, t);
	}
	function so(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function co(e, t) {
		throw t.$$typeof === T ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function lo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Ni(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Li(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === O ? (e = d(e, t, n.props.children, r, n.key), so(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === oe && eo(i) === t.type) ? (t = a(t, n.props), so(t, n), t.return = e, t) : (t = Fi(n.type, n.key, n.props, null, e.mode, r), so(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = zi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Ii(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case E: return n = Fi(t.type, t.key, t.props, null, e.mode, n), so(n, t), n.return = e, n;
					case D: return t = zi(t, e.mode, n), t.return = e, t;
					case oe: return t = eo(t), f(e, t, n);
				}
				if (_e(t) || me(t)) return t = Ii(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, oo(t), n);
				if (t.$$typeof === A) return f(e, Ta(e, t), n);
				co(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case E: return n.key === i ? l(e, t, n, r) : null;
					case D: return n.key === i ? u(e, t, n, r) : null;
					case oe: return n = eo(n), p(e, t, n, r);
				}
				if (_e(n) || me(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, oo(n), r);
				if (n.$$typeof === A) return p(e, t, Ta(e, n), r);
				co(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case E: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case D: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case oe: return r = eo(r), m(e, t, n, r, i);
				}
				if (_e(r) || me(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, oo(r), i);
				if (r.$$typeof === A) return m(e, t, n, Ta(t, r), i);
				co(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), H && Zi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return H && Zi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), H && Zi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), H && Zi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return H && Zi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), H && Zi(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === O && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case E:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === O) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), so(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === oe && eo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), so(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === O ? (c = Ii(o.props.children, e.mode, c, o.key), so(c, o), c.return = e, e = c) : (c = Fi(o.type, o.key, o.props, null, e.mode, c), so(c, o), c.return = e, e = c);
						}
						return s(e);
					case D:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = zi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case oe: return o = eo(o), _(e, r, o, c);
				}
				if (_e(o)) return h(e, r, o, c);
				if (me(o)) {
					if (l = me(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, oo(o), c);
				if (o.$$typeof === A) return _(e, r, Ta(e, o), c);
				co(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Li(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ao = 0;
				var i = _(e, t, n, r);
				return io = null, i;
			} catch (t) {
				if (t === Ja || t === Xa) throw t;
				var a = ji(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var uo = lo(!0), fo = lo(!1), po = !1;
	function mo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ho(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function go(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function _o(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, q & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Oi(e), Di(e, null, n), t;
		}
		return wi(e, r, t, n), Oi(e);
	}
	function vo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, gt(e, n);
		}
	}
	function yo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var bo = !1;
	function xo() {
		if (bo) {
			var e = za;
			if (e !== null) throw e;
		}
	}
	function So(e, t, n, r) {
		bo = !1;
		var i = e.updateQueue;
		po = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === Ra && (bo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break a;
								d = w({}, d, f);
								break a;
							case 2: po = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), sd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Co(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function wo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
	}
	var To = xe(null), Eo = xe(0);
	function Do(e, t) {
		e = ad, F(Eo, e), F(To, t), ad = e | t.baseLanes;
	}
	function Oo() {
		F(Eo, ad), F(To, To.current);
	}
	function ko() {
		ad = Eo.current, Se(To), Se(Eo);
	}
	var Ao = xe(null), jo = null;
	function Mo(e) {
		var t = e.alternate;
		F(Io, Io.current & 1), F(Ao, e), jo === null && (t === null || To.current !== null || t.memoizedState !== null) && (jo = e);
	}
	function No(e) {
		F(Io, Io.current), F(Ao, e), jo === null && (jo = e);
	}
	function U(e) {
		e.tag === 22 ? (F(Io, Io.current), F(Ao, e), jo === null && (jo = e)) : Po();
	}
	function Po() {
		F(Io, Io.current), F(Ao, Ao.current);
	}
	function Fo(e) {
		Se(Ao), jo === e && (jo = null), Se(Io);
	}
	var Io = xe(0);
	function Lo(e, t) {
		F(Ao, Ao.current), F(Io, t);
	}
	function Ro(e) {
		Se(Io), Se(Ao), jo === e && (jo = null);
	}
	function zo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || sm(n) || cm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Bo = 0, W = null, G = null, Vo = null, Ho = !1, Uo = !1, Wo = !1, Go = 0, Ko = 0, qo = null, Jo = 0;
	function Yo() {
		throw Error(i(321));
	}
	function Xo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Br(e[n], t[n])) return !1;
		return !0;
	}
	function Zo(e, t, n, r, i, a) {
		return Bo = a, W = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? mc : hc, Wo = !1, a = n(r, i), Wo = !1, Uo && (a = $o(t, n, r, i)), Qo(e), a;
	}
	function Qo(e) {
		N.H = pc;
		var t = G !== null && G.next !== null;
		if (Bo = 0, Vo = G = W = null, Ho = !1, Ko = 0, qo = null, t) throw Error(i(300));
		e === null || Mc || (e = e.dependencies, e !== null && Sa(e) && (Mc = !0));
	}
	function $o(e, t, n, r) {
		W = e;
		var a = 0;
		do {
			if (Uo && (qo = null), Ko = 0, Uo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Vo = G = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			N.H = gc, o = t(n, r);
		} while (Uo);
		return o;
	}
	function es() {
		var e = N.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ss(t) : t, e = e.useState()[0], (G === null ? null : G.memoizedState) !== e && (W.flags |= 1024), t;
	}
	function ts() {
		var e = Go !== 0;
		return Go = 0, e;
	}
	function ns(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function rs(e) {
		if (Ho) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Ho = !1;
		}
		Bo = 0, Vo = G = W = null, Uo = !1, Ko = Go = 0, qo = null;
	}
	function is() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Vo === null ? W.memoizedState = Vo = e : Vo = Vo.next = e, Vo;
	}
	function as() {
		if (G === null) {
			var e = W.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = G.next;
		var t = Vo === null ? W.memoizedState : Vo.next;
		if (t !== null) Vo = t, G = e;
		else {
			if (e === null) throw W.alternate === null ? Error(i(467)) : Error(i(310));
			G = e, e = {
				memoizedState: G.memoizedState,
				baseState: G.baseState,
				baseQueue: G.baseQueue,
				queue: G.queue,
				next: null
			}, Vo === null ? W.memoizedState = Vo = e : Vo = Vo.next = e;
		}
		return Vo;
	}
	function os() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ss(e) {
		var t = Ko;
		return Ko += 1, qo === null && (qo = []), e = $a(qo, e, t), t = W, (Vo === null ? t.memoizedState : Vo.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? mc : hc), e;
	}
	function cs(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ss(e);
			if (e.$$typeof === fe) return;
			if (e.$$typeof === A) return wa(e);
		}
		throw Error(i(438, String(e)));
	}
	function ls(e) {
		var t = null, n = W.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = W.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = os(), W.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ce;
		return t.index++, n;
	}
	function us(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ds(e) {
		return fs(as(), G, e);
	}
	function fs(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Bo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ra && (d = !0);
					else if ((Bo & p) === p) {
						u = u.next, p === Ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, W.lanes |= p, sd |= p;
					f = u.action, Wo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, W.lanes |= f, sd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Br(o, e.memoizedState) && (Mc = !0, d && (n = za, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ps(e) {
		var t = as(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Br(o, t.memoizedState) || (Mc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function ms(e, t, n) {
		var r = W, a = as(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Br((G || a).memoizedState, n);
		if (s && (a.memoizedState = n, Mc = !0), a = a.queue, zs(_s.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Vo !== null && !!(Vo.memoizedState.tag & 1), Ps(e ? 9 : 8, { destroy: void 0 }, gs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, ed === null) throw Error(i(349));
			o || Bo & 127 || hs(r, t, n);
		}
		return n;
	}
	function hs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = W.updateQueue, t === null ? (t = os(), W.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function gs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, vs(t) && ys(e);
	}
	function _s(e, t, n) {
		return n(function() {
			vs(t) && ys(e);
		});
	}
	function vs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Br(e, n);
		} catch {
			return !0;
		}
	}
	function ys(e) {
		var t = Ei(e, 2);
		t !== null && Fd(t, e, 2);
	}
	function bs(e) {
		var t = is();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Wo) {
				Qe(!0);
				try {
					n();
				} finally {
					Qe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: us,
			lastRenderedState: e
		}, t;
	}
	function xs(e, t, n, r) {
		return e.baseState = n, fs(e, G, typeof r == "function" ? r : us);
	}
	function Ss(e, t, n, r, a) {
		if (uc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			N.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Cs(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Cs(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = N.T, o = {};
			o.types = a === null ? null : a.types, N.T = o;
			try {
				var s = n(i, r), c = N.S;
				c !== null && c(o, s), ws(e, t, s);
			} catch (n) {
				Es(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), N.T = a;
			}
		} else try {
			a = n(i, r), ws(e, t, a);
		} catch (n) {
			Es(e, t, n);
		}
	}
	function ws(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ts(e, t, n);
		}, function(n) {
			return Es(e, t, n);
		}) : Ts(e, t, n);
	}
	function Ts(e, t, n) {
		t.status = "fulfilled", t.value = n, Ds(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Cs(e, n)));
	}
	function Es(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ds(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ds(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Os(e, t) {
		return t;
	}
	function ks(e, t) {
		if (H) {
			var n = ed.formState;
			if (n !== null) {
				a: {
					var r = W;
					if (H) {
						if (ra) {
							b: {
								for (var i = ra, a = aa; i.nodeType !== 8;) if (!a || (i = um(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ra = um(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						sa(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = is(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Os,
			lastRenderedState: t
		}, n.queue = r, n = sc.bind(null, W, r), r.dispatch = n, r = bs(!1), a = lc.bind(null, W, !1, r.queue), r = is(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ss.bind(null, W, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function As(e) {
		return js(as(), G, e);
	}
	function js(e, t, n) {
		if (t = fs(e, t, Os)[0], e = ds(us)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ss(t);
		} catch (e) {
			throw e === Ja ? Xa : e;
		}
		else r = t;
		t = as();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (W.flags |= 2048, Ps(9, { destroy: void 0 }, Ms.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ms(e, t) {
		e.action = t;
	}
	function Ns(e) {
		var t = as(), n = G;
		if (n !== null) return js(t, n, e);
		as(), t = t.memoizedState, n = as();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Ps(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = W.updateQueue, t === null && (t = os(), W.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Fs() {
		return as().memoizedState;
	}
	function Is(e, t, n, r) {
		var i = is();
		W.flags |= e, i.memoizedState = Ps(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ls(e, t, n, r) {
		var i = as();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		G !== null && r !== null && Xo(r, G.memoizedState.deps) ? i.memoizedState = Ps(t, a, n, r) : (W.flags |= e, i.memoizedState = Ps(1 | t, a, n, r));
	}
	function Rs(e, t) {
		Is(8390656, 8, e, t);
	}
	function zs(e, t) {
		Ls(2048, 8, e, t);
	}
	function Bs(e) {
		W.flags |= 4;
		var t = W.updateQueue;
		if (t === null) t = os(), W.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Vs(e) {
		var t = as().memoizedState;
		return Bs({
			ref: t,
			nextImpl: e
		}), function() {
			if (q & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Hs(e, t) {
		return Ls(4, 2, e, t);
	}
	function Us(e, t) {
		return Ls(4, 4, e, t);
	}
	function Ws(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Gs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ls(4, 4, Ws.bind(null, t, e), n);
	}
	function Ks() {}
	function qs(e, t) {
		var n = as();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Xo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Js(e, t) {
		var n = as();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Xo(t, r[1])) return r[0];
		if (r = e(), Wo) {
			Qe(!0);
			try {
				e();
			} finally {
				Qe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ys(e, t, n) {
		return n === void 0 || Bo & 1073741824 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Nd(), W.lanes |= e, sd |= e, n);
	}
	function Xs(e, t, n, r) {
		return Br(n, t) ? n : To.current === null ? !(Bo & 106) || Bo & 1073741824 && !(Y & 261930) ? (Mc = !0, e.memoizedState = n) : (e = Nd(), W.lanes |= e, sd |= e, t) : (e = Ys(e, n, r), Br(e, t) || (Mc = !0), e);
	}
	function Zs(e, t, n, r, i) {
		var a = P.p;
		P.p = a !== 0 && 8 > a ? a : 8;
		var o = N.T, s = {};
		s.types = o === null ? null : o.types, N.T = s, lc(e, !1, t, n);
		try {
			var c = i(), l = N.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? cc(e, t, Ha(c, r), Md(e)) : cc(e, t, r, Md(e));
		} catch (n) {
			cc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Md());
		} finally {
			P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
		}
	}
	function Qs() {}
	function $s(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = ec(e).queue;
		Zs(e, a, t, ve, n === null ? Qs : function() {
			return tc(e), n(r);
		});
	}
	function ec(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ve,
			baseState: ve,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: us,
				lastRenderedState: ve
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: us,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function tc(e) {
		var t = ec(e);
		t.next === null && (t = e.alternate.memoizedState), cc(e, t.next.queue, {}, Md());
	}
	function nc() {
		return wa(ch);
	}
	function rc() {
		return as().memoizedState;
	}
	function ic() {
		return as().memoizedState;
	}
	function ac(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Md();
					e = go(n);
					var r = _o(t, e, n);
					r !== null && (Fd(r, t, n), vo(r, t, n)), t = { cache: ja() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function oc(e, t, n) {
		var r = Md();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, uc(e) ? dc(t, n) : (n = Ti(e, t, n, r), n !== null && (Fd(n, e, r), fc(n, t, r)));
	}
	function sc(e, t, n) {
		cc(e, t, n, Md());
	}
	function cc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (uc(e)) dc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Br(s, o)) return wi(e, t, i, 0), ed === null && Ci(), !1;
			} catch {}
			if (n = Ti(e, t, i, r), n !== null) return Fd(n, e, r), fc(n, t, r), !0;
		}
		return !1;
	}
	function lc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Ff(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, uc(e)) {
			if (t) throw Error(i(479));
		} else t = Ti(e, n, r, 2), t !== null && Fd(t, e, 2);
	}
	function uc(e) {
		var t = e.alternate;
		return e === W || t !== null && t === W;
	}
	function dc(e, t) {
		Uo = Ho = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function fc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, gt(e, n);
		}
	}
	var pc = {
		readContext: wa,
		use: cs,
		useCallback: Yo,
		useContext: Yo,
		useEffect: Yo,
		useImperativeHandle: Yo,
		useLayoutEffect: Yo,
		useInsertionEffect: Yo,
		useMemo: Yo,
		useReducer: Yo,
		useRef: Yo,
		useState: Yo,
		useDebugValue: Yo,
		useDeferredValue: Yo,
		useTransition: Yo,
		useSyncExternalStore: Yo,
		useId: Yo,
		useHostTransitionStatus: Yo,
		useFormState: Yo,
		useActionState: Yo,
		useOptimistic: Yo,
		useMemoCache: Yo,
		useCacheRefresh: Yo,
		useEffectEvent: Yo
	}, mc = {
		readContext: wa,
		use: cs,
		useCallback: function(e, t) {
			return is().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: wa,
		useEffect: Rs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Is(4194308, 4, Ws.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Is(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Is(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = is();
			t = t === void 0 ? null : t;
			var r = e();
			if (Wo) {
				Qe(!0);
				try {
					e();
				} finally {
					Qe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = is();
			if (n !== void 0) {
				var i = n(t);
				if (Wo) {
					Qe(!0);
					try {
						n(t);
					} finally {
						Qe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = oc.bind(null, W, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = is();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = bs(e);
			var t = e.queue, n = sc.bind(null, W, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			return Ys(is(), e, t);
		},
		useTransition: function() {
			var e = bs(!1);
			return e = Zs.bind(null, W, e.queue, !0, !1), is().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = W, a = is();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), ed === null) throw Error(i(349));
				Y & 127 || hs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Rs(_s.bind(null, r, o, e), [e]), r.flags |= 2048, Ps(9, { destroy: void 0 }, gs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = is(), t = ed.identifierPrefix;
			if (H) {
				var n = Xi, r = Yi;
				n = (r & ~(1 << 32 - $e(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Go++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Jo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: nc,
		useFormState: ks,
		useActionState: ks,
		useOptimistic: function(e) {
			var t = is();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = lc.bind(null, W, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ls,
		useCacheRefresh: function() {
			return is().memoizedState = ac.bind(null, W);
		},
		useEffectEvent: function(e) {
			var t = is(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (q & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, hc = {
		readContext: wa,
		use: cs,
		useCallback: qs,
		useContext: wa,
		useEffect: zs,
		useImperativeHandle: Gs,
		useInsertionEffect: Hs,
		useLayoutEffect: Us,
		useMemo: Js,
		useReducer: ds,
		useRef: Fs,
		useState: function() {
			return ds(us);
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			return Xs(as(), G.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ds(us)[0], t = as().memoizedState;
			return [typeof e == "boolean" ? e : ss(e), t];
		},
		useSyncExternalStore: ms,
		useId: rc,
		useHostTransitionStatus: nc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e, t) {
			return xs(as(), G, e, t);
		},
		useMemoCache: ls,
		useCacheRefresh: ic,
		useEffectEvent: Vs
	}, gc = {
		readContext: wa,
		use: cs,
		useCallback: qs,
		useContext: wa,
		useEffect: zs,
		useImperativeHandle: Gs,
		useInsertionEffect: Hs,
		useLayoutEffect: Us,
		useMemo: Js,
		useReducer: ps,
		useRef: Fs,
		useState: function() {
			return ps(us);
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			var n = as();
			return G === null ? Ys(n, e, t) : Xs(n, G.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ps(us)[0], t = as().memoizedState;
			return [typeof e == "boolean" ? e : ss(e), t];
		},
		useSyncExternalStore: ms,
		useId: rc,
		useHostTransitionStatus: nc,
		useFormState: Ns,
		useActionState: Ns,
		useOptimistic: function(e, t) {
			var n = as();
			return G === null ? (n.baseState = e, [e, n.queue.dispatch]) : xs(n, G, e, t);
		},
		useMemoCache: ls,
		useCacheRefresh: ic,
		useEffectEvent: Vs
	};
	function _c(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : w({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var vc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = go(r);
			i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Fd(t, e, r), vo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Md(), i = go(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Fd(t, e, r), vo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Md(), r = go(n);
			r.tag = 2, t != null && (r.callback = t), t = _o(e, r, n), t !== null && (Fd(t, e, n), vo(t, e, n));
		}
	};
	function yc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Vr(n, r) || !Vr(i, a) : !0;
	}
	function bc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vc.enqueueReplaceState(t, t.state, null);
	}
	function xc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = w({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Sc(e) {
		yi(e);
	}
	function Cc(e) {
		console.error(e);
	}
	function wc(e) {
		yi(e);
	}
	function Tc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ec(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		return n = go(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Tc(e, t);
		}, n;
	}
	function Oc(e) {
		return e = go(e), e.tag = 3, e;
	}
	function kc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ec(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ec(t, n, r), typeof i != "function" && (yd === null ? yd = /* @__PURE__ */ new Set([this]) : yd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ac(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && xa(t, n, a, !0), n = Ao.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return jo === null ? qd() : n.alternate === null && od === 0 && (od = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), hf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), hf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return hf(e, r, a), qd(), !1;
		}
		if (H) return t = Ao.current, t === null ? (r !== oa && (t = Error(i(423), { cause: r }), pa(Vi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Vi(r, n), a = Dc(e.stateNode, r, a), yo(e, a), od !== 4 && (od = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== oa && (e = Error(i(422), { cause: r }), pa(Vi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Vi(o, n), fd === null ? fd = [o] : fd.push(o), od !== 4 && (od = 2), t === null) return !0;
		r = Vi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Dc(n.stateNode, r, e), yo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (yd === null || !yd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Oc(a), kc(a, e, n, r), yo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var jc = Error(i(461)), Mc = !1;
	function Nc(e, t, n, r) {
		t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
	}
	function Pc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ca(t), r = Zo(e, t, n, o, a, i), s = ts(), e !== null && !Mc ? (ns(e, t, i), cl(e, t, i)) : (H && s && $i(t), t.flags |= 1, Nc(e, t, r, i), t.child);
	}
	function Fc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Mi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Ic(e, t, a, r, i)) : (e = Fi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ll(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Vr : n, n(o, r) && e.ref === t.ref) return cl(e, t, i);
		}
		return t.flags |= 1, e = Ni(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Ic(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Vr(a, r) && e.ref === t.ref) {
				if (Mc = !1, t.pendingProps = r = a, ll(e, i)) e.flags & 131072 && (Mc = !0);
				else return t.lanes = e.lanes, cl(e, t, i);
			}
		}
		return Wc(e, t, n, r, i);
	}
	function Lc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return zc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ka(t, a === null ? null : a.cachePool), a === null ? Oo() : Do(t, a), U(t);
			else return r = t.lanes = 536870912, zc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ka(t, null), Oo(), Po()) : (Ka(t, a.cachePool), Do(t, a), Po(), t.memoizedState = null);
		return Nc(e, t, i, n), t.child;
	}
	function Rc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function zc(e, t, n, r, i) {
		var a = Ga();
		return a = a === null ? null : {
			parent: Aa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ka(t, null), Oo(), U(t), e !== null && xa(e, t, r, !0), t.childLanes = i, null;
	}
	function Bc(e, t) {
		return t = $c({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Vc(e, t, n) {
		return uo(t, e.child, null, n), e = Bc(t, t.pendingProps), e.flags |= 2, Fo(t), t.memoizedState = null, e;
	}
	function Hc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = Bc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Rc(null, e);
				if (No(t), (e = ra) ? (e = om(e, aa), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ji === null ? null : {
						id: Yi,
						overflow: Xi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ri(e), n.return = t, t.child = n, na = t, ra = null)) : e = null, e === null) throw sa(t);
				return t.lanes = 536870912, null;
			}
			return Bc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (No(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Vc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Mc || xa(e, t, n, !1), a = (n & e.childLanes) !== 0, Mc || a) {
				if (To.current === null) {
					if (r = ed, r !== null && (s = _t(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ei(e, s), Fd(r, e, s), jc;
					qd();
				}
				t = Vc(e, t, n);
			} else e = o.treeContext, ra = um(s.nextSibling), na = t, H = !0, ia = null, aa = !1, e !== null && ta(t, e), t = Bc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Ni(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Uc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Wc(e, t, n, r, i) {
		return Ca(t), n = Zo(e, t, n, r, void 0, i), r = ts(), e !== null && !Mc ? (ns(e, t, i), cl(e, t, i)) : (H && r && $i(t), t.flags |= 1, Nc(e, t, n, i), t.child);
	}
	function Gc(e, t, n, r, i, a) {
		return Ca(t), t.updateQueue = null, n = $o(t, r, n, i), Qo(e), r = ts(), e !== null && !Mc ? (ns(e, t, a), cl(e, t, a)) : (H && r && $i(t), t.flags |= 1, Nc(e, t, n, a), t.child);
	}
	function Kc(e, t, n, r, i) {
		if (Ca(t), t.stateNode === null) {
			var a = ki, o = n.contextType;
			typeof o == "object" && o && (a = wa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = vc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, mo(t), o = n.contextType, a.context = typeof o == "object" && o ? wa(o) : ki, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (_c(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && vc.enqueueReplaceState(a, a.state, null), So(t, r, a, i), xo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = xc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ki, typeof u == "object" && u && (o = wa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && bc(t, a, r, o), po = !1;
			var f = t.memoizedState;
			a.state = f, So(t, r, a, i), xo(), l = t.memoizedState, s || f !== l || po ? (typeof d == "function" && (_c(t, n, d, r), l = t.memoizedState), (c = po || yc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ho(e, t), o = t.memoizedProps, u = xc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ki, typeof l == "object" && l && (c = wa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && bc(t, a, r, c), po = !1, f = t.memoizedState, a.state = f, So(t, r, a, i), xo();
			var p = t.memoizedState;
			o !== d || f !== p || po || e !== null && e.dependencies !== null && Sa(e.dependencies) ? (typeof s == "function" && (_c(t, n, s, r), p = t.memoizedState), (u = po || yc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Sa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Uc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = uo(t, e.child, null, i), t.child = uo(t, null, n, i)) : Nc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = cl(e, t, i), e;
	}
	function qc(e, t, n, r) {
		return da(), t.flags |= 256, Nc(e, t, n, r), t.child;
	}
	var Jc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Yc(e) {
		return {
			baseLanes: e,
			cachePool: qa()
		};
	}
	function Xc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ud), e;
	}
	function Zc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Io.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (i ? Mo(t) : Po(), (e = ra) ? (e = om(e, aa), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ji === null ? null : {
						id: Yi,
						overflow: Xi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ri(e), n.return = t, t.child = n, na = t, ra = null)) : e = null, e === null) throw sa(t);
				return t.lanes = cm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Po(), i = t.mode, a = $c({
				mode: "hidden",
				children: a
			}, i), r = Ii(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Yc(n), r.childLanes = Xc(e, o, n), t.memoizedState = Jc, Rc(null, r)) : (Mo(t), Qc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return tl(e, t, a, o, r, c, s, n);
		}
		return i ? (Po(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ni(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = Ii(i, a, n, null), i.flags |= 2) : i = Ni(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Rc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Yc(n) : (a = i.cachePool, a === null ? a = qa() : (s = Aa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Xc(e, o, n), t.memoizedState = Jc, Rc(e.child, r)) : (Mo(t), n = e.child, e = n.sibling, n = Ni(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Qc(e, t) {
		return t = $c({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function $c(e, t) {
		return e = ji(22, e, null, t), e.lanes = 0, e;
	}
	function el(e, t, n) {
		return uo(t, e.child, null, n), e = Qc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function tl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Mo(t), t.flags &= -257, el(e, t, c)) : t.memoizedState === null ? (Po(), o = a.fallback, s = t.mode, a = $c({
			mode: "visible",
			children: a.children
		}, s), o = Ii(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, uo(t, e.child, null, c), a = t.child, a.memoizedState = Yc(c), a.childLanes = Xc(e, r, c), t.memoizedState = Jc, Rc(null, a)) : (Po(), t.child = e.child, t.flags |= 128, null);
		if (Mo(t), cm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, pa({
				value: a,
				source: null,
				stack: null
			})), el(e, t, c);
		}
		if (Mc || xa(e, t, c, !1), r = (c & e.childLanes) !== 0, Mc || r) {
			if (To.current !== null) return el(e, t, c);
			if (r = ed, r !== null && (a = _t(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ei(e, a), Fd(r, e, a), jc;
			return sm(o) || qd(), el(e, t, c);
		}
		return sm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, ra = um(o.nextSibling), na = t, H = !0, ia = null, aa = !1, e !== null && ta(t, e), t = Qc(t, a.children), t.flags |= 134221824, t);
	}
	function nl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ya(e.return, t, n);
	}
	function rl(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && zo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function il(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function al(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function ol(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Io.current;
		if (t.flags & 128) return Lo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Lo(t, o), i === "backwards" && e !== null ? (al(e), Nc(e, t, r, n), al(e)) : Nc(e, t, r, n), r = H ? Gi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && nl(e, n, t);
			else if (e.tag === 19) nl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = rl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, al(t)), il(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && zo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				il(t, !0, n, null, a, r);
				break;
			case "together":
				il(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = rl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), il(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function sl(e, t, n) {
		var r = t.pendingProps;
		return _a(t, t.type, r.value), Nc(e, t, r.children, n), t.child;
	}
	function cl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), sd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (xa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ni(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ni(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ll(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Sa(e)));
	}
	function ul(e, t, n) {
		switch (t.tag) {
			case 3:
				De(t, t.stateNode.containerInfo), _a(t, Aa, e.memoizedState.cache), da();
				break;
			case 27:
			case 5:
				ke(t);
				break;
			case 4:
				De(t, t.stateNode.containerInfo);
				break;
			case 10:
				_a(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, No(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Mo(t), t.flags |= 128, null;
					r = xa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Zc(e, t, n) : (Mo(t), e = cl(e, t, n), e === null ? null : e.sibling);
				}
				Mo(t);
				break;
			case 19:
				if (t.flags & 128) return ol(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (xa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return ol(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Lo(t, Io.current), r) break;
				return null;
			case 22: return t.lanes = 0, Lc(e, t, n, t.pendingProps);
			case 24: _a(t, Aa, e.memoizedState.cache);
		}
		return cl(e, t, n);
	}
	function dl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Mc = !0;
			else {
				if (!ll(e, n) && !(t.flags & 128)) return Mc = !1, ul(e, t, n);
				Mc = !!(e.flags & 131072);
			}
		} else Mc = !1, H && t.flags & 1048576 && Qi(t, Gi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = eo(t.elementType), t.type = e, typeof e == "function") Mi(e) ? (r = xc(e, r), t.tag = 1, t = Kc(null, t, e, r, n)) : (t.tag = 0, t = Wc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === re) {
								t.tag = 11, t = Pc(null, t, e, r, n);
								break a;
							}
							if (a === ae) {
								t.tag = 14, t = Fc(null, t, e, r, n);
								break a;
							}
							if (a === A) {
								t.tag = 10, t.type = e, t = sl(null, t, n);
								break a;
							}
						}
						throw t = ge(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Wc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = xc(r, t.pendingProps), Kc(e, t, r, a, n);
			case 3:
				a: {
					if (De(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ho(e, t), So(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, _a(t, Aa, r), r !== o.cache && ba(t, [Aa], n, !0), xo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = qc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Vi(Error(i(424)), t), pa(a), t = qc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ra = um(e.firstChild), na = t, H = !0, ia = null, aa = !0, n = fo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (da(), r === a) {
							t = cl(e, t, n);
							break a;
						}
						Nc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Uc(e, t), e === null ? (n = Pm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = pp(t.type, t.pendingProps, Te.current, t)) : t.memoizedState = Pm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ke(t), e === null && H && (r = t.stateNode = gm(t.type, t.pendingProps, Te.current), na = t, aa = !0, a = ra, Cp(t.type) ? (dm = a, ra = um(r.firstChild)) : ra = a), Nc(e, t, t.pendingProps.children, n), Uc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = ra) && (r = im(r, t.type, t.pendingProps, aa), r === null ? a = !1 : (t.stateNode = r, na = t, ra = um(r.firstChild), aa = !1, a = !0)), a || sa(t)), ke(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, mp(a, o) ? r = null : s !== null && mp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Zo(e, t, es, null, null, n), ch._currentValue = a), Uc(e, t), Nc(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = ra) && (n = am(n, t.pendingProps, aa), n === null ? e = !1 : (t.stateNode = n, na = t, ra = null, e = !0)), e || sa(t)), null;
			case 13: return Zc(e, t, n);
			case 4: return De(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = uo(t, null, r, n) : Nc(e, t, r, n), t.child;
			case 11: return Pc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Uc(e, t), Nc(e, t, r, n), t.child;
			case 8: return Nc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Nc(e, t, t.pendingProps.children, n), t.child;
			case 10: return sl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ca(t), a = wa(a), r = r(a), t.flags |= 1, Nc(e, t, r, n), t.child;
			case 14: return Fc(e, t, t.type, t.pendingProps, n);
			case 15: return Ic(e, t, t.type, t.pendingProps, n);
			case 19: return ol(e, t, n);
			case 31: return Hc(e, t, n);
			case 22: return Lc(e, t, n, t.pendingProps);
			case 24: return Ca(t), r = wa(Aa), e === null ? (a = Ga(), a === null && (a = ed, o = ja(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, mo(t), _a(t, Aa, a)) : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, _a(t, Aa, r), r !== a.cache && ba(t, [Aa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), _a(t, Aa, r))), Nc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && $i(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Uc(e, t), Nc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function fl(e) {
		e.flags |= 4;
	}
	function pl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Ym(t, r) : Ym(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Wd()) e.flags |= 8192;
				else throw to = Za, Ya;
			}
		} else e.flags &= -16777217;
	}
	function ml(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Xm(t)) {
			if (Wd()) e.flags |= 8192;
			else throw to = Za, Ya;
		}
	}
	function hl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : dt(), e.lanes |= t, dd |= t);
	}
	function gl(e, t) {
		if (!H) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function _l(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		switch (ea(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return _l(t), null;
			case 1: return _l(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), va(Aa), Oe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ua(t) ? fl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, fa())), _l(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (fl(t), o === null ? (_l(t), pl(t, a, null, r, n)) : (_l(t), ml(t, o))) : o ? o === e.memoizedState ? (_l(t), t.flags &= -16777217) : (fl(t), _l(t), ml(t, o)) : (e = e.memoizedProps, e !== r && fl(t), _l(t), pl(t, a, e, r, n)), null;
			case 27:
				if (Ae(t), n = Te.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return _l(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ce.current, ua(t) ? ca(t, e) : (e = gm(a, r, n), t.stateNode = e, fl(t));
				}
				return _l(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return _l(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ce.current, ua(t)) ca(t, o);
					else {
						var s = up(Te.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[z] = t, o[Ct] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (rp(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && fl(t);
					}
				}
				return _l(t), t.subtreeFlags &= -33554433, pl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Te.current, ua(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = na, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[z] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || tp(e.nodeValue, n)), e || sa(t, !0);
					} else e = up(e).createTextNode(r), e[z] = t, t.stateNode = e;
				}
				return _l(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ua(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[z] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_l(t), e = !1;
					} else n = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return _l(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ua(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[z] = t;
						} else da(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_l(t), a = !1;
					} else a = fa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
				}
				return Fo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), hl(t, t.updateQueue), _l(t), null);
			case 4: return Oe(), e === null && Gf(t.stateNode.containerInfo), t.flags |= 67108864, _l(t), null;
			case 10: return va(t.type), _l(t), null;
			case 19:
				if (Ro(t), r = t.memoizedState, r === null) return _l(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) gl(r, !1);
					else {
						if (od !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = zo(e), o !== null) {
								for (t.flags |= 128, gl(r, !1), e = o.updateQueue, t.updateQueue = e, hl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Pi(n, e), n = n.sibling;
								return Lo(t, Io.current & 1 | 2), H && Zi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && R() > _d && (t.flags |= 128, a = !0, gl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = zo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, hl(t, e), gl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return _l(t), null;
						} else 2 * R() - r.renderingStartTime > _d && n !== 536870912 && (t.flags |= 128, a = !0, gl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					a: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break a;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = R(), e.sibling = null, o = Io.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? Lo(t, o) : (n = o, F(Ao, t), F(Io, n), jo === null && (jo = t)), H && Zi(t, r.treeForkCount), e;
				}
				return _l(t), null;
			case 22:
			case 23: return Fo(t), ko(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (_l(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _l(t), n = t.updateQueue, n !== null && hl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Se(Wa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), va(Aa), _l(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, _l(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function yl(e, t) {
		switch (ea(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return va(Aa), Oe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Fo(t), t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Fo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					da();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Ro(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Oe(), null;
			case 10: return va(t.type), null;
			case 22:
			case 23: return Fo(t), ko(), e !== null && Se(Wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return va(Aa), null;
			case 25: return null;
			default: return null;
		}
	}
	function bl(e, t) {
		switch (ea(t), t.tag) {
			case 3:
				va(Aa), Oe();
				break;
			case 26:
			case 27:
			case 5:
				Ae(t);
				break;
			case 4:
				Oe();
				break;
			case 31:
				t.memoizedState !== null && Fo(t);
				break;
			case 13:
				Fo(t);
				break;
			case 19:
				Ro(t);
				break;
			case 10:
				va(t.type);
				break;
			case 22:
			case 23:
				Fo(t), ko(), e !== null && Se(Wa);
				break;
			case 24: va(Aa);
		}
	}
	function xl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Sl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				wo(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function wl(e, t, n) {
		n.props = xc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Tl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = gi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Fp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Ip(e);
							f(e.child, !1, $p, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Dl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) tm(e.stateNode, t[n]);
	}
	function Ol(e) {
		for (var t = e.return; t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function kl(e) {
		for (var t = e.return; t !== null && (jl(t) && nm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function Al(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function jl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ml(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Nl(e, t, n) {
		try {
			var r = e.stateNode;
			ap(r, e.type, n, t), r[Ct] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Cp(e.type) || e.tag === 4;
	}
	function Fl(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Pl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Cp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Il(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vn)), Dl(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Cp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Il(e, t, n, r), e = e.sibling; e !== null;) Il(e, t, n, r), e = e.sibling;
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Dl(e, r), B = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Cp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			rp(t, r, n), t[z] = e, t[Ct] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var zl = !1, Bl = null;
	function Vl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
	}
	var Hl = null;
	function Ul() {
		var e = Hl;
		return Hl = null, e;
	}
	var Wl = 0;
	function Gl(e, t, n, r, i) {
		return Wl = 0, Kl(e.child, t, n, r, i);
	}
	function Kl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = kp(o);
					r.push(s), s.view && (a = !0);
				} else a || kp(o).view && (a = !0);
				zl = !0, Ep(o, Wl === 0 ? t : t + "_" + Wl, n), Wl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Kl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Dp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ql(e.child, t), e = e.sibling;
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = vi(t.default, t.share), t !== "none" && (Gl(e, n, t, null, !1) || ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Yl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = gi(r, n), a = vi(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Jl(e) : Gl(e, i, a, null, !1) ? (Jl(e), n.paired || t || Pd(e, r.onEnter)) : ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e, t), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		if (Bl !== null && Bl.size !== 0) {
			var t = Bl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = vi(n.default, n.share);
								if (a !== "none" && (Gl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Pd(e, n.onShare)) : ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Xl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Zl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = gi(t, e.stateNode), r = Bl === null ? void 0 : Bl.get(n), i = vi(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Gl(e, n, i, null, !1) ? r === void 0 ? Pd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Bl.delete(n), Pd(e, t.onShare)) : ql(e.child, !1)), Bl !== null && Xl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		else Bl !== null && Xl(e);
	}
	function Ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = gi(t, e.stateNode);
				t = vi(t.default, t.update), e.flags &= -5, t !== "none" && Gl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ql(e);
			e = e.sibling;
		}
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ql(e.child, !1));
				}
				$l(e);
			}
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ql(e.child, !1), $l(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e), e = e.sibling;
	}
	function nu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Wl < a.length) {
					var l = a[Wl], u = kp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Ep(c, Wl === 0 ? n : n + "_" + Wl, i), s && e.flags & 4 || (Hl === null && (Hl = []), Hl.push(c, Wl === 0 ? r : r + "_" + Wl, t.memoizedProps)), Wl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : nu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ru(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = gi(n, r), a = vi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Ap);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Wl = 0, i = nu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Pd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ru(e, t);
			e = e.sibling;
		}
	}
	var iu = !1, K = !1, au = !1, ou = !1, su = typeof WeakSet == "function" ? WeakSet : Set, cu = null, lu = !1, uu = !1, du = !1, fu = !1;
	function pu(e, t, n) {
		if (e = e.containerInfo, cp = _h, e = Kr(e), qr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (lp = {
			focusedElem: e,
			selectionRange: r
		}, _h = !1, n = (n & 335544064) === n, cu = t, t = n ? 9270 : 1024; cu !== null;) {
			if (e = cu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Zl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Zl(r), mu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Vl(e), mu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, cu = r) : (n && Ql(e), mu(n));
			}
		}
		Bl = null;
	}
	function mu(e) {
		for (; cu !== null;) {
			var t = cu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = xc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) rm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								rm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = gi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = vi(a.default, a.update), a !== "none" && Gl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, cu = r;
				break;
			}
			cu = t.return;
		}
	}
	function hu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, n), r & 4 && xl(5, n);
				break;
			case 1:
				if (Fu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = xc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Cl(n), r & 512 && Tl(n, n.return);
				break;
			case 3:
				if (Fu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						wo(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Rl(n);
			case 26:
			case 5:
				Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
				break;
			case 12:
				Fu(e, n);
				break;
			case 31:
				Fu(e, n), r & 4 && wu(e, n);
				break;
			case 13:
				Fu(e, n), r & 4 && Tu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = vf.bind(null, n), lm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || iu, !r) {
					var a = t !== null && t.memoizedState !== null || K;
					t = iu, i = K, iu = r, (K = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r)) : Fu(e, n), iu = t, K = i;
				}
				break;
			case 30:
				Fu(e, n), r & 512 && Tl(n, n.return);
				break;
			case 7: r & 512 && Tl(n, n.return);
			default: Fu(e, n);
		}
	}
	function gu(e, t) {
		for (e = e.child; e !== null;) _u(e, t), e = e.sibling;
	}
	function _u(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				vu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, B = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Tp(s, !0) : Tp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && gu(e, t);
				break;
			default: gu(e, t);
		}
	}
	function vu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						_u(n, r);
						break a;
					case 22:
						n.memoizedState === null && vu(n, r);
						break a;
					default: vu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function yu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && jt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var bu = null, xu = !1;
	function Su(e, t, n) {
		for (n = n.child; n !== null;) Cu(e, t, n), n = n.sibling;
	}
	function Cu(e, t, n) {
		if (Ze && typeof Ze.onCommitFiberUnmount == "function") try {
			Ze.onCommitFiberUnmount(Xe, n);
		} catch {}
		switch (n.tag) {
			case 26:
				K || El(n, t), Su(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !K && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				K || El(n, t), kl(n);
				var r = bu, i = xu;
				Cp(n.type) && (bu = n.stateNode, xu = !1), Su(e, t, n), _m(n.stateNode, n.type, n.memoizedProps), bu = r, xu = i;
				break;
			case 5: K || El(n, t), kl(n);
			case 6:
				if (n.tag === 6 && kl(n), r = bu, i = xu, bu = null, Su(e, t, n), bu = r, xu = i, bu !== null) {
					if (xu) try {
						(bu.nodeType === 9 ? bu.body : bu.nodeName === "HTML" ? bu.ownerDocument.body : bu).removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						bu.removeChild(n.stateNode), B = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				bu !== null && (xu ? (e = bu, wp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Uh(e)) : wp(bu, n.stateNode));
				break;
			case 4:
				r = bu, i = xu, bu = n.stateNode.containerInfo, xu = !0, Su(e, t, n), bu = r, xu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(2, n, t), K || Sl(4, n, t), Su(e, t, n);
				break;
			case 1:
				K || (El(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && wl(n, t, r)), Su(e, t, n);
				break;
			case 21:
				Su(e, t, n);
				break;
			case 22:
				K = (r = K) || n.memoizedState !== null, Su(e, t, n), K = r;
				break;
			case 30:
				El(n, t), Su(e, t, n);
				break;
			case 7:
				K || El(n, t), Su(e, t, n);
				break;
			default: Su(e, t, n);
		}
	}
	function wu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Uh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Uh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Eu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new su()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new su()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Du(e, t) {
		var n = Eu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = yf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Ou(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Cp(l.type)) {
							bu = l.stateNode, xu = !1;
							break a;
						}
						break;
					case 5:
						bu = l.stateNode, xu = !1;
						break a;
					case 3:
					case 4:
						bu = l.stateNode.containerInfo, xu = !0;
						break a;
				}
				l = l.return;
			}
			if (bu === null) throw Error(i(160));
			Cu(s, c, o), bu = null, xu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Au(t, e, n), t = t.sibling;
	}
	var ku = null;
	function Au(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Ou(t, e, n), ju(e), a & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
				break;
			case 1:
				Ou(t, e, n), ju(e), a & 512 && (K || r === null || El(r, r.return)), a & 64 && iu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = ku, Ou(t, e, n), ju(e), a & 512 && (K || r === null || El(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (iu) e.stateNode = pp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[kt] || r[z] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), rp(r, t, n), r[z] = e, It(r), t = r;
												break a;
											case "link":
												if (o = Km("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), rp(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Km("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), rp(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[z] = e, It(r), t = r;
									}
									e.stateNode = t;
								}
							} else iu || qm(o, e.type, e.stateNode);
						} else e.stateNode = Vm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Nl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || K || t.parentNode.removeChild(t)) : a.count--, n === null ? iu || qm(o, e.type, e.stateNode) : Vm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Ou(t, e, n), ju(e), a & 512 && (K || r === null || El(r, r.return)), r !== null && a & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = au, au = !1, Ou(t, e, n), au = o, ju(e), a & 512 && (K || r === null || El(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						un(t, ""), B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Nl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (ou = !0);
				break;
			case 6:
				if (Ou(t, e, n), ju(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, B = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (B = !1, Gm = null, o = ku, ku = xm(t.containerInfo), Ou(t, e, n), ku = o, ju(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Uh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				ou && (ou = !1, Mu(e)), B = !1;
				break;
			case 4:
				a = au, au = iu, r = Kt(), o = ku, ku = xm(e.stateNode.containerInfo), Ou(t, e, n), ju(e), ku = o, B && uu && (du = !0), B = r, au = a;
				break;
			case 12:
				Ou(t, e, n), ju(e);
				break;
			case 31:
				Ou(t, e, n), ju(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 13:
				Ou(t, e, n), ju(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (hd = R()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = iu, l = K, u = au;
				iu = c || o, au = u || o, K = l || s, Ou(t, e, n), K = l, au = u, iu = c, ju(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || iu || K || (t = s || K, n = iu, r = K, iu = o || iu, K = t, Iu(e, 2), iu = n, K = r), !o && au || gu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Du(e, n))));
				break;
			case 19:
				Ou(t, e, n), ju(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 30:
				a & 512 && (K || r === null || El(r, r.return)), a = Kt(), o = uu, s = (n & 335544064) === n, c = e.memoizedProps, uu = s && vi(c.default, c.update) !== "none", Ou(t, e, n), ju(e), s && r !== null && B && (e.flags |= 4), uu = o, B = a;
				break;
			case 21: break;
			case 7: a & 512 && (K || r === null || El(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Ou(t, e, n), ju(e);
		}
	}
	function ju(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Pl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (jl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Al(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ll(e, Fl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (un(l, ""), n.flags &= -33), Ll(e, Fl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Il(e, Fl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Mu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Mu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, _h = !0, t.reset(), _h = !1), e = e.sibling;
		}
	}
	function Nu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Pu(t, e), t = t.sibling;
		else ru(t, !1);
	}
	function Pu(e, t) {
		var n = e.alternate;
		if (n === null) Yl(e, !1);
		else switch (e.tag) {
			case 3:
				if (fu = lu = !1, Ul(), Nu(t, e), !lu && !du) {
					if (e = Hl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Dp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), fu = !0;
				}
				Hl = null;
				break;
			case 5:
				Nu(t, e);
				break;
			case 4:
				r = lu, lu = !1, Nu(t, e), lu && (du = !0), lu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
				break;
			case 30:
				r = lu, i = Ul(), lu = !1, Nu(t, e), lu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = gi(a, o), o = gi(n.memoizedProps, o);
				var s = vi(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Wl = 0, t = nu(e, n, t, o, s, a, !0), Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Pd(e, e.memoizedProps.onUpdate), Hl = i) : i !== null && (i.push.apply(i, Hl), Hl = i), lu = e.flags & 32 ? !0 : r;
				break;
			default: Nu(t, e);
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) hu(e, t.alternate, t), t = t.sibling;
	}
	function Iu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sl(4, n, n.return), Iu(n, r);
					break;
				case 1:
					El(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && wl(n, n.return, i), Iu(n, r);
					break;
				case 27: r & 2 && _m(n.stateNode, n.type, n.memoizedProps);
				case 5:
					El(n, n.return), n.tag !== 5 && n.tag !== 27 || kl(n), Iu(n, r);
					break;
				case 6:
					kl(n);
					break;
				case 26:
					El(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || K || i.parentNode.removeChild(i), Iu(n, r);
					break;
				case 22:
					n.memoizedState === null && Iu(n, r);
					break;
				case 30:
					El(n, n.return), Iu(n, r);
					break;
				case 7: El(n, n.return);
				default: Iu(n, r);
			}
			e = e.sibling;
		}
	}
	function Lu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Lu(i, a, n), xl(4, a);
					break;
				case 1:
					if (Lu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Co(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Cl(a), Tl(a, a.return);
					break;
				case 27: n & 2 && Rl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ol(a), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 6:
					Ol(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || iu || qm(xm(c.ownerDocument), a.type, c), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 12:
					Lu(i, a, n);
					break;
				case 31:
					Lu(i, a, n), s && o & 4 && wu(i, a);
					break;
				case 13:
					Lu(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 22:
					a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
					break;
				case 30:
					Lu(i, a, n), Tl(a, a.return);
					break;
				case 7: Tl(a, a.return);
				default: Lu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ma(n));
	}
	function zu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ma(e));
	}
	function Bu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Vu(e, t, n, r), t = t.sibling;
		else i && tu(t);
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && eu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, t, n, r), a & 2048 && xl(9, t);
				break;
			case 1:
				Bu(e, t, n, r);
				break;
			case 3:
				Bu(e, t, n, r), i && fu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ma(a)));
				break;
			case 12:
				if (a & 2048) {
					Bu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Bu(e, t, n, r);
				break;
			case 31:
				Bu(e, t, n, r);
				break;
			case 13:
				Bu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && eu(t), o._visibility & 2 ? Bu(e, t, n, r) : (o._visibility |= 2, Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && eu(s), o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)), a & 2048 && Ru(s, t);
				break;
			case 24:
				Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ql(a.child, !0), ql(t.child, !0))), Bu(e, t, n, r);
				break;
			default: Bu(e, t, n, r);
		}
	}
	function Hu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hu(a, o, s, c, i), xl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hu(a, o, s, c, i)) : u._visibility & 2 ? Hu(a, o, s, c, i) : Uu(a, o), i && l & 2048 && Ru(o.alternate, o);
					break;
				case 24:
					Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
					break;
				default: Hu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Uu(n, r), i & 2048 && Ru(r.alternate, r);
					break;
				case 24:
					Uu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				default: Uu(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Qm(n, e)) : $m(n, ku, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && Qm(n, e));
				break;
			case 3:
			case 4:
				var r = ku;
				ku = xm(e.stateNode.containerInfo), Gu(e, t, n), ku = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Bl === null && (Bl = /* @__PURE__ */ new Map()), Bl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Sl(9, e, e.return);
				break;
			case 3:
				Ju(e);
				break;
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; cu !== null;) {
			var n = cu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cu = r;
			else a: for (n = e; cu !== null;) {
				r = cu;
				var i = r.sibling, a = r.return;
				if (yu(r), r === n) {
					cu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, cu = i;
					break a;
				}
				cu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = wa(Aa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return wa(Aa).controller.signal;
		}
	}, $u = typeof WeakMap == "function" ? WeakMap : Map, q = 0, ed = null, J = null, Y = 0, X = 0, td = null, nd = !1, rd = !1, id = !1, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = null, pd = null, md = !1, hd = 0, gd = 0, _d = Infinity, vd = null, yd = null, bd = 0, xd = null, Sd = null, Cd = 0, wd = 0, Td = null, Ed = null, Dd = null, Od = null, kd = null, Ad = 0, jd = null;
	function Md() {
		return q & 2 && Y !== 0 ? Y & -Y : N.T === null ? bt() : Ff();
	}
	function Nd() {
		if (ud === 0) {
			if (!(Y & 536870912) || H) {
				var e = it;
				it <<= 1, !(it & 3932160) && (it = 262144), ud = e;
			} else ud = 536870912;
		}
		return e = Ao.current, e !== null && (e.flags |= 32), ud;
	}
	function Pd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Fp(gi(e.memoizedProps, n))), Od === null && (Od = []), Od.push(t.bind(null, r));
		}
	}
	function Fd(e, t, n) {
		(e === ed && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Hd(e, 0), zd(e, Y, ud, !1)), pt(e, n), q & 2 && e === ed || (e === ed && (!(q & 2) && (cd |= n), od === 4 && zd(e, Y, ud, !1)), Df(e));
	}
	function Id(e, t, n) {
		if (q & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ct(e, t), a = r ? Xd(e, t) : Jd(e, t, !0), o = r;
		do {
			if (a === 0) {
				rd && !r && zd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Rd(n)) a = Jd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = fd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Hd(c, s).flags |= 256), s = Jd(c, s, !1), s !== 2 && s !== 6) {
								if (id && !l) {
									c.errorRecoveryDisabledLanes |= o, cd |= o, a = 4;
									break a;
								}
								o = pd, pd = a, o !== null && (pd === null ? pd = o : pd.push.apply(pd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Hd(e, 0), zd(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							zd(r, t, ud, !nd);
							break a;
						case 2:
							pd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = hd + 300 - R(), 10 < a)) {
						if (zd(r, t, ud, !nd), st(r, 0, !0) !== 0) break a;
						Cd = t, r.timeoutHandle = _p(Ld.bind(null, r, n, pd, vd, md, t, ud, cd, dd, nd, o, "Throttled", -0, 0), a);
						break a;
					}
					Ld(r, n, pd, vd, md, t, ud, cd, dd, nd, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Df(e);
	}
	function Ld(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: vn
		}, Bl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = rh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? hd - R() : (a & 4194048) === a ? gd - R() : 0, m = th(d, m), m !== null) ? (Cd = a, e.cancelPendingCommit = m(rf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), zd(e, a, o, !l)) : rf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Rd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Br(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function zd(e, t, n, r) {
		t = lt(e, t), t &= ~ld, t &= ~cd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - $e(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ht(e, n, t);
	}
	function Bd() {
		return q & 6 ? !0 : (Of(0, !1), !1);
	}
	function Vd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, ga = ha = null, rs(e), io = null, ao = 0, e = J;
			for (; e !== null;) bl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Hd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, vp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Cd = 0, Vd(), ed = e, J = n = Ni(e.current, null), Y = t, X = 0, td = null, nd = !1, rd = ct(e, t), id = !1, dd = ud = ld = cd = sd = od = 0, pd = fd = null, md = !1, ad = lt(e, t), Ci(), n;
	}
	function Ud(e, t) {
		W = null, N.H = pc, t === Ja || t === Xa ? (t = no(), X = 3) : t === Ya ? (t = no(), X = 4) : X = t === jc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, td = t, J === null && (od = 1, Tc(e, Vi(t, e.current)));
	}
	function Wd() {
		var e = Ao.current;
		return e === null ? !0 : (Y & 4194048) === Y ? jo === null : (Y & 62914560) === Y || Y & 536870912 ? e === jo : !1;
	}
	function Gd() {
		var e = N.H;
		return N.H = pc, e === null ? pc : e;
	}
	function Kd() {
		var e = N.A;
		return N.A = Qu, e;
	}
	function qd() {
		od = 4, nd || (Y & 4194048) !== Y && Ao.current !== null || (rd = !0), !(sd & 134217727) && !(cd & 134217727) || ed === null || zd(ed, Y, ud, !1);
	}
	function Jd(e, t, n) {
		var r = q;
		q |= 2;
		var i = Gd(), a = Kd();
		(ed !== e || Y !== t) && (vd = null, Hd(e, t)), t = !1;
		var o = od;
		a: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = td;
					switch (X) {
						case 8:
							Vd(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Ao.current === null && (t = !0);
							var l = X;
							if (X = 0, td = null, ef(e, s, c, l), n && rd) {
								o = 0;
								break a;
							}
							break;
						default: l = X, X = 0, td = null, ef(e, s, c, l);
					}
				}
				Yd(), o = od;
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ga = ha = null, q = r, N.H = i, N.A = a, J === null && (ed = null, Y = 0, Ci()), o;
	}
	function Yd() {
		for (; J !== null;) Qd(J);
	}
	function Xd(e, t) {
		var n = q;
		q |= 2;
		var r = Gd(), a = Kd();
		ed !== e || Y !== t ? (vd = null, _d = R() + 500, Hd(e, t)) : rd = ct(e, t);
		a: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var o = td;
					b: switch (X) {
						case 1:
							X = 0, td = null, ef(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Qa(o)) {
								X = 0, td = null, $d(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || ed !== e || (X = 7), Df(e);
							}, o.then(t, t);
							break a;
						case 3:
							X = 7;
							break a;
						case 4:
							X = 5;
							break a;
						case 7:
							Qa(o) ? (X = 0, td = null, $d(t)) : (X = 0, td = null, ef(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? Xm(s) : c.stateNode.complete) {
										X = 0, td = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, tf(u));
										}
										break b;
									}
							}
							X = 0, td = null, ef(e, t, o, 5);
							break;
						case 6:
							X = 0, td = null, ef(e, t, o, 6);
							break;
						case 8:
							Vd(), od = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Zd();
				break;
			} catch (t) {
				Ud(e, t);
			}
		while (1);
		return ga = ha = null, N.H = r, N.A = a, q = n, J === null ? (ed = null, Y = 0, Ci(), od) : 0;
	}
	function Zd() {
		for (; J !== null && !Be();) Qd(J);
	}
	function Qd(e) {
		var t = dl(e.alternate, e, ad);
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : J = t;
	}
	function $d(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Gc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Gc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				rs(t);
				var r = t;
				r === na && (H ? (la(r), r.tag === 5 && r.stateNode != null && (ra = r.stateNode)) : (la(r), H = !0));
			default: bl(n, t), t = J = Pi(t, ad), t = dl(n, t, ad);
		}
		e.memoizedProps = e.pendingProps, t === null ? tf(e) : J = t;
	}
	function ef(e, t, n, r) {
		ga = ha = null, rs(t), io = null, ao = 0;
		var i = t.return;
		try {
			if (Ac(e, i, t, n, Y)) {
				od = 1, Tc(e, Vi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			od = 1, Tc(e, Vi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : rd || Y & 536870912 ? e = !1 : (nd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ao.current, r !== null && r.tag === 13 && (r.flags |= 16384))), nf(t, e)) : tf(t);
	}
	function tf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				nf(t, nd);
				return;
			}
			e = t.return;
			var n = vl(t.alternate, t, ad);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		od === 0 && (od = 5);
	}
	function nf(e, t) {
		do {
			var n = yl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		od = 6, J = null;
	}
	function rf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			ff();
		while (bd !== 0);
		if (q & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === ed && (J = ed = null, Y = 0), Sd = t, xd = e, Cd = n, Td = a, Ed = r, af(e, t, n, s, c, l, f);
		}
	}
	function af(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (wd = s, s |= Si, mt(e, n, s, r, i, a), Od = null, (n & 335544064) === n ? (kd = Fa(e), r = 10262) : (kd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, bf(Ge, function() {
			return pf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = N.T, N.T = null, i = P.p, P.p = 2, a = q, q |= 4;
			try {
				pu(e, t, n);
			} finally {
				q = a, P.p = i, N.T = r;
			}
		}
		bd = 1, zl ? Dd = Np(o, e.containerInfo, kd, cf, lf, sf, uf, pf, of, null, null) : (cf(), lf(), uf());
	}
	function of(e) {
		if (bd !== 0) {
			var t = xd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function sf() {
		bd === 3 && (bd = 0, Pu(Sd, xd), bd = 4);
	}
	function cf() {
		if (bd === 1) {
			bd = 0;
			var e = xd, t = Sd, n = Cd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = N.T, N.T = null;
				var i = P.p;
				P.p = 2;
				var a = q;
				q |= 4;
				try {
					uu = du = !1, Au(t, e, n), n = lp;
					var o = Kr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Gr(s.ownerDocument.documentElement, s)) {
						if (c !== null && qr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Wr(s, h), v = Wr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					_h = !!cp, lp = cp = null;
				} finally {
					q = a, P.p = i, N.T = r;
				}
			}
			e.current = t, bd = 2;
		}
	}
	function lf() {
		if (bd === 2) {
			bd = 0;
			var e = xd, t = Sd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = q;
				q |= 4;
				try {
					hu(e, t.alternate, t);
				} finally {
					q = i, P.p = r, N.T = n;
				}
			}
			bd = 3;
		}
	}
	function uf() {
		if (bd === 4 || bd === 3) {
			bd = 0;
			var e = Dd;
			Dd = null, Ve();
			var t = xd, n = Sd, r = Cd, i = Ed, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? bd = 5 : (bd = 0, Sd = xd = null, df(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (yd = null), yt(r), n = n.stateNode, Ze && typeof Ze.onCommitFiberRoot == "function") try {
				Ze.onCommitFiberRoot(Xe, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = N.T, a = P.p, P.p = 2, N.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					N.T = n, P.p = a;
				}
			}
			if (i = Od, o = kd, kd = null, i !== null && (Od = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Cd & 3 && ff(), Df(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === jd ? Ad++ : (Ad = 0, jd = t) : (Ad = 0, jd = null), Of(0, !1);
		}
	}
	function df(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ma(t)));
	}
	function ff() {
		return Dd !== null && (Dd.skipTransition(), Dd = null), cf(), lf(), uf(), pf();
	}
	function pf() {
		if (bd !== 5) return !1;
		var e = xd, t = wd;
		wd = 0;
		var n = yt(Cd), r = N.T, a = P.p;
		try {
			P.p = 32 > n ? 32 : n, N.T = null, n = Td, Td = null;
			var o = xd, s = Cd;
			if (bd = 0, Sd = xd = null, Cd = 0, q & 6) throw Error(i(331));
			var c = q;
			if (q |= 4, Yu(o.current), Vu(o, o.current, s, n), q = c, Of(0, !1), Ze && typeof Ze.onPostCommitFiberRoot == "function") try {
				Ze.onPostCommitFiberRoot(Xe, o);
			} catch {}
			return !0;
		} finally {
			P.p = a, N.T = r, df(e, t);
		}
	}
	function mf(e, t, n) {
		t = Vi(n, t), t = Dc(e.stateNode, t, 2), e = _o(e, t, 2), e !== null && (pt(e, 2), Df(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) mf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				mf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yd === null || !yd.has(r))) {
					e = Vi(n, e), n = Oc(2), r = _o(t, n, 2), r !== null && (kc(n, r, t, e), pt(r, 2), Df(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (id = !0, i.add(n), e = gf.bind(null, e, t, n), t.then(e, e));
	}
	function gf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ed === e && (Y & n) === n && (od === 4 || od === 3 && (Y & 62914560) === Y && 300 > R() - hd ? q & 2 ? ld |= n : Hd(e, 0) : ld |= n, dd === Y && (dd = 0)), Df(e);
	}
	function _f(e, t) {
		t === 0 && (t = dt()), e = Ei(e, t), e !== null && (pt(e, t), Df(e));
	}
	function vf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), _f(e, n);
	}
	function yf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), _f(e, n);
	}
	function bf(e, t) {
		return Re(e, t);
	}
	var xf = null, Sf = null, Cf = !1, wf = !1, Tf = !1, Ef = 0;
	function Df(e) {
		e !== Sf && e.next === null && (Sf === null ? xf = Sf = e : Sf = Sf.next = e), wf = !0, Cf || (Cf = !0, Pf());
	}
	function Of(e, t) {
		if (!Tf && wf) {
			Tf = !0;
			do
				for (var n = !1, r = xf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - $e(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Nf(r, a));
						} else a = Y, a = st(r, r === ed ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || ct(r, a) || (n = !0, Nf(r, a));
					}
					r = r.next;
				}
			while (n);
			Tf = !1;
		}
	}
	function kf() {
		Af();
	}
	function Af() {
		wf = Cf = !1;
		var e = 0;
		Ef !== 0 && gp() && (e = Ef);
		for (var t = R(), n = null, r = xf; r !== null;) {
			var i = r.next, a = jf(r, t);
			a === 0 ? (r.next = null, n === null ? xf = i : n.next = i, i === null && (Sf = n)) : (n = r, (e !== 0 || a & 3) && (wf = !0)), r = i;
		}
		bd !== 0 && bd !== 5 || Of(e, !1), Ef !== 0 && (Ef = 0);
	}
	function jf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - $e(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ut(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = ed, n = Y, n = st(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ze(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ct(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && ze(r), yt(n)) {
				case 2:
				case 8:
					n = We;
					break;
				case 32:
					n = Ge;
					break;
				case 268435456:
					n = qe;
					break;
				default: n = Ge;
			}
			return r = Mf.bind(null, e), n = Re(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ze(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Mf(e, t) {
		if (bd !== 0 && bd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (ff() && e.callbackNode !== n) return null;
		var r = Y;
		return r = st(e, e === ed ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Id(e, r, t), jf(e, R()), e.callbackNode != null && e.callbackNode === n ? Mf.bind(null, e) : null);
	}
	function Nf(e, t) {
		if (ff()) return null;
		Id(e, t, !0);
	}
	function Pf() {
		xp(function() {
			q & 6 ? Re(Ue, kf) : Af();
		});
	}
	function Ff() {
		if (Ef === 0) {
			var e = Ra;
			e === 0 && (e = rt, rt <<= 1, !(rt & 261888) && (rt = 256)), Ef = e;
		}
		return Ef;
	}
	function If(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _n(e);
	}
	function Lf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = If((i[Ct] || null).action), o = r.submitter;
			o && (t = (t = o[Ct] || null) ? If(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Rn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Ef !== 0) {
								var e = new FormData(i, o);
								$s(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), $s(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Rf = 0; Rf < pi.length; Rf++) {
		var zf = pi[Rf];
		mi(zf.toLowerCase(), "on" + (zf[0].toUpperCase() + zf.slice(1)));
	}
	mi(ai, "onAnimationEnd"), mi(oi, "onAnimationIteration"), mi(si, "onAnimationStart"), mi("dblclick", "onDoubleClick"), mi("focusin", "onFocus"), mi("focusout", "onBlur"), mi(ci, "onTransitionRun"), mi(li, "onTransitionStart"), mi(ui, "onTransitionCancel"), mi(di, "onTransitionEnd"), Vt("onMouseEnter", ["mouseout", "mouseover"]), Vt("onMouseLeave", ["mouseout", "mouseover"]), Vt("onPointerEnter", ["pointerout", "pointerover"]), Vt("onPointerLeave", ["pointerout", "pointerover"]), Bt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Bt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Bt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Bt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Bt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Bt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Bf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bf));
	function Hf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						yi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						yi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Tt];
		n === void 0 && (n = t[Tt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Kf(t, e, 2, !1), n.add(r));
	}
	function Uf(e, t, n) {
		var r = 0;
		t && (r |= 4), Kf(n, e, r, t);
	}
	var Wf = "_reactListening" + Math.random().toString(36).slice(2);
	function Gf(e) {
		if (!e[Wf]) {
			e[Wf] = !0, Rt.forEach(function(t) {
				t !== "selectionchange" && (Vf.has(t) || Uf(t, !1, e), Uf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Wf] || (t[Wf] = !0, Uf("selectionchange", !1, t));
		}
	}
	function Kf(e, t, n, r) {
		switch (wh(t)) {
			case 2:
				var i = vh;
				break;
			case 8:
				i = yh;
				break;
			default: i = bh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Dn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function qf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Mt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		V(function() {
			var r = a, i = bn(n), s = [];
			a: {
				var c = fi.get(e);
				if (c !== void 0) {
					var l = Rn, u = e;
					switch (e) {
						case "keypress": if (Nn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = nr;
							break;
						case "focusin":
							u = "focus", l = qn;
							break;
						case "focusout":
							u = "blur", l = qn;
							break;
						case "beforeblur":
						case "afterblur":
							l = qn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Gn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Kn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ar;
							break;
						case ai:
						case oi:
						case si:
							l = Jn;
							break;
						case di:
							l = or;
							break;
						case "scroll":
						case "scrollend":
							l = Bn;
							break;
						case "wheel":
							l = sr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Yn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = rr;
							break;
						case "submit":
							l = ir;
							break;
						case "toggle":
						case "beforetoggle": l = cr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Tn(m, p), g != null && d.push(Jf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== yn && (u = n.relatedTarget || n.fromElement) && (Mt(u) || u[wt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Mt(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Gn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = rr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Pt(c), h = l == null ? u : Pt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Mt(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? ee(c, l, Xf) : null, c !== null && Zf(s, u, c, d, !1), l !== null && f !== null && Zf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? Pt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Or;
					else if (Sr(c)) {
						if (kr) _ = Rr;
						else {
							_ = Ir;
							var v = Fr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && mn(r.elementType) && (_ = Or) : _ = Lr;
					if (_ &&= _(e, r)) {
						Cr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Pt(r) : window, e) {
					case "focusin":
						(Sr(v) || v.contentEditable === "true") && (Yr = v, Xr = r, Zr = null);
						break;
					case "focusout":
						Zr = Xr = Yr = null;
						break;
					case "mousedown":
						Qr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Qr = !1, $r(s, n, i);
						break;
					case "selectionchange": if (Jr) break;
					case "keydown":
					case "keyup": $r(s, n, i);
				}
				var y;
				if (ur) b: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break b;
						case "compositionend":
							b = "onCompositionEnd";
							break b;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break b;
					}
					b = void 0;
				}
				else vr ? gr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (pr && n.locale !== "ko" && (vr || b !== "onCompositionStart" ? b === "onCompositionEnd" && vr && (y = Mn()) : (kn = i, An = "value" in kn ? kn.value : kn.textContent, vr = !0)), v = Yf(r, b), 0 < v.length && (b = new Xn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = _r(n), y !== null && (b.data = y)))), (y = fr ? yr(e, n) : br(e, n)) && (b = Yf(r, "onBeforeInput"), 0 < b.length && (v = new Xn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Lf(s, e, r, n, i);
			}
			Hf(s, t);
		});
	}
	function Jf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Yf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Tn(e, n), i != null && r.unshift(Jf(e, i, a)), i = Tn(e, t), i != null && r.push(Jf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Xf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Zf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Tn(n, a), l != null && o.unshift(Jf(n, l, c))) : i || (l = Tn(n, a), l != null && o.push(Jf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Qf = /\r\n?/g, $f = /\u0000|\uFFFD/g;
	function ep(e) {
		return (typeof e == "string" ? e : "" + e).replace(Qf, "\n").replace($f, "");
	}
	function tp(e, t) {
		return t = ep(t), ep(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || un(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && un(e, "" + r);
				else return;
				break;
			case "className":
				Jt(e, "class", r);
				break;
			case "tabIndex":
				Jt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Jt(e, n, r);
				break;
			case "style":
				pn(e, r, o);
				return;
			case "data": if (t !== "object") {
				Jt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = _n(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = _n(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = vn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = _n(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), qt(e, "popover", r);
				break;
			case "xlinkActuate":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Yt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				qt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = hn.get(n) || n, qt(e, n, r);
			else return;
		}
		B = !0;
	}
	function np(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				pn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") un(e, r);
				else if (typeof r == "number" || typeof r == "bigint") un(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = vn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!zt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Ct] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					B = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : qt(e, n, r);
				}
				return;
		}
		B = !0;
	}
	function rp(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				an(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && sn(e, !!r, n, !0) : sn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				ln(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: $(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Bf.length; r++) Q(Bf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (mn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && np(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var ip = {};
	function ap(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (B = !0), o = m;
							break;
						case "name":
							m !== f && (B = !0), a = m;
							break;
						case "checked":
							m !== f && (B = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (B = !0), d = m;
							break;
						case "value":
							m !== f && (B = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (B = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				rn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (B = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (B = !0), c = o;
						break;
					case "multiple": o !== l && (B = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? sn(e, !!n, n ? [] : "", !1) : sn(e, !!n, t, !0)) : sn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (B = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (B = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				cn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: $(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (B = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: $(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (mn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && np(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || np(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function op(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function sp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && op(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && op(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var cp = null, lp = null;
	function up(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function dp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function fp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function pp(e, t, n, r) {
		return n = up(n).createElement(e), n[z] = r, n[Ct] = t, rp(n, e, t), It(n), n;
	}
	function mp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var hp = null;
	function gp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== hp && (hp = e, !0) : (hp = null, !1);
	}
	var _p = typeof setTimeout == "function" ? setTimeout : void 0, vp = typeof clearTimeout == "function" ? clearTimeout : void 0, yp = typeof Promise == "function" ? Promise : void 0, bp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : _p, xp = typeof queueMicrotask == "function" ? queueMicrotask : yp === void 0 ? _p : function(e) {
		return yp.resolve(null).then(e).catch(Sp);
	};
	function Sp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Cp(e) {
		return e === "head";
	}
	function wp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Uh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") vm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, vm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[kt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && vm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Uh(t);
	}
	function Tp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Ep(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Dp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Op(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function kp(e) {
		return Op(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Ap(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Op(t, n, e);
	}
	function jp(e) {
		return e.documentElement.clientHeight;
	}
	function Mp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Np(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (jp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Zm(f), u > eh) {
									s.length = o;
									break;
								}
								f = new Promise(Mp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Pp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Pp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Pp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Pp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Fp(e) {
		return {
			name: e,
			group: new Pp("group", e),
			imagePair: new Pp("image-pair", e),
			old: new Pp("old", e),
			new: new Pp("new", e)
		};
	}
	function Ip(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Ip.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Vp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = zp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Lp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Lp(e, t, n, r) {
		return v(e).addEventListener(t, n, r), !1;
	}
	Ip.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Vp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = zp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Rp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Rp(e, t, n, r) {
		return v(e).removeEventListener(t, n, r), !1;
	}
	function zp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Bp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Vp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Bp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Bp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Ip.prototype.dispatchEvent = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return !0;
		t = v(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, zp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, zp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Ip.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Hp, e, void 0, void 0);
	};
	function Hp(e, t) {
		return e.tag !== 6 && (e = v(e), mm(e, t));
	}
	Ip.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Up, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Hp(t[n], e); n--);
	};
	function Up(e, t) {
		return t.push(e), !1;
	}
	Ip.prototype.blur = function() {
		var e = m(this._fragmentFiber);
		e !== null && (e = v(e), e = up(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
	};
	function Wp(e, t) {
		return e.tag !== 6 && (e = v(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Ip.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = v(e), t.observe(e)), !1;
	}
	Ip.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Kp, e, void 0, void 0);
			for (var n = t = 0; n < qp.length; n++) {
				var r = qp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : qp[t++] = r;
			}
			qp.length = t;
		}
	};
	function Kp(e, t) {
		return e.tag === 6 || (e = v(e), t.unobserve(e)), !1;
	}
	var qp = [], Jp = !1;
	function Yp(e, t, n) {
		qp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Jp || (Jp = !0, hm(function() {
			Jp = !1;
			var e = qp;
			qp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Ip.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Xp, e, void 0, void 0), e;
	};
	function Xp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = v(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Ip.prototype.getRootNode = function(e) {
		var t = m(this._fragmentFiber);
		return t === null ? this : v(t).getRootNode(e);
	}, Ip.prototype.compareDocumentPosition = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Up, n, void 0, void 0);
		var r = v(t);
		if (n.length === 0) {
			if (n = r, h(this._fragmentFiber)) {
				a: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break a;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = g(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = v(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = v(n[0]), i = v(n[n.length - 1]);
		var a = h(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Zp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Zp(e, t, n, r, i) {
		var a = Mt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) a: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break a;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			a: {
				for (a = t, t = m(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break a;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ee(n, a, C), t === null ? t = !1 : (f(t, !0, x, a, n), a = y, y = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ee(r, a, C), t === null ? t = !1 : (f(t, !0, S, a, r), a = y, b = y = null, t = a !== null)), t) : !1;
	}
	function Qp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Ip.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Up, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = g(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || m(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = v(r), Qp(e, n);
				return;
			}
			if (r = v(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = v(a), Qp(a, n)) : v(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function $p(e, t) {
		return e = v(e), em(e, t), !1;
	}
	function em(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, zp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < qp.length; i++) {
				var a = qp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (qp[r++] = a);
			}
			qp.length = r, n.observe(e);
		}), em(e, t));
	}
	function nm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, zp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Yp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function rm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					rm(n), jt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function im(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[kt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = um(e.nextSibling), e === null) break;
		}
		return null;
	}
	function am(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = um(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = um(e.nextSibling), e === null)) return null;
		return e;
	}
	function sm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function cm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function lm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function um(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var dm = null;
	function fm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return um(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function pm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function mm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function hm(e) {
		bp(function() {
			bp(function(t) {
				return e(t);
			});
		});
	}
	function gm(e, t, n) {
		switch (t = up(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function _m(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, ip, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vn && (e.onclick = null), jt(e);
	}
	function vm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		jt(e);
	}
	var ym = /* @__PURE__ */ new Map(), bm = /* @__PURE__ */ new Set();
	function xm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Sm = P.d;
	P.d = {
		f: Cm,
		r: wm,
		D: Dm,
		C: Om,
		L: km,
		m: Am,
		X: Mm,
		S: jm,
		M: Nm
	};
	function Cm() {
		var e = Sm.f(), t = Bd();
		return e || t;
	}
	function wm(e) {
		var t = Nt(e);
		t !== null && t.tag === 5 && t.type === "form" ? tc(t) : Sm.r(e);
	}
	var Tm = typeof document > "u" ? null : document;
	function Em(e, t, n) {
		var r = Tm;
		if (r && typeof t == "string" && t) {
			var i = nn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), bm.has(i) || (bm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), rp(t, "link", e), It(t), r.head.appendChild(t)));
		}
	}
	function Dm(e) {
		Sm.D(e), Em("dns-prefetch", e, null);
	}
	function Om(e, t) {
		Sm.C(e, t), Em("preconnect", e, t);
	}
	function km(e, t, n) {
		Sm.L(e, t, n);
		var r = Tm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + nn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + nn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + nn(n.imageSizes) + "\"]")) : i += "[href=\"" + nn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Fm(e);
					break;
				case "script": a = zm(e);
			}
			if (!(ym.has(a) || (e = w({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), ym.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Im(a)) || t === "script" && r.querySelector(Bm(a))))) {
				var o = r.createElement("link");
				rp(o, "link", e), t === "style" && (o[At] = !0, o.onload = o.onerror = function() {
					Lt(o);
				}), It(o), r.head.appendChild(o);
			}
		}
	}
	function Am(e, t) {
		Sm.m(e, t);
		var n = Tm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + nn(r) + "\"][href=\"" + nn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = zm(e);
			}
			if (!ym.has(a) && (e = w({
				rel: "modulepreload",
				href: e
			}, t), ym.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Bm(a))) return;
				}
				r = n.createElement("link"), rp(r, "link", e), It(r), n.head.appendChild(r);
			}
		}
	}
	function jm(e, t, n) {
		Sm.S(e, t, n);
		var r = Tm;
		if (r && e) {
			var i = Ft(r).hoistableStyles, a = Fm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Im(a))) s.loading = 5;
				else {
					e = w({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = ym.get(a)) && Um(e, n);
					var c = o = r.createElement("link");
					It(c), rp(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Hm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Mm(e, t) {
		Sm.X(e, t);
		var n = Tm;
		if (n && e) {
			var r = Ft(n).hoistableScripts, i = zm(e), a = r.get(i);
			a || (a = n.querySelector(Bm(i)), a || (e = w({
				src: e,
				async: !0
			}, t), (t = ym.get(i)) && Wm(e, t), a = n.createElement("script"), It(a), rp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t) {
		Sm.M(e, t);
		var n = Tm;
		if (n && e) {
			var r = Ft(n).hoistableScripts, i = zm(e), a = r.get(i);
			a || (a = n.querySelector(Bm(i)), a || (e = w({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = ym.get(i)) && Wm(e, t), a = n.createElement("script"), It(a), rp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Pm(e, t, n, r) {
		var a = (a = Te.current) ? xm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Fm(n.href), t = Ft(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Fm(n.href);
					var o = Ft(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Im(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = ym.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, ym.set(e, o)), Rm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = zm(n), t = Ft(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Fm(e) {
		return "href=\"" + nn(e) + "\"";
	}
	function Im(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Lm(e) {
		return w({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Rm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[At]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[At] = !0, t.onload = t.onerror = Lt.bind(null, t), rp(t, "link", n), It(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function zm(e) {
		return "[src=\"" + nn(e) + "\"]";
	}
	function Bm(e) {
		return "script[async]" + e;
	}
	function Vm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + nn(n.href) + "\"]");
				if (r) return t.instance = r, It(r), r;
				var a = w({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), It(r), rp(r, "style", a), Hm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Fm(n.href);
				var o = e.querySelector(Im(a));
				if (o) return t.state.loading |= 4, t.instance = o, It(o), o;
				r = Lm(n), (a = ym.get(a)) && Um(r, a), o = (e.ownerDocument || e).createElement("link"), It(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), rp(o, "link", r), t.state.loading |= 4, Hm(o, n.precedence, e), t.instance = o;
			case "script": return o = zm(n.src), (a = e.querySelector(Bm(o))) ? (t.instance = a, It(a), a) : (r = n, (a = ym.get(o)) && (r = w({}, n), Wm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), It(a), rp(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Hm(r, n.precedence, e));
		return t.instance;
	}
	function Hm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Wm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Gm = null;
	function Km(e, t, n) {
		if (Gm === null) {
			var r = /* @__PURE__ */ new Map(), i = Gm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Gm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[kt] || a[z] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function qm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Jm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Ym(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Xm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Zm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Qm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Zm(t), e.suspenseyImages.push(t)), e = ih.bind(e), t.decode().then(e, e));
	}
	function $m(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Fm(r.href), a = t.querySelector(Im(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = rh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, It(a);
					return;
				}
				a = t.ownerDocument || t, r = Lm(r), (i = ym.get(i)) && Um(r, i), a = a.createElement("link"), It(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), rp(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = rh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var eh = 0;
	function th(e, t) {
		return e.stylesheets && e.count === 0 && oh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && oh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && eh === 0 && (eh = 62500 * sp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && oh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > eh ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function nh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) oh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function rh() {
		this.count--, nh(this);
	}
	function ih() {
		this.imgCount--, nh(this);
	}
	var ah = null;
	function oh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ah = /* @__PURE__ */ new Map(), t.forEach(sh, e), ah = null, rh.call(e));
	}
	function sh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ah.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ah.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = rh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var ch = {
		$$typeof: A,
		Provider: null,
		Consumer: null,
		_currentValue: ve,
		_currentValue2: ve,
		_threadCount: 0
	};
	function lh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ft(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ft(0), this.hiddenUpdates = ft(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function uh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new lh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ji(3, null, null, t), e.current = a, a.stateNode = e, t = ja(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, mo(a), e;
	}
	function dh(e) {
		return e ? (e = ki, e) : ki;
	}
	function fh(e, t, n, r, i, a) {
		i = dh(i), r.context === null ? r.context = i : r.pendingContext = i, r = go(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = _o(e, r, t), n !== null && (Fd(n, e, t), vo(n, e, t));
	}
	function ph(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function mh(e, t) {
		ph(e, t), (e = e.alternate) && ph(e, t);
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ei(e, 67108864);
			t !== null && Fd(t, e, 67108864), mh(e, 67108864);
		}
	}
	function gh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Md();
			t = vt(t);
			var n = Ei(e, t);
			n !== null && Fd(n, e, t), mh(e, t);
		}
	}
	var _h = !0;
	function vh(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 2, bh(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function yh(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 8, bh(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function bh(e, t, n, r) {
		if (_h) {
			var i = xh(r);
			if (i === null) qf(e, t, r, Sh, n), Nh(e, r);
			else if (Fh(i, e, t, n, r)) r.stopPropagation();
			else if (Nh(e, r), t & 4 && -1 < Mh.indexOf(e)) {
				for (; i !== null;) {
					var a = Nt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ot(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - $e(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Df(a), !(q & 6) && (_d = R() + 500, Of(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ei(a, 2), s !== null && Fd(s, a, 2), Bd(), mh(a, 2);
					}
					if (a = xh(r), a === null && qf(e, t, r, Sh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else qf(e, t, r, null, n);
		}
	}
	function xh(e) {
		return e = bn(e), Ch(e);
	}
	var Sh = null;
	function Ch(e) {
		if (Sh = null, e = Mt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Sh = e, null;
	}
	function wh(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (He()) {
				case Ue: return 2;
				case We: return 8;
				case Ge:
				case Ke: return 32;
				case qe: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Th = !1, Eh = null, Dh = null, Oh = null, kh = /* @__PURE__ */ new Map(), Ah = /* @__PURE__ */ new Map(), jh = [], Mh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Nh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Eh = null;
				break;
			case "dragenter":
			case "dragleave":
				Dh = null;
				break;
			case "mouseover":
			case "mouseout":
				Oh = null;
				break;
			case "pointerover":
			case "pointerout":
				kh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Ah.delete(t.pointerId);
		}
	}
	function Ph(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Nt(t), t !== null && hh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Fh(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Eh = Ph(Eh, e, t, n, r, i), !0;
			case "dragenter": return Dh = Ph(Dh, e, t, n, r, i), !0;
			case "mouseover": return Oh = Ph(Oh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return kh.set(a, Ph(kh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Ah.set(a, Ph(Ah.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ih(e) {
		var t = Mt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, xt(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, xt(e.priority, function() {
							gh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Lh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = xh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				yn = r, n.target.dispatchEvent(r), yn = null;
			} else return t = Nt(n), t !== null && hh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Rh(e, t, n) {
		Lh(e) && n.delete(t);
	}
	function zh() {
		Th = !1, Eh !== null && Lh(Eh) && (Eh = null), Dh !== null && Lh(Dh) && (Dh = null), Oh !== null && Lh(Oh) && (Oh = null), kh.forEach(Rh), Ah.forEach(Rh);
	}
	function Bh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Th || (Th = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, zh)));
	}
	var Vh = null;
	function Hh(e) {
		Vh !== e && (Vh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Vh === e && (Vh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Ch(r || n) === null) continue;
					break;
				}
				var a = Nt(n);
				a !== null && (e.splice(t, 3), t -= 3, $s(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Uh(e) {
		function t(t) {
			return Bh(t, e);
		}
		Eh !== null && Bh(Eh, e), Dh !== null && Bh(Dh, e), Oh !== null && Bh(Oh, e), kh.forEach(t), Ah.forEach(t);
		for (var n = 0; n < jh.length; n++) {
			var r = jh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < jh.length && (n = jh[0], n.blockedOn === null);) Ih(n), n.blockedOn === null && jh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Ct] || null;
			if (typeof a == "function") o || Hh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Ct] || null) s = o.formAction;
					else if (Ch(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Hh(n);
			}
		}
	}
	function Wh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Gh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.render = Gh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		fh(n, Md(), e, t, null, null);
	}, Kh.prototype.unmount = Gh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			fh(e.current, 2, null, e, null, null), Bd(), t[wt] = null;
		}
	};
	function Kh(e) {
		this._internalRoot = e;
	}
	Kh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = bt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < jh.length && t !== 0 && t < jh[n].priority; n++);
			jh.splice(n, 0, e), n === 0 && Ih(e);
		}
	};
	var qh = n.version;
	if (qh !== "19.3.1") throw Error(i(527, qh, "19.3.1"));
	P.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Jh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: N,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Yh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Yh.isDisabled && Yh.supportsFiber) try {
			Xe = Yh.inject(Jh), Ze = Yh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Sc, s = Cc, c = wc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = uh(e, 1, !1, null, null, n, r, null, o, s, c, Wh), e[wt] = t.current, Gf(e), new Gh(t);
	};
})), pe = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = fe();
})))(), me = (e, t) => e.closesAt == null ? "Ride offer" : e.kind === "ride" ? Math.max(0, Math.ceil((e.closesAt - t) / 6e4)) + " min" : "Until " + new Date(e.closesAt).toLocaleTimeString([], {
	hour: "numeric",
	minute: "2-digit"
});
function he() {
	let e = (0, _.c)(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, M.jsx)("span", {
		className: "ride-turntable",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "ride-car",
			children: [
				/* @__PURE__ */ (0, M.jsx)("i", { className: "ride-body" }),
				/* @__PURE__ */ (0, M.jsx)("i", { className: "ride-roof" }),
				[
					0,
					1,
					2,
					3
				].map(ge)
			]
		})
	}), e[0] = t) : t = e[0], t;
}
function ge(e) {
	return /* @__PURE__ */ (0, M.jsx)("b", { className: "ride-wheel wheel-" + e }, e);
}
function _e(e) {
	let t = (0, _.c)(20), { point: n, x: r, y: i, onSelect: a, now: o, index: s, total: c } = e, l = s === void 0 ? 0 : s, u = c === void 0 ? 1 : c, d;
	t[0] !== r || t[1] !== i ? (d = {
		left: r,
		top: i
	}, t[0] = r, t[1] = i, t[2] = d) : d = t[2];
	let f = (l - (u - 1) / 2) * 46 + "px", p;
	t[3] === f ? p = t[4] : (p = { "--night-offset": f }, t[3] = f, t[4] = p);
	let m = p, h;
	t[5] !== o || t[6] !== n ? (h = n.kind === "ride" ? /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
		/* @__PURE__ */ (0, M.jsx)("span", {
			className: "ride-remaining",
			"aria-label": n.remaining + " seats available",
			children: n.remaining
		}),
		/* @__PURE__ */ (0, M.jsx)(he, {}),
		n.faces.length > 0 && /* @__PURE__ */ (0, M.jsx)("span", {
			className: "ride-faces",
			children: n.faces.slice(0, 4).map(N)
		}),
		/* @__PURE__ */ (0, M.jsx)("small", { children: me(n, o) })
	] }) : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [/* @__PURE__ */ (0, M.jsx)("span", {
		className: "night-beam",
		"aria-hidden": "true"
	}), /* @__PURE__ */ (0, M.jsx)("b", {
		"aria-hidden": "true",
		children: "A"
	})] }), t[5] = o, t[6] = n, t[7] = h) : h = t[7];
	let g;
	t[8] !== a || t[9] !== n.glow || t[10] !== n.kind || t[11] !== n.title || t[12] !== m || t[13] !== h ? (g = /* @__PURE__ */ (0, M.jsx)("button", {
		type: "button",
		className: "live-night-marker",
		"data-kind": n.kind,
		"data-glow": n.glow,
		style: m,
		onClick: a,
		"aria-label": n.title,
		children: h
	}), t[8] = a, t[9] = n.glow, t[10] = n.kind, t[11] = n.title, t[12] = m, t[13] = h, t[14] = g) : g = t[14];
	let v;
	return t[15] !== n.lat || t[16] !== n.lng || t[17] !== d || t[18] !== g ? (v = /* @__PURE__ */ (0, M.jsx)("div", {
		className: "live-night-anchor",
		"data-map-waypoint": !0,
		"data-lng": n.lng,
		"data-lat": n.lat,
		style: d,
		children: g
	}), t[15] = n.lat, t[16] = n.lng, t[17] = d, t[18] = g, t[19] = v) : v = t[19], v;
}
function N(e) {
	return /* @__PURE__ */ (0, M.jsx)("span", {
		title: e.username,
		children: e.photoUrl ? /* @__PURE__ */ (0, M.jsx)("img", {
			src: e.photoUrl,
			alt: e.username
		}) : e.username.slice(0, 1)
	}, e.username);
}
// src/social/assets.ts
var P = "./".replace(/\/?$/, "/");
function ve(e) {
	if (!e.startsWith("/") || e.startsWith("//") || e.includes("..") || /[?#]/.test(e)) throw Error("Use a same-origin release asset base.");
	P = e.replace(/\/?$/, "/");
}
function ye(e) {
	if (e.includes("..") || /[?#]/.test(e)) throw Error("Invalid demo asset path.");
	if (e.startsWith("/map-assets/")) return e;
	let t = e.replace(/^\//, "");
	if (!t.startsWith("social/")) throw Error("Use a social release asset path.");
	return P + t;
}
// src/social/zaydark-map-demos.ts
var be = [];
function xe(e, t) {
	be.splice(0, be.length, ...structuredClone(e)), t && ye(t);
}
// src/map/source-scene/bridge-elevation.js
function Se(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let t = 0; t < e.length; t++) {
		if (r.has(t)) continue;
		let i = [], a = [t];
		r.add(t);
		for (let t = 0; t < a.length; t++) {
			let n = a[t];
			i.push(n);
			for (let t of e[n].edges) {
				let e = t.a === n ? t.b : t.a;
				r.has(e) || (r.add(e), a.push(e));
			}
		}
		let o = i.filter((t) => e[t].edges.length <= 1);
		o.length || o.push(t);
		let s = new Set(o);
		for (let t of o) e[t].baseline = n(e[t].coordinate) ?? 0;
		let c = o.reduce((t, n) => t + e[n].baseline, 0) / o.length, l = i.filter((e) => !s.has(e)), u = new Map(l.map((e, t) => [e, t])), d = l.length, f = new Float64Array(d).fill(c), p = new Float64Array(d), m = new Float64Array(d), h = l.map(() => []);
		for (let t = 0; t < d; t++) for (let n of e[l[t]].edges) {
			let r = n.a === l[t] ? n.b : n.a, i = 1 / n.length;
			m[t] += i, s.has(r) ? p[t] += i * e[r].baseline : h[t].push([u.get(r), i]);
		}
		let g = (e) => Float64Array.from(e, (t, n) => m[n] * t - h[n].reduce((t, [n, r]) => t + r * e[n], 0)), _ = (e, t) => e.reduce((e, n, r) => e + n * t[r], 0), v = g(f), y = Float64Array.from(p, (e, t) => e - v[t]), b = y.slice(), x = _(y, y);
		for (let e = 0; e < d * 2 && x > 1e-16; e++) {
			let e = g(b), t = _(b, e);
			if (t <= 0) break;
			let n = x / t;
			for (let t = 0; t < d; t++) f[t] += n * b[t], y[t] -= n * e[t];
			let r = _(y, y), i = r / x;
			for (let e = 0; e < d; e++) b[e] = y[e] + i * b[e];
			x = r;
		}
		for (let t = 0; t < d; t++) e[l[t]].baseline = f[t];
	}
	return e;
}
// src/map/source-scene/bridge-roads.js
var F = {
	motorway: 9,
	trunk: 9,
	primary: 8,
	secondary: 7,
	tertiary: 6,
	minor: 5,
	service: 3.5,
	path: 1.2,
	rail: 1.4
};
[...Object.entries(F).flat()];
var Ce = 512 * 2 ** 14 / (40075016.686 * Math.cos(45.53 * Math.PI / 180));
Ce / 64, Ce * 256;
function we(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Map(), a = [], o = (e, t) => `${e},${t}`;
	function s(e, n) {
		let [a, s] = t(e), c = Math.floor(a / 32), l = Math.floor(s / 32);
		for (let e = -1; e <= 1; e++) for (let t = -1; t <= 1; t++) for (let u of i.get(o(c + e, l + t)) || []) if (r[u].layer === n && Math.hypot(r[u].x - a, r[u].y - s) < .6) return u;
		let u = r.length;
		r.push({
			x: a,
			y: s,
			coordinate: e,
			layer: n,
			edges: [],
			distance: Infinity
		});
		let d = o(c, l);
		return i.has(d) || i.set(d, []), i.get(d).push(u), u;
	}
	for (let t of e) {
		let { geometry: e, properties: n } = t;
		if (n.brunnel !== "bridge" || ["rail", "path"].includes(n.class)) continue;
		let r = e.type === "LineString" ? [e.coordinates] : e.type === "MultiLineString" ? e.coordinates : [], i = F[n.class] || 5, o = Number.isFinite(Number(n.layer)) ? Number(n.layer) : 1;
		for (let e of r) {
			let t = e.map((e) => s(e, o));
			for (let e = 1; e < t.length; e++) t[e - 1] !== t[e] && a.push({
				a: t[e - 1],
				b: t[e],
				width: i,
				layer: o,
				roadClass: n.class,
				ramp: n.ramp === 1
			});
		}
	}
	let c = [], l = /* @__PURE__ */ new Map();
	for (let e of a) {
		let t = r[e.a], n = r[e.b], a = n.x - t.x, s = n.y - t.y, u = a * a + s * s, d = [{
			id: e.a,
			t: 0
		}, {
			id: e.b,
			t: 1
		}];
		for (let c = Math.floor((Math.min(t.x, n.x) - .6) / 32); c <= Math.floor((Math.max(t.x, n.x) + .6) / 32); c++) for (let l = Math.floor((Math.min(t.y, n.y) - .6) / 32); l <= Math.floor((Math.max(t.y, n.y) + .6) / 32); l++) for (let n of i.get(o(c, l)) || []) {
			if (n === e.a || n === e.b) continue;
			let i = r[n];
			if (i.layer !== e.layer) continue;
			let o = ((i.x - t.x) * a + (i.y - t.y) * s) / u;
			o > 0 && o < 1 && Math.abs((i.x - t.x) * s - (i.y - t.y) * a) / Math.sqrt(u) < .6 && d.push({
				id: n,
				t: o
			});
		}
		d.sort((e, t) => e.t - t.t);
		for (let t = 1; t < d.length; t++) {
			let n = d[t - 1].id, i = d[t].id, a = `${Math.min(n, i)}:${Math.max(n, i)}`;
			if (l.has(a)) {
				l.get(a).width = Math.max(l.get(a).width, e.width);
				continue;
			}
			let o = {
				a: n,
				b: i,
				width: e.width,
				layer: e.layer,
				roadClass: e.roadClass,
				ramp: e.ramp,
				length: Math.hypot(r[n].x - r[i].x, r[n].y - r[i].y)
			};
			o.length < .05 || (l.set(a, o), c.push(o), r[n].edges.push(o), r[i].edges.push(o));
		}
	}
	let u = r.map((e, t) => t), d = (e) => {
		for (; u[e] !== e;) e = u[e];
		return e;
	}, f = (e, t) => {
		let n = r[t.a === e ? t.b : t.a], i = r[e], a = Math.hypot(n.x - i.x, n.y - i.y) || 1;
		return [(n.x - i.x) / a, (n.y - i.y) / a];
	};
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (!t.edges.length) continue;
		let n = Math.floor(t.x / 32), a = Math.floor(t.y / 32);
		for (let s = -1; s <= 1; s++) for (let c = -1; c <= 1; c++) for (let l of i.get(o(n + s, a + c)) ?? []) {
			let n = r[l];
			if (e === l || t.layer === n.layer || Math.hypot(t.x - n.x, t.y - n.y) > .15) continue;
			let i = t.edges.length === 1 && t.edges[0].ramp, a = (t.edges.length === 1 || n.edges.length === 1) && t.edges.some((t) => n.edges.some((n) => {
				if (t.roadClass !== n.roadClass) return !1;
				let r = f(e, t), i = f(l, n);
				return r[0] * i[0] + r[1] * i[1] < -.82;
			}));
			if (i || a) {
				u[d(e)] = d(l);
				break;
			}
		}
	}
	let p = /* @__PURE__ */ new Map(), m = [];
	r.forEach((e, t) => {
		let n = d(t);
		p.has(n) || (p.set(n, m.length), m.push({
			...r[n],
			edges: []
		}));
		let i = m[p.get(n)];
		i.layer = Math.max(i.layer, e.layer);
	});
	for (let e of c) e.a = p.get(d(e.a)), e.b = p.get(d(e.b)), m[e.a].edges.push(e), m[e.b].edges.push(e);
	r = m;
	let h = r.filter((e) => e.edges.length === 1);
	h.forEach((e) => {
		e.distance = 0;
	});
	for (let e = 0; e < h.length; e++) {
		let t = h[e];
		for (let e of t.edges) {
			let n = r[e.a] === t ? r[e.b] : r[e.a], i = t.distance + e.length;
			i < n.distance && i < 160 && (n.distance = i, h.push(n));
		}
	}
	return n && Se(r, c, n), {
		nodes: r,
		edges: c
	};
}
function Te(e, t = !1, n = 1) {
	let r = Math.min(1, e / 150);
	return (t ? .6 : .05) + ((t ? 21 : 16) + Math.max(0, n - 1) * 6) * r * r * (3 - 2 * r);
}
function Ee(e, t = !1) {
	let { nodes: n, edges: r } = e, i = [], a = (e, t, n, r, a, o, s) => {
		i.push(...e, r, a, ...t, r, o, ...n, r, s);
	};
	function o(e, t, r) {
		let i = n[e.a] === t ? n[e.b] : n[e.a], a = (i.x - t.x) / e.length, o = (i.y - t.y) / e.length, s = -o, c = a, l = e.width / 2;
		if (t.edges.length === 2) {
			let r = t.edges.find((t) => t !== e), i = n[r.a] === t ? n[r.b] : n[r.a], u = (t.x - i.x) / r.length, d = (t.y - i.y) / r.length, f = s - d, p = c + u, m = Math.hypot(f, p);
			m > .1 && (s = f / m, c = p / m, l = (e.width + r.width) / 4 / Math.max(.65, s * -o + c * a));
		}
		return [[
			t.x + s * l,
			t.y + c * l,
			r
		], [
			t.x - s * l,
			t.y - c * l,
			r
		]];
	}
	for (let e of r) {
		let r = n[e.a], i = n[e.b], s = Math.max(1, Math.ceil(e.length / 8)), c = o(e, r, 0), l = o(e, i, 0).reverse(), u;
		for (let n = 0; n <= s; n++) {
			let o = n / s, d = Te(Math.min(r.distance + e.length * o, i.distance + e.length * (1 - o)), t, r.layer * (1 - o) + i.layer * o) + (r.baseline ?? 0) * (1 - o) + (i.baseline ?? 0) * o, f = c.map((e, t) => [
				e[0] + (l[t][0] - e[0]) * o,
				e[1] + (l[t][1] - e[1]) * o,
				d
			]);
			if (u) {
				let [e, t] = u, [n, r] = f;
				a(e, t, n, 1, -1, 1, -1), a(t, r, n, 1, 1, 1, -1);
				for (let [i, o] of [[e, n], [r, t]]) {
					let e = [
						i[0],
						i[1],
						Math.max(.02, i[2] - 1)
					], t = [
						o[0],
						o[1],
						Math.max(.02, o[2] - 1)
					];
					a(i, e, o, .67, 0, 0, 0), a(e, t, o, .67, 0, 0, 0);
				}
			}
			u = f;
		}
	}
	return new Float32Array(i);
}
function De(e, t = () => 0, n = !1) {
	let r = e.MercatorCoordinate.fromLngLat([-122.67, 45.53]), i = r.meterInMercatorCoordinateUnits(), a = (t) => {
		let n = e.MercatorCoordinate.fromLngLat(t);
		return [(n.x - r.x) / i, (n.y - r.y) / i];
	};
	return {
		id: "bridge-decks",
		type: "custom",
		renderingMode: "3d",
		dirty: !1,
		count: 0,
		signature: "",
		update(r) {
			let o = JSON.stringify(r.map((e) => [
				e.properties.class,
				e.properties.layer,
				e.geometry.coordinates
			]));
			if (o === this.signature) return;
			this.signature = o;
			let s = (n) => t(n) * e.MercatorCoordinate.fromLngLat(n).meterInMercatorCoordinateUnits() / i;
			this.vertices = Ee(we(r, a, s), n), this.dirty = !0;
		},
		onAdd(e, t) {
			this.map = e;
			let r = (e, n) => {
				let r = t.createShader(e);
				if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) throw Error(t.getShaderInfoLog(r));
				return r;
			}, i = r(t.VERTEX_SHADER, "#version 300 es\n        in vec3 a_position; in float a_shade; in float a_edge;\n        uniform mat4 u_matrix; out float v_shade; out float v_edge;\n        void main(){gl_Position=u_matrix*vec4(a_position,1.0);v_shade=a_shade;v_edge=a_edge;}"), a = r(t.FRAGMENT_SHADER, n ? "#version 300 es\n        precision highp float; in float v_shade; in float v_edge; out vec4 color;\n        void main(){float aa=max(fwidth(v_edge),0.001);float alpha=1.0-smoothstep(1.0-aa,1.0,abs(v_edge));\n        vec3 base=vec3(60.0,85.0,101.0)/255.0*v_shade;\n        float rim=smoothstep(0.62,0.94,abs(v_edge));\n        base+=vec3(0.10,0.17,0.20)*rim*v_shade;\n        color=vec4(base*alpha,alpha);}" : "#version 300 es\n        precision highp float; in float v_shade; in float v_edge; out vec4 color;\n        void main(){float aa=max(fwidth(v_edge),0.001);float alpha=1.0-smoothstep(1.0-aa,1.0,abs(v_edge));\n        color=vec4(vec3(49.0,68.0,81.0)/255.0*v_shade*alpha,alpha);}");
			if (this.program = t.createProgram(), t.attachShader(this.program, i), t.attachShader(this.program, a), t.linkProgram(this.program), t.deleteShader(i), t.deleteShader(a), !t.getProgramParameter(this.program, t.LINK_STATUS)) throw Error(t.getProgramInfoLog(this.program));
			this.matrix = t.getUniformLocation(this.program, "u_matrix"), this.buffer = t.createBuffer(), this.vao = t.createVertexArray(), t.bindVertexArray(this.vao), t.bindBuffer(t.ARRAY_BUFFER, this.buffer);
			for (let [e, n, r] of [
				[
					"a_position",
					3,
					0
				],
				[
					"a_shade",
					1,
					12
				],
				[
					"a_edge",
					1,
					16
				]
			]) {
				let i = t.getAttribLocation(this.program, e);
				t.enableVertexAttribArray(i), t.vertexAttribPointer(i, n, t.FLOAT, !1, 20, r);
			}
			t.bindVertexArray(null);
		},
		render(e, t) {
			if (this.dirty &&= (e.bindBuffer(e.ARRAY_BUFFER, this.buffer), e.bufferData(e.ARRAY_BUFFER, this.vertices, e.STATIC_DRAW), this.count = this.vertices.length / 5, this.vertices = null, !1), !this.count) return;
			let n = t.defaultProjectionData.mainMatrix, a = /* @__PURE__ */ new Float32Array(16);
			for (let e = 0; e < 4; e++) a[e] = n[e] * i, a[4 + e] = n[4 + e] * i, a[8 + e] = n[8 + e] * i, a[12 + e] = n[e] * r.x + n[4 + e] * r.y + n[12 + e];
			e.useProgram(this.program), e.bindVertexArray(this.vao), e.uniformMatrix4fv(this.matrix, !1, a), e.disable(e.CULL_FACE), e.drawArrays(e.TRIANGLES, 0, this.count), e.bindVertexArray(null);
		},
		onRemove(e, t) {
			t.deleteBuffer(this.buffer), t.deleteVertexArray(this.vao), t.deleteProgram(this.program), this.vertices = null, this.signature = "";
		}
	};
}
// src/map/source-scene/ground-light-pools.js
function Oe(e, t, n = () => 0) {
	let r = [], i = [
		[-1, -1],
		[1, -1],
		[-1, 1],
		[-1, 1],
		[1, -1],
		[1, 1]
	];
	for (let a of e) {
		let { x: e, y: o, unitsPerMeter: s = 1 } = t(a.coordinates), c = a.radiusMeters * s, l = Math.cos(a.angle), u = Math.sin(a.angle);
		for (let [t, a] of i) {
			let i = e + (t * l - a * u) * c, d = o + (t * u + a * l) * c;
			r.push(i, d, n(i, d) + .06 * s, t, a);
		}
	}
	return new Float32Array(r);
}
function ke(e, t = () => 0) {
	let n = e.MercatorCoordinate.fromLngLat([-122.67, 45.53]), r = n.meterInMercatorCoordinateUnits(), i = (t) => {
		let i = e.MercatorCoordinate.fromLngLat(t);
		return {
			x: (i.x - n.x) / r,
			y: (i.y - n.y) / r,
			unitsPerMeter: i.meterInMercatorCoordinateUnits() / r
		};
	}, a = (i, a) => {
		let o = new e.MercatorCoordinate(n.x + i * r, n.y + a * r).toLngLat();
		return t(o) * e.MercatorCoordinate.fromLngLat(o).meterInMercatorCoordinateUnits() / r;
	};
	return {
		id: "intersection-ground-lights",
		type: "custom",
		renderingMode: "3d",
		count: 0,
		signature: "",
		invalidate() {
			this.signature = "";
		},
		update(e) {
			let t = JSON.stringify(e.map(({ key: e, radiusMeters: t, angle: n }) => [
				e,
				t,
				n
			]));
			t !== this.signature && (this.signature = t, this.vertices = Oe(e, i, a), this.map?.triggerRepaint());
		},
		onAdd(e, t) {
			this.map = e;
			let n = (e, n) => {
				let r = t.createShader(e);
				if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) throw Error(t.getShaderInfoLog(r));
				return r;
			}, r = n(t.VERTEX_SHADER, "#version 300 es\n        in vec3 a_position; in vec2 a_uv;\n        uniform mat4 u_matrix; out vec2 v_uv;\n        void main(){gl_Position=u_matrix*vec4(a_position,1.);v_uv=a_uv;}"), i = n(t.FRAGMENT_SHADER, "#version 300 es\n        precision highp float; in vec2 v_uv; out vec4 color;\n        void main(){\n          float r=length(v_uv);\n          if(r>=1.)discard;\n          float falloff=1.-smoothstep(.08,1.,r);\n          float alpha=.18*falloff*falloff;\n          vec3 magenta=vec3(.64,.36,.53),rose=vec3(.72,.53,.47),gold=vec3(.78,.71,.49);\n          float t=smoothstep(-.75,.75,v_uv.x);\n          vec3 tint=mix(magenta,rose,smoothstep(0.,.5,t));\n          tint=mix(tint,gold,smoothstep(.5,1.,t));\n          color=vec4(tint*alpha,alpha);\n        }");
			if (this.program = t.createProgram(), t.attachShader(this.program, r), t.attachShader(this.program, i), t.linkProgram(this.program), t.deleteShader(r), t.deleteShader(i), !t.getProgramParameter(this.program, t.LINK_STATUS)) throw Error(t.getProgramInfoLog(this.program));
			this.matrix = t.getUniformLocation(this.program, "u_matrix"), this.buffer = t.createBuffer(), this.vao = t.createVertexArray(), t.bindVertexArray(this.vao), t.bindBuffer(t.ARRAY_BUFFER, this.buffer);
			for (let [e, n, r] of [[
				"a_position",
				3,
				0
			], [
				"a_uv",
				2,
				12
			]]) {
				let i = t.getAttribLocation(this.program, e);
				t.enableVertexAttribArray(i), t.vertexAttribPointer(i, n, t.FLOAT, !1, 20, r);
			}
			t.bindVertexArray(null);
		},
		render(e, t) {
			if (this.vertices &&= (e.bindBuffer(e.ARRAY_BUFFER, this.buffer), e.bufferData(e.ARRAY_BUFFER, this.vertices, e.STATIC_DRAW), this.count = this.vertices.length / 5, null), !this.count) return;
			let i = t.defaultProjectionData.mainMatrix, a = /* @__PURE__ */ new Float32Array(16);
			for (let e = 0; e < 4; e++) a[e] = i[e] * r, a[4 + e] = i[4 + e] * r, a[8 + e] = i[8 + e] * r, a[12 + e] = i[e] * n.x + i[4 + e] * n.y + i[12 + e];
			e.useProgram(this.program), e.bindVertexArray(this.vao), e.uniformMatrix4fv(this.matrix, !1, a);
			let o = e.getParameter(e.DEPTH_WRITEMASK), s = e.isEnabled(e.CULL_FACE);
			e.depthMask(!1), e.disable(e.CULL_FACE), e.drawArrays(e.TRIANGLES, 0, this.count), e.depthMask(o), s && e.enable(e.CULL_FACE), e.bindVertexArray(null);
		},
		onRemove(e, t) {
			t.deleteBuffer(this.buffer), t.deleteVertexArray(this.vao), t.deleteProgram(this.program), this.map = null, this.vertices = null, this.count = 0, this.signature = "";
		}
	};
}
// src/map/source-scene/surface-constants.js
var Ae = "#389187", je = [
	"all",
	[
		"in",
		["get", "class"],
		["literal", [
			"river",
			"lake",
			"pond"
		]]
	],
	[
		"!=",
		["get", "intermittent"],
		1
	]
], Me = (e) => {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619) >>> 0;
	return t;
}, Ne = [
	"#69bfc8",
	"#a18dcb",
	"#bd82a5"
];
function Pe(e) {
	let [t, n] = e, r = Me(`${t.toFixed(5)},${n.toFixed(5)}`), i = 1 / 111320, a = i / Math.cos(n * Math.PI / 180);
	return Array.from({ length: 6 }, (e, o) => {
		let s = Me(`${r}:${o}`), c = 16 + o * 8 + s % 4, l = (s >>> 4) % 7 - 3, u = 2 + (s >>> 8) % 5;
		return {
			a: [t + (l - u) * a, n - c * i],
			b: [t + (l + u) * a, n - c * i],
			group: r % 3 * 3 + o % 3
		};
	});
}
// src/map/source-scene/natural-surfaces.js
function Fe(e, t, n) {
	let r = new Float32Array(e.length), i = Math.SQRT2;
	for (let t = 0; t < r.length; t++) r[t] = e[t] ? 1e6 : 0;
	for (let a = 0; a < n; a++) for (let n = 0; n < t; n++) {
		let o = a * t + n;
		e[o] && (n && (r[o] = Math.min(r[o], r[o - 1] + 1)), a && (r[o] = Math.min(r[o], r[o - t] + 1)), n && a && (r[o] = Math.min(r[o], r[o - t - 1] + i)), n + 1 < t && a && (r[o] = Math.min(r[o], r[o - t + 1] + i)));
	}
	for (let a = n - 1; a >= 0; a--) for (let o = t - 1; o >= 0; o--) {
		let s = a * t + o;
		e[s] && (o + 1 < t && (r[s] = Math.min(r[s], r[s + 1] + 1)), a + 1 < n && (r[s] = Math.min(r[s], r[s + t] + 1)), o + 1 < t && a + 1 < n && (r[s] = Math.min(r[s], r[s + t + 1] + i)), o && a + 1 < n && (r[s] = Math.min(r[s], r[s + t - 1] + i)));
	}
	return r;
}
function Ie() {
	let e = document.createElement("canvas"), t = document.createElement("canvas"), n = document.createElement("canvas"), r = e.getContext("2d", { willReadFrequently: !0 }), i = t.getContext("2d"), a = n.getContext("2d"), o = "", s = 0, c = "", l = [];
	return {
		invalidate() {
			s++;
		},
		draw(u, d, f, p, m, h = 0, g = !1, _ = []) {
			let v = d.getCenter(), y = [
				s,
				f,
				p,
				v.lng,
				v.lat,
				d.getZoom(),
				d.getBearing(),
				d.getPitch()
			].join(":"), b = Math.max(2, Math.max(f, p) / 384);
			if (o !== y) {
				o = y, e.width = t.width = n.width = Math.ceil(f / b) + 64, e.height = t.height = n.height = Math.ceil(p / b) + 64, r.fillStyle = "#fff";
				let a = d.querySourceFeatures("terrain", {
					sourceLayer: "water",
					filter: je
				});
				for (let e of a) {
					let t = e.geometry.type === "Polygon" ? [e.geometry.coordinates] : e.geometry.type === "MultiPolygon" ? e.geometry.coordinates : [];
					for (let e of t) {
						r.beginPath();
						for (let t of e) t.forEach((e, t) => {
							let n = d.project(e);
							t ? r.lineTo(n.x / b + 32, n.y / b + 32) : r.moveTo(n.x / b + 32, n.y / b + 32);
						}), r.closePath();
						r.fill("evenodd");
					}
				}
				let s = r.getImageData(0, 0, e.width, e.height), c = new Uint8Array(e.width * e.height);
				for (let e = 0; e < c.length; e++) c[e] = +(s.data[e * 4 + 3] > 127);
				let l = Fe(c, e.width, e.height), u = Math.max(3.5, 24 / b);
				for (let e = 0; e < c.length; e++) {
					let t = c[e] ? Math.round(52 * Math.exp(-Math.max(0, l[e] - 1) / u)) : 0, n = e * 4;
					s.data[n] = 56, s.data[n + 1] = 145, s.data[n + 2] = 135, s.data[n + 3] = t;
				}
				r.putImageData(s, 0, 0);
				let m = i.createImageData(t.width, t.height);
				for (let e = 0; e < c.length; e++) {
					let t = c[e] ? Math.max(0, Math.min(1, (l[e] - 2) / (14 / b))) : 0, n = e * 4;
					m.data[n] = 255, m.data[n + 1] = 255, m.data[n + 2] = 255, m.data[n + 3] = Math.round(255 * t);
				}
				i.putImageData(m, 0, 0);
			}
			u.save(), u.globalCompositeOperation = "screen", u.globalAlpha = m * .45, u.drawImage(e, -32 * b, -32 * b, e.width * b, e.height * b), u.restore(), a.clearRect(0, 0, n.width, n.height);
			let x = _.slice(0, 120).map((e) => e.geometry?.coordinates ?? e.coordinates).filter(Boolean), S = y + ":" + x.map((e) => e.join(",")).join(";");
			if (c !== S) {
				c = S, l = Array.from({ length: 9 }, () => new Path2D());
				for (let e of x) {
					let t = d.project(e);
					if (!(t.x < -160 || t.x > f + 160 || t.y < -160 || t.y > p + 160)) for (let t of Pe(e)) {
						let e = d.project(t.a), n = d.project(t.b), r = l[t.group];
						r.moveTo(e.x / b + 32, e.y / b + 32), r.lineTo(n.x / b + 32, n.y / b + 32);
					}
				}
			}
			a.globalCompositeOperation = "screen", a.lineCap = "round", a.lineWidth = 1126.4 * 2 ** d.getZoom() / (40075016.686 * Math.cos(v.lat * Math.PI / 180) * b), l.forEach((e, t) => {
				a.strokeStyle = Ne[Math.floor(t / 3)], a.globalAlpha = g ? .38 : .32 + .12 * Math.sin(h * .55 + t * 2.1), a.stroke(e);
			}), a.globalAlpha = 1, a.globalCompositeOperation = "destination-in", a.drawImage(t, 0, 0), a.globalCompositeOperation = "source-over", u.save(), u.globalCompositeOperation = "screen", u.globalAlpha = m * .48, u.drawImage(n, -32 * b, -32 * b, n.width * b, n.height * b), u.restore();
		},
		dispose() {
			for (let r of [
				e,
				t,
				n
			]) r.width = r.height = 1;
		}
	};
}
// src/map/roof-sparkles.js
var I = (e) => {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619) >>> 0;
	return t;
};
function Le(e, t = 6e3, n = {}) {
	let r = Math.max(1, n.sampleModulo ?? 4), i = Math.max(1, n.lightsPerRoof ?? 5), a = n.bloomPercent, o = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.ring.map((e) => e.map((e) => Number(e.toFixed(7))));
		if (e.length > 1 && e[0].every((t, n) => t === e.at(-1)[n]) && e.pop(), e.length < 3) continue;
		let n = 0;
		for (let t = 1; t < e.length; t++) (e[t][0] < e[n][0] || e[t][0] === e[n][0] && e[t][1] < e[n][1]) && (n = t);
		let i = e.map((t, r) => e[(n + r) % e.length]), a = e.map((t, r) => e[(n - r + e.length) % e.length]), s = JSON.stringify(i), c = JSON.stringify(a), l = s < c ? s : c;
		e = s < c ? i : a;
		let u = e[0].map((e) => e.toFixed(5)).join(","), d = I(u);
		if (d % r !== 0) continue;
		let f = o.get(u);
		(!f || t.height > f.height || t.height === f.height && l < f.signature) && o.set(u, {
			key: u,
			hash: d,
			ring: e,
			height: t.height,
			signature: l
		});
	}
	let s = [], c = [...o.values()].sort(n.distribute ? (e, t) => e.hash - t.hash : (e, t) => e.key.localeCompare(t.key));
	for (let e of c.slice(0, Math.floor(t / i))) {
		let { ring: t, height: n, hash: r } = e, o = [0];
		for (let e = 0; e < t.length; e++) {
			let n = t[e], r = t[(e + 1) % t.length];
			o.push(o.at(-1) + Math.hypot((r[0] - n[0]) * .7, r[1] - n[1]));
		}
		if (o.at(-1)) for (let e = 0; e < i; e++) {
			let c = o.at(-1) * (e + .5) / i, l = 0;
			for (; l < t.length - 1 && o[l + 1] <= c;) l++;
			let u = t[l], d = t[(l + 1) % t.length], f = (c - o[l]) / (o[l + 1] - o[l] || 1), p = I(`${r}:${e}`), m = a == null ? p % 3 == 0 : I(`${p}:bloom`) / 4294967295 < a / 100;
			s.push({
				coordinates: u.map((e, t) => e + (d[t] - e) * f),
				height: n,
				phase: I(`${p}:phase`) / 4294967295 * 100,
				rate: .65 + p / 4294967295 * .65,
				star: m
			});
		}
	}
	return s;
}
function Re(e, t = 7e3, { bloomPercent: n = 3, sampleModulo: r = 2 } = {}) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set([
		"motorway",
		"trunk",
		"rail",
		"path"
	]);
	for (let t of e) {
		if (a.has(t.properties?.class)) continue;
		let e = t.geometry?.type === "LineString" ? [t.geometry.coordinates] : t.geometry?.type === "MultiLineString" ? t.geometry.coordinates : [];
		for (let t of e) for (let e = 1; e < t.length; e++) {
			let a = t[e - 1], o = t[e], s = [(a[0] + o[0]) / 2, (a[1] + o[1]) / 2], c = s.map((e) => Number(e).toFixed(5)).join(","), l = I(c);
			if (l % Math.max(1, r) !== 0 || i.has(c)) continue;
			let u = I(`${l}:street`), d = I(`${u}:bloom`) / 4294967295 < n / 100;
			i.set(c, {
				coordinates: s,
				height: 0,
				phase: I(`${u}:phase`) / 4294967295 * 100,
				rate: .58 + u / 4294967295 * .58,
				star: d,
				hash: l
			});
		}
	}
	return [...i.values()].sort((e, t) => e.hash - t.hash).slice(0, t).map(({ hash: e, ...t }) => t);
}
function ze(e, t = 30, n = 160) {
	let r = Math.round(e.length * Math.max(0, Math.min(100, t)) / 100);
	if (!r) return e.map((e) => ({
		...e,
		white: !1
	}));
	let i = (e) => e.coordinates.map((e) => e.toFixed(7)).join(","), a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = i(t), [r, o] = t.coordinates, s = (r + 122.67) * 111320 * Math.cos(45.53 * Math.PI / 180), c = (o - 45.53) * 111320, l = Math.floor(s / n), u = Math.floor(c / n), d = `${l}:${u}`, f = Math.hypot(s - (l + .5) * n, c - (u + .5) * n), p = a.get(d) ?? {
			key: d,
			order: I(d),
			points: []
		};
		p.points.push({
			point: t,
			key: e,
			distance: f,
			order: I(`${d}:${e}:white`)
		}), a.set(d, p);
	}
	let o = /* @__PURE__ */ new Set(), s = [...a.values()];
	for (let e of s) {
		e.points.sort((e, t) => e.distance - t.distance || e.order - t.order || e.key.localeCompare(t.key)), e.quota = e.points.length * t / 100, e.base = Math.floor(e.quota);
		for (let t of e.points.slice(0, e.base)) o.add(t.key);
	}
	s.sort((e, t) => t.quota - t.base - (e.quota - e.base) || e.order - t.order || e.key.localeCompare(t.key));
	for (let e of s) {
		if (o.size >= r) break;
		let t = e.points[e.base];
		t && o.add(t.key);
	}
	if (o.size < r) {
		let e = s.flatMap((e) => e.points).filter((e) => !o.has(e.key)).sort((e, t) => e.order - t.order || e.key.localeCompare(t.key));
		for (let t of e) {
			if (o.size >= r) break;
			o.add(t.key);
		}
	}
	return e.map((e) => ({
		...e,
		white: o.has(i(e))
	}));
}
function Be(e, t = 180) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set([
		"rail",
		"path",
		"motorway",
		"trunk"
	]);
	for (let t of e) {
		let e = t.properties ?? {};
		if (r.has(e.class) || ["bridge", "tunnel"].includes(e.brunnel) || Number(e.layer || 0) !== 0) continue;
		let i = t.geometry?.type === "LineString" ? [t.geometry.coordinates] : t.geometry?.type === "MultiLineString" ? t.geometry.coordinates : [];
		for (let e of i) for (let t = 0; t < e.length; t++) {
			let r = e[t], i = r.map((e) => Number(e).toFixed(5)).join(","), a = n.get(i) ?? {
				key: i,
				coordinates: i.split(",").map(Number),
				branches: /* @__PURE__ */ new Set(),
				hash: I(i)
			};
			for (let n of [e[t - 1], e[t + 1]]) {
				if (!n) continue;
				let e = (n[0] - r[0]) * Math.cos(r[1] * Math.PI / 180), t = n[1] - r[1];
				Math.hypot(e, t) < 1e-7 || a.branches.add((Math.round(Math.atan2(t, e) * 12 / Math.PI) + 24) % 24);
			}
			n.set(i, a);
		}
	}
	return [...n.values()].filter((e) => e.branches.size >= 3).sort((e, t) => e.hash - t.hash).slice(0, t).map((e) => ({
		key: e.key,
		coordinates: e.coordinates,
		count: e.branches.size,
		radiusMeters: 14 + e.hash % 6,
		angle: I(`${e.key}:angle`) / 4294967295 * Math.PI * 2
	}));
}
// src/map/mapz-scene-dressing.ts
var Ve = {
	bridges: "demo-mapz-bridge-decks",
	pools: "demo-mapz-ground-lights",
	bank: "demo-mapz-water-bank-"
};
function R(e) {
	let t = {
		water: [],
		roads: []
	}, n = /* @__PURE__ */ new Set();
	for (let r of e?.layers || []) {
		let i = r.source, a = r["source-layer"];
		if (r.id.startsWith("demo-") || !i || !a || e.sources?.[i]?.type !== "vector") continue;
		let o = a === "water" ? "water" : /^(transportation|roads?|street)$/.test(a) ? "roads" : null, s = `${i}/${a}`;
		o && !n.has(s) && (n.add(s), t[o].push({
			source: i,
			sourceLayer: a
		}));
	}
	return t;
}
function He(e) {
	return e.filter((e) => e.mode === "mapz" && e.coordinates).map((e) => ({
		key: `waypoint:${e.id}:${e.coordinates}`,
		coordinates: e.coordinates,
		radiusMeters: 18,
		angle: 0
	}));
}
function Ue(e, t, { still: n = !1 } = {}) {
	let r = (t) => e.queryTerrainElevation(t) || 0, i = De(a, r, !0), o = ke(a, r);
	i.id = Ve.bridges, o.id = Ve.pools;
	let s = Ie(), c = document.createElement("canvas"), l = c.getContext("2d");
	c.className = "mapz-surface-lights", c.setAttribute("aria-hidden", "true"), Object.assign(c.style, {
		position: "absolute",
		inset: "0",
		width: "100%",
		height: "100%",
		pointerEvents: "none"
	}), e.getCanvasContainer().appendChild(c);
	let u = !1, d, f, p = R(e.getStyle()), m = (t, n) => t.flatMap(({ source: t, sourceLayer: r }) => {
		try {
			return e.querySourceFeatures(t, {
				sourceLayer: r,
				...n ? { filter: n } : {}
			});
		} catch {
			return [];
		}
	}), h = {
		getCenter: () => e.getCenter(),
		getZoom: () => e.getZoom(),
		getBearing: () => e.getBearing(),
		getPitch: () => e.getPitch(),
		project: (t) => e.project(t),
		querySourceFeatures: () => m(p.water, je)
	}, g = () => {
		if (u || !l || document.hidden) return;
		let r = e.getContainer().clientWidth, i = e.getContainer().clientHeight;
		if (!r || !i) return;
		let a = Math.min(devicePixelRatio || 1, matchMedia("(pointer:coarse)").matches ? 1.5 : 2);
		(c.width !== Math.round(r * a) || c.height !== Math.round(i * a)) && (c.width = Math.round(r * a), c.height = Math.round(i * a)), l.setTransform(a, 0, 0, a, 0, 0), l.clearRect(0, 0, r, i), !e.isMoving() && p.water.length && s.draw(l, h, r, i, 1, performance.now() / 1e3, n, t.filter((e) => e.events.length && e.coordinates));
	}, _ = () => {
		if (u || !e.getStyle()?.layers) return;
		p = R(e.getStyle());
		let t = e.getStyle().layers.find((e) => e.type === "fill-extrusion" || e.type === "symbol")?.id;
		for (let n of [o, i]) if (!e.getLayer(n.id)) try {
			e.addLayer(n, t);
		} catch (t) {
			e.getLayer(n.id) && e.removeLayer(n.id), console.warn("Mapz source scene layer unavailable", n.id, t);
		}
		p.water.forEach(({ source: n, sourceLayer: r }, i) => {
			let a = Ve.bank + i;
			e.getLayer(a) || e.addLayer({
				id: a,
				type: "line",
				source: n,
				"source-layer": r,
				filter: je,
				paint: {
					"line-color": Ae,
					"line-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						.2,
						15,
						.32,
						18,
						.26
					],
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						.4,
						15,
						.6,
						18,
						.8
					]
				}
			}, t);
		});
	}, v = () => {
		if (d = void 0, u || document.hidden || e.isMoving()) return;
		_();
		let n = m(p.roads);
		i.update(n.filter((e) => e.properties?.brunnel === "bridge")), o.update([...Be(n, matchMedia("(pointer:coarse)").matches ? 90 : 180), ...He(t)]), s.invalidate(), g(), e.triggerRepaint();
	}, y = () => {
		u || d !== void 0 || (d = window.setTimeout(v, 250));
	}, b = (e) => {
		e.sourceId && !e.sourceId.startsWith("demo-") && e.sourceDataType === "content" && y();
	}, x = () => {
		document.hidden || y();
	};
	return _(), v(), e.on("render", g), e.on("moveend", y), e.on("sourcedata", b), e.on("style.load", y), document.addEventListener("visibilitychange", x), n || (f = window.setInterval(() => {
		!document.hidden && !e.isMoving() && g();
	}, 100)), () => {
		u = !0, d !== void 0 && clearTimeout(d), f !== void 0 && clearInterval(f), e.off("render", g), e.off("moveend", y), e.off("sourcedata", b), e.off("style.load", y), document.removeEventListener("visibilitychange", x);
		for (let t of e.getStyle()?.layers || []) (t.id === i.id || t.id === o.id || t.id.startsWith(Ve.bank)) && e.removeLayer(t.id);
		s.dispose(), c.remove();
	};
}
// node_modules/@vis.gl/react-maplibre/dist/components/use-map.js
var We = /* @__PURE__ */ n(de(), 1), Ge = g.createContext(null);
// node_modules/@vis.gl/react-maplibre/dist/utils/deep-equal.js
function Ke(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	if (Array.isArray(e)) {
		if (!Array.isArray(t) || e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!Ke(e[n], t[n])) return !1;
		return !0;
	}
	if (Array.isArray(t)) return !1;
	if (typeof e == "object" && typeof t == "object") {
		let n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (let r of n) if (!t.hasOwnProperty(r) || !Ke(e[r], t[r])) return !1;
		return !0;
	}
	return !1;
}
// node_modules/@vis.gl/react-maplibre/dist/utils/transform.js
function qe(e) {
	return {
		center: e.getCenter(),
		zoom: e.getZoom(),
		bearing: e.getBearing(),
		pitch: e.getPitch(),
		elevation: e.getCenterElevation?.() ?? 0,
		padding: e.getPadding()
	};
}
function Je(e) {
	return {
		longitude: e.center.lng,
		latitude: e.center.lat,
		zoom: e.zoom,
		pitch: e.pitch,
		bearing: e.bearing,
		padding: e.padding
	};
}
function Ye(e, t) {
	let n = t.viewState || t, r = {};
	if ("longitude" in n && "latitude" in n && (n.longitude !== e.center.lng || n.latitude !== e.center.lat)) {
		let t = e.center.constructor;
		r.center = new t(n.longitude, n.latitude);
	}
	return "zoom" in n && n.zoom !== e.zoom && (r.zoom = n.zoom), "bearing" in n && n.bearing !== e.bearing && (r.bearing = n.bearing), "pitch" in n && n.pitch !== e.pitch && (r.pitch = n.pitch), n.padding && e.padding && !Ke(n.padding, e.padding) && (r.padding = n.padding), r;
}
function Xe(e, t, n, r) {
	return e.min === t.min && e.max === t.max ? !1 : (e.min >= t.min ? (e.max !== t.max && r(e.max), e.min !== t.min && n(e.min)) : (e.min !== t.min && n(e.min), e.max !== t.max && r(e.max)), !0);
}
function Ze(e, t, n) {
	return Xe(t, n, (t) => e.setMinZoom(t), (t) => e.setMaxZoom(t));
}
function Qe(e, t, n) {
	return Xe(t, n, (t) => e.setMinPitch(t), (t) => e.setMaxPitch(t));
}
// node_modules/@vis.gl/react-maplibre/dist/utils/style-utils.js
var $e = [
	"type",
	"source",
	"source-layer",
	"minzoom",
	"maxzoom",
	"filter",
	"layout"
];
function et(e) {
	if (!e) return null;
	if (typeof e == "string" || ("toJS" in e && (e = e.toJS()), !e.layers)) return e;
	let t = {};
	for (let n of e.layers) t[n.id] = n;
	let n = e.layers.map((e) => {
		let n = null;
		"interactive" in e && (n = Object.assign({}, e), delete n.interactive);
		let r = t[e.ref];
		if (r) {
			n ||= Object.assign({}, e), delete n.ref;
			for (let e of $e) e in r && (n[e] = r[e]);
		}
		return n || e;
	});
	return {
		...e,
		layers: n
	};
}
// node_modules/@vis.gl/react-maplibre/dist/maplibre/maplibre.js
var tt = {
	version: 8,
	sources: {},
	layers: []
}, nt = {
	minZoom: 0,
	maxZoom: 22,
	minPitch: 0,
	maxPitch: 85,
	maxBounds: [
		-180,
		-85.051129,
		180,
		85.051129
	],
	projection: "mercator",
	renderWorldCopies: !0
}, rt = {
	mousedown: "onMouseDown",
	mouseup: "onMouseUp",
	mouseover: "onMouseOver",
	mousemove: "onMouseMove",
	click: "onClick",
	dblclick: "onDblClick",
	mouseenter: "onMouseEnter",
	mouseleave: "onMouseLeave",
	mouseout: "onMouseOut",
	contextmenu: "onContextMenu",
	touchstart: "onTouchStart",
	touchend: "onTouchEnd",
	touchmove: "onTouchMove",
	touchcancel: "onTouchCancel"
}, it = {
	movestart: "onMoveStart",
	move: "onMove",
	moveend: "onMoveEnd",
	dragstart: "onDragStart",
	drag: "onDrag",
	dragend: "onDragEnd",
	zoomstart: "onZoomStart",
	zoom: "onZoom",
	zoomend: "onZoomEnd",
	rotatestart: "onRotateStart",
	rotate: "onRotate",
	rotateend: "onRotateEnd",
	pitchstart: "onPitchStart",
	pitch: "onPitch",
	pitchend: "onPitchEnd"
}, at = {
	wheel: "onWheel",
	boxzoomstart: "onBoxZoomStart",
	boxzoomend: "onBoxZoomEnd",
	boxzoomcancel: "onBoxZoomCancel",
	resize: "onResize",
	load: "onLoad",
	render: "onRender",
	idle: "onIdle",
	remove: "onRemove",
	data: "onData",
	styledata: "onStyleData",
	sourcedata: "onSourceData",
	error: "onError"
}, ot = [
	"maxBounds",
	"projection",
	"renderWorldCopies"
], st = [
	"scrollZoom",
	"boxZoom",
	"dragRotate",
	"dragPan",
	"keyboard",
	"doubleClickZoom",
	"touchZoomRotate",
	"touchPitch"
], ct = class e {
	constructor(e, t, n) {
		this._map = null, this._internalUpdate = !1, this._hoveredFeatures = null, this._propsedCameraUpdate = null, this._styleComponents = {}, this._onEvent = (e) => {
			let t = this.props[at[e.type]];
			t ? t(e) : e.type === "error" && console.error(e.error);
		}, this._onCameraEvent = (e) => {
			if (this._internalUpdate) return;
			e.viewState = this._propsedCameraUpdate || Je(qe(this._map));
			let t = this.props[it[e.type]];
			t && t(e);
		}, this._onCameraUpdate = (e) => this._internalUpdate ? e : (this._propsedCameraUpdate = Je(e), Ye(e, this.props)), this._onPointerEvent = (e) => {
			(e.type === "mousemove" || e.type === "mouseout") && this._updateHover(e);
			let t = this.props[rt[e.type]];
			t && (this.props.interactiveLayerIds && e.type !== "mouseover" && e.type !== "mouseout" && (e.features = this._hoveredFeatures || this._queryRenderedFeatures(e.point)), t(e), delete e.features);
		}, this._MapClass = e, this.props = t, this._initialize(n);
	}
	get map() {
		return this._map;
	}
	setProps(e) {
		let t = this.props;
		this.props = e;
		let n = this._updateSettings(e, t), r = this._updateSize(e), i = this._updateViewState(e);
		this._updateStyle(e, t), this._updateStyleComponents(e), this._updateHandlers(e, t), (n || r || i && !this._map.isMoving()) && this.redraw();
	}
	static reuse(t, n) {
		let r = e.savedMaps.pop();
		if (!r) return null;
		let i = r.map, a = i.getContainer();
		for (n.className = a.className; a.childNodes.length > 0;) n.appendChild(a.childNodes[0]);
		i._container = n;
		let o = i._resizeObserver;
		o && (o.disconnect(), o.observe(n)), r.setProps({
			...t,
			styleDiffing: !1
		}), i.resize();
		let { initialViewState: s } = t;
		return s && (s.bounds ? i.fitBounds(s.bounds, {
			...s.fitBoundsOptions,
			duration: 0
		}) : r._updateViewState(s)), i.isStyleLoaded() ? i.fire("load") : i.once("style.load", () => i.fire("load")), i._update(), r;
	}
	_initialize(e) {
		let { props: t } = this, { mapStyle: n = tt } = t, r = {
			...t,
			...t.initialViewState,
			container: e,
			style: et(n)
		}, i = r.initialViewState || r.viewState || r;
		if (Object.assign(r, {
			center: [i.longitude || 0, i.latitude || 0],
			zoom: i.zoom || 0,
			pitch: i.pitch || 0,
			bearing: i.bearing || 0
		}), t.gl) {
			let e = HTMLCanvasElement.prototype.getContext;
			HTMLCanvasElement.prototype.getContext = () => (HTMLCanvasElement.prototype.getContext = e, t.gl);
		}
		let a = new this._MapClass(r);
		i.padding && a.setPadding(i.padding), t.cursor && (a.getCanvas().style.cursor = t.cursor);
		let o = a;
		typeof o.setTransformCameraUpdate == "function" ? o.setTransformCameraUpdate(this._onCameraUpdate) : o.transformCameraUpdate = this._onCameraUpdate, a.on("style.load", () => {
			this._styleComponents = {
				light: a.getLight(),
				sky: a.getSky(),
				projection: a.getProjection?.(),
				terrain: a.getTerrain()
			}, this._updateStyleComponents(this.props);
		}), a.on("sourcedata", () => {
			this._updateStyleComponents(this.props);
		});
		for (let e in rt) a.on(e, this._onPointerEvent);
		for (let e in it) a.on(e, this._onCameraEvent);
		for (let e in at) a.on(e, this._onEvent);
		this._map = a;
	}
	recycle() {
		this.map.getContainer().querySelector("[mapboxgl-children]")?.remove(), e.savedMaps.push(this);
	}
	destroy() {
		this._map.remove();
	}
	redraw() {
		let e = this._map;
		e.style && (e._frame &&= (e._frame.cancel(), null), e._render());
	}
	_updateSize(e) {
		let { viewState: t } = e;
		if (t) {
			let e = this._map, n = e.getCanvas();
			if (t.width !== n.clientWidth || t.height !== n.clientHeight) return e.resize(), !0;
		}
		return !1;
	}
	_updateViewState(e) {
		let t = this._map, n = qe(t);
		if (!t.isMoving()) {
			let r = Ye(n, e);
			if (Object.keys(r).length > 0) return this._internalUpdate = !0, t.jumpTo(r), this._internalUpdate = !1, !0;
		}
		return !1;
	}
	_updateConstraints(e, t) {
		let n = Ze(this._map, {
			min: e.minZoom ?? nt.minZoom,
			max: e.maxZoom ?? nt.maxZoom
		}, {
			min: t.minZoom ?? nt.minZoom,
			max: t.maxZoom ?? nt.maxZoom
		}), r = Qe(this._map, {
			min: e.minPitch ?? nt.minPitch,
			max: e.maxPitch ?? nt.maxPitch
		}, {
			min: t.minPitch ?? nt.minPitch,
			max: t.maxPitch ?? nt.maxPitch
		});
		return n || r;
	}
	_updateSettings(e, t) {
		let n = this._map, r = !1;
		for (let i of ot) if ((i in e || i in t) && !Ke(e[i], t[i])) {
			r = !0;
			let t = i in e ? e[i] : nt[i];
			n[`set${i[0].toUpperCase()}${i.slice(1)}`]?.call(n, t);
		}
		let i = this._updateConstraints(e, t);
		return r || i;
	}
	_updateStyle(e, t) {
		if (e.cursor !== t.cursor && (this._map.getCanvas().style.cursor = e.cursor || ""), e.mapStyle !== t.mapStyle) {
			let { mapStyle: t = tt, styleDiffing: n = !0 } = e, r = { diff: n };
			"localIdeographFontFamily" in e && (r.localIdeographFontFamily = e.localIdeographFontFamily), this._map.setStyle(et(t), r);
		}
	}
	_updateStyleComponents({ light: e, projection: t, sky: n, terrain: r }) {
		let i = this._map, a = this._styleComponents;
		i.style?._loaded && (e && !Ke(e, a.light) && (a.light = e, i.setLight(e)), t && !Ke(t, a.projection) && t !== a.projection?.type && (a.projection = typeof t == "string" ? { type: t } : t, i.setProjection?.(a.projection)), n && !Ke(n, a.sky) && (a.sky = n, i.setSky(n)), r === void 0 || Ke(r, a.terrain) || r && !i.getSource(r.source) || (a.terrain = r, i.setTerrain(r)));
	}
	_updateHandlers(e, t) {
		let n = this._map;
		for (let r of st) {
			let i = e[r] ?? !0;
			Ke(i, t[r] ?? !0) || (i ? n[r].enable(i) : n[r].disable());
		}
	}
	_queryRenderedFeatures(e) {
		let t = this._map, { interactiveLayerIds: n = [] } = this.props;
		try {
			return t.queryRenderedFeatures(e, { layers: n.filter(t.getLayer.bind(t)) });
		} catch {
			return [];
		}
	}
	_updateHover(e) {
		let { props: t } = this;
		if (t.interactiveLayerIds && (t.onMouseMove || t.onMouseEnter || t.onMouseLeave)) {
			let t = e.type, n = this._hoveredFeatures?.length > 0, r = this._queryRenderedFeatures(e.point), i = r.length > 0;
			!i && n && (e.type = "mouseleave", this._onPointerEvent(e)), this._hoveredFeatures = r, i && !n && (e.type = "mouseenter", this._onPointerEvent(e)), e.type = t;
		} else this._hoveredFeatures = null;
	}
};
ct.savedMaps = [];
// node_modules/@vis.gl/react-maplibre/dist/maplibre/create-ref.js
var lt = [
	"setMaxBounds",
	"setMinZoom",
	"setMaxZoom",
	"setMinPitch",
	"setMaxPitch",
	"setRenderWorldCopies",
	"setProjection",
	"setStyle",
	"addSource",
	"removeSource",
	"addLayer",
	"removeLayer",
	"setLayerZoomRange",
	"setFilter",
	"setPaintProperty",
	"setLayoutProperty",
	"setLight",
	"setTerrain",
	"setFog",
	"remove"
];
function ut(e) {
	if (!e) return null;
	let t = e.map, n = { getMap: () => t };
	for (let e of dt(t)) !(e in n) && !lt.includes(e) && (n[e] = t[e].bind(t));
	return n;
}
function dt(e) {
	let t = /* @__PURE__ */ new Set(), n = e;
	for (; n;) {
		for (let r of Object.getOwnPropertyNames(n)) r[0] !== "_" && typeof e[r] == "function" && r !== "fire" && r !== "setEventedParent" && t.add(r);
		n = Object.getPrototypeOf(n);
	}
	return Array.from(t);
}
// node_modules/@vis.gl/react-maplibre/dist/utils/use-isomorphic-layout-effect.js
var ft = typeof document < "u" ? g.useLayoutEffect : g.useEffect;
// node_modules/@vis.gl/react-maplibre/dist/utils/set-globals.js
function pt(e, t) {
	let { RTLTextPlugin: n, maxParallelImageRequests: r, workerCount: i, workerUrl: a } = t;
	if (n && e.getRTLTextPluginStatus && e.getRTLTextPluginStatus() === "unavailable") {
		let { pluginUrl: t, lazy: r = !0 } = typeof n == "string" ? { pluginUrl: n } : n;
		e.setRTLTextPlugin(t, (e) => {
			e && console.error(e);
		}, r);
	}
	r !== void 0 && e.setMaxParallelImageRequests(r), i !== void 0 && e.setWorkerCount(i), a !== void 0 && e.setWorkerUrl(a);
}
// node_modules/@vis.gl/react-maplibre/dist/components/map.js
var mt = g.createContext(null);
function ht(e, t) {
	let n = (0, g.useContext)(Ge), [r, i] = (0, g.useState)(null), a = (0, g.useRef)(), { current: o } = (0, g.useRef)({
		mapLib: null,
		map: null
	});
	(0, g.useEffect)(() => {
		let t = e.mapLib, r = !0, s;
		return Promise.resolve(t || import("./chunks/maplibre-gl-Dg0u7JJc.js").then((e) => e.s)).then((t) => {
			if (!r) return;
			if (!t) throw Error("Invalid mapLib");
			let c = "Map" in t ? t : t.default;
			if (!c.Map) throw Error("Invalid mapLib");
			pt(c, e), e.reuseMaps && (s = ct.reuse(e, a.current)), s ||= new ct(c.Map, e, a.current), o.map = ut(s), o.mapLib = c, i(s), n?.onMapMount(o.map, e.id);
		}).catch((t) => {
			let { onError: n } = e;
			n ? n({
				type: "error",
				target: null,
				originalEvent: null,
				error: t
			}) : console.error(t);
		}), () => {
			r = !1, s && (n?.onMapUnmount(e.id), e.reuseMaps ? s.recycle() : s.destroy());
		};
	}, []), ft(() => {
		r && r.setProps(e);
	}), (0, g.useImperativeHandle)(t, () => o.map, [r]);
	let s = (0, g.useMemo)(() => ({
		position: "relative",
		width: "100%",
		height: "100%",
		...e.style
	}), [e.style]);
	return g.createElement("div", {
		id: e.id,
		ref: a,
		style: s
	}, r && g.createElement(mt.Provider, { value: o }, g.createElement("div", {
		"mapboxgl-children": "",
		style: { height: "100%" }
	}, e.children)));
}
// node_modules/@vis.gl/react-maplibre/dist/index.js
var gt = g.forwardRef(ht);
// src/map/classic-worker.ts
function _t(e = "/") {
	return `${e.endsWith("/") ? e : e + "/"}maplibre-worker-6.16.0.js?classic.cjs`;
}
// src/map/elevation-fallback.ts
var vt = /* @__PURE__ */ new Set(["demo-elevation", "demo-contour-source"]);
function yt(e, t, n = {}) {
	let r = n.threshold ?? 6, i = n.graceMs ?? 1e4, a = n.now ?? Date.now, o = !1, s = !1, c, l = 0, u = a(), d = () => {
		if (!(o || s)) {
			o = !0, c !== void 0 && clearTimeout(c);
			try {
				e.setTerrain(null);
			} catch {}
			t();
		}
	}, f = () => {
		l >= r && a() - u >= i && d();
	}, p = (e) => {
		s || o || !vt.has(e.sourceId) || (l++, l === r && c === void 0 && (c = setTimeout(f, i)), f());
	}, m = (e) => {
		s || o || !vt.has(e.sourceId) || e?.tile?.state === "loaded" && (l = 0, u = a());
	};
	return e.on("error", p), e.on("sourcedata", m), () => {
		s = !0, c !== void 0 && clearTimeout(c), e.off("error", p), e.off("sourcedata", m);
	};
}
// node_modules/kdbush/index.js
var bt = [
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array
], xt = 1, St = 8, z = /* @__PURE__ */ new Uint32Array(96), Ct = class e {
	static from(t) {
		if (!t || t.byteLength === void 0 || t.buffer) throw Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");
		let [n, r] = new Uint8Array(t, 0, 2);
		if (n !== 219) throw Error("Data does not appear to be in a KDBush format.");
		let i = r >> 4;
		if (i !== xt) throw Error(`Got v${i} data when expected v${xt}.`);
		let a = bt[r & 15];
		if (!a) throw Error("Unrecognized array type.");
		let [o] = new Uint16Array(t, 2, 1), [s] = new Uint32Array(t, 4, 1);
		return new e(s, o, a, void 0, t);
	}
	constructor(e, t = 64, n = Float64Array, r = ArrayBuffer, i) {
		if (isNaN(e) || e < 0) throw Error(`Unexpected numItems value: ${e}.`);
		this.numItems = +e, this.nodeSize = Math.min(Math.max(+t, 2), 65535), this.ArrayType = n, this.IndexArrayType = e < 65536 ? Uint16Array : Uint32Array;
		let a = bt.indexOf(this.ArrayType), o = e * 2 * this.ArrayType.BYTES_PER_ELEMENT, s = e * this.IndexArrayType.BYTES_PER_ELEMENT, c = (8 - s % 8) % 8;
		if (a < 0) throw Error(`Unexpected typed array class: ${n}.`);
		if (i) this.data = i, this.ids = new this.IndexArrayType(i, St, e), this.coords = new n(i, St + s + c, e * 2), this._pos = e * 2, this._finished = !0;
		else {
			let i = this.data = new r(St + o + s + c);
			this.ids = new this.IndexArrayType(i, St, e), this.coords = new n(i, St + s + c, e * 2), this._pos = 0, this._finished = !1, new Uint8Array(i, 0, 2).set([219, 16 + a]), new Uint16Array(i, 2, 1)[0] = t, new Uint32Array(i, 4, 1)[0] = e;
		}
	}
	add(e, t) {
		let n = this._pos >> 1;
		return this.ids[n] = n, this.coords[this._pos++] = e, this.coords[this._pos++] = t, n;
	}
	finish() {
		let e = this._pos >> 1;
		if (e !== this.numItems) throw Error(`Added ${e} items when expected ${this.numItems}.`);
		return wt(this.ids, this.coords, this.nodeSize, 0, this.numItems - 1, 0), this._finished = !0, this;
	}
	range(e, t, n, r) {
		if (!this._finished) throw Error("Data not yet indexed - call index.finish().");
		let { ids: i, coords: a, nodeSize: o } = this;
		z[0] = 0, z[1] = i.length - 1, z[2] = 0;
		let s = 3, c = [];
		for (; s > 0;) {
			let l = z[--s], u = z[--s], d = z[--s];
			if (u - d <= o) {
				for (let o = d; o <= u; o++) {
					let s = a[2 * o], l = a[2 * o + 1];
					s >= e && s <= n && l >= t && l <= r && c.push(i[o]);
				}
				continue;
			}
			let f = d + u >> 1, p = a[2 * f], m = a[2 * f + 1];
			p >= e && p <= n && m >= t && m <= r && c.push(i[f]), (l === 0 ? e <= p : t <= m) && (z[s++] = d, z[s++] = f - 1, z[s++] = 1 - l), (l === 0 ? n >= p : r >= m) && (z[s++] = f + 1, z[s++] = u, z[s++] = 1 - l);
		}
		return c;
	}
	within(e, t, n) {
		let r = [];
		return this.withinInto(e, t, n, r), r;
	}
	withinInto(e, t, n, r) {
		if (!this._finished) throw Error("Data not yet indexed - call index.finish().");
		let { ids: i, coords: a, nodeSize: o } = this;
		z[0] = 0, z[1] = i.length - 1, z[2] = 0;
		let s = 3, c = 0, l = n * n;
		for (; s > 0;) {
			let u = z[--s], d = z[--s], f = z[--s];
			if (d - f <= o) {
				for (let n = f; n <= d; n++) Ot(a[2 * n], a[2 * n + 1], e, t) <= l && (r[c++] = i[n]);
				continue;
			}
			let p = f + d >> 1, m = a[2 * p], h = a[2 * p + 1];
			Ot(m, h, e, t) <= l && (r[c++] = i[p]), (u === 0 ? e - n <= m : t - n <= h) && (z[s++] = f, z[s++] = p - 1, z[s++] = 1 - u), (u === 0 ? e + n >= m : t + n >= h) && (z[s++] = p + 1, z[s++] = d, z[s++] = 1 - u);
		}
		return c;
	}
};
function wt(e, t, n, r, i, a) {
	if (i - r <= n) return;
	let o = r + i >> 1;
	Tt(e, t, o, r, i, a), wt(e, t, n, r, o - 1, 1 - a), wt(e, t, n, o + 1, i, 1 - a);
}
function Tt(e, t, n, r, i, a) {
	for (; i > r;) {
		if (i - r > 600) {
			let o = i - r + 1, s = n - r + 1, c = Math.log(o), l = .5 * Math.exp(2 * c / 3), u = .5 * Math.sqrt(c * l * (o - l) / o) * (s - o / 2 < 0 ? -1 : 1);
			Tt(e, t, n, Math.max(r, Math.floor(n - s * l / o + u)), Math.min(i, Math.floor(n + (o - s) * l / o + u)), a);
		}
		let o = t[2 * n + a], s = r, c = i;
		for (Et(e, t, r, n), t[2 * i + a] > o && Et(e, t, r, i); s < c;) {
			for (Et(e, t, s, c), s++, c--; t[2 * s + a] < o;) s++;
			for (; t[2 * c + a] > o;) c--;
		}
		t[2 * r + a] === o ? Et(e, t, r, c) : (c++, Et(e, t, c, i)), c <= n && (r = c + 1), n <= c && (i = c - 1);
	}
}
function Et(e, t, n, r) {
	Dt(e, n, r), Dt(t, 2 * n, 2 * r), Dt(t, 2 * n + 1, 2 * r + 1);
}
function Dt(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
function Ot(e, t, n, r) {
	let i = e - n, a = t - r;
	return i * i + a * a;
}
// node_modules/supercluster/index.js
var kt = {
	minZoom: 0,
	maxZoom: 16,
	minPoints: 2,
	radius: 40,
	extent: 512,
	nodeSize: 64,
	log: !1,
	generateId: !1,
	reduce: null,
	map: (e) => e
}, At = 1073741824, jt = 1 / At, Mt = (e) => (e - .5) * At, Nt = (e) => e * jt + .5, Pt = 2, Ft = 3, It = 4, Lt = 5, Rt = 6, zt = class {
	constructor(e) {
		let t = this.options = Object.assign(Object.create(kt), e);
		t.maxZoom = Math.min(t.maxZoom, 30), t.minZoom = Math.min(t.minZoom, t.maxZoom), this.trees = Array(t.maxZoom + 1), this.stride = t.reduce ? 7 : 6, this.clusterProps = [];
	}
	load(e) {
		let { log: t, minZoom: n, maxZoom: r } = this.options;
		t && console.time("total time");
		let i = r + 1, a = `z${i}: ${e.length} points`;
		t && console.time(a);
		let o = this.stride, s = e.length;
		for (let t of e) {
			let e = t.geometry;
			e && e.type === "MultiPoint" && (s += e.coordinates.length - 1);
		}
		this.numPoints = s;
		let c = this.props = Array(s), l = this.coords = new Float64Array(s * 2), u = null, d = new Int32Array(s * o), f = 0, p = 0;
		for (let t of e) {
			let e = t.geometry;
			if (!e) {
				p++;
				continue;
			}
			let n = e.coordinates, r = e.type === "MultiPoint";
			for (let e = 0, a = r ? n.length : 1; e < a; e++, p++) {
				let [a, m] = r ? n[e] : n, h = Vt(a), g = Ht(m);
				l[2 * p] = h, l[2 * p + 1] = g, d[f] = Mt(h), d[f + 1] = Mt(g), d[f + Pt] = i, d[f + Ft] = p, d[f + It] = -1, d[f + Lt] = 1, c[p] = t.properties, t.id !== void 0 && (u ||= Array(s), u[p] = t.id), f += o;
			}
		}
		this.ids = u;
		let m = f === d.length ? d : d.subarray(0, f), h = f / o;
		this.trees[r + 1] = this._createTree(m, h), t && console.timeEnd(a);
		let g = null;
		for (let e = r; e >= n; e--) {
			let n = performance.now(), r = g || new Int32Array(h * o);
			g = null;
			let i = this._cluster(m, h, e, r);
			i === h ? (this.trees[e] = this.trees[e + 1], g = r) : (this.trees[e] = this._createTree(r, i), m = r, h = i), t && console.log(`z${e}: ${this.trees[e].numItems} clusters in ${(performance.now() - n).toFixed(2)}ms`);
		}
		return t && console.timeEnd("total time"), this;
	}
	getClusters(e, t) {
		let n = ((e[0] + 180) % 360 + 360) % 360 - 180, r = Math.max(-90, Math.min(90, e[1])), i = e[2] === 180 ? 180 : ((e[2] + 180) % 360 + 360) % 360 - 180, a = Math.max(-90, Math.min(90, e[3]));
		if (e[2] - e[0] >= 360) n = -180, i = 180;
		else if (n > i) {
			let e = this.getClusters([
				n,
				r,
				180,
				a
			], t), o = this.getClusters([
				-180,
				r,
				i,
				a
			], t);
			return e.concat(o);
		}
		let o = this.trees[this._limitZoom(t)], s = o.range(Mt(Vt(n)), Mt(Ht(a)), Mt(Vt(i)), Mt(Ht(r))), c = o.data, l = [];
		for (let e of s) l.push(this._featureJSON(c, this.stride * e));
		return l;
	}
	getChildren(e) {
		let t = this._getOriginId(e), n = this._getOriginZoom(e), r = "No cluster with the specified id.", i = this.trees[n];
		if (!i) throw Error(r);
		let a = i.data;
		if (t >= i.numItems) throw Error(r);
		let o = this.options.radius / (this.options.extent * 2 ** (n - 1)), s = a[t * this.stride], c = a[t * this.stride + 1], l = i.within(s, c, o * At), u = [];
		for (let t of l) {
			let n = t * this.stride;
			a[n + It] === e && u.push(this._featureJSON(a, n));
		}
		if (u.length === 0) throw Error(r);
		return u;
	}
	getLeaves(e, t, n) {
		t ||= 10, n ||= 0;
		let r = [];
		return this._appendLeaves(r, e, t, n, 0), r;
	}
	getTile(e, t, n) {
		return this._getTile(e, t, n, !1);
	}
	getTileRaw(e, t, n) {
		return this._getTile(e, t, n, !0);
	}
	_getTile(e, t, n, r) {
		let i = this.trees[this._limitZoom(e)], a = 2 ** e, { extent: o, radius: s } = this.options, c = s / o, l = Mt((n - c) / a), u = Mt((n + 1 + c) / a), d = { features: [] };
		return this._addTileFeatures(i.range(Mt((t - c) / a), l, Mt((t + 1 + c) / a), u), i.data, t, n, a, d, r), t === 0 && this._addTileFeatures(i.range(Mt(1 - c / a), l, Mt(1), u), i.data, a, n, a, d, r), t === a - 1 && this._addTileFeatures(i.range(Mt(0), l, Mt(c / a), u), i.data, -1, n, a, d, r), d.features.length ? d : null;
	}
	getClusterExpansionZoom(e) {
		let t = this._getOriginZoom(e) - 1;
		for (; t <= this.options.maxZoom;) {
			let n = this.getChildren(e);
			if (t++, n.length !== 1) break;
			e = n[0].properties.cluster_id;
		}
		return t;
	}
	_appendLeaves(e, t, n, r, i) {
		let a = this.getChildren(t);
		for (let t of a) {
			let a = t.properties;
			if (a && a.cluster ? i + a.point_count <= r ? i += a.point_count : i = this._appendLeaves(e, a.cluster_id, n, r, i) : i < r ? i++ : e.push(t), e.length === n) break;
		}
		return i;
	}
	_createTree(e, t) {
		let n = new Ct(t, this.options.nodeSize, Int32Array), r = this.stride;
		for (let i = 0; i < t; i++) n.add(e[i * r], e[i * r + 1]);
		return n.finish(), n.data = e, n;
	}
	_addTileFeatures(e, t, n, r, i, a, o) {
		for (let s of e) {
			let e = s * this.stride, c = t[e + Lt] > 1, l, u, d;
			if (c) l = Bt(t, e, this.clusterProps), u = Nt(t[e]), d = Nt(t[e + 1]);
			else {
				let n = t[e + Ft];
				l = this.props[n], u = this.coords[2 * n], d = this.coords[2 * n + 1];
			}
			let f = Math.round(this.options.extent * (u * i - n)), p = Math.round(this.options.extent * (d * i - r)), m = o ? {
				type: 4,
				x: f,
				y: p,
				tags: l
			} : {
				type: 1,
				geometry: [[f, p]],
				tags: l
			}, h = t[e + Ft], g = c || this.options.generateId ? h : this.ids ? this.ids[h] : void 0;
			g !== void 0 && (m.id = g), a.features.push(m);
		}
	}
	_limitZoom(e) {
		return Math.max(this.options.minZoom, Math.min(Math.floor(+e), this.options.maxZoom + 1));
	}
	_cluster(e, t, n, r) {
		let { radius: i, extent: a, reduce: o, minPoints: s, maxZoom: c } = this.options, l = i / (a * (1 << n)) * At, u = c + 1, d = this.trees[n + 1], f = this.stride, p = t * f, m = new Uint32Array(t), h = 0;
		for (let t = 0; t < p; t += f) {
			if (e[t + Pt] <= n) continue;
			e[t + Pt] = n;
			let i = e[t], a = e[t + 1], c = d.withinInto(i, a, l, m), p = e[t + Lt], g = p;
			for (let t = 0; t < c; t++) {
				let r = m[t] * f;
				e[r + Pt] > n && (g += e[r + Lt]);
			}
			if (g > p && g >= s) {
				let s = i * p, l = a * p, d, _ = -1, v = ((t / f | 0) << 5) + (n + 1) + this.numPoints;
				for (let r = 0; r < c; r++) {
					let i = m[r] * f;
					if (e[i + Pt] <= n) continue;
					e[i + Pt] = n;
					let a = e[i + Lt];
					s += e[i] * a, l += e[i + 1] * a, e[i + It] = v, o && (d || (d = this._map(e, t, !0), _ = this.clusterProps.length, this.clusterProps.push(d)), o(d, this._map(e, i)));
				}
				e[t + It] = v, r[h] = s / g, r[h + 1] = l / g, r[h + Pt] = u, r[h + Ft] = v, r[h + It] = -1, r[h + Lt] = g, o && (r[h + Rt] = _), h += f;
			} else {
				for (let n = 0; n < f; n++) r[h + n] = e[t + n];
				if (h += f, g > 1) for (let t = 0; t < c; t++) {
					let i = m[t] * f;
					if (!(e[i + Pt] <= n)) {
						e[i + Pt] = n;
						for (let t = 0; t < f; t++) r[h + t] = e[i + t];
						h += f;
					}
				}
			}
		}
		return h / f;
	}
	_getOriginId(e) {
		return e - this.numPoints >> 5;
	}
	_getOriginZoom(e) {
		return (e - this.numPoints) % 32;
	}
	_featureJSON(e, t) {
		let n = e[t + Ft], r = e[t + Lt] > 1, i = r ? n : this.ids ? this.ids[n] : void 0, a = {
			type: "Feature",
			properties: r ? Bt(e, t, this.clusterProps) : this.props[n],
			geometry: {
				type: "Point",
				coordinates: r ? [Ut(Nt(e[t])), Wt(Nt(e[t + 1]))] : [Ut(this.coords[2 * n]), Wt(this.coords[2 * n + 1])]
			}
		};
		return i !== void 0 && (a.id = i), a;
	}
	_map(e, t, n) {
		if (e[t + Lt] > 1) {
			let r = this.clusterProps[e[t + Rt]];
			return n ? Object.assign({}, r) : r;
		}
		let r = this.props[e[t + Ft]], i = this.options.map(r);
		return n && i === r ? Object.assign({}, i) : i;
	}
};
function Bt(e, t, n) {
	let r = e[t + Lt], i = r >= 1e4 ? `${Math.round(r / 1e3)}k` : r >= 1e3 ? `${Math.round(r / 100) / 10}k` : r, a = e[t + Rt], o = a === -1 ? {} : Object.assign({}, n[a]);
	return Object.assign(o, {
		cluster: !0,
		cluster_id: e[t + Ft],
		point_count: r,
		point_count_abbreviated: i
	});
}
function Vt(e) {
	return e / 360 + .5;
}
function Ht(e) {
	let t = Math.sin(e * Math.PI / 180), n = .5 - .25 * Math.log((1 + t) / (1 - t)) / Math.PI;
	return n < 0 ? 0 : n > 1 ? 1 : n;
}
function Ut(e) {
	return (e - .5) * 360;
}
function Wt(e) {
	let t = (180 - e * 360) * Math.PI / 180;
	return 360 * Math.atan(Math.exp(t)) / Math.PI - 90;
}
// src/map/outdoor-clusters.ts
function Gt(e, t = !1) {
	return e >= 14 ? 0 : e < 7 ? t ? 100 : 84 : e < 8 ? t ? 72 : 60 : e < 10 ? t ? 46 : 40 : e < 12 ? t ? 34 : 30 : 24;
}
function B(e, t, n, r, i = !1, a) {
	let o = [], s = Gt(n, i), c = n < 7, l = Math.max(100, s * 2);
	for (let n of [...e].sort((e, t) => e.id.localeCompare(t.id))) {
		if (!n.coordinates || !n.coordinates.every(Number.isFinite)) continue;
		let [e, i] = n.coordinates, u = t([e, i]);
		if (!Number.isFinite(u.x) || !Number.isFinite(u.y) || a && (u.x < -l || u.y < -l || u.x > a.width + l || u.y > a.height + l)) continue;
		let d = null, f = s;
		if (n.id !== r && s) for (let e of o) {
			if (e.members[0].id === r || !c && e.kind !== n.category) continue;
			let t = Math.hypot(u.x - e.x, u.y - e.y);
			t < f && (d = e, f = t);
		}
		if (!d) o.push({
			kind: n.category,
			x: u.x,
			y: u.y,
			lng: e,
			lat: i,
			members: [n]
		});
		else {
			let t = d.members.length;
			d.x = (d.x * t + u.x) / (t + 1), d.y = (d.y * t + u.y) / (t + 1), d.lng = (d.lng * t + e) / (t + 1), d.lat = (d.lat * t + i) / (t + 1), d.kind !== n.category && (d.kind = "mixed"), d.members.push(n);
		}
	}
	return o;
}
// src/map/occlusion.ts
function Kt(e, t, n) {
	let r = e.map((e) => ({
		x: Math.max(0, e.x),
		y: Math.max(0, e.y),
		r: Math.min(t, e.x + e.w),
		b: Math.min(n, e.y + e.h)
	})).filter((e) => e.r > e.x && e.b > e.y), i = [...new Set(r.flatMap((e) => [e.y, e.b]))].sort((e, t) => e - t), a = [];
	for (let e = 0; e < i.length - 1; e++) {
		let t = i[e], n = i[e + 1], o = r.filter((e) => e.y < n && e.b > t).map((e) => [e.x, e.r]).sort((e, t) => e[0] - t[0]), s;
		for (let e of o) s && e[0] <= s[1] ? s[1] = Math.max(s[1], e[1]) : (s && a.push({
			x: s[0],
			y: t,
			w: s[1] - s[0],
			h: n - t
		}), s = [...e]);
		s && a.push({
			x: s[0],
			y: t,
			w: s[1] - s[0],
			h: n - t
		});
	}
	return a;
}
function qt(e, t, n) {
	return `M0 0H${t}V${n}H0Z` + Kt(e, t, n).map((e) => `M${e.x} ${e.y}h${e.w}v${e.h}h${-e.w}Z`).join("");
}
// src/social/virtual-scene-adapter.ts
var Jt = Object.freeze({
	id: "demo-neighborhood",
	origin: [-122.6685, 45.5185],
	metresPerUnit: 3,
	width: 160,
	height: 120,
	label: "FICTIONAL DEMO SCENE · NOT REAL HOMES OR PEOPLE"
});
function Yt(e, t) {
	if (!Number.isFinite(e) || !Number.isFinite(t)) throw Error("Invalid fixture coordinate");
	let [n, r] = Jt.origin, i = 111320;
	return [n + e * Jt.metresPerUnit / (i * Math.cos(r * Math.PI / 180)), r + t * Jt.metresPerUnit / i];
}
// src/map/afterz-scene.ts
var Xt = 111320, [Zt, Qt] = Jt.origin;
Xt * Math.cos(Qt * Math.PI / 180), `${128 .toFixed(1)}`;
// node_modules/@mapbox/point-geometry/index.js
function $t(e, t) {
	this.x = e, this.y = t;
}
$t.prototype = {
	clone() {
		return new $t(this.x, this.y);
	},
	add(e) {
		return this.clone()._add(e);
	},
	sub(e) {
		return this.clone()._sub(e);
	},
	multByPoint(e) {
		return this.clone()._multByPoint(e);
	},
	divByPoint(e) {
		return this.clone()._divByPoint(e);
	},
	mult(e) {
		return this.clone()._mult(e);
	},
	div(e) {
		return this.clone()._div(e);
	},
	rotate(e) {
		return this.clone()._rotate(e);
	},
	rotateAround(e, t) {
		return this.clone()._rotateAround(e, t);
	},
	matMult(e) {
		return this.clone()._matMult(e);
	},
	unit() {
		return this.clone()._unit();
	},
	perp() {
		return this.clone()._perp();
	},
	round() {
		return this.clone()._round();
	},
	mag() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	},
	equals(e) {
		return this.x === e.x && this.y === e.y;
	},
	dist(e) {
		return Math.sqrt(this.distSqr(e));
	},
	distSqr(e) {
		let t = e.x - this.x, n = e.y - this.y;
		return t * t + n * n;
	},
	angle() {
		return Math.atan2(this.y, this.x);
	},
	angleTo(e) {
		return Math.atan2(this.y - e.y, this.x - e.x);
	},
	angleWith(e) {
		return this.angleWithSep(e.x, e.y);
	},
	angleWithSep(e, t) {
		return Math.atan2(this.x * t - this.y * e, this.x * e + this.y * t);
	},
	_matMult(e) {
		let t = e[0] * this.x + e[1] * this.y, n = e[2] * this.x + e[3] * this.y;
		return this.x = t, this.y = n, this;
	},
	_add(e) {
		return this.x += e.x, this.y += e.y, this;
	},
	_sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	},
	_mult(e) {
		return this.x *= e, this.y *= e, this;
	},
	_div(e) {
		return this.x /= e, this.y /= e, this;
	},
	_multByPoint(e) {
		return this.x *= e.x, this.y *= e.y, this;
	},
	_divByPoint(e) {
		return this.x /= e.x, this.y /= e.y, this;
	},
	_unit() {
		return this._div(this.mag()), this;
	},
	_perp() {
		let e = this.y;
		return this.y = this.x, this.x = -e, this;
	},
	_rotate(e) {
		let t = Math.cos(e), n = Math.sin(e), r = t * this.x - n * this.y, i = n * this.x + t * this.y;
		return this.x = r, this.y = i, this;
	},
	_rotateAround(e, t) {
		let n = Math.cos(e), r = Math.sin(e), i = t.x + n * (this.x - t.x) - r * (this.y - t.y), a = t.y + r * (this.x - t.x) + n * (this.y - t.y);
		return this.x = i, this.y = a, this;
	},
	_round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	},
	constructor: $t
}, $t.convert = function(e) {
	if (e instanceof $t) return e;
	if (Array.isArray(e)) return new $t(+e[0], +e[1]);
	if (e.x !== void 0 && e.y !== void 0) return new $t(+e.x, +e.y);
	throw Error("Expected [x, y] or {x, y} point format");
};
// node_modules/@mapbox/vector-tile/index.js
var en = class {
	constructor(e, t, n, r, i) {
		for (this.properties = Object.create(null), this.extent = n, this.type = 0, this.id = void 0, this._pbf = e, this._geometry = -1, this._keys = r, this._values = i; e.pos < t;) {
			let t = e.readVarint();
			if (t === 8) this.id = e.readVarint();
			else if (t === 18) {
				let t = e.readVarint() + e.pos;
				for (; e.pos < t;) {
					let t = r[e.readVarint()], n = i[e.readVarint()];
					this.properties[t] = n;
				}
			} else t === 24 ? this.type = e.readVarint() : (t === 34 && (this._geometry = e.pos), e.skip(t));
		}
	}
	loadGeometry() {
		if (this._geometry < 0) throw Error("feature has no geometry");
		let e = this._pbf;
		e.pos = this._geometry;
		let t = e.readVarint() + e.pos, n = [], r, i = 1, a = 0, o = 0, s = 0;
		for (; e.pos < t;) {
			if (a <= 0) {
				let t = e.readVarint();
				if (i = t & 7, a = t >> 3, a === 0) continue;
			}
			if (a--, i === 1) o += e.readSVarint(), s += e.readSVarint(), r && n.push(r), r = [new $t(o, s)];
			else if (i === 2) o += e.readSVarint(), s += e.readSVarint(), r && r.push(new $t(o, s));
			else if (i === 7) r && r.push(r[0].clone());
			else throw Error(`unknown command ${i}`);
		}
		return r && n.push(r), n;
	}
	bbox() {
		if (this._geometry < 0) throw Error("feature has no geometry");
		let e = this._pbf;
		e.pos = this._geometry;
		let t = e.readVarint() + e.pos, n = 1, r = 0, i = 0, a = 0, o = Infinity, s = -Infinity, c = Infinity, l = -Infinity;
		for (; e.pos < t;) {
			if (r <= 0) {
				let t = e.readVarint();
				if (n = t & 7, r = t >> 3, r === 0) continue;
			}
			if (r--, n === 1 || n === 2) i += e.readSVarint(), a += e.readSVarint(), i < o && (o = i), i > s && (s = i), a < c && (c = a), a > l && (l = a);
			else if (n !== 7) throw Error(`unknown command ${n}`);
		}
		return [
			o,
			c,
			s,
			l
		];
	}
	toGeoJSON(e, t, n) {
		let r = this.extent * 2 ** n, i = this.extent * e, a = this.extent * t, o = this.loadGeometry();
		function s(e) {
			return [(e.x + i) * 360 / r - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e.y + a) * 2 / r) * Math.PI)) - 90];
		}
		function c(e) {
			return e.map(s);
		}
		let l;
		if (this.type === 1) {
			let e = [];
			for (let t of o) e.push(t[0]);
			let t = c(e);
			l = e.length === 1 ? {
				type: "Point",
				coordinates: t[0]
			} : {
				type: "MultiPoint",
				coordinates: t
			};
		} else if (this.type === 2) {
			let e = o.map(c);
			l = e.length === 1 ? {
				type: "LineString",
				coordinates: e[0]
			} : {
				type: "MultiLineString",
				coordinates: e
			};
		} else if (this.type === 3) {
			let e = tn(o), t = [];
			for (let n of e) t.push(n.map(c));
			l = t.length === 1 ? {
				type: "Polygon",
				coordinates: t[0]
			} : {
				type: "MultiPolygon",
				coordinates: t
			};
		} else throw Error("unknown feature type");
		let u = {
			type: "Feature",
			geometry: l,
			properties: this.properties
		};
		return this.id != null && (u.id = this.id), u;
	}
};
en.types = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
];
function tn(e) {
	let t = e.length;
	if (t <= 1) return [e];
	let n = [], r, i;
	for (let a = 0; a < t; a++) {
		let t = nn(e[a]);
		t !== 0 && (i === void 0 && (i = t < 0), i === t < 0 ? (r && n.push(r), r = [e[a]]) : r && r.push(e[a]));
	}
	return r && n.push(r), n;
}
function nn(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
var rn = class {
	constructor(e, t) {
		for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = e, this._keys = [], this._values = [], this._features = [], t === void 0 && (t = e.length); e.pos < t;) {
			let t = e.readVarint();
			t === 10 ? this.name = e.readString() : t === 18 ? (this._features.push(e.pos), e.skip(t)) : t === 26 ? this._keys.push(e.readString()) : t === 34 ? this._values.push(an(e)) : t === 40 ? this.extent = e.readVarint() : t === 120 ? this.version = e.readVarint() : e.skip(t);
		}
		this.length = this._features.length;
	}
	feature(e) {
		if (e < 0 || e >= this._features.length) throw Error("feature index out of bounds");
		this._pbf.pos = this._features[e];
		let t = this._pbf.readVarint() + this._pbf.pos;
		return new en(this._pbf, t, this.extent, this._keys, this._values);
	}
};
function an(e) {
	let t = null, n = e.readVarint() + e.pos;
	for (; e.pos < n;) {
		let n = e.readVarint();
		t = n === 10 ? e.readString() : n === 21 ? e.readFloat() : n === 25 ? e.readDouble() : n === 32 ? e.readVarint(!0) : n === 40 ? e.readVarint() : n === 48 ? e.readSVarint() : n === 56 ? e.readBoolean() : (e.skip(n), null);
	}
	if (t == null) throw Error("unknown feature value");
	return t;
}
var on = class {
	constructor(e, t = e.length) {
		let n = Object.create(null);
		for (; e.pos < t;) {
			let t = e.readVarint();
			if (t === 26) {
				let t = new rn(e, e.readVarint() + e.pos);
				t.length && (n[t.name] = t);
			} else e.skip(t);
		}
		this.layers = n;
	}
}, sn = 4294967296, cn = 12, ln = typeof TextDecoder > "u" ? null : new TextDecoder("utf-8"), un = 0, dn = 1, fn = 2, pn = 5, mn = class {
	constructor(e) {
		this.buf = ArrayBuffer.isView(e) ? e : new Uint8Array(e), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
	}
	readFields(e, t, n = this.length) {
		let r;
		for (; r = this.nextField(n);) e(r, t, this);
		return t;
	}
	readMessage(e, t) {
		return this.readFields(e, t, this.readVarint() + this.pos);
	}
	readFixed32() {
		let e = this.dataView.getUint32(this.pos, !0);
		return this.pos += 4, e;
	}
	readSFixed32() {
		let e = this.dataView.getInt32(this.pos, !0);
		return this.pos += 4, e;
	}
	readFixed64() {
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * sn;
		return this.pos += 8, e;
	}
	readSFixed64() {
		let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * sn;
		return this.pos += 8, e;
	}
	readFloat() {
		let e = this.dataView.getFloat32(this.pos, !0);
		return this.pos += 4, e;
	}
	readDouble() {
		let e = this.dataView.getFloat64(this.pos, !0);
		return this.pos += 8, e;
	}
	readVarint(e) {
		let t = this.buf, n = t[this.pos++];
		if (n < 128) return n;
		let r = n & 127, i;
		return i = t[this.pos++], r |= (i & 127) << 7, i < 128 || (i = t[this.pos++], r |= (i & 127) << 14, i < 128) || (i = t[this.pos++], r |= (i & 127) << 21, i < 128) ? r : (i = t[this.pos], r |= (i & 15) << 28, hn(r, e, this));
	}
	readSVarint() {
		let e = this.readVarint();
		return e % 2 == 1 ? (e + 1) / -2 : e / 2;
	}
	readBoolean() {
		return !!this.readVarint();
	}
	readString() {
		let e = this.readVarint() + this.pos, t = this.pos;
		return this.pos = e, e - t >= cn && ln ? ln.decode(this.buf.subarray(t, e)) : _n(this.buf, t, e);
	}
	readBytes() {
		let e = this.readVarint() + this.pos, t = this.buf.subarray(this.pos, e);
		return this.pos = e, t;
	}
	readPackedVarint(e = [], t) {
		let n = this.readPackedEnd();
		for (; this.pos < n;) e.push(this.readVarint(t));
		return e;
	}
	readPackedSVarint(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSVarint());
		return e;
	}
	readPackedBoolean(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readBoolean());
		return e;
	}
	readPackedFloat(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFloat());
		return e;
	}
	readPackedDouble(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readDouble());
		return e;
	}
	readPackedFixed32(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFixed32());
		return e;
	}
	readPackedSFixed32(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSFixed32());
		return e;
	}
	readPackedFixed64(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readFixed64());
		return e;
	}
	readPackedSFixed64(e = []) {
		let t = this.readPackedEnd();
		for (; this.pos < t;) e.push(this.readSFixed64());
		return e;
	}
	readPackedEnd() {
		return this.type === fn ? this.readVarint() + this.pos : this.pos + 1;
	}
	nextField(e = this.length) {
		if (this.pos === this._valueStart && this.skip(this.type), this.pos >= e) return 0;
		let t = this.readVarint();
		return this.type = t & 7, this._valueStart = this.pos, t >>> 3;
	}
	skip(e) {
		let t = e & 7;
		if (t === un) for (; this.buf[this.pos++] > 127;);
		else if (t === fn) this.pos = this.readVarint() + this.pos;
		else if (t === pn) this.pos += 4;
		else if (t === dn) this.pos += 8;
		else throw Error(`Unimplemented type: ${t}`);
	}
};
function hn(e, t, n) {
	let r = n.buf, i, a;
	if (a = r[n.pos++], i = (a & 112) >> 4, a < 128 || (a = r[n.pos++], i |= (a & 127) << 3, a < 128) || (a = r[n.pos++], i |= (a & 127) << 10, a < 128) || (a = r[n.pos++], i |= (a & 127) << 17, a < 128) || (a = r[n.pos++], i |= (a & 127) << 24, a < 128) || (a = r[n.pos++], i |= (a & 1) << 31, a < 128)) return gn(e, i, t);
	throw Error("Expected varint not more than 10 bytes");
}
function gn(e, t, n) {
	return n ? t * 4294967296 + (e >>> 0) : (t >>> 0) * 4294967296 + (e >>> 0);
}
function _n(e, t, n) {
	let r = "", i = t;
	for (; i < n;) {
		let t = e[i], a = null, o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
		if (i + o > n) break;
		let s, c, l;
		o === 1 ? t < 128 && (a = t) : o === 2 ? (s = e[i + 1], (s & 192) == 128 && (a = (t & 31) << 6 | s & 63, a <= 127 && (a = null))) : o === 3 ? (s = e[i + 1], c = e[i + 2], (s & 192) == 128 && (c & 192) == 128 && (a = (t & 15) << 12 | (s & 63) << 6 | c & 63, (a <= 2047 || a >= 55296 && a <= 57343) && (a = null))) : o === 4 && (s = e[i + 1], c = e[i + 2], l = e[i + 3], (s & 192) == 128 && (c & 192) == 128 && (l & 192) == 128 && (a = (t & 15) << 18 | (s & 63) << 12 | (c & 63) << 6 | l & 63, (a <= 65535 || a >= 1114112) && (a = null))), a === null ? (a = 65533, o = 1) : a > 65535 && (a -= 65536, r += String.fromCharCode(a >>> 10 & 1023 | 55296), a = 56320 | a & 1023), r += String.fromCharCode(a), i += o;
	}
	return r;
}
var vn = {
	provenance: {
		provider: "CARTO / OpenStreetMap",
		style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
		tile: "https://tiles.basemaps.cartocdn.com/v/20261026-01/vectortiles/carto.streets/v2/15/5218/11720.mvt",
		retrieved: "2026-11-07",
		sourceLayer: "buildings",
		purpose: "Synthetic demo placement only. No real gathering, resident, address or owner-address association. Footprints retained for local verification, never a fallback for unavailable live data.",
		selection: "Four unique footprint centers, separated by at least 768 meters in this sourced tile. Fictional invitations only."
	},
	anchors: [
		{
			sourceFeatureId: "35184479630125",
			coordinate: [-122.66242727637291, 45.51401773278032],
			height: 5,
			geometry: {
				type: "Polygon",
				coordinates: [[
					[-122.66267269849777, 45.514059082215425],
					[-122.66259759664536, 45.514059082215425],
					[-122.66259759664536, 45.514109829115455],
					[-122.66218185424805, 45.51410794960145],
					[-122.66218185424805, 45.51392563644518],
					[-122.66267269849777, 45.51392563644518],
					[-122.66267269849777, 45.514059082215425]
				]]
			}
		},
		{
			sourceFeatureId: "35184619428726",
			coordinate: [-122.67325669527054, 45.52179275766085],
			height: 8,
			geometry: {
				type: "Polygon",
				coordinates: [[
					[-122.67345517873764, 45.52181906730303],
					[-122.6734310388565, 45.52186416944048],
					[-122.67335057258606, 45.52186416944048],
					[-122.67305821180344, 45.52178524067625],
					[-122.67309308052063, 45.52172134588122],
					[-122.67345517873764, 45.52181906730303]
				]]
			}
		},
		{
			sourceFeatureId: "35184740424934",
			coordinate: [-122.66295701265335, 45.52137462135276],
			height: 5,
			geometry: {
				type: "Polygon",
				coordinates: [[
					[-122.66290605068207, 45.521309786492054],
					[-122.66293287277222, 45.521341734132335],
					[-122.66297847032547, 45.52138119883938],
					[-122.66304284334183, 45.52142066351874],
					[-122.66304284334183, 45.521437576944294],
					[-122.66287386417389, 45.52143945621347],
					[-122.66287118196487, 45.521309786492054],
					[-122.66290605068207, 45.521309786492054]
				]]
			}
		},
		{
			sourceFeatureId: "35184740424676",
			coordinate: [-122.67341628670692, 45.514891701409724],
			height: 5,
			geometry: {
				type: "Polygon",
				coordinates: [[
					[-122.67351150512695, 45.51498943477819],
					[-122.6733210682869, 45.51494056815761],
					[-122.67336934804916, 45.51484659376797],
					[-122.67332643270493, 45.5148353168307],
					[-122.67334789037704, 45.51479396804126],
					[-122.67351150512695, 45.51483719632037],
					[-122.67351150512695, 45.51498943477819]
				]]
			}
		}
	]
};
// src/social/demo-houses.ts
function yn(e = 20261106) {
	let t = e >>> 0, n = () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296), r = [...vn.anchors];
	for (let e = r.length - 1; e > 0; e--) {
		let t = Math.floor(n() * (e + 1));
		[r[e], r[t]] = [r[t], r[e]];
	}
	return r.map(({ coordinate: e }) => ({
		kind: "virtual-demo-scene",
		sceneId: Jt.id,
		x: (e[0] - Jt.origin[0]) * 111320 * Math.cos(Jt.origin[1] * Math.PI / 180) / Jt.metresPerUnit,
		y: (e[1] - Jt.origin[1]) * 111320 / Jt.metresPerUnit,
		notDirections: !0
	}));
}
// src/map/afterz-detail-source.ts
var bn = "https://tiles.basemaps.cartocdn.com/v/20261026-01/vectortiles/carto.streets/v2/15/5218/11720.mvt", xn = "demo-afterz-detail-carto", Sn = Object.freeze({
	bytes: 1048576,
	layers: 32,
	features: 8192,
	buildingFeatures: 2048,
	fields: 65536,
	vertices: 32768,
	featureVertices: 8192,
	rings: 4096,
	timeoutMs: 8e3,
	attempts: 2
}), Cn = {
	x: 5218,
	y: 11720,
	z: 15
}, wn = yn().map((e, t) => ({
	id: `fixed-detail-${t}`,
	coordinate: Yt(e.x, e.y)
}));
function V() {
	throw Error("Invalid or over-budget Afterz detail tile");
}
function Tn(e, t, n) {
	let r = 0;
	for (let i = 0; i < 10; i++) {
		t.pos >= n && V();
		let a = e[t.pos++];
		if (i === 9 && a > 1 && V(), r += (a & 127) * 2 ** (i * 7), !(a & 128)) return r;
	}
	return V();
}
function En(e, t, n, r) {
	let i = { pos: t.start };
	for (; i.pos < t.end;) {
		++n.fields > Sn.fields && V();
		let a = Tn(e, i, t.end);
		(!Number.isSafeInteger(a) || a < 8 || a > 4294967295) && V();
		let o = {
			number: Math.floor(a / 8),
			wire: a % 8,
			start: i.pos,
			end: i.pos
		};
		if (o.wire === 0) o.value = Tn(e, i, t.end);
		else if (o.wire === 1) i.pos += 8;
		else if (o.wire === 5) i.pos += 4;
		else if (o.wire === 2) {
			let n = Tn(e, i, t.end);
			(!Number.isSafeInteger(n) || n < 0) && V(), o.start = i.pos, i.pos += n;
		} else V();
		i.pos > t.end && V(), o.end = i.pos, r(o);
	}
}
function Dn(e, t) {
	e.wire !== t && V();
}
function On(e, t, n) {
	let r = { pos: t.start }, i = !1, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0;
	for (; r.pos < t.end;) {
		let f = Tn(e, r, t.end), p = f % 8, m = Math.floor(f / 8);
		if ((!Number.isSafeInteger(f) || m < 1 || m > Sn.featureVertices) && V(), p === 7) (m !== 1 || !i || a < 3 || d + s * u - l * c === 0) && V(), i = !1;
		else if (p === 1 || p === 2) {
			p === 1 ? ((m !== 1 || i || ++n.rings > Sn.rings) && V(), i = !0, a = 0, d = 0) : i || V();
			for (let n = 0; n < m; n++) {
				let n = Tn(e, r, t.end), i = Tn(e, r, t.end);
				(n > 4294967295 || i > 4294967295) && V();
				let o = s + (n % 2 ? -(n + 1) / 2 : n / 2), f = c + (i % 2 ? -(i + 1) / 2 : i / 2);
				Number.isSafeInteger(o) && Number.isSafeInteger(f) || V(), a === 0 ? (l = o, u = f) : d += s * f - o * c, s = o, c = f, a++;
			}
		} else V();
		n.vertices += m, o += m, (n.vertices > Sn.vertices || o > Sn.featureVertices) && V();
	}
	(i || !o) && V();
}
function kn(e) {
	(!e.byteLength || e.byteLength > Sn.bytes) && V();
	let t = {
		fields: 0,
		features: 0,
		vertices: 0,
		rings: 0
	}, n = 0, r = /* @__PURE__ */ new Set();
	En(e, {
		start: 0,
		end: e.byteLength
	}, t, (i) => {
		if (i.number !== 3) return;
		Dn(i, 2), ++n > Sn.layers && V();
		let a = "", o = 4096, s = [];
		En(e, i, t, (n) => {
			n.number === 1 ? (Dn(n, 2), a = new TextDecoder("utf-8", { fatal: !0 }).decode(e.subarray(n.start, n.end))) : n.number === 2 ? (Dn(n, 2), ++t.features > Sn.features && V(), s.push(n)) : n.number === 3 ? Dn(n, 2) : n.number === 4 ? (Dn(n, 2), En(e, n, t, () => {})) : n.number === 5 ? (Dn(n, 0), o = n.value) : n.number === 15 && (Dn(n, 0), n.value !== 1 && n.value !== 2 && V());
		}), (!a || r.has(a) || !Number.isInteger(o) || o < 1 || o > 65536) && V(), r.add(a), a === "buildings" && s.length > Sn.buildingFeatures && V();
		for (let n of s) {
			let r = 0, i;
			En(e, n, t, (t) => {
				if (t.number === 1) Dn(t, 0);
				else if (t.number === 2) {
					Dn(t, 2);
					let n = { pos: t.start }, r = 0;
					for (; n.pos < t.end;) Tn(e, n, t.end), ++r > 4096 && V();
					r % 2 && V();
				} else t.number === 3 ? (Dn(t, 0), r = t.value) : t.number === 4 && (Dn(t, 2), i && V(), i = t);
			}), (r < 1 || r > 3 || !i) && V(), a === "buildings" && r === 3 && On(e, i, t);
		}
	}), n || V();
}
function An(e) {
	kn(e);
	let t = new on(new mn(e)).layers.buildings;
	if (!t) return [];
	let n = {
		source: xn,
		sourceLayer: "buildings",
		hasExtrusion: !1
	}, r = [];
	for (let e = 0; e < t.length; e++) {
		let n = t.feature(e);
		if (n.type !== 3) continue;
		let i = n.toGeoJSON(Cn.x, Cn.y, Cn.z), { height: a, render_height: o, min_height: s, render_min_height: c, layer: l } = n.properties;
		r.push({
			id: n.id,
			geometry: i.geometry,
			properties: {
				height: a,
				render_height: o,
				min_height: s,
				render_min_height: c,
				layer: l
			}
		});
	}
	let i = c(wn, s(r, n), !0), a = /* @__PURE__ */ new Map();
	for (let e of i) e.building && a.set(e.building.key, e.building);
	return [...a.values()].slice(0, 4);
}
async function jn(e, t) {
	if (!e.ok || !e.body || t.aborted) throw Error("Afterz detail request unavailable");
	let n = Number(e.headers.get("content-length"));
	Number.isFinite(n) && n > Sn.bytes && (e.body.cancel().catch(() => {}), V());
	let r = e.body.getReader(), i = [], a = 0, o = () => {
		r.cancel().catch(() => {});
	};
	t.addEventListener("abort", o, { once: !0 });
	try {
		for (;;) {
			if (t.aborted) throw Error("Afterz detail request timed out");
			let { done: e, value: n } = await r.read();
			if (e) break;
			a += n.byteLength, a > Sn.bytes && (o(), V()), i.push(n);
		}
		if (t.aborted) throw Error("Afterz detail request timed out");
		let e = new Uint8Array(a), n = 0;
		for (let t of i) e.set(t, n), n += t.byteLength;
		return e;
	} finally {
		t.removeEventListener("abort", o), r.releaseLock();
	}
}
function Mn(e) {
	function t(e) {
		e && typeof e == "object" && (Object.values(e).forEach(t), Object.freeze(e));
	}
	return t(e), e;
}
function Nn(e = {}) {
	let t = 0, n, r, i = Object.freeze([]), a = Math.min(Sn.timeoutMs, Math.max(1, Number.isFinite(e.timeoutMs) ? e.timeoutMs : Sn.timeoutMs));
	return function({ retry: o = !1 } = {}) {
		if (r) return Promise.resolve(r);
		if (n) return n;
		if (t >= Sn.attempts || t > 0 && !o) return Promise.resolve(i);
		t++;
		let s = new AbortController(), c, l = new Promise((e, t) => {
			c = setTimeout(() => {
				s.abort(), t(/* @__PURE__ */ Error("Afterz detail request timed out"));
			}, a);
		}), u = Promise.resolve().then(async () => {
			let t = await jn(await (e.fetch ?? globalThis.fetch)(bn, {
				signal: s.signal,
				credentials: "omit",
				referrerPolicy: "no-referrer",
				redirect: "error",
				mode: "cors"
			}), s.signal);
			if (s.signal.aborted) throw Error("Afterz detail request timed out");
			return Mn(An(t));
		});
		return n = Promise.race([u, l]).then((e) => (r = e, e)).catch(() => i).finally(() => {
			clearTimeout(c), n = void 0;
		}), n;
	};
}
Nn();
// src/map/model-runtime.ts
function Pn(e) {
	let t = 2166136261;
	for (let n of String(e)) t = Math.imul(t ^ n.charCodeAt(0), 16777619);
	return (t >>> 0) / 4294967296;
}
function Fn(e) {
	let t = e.category.toLowerCase(), n = (e.boardFamily || t).toLowerCase();
	if (e.mode === "boardz") {
		if (n === "houz" || n === "housing") {
			let t = String(e.details?.listingKind || "").toLowerCase();
			if (![
				"looking",
				"forming",
				"offering",
				"managed"
			].includes(t)) throw Error("Housing waypoint needs an explicit listingKind");
			return `family-${t}`;
		}
		return `family-${n}`;
	}
	return e.mode === "outzide" ? `outzide-${t === "dayuse" ? "day-use" : t === "coastcamp" ? "camp" : t}` : `placez-${t}`;
}
function In(e) {
	return e.mode === "outzide" ? `outzide-new/${Fn(e)}.svg` : `${e.mode === "boardz" ? "completion" : "package"}/${Fn(e)}.svg`;
}
function Ln(e) {
	let t = e.match(/\bviewBox\s*=\s*["']([^"']+)["']/i)?.[1].trim().split(/[\s,]+/).map(Number), n = e.match(/<ellipse\b[^>]*class=["'][^"']*\bwp-ground\b[^"']*["'][^>]*>/i)?.[0], r = Number(n?.match(/\bcy=["']([^"']+)["']/)?.[1]);
	if (!t || t.length !== 4 || !t.every(Number.isFinite) || t[2] <= 0 || t[3] <= 0 || !Number.isFinite(r)) return null;
	let i = Infinity;
	for (let t of e.matchAll(/<path\b[^>]*\bdata-role=["']rim["'][^>]*>/g)) {
		let e = t[0].match(/\bd=["']([^"']+)["']/)?.[1];
		if (!e || /[a-kno-y]/i.test(e.replace(/[eE][+-]?\d+/g, "")) || /[^\d\s.,+\-MLZ]/.test(e)) continue;
		let n = [...e.matchAll(/[ML]\s*([+-]?[\d.]+)[,\s]+([+-]?[\d.]+)/g)];
		for (let e of n) i = Math.min(i, Number(e[2]));
	}
	return Number.isFinite(i) ? {
		viewBox: t,
		headTop: i,
		groundY: r,
		nominalHeadWidth: 100
	} : null;
}
function Rn(e, t) {
	let n = Ln(e);
	return n ? (n.viewBox[1] + n.viewBox[3] - n.groundY) * t / n.nominalHeadWidth : 0;
}
function zn(e, t) {
	let n = Ln(e);
	return Math.max(72, n ? (n.groundY - n.viewBox[1]) * t / n.nominalHeadWidth : 72);
}
// src/map/waypoint-interaction.ts
function Bn(e) {
	return {
		pointerId: e.pointerId,
		x: e.clientX,
		y: e.clientY,
		moved: !1,
		cancelled: !1
	};
}
function Vn(e, t) {
	t.pointerId === e.pointerId && Math.hypot(t.clientX - e.x, t.clientY - e.y) > 8 && (e.moved = !0);
}
function Hn(e, t) {
	return t !== 0 && !!e && (e.moved || e.cancelled);
}
function Un(e, t = window) {
	let n = null, r = (e) => e instanceof Element && !!e.closest("[data-map-waypoint]"), i = (e) => {
		n = r(e.target) ? Bn(e) : null;
	}, a = (e) => {
		n && Vn(n, e);
	}, o = (e) => {
		n?.pointerId === e.pointerId && (n.cancelled = !0);
	}, s = (e) => {
		let t = r(e.target) && Hn(n, e.detail);
		n = null, t && (e.preventDefault(), e.stopImmediatePropagation());
	};
	return e.addEventListener("pointerdown", i, !0), e.addEventListener("click", s, !0), t.addEventListener("pointermove", a, !0), t.addEventListener("pointerup", a, !0), t.addEventListener("pointercancel", o, !0), () => {
		e.removeEventListener("pointerdown", i, !0), e.removeEventListener("click", s, !0), t.removeEventListener("pointermove", a, !0), t.removeEventListener("pointerup", a, !0), t.removeEventListener("pointercancel", o, !0);
	};
}
// src/map/adult-waypoint.ts
var Wn = "M13 2c1 6-5 7-5 11-2-1-3-3-3-3-4 8 1 12 7 12 7 0 10-8 5-13 0 3-2 4-2 4 1-6-2-11-2-11Z";
function Gn(e) {
	let t = [...e.matchAll(/[ML]\s*([+-]?[\d.]+)[,\s]+([+-]?[\d.]+)/g)].map((e) => [Number(e[1]), Number(e[2])]);
	return t.length ? {
		minX: Math.min(...t.map((e) => e[0])),
		maxX: Math.max(...t.map((e) => e[0])),
		minY: Math.min(...t.map((e) => e[1])),
		maxY: Math.max(...t.map((e) => e[1]))
	} : null;
}
function Kn(e, t) {
	let n = e.querySelector(".wp-icon"), r = n && Gn(n.innerHTML);
	if (!n || !r) return !1;
	let i = Math.max(r.maxX - r.minX, r.maxY - r.minY), a = (r.minX + r.maxX - i) / 2, o = (r.minY + r.maxY - i) / 2, s = `<path d="${Wn}"/>`;
	n.setAttribute("fill", "none"), n.removeAttribute("stroke"), n.removeAttribute("stroke-width"), n.innerHTML = `<g transform="translate(${a} ${o}) scale(${i / 24})" fill="none" stroke="url(#adult-flame-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><g class="flame-live"><g stroke="#FF7B00" stroke-width="2.9" opacity=".38">${s}</g>${s}<g transform="translate(12 22.5) scale(.52) translate(-12 -22)"><g class="flame-inner" stroke="#FFB03A">${s}</g></g></g></g>`;
	let c = t.createElementNS("http://www.w3.org/2000/svg", "defs");
	c.innerHTML = "<linearGradient id=\"adult-flame-grad\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#FF0000\"/><stop offset=\"1\" stop-color=\"#FF7B00\"/></linearGradient><filter id=\"adult-soft\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"1.8\"/></filter>", e.prepend(c);
	let l = Gn(Array.from(e.querySelectorAll("[data-role=\"rim\"]")).map((e) => e.getAttribute("d") || "").join(" "));
	if (l) {
		let n = (l.maxX - l.minX) / 52, r = (l.minX + l.maxX) / 2, i = l.minY, a = t.createElementNS("http://www.w3.org/2000/svg", "g");
		a.setAttribute("class", "adult-steam"), a.setAttribute("aria-hidden", "true"), a.setAttribute("transform", `translate(${r} ${i + 32 * n}) scale(${n})`), a.innerHTML = [
			[
				-9,
				4.4,
				0
			],
			[
				.5,
				5.3,
				1.5
			],
			[
				9.5,
				3.9,
				2.6
			]
		].map(([e, t, n]) => `<path class="steam-wisp" style="animation-duration:${t}s;animation-delay:calc(var(--phase,0s) - ${n}s)" d="M${e} -36C${e - 3.5} -45 ${e + 3.5} -51 ${e} -61" fill="none" stroke="#e8e8ee" stroke-width="2.6" stroke-linecap="round" opacity="0" filter="url(#adult-soft)"/>`).join(""), e.appendChild(a);
	}
	return !0;
}
// src/map/waypointScenes.ts
var qn = "#E6F5FF", Jn = "#D6F5F5", Yn = "#7d5230", Xn = "#63422a", Zn = "<path d=\"M0 0 Q3.2 -2.4 6.4 0 Q3.2 2.4 0 0Z\" fill=\"#9db8a6\" stroke=\"" + qn + "\" stroke-width=\".5\"/>", Qn = {
	ATV: "<circle class=\"sc-muda\" cx=\"27\" cy=\"90\" r=\"2.3\" fill=\"" + Yn + "\" opacity=\"0\"/><circle class=\"sc-muda\" cx=\"24\" cy=\"84\" r=\"1.5\" fill=\"" + Xn + "\" opacity=\"0\"/><circle class=\"sc-mudb\" cx=\"75\" cy=\"90\" r=\"2\" fill=\"" + Yn + "\" opacity=\"0\"/><circle class=\"sc-mudb\" cx=\"79\" cy=\"85\" r=\"1.3\" fill=\"" + Xn + "\" opacity=\"0\"/><ellipse class=\"sc-splat\" cx=\"21\" cy=\"96\" rx=\"5.5\" ry=\"1.7\" fill=\"" + Xn + "\" opacity=\"0\"/><ellipse class=\"sc-splat\" cx=\"80\" cy=\"96\" rx=\"4.5\" ry=\"1.5\" fill=\"" + Xn + "\" opacity=\"0\"/><rect class=\"sc-drip\" x=\"29.5\" y=\"95\" width=\"2.7\" height=\"7.5\" rx=\"1.35\" fill=\"" + Yn + "\" opacity=\"0\"/><rect class=\"sc-drip2\" x=\"67.5\" y=\"95\" width=\"2.4\" height=\"6.5\" rx=\"1.2\" fill=\"" + Yn + "\" opacity=\"0\"/>",
	FISHING: "<g class=\"gs-hook\" opacity=\"0\"><line x1=\"30\" y1=\"0\" x2=\"30\" y2=\"50\" stroke=\"" + qn + "\" stroke-width=\"1\" opacity=\".85\"/><path d=\"M30 50 q1 7 -3 8.5 q-4.5 1.2 -5.2 -3\" fill=\"none\" stroke=\"" + qn + "\" stroke-width=\"1.7\" stroke-linecap=\"round\"/></g><g class=\"gs-splash1\" opacity=\"0\"><ellipse cx=\"32\" cy=\"86\" rx=\"10\" ry=\"2.2\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.2\"/><circle cx=\"26\" cy=\"82\" r=\"1.1\" fill=\"" + Jn + "\"/><circle cx=\"33\" cy=\"80.5\" r=\"1.3\" fill=\"" + Jn + "\"/><circle cx=\"39\" cy=\"82.5\" r=\"1\" fill=\"" + Jn + "\"/></g><g class=\"gs-splash2\" opacity=\"0\"><ellipse cx=\"28\" cy=\"88\" rx=\"8\" ry=\"1.9\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.2\"/><circle cx=\"23\" cy=\"84.5\" r=\"1\" fill=\"" + Jn + "\"/><circle cx=\"30\" cy=\"83\" r=\"1.2\" fill=\"" + Jn + "\"/></g>",
	BOATING: "<ellipse class=\"sc-wake\" cx=\"36\" cy=\"92\" rx=\"10\" ry=\"2\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.3\" opacity=\"0\"/><ellipse class=\"sc-wake\" cx=\"28\" cy=\"95\" rx=\"6\" ry=\"1.4\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.1\" opacity=\"0\"/>",
	CAMP: "<circle class=\"sc-spark\" cx=\"46\" cy=\"183\" r=\"1.15\" fill=\"#FFB35C\" opacity=\"0\"/><circle class=\"sc-spark2\" cx=\"53\" cy=\"185\" r=\".95\" fill=\"#FFB35C\" opacity=\"0\"/><circle class=\"sc-spark\" cx=\"57\" cy=\"181\" r=\".8\" fill=\"#FFD9A0\" opacity=\"0\"/>",
	TRAIL: "<g transform=\"translate(23 45)\"><g class=\"sc-leaf\" opacity=\"0\">" + Zn + "</g></g><g transform=\"translate(29 59)\"><g class=\"sc-leaf2\" opacity=\"0\">" + Zn + "</g></g>",
	"DAY USE": "<g transform=\"translate(24 47)\"><g class=\"sc-leaf\" opacity=\"0\">" + Zn + "</g></g><g transform=\"translate(31 60)\"><g class=\"sc-leaf2\" opacity=\"0\">" + Zn + "</g></g>",
	BEACH: "<path class=\"sc-wave\" d=\"M16 94 q7 -4 14 0 t14 0 14 0 14 0\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\"0\"/>",
	"LAKE / RIVER CAMP": "<path class=\"sc-wave\" d=\"M18 99 q7 -4 14 0 t14 0 14 0 14 0\" fill=\"none\" stroke=\"" + Jn + "\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\"0\"/>",
	SPRING: "<ellipse class=\"sc-puff\" cx=\"44\" cy=\"-9\" rx=\"6\" ry=\"3.4\" fill=\"" + Jn + "\" opacity=\"0\"/><ellipse class=\"sc-puff\" cx=\"57\" cy=\"-13\" rx=\"8\" ry=\"4.4\" fill=\"" + Jn + "\" opacity=\"0\"/>",
	STAY: "<circle class=\"sc-window\" cx=\"50\" cy=\"63\" r=\"4.2\" fill=\"#FFC46B\" opacity=\"0\"/><circle class=\"sc-chimney\" cx=\"64\" cy=\"33\" r=\"2.3\" fill=\"" + Jn + "\" opacity=\"0\"/>",
	WINTER: "<g class=\"sc-flurry\" opacity=\"0\" fill=\"#F0FBFF\"><circle cx=\"25\" cy=\"38\" r=\"1.25\"/><circle cx=\"39\" cy=\"31\" r=\"1.05\"/><circle cx=\"53\" cy=\"43\" r=\"1.3\"/><circle cx=\"67\" cy=\"33\" r=\"1.05\"/><circle cx=\"79\" cy=\"45\" r=\"1.2\"/><path d=\"M18 54 h17\" stroke=\"#F0FBFF\" stroke-width=\"1\" stroke-linecap=\"round\" fill=\"none\"/></g>",
	"WINTER · CLOSED": "<circle class=\"sc-flake\" cx=\"38\" cy=\"33\" r=\"1.45\" fill=\"#F0FBFF\" opacity=\"0\"/>"
}, $n = {
	"DAY USE": "<g class=\"ground-scene\" aria-hidden=\"true\"><polygon points=\"16,164 84,164 76,180 24,180\" fill=\"#B3392E\" stroke=\"#7E241C\" stroke-width=\"1\"/><polygon points=\"16,164 33,164 35,172 20,172\" fill=\"#EDE6D6\" opacity=\".92\"/><polygon points=\"50,164 67,164 65,172 50,172\" fill=\"#EDE6D6\" opacity=\".92\"/><polygon points=\"35,172 50,172 50,180 37,180\" fill=\"#EDE6D6\" opacity=\".92\"/><polygon points=\"65,172 80,172 76,180 63,180\" fill=\"#EDE6D6\" opacity=\".92\"/><path d=\"M24 180 l-1 2.4 M37 180 l-.6 2.4 M50 180 v2.4 M63 180 l.6 2.4 M76 180 l1 2.4\" stroke=\"#7E241C\" stroke-width=\"1\"/><g transform=\"translate(50 174.5)\"><g class=\"gs-ant\" opacity=\"0\"><path d=\"M-4.5 1.2 l-1.8 2 M-1 1.6 l-.8 2.2 M2.5 1.4 l1.6 2 M-4 -1 l-2 -1.8 M3 -1.2 l2 -1.8\" stroke=\"#201409\" stroke-width=\".8\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"-3.6\" cy=\"0\" rx=\"2.1\" ry=\"1.55\" fill=\"#201409\"/><ellipse cx=\"-.4\" cy=\"-.2\" rx=\"1.75\" ry=\"1.45\" fill=\"#2A1A0C\"/><ellipse cx=\"2.9\" cy=\"-.5\" rx=\"1.5\" ry=\"1.4\" fill=\"#201409\"/><path d=\"M3.8 -1.6 q1.8 -1.6 3.2 -1.4 M3.4 -2 q1.2 -2 2.6 -2.2\" stroke=\"#201409\" stroke-width=\".7\" fill=\"none\" stroke-linecap=\"round\"/></g></g></g>",
	SPRING: "<g class=\"ground-scene\" aria-hidden=\"true\"><ellipse cx=\"50\" cy=\"168.5\" rx=\"30\" ry=\"6.5\" fill=\"#0E3A3A\" stroke=\"#3FD9C0\" stroke-opacity=\".35\" stroke-width=\"1\"/><ellipse class=\"gs-poolshine\" cx=\"50\" cy=\"167.5\" rx=\"23\" ry=\"4.4\" fill=\"#7FE8D8\" opacity=\".14\"/><circle class=\"gs-bub b1\" cx=\"41\" cy=\"168\" r=\"2.2\" fill=\"#BFF3EA\" opacity=\".5\"/><circle class=\"gs-bub b2\" cx=\"52\" cy=\"169\" r=\"1.6\" fill=\"#BFF3EA\" opacity=\".5\"/><circle class=\"gs-bub b3\" cx=\"61\" cy=\"168\" r=\"2.6\" fill=\"#BFF3EA\" opacity=\".5\"/><circle class=\"gs-bub b4\" cx=\"47\" cy=\"169.5\" r=\"1.3\" fill=\"#BFF3EA\" opacity=\".5\"/></g>",
	"NUDE RECREATION": "<g class=\"ground-scene\" aria-hidden=\"true\"><g><rect x=\"13\" y=\"159\" width=\"24\" height=\"7\" rx=\"3\" fill=\"#5B7BA5\" transform=\"rotate(-4 25 162)\"/><rect x=\"15\" y=\"153.5\" width=\"20\" height=\"7\" rx=\"3\" fill=\"#8FA98F\" transform=\"rotate(3 25 157)\"/><path d=\"M18 146 h13 l2.5 5.5 h-18 Z\" fill=\"#D8CFAF\"/><circle cx=\"35\" cy=\"163\" r=\"3\" fill=\"#C96F4A\"/></g><g><rect x=\"47\" y=\"152\" width=\"4.5\" height=\"21\" fill=\"#6B4423\"/><rect x=\"81\" y=\"152\" width=\"4.5\" height=\"21\" fill=\"#6B4423\"/><rect x=\"36\" y=\"133\" width=\"62\" height=\"21\" rx=\"2\" fill=\"#A9743F\" stroke=\"#5E3A1A\" stroke-width=\"1.6\"/><line x1=\"38\" y1=\"140\" x2=\"96\" y2=\"140\" stroke=\"#8A5A2B\" stroke-width=\"1\"/><line x1=\"38\" y1=\"147\" x2=\"96\" y2=\"147\" stroke=\"#8A5A2B\" stroke-width=\"1\"/><circle cx=\"40\" cy=\"137\" r=\"1.1\" fill=\"#3E2712\"/><circle cx=\"94\" cy=\"137\" r=\"1.1\" fill=\"#3E2712\"/><circle cx=\"40\" cy=\"150.5\" r=\"1.1\" fill=\"#3E2712\"/><circle cx=\"94\" cy=\"150.5\" r=\"1.1\" fill=\"#3E2712\"/><text class=\"gs-signtext\" x=\"67\" y=\"143.5\" text-anchor=\"middle\" font-size=\"10\" fill=\"#2A1A0C\">CLOTHING</text><text class=\"gs-signtext\" x=\"67\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" fill=\"#2A1A0C\">OPTIONAL</text></g></g>"
};
function er(e) {
	return {
		head: Qn[e] || "",
		ground: $n[e] || ""
	};
}
function tr(e, t, n = {}) {
	if (!e) return "";
	let r = new DOMParser().parseFromString(e, "image/svg+xml"), i = r.documentElement;
	if (i.localName !== "svg" || r.querySelector("parsererror")) return "";
	i.setAttribute("data-reduced", String(!!n.reduced)), i.setAttribute("data-paused", String(!!n.paused)), i.style.setProperty("--phase", `${-Pn(t.id) * 17}s`), i.style.setProperty("--scene-phase", `${-Pn(t.id) * 26}s`), t.accent && i.style.setProperty("--wp-accent", t.accent), t.category === "adult" && !n.mini && (i.setAttribute("data-adult", "true"), i.setAttribute("data-has-logo", String(!!t.logo)), Kn(i, r));
	let a = "instance-" + Array.from(t.id).map((e) => e.charCodeAt(0).toString(16)).join("-") + "-", o = /* @__PURE__ */ new Map();
	if (i.querySelectorAll("[id]").forEach((e) => {
		let t = e.id;
		o.set(t, a + t), e.id = a + t;
	}), i.querySelectorAll("*").forEach((e) => {
		for (let t of Array.from(e.attributes)) {
			let n = t.value;
			for (let [e, r] of o) n = n.split(`url(#${e})`).join(`url(#${r})`), (t.name === "href" || t.name === "xlink:href") && n === "#" + e && (n = "#" + r);
			n !== t.value && e.setAttribute(t.name, n);
		}
	}), t.mode === "outzide" && !n.mini) {
		i.classList.add("oz-svg");
		let e = er(i.getAttribute("aria-label") || "");
		if (e.head && i.querySelector(".wp-head")) {
			let t = r.createElementNS("http://www.w3.org/2000/svg", "g");
			t.setAttribute("class", "scene"), t.setAttribute("aria-hidden", "true"), t.innerHTML = e.head, i.querySelector(".wp-head").appendChild(t);
		}
		if (e.ground) {
			let t = r.createElementNS("http://www.w3.org/2000/svg", "g");
			t.setAttribute("class", "ground-scene-wrap"), t.setAttribute("aria-hidden", "true"), t.innerHTML = e.ground, i.appendChild(t);
		}
	}
	return n.mini && i.setAttribute("data-reduced", "true"), "<span class=\"waypoint-scenes\">" + new XMLSerializer().serializeToString(i) + "</span>";
}
// src/map/boardz-paper-labels.ts
var nr = "zaylist-boardz-label-paper", rr = [
	"icon-image",
	"icon-text-fit",
	"icon-text-fit-padding",
	"icon-offset"
], ir = /* @__PURE__ */ new WeakMap();
function ar(e) {
	ir.delete(e);
}
function or() {
	let e = /* @__PURE__ */ new Uint8Array(8192);
	for (let t = 0; t < 32; t++) for (let n = 0; n < 64; n++) {
		let r = 2 + +(n * 7 % 13 < 3), i = 29 - (n * 11 % 17 < 3);
		if (t < r || t > i || n < 2 || n > 61) continue;
		let a = (n * 17 + t * 11) % 23 == 0 ? -9 : 0, o = (t * 64 + n) * 4;
		e[o] = 224 + a, e[o + 1] = 204 + a, e[o + 2] = 173 + a, e[o + 3] = 242;
	}
	return {
		width: 64,
		height: 32,
		data: e
	};
}
function sr(e, t, n) {
	if (t.type !== "symbol" || !/^place_(hamlet|suburbs)$/.test(t.id)) return !1;
	let r = typeof e.hasImage == "function" && typeof e.addImage == "function", i = ir.get(e);
	if (n === "boardz" && r) return i || (i = /* @__PURE__ */ new Map(), ir.set(e, i)), i.has(t.id) || i.set(t.id, rr.map((e) => t.layout?.[e] ?? null)), e.hasImage(nr) || e.addImage(nr, or(), {
		stretchX: [[14, 50]],
		stretchY: [[8, 24]],
		content: [
			6,
			5,
			58,
			27
		],
		pixelRatio: 1
	}), e.setLayoutProperty(t.id, "icon-image", nr), e.setLayoutProperty(t.id, "icon-text-fit", "both"), e.setLayoutProperty(t.id, "icon-text-fit-padding", [
		3,
		6,
		3,
		6
	]), e.setLayoutProperty(t.id, "icon-offset", [0, 0]), e.setPaintProperty(t.id, "text-color", "#241b17"), e.setPaintProperty(t.id, "text-halo-width", 0), !0;
	if (i?.has(t.id)) {
		let n = i.get(t.id);
		rr.forEach((r, i) => e.setLayoutProperty(t.id, r, n[i])), i.delete(t.id);
	}
	return !1;
}
// node_modules/maplibre-contour/dist/index.mjs
var cr, lr, ur;
function dr(e, t) {
	if (!cr) cr = t;
	else if (!lr) lr = t;
	else {
		var n = "var sharedChunk = {}; (" + cr + ")(sharedChunk); (" + lr + ")(sharedChunk);", r = {};
		cr(r), ur = t(r), typeof window < "u" && (ur.workerUrl = window.URL.createObjectURL(new Blob([n], { type: "text/javascript" })));
	}
}
dr(["exports"], (function(e) {
	class t {
		constructor(e, t) {
			this.start = e, this.end = t, this.points = [], this.append = this.append.bind(this), this.prepend = this.prepend.bind(this);
		}
		append(e, t) {
			this.points.push(Math.round(e), Math.round(t));
		}
		prepend(e, t) {
			this.points.splice(0, 0, Math.round(e), Math.round(t));
		}
		lineString() {
			return this.toArray();
		}
		isEmpty() {
			return this.points.length < 2;
		}
		appendFragment(e) {
			this.points.push(...e.points), this.end = e.end;
		}
		toArray() {
			return this.points;
		}
	}
	let n = [
		[],
		[[[1, 2], [0, 1]]],
		[[[2, 1], [1, 2]]],
		[[[2, 1], [0, 1]]],
		[[[1, 0], [2, 1]]],
		[[[1, 2], [0, 1]], [[1, 0], [2, 1]]],
		[[[1, 0], [1, 2]]],
		[[[1, 0], [0, 1]]],
		[[[0, 1], [1, 0]]],
		[[[1, 2], [1, 0]]],
		[[[0, 1], [1, 0]], [[2, 1], [1, 2]]],
		[[[2, 1], [1, 0]]],
		[[[0, 1], [2, 1]]],
		[[[1, 2], [2, 1]]],
		[[[0, 1], [1, 2]]],
		[]
	];
	function r(e, t, n, r) {
		return t = t * 2 + r[0], n = n * 2 + r[1], t + n * (e + 1) * 2;
	}
	function i(e, t, n) {
		return (t - e) / (n - e);
	}
	function a(e, a, o = 4096, s = 1) {
		if (!e) return {};
		let c = o / (a.width - 1), l, u, d, f, p, m, h = {}, g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
		function v(e, t, n) {
			e[0] === 0 ? n(c * (m - 1), c * (p - i(d, t, l))) : e[0] === 2 ? n(c * m, c * (p - i(f, t, u))) : e[1] === 0 ? n(c * (m - i(u, t, l)), c * (p - 1)) : n(c * (m - i(f, t, d)), c * p);
		}
		for (p = 1 - s; p < a.height + s; p++) {
			u = a.get(0, p - 1), f = a.get(0, p);
			let i = Math.min(u, f), o = Math.max(u, f);
			for (m = 1 - s; m < a.width + s; m++) {
				l = u, d = f, u = a.get(m, p - 1), f = a.get(m, p);
				let s = i, c = o;
				if (i = Math.min(u, f), o = Math.max(u, f), isNaN(l) || isNaN(u) || isNaN(f) || isNaN(d)) continue;
				let y = Math.min(s, i), b = Math.max(c, o), x = Math.ceil(y / e) * e, S = Math.floor(b / e) * e;
				for (let i = x; i <= S; i += e) {
					let e = l > i, o = u > i, s = d > i, c = f > i;
					for (let l of n[(e ? 8 : 0) | (o ? 4 : 0) | (c ? 2 : 0) | !!s]) {
						let e = g.get(i);
						e || g.set(i, e = /* @__PURE__ */ new Map());
						let n = _.get(i);
						n || _.set(i, n = /* @__PURE__ */ new Map());
						let o = l[0], s = l[1], c = r(a.width, m, p, o), u = r(a.width, m, p, s), d, f;
						if (d = n.get(c)) {
							if (n.delete(c), f = e.get(u)) {
								if (e.delete(u), d === f) {
									if (v(s, i, d.append), !d.isEmpty()) {
										let e = h[i];
										e || (h[i] = e = []), e.push(d.lineString());
									}
								} else d.appendFragment(f), n.set(d.end = f.end, d);
							} else v(s, i, d.append), n.set(d.end = u, d);
						} else if (d = e.get(u)) e.delete(u), v(o, i, d.prepend), e.set(d.start = c, d);
						else {
							let r = new t(c, u);
							v(o, i, r.append), v(s, i, r.append), e.set(c, r), n.set(u, r);
						}
					}
				}
			}
		}
		for (let [e, t] of g.entries()) {
			let n = null;
			for (let r of t.values()) r.isEmpty() || (n ??= h[e] || (h[e] = []), n.push(r.lineString()));
		}
		return h;
	}
	function o(e, t) {
		var n = {};
		for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
		if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
		return n;
	}
	function s(e, t, n, r) {
		function i(e) {
			return e instanceof n ? e : new n(function(t) {
				t(e);
			});
		}
		return new (n ||= Promise)(function(n, a) {
			function o(e) {
				try {
					c(r.next(e));
				} catch (e) {
					a(e);
				}
			}
			function s(e) {
				try {
					c(r.throw(e));
				} catch (e) {
					a(e);
				}
			}
			function c(e) {
				e.done ? n(e.value) : i(e.value).then(o, s);
			}
			c((r = r.apply(e, t || [])).next());
		});
	}
	function c(e) {
		let t = Object.entries(e);
		return t.sort(([e], [t]) => e < t ? -1 : +(e > t)), t;
	}
	function l(e) {
		return c(e).map(([e, t]) => [e, ...typeof t == "number" ? [t] : t].join("*")).join("~");
	}
	function u(e) {
		return Object.fromEntries(e.split("~").map((e) => e.split("*").map(Number)).map(([e, ...t]) => [e, t]));
	}
	function d(e) {
		var { thresholds: t } = e, n = o(e, ["thresholds"]);
		return c(Object.assign({ thresholds: l(t) }, n)).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("&");
	}
	function f(e) {
		return Object.fromEntries(e.replace(/^.*\?/, "").split("&").map((e) => {
			let t = e.split("=").map(decodeURIComponent), n = t[0], r = t[1];
			switch (n) {
				case "thresholds":
					r = u(r);
					break;
				case "extent":
				case "multiplier":
				case "overzoom":
				case "buffer": r = Number(r);
			}
			return [n, r];
		}));
	}
	function p(e) {
		return c(e).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join(",");
	}
	function m(e, t) {
		let { thresholds: n } = e, r = o(e, ["thresholds"]), i = [], a = -Infinity;
		return Object.entries(n).forEach(([e, n]) => {
			let r = Number(e);
			r <= t && r > a && (a = r, i = typeof n == "number" ? [n] : n);
		}), Object.assign({ levels: i }, r);
	}
	function h(e) {
		let t = new ArrayBuffer(e.byteLength);
		return new Uint8Array(t).set(new Uint8Array(e)), t;
	}
	function g(e, t) {
		return e.then((e) => {
			var { data: n } = e, r = o(e, ["data"]);
			let i = n;
			return t && (i = new Float32Array(n.length), i.set(n)), Object.assign(Object.assign({}, r), {
				data: i,
				transferrables: [i.buffer]
			});
		});
	}
	function _(e) {
		return e.then(({ arrayBuffer: e }) => ({
			arrayBuffer: e,
			transferrables: [e]
		}));
	}
	let v = null;
	function y() {
		return v ??= typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") && typeof createImageBitmap == "function", v || !1;
	}
	let b = null;
	function x() {
		if (b == null && (b = !1, y() && typeof VideoFrame < "u")) {
			let e = new OffscreenCanvas(5, 5).getContext("2d", { willReadFrequently: !0 });
			if (e) {
				for (let t = 0; t < 25; t++) {
					let n = t * 4;
					e.fillStyle = `rgb(${n},${n + 1},${n + 2})`, e.fillRect(t % 5, Math.floor(t / 5), 1, 1);
				}
				let t = e.getImageData(0, 0, 5, 5).data;
				for (let e = 0; e < 100; e++) if (e % 4 != 3 && t[e] !== e) {
					b = !0;
					break;
				}
			}
		}
		return b || !1;
	}
	function S(e, t, n) {
		let r = () => {}, i = setTimeout(() => {
			r(/* @__PURE__ */ Error("timed out")), n?.abort();
		}, e);
		C(n, () => {
			r(/* @__PURE__ */ Error("aborted")), clearTimeout(i);
		});
		let a = new Promise((e, t) => {
			r = t;
		});
		return Promise.race([a, t.finally(() => clearTimeout(i))]);
	}
	function C(e, t) {
		t && e?.signal.addEventListener("abort", t);
	}
	function ee(e) {
		return !!e?.signal?.aborted;
	}
	function w(e) {
		let [, t, n, r] = /\/\/(\d+)\/(\d+)\/(\d+)/.exec(e) || [];
		return [
			Number(t),
			Number(n),
			Number(r)
		];
	}
	let T = 0;
	class E {
		constructor(e = 100) {
			this.size = () => this.items.size, this.get = (e, t, n) => {
				let r = this.items.get(e);
				if (r) r.lastUsed = ++T, r.waiting++;
				else {
					let n = new AbortController();
					r = {
						abortController: n,
						item: t(e, n),
						lastUsed: ++T,
						waiting: 1
					}, this.items.set(e, r), this.prune();
				}
				let i = this.items, a = r.item.then((e) => e, (t) => (i.delete(e), Promise.reject(t))), o = !1;
				return C(n, () => {
					var t;
					r && r.abortController && !o && (o = !0, --r.waiting <= 0 && ((t = r.abortController) == null || t.abort(), i.delete(e)));
				}), a;
			}, this.clear = () => this.items.clear(), this.maxSize = e, this.items = /* @__PURE__ */ new Map();
		}
		prune() {
			if (this.items.size > this.maxSize) {
				let e, t = Infinity;
				this.items.forEach((n, r) => {
					n.lastUsed < t && (t = n.lastUsed, e = r);
				}), e !== void 0 && this.items.delete(e);
			}
		}
	}
	let D, O, te, k;
	function ne(e, t, n) {
		return s(this, void 0, void 0, function* () {
			let r = yield createImageBitmap(e);
			return ee(n) ? null : A(r, t);
		});
	}
	function A(e, t) {
		return D || (D = new OffscreenCanvas(e.width, e.height), O = D.getContext("2d", { willReadFrequently: !0 })), M(e, t, D, O);
	}
	function re(e, t, n) {
		return s(this, void 0, void 0, function* () {
			let r = yield createImageBitmap(e);
			if (ee(n)) return null;
			let i = new VideoFrame(r, { timestamp: 0 });
			try {
				if (!((i?.format)?.startsWith("BGR") || (i?.format)?.startsWith("RGB"))) throw Error(`Unrecognized format: ${i?.format}`);
				let e = (i?.format)?.startsWith("BGR"), n = i.allocationSize(), a = new Uint8ClampedArray(n);
				if (yield i.copyTo(a), e) for (let e = 0; e < a.length; e += 4) {
					let t = a[e];
					a[e] = a[e + 2], a[e + 2] = t;
				}
				return se(r.width, r.height, t, a);
			} catch {
				return ee(n) ? null : A(r, t);
			} finally {
				i.close();
			}
		});
	}
	function j(e, t, n) {
		return s(this, void 0, void 0, function* () {
			te || (te = document.createElement("canvas"), k = te.getContext("2d", { willReadFrequently: !0 }));
			let r = new Image();
			return C(n, () => r.src = ""), M(yield new Promise((t, i) => {
				r.onload = () => {
					ee(n) || t(r), URL.revokeObjectURL(r.src), r.onload = null;
				}, r.onerror = () => i(/* @__PURE__ */ Error("Could not load image.")), r.src = e.size ? URL.createObjectURL(e) : "";
			}), t, te, k);
		});
	}
	function ie(e, t, n) {
		return self.actor.send("decodeImage", [], n, void 0, e, t);
	}
	function ae() {
		return typeof WorkerGlobalScope < "u" && typeof self < "u" && self instanceof WorkerGlobalScope;
	}
	let oe = x() ? re : y() ? ne : ae() ? ie : j;
	function M(e, t, n, r) {
		if (n.width = e.width, n.height = e.height, !r) throw Error("failed to get context");
		r.drawImage(e, 0, 0, e.width, e.height);
		let i = r.getImageData(0, 0, e.width, e.height).data;
		return se(e.width, e.height, t, i);
	}
	function se(e, t, n, r) {
		let i = n === "mapbox" ? (e, t, n) => -1e4 + (e * 256 * 256 + t * 256 + n) * .1 : (e, t, n) => e * 256 + t + n / 256 - 32768, a = new Float32Array(e * t);
		for (let e = 0; e < r.length; e += 4) a[e / 4] = i(r[e], r[e + 1], r[e + 2]);
		return {
			width: e,
			height: t,
			data: a
		};
	}
	function ce(e) {
		return !isNaN(e) && e >= -12e3 && e <= 9e3;
	}
	class le {
		constructor(e, t, n) {
			this.split = (e, t, n) => {
				if (e === 0) return this;
				let r = 1 << e, i = t * this.width / r, a = n * this.height / r;
				return new le(this.width / r, this.height / r, (e, t) => this.get(e + i, t + a));
			}, this.subsamplePixelCenters = (e) => {
				let t = (e, t, n) => isNaN(e) ? t : isNaN(t) ? e : e + (t - e) * n;
				if (e <= 1) return this;
				let n = .5 - 1 / (2 * e);
				return new le(this.width * e, this.height * e, (r, i) => {
					let a = r / e - n, o = i / e - n, s = Math.floor(a), c = Math.floor(o), l = this.get(s, c), u = this.get(s + 1, c), d = this.get(s, c + 1), f = this.get(s + 1, c + 1), p = a - s, m = o - c, h = t(l, u, p), g = t(d, f, p);
					return t(h, g, m);
				});
			}, this.averagePixelCentersToGrid = (e = 1) => new le(this.width + 1, this.height + 1, (t, n) => {
				let r = 0, i = 0, a = 0;
				for (let o = t - e; o < t + e; o++) for (let t = n - e; t < n + e; t++) isNaN(a = this.get(o, t)) || (i++, r += a);
				return i === 0 ? NaN : r / i;
			}), this.scaleElevation = (e) => e === 1 ? this : new le(this.width, this.height, (t, n) => this.get(t, n) * e), this.materialize = (e = 2) => {
				let t = this.width + 2 * e, n = new Float32Array(t * (this.height + 2 * e)), r = 0;
				for (let t = -e; t < this.height + e; t++) for (let i = -e; i < this.width + e; i++) n[r++] = this.get(i, t);
				return new le(this.width, this.height, (r, i) => n[(i + e) * t + r + e]);
			}, this.get = n, this.width = e, this.height = t;
		}
		static fromRawDem(e) {
			return new le(e.width, e.height, (t, n) => {
				let r = e.data[n * e.width + t];
				return ce(r) ? r : NaN;
			});
		}
		static combineNeighbors(e) {
			if (e.length !== 9) throw Error("Must include a tile plus 8 neighbors");
			let t = e[4];
			if (!t) return;
			let n = t.width, r = t.height;
			return new le(n, r, (t, i) => {
				let a = 0;
				i < 0 ? i += r : i < r ? a += 3 : (i -= r, a += 6), t < 0 ? t += n : t < n ? a += 1 : (t -= n, a += 2);
				let o = e[a];
				return o ? o.get(t, i) : NaN;
			});
		}
	}
	let ue = 4294967296, de = 1 / ue, fe = typeof TextDecoder > "u" ? null : new TextDecoder("utf-8");
	class pe {
		constructor(e = /* @__PURE__ */ new Uint8Array(16)) {
			this.buf = ArrayBuffer.isView(e) ? e : new Uint8Array(e), this.dataView = new DataView(this.buf.buffer), this.pos = 0, this.type = 0, this.length = this.buf.length;
		}
		readFields(e, t, n = this.length) {
			for (; this.pos < n;) {
				let n = this.readVarint(), r = n >> 3, i = this.pos;
				this.type = n & 7, e(r, t, this), this.pos === i && this.skip(n);
			}
			return t;
		}
		readMessage(e, t) {
			return this.readFields(e, t, this.readVarint() + this.pos);
		}
		readFixed32() {
			let e = this.dataView.getUint32(this.pos, !0);
			return this.pos += 4, e;
		}
		readSFixed32() {
			let e = this.dataView.getInt32(this.pos, !0);
			return this.pos += 4, e;
		}
		readFixed64() {
			let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * ue;
			return this.pos += 8, e;
		}
		readSFixed64() {
			let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * ue;
			return this.pos += 8, e;
		}
		readFloat() {
			let e = this.dataView.getFloat32(this.pos, !0);
			return this.pos += 4, e;
		}
		readDouble() {
			let e = this.dataView.getFloat64(this.pos, !0);
			return this.pos += 8, e;
		}
		readVarint(e) {
			let t = this.buf, n, r;
			return r = t[this.pos++], n = r & 127, r < 128 || (r = t[this.pos++], n |= (r & 127) << 7, r < 128) || (r = t[this.pos++], n |= (r & 127) << 14, r < 128) || (r = t[this.pos++], n |= (r & 127) << 21, r < 128) ? n : (r = t[this.pos], n |= (r & 15) << 28, me(n, e, this));
		}
		readVarint64() {
			return this.readVarint(!0);
		}
		readSVarint() {
			let e = this.readVarint();
			return e % 2 == 1 ? (e + 1) / -2 : e / 2;
		}
		readBoolean() {
			return !!this.readVarint();
		}
		readString() {
			let e = this.readVarint() + this.pos, t = this.pos;
			return this.pos = e, e - t >= 12 && fe ? fe.decode(this.buf.subarray(t, e)) : Ee(this.buf, t, e);
		}
		readBytes() {
			let e = this.readVarint() + this.pos, t = this.buf.subarray(this.pos, e);
			return this.pos = e, t;
		}
		readPackedVarint(e = [], t) {
			let n = this.readPackedEnd();
			for (; this.pos < n;) e.push(this.readVarint(t));
			return e;
		}
		readPackedSVarint(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSVarint());
			return e;
		}
		readPackedBoolean(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readBoolean());
			return e;
		}
		readPackedFloat(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFloat());
			return e;
		}
		readPackedDouble(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readDouble());
			return e;
		}
		readPackedFixed32(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFixed32());
			return e;
		}
		readPackedSFixed32(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSFixed32());
			return e;
		}
		readPackedFixed64(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFixed64());
			return e;
		}
		readPackedSFixed64(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSFixed64());
			return e;
		}
		readPackedEnd() {
			return this.type === 2 ? this.readVarint() + this.pos : this.pos + 1;
		}
		skip(e) {
			let t = e & 7;
			if (t === 0) for (; this.buf[this.pos++] > 127;);
			else if (t === 2) this.pos = this.readVarint() + this.pos;
			else if (t === 5) this.pos += 4;
			else if (t === 1) this.pos += 8;
			else throw Error(`Unimplemented type: ${t}`);
		}
		writeTag(e, t) {
			this.writeVarint(e << 3 | t);
		}
		realloc(e) {
			let t = this.length || 16;
			for (; t < this.pos + e;) t *= 2;
			if (t !== this.length) {
				let e = new Uint8Array(t);
				e.set(this.buf), this.buf = e, this.dataView = new DataView(e.buffer), this.length = t;
			}
		}
		finish() {
			return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
		}
		writeFixed32(e) {
			this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
		}
		writeSFixed32(e) {
			this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
		}
		writeFixed64(e) {
			this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * de), !0), this.pos += 8;
		}
		writeSFixed64(e) {
			this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * de), !0), this.pos += 8;
		}
		writeVarint(e) {
			e = +e || 0, e > 268435455 || e < 0 ? ge(e, this) : (this.realloc(4), this.buf[this.pos++] = e & 127 | (e > 127 ? 128 : 0), e <= 127 || (this.buf[this.pos++] = (e >>>= 7) & 127 | (e > 127 ? 128 : 0), e <= 127 || (this.buf[this.pos++] = (e >>>= 7) & 127 | (e > 127 ? 128 : 0), e <= 127 || (this.buf[this.pos++] = e >>> 7 & 127))));
		}
		writeSVarint(e) {
			this.writeVarint(e < 0 ? -e * 2 - 1 : e * 2);
		}
		writeBoolean(e) {
			this.writeVarint(+e);
		}
		writeString(e) {
			e = String(e), this.realloc(e.length * 4), this.pos++;
			let t = this.pos;
			this.pos = De(this.buf, e, this.pos);
			let n = this.pos - t;
			n >= 128 && P(t, n, this), this.pos = t - 1, this.writeVarint(n), this.pos += n;
		}
		writeFloat(e) {
			this.realloc(4), this.dataView.setFloat32(this.pos, e, !0), this.pos += 4;
		}
		writeDouble(e) {
			this.realloc(8), this.dataView.setFloat64(this.pos, e, !0), this.pos += 8;
		}
		writeBytes(e) {
			let t = e.length;
			this.writeVarint(t), this.realloc(t);
			for (let n = 0; n < t; n++) this.buf[this.pos++] = e[n];
		}
		writeRawMessage(e, t) {
			this.pos++;
			let n = this.pos;
			e(t, this);
			let r = this.pos - n;
			r >= 128 && P(n, r, this), this.pos = n - 1, this.writeVarint(r), this.pos += r;
		}
		writeMessage(e, t, n) {
			this.writeTag(e, 2), this.writeRawMessage(t, n);
		}
		writePackedVarint(e, t) {
			t.length && this.writeMessage(e, ve, t);
		}
		writePackedSVarint(e, t) {
			t.length && this.writeMessage(e, ye, t);
		}
		writePackedBoolean(e, t) {
			t.length && this.writeMessage(e, Se, t);
		}
		writePackedFloat(e, t) {
			t.length && this.writeMessage(e, be, t);
		}
		writePackedDouble(e, t) {
			t.length && this.writeMessage(e, xe, t);
		}
		writePackedFixed32(e, t) {
			t.length && this.writeMessage(e, F, t);
		}
		writePackedSFixed32(e, t) {
			t.length && this.writeMessage(e, Ce, t);
		}
		writePackedFixed64(e, t) {
			t.length && this.writeMessage(e, we, t);
		}
		writePackedSFixed64(e, t) {
			t.length && this.writeMessage(e, Te, t);
		}
		writeBytesField(e, t) {
			this.writeTag(e, 2), this.writeBytes(t);
		}
		writeFixed32Field(e, t) {
			this.writeTag(e, 5), this.writeFixed32(t);
		}
		writeSFixed32Field(e, t) {
			this.writeTag(e, 5), this.writeSFixed32(t);
		}
		writeFixed64Field(e, t) {
			this.writeTag(e, 1), this.writeFixed64(t);
		}
		writeSFixed64Field(e, t) {
			this.writeTag(e, 1), this.writeSFixed64(t);
		}
		writeVarintField(e, t) {
			this.writeTag(e, 0), this.writeVarint(t);
		}
		writeSVarintField(e, t) {
			this.writeTag(e, 0), this.writeSVarint(t);
		}
		writeStringField(e, t) {
			this.writeTag(e, 2), this.writeString(t);
		}
		writeFloatField(e, t) {
			this.writeTag(e, 5), this.writeFloat(t);
		}
		writeDoubleField(e, t) {
			this.writeTag(e, 1), this.writeDouble(t);
		}
		writeBooleanField(e, t) {
			this.writeVarintField(e, +t);
		}
	}
	function me(e, t, n) {
		let r = n.buf, i, a;
		if (a = r[n.pos++], i = (a & 112) >> 4, a < 128 || (a = r[n.pos++], i |= (a & 127) << 3, a < 128) || (a = r[n.pos++], i |= (a & 127) << 10, a < 128) || (a = r[n.pos++], i |= (a & 127) << 17, a < 128) || (a = r[n.pos++], i |= (a & 127) << 24, a < 128) || (a = r[n.pos++], i |= (a & 1) << 31, a < 128)) return he(e, i, t);
		throw Error("Expected varint not more than 10 bytes");
	}
	function he(e, t, n) {
		return n ? t * 4294967296 + (e >>> 0) : (t >>> 0) * 4294967296 + (e >>> 0);
	}
	function ge(e, t) {
		let n, r;
		if (e >= 0 ? (n = e % 4294967296 | 0, r = e / 4294967296 | 0) : (n = ~(-e % 4294967296), r = ~(-e / 4294967296), n ^ 4294967295 ? n = n + 1 | 0 : (n = 0, r = r + 1 | 0)), e >= 0x10000000000000000 || e < -0x10000000000000000) throw Error("Given varint doesn't fit into 10 bytes");
		t.realloc(10), _e(n, r, t), N(r, t);
	}
	function _e(e, t, n) {
		n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos] = e & 127;
	}
	function N(e, t) {
		let n = (e & 7) << 4;
		t.buf[t.pos++] |= n | ((e >>>= 3) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127)))));
	}
	function P(e, t, n) {
		let r = t <= 16383 ? 1 : t <= 2097151 ? 2 : t <= 268435455 ? 3 : Math.floor(Math.log(t) / (Math.LN2 * 7));
		n.realloc(r);
		for (let t = n.pos - 1; t >= e; t--) n.buf[t + r] = n.buf[t];
	}
	function ve(e, t) {
		for (let n = 0; n < e.length; n++) t.writeVarint(e[n]);
	}
	function ye(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSVarint(e[n]);
	}
	function be(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFloat(e[n]);
	}
	function xe(e, t) {
		for (let n = 0; n < e.length; n++) t.writeDouble(e[n]);
	}
	function Se(e, t) {
		for (let n = 0; n < e.length; n++) t.writeBoolean(e[n]);
	}
	function F(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFixed32(e[n]);
	}
	function Ce(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSFixed32(e[n]);
	}
	function we(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFixed64(e[n]);
	}
	function Te(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSFixed64(e[n]);
	}
	function Ee(e, t, n) {
		let r = "", i = t;
		for (; i < n;) {
			let t = e[i], a = null, o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
			if (i + o > n) break;
			let s, c, l;
			o === 1 ? t < 128 && (a = t) : o === 2 ? (s = e[i + 1], (s & 192) == 128 && (a = (t & 31) << 6 | s & 63, a <= 127 && (a = null))) : o === 3 ? (s = e[i + 1], c = e[i + 2], (s & 192) == 128 && (c & 192) == 128 && (a = (t & 15) << 12 | (s & 63) << 6 | c & 63, (a <= 2047 || a >= 55296 && a <= 57343) && (a = null))) : o === 4 && (s = e[i + 1], c = e[i + 2], l = e[i + 3], (s & 192) == 128 && (c & 192) == 128 && (l & 192) == 128 && (a = (t & 15) << 18 | (s & 63) << 12 | (c & 63) << 6 | l & 63, (a <= 65535 || a >= 1114112) && (a = null))), a === null ? (a = 65533, o = 1) : a > 65535 && (a -= 65536, r += String.fromCharCode(a >>> 10 & 1023 | 55296), a = 56320 | a & 1023), r += String.fromCharCode(a), i += o;
		}
		return r;
	}
	function De(e, t, n) {
		for (let r = 0, i, a; r < t.length; r++) {
			if (i = t.charCodeAt(r), i > 55295 && i < 57344) {
				if (a) {
					if (i < 56320) {
						e[n++] = 239, e[n++] = 191, e[n++] = 189, a = i;
						continue;
					}
					i = a - 55296 << 10 | i - 56320 | 65536, a = null;
				} else {
					i > 56319 || r + 1 === t.length ? (e[n++] = 239, e[n++] = 191, e[n++] = 189) : a = i;
					continue;
				}
			} else a &&= (e[n++] = 239, e[n++] = 191, e[n++] = 189, null);
			i < 128 ? e[n++] = i : (i < 2048 ? e[n++] = i >> 6 | 192 : (i < 65536 ? e[n++] = i >> 12 | 224 : (e[n++] = i >> 18 | 240, e[n++] = i >> 12 & 63 | 128), e[n++] = i >> 6 & 63 | 128), e[n++] = i & 63 | 128);
		}
		return n;
	}
	var Oe;
	(function(e) {
		e[e.UNKNOWN = 0] = "UNKNOWN", e[e.POINT = 1] = "POINT", e[e.LINESTRING = 2] = "LINESTRING", e[e.POLYGON = 3] = "POLYGON";
	})(Oe ||= {});
	function ke(e) {
		let t = new pe();
		for (let n in e.layers) {
			let r = e.layers[n];
			r.extent ||= e.extent, t.writeMessage(3, Ae, Object.assign(Object.assign({}, r), { id: n }));
		}
		return t.finish();
	}
	function Ae(e, t) {
		if (!t) throw Error("pbf undefined");
		t.writeStringField(1, e.id || "");
		let n = {
			keys: [],
			values: [],
			keycache: {},
			valuecache: {}
		};
		for (let r of e.features) n.feature = r, t.writeMessage(2, je, n);
		for (let e of n.keys) t.writeStringField(3, e);
		for (let e of n.values) t.writeMessage(4, Ie, e);
		t.writeVarintField(5, e.extent || 4096), t.writeVarintField(15, 2);
	}
	function je(e, t) {
		let n = e.feature;
		if (!n || !t) throw Error();
		t.writeMessage(2, Me, e), t.writeVarintField(3, n.type), t.writeMessage(4, Fe, n);
	}
	function Me(e, t) {
		let n = e.feature;
		if (!n || !t) throw Error();
		let r = e.keys, i = e.values, a = e.keycache, o = e.valuecache;
		for (let e in n.properties) {
			let s = n.properties[e], c = a[e];
			if (s === null) continue;
			c === void 0 && (r.push(e), c = r.length - 1, a[e] = c), t.writeVarint(c);
			let l = typeof s;
			l !== "string" && l !== "boolean" && l !== "number" && (s = JSON.stringify(s));
			let u = `${l}:${s}`, d = o[u];
			d === void 0 && (i.push(s), d = i.length - 1, o[u] = d), t.writeVarint(d);
		}
	}
	function Ne(e, t) {
		return (t << 3) + (e & 7);
	}
	function Pe(e) {
		return e << 1 ^ e >> 31;
	}
	function Fe(e, t) {
		if (!t) throw Error();
		let n = e.geometry, r = e.type, i = 0, a = 0;
		for (let e of n) {
			let n = 1;
			r === Oe.POINT && (n = e.length / 2), t.writeVarint(Ne(1, n));
			let o = e.length / 2, s = r === Oe.POLYGON ? o - 1 : o;
			for (let n = 0; n < s; n++) {
				n === 1 && r !== 1 && t.writeVarint(Ne(2, s - 1));
				let o = e[n * 2] - i, c = e[n * 2 + 1] - a;
				t.writeVarint(Pe(o)), t.writeVarint(Pe(c)), i += o, a += c;
			}
			r === Oe.POLYGON && t.writeVarint(Ne(7, 1));
		}
	}
	function Ie(e, t) {
		if (!t) throw Error();
		typeof e == "string" ? t.writeStringField(1, e) : typeof e == "boolean" ? t.writeBooleanField(7, e) : typeof e == "number" && (e % 1 == 0 ? e < 0 ? t.writeSVarintField(6, e) : t.writeVarintField(5, e) : t.writeDoubleField(3, e));
	}
	let I = typeof performance < "u" ? performance : void 0, Le = I ? I.timeOrigin || (/* @__PURE__ */ new Date()).getTime() - I.now() : (/* @__PURE__ */ new Date()).getTime();
	function Re(e) {
		return JSON.parse(JSON.stringify((I?.getEntriesByName)?.call(I, e) || []));
	}
	function ze() {
		return I ? I.now() : (/* @__PURE__ */ new Date()).getTime();
	}
	function Be(e) {
		let t = [];
		for (let n of e) t.push(...n);
		return t;
	}
	class Ve {
		constructor(e) {
			this.marks = {}, this.urls = [], this.fetched = [], this.resources = [], this.tilesFetched = 0, this.timeOrigin = Le, this.finish = (e) => {
				this.markFinish();
				let t = (e) => {
					let t = this.marks[e] || [], n = Math.max(...t.map((e) => Math.max(...e))), r = Math.min(...t.map((e) => Math.min(...e)));
					return Number.isFinite(n) ? n - r : void 0;
				}, n = t("main") || 0, r = t("fetch"), i = t("decode"), a = t("isoline");
				return {
					url: e,
					tilesUsed: this.tilesFetched,
					origin: this.timeOrigin,
					marks: this.marks,
					resources: [...this.resources, ...Be(this.fetched.map(Re))],
					duration: n,
					fetch: r,
					decode: i,
					process: a,
					wait: n - (r || 0) - (i || 0) - (a || 0)
				};
			}, this.error = (e) => Object.assign(Object.assign({}, this.finish(e)), { error: !0 }), this.marker = (e) => {
				var t;
				this.marks[e] || (this.marks[e] = []);
				let n = [ze()];
				return (t = this.marks[e]) == null || t.push(n), () => n.push(ze());
			}, this.useTile = (e) => {
				this.urls.indexOf(e) < 0 && (this.urls.push(e), this.tilesFetched++);
			}, this.fetchTile = (e) => {
				this.fetched.indexOf(e) < 0 && this.fetched.push(e);
			}, this.addAll = (e) => {
				this.tilesFetched += e.tilesUsed;
				let t = e.origin - this.timeOrigin;
				for (let n in e.marks) {
					let r = n;
					(this.marks[r] || (this.marks[r] = [])).push(...e.marks[r]?.map((e) => e.map((e) => e + t)) || []);
				}
				this.resources.push(...e.resources.map((e) => He(e, t)));
			}, this.markFinish = this.marker(e);
		}
	}
	let R = /(Start$|End$|^start|^end)/;
	function He(e, t) {
		let n = {};
		for (let r in e) n[r] = e[r] !== 0 && R.test(r) ? Number(e[r]) + t : e[r];
		return n;
	}
	let Ue = (e, t) => s(void 0, void 0, void 0, function* () {
		let n = { signal: t.signal }, r = yield fetch(e, n);
		if (!r.ok) throw Error(`Bad response: ${r.status} for ${e}`);
		return {
			data: yield r.blob(),
			expires: r.headers.get("expires") || void 0,
			cacheControl: r.headers.get("cache-control") || void 0
		};
	});
	class We {
		constructor(e) {
			this.loaded = Promise.resolve(), this.fetchAndParseTile = (e, t, n, r, i) => {
				let a = this, o = this.demUrlPattern.replace("{z}", e.toString()).replace("{x}", t.toString()).replace("{y}", n.toString());
				return i?.useTile(o), this.parsedCache.get(o, (r, o) => s(this, void 0, void 0, function* () {
					let r = yield a.fetchTile(e, t, n, o, i);
					if (ee(o)) throw Error("canceled");
					let s = a.decodeImage(r.data, a.encoding, o), c = i?.marker("decode"), l = yield s;
					return c?.(), l;
				}), r);
			}, this.tileCache = new E(e.cacheSize), this.parsedCache = new E(e.cacheSize), this.contourCache = new E(e.cacheSize), this.timeoutMs = e.timeoutMs, this.demUrlPattern = e.demUrlPattern, this.encoding = e.encoding, this.maxzoom = e.maxzoom, this.decodeImage = e.decodeImage || oe, this.getTile = e.getTile || Ue;
		}
		fetchTile(e, t, n, r, i) {
			let a = this.demUrlPattern.replace("{z}", e.toString()).replace("{x}", t.toString()).replace("{y}", n.toString());
			return i?.useTile(a), this.tileCache.get(a, (e, t) => {
				i?.fetchTile(a);
				let n = i?.marker("fetch");
				return S(this.timeoutMs, this.getTile(a, t).finally(() => n?.()), t);
			}, r);
		}
		fetchDem(e, t, n, r, i, a) {
			return s(this, void 0, void 0, function* () {
				let o = Math.max(0, Math.min(e - (r.overzoom || 0), this.maxzoom)), s = e - o, c = 1 << s, l = Math.floor(t / c), u = Math.floor(n / c), d = yield this.fetchAndParseTile(o, l, u, i, a);
				return le.fromRawDem(d).split(s, t % c, n % c);
			});
		}
		fetchContourTile(e, t, n, r, i, o) {
			let { levels: c, multiplier: l = 1, buffer: u = 1, extent: d = 4096, contourLayer: f = "contours", elevationKey: m = "ele", levelKey: g = "level", subsampleBelow: _ = 100 } = r;
			if (!c || c.length === 0) return Promise.resolve({ arrayBuffer: /* @__PURE__ */ new ArrayBuffer(0) });
			let v = [
				e,
				t,
				n,
				p(r)
			].join("/");
			return this.contourCache.get(v, (i, p) => s(this, void 0, void 0, function* () {
				let i = 1 << e, s = [];
				for (let a = n - 1; a <= n + 1; a++) for (let n = t - 1; n <= t + 1; n++) s.push(a < 0 || a >= i ? void 0 : this.fetchDem(e, (n + i) % i, a, r, p, o));
				let h = yield Promise.all(s), v = le.combineNeighbors(h);
				if (!v || ee(p)) return { arrayBuffer: (/* @__PURE__ */ new Uint8Array()).buffer };
				let y = o?.marker("isoline");
				if (v.width >= _) v = v.materialize(2);
				else for (; v.width < _;) v = v.subsamplePixelCenters(2).materialize(2);
				v = v.averagePixelCentersToGrid().scaleElevation(l).materialize(1);
				let b = a(c[0], v, d, u);
				y?.();
				let x = ke({
					extent: d,
					layers: { [f]: { features: Object.entries(b).map(([e, t]) => {
						let n = Number(e);
						return {
							type: Oe.LINESTRING,
							geometry: t,
							properties: {
								[m]: n,
								[g]: Math.max(...c.map((e, t) => n % e === 0 ? t : 0))
							}
						};
					}) } }
				});
				return y?.(), { arrayBuffer: x.slice().buffer };
			}), i).then(({ arrayBuffer: e }) => ({ arrayBuffer: h(e) }));
		}
	}
	let Ge = 0;
	class Ke {
		constructor(e, t, n = 2e4) {
			this.callbacks = {}, this.cancels = {}, this.dest = e, this.timeoutMs = n, this.dest.onmessage = (e) => s(this, [e], void 0, function* ({ data: e }) {
				let n = e;
				if (n.type === "cancel") {
					let e = this.cancels[n.id];
					delete this.cancels[n.id], e?.abort();
				} else if (n.type === "response") {
					let e = this.callbacks[n.id];
					delete this.callbacks[n.id], e && e(n.error ? Error(n.error) : void 0, n.response, n.timings);
				} else if (n.type === "request") {
					let e = new Ve("worker"), r = t[n.name], i = new AbortController(), a = r.apply(r, [
						...n.args,
						i,
						e
					]), o = `${n.name}_${n.id}`;
					if (n.id && a) {
						this.cancels[n.id] = i;
						try {
							let t = yield a, r = t?.transferrables;
							this.postMessage({
								id: n.id,
								type: "response",
								response: t,
								timings: e.finish(o)
							}, r);
						} catch (t) {
							this.postMessage({
								id: n.id,
								type: "response",
								error: t?.toString() || "error",
								timings: e.finish(o)
							});
						}
						delete this.cancels[n.id];
					}
				}
			});
		}
		postMessage(e, t) {
			this.dest.postMessage(e, t || []);
		}
		send(e, t, n, r, ...i) {
			let a = ++Ge, o = new Promise((n, o) => {
				this.postMessage({
					id: a,
					type: "request",
					name: e,
					args: i
				}, t), this.callbacks[a] = (e, t, i) => {
					r?.addAll(i), e ? o(e) : n(t);
				};
			});
			return C(n, () => {
				delete this.callbacks[a], this.postMessage({
					id: a,
					type: "cancel"
				});
			}), S(this.timeoutMs, o, n);
		}
	}
	e.A = Ke, e.H = le, e.L = We, e.T = Ve, e._ = s, e.a = w, e.b = f, e.c = se, e.d = oe, e.e = d, e.f = a, e.g = m, e.h = _, e.p = g;
})), dr(["./shared"], (function(e) {
	let t = (e) => Promise.reject(/* @__PURE__ */ Error(`No manager registered for ${e}`));
	class n {
		constructor() {
			this.managers = {}, this.init = (t, n) => (this.managers[t.managerId] = new e.L(t), Promise.resolve()), this.fetchTile = (e, n, r, i, a, o) => this.managers[e]?.fetchTile(n, r, i, a, o) || t(e), this.fetchAndParseTile = (n, r, i, a, o, s) => e.p(this.managers[n]?.fetchAndParseTile(r, i, a, o, s) || t(n), !0), this.fetchContourTile = (n, r, i, a, o, s, c) => e.h(this.managers[n]?.fetchContourTile(r, i, a, o, s, c) || t(n));
		}
	}
	let r = typeof self < "u" ? self : typeof window < "u" ? window : global;
	r.actor = new e.A(r, new n());
})), dr(["./shared"], (function(e) {
	let t = { workerUrl: "" }, n, r = 0;
	class i {
		constructor() {
			this.decodeImage = (t, n, r) => e.p(e.d(t, n, r), !1);
		}
	}
	function a() {
		if (!n) {
			let r = new Worker(t.workerUrl), a = new i();
			n = new e.A(r, a);
		}
		return n;
	}
	class o {
		constructor(e) {
			this.fetchTile = (e, t, n, r, i) => this.actor.send("fetchTile", [], r, i, this.managerId, e, t, n), this.fetchAndParseTile = (e, t, n, r, i) => this.actor.send("fetchAndParseTile", [], r, i, this.managerId, e, t, n), this.fetchContourTile = (e, t, n, r, i, a) => this.actor.send("fetchContourTile", [], i, a, this.managerId, e, t, n, r);
			let t = this.managerId = ++r;
			this.actor = e.actor || a(), this.loaded = this.actor.send("init", [], new AbortController(), void 0, Object.assign(Object.assign({}, e), { managerId: t }));
		}
	}
	Blob.prototype.arrayBuffer || (Blob.prototype.arrayBuffer = function() {
		return new Promise((e, t) => {
			let n = new FileReader();
			n.onload = (t) => e(t.target?.result), n.onerror = t, n.readAsArrayBuffer(this);
		});
	});
	let s = (e) => (t, n) => {
		if (n instanceof AbortController) return e(t, n);
		{
			let r = new AbortController();
			return e(t, r).then((e) => n(void 0, e.data, e.cacheControl, e.expires), (e) => n(e)).catch((e) => n(e)), { cancel: () => r.abort() };
		}
	}, c = /* @__PURE__ */ new Set();
	class l {
		constructor({ url: t, cacheSize: n = 100, id: r = "dem", encoding: i = "terrarium", maxzoom: a = 12, worker: l = !0, timeoutMs: u = 1e4, actor: d }) {
			this.timingCallbacks = [], this.onTiming = (e) => {
				this.timingCallbacks.push(e);
			}, this.setupMaplibre = (e) => {
				e.addProtocol(this.sharedDemProtocolId, this.sharedDemProtocol), e.addProtocol(this.contourProtocolId, this.contourProtocol);
			}, this.sharedDemProtocolV4 = (t, n) => e._(this, void 0, void 0, function* () {
				let [r, i, a] = e.a(t.url), o = new e.T("main"), s;
				try {
					let e = yield this.manager.fetchTile(r, i, a, n, o);
					return s = o.finish(t.url), {
						data: yield e.data.arrayBuffer(),
						cacheControl: e.cacheControl,
						expires: e.expires
					};
				} catch (e) {
					throw s = o.error(t.url), e;
				} finally {
					this.timingCallbacks.forEach((e) => e(s));
				}
			}), this.contourProtocolV4 = (t, n) => e._(this, void 0, void 0, function* () {
				let r = new e.T("main"), i;
				try {
					let [a, o, s] = e.a(t.url), c = e.b(t.url), l = yield this.manager.fetchContourTile(a, o, s, e.g(c, a), n, r);
					return i = r.finish(t.url), { data: l.arrayBuffer };
				} catch (e) {
					throw i = r.error(t.url), e;
				} finally {
					this.timingCallbacks.forEach((e) => e(i));
				}
			}), this.contourProtocol = s(this.contourProtocolV4), this.sharedDemProtocol = s(this.sharedDemProtocolV4), this.contourProtocolUrl = (t) => `${this.contourProtocolUrlBase}?${e.e(t)}`;
			let f = r, p = 1;
			for (; c.has(f);) f = r + p++;
			c.add(f), this.sharedDemProtocolId = `${f}-shared`, this.contourProtocolId = `${f}-contour`, this.sharedDemProtocolUrl = `${this.sharedDemProtocolId}://{z}/{x}/{y}`, this.contourProtocolUrlBase = `${this.contourProtocolId}://{z}/{x}/{y}`;
			let m = l ? o : e.L;
			this.manager = new m({
				demUrlPattern: t,
				cacheSize: n,
				encoding: i,
				maxzoom: a,
				timeoutMs: u,
				actor: d
			});
		}
		getDemTile(e, t, n, r) {
			return this.manager.fetchAndParseTile(e, t, n, r || new AbortController());
		}
	}
	return {
		generateIsolines: e.f,
		DemSource: l,
		HeightTile: e.H,
		LocalDemManager: e.L,
		decodeParsedImage: e.c,
		set workerUrl(e) {
			t.workerUrl = e;
		},
		get workerUrl() {
			return t.workerUrl;
		}
	};
}));
var fr = ur, pr = {
	sourceUrl: "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_TrailNFSPublish_01/MapServer/0",
	capturedAt: "2026-09-22T05:32:14.822Z",
	label: "USFS BAGBY #544 trail segments (captured)",
	warning: "Historical geographic context only. No verified destination route, current access or recommended itinerary is supplied.",
	geojson: {
		type: "FeatureCollection",
		features: [
			{
				type: "Feature",
				id: 8567390,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.170238, 44.953989],
						[-122.170409, 44.953896],
						[-122.170453, 44.953763],
						[-122.170357, 44.953548],
						[-122.170103, 44.95319],
						[-122.170084, 44.953081],
						[-122.17046, 44.952427]
					]
				},
				properties: {
					objectid: 8567390,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .125,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8567517,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.171013, 44.951368],
						[-122.171142, 44.951016],
						[-122.171687, 44.950266],
						[-122.171813, 44.950013],
						[-122.171905, 44.94923],
						[-122.171828, 44.948579],
						[-122.171926, 44.948099],
						[-122.171898, 44.947898],
						[-122.172002, 44.947458],
						[-122.171758, 44.94662]
					]
				},
				properties: {
					objectid: 8567517,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .35900000000000004,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8567519,
				geometry: {
					type: "LineString",
					coordinates: [[-122.170535, 44.952163], [-122.170617, 44.952026]]
				},
				properties: {
					objectid: 8567519,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .011000000000000001,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8567544,
				geometry: {
					type: "LineString",
					coordinates: [[-122.17046, 44.952427], [-122.170535, 44.952163]]
				},
				properties: {
					objectid: 8567544,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .02,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8567593,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.173517, 44.937732],
						[-122.173381, 44.937635],
						[-122.173402, 44.937459],
						[-122.173607, 44.937055],
						[-122.173774, 44.93691],
						[-122.174145, 44.936754],
						[-122.174549, 44.936393],
						[-122.174663, 44.936191],
						[-122.174619, 44.93587],
						[-122.174092, 44.935376],
						[-122.173986, 44.93509],
						[-122.173595, 44.934599],
						[-122.173625, 44.934414],
						[-122.17356, 44.934109]
					]
				},
				properties: {
					objectid: 8567593,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .31,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8568233,
				geometry: {
					type: "MultiLineString",
					coordinates: [[
						[-122.171842, 44.927555],
						[-122.171869, 44.92736],
						[-122.171801, 44.927346],
						[-122.171679, 44.926464],
						[-122.171714, 44.926328],
						[-122.171485, 44.926054],
						[-122.171455, 44.925746],
						[-122.171307, 44.925498],
						[-122.171113, 44.924823],
						[-122.171117, 44.924672],
						[-122.171036, 44.924426],
						[-122.171053, 44.924208],
						[-122.17096, 44.923979],
						[-122.170964, 44.923876],
						[-122.170871, 44.923726],
						[-122.170791, 44.923304],
						[-122.170495, 44.922741],
						[-122.170423, 44.922432],
						[-122.170447, 44.921587],
						[-122.170462, 44.921664],
						[-122.170505, 44.921599],
						[-122.170565, 44.921715],
						[-122.17053, 44.921482],
						[-122.170584, 44.921548],
						[-122.170558, 44.921431],
						[-122.170647, 44.921164],
						[-122.17068, 44.921326],
						[-122.170609, 44.920669],
						[-122.17063, 44.920712],
						[-122.170567, 44.920471],
						[-122.170434, 44.920313],
						[-122.170429, 44.920348],
						[-122.170385, 44.920324],
						[-122.170138, 44.919945],
						[-122.169824, 44.919194],
						[-122.169871, 44.919263],
						[-122.169798, 44.919021],
						[-122.169864, 44.919],
						[-122.169876, 44.918759],
						[-122.16974, 44.918531],
						[-122.169826, 44.918156],
						[-122.169817, 44.917762],
						[-122.169516, 44.917459],
						[-122.169433, 44.91713],
						[-122.169383, 44.917088],
						[-122.169385, 44.917129],
						[-122.169272, 44.916891],
						[-122.169213, 44.916512],
						[-122.168838, 44.916093],
						[-122.168695, 44.915854],
						[-122.168476, 44.915752],
						[-122.168211, 44.915842],
						[-122.168059, 44.915807],
						[-122.16803, 44.915851],
						[-122.167994, 44.915813],
						[-122.168009, 44.915482],
						[-122.167917, 44.915071],
						[-122.167761, 44.914934],
						[-122.167734, 44.914764],
						[-122.16806, 44.914404],
						[-122.168253, 44.914323],
						[-122.168307, 44.914247],
						[-122.168183, 44.913649],
						[-122.168015, 44.913384],
						[-122.167723, 44.913093],
						[-122.167579, 44.912801],
						[-122.167187, 44.912559],
						[-122.166856, 44.912466],
						[-122.166538, 44.91201],
						[-122.166029, 44.911527],
						[-122.165759, 44.911347],
						[-122.165224, 44.911218],
						[-122.165159, 44.911134],
						[-122.165266, 44.910988],
						[-122.165006, 44.910696],
						[-122.164885, 44.910289],
						[-122.164393, 44.909591],
						[-122.163582, 44.909143],
						[-122.162632, 44.908931],
						[-122.162643, 44.908848],
						[-122.162586, 44.908812],
						[-122.162997, 44.908603],
						[-122.163005, 44.908555],
						[-122.162884, 44.908449],
						[-122.163063, 44.908312],
						[-122.163124, 44.908194],
						[-122.162774, 44.907722],
						[-122.162986, 44.907297],
						[-122.16313, 44.906843],
						[-122.163005, 44.906472],
						[-122.162565, 44.906144],
						[-122.162094, 44.905993],
						[-122.161875, 44.90583],
						[-122.161594, 44.905708],
						[-122.16114, 44.905215],
						[-122.160545, 44.904737],
						[-122.16038, 44.904547],
						[-122.160566, 44.90449],
						[-122.160561, 44.904443],
						[-122.160308, 44.904156],
						[-122.160047, 44.903962],
						[-122.159718, 44.903582],
						[-122.159505, 44.902839],
						[-122.159518, 44.902586],
						[-122.159447, 44.902305],
						[-122.15891, 44.901704],
						[-122.158895, 44.901507],
						[-122.15859, 44.901241],
						[-122.158391, 44.900946],
						[-122.158037, 44.900648],
						[-122.157644, 44.900443],
						[-122.157425, 44.900259],
						[-122.157127, 44.899841],
						[-122.156215, 44.8995],
						[-122.154433, 44.898606],
						[-122.154157, 44.898514],
						[-122.153866, 44.898481],
						[-122.153406, 44.898214],
						[-122.152752, 44.897964],
						[-122.152297, 44.897957],
						[-122.151811, 44.897837],
						[-122.151543, 44.897868],
						[-122.151227, 44.897836],
						[-122.151043, 44.897734],
						[-122.150829, 44.897432],
						[-122.150667, 44.897328],
						[-122.149776, 44.897256],
						[-122.149476, 44.897174],
						[-122.148681, 44.896694],
						[-122.148512, 44.896656],
						[-122.148558, 44.896586],
						[-122.148457, 44.896488],
						[-122.148201, 44.896481],
						[-122.147388, 44.896027],
						[-122.146762, 44.895827],
						[-122.146063, 44.895463],
						[-122.145997, 44.895282],
						[-122.145824, 44.895123],
						[-122.14586, 44.894956],
						[-122.144716, 44.894225],
						[-122.144416, 44.8939],
						[-122.144279, 44.893624],
						[-122.144106, 44.893184],
						[-122.144184, 44.892595],
						[-122.14408, 44.892068],
						[-122.143983, 44.89191],
						[-122.143886, 44.89136],
						[-122.143722, 44.891097],
						[-122.143524, 44.890903],
						[-122.14344, 44.890425],
						[-122.143379, 44.890335],
						[-122.143386, 44.890189],
						[-122.14328, 44.890046],
						[-122.143262, 44.889937],
						[-122.143041, 44.889729],
						[-122.143043, 44.889288],
						[-122.142809, 44.88917],
						[-122.142941, 44.889095],
						[-122.142782, 44.888816],
						[-122.142792, 44.88857],
						[-122.142847, 44.888472],
						[-122.142818, 44.88823],
						[-122.142209, 44.887754],
						[-122.141151, 44.887244],
						[-122.140904, 44.887081],
						[-122.140767, 44.88678],
						[-122.140778, 44.88645],
						[-122.140588, 44.886283],
						[-122.14044, 44.886036],
						[-122.14021, 44.885867],
						[-122.140065, 44.885647],
						[-122.14001, 44.885464],
						[-122.139835, 44.885232],
						[-122.139827, 44.885064],
						[-122.139749, 44.884934],
						[-122.139675, 44.884601],
						[-122.139715, 44.88437],
						[-122.13965, 44.884257],
						[-122.139734, 44.88398],
						[-122.139721, 44.883884],
						[-122.139509, 44.883677],
						[-122.139264, 44.883309],
						[-122.139056, 44.882762],
						[-122.139006, 44.88277],
						[-122.139059, 44.8827],
						[-122.138998, 44.882666],
						[-122.139025, 44.882562],
						[-122.138874, 44.882073],
						[-122.138444, 44.88113],
						[-122.1384, 44.88077],
						[-122.138177, 44.880258],
						[-122.138105, 44.879878],
						[-122.138006, 44.879821],
						[-122.13767, 44.879153],
						[-122.137588, 44.878568],
						[-122.137512, 44.878425],
						[-122.137386, 44.877744],
						[-122.137486, 44.877594],
						[-122.138028, 44.877233],
						[-122.138645, 44.877261],
						[-122.138836, 44.877212],
						[-122.139131, 44.876754],
						[-122.13973, 44.876278],
						[-122.139823, 44.876155],
						[-122.139969, 44.87608],
						[-122.140076, 44.875935],
						[-122.140146, 44.876169],
						[-122.139863, 44.876739],
						[-122.140013, 44.876605],
						[-122.140519, 44.876414],
						[-122.140635, 44.876275],
						[-122.140614, 44.875901],
						[-122.140737, 44.875623],
						[-122.140818, 44.875552],
						[-122.140835, 44.875448],
						[-122.141139, 44.875188],
						[-122.141372, 44.875136],
						[-122.141315, 44.875018],
						[-122.141438, 44.874666],
						[-122.141481, 44.874631],
						[-122.141586, 44.874672],
						[-122.14177, 44.874581],
						[-122.141899, 44.87431],
						[-122.141907, 44.874159],
						[-122.141756, 44.874062],
						[-122.141747, 44.873953],
						[-122.141998, 44.873315],
						[-122.141917, 44.872742],
						[-122.142833, 44.872545],
						[-122.14313, 44.872261],
						[-122.144328, 44.871366],
						[-122.144706, 44.870921],
						[-122.144851, 44.87055],
						[-122.145076, 44.870279],
						[-122.145321, 44.869843],
						[-122.145245, 44.869566],
						[-122.145302, 44.869439],
						[-122.145148, 44.869052],
						[-122.143993, 44.868653],
						[-122.14472, 44.868577],
						[-122.1451, 44.868601],
						[-122.144601, 44.868413],
						[-122.144887, 44.868401],
						[-122.144494, 44.86826],
						[-122.144755, 44.868217],
						[-122.144965, 44.868281],
						[-122.145179, 44.868275],
						[-122.144644, 44.868063],
						[-122.144312, 44.867998],
						[-122.14403, 44.86777],
						[-122.143898, 44.867585],
						[-122.144008, 44.867553],
						[-122.14442, 44.86765],
						[-122.144615, 44.867598],
						[-122.144661, 44.867525],
						[-122.144318, 44.867316],
						[-122.143982, 44.867192],
						[-122.143485, 44.866906],
						[-122.14339, 44.866896],
						[-122.142877, 44.867193],
						[-122.142731, 44.867408],
						[-122.141916, 44.86725],
						[-122.142172, 44.867082],
						[-122.142431, 44.866786]
					], [[-122.142443, 44.866771], [-122.142451, 44.866759]]]
				},
				properties: {
					objectid: 8568233,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: 6.119,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "2",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8568255,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.135659, 44.856087],
						[-122.135859, 44.855652],
						[-122.136305, 44.855535],
						[-122.136495, 44.855271],
						[-122.136894, 44.854954],
						[-122.137131, 44.854879],
						[-122.138066, 44.854387],
						[-122.138404, 44.854312],
						[-122.138808, 44.854101],
						[-122.139064, 44.854149],
						[-122.139124, 44.853991],
						[-122.139085, 44.853811],
						[-122.139328, 44.853508],
						[-122.139371, 44.85351],
						[-122.139441, 44.85366],
						[-122.139845, 44.853303],
						[-122.140061, 44.85324],
						[-122.140515, 44.853213],
						[-122.141198, 44.853004],
						[-122.141486, 44.852792],
						[-122.141818, 44.852643],
						[-122.142019, 44.852341],
						[-122.141908, 44.85198],
						[-122.141994, 44.851381],
						[-122.141829, 44.851266],
						[-122.141811, 44.851202],
						[-122.141968, 44.850905],
						[-122.142106, 44.850839],
						[-122.142165, 44.850605],
						[-122.142152, 44.850328],
						[-122.142428, 44.850091],
						[-122.142601, 44.849846],
						[-122.143134, 44.849562],
						[-122.143305, 44.849317],
						[-122.142866, 44.848913],
						[-122.142482, 44.848728],
						[-122.142489, 44.847781],
						[-122.142205, 44.847114],
						[-122.141856, 44.846898],
						[-122.141328, 44.84685],
						[-122.141221, 44.846788],
						[-122.14114, 44.846689],
						[-122.141102, 44.846333],
						[-122.140825, 44.846233],
						[-122.140575, 44.84597],
						[-122.140492, 44.845516],
						[-122.140304, 44.845103],
						[-122.140023, 44.844745],
						[-122.139721, 44.844505],
						[-122.139733, 44.844306],
						[-122.139846, 44.844125],
						[-122.139884, 44.843929],
						[-122.140016, 44.843707],
						[-122.140219, 44.843546],
						[-122.140378, 44.843097],
						[-122.140345, 44.842917],
						[-122.140141, 44.842669],
						[-122.139332, 44.842336],
						[-122.139243, 44.842253],
						[-122.139177, 44.842004],
						[-122.139231, 44.841569],
						[-122.13936, 44.84109],
						[-122.139307, 44.840746],
						[-122.139192, 44.840519],
						[-122.139201, 44.840389],
						[-122.139146, 44.840268],
						[-122.139153, 44.840073],
						[-122.139265, 44.839899],
						[-122.139168, 44.83976],
						[-122.139245, 44.839414],
						[-122.139197, 44.839247],
						[-122.139234, 44.83907],
						[-122.139312, 44.838978],
						[-122.139295, 44.838819],
						[-122.139747, 44.838676],
						[-122.139866, 44.838551],
						[-122.13989, 44.838171],
						[-122.139817, 44.837866],
						[-122.139825, 44.837129],
						[-122.139745, 44.83678],
						[-122.139621, 44.836531],
						[-122.139616, 44.836252],
						[-122.139703, 44.835794],
						[-122.139872, 44.835425],
						[-122.139903, 44.835101],
						[-122.139768, 44.834863],
						[-122.139708, 44.833874],
						[-122.139636, 44.833818],
						[-122.139617, 44.833697],
						[-122.139346, 44.833495],
						[-122.139424, 44.833325],
						[-122.139033, 44.832666],
						[-122.138835, 44.832421],
						[-122.138627, 44.83227],
						[-122.138258, 44.832276],
						[-122.13795, 44.832188],
						[-122.137714, 44.83172],
						[-122.137381, 44.831635],
						[-122.137231, 44.831359],
						[-122.137197, 44.831139],
						[-122.136892, 44.830963],
						[-122.13656, 44.830913],
						[-122.136345, 44.830803],
						[-122.135985, 44.830178],
						[-122.135829, 44.829488],
						[-122.135527, 44.829117],
						[-122.134963, 44.828803],
						[-122.134581, 44.828745],
						[-122.134223, 44.82855],
						[-122.133981, 44.828502],
						[-122.133812, 44.828342],
						[-122.133397, 44.828348],
						[-122.132284, 44.828509],
						[-122.131909, 44.828513],
						[-122.131406, 44.828623],
						[-122.131229, 44.828547],
						[-122.131177, 44.828406],
						[-122.130846, 44.828227],
						[-122.13043, 44.828075],
						[-122.129949, 44.828006],
						[-122.129766, 44.827903],
						[-122.129608, 44.82772],
						[-122.12958, 44.827515],
						[-122.129375, 44.827128],
						[-122.129337, 44.826827],
						[-122.129468, 44.826739],
						[-122.129799, 44.826635],
						[-122.130301, 44.826349],
						[-122.130497, 44.826132],
						[-122.130681, 44.825797],
						[-122.131002, 44.825473],
						[-122.131225, 44.825375],
						[-122.131546, 44.825361],
						[-122.131144, 44.825224],
						[-122.130706, 44.82527],
						[-122.130102, 44.825414],
						[-122.129744, 44.82566],
						[-122.129502, 44.825688],
						[-122.128881, 44.825962],
						[-122.128044, 44.826039],
						[-122.128685, 44.825521],
						[-122.128928, 44.825419],
						[-122.129113, 44.82513],
						[-122.129458, 44.824776],
						[-122.130559, 44.82403],
						[-122.130644, 44.823955],
						[-122.130576, 44.823967],
						[-122.130596, 44.823919],
						[-122.130719, 44.82385],
						[-122.130821, 44.823635]
					]
				},
				properties: {
					objectid: 8568255,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: 3.403,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "2",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8568256,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.142431, 44.866786],
						[-122.142846, 44.866425],
						[-122.143102, 44.866015],
						[-122.143467, 44.865932],
						[-122.142708, 44.865483],
						[-122.14094, 44.864865],
						[-122.140534, 44.864619],
						[-122.140305, 44.864566],
						[-122.140077, 44.864438],
						[-122.139964, 44.864437],
						[-122.139477, 44.864129],
						[-122.138369, 44.863011],
						[-122.138156, 44.862618],
						[-122.13808, 44.862286],
						[-122.137916, 44.862129],
						[-122.137084, 44.861802],
						[-122.136866, 44.861815],
						[-122.13668, 44.861763],
						[-122.136639, 44.86163],
						[-122.136495, 44.861447],
						[-122.136168, 44.861181],
						[-122.135809, 44.860736],
						[-122.135134, 44.859495],
						[-122.134718, 44.858984],
						[-122.134486, 44.858616],
						[-122.134785, 44.85827],
						[-122.13485, 44.857888],
						[-122.135107, 44.857638],
						[-122.135081, 44.857364],
						[-122.13526, 44.857162],
						[-122.135337, 44.856872],
						[-122.135486, 44.856653],
						[-122.135436, 44.856512],
						[-122.135492, 44.856323],
						[-122.135658, 44.856075]
					]
				},
				properties: {
					objectid: 8568256,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: 1.016,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "2",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8569853,
				geometry: {
					type: "LineString",
					coordinates: [[-122.130821, 44.823635], [-122.131355, 44.823028]]
				},
				properties: {
					objectid: 8569853,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .052000000000000005,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "2",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8570182,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.171758, 44.94662],
						[-122.17156, 44.946193],
						[-122.171561, 44.945464],
						[-122.171438, 44.945162],
						[-122.171523, 44.944893],
						[-122.171682, 44.943929],
						[-122.171548, 44.942856],
						[-122.171552, 44.941771],
						[-122.171638, 44.941549],
						[-122.171813, 44.941364],
						[-122.172115, 44.940744],
						[-122.172609, 44.940273]
					]
				},
				properties: {
					objectid: 8570182,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .48400000000000004,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8571006,
				geometry: {
					type: "LineString",
					coordinates: [[-122.170617, 44.952026], [-122.171013, 44.951368]]
				},
				properties: {
					objectid: 8571006,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .052000000000000005,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8571481,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.17356, 44.934109],
						[-122.173419, 44.933422],
						[-122.173422, 44.932924],
						[-122.173477, 44.932606],
						[-122.173407, 44.932274],
						[-122.173022, 44.9318],
						[-122.17294, 44.931622],
						[-122.172585, 44.931291],
						[-122.17233, 44.931218],
						[-122.172292, 44.931138],
						[-122.172357, 44.931036],
						[-122.172174, 44.930188],
						[-122.172196, 44.929757],
						[-122.172232, 44.929757],
						[-122.172348, 44.929407],
						[-122.172346, 44.92904],
						[-122.172247, 44.928564],
						[-122.172235, 44.929085],
						[-122.172137, 44.928701],
						[-122.172151, 44.928573],
						[-122.172118, 44.928658],
						[-122.17202, 44.928348],
						[-122.172017, 44.928419],
						[-122.171998, 44.928388],
						[-122.172006, 44.928316],
						[-122.171756, 44.927989],
						[-122.171751, 44.927679],
						[-122.171775, 44.927722],
						[-122.171842, 44.927555]
					]
				},
				properties: {
					objectid: 8571481,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .629,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "2",
					accessibility_status: null
				}
			},
			{
				type: "Feature",
				id: 8572344,
				geometry: {
					type: "LineString",
					coordinates: [
						[-122.172609, 44.940273],
						[-122.172786, 44.93996],
						[-122.172813, 44.939699],
						[-122.17333, 44.939369],
						[-122.173571, 44.938797],
						[-122.173754, 44.93859],
						[-122.173793, 44.938385],
						[-122.173696, 44.938113],
						[-122.173673, 44.937871],
						[-122.173497, 44.937719]
					]
				},
				properties: {
					objectid: 8572344,
					trail_name: "BAGBY",
					trail_no: "544",
					gis_miles: .20800000000000002,
					trail_surface: "NATIVE MATERIAL",
					typical_trail_grade: "12-20%",
					trail_class: "4",
					accessibility_status: null
				}
			}
		]
	}
};
Object.fromEntries([
	"rooster-rock",
	"sauvie-island",
	"silver-falls",
	"forest-park",
	"mount-tabor",
	"bagby-hot-springs"
].map((e) => [e, "No verified destination route supplied; use the official land-manager map."]));
// src/map/highway-shields.ts
var mr = "demo-highway-shields", hr = "demo-highway-shields-interstate", gr = "shield|";
function _r(e) {
	return e.getSource("protomaps") ? "protomaps" : e.getSource("openmaptiles") ? "openmaptiles" : null;
}
var vr = [
	"in",
	["get", "kind_detail"],
	["literal", [
		"motorway",
		"trunk",
		"primary"
	]]
], yr = [
	"in",
	["get", "class"],
	["literal", [
		"motorway",
		"trunk",
		"primary"
	]]
], br = {
	protomaps: [
		"==",
		["get", "network"],
		"US:I"
	],
	openmaptiles: [
		"any",
		[
			"==",
			["get", "route_1_network"],
			"US:I"
		],
		[
			"in",
			"I ",
			[
				"coalesce",
				["get", "ref"],
				""
			]
		]
	]
};
function xr(e, t) {
	return {
		"symbol-placement": "line",
		"symbol-spacing": e,
		"symbol-avoid-edges": !0,
		"icon-rotation-alignment": "viewport",
		"icon-size": [
			"interpolate",
			["linear"],
			["zoom"],
			8,
			.78,
			11,
			.92,
			14,
			1.05
		],
		"icon-allow-overlap": !1,
		"icon-ignore-placement": !1,
		"icon-padding": t
	};
}
function Sr(e) {
	return e === "protomaps" ? [
		"concat",
		gr,
		[
			"coalesce",
			["get", "network"],
			""
		],
		"|",
		["get", "shield_text"]
	] : [
		"concat",
		gr,
		[
			"coalesce",
			["get", "route_1_network"],
			"ref"
		],
		"|",
		[
			"coalesce",
			["get", "route_1_ref"],
			["get", "ref"]
		]
	];
}
function Cr(e) {
	return e === "protomaps" ? {
		id: mr,
		type: "symbol",
		source: "protomaps",
		"source-layer": "roads",
		minzoom: 8,
		filter: [
			"all",
			["has", "shield_text"],
			[
				"!=",
				["get", "shield_text"],
				""
			],
			vr,
			[
				"!=",
				[
					"coalesce",
					["get", "network"],
					""
				],
				"US:I"
			]
		],
		layout: {
			...xr(340, 10),
			"icon-image": Sr(e)
		},
		paint: { "icon-opacity": .96 }
	} : {
		id: mr,
		type: "symbol",
		source: "openmaptiles",
		"source-layer": "transportation_name",
		minzoom: 8,
		filter: [
			"all",
			["has", "ref"],
			[
				"!=",
				["get", "ref"],
				""
			],
			yr,
			["!", br.openmaptiles]
		],
		layout: {
			...xr(340, 10),
			"icon-image": Sr(e)
		},
		paint: { "icon-opacity": .96 }
	};
}
function wr(e) {
	return e === "protomaps" ? {
		id: hr,
		type: "symbol",
		source: "protomaps",
		"source-layer": "roads",
		minzoom: 8,
		filter: [
			"all",
			["has", "shield_text"],
			[
				"!=",
				["get", "shield_text"],
				""
			],
			vr,
			br.protomaps
		],
		layout: {
			...xr(180, 2),
			"icon-image": Sr(e)
		},
		paint: { "icon-opacity": .96 }
	} : {
		id: hr,
		type: "symbol",
		source: "openmaptiles",
		"source-layer": "transportation_name",
		minzoom: 8,
		filter: [
			"all",
			["has", "ref"],
			[
				"!=",
				["get", "ref"],
				""
			],
			yr,
			br.openmaptiles
		],
		layout: {
			...xr(180, 2),
			"icon-image": Sr(e)
		},
		paint: { "icon-opacity": .96 }
	};
}
function Tr(e) {
	try {
		return (e.getStyle?.()?.layers)?.find((e) => e.type === "symbol" && /^place_/.test(e.id))?.id;
	} catch {
		return;
	}
}
function Er(e, t) {
	let n = t.trim();
	if (e === "US:I") return {
		kind: "interstate",
		label: n
	};
	if (e === "US:US") return {
		kind: "us",
		label: n
	};
	let r = n.match(/^I[-\s](.+)$/);
	if (r) return {
		kind: "interstate",
		label: r[1]
	};
	let i = n.match(/^US[-\s](.+)$/i);
	if (i) return {
		kind: "us",
		label: i[1]
	};
	if (e && e !== "ref") return {
		kind: "state",
		label: n
	};
	let a = n.match(/^[A-Z]{2}[-\s](.+)$/);
	return a ? {
		kind: "state",
		label: a[1]
	} : {
		kind: "generic",
		label: n
	};
}
var Dr = 2;
function Or(e) {
	return e.length <= 2 ? 30 : e.length === 3 ? 38 : 48;
}
function kr(e, t) {
	if (typeof document > "u") return null;
	let { kind: n, label: r } = Er(e, t);
	if (!r) return null;
	let i = Or(r), a = document.createElement("canvas");
	a.width = i * Dr, a.height = 60;
	let o = a.getContext("2d");
	if (!o) return null;
	o.scale(Dr, Dr);
	let s = (e, t, n, r, i) => {
		o.beginPath(), o.moveTo(e + i, t), o.arcTo(e + n, t, e + n, t + r, i), o.arcTo(e + n, t + r, e, t + r, i), o.arcTo(e, t + r, e, t, i), o.arcTo(e, t, e + n, t, i), o.closePath();
	};
	return n === "interstate" ? (s(.75, .75, i - 1.5, 28.5, 6), o.fillStyle = "#1F3A6D", o.fill(), o.save(), s(.75, .75, i - 1.5, 28.5, 6), o.clip(), o.fillStyle = "#B01E28", o.fillRect(0, 0, i, 9), o.restore(), s(.75, .75, i - 1.5, 28.5, 6), o.strokeStyle = "#E8E8E8", o.lineWidth = 1.2, o.stroke(), o.fillStyle = "#FFFFFF", o.font = "700 14px system-ui,sans-serif", o.textAlign = "center", o.textBaseline = "middle", o.fillText(r, i / 2, 20)) : n === "us" || n === "state" ? (s(1, 1, i - 2, 28, n === "us" ? 7 : 3), o.fillStyle = "#F4F4F2", o.fill(), o.strokeStyle = "#111111", o.lineWidth = 2, o.stroke(), o.fillStyle = "#111111", o.font = "700 13.5px system-ui,sans-serif", o.textAlign = "center", o.textBaseline = "middle", o.fillText(r, i / 2, 16)) : (s(1, 1, i - 2, 28, 5), o.fillStyle = "#10141D", o.fill(), o.strokeStyle = "#D8DEE9", o.lineWidth = 1.6, o.stroke(), o.fillStyle = "#FFFFFF", o.font = "700 13px system-ui,sans-serif", o.textAlign = "center", o.textBaseline = "middle", o.fillText(r, i / 2, 16)), o.getImageData(0, 0, a.width, a.height);
}
var Ar = /* @__PURE__ */ new WeakSet();
function jr(e) {
	Ar.has(e) || typeof e.on != "function" || (Ar.add(e), e.on("styleimagemissing", (t) => {
		let n = t?.id;
		if (!n?.startsWith("shield|") || e.hasImage(n)) return;
		let r = n.slice(7), i = r.indexOf("|");
		if (i < 0) return;
		let a = kr(r.slice(0, i), r.slice(i + 1));
		a && e.addImage(n, a, { pixelRatio: Dr });
	}));
}
function Mr(e, t) {
	try {
		if (typeof e.isSourceLoaded == "function") return !!e.isSourceLoaded(t);
		if (typeof e.loaded == "function") return !!e.loaded();
	} catch {}
	return !1;
}
var Nr = /* @__PURE__ */ new WeakMap();
function Pr(e, t, n, r, i) {
	typeof e.once == "function" && e.once("idle", () => {
		let a = t.get(n), o = e.getLayer(n);
		a && !a.settled && o && a.layer === o && o.source === r.source && (Mr(e, r.source) ? (e.removeLayer(n), e.addLayer(r, i && e.getLayer(i) ? i : void 0), a.layer = e.getLayer(n), a.settled = !0) : Pr(e, t, n, r, i));
	});
}
function Fr(e, t, n) {
	let r = Nr.get(e);
	r || (r = /* @__PURE__ */ new Map(), Nr.set(e, r));
	let i = (t, n, i) => {
		let a = e.getLayer(t);
		if (!n) {
			a && e.removeLayer(t), r.delete(t);
			return;
		}
		let o = r.get(t);
		a && o && o.layer === a && a.source === n.source ? !o.settled && Mr(e, n.source) && (e.removeLayer(t), e.addLayer(n, i && e.getLayer(i) ? i : void 0), o.layer = e.getLayer(t), o.settled = !0) : (a && e.removeLayer(t), e.addLayer(n, i && e.getLayer(i) ? i : void 0), r.set(t, {
			layer: e.getLayer(t),
			settled: !1
		}), Pr(e, r, t, n, i));
	}, a = t ? _r(e) : null;
	t && a && jr(e), i(mr, a ? Cr(a) : null, n), i(hr, a ? wr(a) : null, Tr(e) ?? n);
}
// src/map/outdoorLayers.ts
var Ir = {
	dem: "demo-elevation",
	shade: "demo-hillshade",
	contourSource: "demo-contour-source",
	contours: "demo-contours",
	routes: "demo-usfs-context",
	routeSource: "demo-usfs-context-source"
}, Lr = {
	4: [4e3, 1e4],
	6: [2e3, 1e4],
	8: [1e3, 5e3],
	10: [500, 2e3],
	12: [100, 500],
	14: [50, 200],
	15: [20, 100]
}, Rr = {
	"line-color": "#FF7B00",
	"line-width": [
		"interpolate",
		["linear"],
		["zoom"],
		4,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			1.6,
			.8
		],
		6,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			2,
			1
		],
		8,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			2.4,
			1.2
		],
		10,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			2.9,
			1.45
		],
		12,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			3.6,
			1.8
		],
		14,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			3.9,
			1.95
		],
		15,
		[
			"case",
			[
				">",
				["get", "level"],
				0
			],
			4.1,
			2.05
		]
	],
	"line-opacity": [
		"interpolate",
		["linear"],
		["zoom"],
		4,
		.6,
		8,
		.85,
		12,
		.9
	]
}, zr = {
	url: "https://tiles.mapterhorn.com/{z}/{x}/{y}.webp",
	maxzoom: 13,
	attribution: "<a href=\"https://mapterhorn.com/attribution/\">© Mapterhorn elevation sources</a>"
}, Br;
function Vr(e) {
	return e ? 16 : 32;
}
function Hr() {
	return Br || (Br = new fr.DemSource({
		id: "zaylist-elevation",
		url: zr.url,
		encoding: "terrarium",
		maxzoom: 13,
		worker: !0,
		cacheSize: Vr(typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches),
		timeoutMs: 15e3
	}), Br.setupMaplibre(a)), Br;
}
function Ur(e, t) {
	if (!e.getStyle()?.layers) return;
	let n = Ir, r = t.beforeId && e.getLayer(t.beforeId) ? t.beforeId : void 0, i = (t) => {
		e.getLayer(t) && e.removeLayer(t);
	}, a = (t) => {
		e.getSource(t) && e.removeSource(t);
	}, o = t.enabled && t.contours !== !1, s = t.enabled && t.terrain !== !1, c = t.enabled && (t.hillshade ?? t.terrain) !== !1;
	if (o || (i(n.contours), a(n.contourSource)), s || e.setTerrain(null), c || i(n.shade), !s && !c && a(n.dem), s || c || o) {
		let t = Hr();
		(s || c) && (e.getSource(n.dem) || e.addSource(n.dem, {
			type: "raster-dem",
			tiles: [t.sharedDemProtocolUrl],
			tileSize: 512,
			encoding: "terrarium",
			maxzoom: 13,
			attribution: zr.attribution
		}), s && e.setTerrain({
			source: n.dem,
			exaggeration: 1
		}), c && !e.getLayer(n.shade) && e.addLayer({
			id: n.shade,
			type: "hillshade",
			source: n.dem,
			paint: {
				"hillshade-shadow-color": "#031009",
				"hillshade-highlight-color": "#8bab43",
				"hillshade-exaggeration": .65
			}
		}, r)), o && (e.getSource(n.contourSource) || e.addSource(n.contourSource, {
			type: "vector",
			tiles: [t.contourProtocolUrl({
				multiplier: 3.28084,
				thresholds: Lr,
				contourLayer: "contours",
				elevationKey: "ele",
				levelKey: "level"
			})],
			maxzoom: 15,
			attribution: zr.attribution
		}), e.getLayer(n.contours) || e.addLayer({
			id: n.contours,
			type: "line",
			source: n.contourSource,
			"source-layer": "contours",
			minzoom: 4,
			paint: Rr
		}, r));
	}
	t.enabled && t.showBagbyContext ? (e.getSource(n.routeSource) || e.addSource(n.routeSource, {
		type: "geojson",
		data: pr.geojson,
		tolerance: 0
	}), e.getLayer(n.routes) || e.addLayer({
		id: n.routes,
		type: "line",
		source: n.routeSource,
		paint: {
			"line-color": "#36E5EF",
			"line-width": 2,
			"line-dasharray": [2, 2]
		}
	}, r)) : (i(n.routes), a(n.routeSource)), Fr(e, t.shields ?? t.enabled, r);
}
// src/map/private-palette.ts
var Wr = {
	ground: "#050506",
	land: "#1c1c1c",
	park: "#262626",
	water: "#090a0b",
	road: "#a3a3a3",
	building: "#1c1c1c",
	label: "#FFFFFF"
}, Gr = "#FF0000", Kr = {
	road: .24,
	majorRoad: .34,
	land: .055,
	water: .08
}, qr = /* @__PURE__ */ new WeakMap();
function Jr(e) {
	qr.delete(e);
}
function Yr(e, t, n) {
	let r = t.id.toLowerCase(), i = "source-layer" in t ? String(t["source-layer"] || "").toLowerCase() : "", a = t.type === "line" && (/road|street|highway|rail|waterway/.test(r) || /^(transportation|transport|roads?|street|water|waterway)$/.test(i)), o = a && !/rail|waterway|ferry|case/.test(r) && (/road|street|highway|bridge|tunnel/.test(r) || /^(transportation|transport|roads?|streets?)$/.test(i)), s = t.type === "fill" && (r.includes("water") || i === "water"), c = t.type === "fill" && !s;
	if (!a && !c && !s) return;
	let l = qr.get(e), u = a ? "line-opacity" : "fill-opacity", f = a ? "line-color" : "fill-color", p = t.id + ":" + u, m = t.id + ":" + f, h = t.id + ":fill-outline-color";
	if (n === "afterz" || n === "zaydark") {
		l || (l = /* @__PURE__ */ new Map(), qr.set(e, l)), l.has(p) || l.set(p, t.paint?.[u] ?? null), l.has(m) || l.set(m, t.paint?.[f] ?? null), s && !l.has(h) && l.set(h, t.paint?.["fill-outline-color"] ?? null);
		let i = l.get(p), g = typeof i == "number" ? i : 1, _ = Gr;
		if (a) {
			let i = /motorway|trunk|primary|highway/.test(r) ? Kr.majorRoad : Kr.road;
			e.setPaintProperty(t.id, "line-color", n === "zaydark" ? _ : o ? [
				"step",
				["zoom"],
				d,
				11 + 1e-6,
				Wr.road
			] : Wr.road), e.setPaintProperty(t.id, "line-opacity", n === "zaydark" ? i : [
				"step",
				["zoom"],
				i,
				13,
				g
			]);
		} else if (c) {
			let a = /park|landcover|wood|forest|vegetation/.test(r) ? Wr.park : Wr.land;
			e.setPaintProperty(t.id, "fill-color", n === "zaydark" ? _ : a), e.setPaintProperty(t.id, "fill-opacity", n === "zaydark" ? Kr.land : i);
		} else n === "afterz" ? (e.setPaintProperty(t.id, "fill-color", Wr.water), e.setPaintProperty(t.id, "fill-outline-color", "#333333"), e.setPaintProperty(t.id, "fill-opacity", i)) : (e.setPaintProperty(t.id, "fill-color", Gr), e.setPaintProperty(t.id, "fill-outline-color", Gr), e.setPaintProperty(t.id, "fill-opacity", Kr.water));
	} else l?.has(p) && (e.setPaintProperty(t.id, u, l.get(p)), l.delete(p), l.has(m) && (e.setPaintProperty(t.id, f, l.get(m)), l.delete(m)), l.has(h) && (e.setPaintProperty(t.id, "fill-outline-color", l.get(h)), l.delete(h)));
}
// src/map/zaydark-ground.ts
var Xr = /* @__PURE__ */ new Set([
	"landcover",
	"landuse",
	"park",
	"earth"
]), Zr = /* @__PURE__ */ new Set(["water", "waterway"]), Qr = /* @__PURE__ */ new Set([
	"transportation",
	"transport",
	"road",
	"roads"
]), $r = /(?:building|house|address|poi|point.of.interest|indoor|entrance)/i;
function ei(e, t) {
	if (e.id.startsWith("demo-") || e.type !== "fill" && e.type !== "line" || !("source" in e) || typeof e.source != "string" || t.sources?.[e.source]?.type !== "vector") return null;
	let n = "source-layer" in e ? e["source-layer"] : void 0;
	return typeof n != "string" || $r.test(e.id) || $r.test(JSON.stringify("filter" in e ? e.filter : null)) ? null : Xr.has(n) && e.type === "fill" ? "land" : Zr.has(n) ? "water" : Qr.has(n) ? "road" : null;
}
var ti = /* @__PURE__ */ new WeakMap();
function ni(e) {
	ti.delete(e);
}
function ri(e, t, n, r) {
	let i = t.indexOf(n), a = r ? t.indexOf(r) : t.length;
	i < 0 || a < 0 || i + 1 === a || (e.moveLayer(n, r), t.splice(i, 1), t.splice(r ? t.indexOf(r) : t.length, 0, n));
}
function ii(e, t) {
	let n = e.getStyle()?.layers?.map((e) => e.id) ?? [];
	for (let r = t.order.length - 1; r >= 0; r--) {
		let i = t.order[r];
		t.moved.has(i) && e.getLayer(i) && ri(e, n, i, t.order.slice(r + 1).find((t) => !!e.getLayer(t)));
	}
}
function ai(e, t, n = "demo-fiction-mask") {
	let r = e.getStyle();
	if (!r?.layers) return !1;
	let i = r.layers.find((e) => e.id === n), a = i?.type === "fill" && i.paint?.["fill-opacity"] === 1, o = ti.get(e);
	if (!t || !a) return o && (ii(e, o), ti.delete(e)), !t;
	o || (o = {
		order: r.layers.map((e) => e.id),
		moved: /* @__PURE__ */ new Set()
	}, ti.set(e, o));
	for (let e = 0; e < r.layers.length; e++) {
		let t = r.layers[e].id;
		if (o.order.includes(t)) continue;
		let n = r.layers.slice(e + 1).find((e) => o.order.includes(e.id) && !o.moved.has(e.id));
		n ? o.order.splice(o.order.indexOf(n.id), 0, t) : o.order.push(t);
	}
	let s = new Set(r.layers.filter((e) => ei(e, r) !== null).map((e) => e.id)), c = o.order.filter((e) => s.has(e));
	[...o.moved].some((e) => !s.has(e)) && (ii(e, o), o.moved.clear());
	let l = e.getStyle().layers, u = l.map((e) => e.id), d = l.findIndex((e) => e.id === n), f = l.slice(d + 1).find((e) => !s.has(e.id))?.id;
	for (let t = c.length - 1; t >= 0; t--) {
		let n = c[t];
		o.moved.add(n), ri(e, u, n, f), f = n;
	}
	return !0;
}
// src/map/modeLayers.ts
var oi = {
	mapz: [
		"#050506",
		"#10141d",
		"#102e43",
		"#232834"
	],
	outzide: [
		"#031009",
		"#123D16",
		"#003380",
		"#35551D"
	],
	afterz: [
		Wr.ground,
		Wr.park,
		Wr.water,
		Wr.road
	],
	zaydark: [
		"#050506",
		"#140b0c",
		"#15151a",
		"#472426"
	],
	boardz: [
		"#1c1a19",
		"#39332c",
		"#18434a",
		"#756d60"
	]
}, si = {
	fire: "demo-fire-danger",
	fireSource: "demo-fire",
	houses: "demo-houses",
	mask: "demo-fiction-mask",
	buildings: "demo-buildings"
}, ci = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap();
function fi(e) {
	ci.delete(e), li.delete(e), ui.delete(e), di.delete(e), Jr(e), ni(e), ar(e);
}
function pi(e) {
	return e.toLowerCase().split(/[^a-z]+/).filter(Boolean);
}
var mi = /* @__PURE__ */ new Set([
	"minor",
	"service",
	"residential",
	"living",
	"unclassified",
	"track"
]), hi = /* @__PURE__ */ new Set([
	"sec",
	"secondary",
	"tertiary"
]), gi = /* @__PURE__ */ new Set([
	"mot",
	"trunk",
	"pri",
	"motorway",
	"primary",
	"major"
]);
function _i(e) {
	let t = e.id.toLowerCase();
	return !!(e.type === "symbol" && /(hamlet|suburb|neighbourhood|neighborhood)/.test(t) || pi(t).some((e) => mi.has(e) || hi.has(e)) && /(road|street|highway|bridge|tunnel)/.test(t) && (e.type === "line" || /name|label/.test(t)) || e.type === "fill" && (t === "building" || t === "building-top"));
}
function vi(e) {
	return pi(e).some((e) => gi.has(e));
}
function yi(e) {
	let t = e.id.toLowerCase();
	return t.startsWith("highway_major") || t === "highway_name_other" || t === "road_oneway" || t === "road_oneway_opposite";
}
var bi = [
	"in",
	["get", "class"],
	["literal", [
		"motorway",
		"trunk",
		"primary"
	]]
], xi = [
	"interpolate",
	["linear"],
	["zoom"],
	8,
	2.8,
	9,
	3.6,
	10,
	4.6,
	11,
	5.8,
	12,
	7,
	13,
	8.4,
	14,
	10
], Si = [
	"interpolate",
	["linear"],
	["zoom"],
	8,
	1.9,
	9,
	2.5,
	10,
	3.2,
	11,
	4,
	12,
	4.9,
	13,
	5.9,
	14,
	7
], Ci = [
	"interpolate",
	["linear"],
	["zoom"],
	11,
	3,
	12,
	3.6,
	13,
	4.4,
	14,
	5.4
], wi = [
	"interpolate",
	["linear"],
	["zoom"],
	11,
	2.1,
	12,
	2.5,
	13,
	3.1,
	14,
	3.8
], Ti = (e) => {
	let t = [
		"interpolate",
		["linear"],
		["zoom"]
	];
	for (let [n, r, i] of e) t.push(n, [
		"match",
		["get", "class"],
		"trunk",
		r,
		"motorway",
		r,
		i
	]);
	return t;
}, Ei = Ti([
	[
		11,
		5.8,
		3.5
	],
	[
		12,
		7,
		4.1
	],
	[
		13,
		8.4,
		4.9
	],
	[
		14,
		10,
		5.9
	]
]), Di = Ti([
	[
		11,
		4,
		2.4
	],
	[
		12,
		4.9,
		3
	],
	[
		13,
		5.9,
		3.7
	],
	[
		14,
		7,
		4.6
	]
]), Oi = Ti([
	[
		9,
		3,
		2
	],
	[
		10,
		3.6,
		2
	],
	[
		11,
		4.2,
		2
	],
	[
		12,
		4.8,
		2.4
	]
]), ki = [
	"match",
	["get", "class"],
	"trunk",
	"#35551D",
	"motorway",
	"#35551D",
	"#91B834"
];
function Ai(e) {
	let t = e.id.toLowerCase();
	if (/rail/.test(t)) return null;
	let n = /case|casing/.test(t), r = /fill|inner/.test(t);
	if (t.startsWith("highway_major")) return n ? {
		casing: !0,
		split: !0,
		width: Ei
	} : r ? {
		casing: !1,
		split: !0,
		width: Di
	} : /subtle/.test(t) ? {
		casing: !1,
		split: !0,
		width: Oi
	} : null;
	let i = pi(t);
	return i.some((e) => e === "mot" || e === "motorway" || e === "trunk") ? i.includes("ramp") ? n ? {
		casing: !0,
		split: !1,
		width: Ci
	} : r ? {
		casing: !1,
		split: !1,
		width: wi
	} : null : n ? {
		casing: !0,
		split: !1,
		width: xi
	} : r ? {
		casing: !1,
		split: !1,
		width: Si
	} : null : null;
}
function ji(e, t) {
	let n = e.getStyle();
	if (!n?.layers) return !1;
	let { mode: r, quality: i } = t, a = si, o = oi[r], s = r === "zaydark", c = (t, n = t) => {
		e.getLayer(t) && e.removeLayer(t), e.getSource(n) && e.removeSource(n);
	};
	Ur(e, {
		enabled: r === "outzide" && t.outdoorAvailable !== !1,
		shields: r === "outzide",
		terrain: i !== "low" && t.outdoorTerrain !== !1,
		hillshade: i !== "low",
		contours: i !== "low",
		beforeId: n.layers.find((e) => e.type === "symbol")?.id
	}), r === "outzide" && t.fireGeoJSON || c(a.fire, a.fireSource), c(a.houses), s && t.overlay || c(a.mask);
	for (let t of e.getStyle().layers) {
		if (t.id.startsWith("demo-")) continue;
		let n = t.id.toLowerCase();
		if (_i(t)) {
			let n = li.get(e);
			r === "outzide" ? (n || (n = /* @__PURE__ */ new Map(), li.set(e, n)), n.has(t.id) || n.set(t.id, t.layout?.visibility), e.setLayoutProperty(t.id, "visibility", "none")) : n?.has(t.id) && (e.setLayoutProperty(t.id, "visibility", n.get(t.id) ?? "visible"), n.delete(t.id));
		}
		if (yi(t) && typeof e.setFilter == "function") {
			let n = ui.get(e);
			if (r === "outzide") {
				n || (n = /* @__PURE__ */ new Map(), ui.set(e, n)), n.has(t.id) || n.set(t.id, t.filter ?? null);
				let r = n.get(t.id);
				e.setFilter(t.id, r ? [
					"all",
					r,
					bi
				] : bi);
			} else n?.has(t.id) && (e.setFilter(t.id, n.get(t.id)), n.delete(t.id));
		}
		if (r !== "zaydark" && r !== "afterz" && Yr(e, t, r), t.type === "background" && e.setPaintProperty(t.id, "background-color", o[0]), t.type === "fill") {
			let i = r === "outzide" && /wood|forest|vegetation/.test(n) ? "#255C28" : o[1];
			e.setPaintProperty(t.id, "fill-color", n.includes("water") ? o[2] : /park|landcover|wood|forest|vegetation/.test(n) ? i : o[0]);
		}
		if (t.type === "line" && /road|street|highway|rail|bridge|tunnel/.test(n)) {
			let i = r === "outzide" && vi(n) && !/rail/.test(n), a = r === "outzide" && !/rail/.test(n) ? Ai(t) : null;
			if (a) {
				let n = di.get(e);
				n || (n = /* @__PURE__ */ new Map(), di.set(e, n)), n.has(t.id) || n.set(t.id, t.paint?.["line-width"] ?? null), n.get(t.id) != null && e.setPaintProperty(t.id, "line-width", a.width);
			} else if (r !== "outzide") {
				let n = di.get(e);
				if (n?.has(t.id)) {
					let r = n.get(t.id);
					r != null && e.setPaintProperty(t.id, "line-width", r), n.delete(t.id);
				}
			}
			e.setPaintProperty(t.id, "line-color", a?.casing ? a.split ? ki : "#35551D" : i ? "#91B834" : o[3]);
		}
		if (t.type === "symbol" && t.layout?.["text-field"]) {
			let n = r === "outzide" ? "#A9BC98" : r === "afterz" ? Wr.label : r === "zaydark" ? "#f0dbdb" : r === "boardz" ? "#e8ddc8" : "#c5d0dc";
			e.setPaintProperty(t.id, "text-color", n), e.setPaintProperty(t.id, "text-halo-color", r === "outzide" ? "#07130b" : r === "boardz" ? "#211b17" : "#050506"), e.setPaintProperty(t.id, "text-halo-width", 1.15);
		}
		if (sr(e, t, r), (r === "zaydark" || r === "afterz") && Yr(e, t, r), t.type === "fill-extrusion") {
			e.setPaintProperty(t.id, "fill-extrusion-color", r === "outzide" ? "#263926" : r === "afterz" ? Wr.building : r === "mapz" ? "#292d37" : "#22242b");
			let n = ci.get(e);
			s ? (n || (n = /* @__PURE__ */ new Map(), ci.set(e, n)), n.has(t.id) || n.set(t.id, t.layout?.visibility), e.setLayoutProperty(t.id, "visibility", "none")) : n?.has(t.id) && (e.setLayoutProperty(t.id, "visibility", n.get(t.id) ?? "visible"), n.delete(t.id));
		}
	}
	e.getSource("protomaps") && !e.getLayer(a.buildings) && e.addLayer({
		id: a.buildings,
		type: "fill-extrusion",
		source: "protomaps",
		"source-layer": "buildings",
		minzoom: 14,
		paint: {
			"fill-extrusion-height": [
				"coalesce",
				["get", "height"],
				["get", "render_height"],
				6
			],
			"fill-extrusion-base": [
				"coalesce",
				["get", "min_height"],
				0
			],
			"fill-extrusion-opacity": .75
		}
	}), e.getLayer(a.buildings) && (e.setPaintProperty(a.buildings, "fill-extrusion-color", r === "outzide" ? "#263926" : r === "afterz" ? Wr.building : r === "mapz" ? "#292d37" : "#22242b"), e.setLayoutProperty(a.buildings, "visibility", s || r === "afterz" ? "none" : "visible"));
	let l = (t, n, r) => {
		let i = e.getSource(t);
		i ? i.setData(n) : e.addSource(t, {
			type: "geojson",
			data: n
		}), e.getLayer(r.id) || e.addLayer(r);
	};
	return r === "outzide" && t.fireGeoJSON && l(a.fireSource, t.fireGeoJSON, {
		id: a.fire,
		type: "fill",
		source: a.fireSource,
		paint: {
			"fill-color": ["get", "color"],
			"fill-opacity": .26,
			"fill-outline-color": ["get", "color"]
		}
	}), s && t.overlay && (l(a.mask, t.overlay.sceneBoundary, {
		id: a.mask,
		type: "fill",
		source: a.mask,
		paint: {
			"fill-color": o[0],
			"fill-opacity": 1
		}
	}), e.setPaintProperty(a.mask, "fill-color", o[0]), e.setPaintProperty(a.mask, "fill-opacity", 1)), ai(e, s && !!t.overlay, a.mask), !0;
}
// src/map/city-sparkles.js
function Mi(e, t = () => 0, { visibleCore: n = !1, palette: r = [] } = {}) {
	let i = r.map((e) => `vec3(${[
		1,
		3,
		5
	].map((t) => (parseInt(e.slice(t, t + 2), 16) / 255).toFixed(8)).join(",")})`), a = e.MercatorCoordinate.fromLngLat([-122.67, 45.53]), o = a.meterInMercatorCoordinateUnits();
	return {
		id: "city-sparkles",
		type: "custom",
		renderingMode: "3d",
		count: 0,
		time: 0,
		still: !1,
		update(n, r, i) {
			let s = this.time !== r || this.still !== i || this.points !== n;
			this.time = r, this.still = i, this.points !== n && (this.points = n, this.vertices = new Float32Array(n.flatMap((n) => {
				let r = e.MercatorCoordinate.fromLngLat(n.coordinates, n.height + .8 + t(n.coordinates));
				return [
					(r.x - a.x) / o,
					(r.y - a.y) / o,
					r.z / o,
					n.phase,
					n.rate,
					+!!n.star + (n.white ? 2 : 0)
				];
			}))), s && this.map?.triggerRepaint();
		},
		onAdd(e, t) {
			this.map = e;
			let r = (e, n) => {
				let r = t.createShader(e);
				if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) throw Error(t.getShaderInfoLog(r));
				return r;
			}, a = r(t.VERTEX_SHADER, `#version 300 es
        in vec3 a_position; in vec3 a_light;
        uniform mat4 u_matrix; uniform float u_time; uniform float u_dpr; uniform float u_still;
        out float v_wave; out float v_star; out vec3 v_tint;
        ${i.length ? `const vec3 paletteColors[${i.length}]=vec3[${i.length}](${i.join(",")});` : ""}
        float noise(float seed){return fract(sin(seed*127.1)*43758.5453);}
        void main(){
          gl_Position=u_matrix*vec4(a_position,1.);
          v_tint=${i.length ? `paletteColors[int(floor(noise(a_light.x*17.3)*${i.length}.))]` : "vec3(.66,.86,1.)"};
          v_tint=mix(v_tint,vec3(1.),step(1.5,a_light.z));
          // Off-camera roofs skip light animation; depth testing handles occlusion.
          if(gl_Position.w<=0.||abs(gl_Position.x)>gl_Position.w||abs(gl_Position.y)>gl_Position.w||abs(gl_Position.z)>gl_Position.w){
            v_wave=0.;v_star=0.;gl_PointSize=1.;return;
          }
          // Each light has a distinct clock, intensity and randomly skipped beats.
          float clock=u_time*a_light.y*.29+a_light.x,beat=floor(clock);
          float peak=.4+.6*noise(beat+a_light.x*3.7);
          float lit=step(.2,noise(beat*1.93+a_light.x*7.31));
          float twinkle=pow(max(0.,sin(fract(clock)*3.14159265)),4.)*peak*lit;
          v_wave=mix(twinkle,.32,u_still);v_star=mod(a_light.z,2.);
          float bloom=v_star*smoothstep(.58,.92,v_wave);
          gl_PointSize=(${n ? "4.2+v_wave*2.1" : "3.2+v_wave*3.1"}+bloom*6.8)*u_dpr;
        }`), o = r(t.FRAGMENT_SHADER, `#version 300 es
        precision highp float; in float v_wave; in float v_star; in vec3 v_tint; out vec4 color;
        void main(){
          vec2 p=gl_PointCoord*2.-1.;float r=length(p);
          if(r>1.)discard;
          float halo=exp(-r*r*7.)*.3;
          float core=1.-smoothstep(${n ? ".08,.26" : ".025,.13"},r);
          float rays=(exp(-abs(p.x)*60.)+exp(-abs(p.y)*60.))*(1.-smoothstep(.15,.95,r));
          float alpha=clamp((halo+core+rays*v_star*smoothstep(.25,.8,v_wave)*.62)*(${n ? ".22+.78*v_wave" : ".10+.90*v_wave"}),0.,1.);
          if(alpha<.008)discard;
          color=vec4(${i.length ? "v_tint" : "mix(v_tint,vec3(1.),core)"}*alpha,alpha);
        }`);
			if (this.program = t.createProgram(), t.attachShader(this.program, a), t.attachShader(this.program, o), t.linkProgram(this.program), t.deleteShader(a), t.deleteShader(o), !t.getProgramParameter(this.program, t.LINK_STATUS)) throw Error(t.getProgramInfoLog(this.program));
			this.uniforms = Object.fromEntries([
				"u_matrix",
				"u_time",
				"u_dpr",
				"u_still"
			].map((e) => [e, t.getUniformLocation(this.program, e)])), this.buffer = t.createBuffer(), this.vao = t.createVertexArray(), t.bindVertexArray(this.vao), t.bindBuffer(t.ARRAY_BUFFER, this.buffer);
			for (let [e, n] of [["a_position", 0], ["a_light", 12]]) {
				let r = t.getAttribLocation(this.program, e);
				t.enableVertexAttribArray(r), t.vertexAttribPointer(r, 3, t.FLOAT, !1, 24, n);
			}
			t.bindVertexArray(null);
		},
		render(e, t) {
			if (this.vertices &&= (e.bindBuffer(e.ARRAY_BUFFER, this.buffer), e.bufferData(e.ARRAY_BUFFER, this.vertices, e.STATIC_DRAW), this.count = this.vertices.length / 6, null), !this.count) return;
			let n = t.defaultProjectionData.mainMatrix, r = /* @__PURE__ */ new Float32Array(16);
			for (let e = 0; e < 4; e++) r[e] = n[e] * o, r[4 + e] = n[4 + e] * o, r[8 + e] = n[8 + e] * o, r[12 + e] = n[e] * a.x + n[4 + e] * a.y + n[12 + e];
			e.useProgram(this.program), e.bindVertexArray(this.vao), e.uniformMatrix4fv(this.uniforms.u_matrix, !1, r), e.uniform1f(this.uniforms.u_time, this.time), e.uniform1f(this.uniforms.u_dpr, e.drawingBufferWidth / this.map.getCanvas().clientWidth), e.uniform1f(this.uniforms.u_still, +!!this.still);
			let i = e.getParameter(e.DEPTH_WRITEMASK);
			e.depthMask(!1), e.drawArrays(e.POINTS, 0, this.count), e.depthMask(i), e.bindVertexArray(null);
		},
		onRemove(e, t) {
			t.deleteBuffer(this.buffer), t.deleteVertexArray(this.vao), t.deleteProgram(this.program), this.map = null, this.points = null, this.vertices = null, this.count = 0;
		}
	};
}
// src/map/city-sparkles-controller.ts
var Ni = [
	"#7B00FF",
	"#0066FF",
	"#FFDD00",
	"#00FFFF",
	"#FF1FA0",
	"#2BFF00",
	"#FF7B00"
];
function Pi(e) {
	let t = {
		buildings: [],
		roads: []
	}, n = /* @__PURE__ */ new Set();
	for (let r of e?.layers || []) {
		let i = r.source, a = r["source-layer"];
		if (!i || !a || e.sources?.[i]?.type !== "vector") continue;
		let o = /^buildings?$/.test(a) ? "buildings" : /^(transportation|roads?|street)$/.test(a) ? "roads" : null, s = `${i}:${a}`;
		o && !n.has(s) && (t[o].push({
			source: i,
			sourceLayer: a
		}), n.add(s));
	}
	return t;
}
function Fi(e, t, n, r, i) {
	let a = [], o = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = t.geometry?.type === "Polygon" ? t.geometry.coordinates[0] : t.geometry?.type === "MultiPolygon" ? t.geometry.coordinates[0]?.[0] : null;
		if (!e?.length) continue;
		let n = JSON.stringify(e);
		if (o.has(n)) continue;
		o.add(n);
		let r = Number(t.properties?.render_height || t.properties?.height), i = Number.isFinite(r) && r > 0 ? r : 9;
		a.push({
			ring: e,
			height: i
		});
	}
	let s = n <= 16, c = Le(s ? a : a.filter((e) => e.height <= 3), s ? i ? 1680 : 2880 : i ? r ? 840 : 560 : r ? 1200 : 960, {
		sampleModulo: s ? 5 : 10,
		lightsPerRoof: s ? 1 : 5,
		bloomPercent: 3,
		distribute: !0
	});
	if (s && (n < 12.75 || c.length < 200)) {
		let e = Re(t, i ? 1680 : 2880, {
			bloomPercent: 3,
			sampleModulo: 5
		});
		e.length && (c = e);
	}
	return ze(c, 30);
}
function Ii(e, { still: t = !1 } = {}) {
	let n = Mi(a, () => 0, {
		visibleCore: !0,
		palette: Ni
	}), r = !1, i = [], o, s, c = () => {
		if (!(r || !e.getStyle()?.layers || e.getLayer(n.id))) try {
			e.addLayer(n);
		} catch (e) {
			console.warn("City sparkles unavailable", e);
		}
	}, l = () => {
		if (r || document.hidden || e.isMoving() || (c(), !e.getLayer(n.id))) return;
		let a = Pi(e.getStyle()), o = (t) => t.flatMap(({ source: t, sourceLayer: n }) => {
			try {
				return e.querySourceFeatures(t, { sourceLayer: n });
			} catch {
				return [];
			}
		});
		i = Fi(o(a.buildings), o(a.roads), e.getZoom(), e.getPitch() < 8, matchMedia("(pointer:coarse)").matches), n.update(i, performance.now() / 1e3, t);
	}, u = () => {
		s !== void 0 && clearTimeout(s), s = window.setTimeout(l, 250);
	}, d = () => {
		document.hidden || u();
	};
	return c(), u(), e.on("moveend", u), e.on("sourcedata", u), e.on("style.load", u), document.addEventListener("visibilitychange", d), t || (o = window.setInterval(() => {
		!document.hidden && !r && e.getLayer(n.id) && i.length && n.update(i, performance.now() / 1e3, !1);
	}, 100)), () => {
		r = !0, o !== void 0 && clearInterval(o), s !== void 0 && clearTimeout(s), e.off("moveend", u), e.off("sourcedata", u), e.off("style.load", u), document.removeEventListener("visibilitychange", d), e.getLayer(n.id) && e.removeLayer(n.id);
	};
}
// src/map/motion-preference.ts
function Li(e = globalThis) {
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
		if (t.key !== null && t.key !== "pdx-calm-mode") return;
		try {
			if (t.storageArea && t.storageArea !== e.localStorage) return;
		} catch {
			return;
		}
		let r = i.matches;
		n = t.key !== null && t.newValue === "true", r !== i.matches && a();
	}
	return e.addEventListener?.("storage", o), t?.addEventListener("change", a), i;
}
var Ri = Li();
// src/map/map-resilience.ts
function zi(e) {
	if ([
		"lng",
		"lat",
		"zoom"
	].some((t) => !e.has(t) || e.get(t).trim() === "")) return null;
	let t = [Number(e.get("lng")), Number(e.get("lat"))], n = Number(e.get("zoom")), r = Number(e.get("pitch") ?? 45), i = Number(e.get("bearing") ?? -12);
	return ![
		...t,
		n,
		r,
		i
	].every(Number.isFinite) || Math.abs(t[0]) > 180 || Math.abs(t[1]) > 85.051129 || n < -2 || n > 22 || r < 0 || r > 70 || Math.abs(i) > 360 ? null : {
		center: t,
		zoom: n,
		pitch: r,
		bearing: i
	};
}
function Bi(e) {
	let t = e.getCenter();
	return {
		center: [Math.abs(t.lng) <= 180 ? t.lng : ((t.lng + 180) % 360 + 360) % 360 - 180, t.lat],
		zoom: e.getZoom(),
		pitch: e.getPitch(),
		bearing: e.getBearing(),
		padding: {
			top: e.getPadding().top ?? 0,
			bottom: e.getPadding().bottom ?? 0,
			left: e.getPadding().left ?? 0,
			right: e.getPadding().right ?? 0
		}
	};
}
function Vi(e, t) {
	return {
		pixelRatio: t === "low" ? 1 : e ? 1.25 : 1,
		fadeDuration: 0,
		maxTileCacheSize: e ? 80 : 200,
		canvasContextAttributes: {
			antialias: !e && t !== "low",
			powerPreference: "high-performance",
			alpha: !0,
			preserveDrawingBuffer: !1
		}
	};
}
function Hi(e, t, n = 0) {
	return t ? e >= 8.5 || n >= 10 : e >= 10 || n >= 15;
}
function Ui(e = 3, t = 3e5) {
	let n = [];
	return {
		take(r) {
			return n = n.filter((e) => r - e < t), n.length >= e ? !1 : (n.push(r), !0);
		},
		reset() {
			n = [];
		}
	};
}
var Wi = {
	kind: "ready",
	message: "",
	canRetry: !1
};
function Gi(e, t) {
	return !!t && !t.startsWith("demo-") && ["vector", "raster"].includes(e?.sources?.[t]?.type);
}
function Ki(e) {
	let { layers: t, ...n } = e;
	return structuredClone({
		...n,
		layers: (t || []).filter((e) => e.type !== "custom")
	});
}
function qi(e, t) {
	let n = t.scope ?? globalThis, r = t.now ?? Date.now, i = Ui(), a = !1, o = !1, s = !1, c = !1, l, u = !1, d = !1, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = () => {
		l !== void 0 && n.clearTimeout(l), l = void 0;
	}, h = (e) => {
		a || t.onStatus(e);
	}, g = () => {
		a || (o ? h({
			kind: "graphics",
			message: "Graphics paused. Your map position is kept while the graphics context recovers.",
			canRetry: !1
		}) : n.navigator?.onLine === !1 ? h({
			kind: "offline",
			message: "Offline. Last loaded cards and map position are kept. Reconnect to load tiles.",
			canRetry: !1
		}) : s ? h({
			kind: "recovering",
			message: "Restoring map graphics and tiles. Your position is kept.",
			canRetry: !1
		}) : f.size ? h({
			kind: "tiles",
			message: "Some basemap tiles could not load. Discovery and cards still work.",
			canRetry: !0
		}) : h(Wi));
	}, _ = () => {
		if (!a) try {
			t.onCamera?.(Bi(e));
		} catch {}
	}, v = () => {
		m(), s && !n.document?.hidden && n.navigator?.onLine !== !1 && (l = n.setTimeout(() => {
			l = void 0, s = !1, h({
				kind: "stopped",
				message: "The map has not recovered yet. Your position and cards are kept. Try again when ready.",
				canRetry: !0
			});
		}, 35e3));
	}, y = () => {
		if (a || o) return !1;
		if (n.document?.hidden || n.navigator?.onLine === !1) return c = !0, g(), !1;
		if (s) return !1;
		if (!i.take(r())) return h({
			kind: "stopped",
			message: "Repeated graphics failures paused recovery to protect device memory. Your cards remain available.",
			canRetry: !0
		}), !1;
		let t = e.getStyle();
		if (!t) return h({
			kind: "startup",
			message: "The basemap style is unavailable. Cards remain available.",
			canRetry: !0
		}), !1;
		_(), p.clear();
		for (let t of e.listImages()) {
			let n = e.getImage(t);
			n && p.set(t, n);
		}
		s = !0, c = !1, u = !1, d = !1, g(), v();
		try {
			let n = Bi(e);
			return e.stop(), e.setStyle(Ki(t), { diff: !1 }), e.jumpTo(n), e.triggerRepaint(), !0;
		} catch {
			return s = !1, m(), h({
				kind: "stopped",
				message: "Map recovery failed. Your cards and saved position remain available.",
				canRetry: !0
			}), !1;
		}
	}, b = () => {
		for (let t of f) Gi(e.getStyle(), t) || f.delete(t);
		if (!s) g();
		else {
			d = !0;
			for (let [t, n] of p) e.hasImage(t) || e.addImage(t, n.data, {
				pixelRatio: n.pixelRatio,
				sdf: n.sdf,
				stretchX: n.stretchX,
				stretchY: n.stretchY,
				content: n.content
			});
			p.clear(), e.triggerRepaint();
		}
	}, x = () => {
		s && (u = !0, S());
	}, S = () => {
		if (!s || !d || !u || f.size) return;
		let n = e.getStyle();
		Object.entries(n?.sources || {}).filter(([e]) => Gi(n, e)).some(([t]) => !e.isSourceLoaded(t)) || (s = !1, m(), t.onRestored?.(), g());
	}, C = (t) => {
		Gi(e.getStyle(), t.sourceId) && (f.add(t.sourceId), g());
	}, ee = (t) => {
		Gi(e.getStyle(), t.sourceId) && t.tile?.state === "loaded" && (f.delete(t.sourceId), S(), g());
	}, w = (e) => {
		e.preventDefault?.(), _(), o = !0, s = !1, m(), g();
	}, T = () => {
		o = !1, y();
	}, E = () => {
		a || (c && !n.document?.hidden && n.navigator?.onLine !== !1 ? y() : (v(), g()), n.document?.hidden || (e.resize(), e.triggerRepaint()));
	}, D = () => {
		if (!a) {
			_(), a = !0, m(), p.clear();
			for (let [t, n] of O) e.off(t, n);
			n.document?.removeEventListener("visibilitychange", E), n.removeEventListener?.("online", E), n.removeEventListener?.("offline", E);
		}
	}, O = [
		["error", C],
		["sourcedata", ee],
		["render", x],
		["style.load", b],
		["webglcontextlost", w],
		["webglcontextrestored", T],
		["moveend", _],
		["remove", D]
	];
	for (let [t, n] of O) e.on(t, n);
	return n.document?.addEventListener("visibilitychange", E), n.addEventListener?.("online", E), n.addEventListener?.("offline", E), _(), g(), {
		get restoring() {
			return s;
		},
		retry() {
			return i.reset(), y();
		},
		dispose: D
	};
}
// src/legacy/shared/boardMotion.ts
function Ji(e) {
	let t = 2166136261;
	for (let n of e) t = Math.imul(t ^ n.charCodeAt(0), 16777619) >>> 0;
	let n = Math.imul(t ^ t >>> 16, 73244475) >>> 0;
	return {
		plane: t & 1 ? "nodes" : "lines",
		networkCycle: 16 + n % 14001 / 1e3,
		networkPhase: -((n >>> 7) % 29001) / 1e3,
		pinCycle: 9 + t % 11001 / 1e3,
		pinPhase: -((t >>> 8) % 19001) / 1e3
	};
}
// src/legacy/client/src/components/board/BoardPushPin.tsx
function Yi(e) {
	let t = (0, _.c)(65), { postKey: n, label: r } = e, i = (0, g.useId)(), a;
	if (t[0] !== i) {
		let e;
		t[2] === Symbol.for("react.memo_cache_sentinel") ? (e = /:/g, t[2] = e) : e = t[2], a = i.replace(e, ""), t[0] = i, t[1] = a;
	} else a = t[1];
	let o = `pin-wire-${a}`, s = `${o}-body`, c;
	t[3] === n ? c = t[4] : (c = Ji(n), t[3] = n, t[4] = c);
	let l = c, u;
	t[5] === n ? u = t[6] : (u = Array.from(n).reduce(Xi, 0), t[5] = n, t[6] = u);
	let d = u, f = d % 4, p;
	t[7] === d ? p = t[8] : (p = Math.imul(d ^ d >>> 16, 73244475), t[7] = d, t[8] = p);
	let m = p >>> 0, h = `${l.pinCycle}s`, v = `${l.pinPhase}s`, y = `url(#${o})`, b = 8.2 + m % 4901 / 1e3, x;
	t[9] === b ? x = t[10] : (x = b.toFixed(3), t[9] = b, t[10] = x);
	let S = `${x}s`, C = `${-((m >>> 7) % 13001) / 1e3}s`, ee;
	t[11] !== S || t[12] !== C || t[13] !== h || t[14] !== v || t[15] !== y ? (ee = {
		"--pin-glitch-cycle": h,
		"--pin-glitch-phase": v,
		"--pin-wire-paint": y,
		"--pin-material-cycle": S,
		"--pin-material-phase": C
	}, t[11] = S, t[12] = C, t[13] = h, t[14] = v, t[15] = y, t[16] = ee) : ee = t[16];
	let w = ee, T;
	t[17] === r ? T = t[18] : (T = r ? {
		role: "img",
		"aria-label": r,
		"data-label": r
	} : { "aria-hidden": !0 }, t[17] = r, t[18] = T);
	let E = T, D = `ab-pin pdx-glass-rebind ab-pin--${f}`, O;
	t[19] === r ? O = t[20] : (O = r ? /* @__PURE__ */ (0, M.jsx)("title", { children: r }) : null, t[19] = r, t[20] = O);
	let te, k, ne;
	t[21] === Symbol.for("react.memo_cache_sentinel") ? (te = /* @__PURE__ */ (0, M.jsx)("stop", {
		offset: "0",
		stopColor: "var(--ab-accent,var(--c))"
	}), k = /* @__PURE__ */ (0, M.jsx)("stop", {
		offset: ".45",
		stopColor: "var(--ab-accent,var(--c))"
	}), ne = /* @__PURE__ */ (0, M.jsx)("stop", {
		offset: "1",
		stopColor: "var(--ab-accent,var(--c))"
	}), t[21] = te, t[22] = k, t[23] = ne) : (te = t[21], k = t[22], ne = t[23]);
	let A;
	t[24] === o ? A = t[25] : (A = /* @__PURE__ */ (0, M.jsxs)("linearGradient", {
		id: o,
		gradientUnits: "userSpaceOnUse",
		x1: "10",
		y1: "5",
		x2: "30",
		y2: "34",
		children: [
			te,
			k,
			ne
		]
	}), t[24] = o, t[25] = A);
	let re = `${o}-slice-a`, j;
	t[26] === Symbol.for("react.memo_cache_sentinel") ? (j = /* @__PURE__ */ (0, M.jsx)("path", { d: "M0 7H40V14H0Z" }), t[26] = j) : j = t[26];
	let ie;
	t[27] === re ? ie = t[28] : (ie = /* @__PURE__ */ (0, M.jsx)("clipPath", {
		id: re,
		children: j
	}), t[27] = re, t[28] = ie);
	let ae = `${o}-slice-b`, oe;
	t[29] === Symbol.for("react.memo_cache_sentinel") ? (oe = /* @__PURE__ */ (0, M.jsx)("path", { d: "M0 23H40V28H0Z" }), t[29] = oe) : oe = t[29];
	let se;
	t[30] === ae ? se = t[31] : (se = /* @__PURE__ */ (0, M.jsx)("clipPath", {
		id: ae,
		children: oe
	}), t[30] = ae, t[31] = se);
	let ce;
	t[32] !== A || t[33] !== ie || t[34] !== se ? (ce = /* @__PURE__ */ (0, M.jsxs)("defs", { children: [
		A,
		ie,
		se
	] }), t[32] = A, t[33] = ie, t[34] = se, t[35] = ce) : ce = t[35];
	let le;
	t[36] === Symbol.for("react.memo_cache_sentinel") ? (le = /* @__PURE__ */ (0, M.jsx)("ellipse", {
		className: "ab-pin__contact",
		cx: "21",
		cy: "41",
		rx: "6",
		ry: "2"
	}), t[36] = le) : le = t[36];
	let ue;
	t[37] === Symbol.for("react.memo_cache_sentinel") ? (ue = /* @__PURE__ */ (0, M.jsx)("path", {
		className: "ab-pin__needle",
		d: "M18 27 24 29 20 40Z"
	}), t[37] = ue) : ue = t[37];
	let de;
	t[38] === Symbol.for("react.memo_cache_sentinel") ? (de = /* @__PURE__ */ (0, M.jsxs)("g", {
		className: "ab-pin__solid",
		children: [
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__side",
				d: "m10 24 7-8 1-8 10 3-4 9 6 10-11 4-10-5Z"
			}),
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__face",
				d: "m10 24 10-3 10 9-11 4-10-5Z"
			}),
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__neck",
				d: "m17 16 1-8 10 3-4 9-4 1Z"
			}),
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__cap-side",
				d: "m12 7 3-4 16 5 1 6-9 4-11-5Z"
			}),
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__cap",
				d: "m12 7 10-4 9 5-9 5Z"
			}),
			/* @__PURE__ */ (0, M.jsx)("path", {
				className: "ab-pin__shine",
				d: "m14 7 8-2 6 3M11 25l8-2 5 4"
			})
		]
	}), t[38] = de) : de = t[38];
	let fe;
	t[39] === Symbol.for("react.memo_cache_sentinel") ? (fe = /* @__PURE__ */ (0, M.jsxs)("g", {
		className: "ab-pin__surface-wire",
		children: [/* @__PURE__ */ (0, M.jsx)("path", { d: "m12 7 10-4 9 5 1 6-9 4-11-5V7Zm0 0 10 6 9-5m-9 5 1 5m-6-2 3 5 4-1 4-9M17 16l-7 8-1 5 10 5 11-4-6-10M10 24l10-3 10 9m-11 4 1-13" }), /* @__PURE__ */ (0, M.jsx)("path", { d: "m16 5 11 6m-8-7 11 5M14 10l9 5 8-4M16 18l8 5m-10-2 12 5m-14 0 7 4 8-3m-13-4 5 11m4-12 2 9" })]
	}), t[39] = fe) : fe = t[39];
	let pe;
	t[40] === Symbol.for("react.memo_cache_sentinel") ? (pe = /* @__PURE__ */ (0, M.jsxs)("g", {
		className: "ab-pin__wire",
		children: [/* @__PURE__ */ (0, M.jsx)("path", { d: "m22 3 9 5 1 6-9 4-1-5V3Zm0 10 9-5m-8 10 1 2 6 10-11 4 1-13 4-1m-4 1 10 9m-11 4 5-14" }), /* @__PURE__ */ (0, M.jsx)("path", {
			className: "ab-pin__mesh",
			d: "m26 6-3 12m5-9-1 7m-7 9 7 1m-7 3 9 1"
		})]
	}), t[40] = pe) : pe = t[40];
	let me;
	t[41] === s ? me = t[42] : (me = /* @__PURE__ */ (0, M.jsxs)("g", {
		id: s,
		className: "ab-pin__body",
		children: [
			de,
			fe,
			pe
		]
	}), t[41] = s, t[42] = me);
	let he = `url(#${o}-slice-a)`, ge = `#${s}`, _e;
	t[43] === ge ? _e = t[44] : (_e = /* @__PURE__ */ (0, M.jsx)("use", {
		href: ge,
		className: "ab-pin__tear ab-pin__tear--a"
	}), t[43] = ge, t[44] = _e);
	let N;
	t[45] !== he || t[46] !== _e ? (N = /* @__PURE__ */ (0, M.jsx)("g", {
		clipPath: he,
		children: _e
	}), t[45] = he, t[46] = _e, t[47] = N) : N = t[47];
	let P = `url(#${o}-slice-b)`, ve = `#${s}`, ye;
	t[48] === ve ? ye = t[49] : (ye = /* @__PURE__ */ (0, M.jsx)("use", {
		href: ve,
		className: "ab-pin__tear ab-pin__tear--b"
	}), t[48] = ve, t[49] = ye);
	let be;
	t[50] !== P || t[51] !== ye ? (be = /* @__PURE__ */ (0, M.jsx)("g", {
		clipPath: P,
		children: ye
	}), t[50] = P, t[51] = ye, t[52] = be) : be = t[52];
	let xe;
	t[53] === Symbol.for("react.memo_cache_sentinel") ? (xe = /* @__PURE__ */ (0, M.jsxs)("g", {
		className: "ab-pin__glitch",
		children: [/* @__PURE__ */ (0, M.jsx)("path", { d: "M27 8h8m-13 9h8M9 26h9m7 4h9" }), /* @__PURE__ */ (0, M.jsx)("path", { d: "M30 11h4M7 28h5" })]
	}), t[53] = xe) : xe = t[53];
	let Se;
	t[54] !== me || t[55] !== N || t[56] !== be ? (Se = /* @__PURE__ */ (0, M.jsxs)("g", {
		className: "ab-pin__hardware",
		children: [
			ue,
			me,
			N,
			be,
			xe
		]
	}), t[54] = me, t[55] = N, t[56] = be, t[57] = Se) : Se = t[57];
	let F;
	return t[58] !== E || t[59] !== w || t[60] !== D || t[61] !== O || t[62] !== ce || t[63] !== Se ? (F = /* @__PURE__ */ (0, M.jsxs)("svg", {
		className: D,
		style: w,
		viewBox: "0 0 40 48",
		...E,
		focusable: "false",
		children: [
			O,
			ce,
			le,
			Se
		]
	}), t[58] = E, t[59] = w, t[60] = D, t[61] = O, t[62] = ce, t[63] = Se, t[64] = F) : F = t[64], F;
}
function Xi(e, t) {
	return e * 31 + t.charCodeAt(0) >>> 0;
}
// src/map/hologram-layout.ts
var Zi = 14.1, Qi = ["tall"], $i = { tall: 96 }, ea = 46, ta = { tall: {
	w: 140,
	h: 249,
	d: 28
} }, na = 110, ra = 30, H = 260, ia = .22;
function aa(e) {
	return e >= 14.1 ? 1 : 2 ** ((e - Zi) * ia);
}
var oa = (() => {
	let e = [];
	for (let t = -144; t <= 80; t += 16) for (let n = -176; n <= 176; n += 16) e.push([n, t]);
	return e.sort((e, t) => e[0] * e[0] + e[1] * e[1] - (t[0] * t[0] + t[1] * t[1]) || e[1] - t[1] || e[0] - t[0]), e;
})(), sa = 30, ca = 460, la = .45, ua = 10, da = {
	l: 6,
	r: 6,
	t: 16,
	b: 4
}, fa = {
	x: 60,
	top: 60,
	bottom: 340
}, pa = 176;
function ma(e) {
	return e < 700 ? .6 : 1;
}
function ha(e, t, n, r) {
	return ae(e, n, r).tall;
}
function ga(e, t, n, r, i, a) {
	return {
		form: t,
		w: j(re(a).w) * r,
		h: ha(e, t, i, a) * r,
		bottom: n.y - (ea + $i[t]) * r
	};
}
var _a = (e, t, n, r) => ({
	x: e - n / 2,
	y: t - r,
	w: n,
	h: r
}), va = (e, t, n) => e.x < t.x + t.w + n && e.x + e.w + n > t.x && e.y < t.y + t.h + n && e.y + e.h + n > t.y, ya = (e, t, n, r, i, a) => (n - e) * (a - t) - (r - t) * (i - e);
function ba(e, t) {
	let n = ya(t.ax, t.ay, t.bx, t.by, e.ax, e.ay), r = ya(t.ax, t.ay, t.bx, t.by, e.bx, e.by), i = ya(e.ax, e.ay, e.bx, e.by, t.ax, t.ay), a = ya(e.ax, e.ay, e.bx, e.by, t.bx, t.by);
	return (n > 0 && r < 0 || n < 0 && r > 0) && (i > 0 && a < 0 || i < 0 && a > 0);
}
var xa = (e, t, n, r) => e.x >= da.l && e.y >= r && e.x + e.w <= t - da.r && e.y + e.h <= n - da.b;
function Sa(e, t) {
	let n = Math.atan2(e, Math.max(20, t)) * 180 / Math.PI;
	return -Math.max(-26, Math.min(26, n));
}
function Ca(e, t) {
	let { width: n, height: r, zoom: i, demoTime: a } = t, o = Math.max(da.t, Math.min(r, t.topInset ?? da.t));
	if (!(n > 0 && r > 0)) return [];
	let s = ma(n), c = Date.parse(a), l = t.maxPlaques ?? (n < 700 ? 6 : 12), u = [];
	for (let i of e) {
		let e = ee(i.entity.events, a);
		e && (i.x < -fa.x || i.x > n + fa.x || i.y < -fa.top || i.y > r + fa.bottom || u.push({
			...i,
			repStart: Date.parse(e.startAt),
			dist: Math.hypot(i.x - n / 2, i.y - r / 2),
			rank: 0,
			aspect: e.poster ? t.posterAspects?.get(e.poster) : void 0
		}));
	}
	u.sort((e, n) => Number(n.entity.id === t.selectedId) - Number(e.entity.id === t.selectedId) || Math.abs(e.repStart - c) - Math.abs(n.repStart - c) || e.dist - n.dist), u.forEach((e, t) => {
		e.rank = t;
	});
	let d = /* @__PURE__ */ new Map(), f = [], p = [], m = (e) => {
		let t = Math.min(s, (e.y - o - 32 - ra) / 309);
		if (!(t >= la)) return;
		let a = t * aa(i);
		if (a < .36) return;
		let c = 168 * a, l = 309 * a, u = e.y - 32 - a / s * na - l;
		for (let [t, i] of oa) {
			let s = {
				x: e.x - c / 2 + t,
				y: u + i,
				w: c,
				h: l
			};
			if (!xa(s, n, r, o)) continue;
			let m = e.y - 32 - (s.y + l);
			if (m < ra || m > H || Math.abs(s.x + c / 2 - e.x) > m * .49 || f.some((e) => va(s, e, ua))) continue;
			let h = {
				ax: e.x,
				ay: e.y - 32,
				bx: s.x + c / 2,
				by: s.y + l
			};
			if (!p.some((e) => ba(h, e))) {
				f.push(s), p.push(h), d.set(e.entity.id, {
					id: e.entity.id,
					form: "disc",
					box: s,
					scale: a,
					anchor: {
						x: e.x,
						y: e.y
					}
				});
				return;
			}
		}
	};
	if (i < 14.1) return u.forEach(m), wa(u, d);
	let h = 0;
	for (let e of u) {
		if (h >= l) {
			m(e);
			continue;
		}
		let t = {
			x: e.x,
			y: e.y
		}, i = ha(e.entity, "tall", a, e.aspect), c = Math.min(s, (e.y - o) / (76 + i));
		if (!(c >= la)) {
			m(e);
			continue;
		}
		let u = null;
		for (let i = 0; i < Qi.length; i++) {
			let s = Qi[i], l = ga(e.entity, s, t, c, a, e.aspect), d = (t, a, d) => {
				let m = e.y - ea * c - a;
				if (m < sa * c || m > ca * c) return;
				let h = _a(t, a, l.w, l.h);
				if (!xa(h, n, r, o) || f.some((e) => va(h, e, ua))) return;
				let g = {
					ax: e.x,
					ay: e.y - 32,
					bx: h.x + h.w / 2,
					by: h.y + h.h
				};
				if (p.some((e) => ba(g, e))) return;
				let _ = i * 1e5 + d * 1e4 + Math.abs(t - e.x) + Math.abs(a - l.bottom) * .25;
				(!u || _ < u.cost) && (u = {
					form: s,
					rect: h,
					cost: _
				});
			}, m = /* @__PURE__ */ new Set([l.bottom, o + l.h]);
			for (let e of f) m.add(e.y - ua), m.add(e.y + e.h + ua + l.h);
			for (let t of m) {
				let n = t === l.bottom ? 0 : 1;
				for (let r = 0; r <= pa; r += 14) d(e.x + r, t, n), r && d(e.x - r, t, n);
			}
		}
		u ? (f.push(u.rect), h++, p.push({
			ax: e.x,
			ay: e.y - 32,
			bx: u.rect.x + u.rect.w / 2,
			by: u.rect.y + u.rect.h
		}), d.set(e.entity.id, {
			id: e.entity.id,
			form: u.form,
			box: u.rect,
			scale: c,
			anchor: t,
			slab: re(e.aspect)
		})) : m(e);
	}
	return wa(u, d);
}
function wa(e, t) {
	let n = e.map((e) => t.get(e.entity.id)).filter((e) => !!e);
	return [...n.filter((e) => e.form !== "disc"), ...n.filter((e) => e.form === "disc")];
}
// src/map/poster-aspect.ts
var Ta = /* @__PURE__ */ new Map(), Ea = /* @__PURE__ */ new Set(), Da = /* @__PURE__ */ new Set();
function Oa(e) {
	return e ? Ta.get(e) : void 0;
}
function ka(e, t, n) {
	if (!e || !(t > 0) || !(n > 0)) return;
	let r = t / n;
	if (Ta.get(e) !== r) {
		Ta.set(e, r);
		for (let e of [...Da]) e();
	}
}
function Aa(e) {
	if (!e || Ta.has(e) || Ea.has(e) || typeof Image > "u") return;
	Ea.add(e);
	let t = new Image();
	t.onload = () => {
		Ea.delete(e), ka(e, t.naturalWidth, t.naturalHeight);
	}, t.onerror = () => {
		Ea.delete(e);
	}, t.src = e;
}
function ja(e) {
	return Da.add(e), () => {
		Da.delete(e);
	};
}
// src/map/ClaudeHologram.tsx
var Ma = 680, Na = 540;
function Pa({ entity: e, form: t, placement: n, demoTime: r, reducedMotion: i = !1, selected: a = !1, onSelect: o }) {
	let s = ee(e.events, r), [c, l] = (0, g.useState)(!1);
	(0, g.useEffect)(() => {
		l(!1);
	}, [e.id, e.logo]);
	let [u, d] = (0, g.useState)(t), f = (0, g.useRef)(t);
	f.current = u;
	let p = (0, g.useRef)({
		active: !1,
		start: 0,
		target: t
	}), m = (0, g.useRef)(null), h = (0, g.useRef)(null), _ = (0, g.useRef)(0), v = T(e.id), y = (6.8 + v % 5 * .35) * 1e3, b = v % 628 / 100;
	if ((0, g.useEffect)(() => {
		i ? (p.current.active = !1, d(t)) : t !== f.current && !p.current.active && (p.current = {
			active: !0,
			start: performance.now(),
			target: t
		});
	}, [t, i]), (0, g.useEffect)(() => {
		if (i) return;
		let e = 0, t = (n) => {
			let r = m.current, i = h.current, a = 0, o = 1, s = p.current;
			if (s.active) {
				let e = Math.min(1, (n - s.start) / Ma);
				a = (e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2) * Na, o = 1 - .16 * Math.sin(Math.PI * e), e >= .5 && f.current !== s.target && d(s.target), e >= 1 && (s.active = !1);
			}
			let c = Math.sin(n / y * Math.PI * 2 + b);
			_.current += (c - _.current) * .055, r && (r.style.transform = `rotateX(4deg) rotateY(${c * 12 + a}deg) scale(${o})`), i && (i.style.transform = `perspective(1150px) rotateY(${_.current * 13}deg) rotateX(${_.current * 2.5}deg)`), e = requestAnimationFrame(t);
		};
		return e = requestAnimationFrame(t), () => cancelAnimationFrame(e);
	}, [
		i,
		y,
		b,
		4
	]), !s || e.mode !== "mapz") return null;
	let x = w(s, r), S = () => o(e.id, s.id), C = (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), S());
	}, E = e.id === "velvet", O = n && n.form !== "disc" ? n.box : null, te = n && n.form === "disc" ? n.box : null, k = O ?? te, ne, A, re;
	if (k && n) {
		let e = k.y, t = Math.max(24, n.anchor.y - 32 - e), r = Sa(k.x + k.w / 2 - n.anchor.x, t);
		ne = {
			height: t,
			width: Math.round(O ? 352 * n.scale : 276 * n.scale),
			transform: `translateX(-50%) skewX(${r}deg)`,
			transformOrigin: "50% 100%"
		}, A = {
			left: k.x - n.anchor.x,
			top: k.y - n.anchor.y
		}, re = O ? {
			width: Math.round(O.w / n.scale),
			height: O.h / n.scale,
			transform: `scale(${n.scale})`,
			transformOrigin: "0 0"
		} : {
			width: 168,
			height: te.h / n.scale,
			transform: `scale(${n.scale})`,
			transformOrigin: "0 0"
		};
	}
	let j = n?.slab ?? ta.tall, ie = j.d / 2, ae = { borderImage: "linear-gradient(to top, var(--hc) 0%, color-mix(in srgb, var(--tok) 55%, var(--hc)) 48%, var(--tok) 100%) 1" }, oe = s.poster ? /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "glwrap",
		children: [
			/* @__PURE__ */ (0, M.jsx)("img", {
				className: "gbase",
				src: s.poster,
				alt: "",
				onLoad: (e) => ka(s.poster, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
			}),
			/* @__PURE__ */ (0, M.jsx)("img", {
				className: "glc a",
				src: s.poster,
				alt: "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, M.jsx)("img", {
				className: "glc b",
				src: s.poster,
				alt: "",
				"aria-hidden": "true"
			})
		]
	}) : /* @__PURE__ */ (0, M.jsx)("div", {
		className: "artboard",
		"aria-hidden": "true",
		children: E ? /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-title",
				children: "NN"
			}),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-rule",
				children: "★"
			}),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-venue",
				children: "KINK · MIXED CROWD"
			})
		] }) : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-title",
				children: s.title
			}),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-rule",
				children: "★"
			}),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-venue",
				children: e.name
			}),
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "ab-time",
				children: D(s)
			})
		] })
	}), se = /* @__PURE__ */ (0, M.jsx)("div", {
		className: "holo-cdmod",
		"aria-hidden": "true",
		children: x.live ? /* @__PURE__ */ (0, M.jsx)("span", {
			className: "holo-cd-live",
			children: "● LIVE"
		}) : x.text === "TIME UNAVAILABLE" ? null : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
			/* @__PURE__ */ (0, M.jsx)("span", {
				className: "holo-cd-in",
				children: "IN"
			}),
			" ",
			/* @__PURE__ */ (0, M.jsx)("b", { children: x.text.replace(/^IN /, "") })
		] })
	}), ce = /* @__PURE__ */ (0, M.jsxs)("div", {
		className: `box3d form-${t}`,
		role: "button",
		tabIndex: 0,
		"aria-label": `${s.title} at ${e.name}`,
		onClick: S,
		onKeyDown: C,
		style: {
			width: j.w,
			height: j.h,
			"--hz": ie + "px",
			"--xd": -(v % 3) * 1.93 + "s"
		},
		children: [
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "face front",
				style: {
					...ae,
					transform: `translateZ(${ie}px)`
				},
				children: [
					oe,
					se,
					/* @__PURE__ */ (0, M.jsx)("div", { className: "sheen" })
				]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "face back",
				style: {
					...ae,
					transform: `rotateY(180deg) translateZ(${ie}px)`
				},
				children: [s.poster && /* @__PURE__ */ (0, M.jsx)("img", {
					className: "backposter",
					src: s.poster,
					alt: ""
				}), /* @__PURE__ */ (0, M.jsx)("div", { className: "backtint" })]
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "face side r",
				style: {
					...ae,
					width: j.d,
					left: "50%",
					marginLeft: -ie,
					transform: `rotateY(90deg) translateZ(${j.w / 2}px)`
				}
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "face side l",
				style: {
					...ae,
					width: j.d,
					left: "50%",
					marginLeft: -ie,
					transform: `rotateY(-90deg) translateZ(${j.w / 2}px)`
				}
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "face side t",
				style: {
					...ae,
					height: j.d,
					top: "50%",
					marginTop: -ie,
					transform: `rotateX(90deg) translateZ(${j.h / 2}px)`
				}
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "face side b",
				style: {
					...ae,
					height: j.d,
					top: "50%",
					marginTop: -ie,
					transform: `rotateX(-90deg) translateZ(${j.h / 2}px)`
				}
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "face mid",
				style: { transform: "translateZ(0px) scale(0.93)" }
			})
		]
	}), le = /* @__PURE__ */ (0, M.jsx)("div", {
		className: "farLogo",
		role: "button",
		tabIndex: 0,
		"aria-label": `${s.title} at ${e.name} — open event`,
		onClick: S,
		onKeyDown: C,
		style: { height: 152 },
		children: e.logo && !c ? /* @__PURE__ */ (0, M.jsxs)("div", {
			className: "logoslab",
			style: {
				width: 158,
				height: 144
			},
			children: [
				[
					-14,
					-7,
					0,
					7
				].map((t) => /* @__PURE__ */ (0, M.jsx)("img", {
					className: "llayer",
					src: e.logo,
					alt: "",
					"aria-hidden": "true",
					style: { transform: `translateZ(${t}px)` }
				}, t)),
				/* @__PURE__ */ (0, M.jsx)("img", {
					className: "lback",
					src: e.logo,
					alt: "",
					"aria-hidden": "true",
					style: { transform: "rotateY(180deg) translateZ(14px)" }
				}),
				/* @__PURE__ */ (0, M.jsx)("img", {
					className: "lfront",
					src: e.logo,
					alt: "",
					onError: () => l(!0),
					style: { transform: "translateZ(14px)" }
				})
			]
		}) : /* @__PURE__ */ (0, M.jsx)("div", {
			className: "farname",
			children: e.name
		})
	});
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: `holo${t === "tall" ? " tall" : t === "disc" ? " discOnly" : ""}${k ? " placed" : ""}`,
		style: {
			"--hc": e.accent,
			"--tok": s.accent || e.accent
		},
		"data-venue": e.id,
		"data-event-id": s.id,
		"data-selected": a,
		children: [/* @__PURE__ */ (0, M.jsxs)("div", {
			className: t === "disc" ? "beam3d far" : "beam3d",
			style: ne,
			children: [
				/* @__PURE__ */ (0, M.jsx)("div", { className: "cone" }),
				/* @__PURE__ */ (0, M.jsx)("div", { className: "core" }),
				/* @__PURE__ */ (0, M.jsx)("div", { className: "scan" }),
				/* @__PURE__ */ (0, M.jsx)("div", { className: "hot" })
			]
		}), /* @__PURE__ */ (0, M.jsx)("div", {
			className: "float",
			style: A,
			children: /* @__PURE__ */ (0, M.jsxs)("div", {
				className: "holoBody",
				style: re,
				children: [/* @__PURE__ */ (0, M.jsx)("div", {
					className: "bob",
					children: /* @__PURE__ */ (0, M.jsx)("div", {
						className: "persp",
						children: /* @__PURE__ */ (0, M.jsx)("div", {
							className: "spinwrap",
							ref: m,
							children: u === "disc" ? le : ce
						})
					})
				}), /* @__PURE__ */ (0, M.jsxs)("div", {
					className: "furn",
					ref: h,
					children: [
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "fname",
							children: s.title
						}),
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "fvenue",
							children: e.name
						}),
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "ftime",
							children: /* @__PURE__ */ (0, M.jsx)("b", { children: D(s) })
						}),
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "fcd",
							children: x.live ? /* @__PURE__ */ (0, M.jsx)("span", {
								className: "cd",
								children: "LIVE"
							}) : x.text === "TIME UNAVAILABLE" ? "" : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: ["IN ", /* @__PURE__ */ (0, M.jsx)("span", {
								className: "cd",
								children: x.text.replace(/^IN /, "")
							})] })
						})
					]
				})]
			})
		})]
	});
}
// src/map/ClaudeWaypoint.tsx
var Fa = {
	bar: "wp-placez-bar",
	venue: "wp-placez-venue",
	adult: "wp-placez-adult",
	cafe: "wp-placez-cafe",
	restaurant: "wp-placez-restaurant",
	shop: "wp-placez-shop",
	service: "wp-placez-service",
	needz: "wp-placez-needz",
	healthcare: "wp-needz-health"
}, Ia = (e) => `./waypoints/${Fa[e.category] || "wp-placez-venue"}.svg`, La = "M10 20a3.2 2.6 0 1 1-2.1-2.4A3.2 2.6 0 0 1 10 20zm0 0V6.8L20 4.6v11.6a3.2 2.6 0 1 1-2.1-2.4A3.2 2.6 0 0 1 20 16.2V4.6", Ra = "M7 21c-3.4-4.4 3.4-6.6 0-11", za = "M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z";
function Ba(e) {
	let t = (0, _.c)(9), { category: n } = e;
	if (n === "bar") {
		let e;
		return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "mz-scene",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, M.jsx)("i", { className: "mz-bub b1" }),
				/* @__PURE__ */ (0, M.jsx)("i", { className: "mz-bub b2" }),
				/* @__PURE__ */ (0, M.jsx)("i", { className: "mz-bub b3" })
			]
		}), t[0] = e) : e = t[0], e;
	}
	if (n === "venue") {
		let e;
		t[1] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ (0, M.jsx)("svg", {
			className: "mz-note n1",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, M.jsx)("path", {
				d: La,
				fill: "#E6F5FF"
			})
		}), t[1] = e) : e = t[1];
		let n;
		return t[2] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "mz-scene",
			"aria-hidden": "true",
			children: [e, /* @__PURE__ */ (0, M.jsx)("svg", {
				className: "mz-note n2",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, M.jsx)("path", {
					d: La,
					fill: "#E6F5FF"
				})
			})]
		}), t[2] = n) : n = t[2], n;
	}
	if (n === "cafe") {
		let e;
		t[3] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ (0, M.jsx)("svg", {
			className: "mz-steam",
			viewBox: "0 0 14 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, M.jsx)("path", {
				d: Ra,
				fill: "none",
				stroke: "#E6F5FF",
				strokeWidth: "2.4",
				strokeLinecap: "round"
			})
		}), t[3] = e) : e = t[3];
		let n;
		return t[4] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "mz-scene",
			"aria-hidden": "true",
			children: [e, /* @__PURE__ */ (0, M.jsx)("svg", {
				className: "mz-steam s2",
				viewBox: "0 0 14 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, M.jsx)("path", {
					d: Ra,
					fill: "none",
					stroke: "#E6F5FF",
					strokeWidth: "2.4",
					strokeLinecap: "round"
				})
			})]
		}), t[4] = n) : n = t[4], n;
	}
	if (n === "restaurant") {
		let e;
		t[5] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ (0, M.jsx)("svg", {
			className: "mz-steam",
			viewBox: "0 0 14 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, M.jsx)("path", {
				d: Ra,
				fill: "none",
				stroke: "#E6F5FF",
				strokeWidth: "2.4",
				strokeLinecap: "round"
			})
		}), t[5] = e) : e = t[5];
		let n;
		return t[6] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "mz-scene",
			"aria-hidden": "true",
			children: [e, /* @__PURE__ */ (0, M.jsx)("svg", {
				className: "mz-glint",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, M.jsx)("path", {
					d: za,
					fill: "#E6F5FF"
				})
			})]
		}), t[6] = n) : n = t[6], n;
	}
	if (n === "adult") {
		let e;
		t[7] === Symbol.for("react.memo_cache_sentinel") ? (e = /* @__PURE__ */ (0, M.jsx)("svg", {
			className: "mz-steam",
			viewBox: "0 0 14 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, M.jsx)("path", {
				d: Ra,
				fill: "none",
				stroke: "#E6F5FF",
				strokeWidth: "2.4",
				strokeLinecap: "round"
			})
		}), t[7] = e) : e = t[7];
		let n;
		return t[8] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, M.jsxs)("span", {
			className: "mz-scene",
			"aria-hidden": "true",
			children: [e, /* @__PURE__ */ (0, M.jsx)("svg", {
				className: "mz-steam s2",
				viewBox: "0 0 14 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, M.jsx)("path", {
					d: Ra,
					fill: "none",
					stroke: "#E6F5FF",
					strokeWidth: "2.4",
					strokeLinecap: "round"
				})
			})]
		}), t[8] = n) : n = t[8], n;
	}
	return null;
}
function Va(e) {
	let t = (0, _.c)(38), { entity: n, selected: r, x: i, y: a, onSelect: o } = e, [s, c] = (0, g.useState)(!1), l;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
		c(!1);
	}, t[0] = l) : l = t[0];
	let u;
	t[1] !== n.id || t[2] !== n.logo ? (u = [n.id, n.logo], t[1] = n.id, t[2] = n.logo, t[3] = u) : u = t[3], (0, g.useEffect)(l, u);
	let d = n.category === "adult" && !!n.logo && !s, f = `wp ${n.category}${r ? " sel" : ""}`, p = n.id, m = n.coordinates?.[0], h = n.coordinates?.[1], v = n.accent, y;
	t[4] === n.id ? y = t[5] : (y = Pn(n.id), t[4] = n.id, t[5] = y);
	let b = `${-y * 13}s`, x;
	t[6] !== n.accent || t[7] !== b || t[8] !== i || t[9] !== a ? (x = {
		left: i,
		top: a,
		"--wpc": v,
		"--mz-delay": b
	}, t[6] = n.accent, t[7] = b, t[8] = i, t[9] = a, t[10] = x) : x = t[10];
	let S = x, C;
	t[11] !== n.id || t[12] !== o ? (C = () => o(n.id), t[11] = n.id, t[12] = o, t[13] = C) : C = t[13];
	let ee = n.name, w = n.name, T;
	t[14] === Symbol.for("react.memo_cache_sentinel") ? (T = /* @__PURE__ */ (0, M.jsx)("span", { className: "pool" }), t[14] = T) : T = t[14];
	let E;
	t[15] === n ? E = t[16] : (E = Ia(n), t[15] = n, t[16] = E);
	let D;
	t[17] === E ? D = t[18] : (D = /* @__PURE__ */ (0, M.jsx)("img", {
		src: E,
		alt: ""
	}), t[17] = E, t[18] = D);
	let O;
	t[19] !== n.logo || t[20] !== d ? (O = d && /* @__PURE__ */ (0, M.jsx)("img", {
		className: "wp-logo",
		src: n.logo,
		alt: "",
		onError: () => c(!0)
	}), t[19] = n.logo, t[20] = d, t[21] = O) : O = t[21];
	let te;
	t[22] === n.category ? te = t[23] : (te = /* @__PURE__ */ (0, M.jsx)(Ba, { category: n.category }), t[22] = n.category, t[23] = te);
	let k;
	t[24] === n.name ? k = t[25] : (k = /* @__PURE__ */ (0, M.jsx)("span", {
		className: "tag",
		children: n.name
	}), t[24] = n.name, t[25] = k);
	let ne;
	return t[26] !== n.id || t[27] !== n.name || t[28] !== S || t[29] !== C || t[30] !== D || t[31] !== O || t[32] !== te || t[33] !== k || t[34] !== f || t[35] !== m || t[36] !== h ? (ne = /* @__PURE__ */ (0, M.jsxs)("button", {
		type: "button",
		className: f,
		"data-entity-id": p,
		"data-map-waypoint": !0,
		"data-lng": m,
		"data-lat": h,
		style: S,
		onClick: C,
		"aria-label": ee,
		title: w,
		children: [
			T,
			D,
			O,
			te,
			k
		]
	}), t[26] = n.id, t[27] = n.name, t[28] = S, t[29] = C, t[30] = D, t[31] = O, t[32] = te, t[33] = k, t[34] = f, t[35] = m, t[36] = h, t[37] = ne) : ne = t[37], ne;
}
// src/map/boardPresentation.ts
function Ha(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (r.cluster || !r.entity?.coordinates) {
			t.push(r);
			continue;
		}
		let e = r.entity.coordinates.join(","), i = n.get(e) || [];
		i.push(r), n.set(e, i);
	}
	for (let e of n.values()) e.length === 1 ? t.push(e[0]) : t.push({
		...e[0],
		id: "coincident-" + e[0].id,
		entity: void 0,
		cluster: e.length,
		leaves: e.map((e) => e.entity),
		bounds: e.map((e) => e.entity.coordinates)
	});
	return t;
}
// src/map/MapSurface.tsx
r(_t("./"));
var Ua = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json", Wa = /* @__PURE__ */ new Set(), Ga = 0, Ka = In;
function qa({ mode: e, outdoorTerrain: n = !0, nightPoints: r = [], onNightSelect: i, afterzDemo: s = !1, items: c, selected: d, onSelect: f, onMapReady: p, onCamera: m, demoTime: h, showHolograms: _ = !0, fireGeoJSON: v, drawerOpen: y, forceFallback: b = !1, provider: x, onProvider: S, quality: C = "balanced", onRuntime: w }) {
	let T = (0, g.useRef)(null), [E, D] = (0, g.useState)(!1), [O, te] = (0, g.useState)(""), [k, ne] = (0, g.useState)(0), [A, re] = (0, g.useState)({
		kind: "ready",
		message: "",
		canRetry: !1
	}), [j, ie] = (0, g.useState)(0), [ae, oe] = (0, g.useState)(0), [se, ce] = (0, g.useState)([]), [le, ue] = (0, g.useState)({}), [de, fe] = (0, g.useState)(0), pe = (0, g.useRef)(null), me = (0, g.useRef)(null), he = (0, g.useRef)(!1), ge = (0, g.useRef)(!1);
	he.current = E;
	let N = (0, g.useMemo)(() => matchMedia("(pointer:coarse)").matches, []), P = (0, g.useMemo)(() => Vi(N, C), [N, C]), [ve, ye] = (0, g.useState)([]), [be, xe] = (0, g.useState)(!1), Se = (0, g.useRef)(null);
	(0, g.useRef)(!1);
	let [F, Ce] = (0, g.useState)(!1), [we, Te] = (0, g.useState)([]);
	(0, g.useEffect)(() => ye([]), [e]), (0, g.useEffect)(() => ye((e) => e.filter((e) => c.some((t) => t.id === e.id))), [c]);
	let [Ee, De] = (0, g.useState)(Ri.matches), [Oe, ke] = (0, g.useState)(document.hidden);
	(0, g.useEffect)(() => {
		let e = Ri, t = () => De(e.matches), n = () => {
			ke(document.hidden), document.querySelector(".app")?.setAttribute("data-motion-paused", String(document.hidden));
		};
		return e.addEventListener("change", t), document.addEventListener("visibilitychange", n), () => {
			e.removeEventListener("change", t), document.removeEventListener("visibilitychange", n);
		};
	}, []), (0, g.useEffect)(() => {
		b && D(!1);
	}, [b]);
	let Ae = (0, g.useRef)(e);
	Ae.current = e;
	let je = (0, g.useRef)(d);
	je.current = d;
	let Me = (0, g.useRef)(m);
	Me.current = m;
	let Ne = (0, g.useMemo)(() => {
		let t = e === "afterz" || e === "zaydark" || e === "outzide" ? null : zi(new URLSearchParams(location.search));
		return t ? {
			longitude: t.center[0],
			latitude: t.center[1],
			zoom: t.zoom,
			pitch: t.pitch,
			bearing: t.bearing
		} : {
			longitude: -122.6757,
			latitude: 45.5241,
			zoom: 15.25,
			pitch: 45,
			bearing: -12
		};
	}, []), Pe = (0, g.useRef)(0), [Fe, Ie] = (0, g.useState)(x?.style ?? Ua);
	(0, g.useEffect)(() => {
		x?.style && Ie(x.style);
	}, [x]);
	let I = (0, g.useMemo)(() => {
		try {
			let e = document.createElement("canvas").getContext("webgl2");
			return e ? (e.getExtension("WEBGL_lose_context")?.loseContext(), !0) : !1;
		} catch {
			return !1;
		}
	}, []);
	(0, g.useEffect)(() => {
		w?.({
			engine: o(),
			webgl2: I,
			loaded: E,
			frames: Pe.current,
			context: I ? "Exact pinned engine. Graphics verification requires a rendered map." : "WebGL2 unavailable on this client. Renderer not verified."
		});
	}, [
		I,
		E,
		b
	]), (0, g.useEffect)(() => {
		if (!I || b) return;
		let e = !1, t = [...new Set(c.filter((e) => e.mode !== "boardz").map(Ka))].filter((e) => !le[e]);
		return Promise.all(t.map(async (e) => [e, await fetch("./waypoints/" + e).then((e) => e.ok ? e.text() : "").catch(() => "").catch(() => "")])).then((t) => {
			!e && t.length && ue((e) => ({
				...e,
				...Object.fromEntries(t)
			}));
		}), () => {
			e = !0;
		};
	}, [
		c,
		I,
		b
	]);
	let Le = (0, g.useCallback)(() => ie((e) => e + 1), []), Re = (0, g.useRef)(w);
	Re.current = w;
	let ze = (0, g.useRef)(p);
	ze.current = p;
	let Be = (0, g.useCallback)(() => {
		let e = T.current?.getMap();
		if (!e) return;
		Wa.has(e) || (Wa.add(e), Ga++), D(!0), te(""), ze.current(e);
		let t = {
			kind: "ready",
			message: "",
			canRetry: !1
		}, n = () => {
			let n = e.getCanvas().getContext("webgl2");
			Re.current?.({
				engine: o(),
				webgl2: !!n,
				loaded: t.kind === "ready",
				frames: Pe.current,
				instances: Wa.size,
				created: Ga,
				context: t.message || (n ? String(n.getParameter(n.VERSION)) : "Context unavailable")
			});
		};
		pe.current = qi(e, {
			onStatus: (e) => {
				t = e, re(e), n();
			},
			onCamera: (e) => {
				me.current = e;
			},
			onRestored: () => {
				oe((e) => e + 1), Le();
			}
		}), window.__mapStats = {
			get instances() {
				return Wa.size;
			},
			get created() {
				return Ga;
			}
		}, window.__mapReleaseDiagnostics = { snapshot: () => {
			let t = Ae.current, n = t === "afterz" || t === "zaydark";
			return {
				mode: t,
				engine: o(),
				loaded: e.loaded(),
				styleLoaded: e.isStyleLoaded(),
				instances: Wa.size,
				zoom: e.getZoom(),
				pitch: e.getPitch(),
				bearing: e.getBearing(),
				terrain: e.getTerrain()?.source ?? null,
				...n ? {} : { center: e.getCenter().toArray() },
				privateView: n
			};
		} };
		let r = () => {
			Pe.current++, (Pe.current === 1 || Pe.current % 120 == 0) && n();
		}, i = () => {
			oe((e) => e + 1), Me.current(e);
		}, a = () => {
			Le(), oe((e) => e + 1);
		}, s = () => {
			delete window.__mapReleaseDiagnostics, Wa.delete(e), ze.current(null), e.off("render", r), e.off("move", Le), e.off("moveend", i), e.off("resize", a), e.off("remove", s);
		};
		e.on("render", r), e.on("remove", s), e.on("move", Le), e.on("moveend", i), e.on("resize", a), n();
	}, []);
	(0, g.useEffect)(() => () => pe.current?.dispose(), []), (0, g.useEffect)(() => {
		if (!I || b || E) return;
		let e, t = () => {
			clearTimeout(e), !document.hidden && navigator.onLine && (e = window.setTimeout(() => {
				he.current || te("The map is taking longer to load. Your discovery cards are still available.");
			}, 25e3));
		};
		return t(), document.addEventListener("visibilitychange", t), window.addEventListener("online", t), window.addEventListener("offline", t), () => {
			clearTimeout(e), document.removeEventListener("visibilitychange", t), window.removeEventListener("online", t), window.removeEventListener("offline", t);
		};
	}, [
		I,
		b,
		E,
		k
	]);
	let Ve = () => {
		te("");
		let e = T.current?.getMap();
		if (e) try {
			me.current = Bi(e);
		} catch {}
		pe.current?.retry() || (D(!1), Pe.current = 0, ne((e) => e + 1));
	};
	(0, g.useEffect)(() => {
		if (!E || e !== "outzide" || be) return;
		let t = T.current?.getMap();
		if (t) return yt(t, () => xe(!0));
	}, [
		e,
		E,
		k,
		be
	]), (0, g.useEffect)(() => {
		if (!E) return;
		let t = T.current?.getMap();
		if (!t) return;
		let r = () => {}, i = () => {
			ge.current = Hi(t.getZoom(), ge.current, t.getPitch()), ji(t, {
				mode: e,
				quality: C,
				outdoorAvailable: !be,
				outdoorTerrain: n && (!N || ge.current),
				fireGeoJSON: v,
				overlay: null
			}) && (t.getLayer("demo-afterz-scene") && t.removeLayer("demo-afterz-scene"), Se.current = null, u(t), Te([]), oe((e) => e + 1), Le());
		}, a = (e) => {
			e.sourceId && e.sourceId.startsWith("demo-");
		}, o = () => {
			pe.current?.restoring || fi(t), i();
		}, s = () => {
			N && e === "outzide" && Hi(t.getZoom(), ge.current, t.getPitch()) !== ge.current && i();
		};
		return i(), t.on("style.load", o), t.on("zoomend", s), t.on("pitchend", s), t.on("sourcedata", a), t.on("moveend", r), () => {
			t.off("style.load", o), t.off("zoomend", s), t.off("pitchend", s), t.off("sourcedata", a), t.off("moveend", r);
		};
	}, [
		n,
		e,
		E,
		C,
		Fe,
		v,
		null,
		be
	]), (0, g.useEffect)(() => {
		e === "afterz" && Se.current?.update(we, C, d);
	}, [
		e,
		we,
		C,
		d
	]), (0, g.useEffect)(() => {
		if (!E || e !== "afterz") return;
		let t = T.current?.getMap();
		if (t) return l(t);
	}, [
		e,
		E,
		k
	]), (0, g.useEffect)(() => {
		if (!E || e !== "afterz") return;
		let t = T.current?.getMap();
		if (!t) return;
		let n = !0, r;
		return import("./chunks/afterz-facades-DWE1X-wo.js").then(({ installAfterzFacades: e }) => {
			n && (r = e(t));
		}).catch(() => {}), () => {
			n = !1, r?.();
		};
	}, [
		e,
		E,
		k
	]), (0, g.useEffect)(() => {}, [
		e,
		E,
		C,
		Fe,
		null
	]), (0, g.useEffect)(() => {
		if (!E || e !== "mapz") return;
		let t = T.current?.getMap();
		if (t) return Ii(t, { still: Ee || C === "low" });
	}, [
		e,
		E,
		C,
		Ee,
		Fe
	]), (0, g.useEffect)(() => {
		if (!E || e !== "mapz") return;
		let t = T.current?.getMap();
		if (t) return Ue(t, c, { still: Ee || C === "low" });
	}, [
		e,
		E,
		C,
		Ee,
		Fe,
		c
	]);
	let R = T.current?.getMap();
	(0, g.useEffect)(() => {
		E && R?.setPixelRatio(P.pixelRatio);
	}, [
		R,
		E,
		P.pixelRatio
	]);
	let He = R?.getContainer().clientWidth || 1200, Ge = R?.getContainer().clientHeight || 800, Ke = (0, g.useMemo)(() => {
		if (e !== "boardz") return null;
		let t = new zt({
			radius: 50,
			maxZoom: c.length <= 32 ? 9 : 17
		});
		return t.load(c.filter((e) => e.coordinates).map((e) => ({
			type: "Feature",
			geometry: {
				type: "Point",
				coordinates: e.coordinates
			},
			properties: { entity: e }
		}))), t;
	}, [c, e]), qe = (0, g.useMemo)(() => !R || !E ? [] : e === "boardz" && Ke ? Ha(Ke.getClusters([
		-180,
		-85,
		180,
		85
	], Math.floor(R.getZoom())).map((e) => {
		let t = R.project(e.geometry.coordinates);
		if (e.properties.cluster) {
			let n = Ke.getLeaves(e.properties.cluster_id, e.properties.point_count);
			return {
				id: "cluster-" + e.properties.cluster_id,
				coordinates: e.geometry.coordinates,
				x: t.x,
				y: t.y,
				cluster: e.properties.point_count,
				bounds: n.map((e) => e.geometry.coordinates),
				leaves: n.map((e) => e.properties.entity)
			};
		}
		return {
			entity: e.properties.entity,
			id: e.properties.entity.id,
			x: t.x,
			y: t.y
		};
	})) : e === "outzide" ? B(c, (e) => R.project(e), R.getZoom(), d, He < 700, {
		width: He,
		height: Ge
	}).map((e) => e.members.length === 1 ? {
		id: e.members[0].id,
		entity: e.members[0],
		x: e.x,
		y: e.y
	} : {
		id: "outdoor-cluster-" + e.members.map((e) => e.id).join(":"),
		x: e.x,
		y: e.y,
		coordinates: [e.lng, e.lat],
		cluster: e.members.length,
		bounds: e.members.map((e) => e.coordinates),
		leaves: e.members,
		kind: e.kind
	}) : c.filter((e) => e.coordinates).map((e) => ({
		entity: e,
		id: e.id,
		...R.project(e.coordinates)
	})), [
		c,
		e,
		j,
		E,
		Ke,
		d,
		He,
		Ge
	]);
	(0, g.useEffect)(() => ja(() => fe((e) => e + 1)), []), (0, g.useEffect)(() => {
		if (!R || !E) return;
		if (e !== "mapz" || !_ || !c.some((e) => e.events.length)) {
			ce([]);
			return;
		}
		let t = c.filter((e) => e.coordinates && e.events.length && ee(e.events, h)).map((e) => ({
			entity: e,
			...R.project(e.coordinates)
		})), n = /* @__PURE__ */ new Map();
		for (let e of t) {
			let t = ee(e.entity.events, h)?.poster;
			if (!t) continue;
			Aa(t);
			let r = Oa(t);
			r !== void 0 && n.set(t, r);
		}
		let r = (e) => {
			let t = document.querySelector(e);
			return t ? t.getBoundingClientRect().bottom - R.getContainer().getBoundingClientRect().top : null;
		}, i = [r(".site-header"), r("[data-mode-switcher]")].filter((e) => e != null), a = Math.max(16, ...i.map((e) => e + 8)), o = Ca(t, {
			width: He,
			height: Ge,
			zoom: R.getZoom(),
			demoTime: h,
			topInset: a,
			selectedId: d,
			maxPlaques: C === "low" ? He < 700 ? 4 : 8 : void 0,
			posterAspects: n
		}), s = new Map(t.map((e) => [e.entity.id, e.entity]));
		ce(o.map((e) => ({
			entity: s.get(e.id),
			form: e.form,
			placement: e
		}))), window.__hologramLayout = o.map((e) => ({
			id: e.id,
			form: e.form,
			box: e.box,
			slab: e.slab
		}));
	}, [
		ae,
		c,
		d,
		E,
		e,
		_,
		C,
		h,
		de
	]), (0, g.useEffect)(() => {
		if (!R || !E) return;
		let e = R.getContainer().parentElement, t = Un(e), n = () => {
			for (let t of e.querySelectorAll("[data-map-waypoint][data-lng][data-lat]")) {
				let e = R.project([Number(t.dataset.lng), Number(t.dataset.lat)]);
				t.style.left = e.x + "px", t.style.top = e.y + "px";
			}
		}, r = () => {
			for (let t of e.querySelectorAll("[data-map-hologram][data-lng][data-lat]")) {
				let e = R.project([Number(t.dataset.lng), Number(t.dataset.lat)]);
				t.style.left = e.x + "px", t.style.top = e.y + "px";
			}
		};
		return R.on("render", n), R.on("render", r), n(), r(), () => {
			R.off("render", n), R.off("render", r), t();
		};
	}, [
		R,
		E,
		e
	]);
	let Je = qt([], He, Ge);
	return !I || b ? /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "map-fallback",
		children: [
			/* @__PURE__ */ (0, M.jsx)("span", { children: "LIST + CARD MODE" }),
			/* @__PURE__ */ (0, M.jsx)("h2", { children: "The city is still yours." }),
			/* @__PURE__ */ (0, M.jsxs)("p", { children: [b ? "The map is paused for the list/card test. Its last camera position is kept." : "WebGL2 graphics are unavailable.", " All five modes, discovery, cards and local demo flows remain accessible in the drawer. Afterz building matching requires loaded map tiles; no premade houses are shown."] })
		]
	}) : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
		/* @__PURE__ */ (0, M.jsx)(gt, {
			ref: T,
			mapLib: a,
			...P,
			initialViewState: me.current ? {
				longitude: me.current.center[0],
				latitude: me.current.center[1],
				zoom: me.current.zoom,
				pitch: me.current.pitch,
				bearing: me.current.bearing,
				padding: me.current.padding
			} : Ne,
			mapStyle: Fe,
			onLoad: Be,
			onError: (e) => {
				he.current || te("The basemap could not finish loading. Cards remain available; you can retry the map."), String(e.error).includes("style") && Fe === Ua && (Ie("https://tiles.openfreemap.org/styles/dark"), S?.("OpenFreeMap fallback"));
			},
			attributionControl: !1,
			maxPitch: 70,
			reuseMaps: !1
		}, k),
		(O || A.message) && /* @__PURE__ */ (0, M.jsxs)("div", {
			className: "map-error",
			role: "status",
			children: [/* @__PURE__ */ (0, M.jsx)("span", { children: O || A.message }), (O || A.canRetry || A.kind === "graphics") && /* @__PURE__ */ (0, M.jsx)("button", {
				onClick: Ve,
				children: "Try map again"
			})]
		}),
		e === "outzide" && be && /* @__PURE__ */ (0, M.jsxs)("div", {
			className: "map-error",
			role: "status",
			children: [/* @__PURE__ */ (0, M.jsx)("span", { children: "Elevation could not load. Showing the flat map; destinations and cards remain available." }), /* @__PURE__ */ (0, M.jsx)("button", {
				onClick: () => xe(!1),
				children: "Retry elevation"
			})]
		}),
		R && E && (0, We.createPortal)(/* @__PURE__ */ (0, M.jsxs)("div", {
			className: "map-overlays",
			"aria-label": "Map destinations",
			children: [
				/* @__PURE__ */ (0, M.jsx)("svg", {
					width: "0",
					height: "0",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, M.jsx)("defs", { children: /* @__PURE__ */ (0, M.jsx)("clipPath", {
						id: "waypoint-hologram-clip",
						clipPathUnits: "userSpaceOnUse",
						children: /* @__PURE__ */ (0, M.jsx)("path", {
							d: Je,
							clipRule: "evenodd"
						})
					}) })
				}),
				/* @__PURE__ */ (0, M.jsx)("div", {
					className: "waypoint-layer",
					style: { clipPath: "url(#waypoint-hologram-clip)" },
					children: qe.map((n) => {
						if (n.x < -80 || n.y < -80 || n.x > He + 80 || n.y > Ge + 80) return null;
						if (n.cluster) return /* @__PURE__ */ (0, M.jsxs)("button", {
							className: "cluster",
							"data-map-waypoint": !0,
							"data-lng": n.coordinates?.[0] ?? n.bounds?.[0]?.[0],
							"data-lat": n.coordinates?.[1] ?? n.bounds?.[0]?.[1],
							style: {
								left: n.x,
								top: n.y
							},
							onClick: () => {
								R && (n.bounds.every((e) => e[0] === n.bounds[0][0] && e[1] === n.bounds[0][1]) || R.getZoom() >= 17 ? ye(n.leaves || []) : R.fitBounds(n.bounds.reduce((e, t) => e.extend(t), new t(n.bounds[0], n.bounds[0])), {
									padding: 100,
									maxZoom: 18,
									duration: Ri.matches || C === "low" ? 0 : 700
								}));
							},
							"aria-label": `${n.cluster} ${e === "outzide" ? "destinations" : "community posts"}. Zoom to cluster`,
							children: [n.cluster, /* @__PURE__ */ (0, M.jsx)("small", { children: e === "outzide" ? n.kind === "mixed" ? "PLACES" : n.kind.toUpperCase() : "POSTS" })]
						}, n.id);
						if (e === "mapz" && n.entity) return /* @__PURE__ */ (0, M.jsx)(Va, {
							entity: n.entity,
							selected: n.entity.id === d,
							x: n.x,
							y: n.y,
							onSelect: f
						}, n.id);
						let r = n.entity, i = r.id === d ? 44 : e === "outzide" ? r.details?.special === !0 ? 34 : 28 : 30;
						return /* @__PURE__ */ (0, M.jsxs)("button", {
							className: `waypoint ${r.mode === "boardz" ? "board-waypoint boardz-punk-scope" : ""} ${r.category === "adult" ? "adult" : ""} ${r.id === d ? "selected" : ""}`,
							"data-entity-id": n.id,
							"data-map-waypoint": !0,
							"data-lng": r.coordinates?.[0],
							"data-lat": r.coordinates?.[1],
							style: {
								left: n.x,
								top: n.y,
								"--accent": r.accent,
								"--c": r.accent,
								"--ab-accent": r.accent,
								"--head": i + "px",
								"--waypoint-hit-height": zn(le[Ka(r)] || "", i) + "px",
								"--ground-offset": Rn(le[Ka(r)] || "", i) + "px"
							},
							onClick: () => f(r.id),
							"aria-label": r.name,
							title: r.name,
							children: [r.mode === "boardz" ? /* @__PURE__ */ (0, M.jsx)(Yi, { postKey: r.id }) : /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
								/* @__PURE__ */ (0, M.jsx)("span", {
									className: "waypoint-svg",
									dangerouslySetInnerHTML: { __html: tr(le[Ka(r)] || "", r, {
										reduced: Ee || C === "low",
										paused: Oe
									}) }
								}),
								r.logo && r.category === "adult" && /* @__PURE__ */ (0, M.jsx)("img", {
									className: "waypoint-logo",
									src: r.logo,
									alt: ""
								}),
								/* @__PURE__ */ (0, M.jsx)("span", { className: "ground-dot" })
							] }), e !== "outzide" && /* @__PURE__ */ (0, M.jsx)("span", {
								className: "marker-label",
								children: r.name
							})]
						}, n.id);
					})
				}),
				e === "mapz" && se.map((e) => e.entity.coordinates ? /* @__PURE__ */ (0, M.jsx)("div", {
					className: "holo-anchor",
					"data-map-hologram": !0,
					"data-lng": e.entity.coordinates[0],
					"data-lat": e.entity.coordinates[1],
					style: {
						left: R.project(e.entity.coordinates).x,
						top: R.project(e.entity.coordinates).y
					},
					children: /* @__PURE__ */ (0, M.jsx)(Pa, {
						entity: e.entity,
						form: e.form,
						placement: e.placement,
						demoTime: h,
						reducedMotion: Ee,
						selected: e.entity.id === d,
						onSelect: f
					})
				}, e.entity.id) : null),
				i && r.map((e) => {
					let t = R.project([e.lng, e.lat]), n = r.filter((t) => t.lng === e.lng && t.lat === e.lat);
					return /* @__PURE__ */ (0, M.jsx)(_e, {
						point: e,
						x: t.x,
						y: t.y,
						now: Date.now(),
						total: n.length,
						index: n.indexOf(e),
						onSelect: () => i(e)
					}, e.key);
				}),
				ve.length > 0 && /* @__PURE__ */ (0, M.jsxs)("section", {
					className: "map-cluster-list",
					"aria-label": e === "outzide" ? "Destinations at this map location" : "Posts at this map location",
					children: [
						/* @__PURE__ */ (0, M.jsxs)("header", { children: [/* @__PURE__ */ (0, M.jsxs)("strong", { children: [
							ve.length,
							" ",
							e === "outzide" ? "destinations" : "posts",
							" at this location"
						] }), /* @__PURE__ */ (0, M.jsx)("button", {
							onClick: () => ye([]),
							"aria-label": "Close location list",
							children: "×"
						})] }),
						/* @__PURE__ */ (0, M.jsxs)("p", { children: [
							"Each ",
							e === "outzide" ? "destination" : "post",
							" keeps its supplied coordinate."
						] }),
						ve.map((e) => /* @__PURE__ */ (0, M.jsx)("button", {
							onClick: () => {
								f(e.id), ye([]);
							},
							children: e.name
						}, e.id))
					]
				}),
				null
			]
		}), R.getCanvasContainer()),
		/* @__PURE__ */ (0, M.jsxs)("div", {
			className: "map-attribution",
			children: [Fe === "https://tiles.openfreemap.org/styles/dark" ? "© OpenStreetMap contributors · OpenFreeMap" : x?.attribution || "© OpenStreetMap contributors © CARTO", e === "outzide" ? " · © Mapterhorn" : ""]
		}),
		null
	] });
}
// node_modules/fflate/esm/browser.js
var Ja = Uint8Array, Ya = Uint16Array, Xa = Int32Array, Za = new Ja([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), Qa = new Ja([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), $a = new Ja([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), eo = function(e, t) {
	for (var n = new Ya(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new Xa(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, to = eo(Za, 2), no = to.b, ro = to.r;
no[28] = 258, ro[258] = 28;
var io = eo(Qa, 0), ao = io.b;
io.r;
for (var oo = new Ya(32768), so = 0; so < 32768; ++so) {
	var co = (so & 43690) >> 1 | (so & 21845) << 1;
	co = (co & 52428) >> 2 | (co & 13107) << 2, co = (co & 61680) >> 4 | (co & 3855) << 4, oo[so] = ((co & 65280) >> 8 | (co & 255) << 8) >> 1;
}
for (var lo = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new Ya(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new Ya(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new Ya(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[oo[d] >> c] = l;
	} else for (s = new Ya(r), i = 0; i < r; ++i) e[i] && (s[i] = oo[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), uo = new Ja(288), so = 0; so < 144; ++so) uo[so] = 8;
for (var so = 144; so < 256; ++so) uo[so] = 9;
for (var so = 256; so < 280; ++so) uo[so] = 7;
for (var so = 280; so < 288; ++so) uo[so] = 8;
for (var fo = new Ja(32), so = 0; so < 32; ++so) fo[so] = 5;
var po = /*#__PURE__*/ lo(uo, 9, 1), mo = /*#__PURE__*/ lo(fo, 5, 1), ho = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, go = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, _o = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, vo = function(e) {
	return (e + 7) / 8 | 0;
}, yo = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new Ja(e.subarray(t, n));
}, bo = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], xo = function(e, t, n) {
	var r = Error(t || bo[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, xo), !n) throw r;
	return r;
}, So = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new Ja(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new Ja(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new Ja(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, p = t.l, m = t.d, h = t.m, g = t.n, _ = i * 8;
	do {
		if (!p) {
			u = go(e, d, 1);
			var v = go(e, d + 1, 3);
			if (d += 3, !v) {
				var y = vo(d) + 4, b = e[y - 4] | e[y - 3] << 8, x = y + b;
				if (x > i) {
					c && xo(0);
					break;
				}
				s && l(f + b), n.set(e.subarray(y, x), f), t.b = f += b, t.p = d = x * 8, t.f = u;
				continue;
			}
			if (v == 1) p = po, m = mo, h = 9, g = 5;
			else if (v == 2) {
				var S = go(e, d, 31) + 257, C = go(e, d + 10, 15) + 4, ee = S + go(e, d + 5, 31) + 1;
				d += 14;
				for (var w = new Ja(ee), T = new Ja(19), E = 0; E < C; ++E) T[$a[E]] = go(e, d + E * 3, 7);
				d += C * 3;
				for (var D = ho(T), O = (1 << D) - 1, te = lo(T, D, 1), E = 0; E < ee;) {
					var k = te[go(e, d, O)];
					d += k & 15;
					var y = k >> 4;
					if (y < 16) w[E++] = y;
					else {
						var ne = 0, A = 0;
						for (y == 16 ? (A = 3 + go(e, d, 3), d += 2, ne = w[E - 1]) : y == 17 ? (A = 3 + go(e, d, 7), d += 3) : y == 18 && (A = 11 + go(e, d, 127), d += 7); A--;) w[E++] = ne;
					}
				}
				var re = w.subarray(0, S), j = w.subarray(S);
				h = ho(re), g = ho(j), p = lo(re, h, 1), m = lo(j, g, 1);
			} else xo(1);
			if (d > _) {
				c && xo(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var ie = (1 << h) - 1, ae = (1 << g) - 1, oe = d;; oe = d) {
			var ne = p[_o(e, d) & ie], M = ne >> 4;
			if (d += ne & 15, d > _) {
				c && xo(0);
				break;
			}
			if (ne || xo(2), M < 256) n[f++] = M;
			else if (M == 256) {
				oe = d, p = null;
				break;
			} else {
				var se = M - 254;
				if (M > 264) {
					var E = M - 257, ce = Za[E];
					se = go(e, d, (1 << ce) - 1) + no[E], d += ce;
				}
				var le = m[_o(e, d) & ae], ue = le >> 4;
				le || xo(3), d += le & 15;
				var j = ao[ue];
				if (ue > 3) {
					var ce = Qa[ue];
					j += _o(e, d) & (1 << ce) - 1, d += ce;
				}
				if (d > _) {
					c && xo(0);
					break;
				}
				s && l(f + 131072);
				var de = f + se;
				if (f < j) {
					var fe = a - j, pe = Math.min(j, de);
					for (fe + f < 0 && xo(3); f < pe; ++f) n[f] = r[fe + f];
				}
				for (; f < de; ++f) n[f] = n[f - j];
			}
		}
		t.l = p, t.p = oe, t.b = f, t.f = u, p && (u = 1, t.m = h, t.d = m, t.n = g);
	} while (!u);
	return f != n.length && o ? yo(n, 0, f) : n.subarray(0, f);
}, Co = /*#__PURE__*/ new Ja(0), wo = function(e) {
	(e[0] != 31 || e[1] != 139 || e[2] != 8) && xo(6, "invalid gzip data");
	var t = e[3], n = 10;
	t & 4 && (n += (e[10] | e[11] << 8) + 2);
	for (var r = (t >> 3 & 1) + (t >> 4 & 1); r > 0; r -= !e[n++]);
	return n + (t & 2);
}, To = function(e) {
	var t = e.length;
	return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}, Eo = function(e, t) {
	return ((e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31) && xo(6, "invalid zlib data"), (e[1] >> 5 & 1) == +!t && xo(6, "invalid zlib data: " + (e[1] & 32 ? "need" : "unexpected") + " dictionary"), (e[1] >> 3 & 4) + 2;
};
function Do(e, t) {
	return So(e, { i: 2 }, t && t.out, t && t.dictionary);
}
function Oo(e, t) {
	var n = wo(e);
	return n + 8 > e.length && xo(6, "invalid gzip data"), So(e.subarray(n, -8), { i: 2 }, t && t.out || new Ja(To(e)), t && t.dictionary);
}
function ko(e, t) {
	return So(e.subarray(Eo(e, t && t.dictionary), -4), { i: 2 }, t && t.out, t && t.dictionary);
}
function Ao(e, t) {
	return e[0] == 31 && e[1] == 139 && e[2] == 8 ? Oo(e, t) : (e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31 ? Do(e, t) : ko(e, t);
}
var jo = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	jo.decode(Co, { stream: !0 });
} catch {}
// node_modules/pmtiles/dist/esm/index.js
var Mo = Object.defineProperty, No = Math.pow, U = (e, t) => Mo(e, "name", {
	value: t,
	configurable: !0
}), Po = (e, t, n) => new Promise((r, i) => {
	var a = (e) => {
		try {
			s(n.next(e));
		} catch (e) {
			i(e);
		}
	}, o = (e) => {
		try {
			s(n.throw(e));
		} catch (e) {
			i(e);
		}
	}, s = (e) => e.done ? r(e.value) : Promise.resolve(e.value).then(a, o);
	s((n = n.apply(e, t)).next());
});
U((e, t) => {
	let n = !1, r = "";
	return new (L.GridLayer.extend({
		createTile: U((t, i) => {
			let a = document.createElement("img"), o = new AbortController(), s = o.signal;
			return a.cancel = () => {
				o.abort();
			}, n ||= (e.getHeader().then((e) => {
				e.tileType === 1 || e.tileType === 6 ? console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details.") : e.tileType === 2 ? r = "image/png" : e.tileType === 3 ? r = "image/jpeg" : e.tileType === 4 ? r = "image/webp" : e.tileType === 5 && (r = "image/avif");
			}), !0), e.getZxy(t.z, t.x, t.y, s).then((e) => {
				if (e) {
					let t = new Blob([e.data], { type: r }), n = window.URL.createObjectURL(t);
					a.src = n;
				} else a.style.display = "none";
				a.cancel = void 0, i(void 0, a);
			}).catch((e) => {
				if (e.name !== "AbortError") throw e;
			}), a;
		}, "createTile"),
		_removeTile: U(function(e) {
			let t = this._tiles[e];
			t && (t.el.cancel && t.el.cancel(), t.el.src && window.URL.revokeObjectURL(t.el.src), t.el.width = 0, t.el.height = 0, t.el.deleted = !0, L.DomUtil.remove(t.el), delete this._tiles[e], this.fire("tileunload", {
				tile: t.el,
				coords: this._keyToTileCoords(e)
			}));
		}, "_removeTile")
	}))(t);
}, "leafletRasterLayer");
var Fo = U((e) => (t, n) => {
	if (n instanceof AbortController) return e(t, n);
	let r = new AbortController();
	return e(t, r).then((e) => n(void 0, e.data, e.cacheControl || "", e.expires || ""), (e) => n(e)).catch((e) => n(e)), { cancel: U(() => r.abort(), "cancel") };
}, "v3compat"), Io = class {
	constructor(e) {
		this.tilev4 = U((e, t) => Po(this, null, function* () {
			if (e.type === "json") {
				let n = e.url.substr(10), r = this.tiles.get(n);
				if (r || (r = new ss(n), this.tiles.set(n, r)), this.metadata) {
					let n = yield r.getTileJson(e.url);
					return t.signal.throwIfAborted(), { data: n };
				}
				let i = yield r.getHeader();
				return t.signal.throwIfAborted(), (i.minLon >= i.maxLon || i.minLat >= i.maxLat) && console.error(`Bounds of PMTiles archive ${i.minLon},${i.minLat},${i.maxLon},${i.maxLat} are not valid.`), { data: {
					tiles: [`${e.url}/{z}/{x}/{y}`],
					minzoom: i.minZoom,
					maxzoom: i.maxZoom,
					bounds: [
						i.minLon,
						i.minLat,
						i.maxLon,
						i.maxLat
					]
				} };
			}
			let n = /* @__PURE__ */ new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/), r = e.url.match(n);
			if (!r) throw Error("Invalid PMTiles protocol URL");
			let i = r[1], a = this.tiles.get(i);
			a || (a = new ss(i), this.tiles.set(i, a));
			let o = r[2], s = r[3], c = r[4], l = yield a?.getZxy(+o, +s, +c, t.signal);
			if (t.signal.throwIfAborted(), l) return {
				data: new Uint8Array(l.data),
				cacheControl: l.cacheControl,
				expires: l.expires
			};
			let u = yield a.getHeader();
			if (u.tileType === 1 || u.tileType === 6) {
				if (this.errorOnMissingTile) throw Error("Tile not found.");
				return { data: /* @__PURE__ */ new Uint8Array() };
			}
			return { data: null };
		}), "tilev4"), this.tile = Fo(this.tilev4), this.tiles = /* @__PURE__ */ new Map(), this.metadata = e?.metadata || !1, this.errorOnMissingTile = e?.errorOnMissingTile || !1;
	}
	add(e) {
		this.tiles.set(e.source.getKey(), e);
	}
	get(e) {
		return this.tiles.get(e);
	}
};
U(Io, "Protocol");
var Lo = Io;
function Ro(e, t) {
	return (t >>> 0) * 4294967296 + (e >>> 0);
}
U(Ro, "toNum");
function zo(e, t) {
	let n = t.buf, r = n[t.pos++], i = (r & 112) >> 4;
	if (r < 128 || (r = n[t.pos++], i |= (r & 127) << 3, r < 128) || (r = n[t.pos++], i |= (r & 127) << 10, r < 128) || (r = n[t.pos++], i |= (r & 127) << 17, r < 128) || (r = n[t.pos++], i |= (r & 127) << 24, r < 128) || (r = n[t.pos++], i |= (r & 1) << 31, r < 128)) return Ro(e, i);
	throw Error("Expected varint not more than 10 bytes");
}
U(zo, "readVarintRemainder");
function Bo(e) {
	let t = e.buf, n = t[e.pos++], r = n & 127;
	return n < 128 || (n = t[e.pos++], r |= (n & 127) << 7, n < 128) || (n = t[e.pos++], r |= (n & 127) << 14, n < 128) || (n = t[e.pos++], r |= (n & 127) << 21, n < 128) ? r : (n = t[e.pos], r |= (n & 15) << 28, zo(r, e));
}
U(Bo, "readVarint");
function W(e, t, n, r, i) {
	return i === 0 ? r === 0 ? [n, t] : [e - 1 - n, e - 1 - t] : [t, n];
}
U(W, "rotate");
function G(e, t, n) {
	if (e > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	if (t >= 1 << e || n >= 1 << e) throw Error("tile x/y outside zoom level bounds");
	let r = ((1 << e) * (1 << e) - 1) / 3, i = e - 1, [a, o] = [t, n];
	for (let e = 1 << i; e > 0; e >>= 1) {
		let t = a & e, n = o & e;
		r += (3 * t ^ n) * (1 << i), [a, o] = W(e, a, o, t, n), i--;
	}
	return r;
}
U(G, "zxyToTileId");
function Vo(e) {
	let t = 3 * e + 1;
	return t < 4294967296 ? 31 - Math.clz32(t) : 63 - Math.clz32(t / 4294967296);
}
U(Vo, "tileIdToZ");
function Ho(e) {
	let t = Vo(e) >> 1;
	if (t > 26) throw Error("Tile zoom level exceeds max safe number limit (26)");
	let n = e - ((1 << t) * (1 << t) - 1) / 3, r = 0, i = 0, a = 1 << t;
	for (let e = 1; e < a; e <<= 1) {
		let t = e & n / 2, a = e & (n ^ t);
		[r, i] = W(e, r, i, t, a), n /= 2, r += t, i += a;
	}
	return [
		t,
		r,
		i
	];
}
U(Ho, "tileIdToZxy");
var Uo = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.None = 1] = "None", e[e.Gzip = 2] = "Gzip", e[e.Brotli = 3] = "Brotli", e[e.Zstd = 4] = "Zstd", e))(Uo || {});
function Wo(e, t) {
	return Po(this, null, function* () {
		if (t === 1 || t === 0) return e;
		if (t === 2) {
			if (globalThis.DecompressionStream === void 0) return Ao(new Uint8Array(e));
			let t = new Response(e).body;
			if (!t) throw Error("Failed to read response stream");
			let n = t.pipeThrough(new globalThis.DecompressionStream("gzip"));
			return new Response(n).arrayBuffer();
		}
		throw Error("Compression method not supported");
	});
}
U(Wo, "defaultDecompress");
var Go = ((e) => (e[e.Unknown = 0] = "Unknown", e[e.Mvt = 1] = "Mvt", e[e.Png = 2] = "Png", e[e.Jpeg = 3] = "Jpeg", e[e.Webp = 4] = "Webp", e[e.Avif = 5] = "Avif", e[e.Mlt = 6] = "Mlt", e))(Go || {});
function Ko(e) {
	return e === 1 ? ".mvt" : e === 2 ? ".png" : e === 3 ? ".jpg" : e === 4 ? ".webp" : e === 5 ? ".avif" : e === 6 ? ".mlt" : "";
}
U(Ko, "tileTypeExt");
var qo = 127;
function Jo(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = r + n >> 1, a = t - e[i].tileId;
		if (a > 0) n = i + 1;
		else if (a < 0) r = i - 1;
		else return e[i];
	}
	return r >= 0 && (e[r].runLength === 0 || t - e[r].tileId < e[r].runLength) ? e[r] : null;
}
U(Jo, "findTile"), U(class {
	constructor(e) {
		this.file = e;
	}
	getKey() {
		return this.file.name;
	}
	getBytes(e, t) {
		return Po(this, null, function* () {
			return { data: yield this.file.slice(e, e + t).arrayBuffer() };
		});
	}
}, "FileSource");
var Yo = class {
	constructor(e, t = new Headers(), n = void 0) {
		this.url = e, this.customHeaders = t, this.credentials = n, this.mustReload = !1;
		let r = "";
		"navigator" in globalThis && (r = globalThis.navigator?.userAgent ?? "");
		let i = r.indexOf("Windows") > -1, a = /Chrome|Chromium|Edg|OPR|Brave/.test(r);
		this.chromeWindowsNoCache = !1, i && a && (this.chromeWindowsNoCache = !0);
	}
	getKey() {
		return this.url;
	}
	setHeaders(e) {
		this.customHeaders = e;
	}
	getBytes(e, t, n, r) {
		return Po(this, null, function* () {
			let i, a;
			n ? a = n : (i = new AbortController(), a = i.signal);
			let o = new Headers(this.customHeaders);
			o.set("range", `bytes=${e}-${e + t - 1}`);
			let s;
			this.mustReload ? s = "reload" : this.chromeWindowsNoCache && (s = "no-store");
			let c = yield fetch(this.url, {
				signal: a,
				cache: s,
				headers: o,
				credentials: this.credentials
			});
			if (e === 0 && c.status === 416) {
				let e = c.headers.get("Content-Range");
				if (!e || !e.startsWith("bytes */")) throw Error("Missing content-length on 416 response");
				let t = +e.substr(8);
				o.set("range", `bytes=0-${t - 1}`), c = yield fetch(this.url, {
					signal: a,
					cache: "reload",
					headers: o,
					credentials: this.credentials
				});
			}
			let l = c.headers.get("Etag");
			if (l != null && l.startsWith("W/") && (l = null), c.status === 416 || r && l && l !== r) throw this.mustReload = !0, new ts(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);
			if (c.status >= 300) throw Error(`Bad response code: ${c.status}`);
			let u = c.headers.get("Content-Length");
			if (c.status === 200 && (!u || +u > t)) throw i && i.abort(), /* @__PURE__ */ Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");
			return {
				data: yield c.arrayBuffer(),
				etag: l || void 0,
				cacheControl: c.headers.get("Cache-Control") || void 0,
				expires: c.headers.get("Expires") || void 0
			};
		});
	}
};
U(Yo, "FetchSource");
var Xo = Yo;
function Zo(e, t) {
	let n = e.getUint32(t + 4, !0), r = e.getUint32(t + 0, !0);
	return n * No(2, 32) + r;
}
U(Zo, "getUint64");
function Qo(e, t) {
	let n = new DataView(e), r = n.getUint8(7);
	if (r > 3) throw Error(`Archive is spec version ${r} but this library supports up to spec version 3`);
	return {
		specVersion: r,
		rootDirectoryOffset: Zo(n, 8),
		rootDirectoryLength: Zo(n, 16),
		jsonMetadataOffset: Zo(n, 24),
		jsonMetadataLength: Zo(n, 32),
		leafDirectoryOffset: Zo(n, 40),
		leafDirectoryLength: Zo(n, 48),
		tileDataOffset: Zo(n, 56),
		tileDataLength: Zo(n, 64),
		numAddressedTiles: Zo(n, 72),
		numTileEntries: Zo(n, 80),
		numTileContents: Zo(n, 88),
		clustered: n.getUint8(96) === 1,
		internalCompression: n.getUint8(97),
		tileCompression: n.getUint8(98),
		tileType: n.getUint8(99),
		minZoom: n.getUint8(100),
		maxZoom: n.getUint8(101),
		minLon: n.getInt32(102, !0) / 1e7,
		minLat: n.getInt32(106, !0) / 1e7,
		maxLon: n.getInt32(110, !0) / 1e7,
		maxLat: n.getInt32(114, !0) / 1e7,
		centerZoom: n.getUint8(118),
		centerLon: n.getInt32(119, !0) / 1e7,
		centerLat: n.getInt32(123, !0) / 1e7,
		etag: t
	};
}
U(Qo, "bytesToHeader");
function $o(e) {
	let t = {
		buf: new Uint8Array(e),
		pos: 0
	}, n = Bo(t), r = [], i = 0;
	for (let e = 0; e < n; e++) {
		let e = Bo(t);
		r.push({
			tileId: i + e,
			offset: 0,
			length: 0,
			runLength: 1
		}), i += e;
	}
	for (let e = 0; e < n; e++) r[e].runLength = Bo(t);
	for (let e = 0; e < n; e++) r[e].length = Bo(t);
	for (let e = 0; e < n; e++) {
		let n = Bo(t);
		n === 0 && e > 0 ? r[e].offset = r[e - 1].offset + r[e - 1].length : r[e].offset = n - 1;
	}
	return r;
}
U($o, "deserializeIndex");
var es = class extends Error {};
U(es, "EtagMismatch");
var ts = es;
function ns(e, t) {
	return Po(this, null, function* () {
		let n = yield e.getBytes(0, 16384);
		if (new DataView(n.data).getUint16(0, !0) !== 19792) throw Error("Wrong magic number for PMTiles archive");
		let r = Qo(n.data.slice(0, qo), n.etag), i = n.data.slice(r.rootDirectoryOffset, r.rootDirectoryOffset + r.rootDirectoryLength), a = `${e.getKey()}|${r.etag || ""}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`, o = $o(yield t(i, r.internalCompression));
		return [r, [
			a,
			o.length,
			o
		]];
	});
}
U(ns, "getHeaderAndRoot");
function rs(e, t, n, r, i, a) {
	return Po(this, null, function* () {
		let o = $o(yield t((yield e.getBytes(n, r, a, i.etag)).data, i.internalCompression));
		if (o.length === 0) throw Error("Empty directory is invalid");
		return o;
	});
}
U(rs, "getDirectory"), U(class {
	constructor(e = 100, t = !0, n = Wo) {
		this.cache = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return Po(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, n.data;
			let r = yield ns(e, this.decompress);
			return r[1] && this.cache.set(r[1][0], {
				lastUsed: this.counter++,
				data: r[1][2]
			}), this.cache.set(t, {
				lastUsed: this.counter++,
				data: r[0]
			}), this.prune(), r[0];
		});
	}
	getDirectory(e, t, n, r, i) {
		return Po(this, null, function* () {
			let a = `${e.getKey()}|${r.etag || ""}|${t}|${n}`, o = this.cache.get(a);
			if (o) return o.lastUsed = this.counter++, o.data;
			let s = yield rs(e, this.decompress, t, n, r, i);
			return this.cache.set(a, {
				lastUsed: this.counter++,
				data: s
			}), this.prune(), s;
		});
	}
	prune() {
		if (this.cache.size > this.maxCacheEntries) {
			let e = 1 / 0, t;
			this.cache.forEach((n, r) => {
				n.lastUsed < e && (e = n.lastUsed, t = r);
			}), t && this.cache.delete(t);
		}
	}
	invalidate(e) {
		return Po(this, null, function* () {
			this.cache.delete(e.getKey());
		});
	}
}, "ResolvedValueCache");
var is = class {
	constructor(e = 100, t = !0, n = Wo) {
		this.cache = /* @__PURE__ */ new Map(), this.invalidations = /* @__PURE__ */ new Map(), this.pendingFetches = /* @__PURE__ */ new Map(), this.maxCacheEntries = e, this.counter = 1, this.decompress = n;
	}
	getHeader(e) {
		return Po(this, null, function* () {
			let t = e.getKey(), n = this.cache.get(t);
			if (n) return n.lastUsed = this.counter++, yield n.data;
			let r = new Promise((t, n) => {
				ns(e, this.decompress).then((e) => {
					e[1] && this.cache.set(e[1][0], {
						lastUsed: this.counter++,
						data: Promise.resolve(e[1][2])
					}), t(e[0]), this.prune();
				}).catch((e) => {
					n(e);
				});
			});
			return this.cache.set(t, {
				lastUsed: this.counter++,
				data: r
			}), r;
		});
	}
	trackSignal(e, t, n) {
		t.refs++, n.addEventListener("abort", () => {
			--t.refs <= 0 && this.pendingFetches.get(e) === t && (t.controller.abort(), this.cache.delete(e), this.pendingFetches.delete(e));
		}, { once: !0 });
	}
	getDirectory(e, t, n, r, i) {
		return Po(this, null, function* () {
			let a = `${e.getKey()}|${r.etag || ""}|${t}|${n}`, o = this.cache.get(a);
			if (o) {
				o.lastUsed = this.counter++;
				let e = this.pendingFetches.get(a);
				return e && this.trackSignal(a, e, i ?? new AbortController().signal), yield o.data;
			}
			let s = new AbortController(), c = {
				controller: s,
				refs: 0
			};
			this.trackSignal(a, c, i ?? new AbortController().signal), this.pendingFetches.set(a, c);
			let l = new Promise((i, o) => {
				rs(e, this.decompress, t, n, r, s.signal).then((e) => {
					this.pendingFetches.delete(a), i(e), this.prune();
				}).catch((e) => {
					o(e);
				});
			});
			return this.cache.set(a, {
				lastUsed: this.counter++,
				data: l
			}), l;
		});
	}
	prune() {
		if (this.cache.size >= this.maxCacheEntries) {
			let e = 1 / 0, t;
			this.cache.forEach((n, r) => {
				n.lastUsed < e && (e = n.lastUsed, t = r);
			}), t && this.cache.delete(t);
		}
	}
	invalidate(e) {
		return Po(this, null, function* () {
			let t = e.getKey();
			if (this.invalidations.get(t)) return yield this.invalidations.get(t);
			this.cache.delete(e.getKey());
			let n = new Promise((n, r) => {
				this.getHeader(e).then((e) => {
					n(), this.invalidations.delete(t);
				}).catch((e) => {
					r(e);
				});
			});
			this.invalidations.set(t, n);
		});
	}
};
U(is, "SharedPromiseCache");
var as = is, os = class {
	constructor(e, t, n) {
		this.source = typeof e == "string" ? new Xo(e) : e, this.decompress = n || Wo, this.cache = t || new as();
	}
	getHeader() {
		return Po(this, null, function* () {
			return yield this.cache.getHeader(this.source);
		});
	}
	getZxyAttempt(e, t, n, r) {
		return Po(this, null, function* () {
			let i = G(e, t, n), a = yield this.cache.getHeader(this.source);
			if (r?.throwIfAborted(), e < a.minZoom || e > a.maxZoom) return;
			let o = a.rootDirectoryOffset, s = a.rootDirectoryLength;
			for (let e = 0; e <= 3; e++) {
				let e = yield this.cache.getDirectory(this.source, o, s, a, r);
				r?.throwIfAborted();
				let t = Jo(e, i);
				if (t) {
					if (t.runLength > 0) {
						let e = yield this.source.getBytes(a.tileDataOffset + t.offset, t.length, r, a.etag);
						return {
							data: yield this.decompress(e.data, a.tileCompression),
							cacheControl: e.cacheControl,
							expires: e.expires
						};
					}
					o = a.leafDirectoryOffset + t.offset, s = t.length;
				} else return;
			}
			throw Error("Maximum directory depth exceeded");
		});
	}
	getZxy(e, t, n, r) {
		return Po(this, null, function* () {
			try {
				return yield this.getZxyAttempt(e, t, n, r);
			} catch (i) {
				if (i instanceof ts) return this.cache.invalidate(this.source), yield this.getZxyAttempt(e, t, n, r);
				throw i;
			}
		});
	}
	getMetadataAttempt() {
		return Po(this, null, function* () {
			let e = yield this.cache.getHeader(this.source), t = yield this.source.getBytes(e.jsonMetadataOffset, e.jsonMetadataLength, void 0, e.etag), n = yield this.decompress(t.data, e.internalCompression), r = new TextDecoder("utf-8");
			return JSON.parse(r.decode(n));
		});
	}
	getMetadata() {
		return Po(this, null, function* () {
			try {
				return yield this.getMetadataAttempt();
			} catch (e) {
				if (e instanceof ts) return this.cache.invalidate(this.source), yield this.getMetadataAttempt();
				throw e;
			}
		});
	}
	getTileJson(e) {
		return Po(this, null, function* () {
			let t = yield this.getHeader(), n = yield this.getMetadata();
			return {
				tilejson: "3.0.0",
				scheme: "xyz",
				tiles: [`${e}/{z}/{x}/{y}${Ko(t.tileType)}`],
				vector_layers: n.vector_layers,
				attribution: n.attribution,
				description: n.description,
				name: n.name,
				version: n.version,
				bounds: [
					t.minLon,
					t.minLat,
					t.maxLon,
					t.maxLat
				],
				center: [
					t.centerLon,
					t.centerLat,
					t.centerZoom
				],
				minzoom: t.minZoom,
				maxzoom: t.maxZoom
			};
		});
	}
};
U(os, "PMTiles");
var ss = os, cs = new Lo();
i("pmtiles", cs.tile);
function ls() {
	let e = (0, _.c)(15), t = window.zaylistMapHost, n = (0, g.useSyncExternalStore)(t.subscribe, t.read, t.read), r;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (e) => t.onReady(e, a), e[0] = r) : r = e[0];
	let i = r, o;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = (e) => t.onRuntime(e), e[1] = o) : o = e[1];
	let s = o, c = "app mode-" + n.mode, l = n.mode === "boardz" ? "houz" : n.mode, u = n.selected ?? null, d;
	e[2] !== n.holograms || e[3] !== n.items || e[4] !== n.mode || e[5] !== n.provider || e[6] !== n.quality || e[7] !== n.terrain || e[8] !== n.time || e[9] !== u ? (d = /* @__PURE__ */ (0, M.jsx)(qa, {
		mode: n.mode,
		items: n.items,
		selected: u,
		onSelect: t.onSelect,
		onMapReady: i,
		onRuntime: s,
		onCamera: t.onCamera,
		demoTime: n.time,
		showHolograms: n.holograms,
		drawerOpen: !1,
		provider: n.provider,
		quality: n.quality,
		outdoorTerrain: n.terrain
	}), e[2] = n.holograms, e[3] = n.items, e[4] = n.mode, e[5] = n.provider, e[6] = n.quality, e[7] = n.terrain, e[8] = n.time, e[9] = u, e[10] = d) : d = e[10];
	let f;
	return e[11] !== c || e[12] !== l || e[13] !== d ? (f = /* @__PURE__ */ (0, M.jsx)("main", {
		className: c,
		"data-zaylist-native-map": l,
		children: d
	}), e[11] = c, e[12] = l, e[13] = d, e[14] = f) : f = e[14], f;
}
// src/social/store.ts
var us = {
	signedIn: !1,
	adultOptIn: !1
}, ds = {
	viewer: {
		lookingFor: [
			"conversation",
			"leather",
			"kink-community"
		],
		openTo: [
			"conversation",
			"leather",
			"kink-community"
		],
		crewHostIds: [],
		blockedProfileIds: []
	},
	afterz: {
		gatherings: [],
		hosts: []
	},
	zaydark: {
		profiles: [],
		topics: []
	}
}, fs = "demo-viewer";
(/* @__PURE__ */ new Date()).toISOString();
var ps = [], ms = [], hs = [
	"conversation",
	"leather",
	"kink-community",
	"friendship"
];
function gs() {
	return yn(), {
		contentStatus: {
			afterz: ds.afterz.gatherings.length ? "ready" : "idle",
			zaydark: ps.length ? "ready" : "idle"
		},
		contentError: {},
		afterzTime: (/* @__PURE__ */ new Date()).toISOString(),
		afterzRooms: Object.fromEntries(ds.afterz.gatherings.map((e) => [e.chatId, bs(e)])),
		signedIn: us.signedIn,
		adultOptIn: us.adultOptIn,
		sharing: !1,
		lookingFor: [...ds.viewer.lookingFor],
		openTo: [...ds.viewer.openTo],
		crewHostIds: [...ds.viewer.crewHostIds],
		gatherings: ds.afterz.gatherings.map((e, t) => ({
			...structuredClone(e),
			location: structuredClone(e.location)
		})),
		hidden: [],
		blocked: [...ds.viewer.blockedProfileIds],
		invitation: Object.fromEntries(ds.afterz.gatherings.map((e) => [e.id, e.inviteSource === "radius-demo" ? "available" : "pending"])),
		afterzHosts: Object.fromEntries(ds.afterz.gatherings.map((e) => [e.id, {
			nearbyRequests: e.inviteSource === "radius-demo",
			publicMap: !1,
			radiusMeters: 5
		}])),
		afterzPushes: ds.afterz.gatherings.filter((e) => e.inviteSource === "radius-demo").map((e) => ({
			gatheringId: e.id,
			recipientIds: [fs]
		})),
		afterzRequests: {},
		afterzMapAudience: "personal",
		chats: {},
		album: {},
		topics: [],
		messages: {},
		reports: [],
		invites: []
	};
}
function _s(e) {
	let t = new Date(e);
	if (!Number.isFinite(t.getTime())) return !1;
	let n = Number(new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Los_Angeles",
		hour: "numeric",
		hourCycle: "h23"
	}).format(t));
	return n >= 21 || n < 6;
}
function vs(e, t) {
	let n = Date.parse(t), r = Date.parse(e.startAt), i = Date.parse(e.endAt);
	return ![
		n,
		r,
		i
	].every(Number.isFinite) || i <= r ? "unavailable" : n >= i ? "ended" : n < r ? "upcoming" : "live";
}
function ys(e, t) {
	return _s(t) && ["upcoming", "live"].includes(vs(e, t));
}
function bs(e) {
	return {
		id: e.chatId,
		gatheringId: e.id,
		memberIds: [e.hostId],
		messages: [{
			id: `${e.chatId}-welcome`,
			senderId: e.hostId,
			text: "Welcome to the local demo group. No real messages are sent."
		}]
	};
}
function xs(e, t, n = fs) {
	let r = e.afterzRooms[t.chatId];
	return e.signedIn && r?.gatheringId === t.id && r.memberIds.includes(n) ? r : null;
}
function Ss(e, t, n) {
	let r = e.afterzRooms[t.chatId] ??= bs(t);
	r.memberIds.includes(n) || r.memberIds.push(n);
}
function Cs(e, t, n) {
	let r = e.afterzRooms[t.chatId];
	r && (r.memberIds = r.memberIds.filter((e) => e !== n));
}
function ws(e, t) {
	return e?.kind !== "virtual-demo-scene" || t?.kind !== "virtual-demo-scene" || e.sceneId !== Jt.id || t.sceneId !== Jt.id || ![
		e.x,
		e.y,
		t.x,
		t.y
	].every(Number.isFinite) ? Infinity : Math.hypot(e.x - t.x, e.y - t.y) * Jt.metresPerUnit;
}
function Ts() {
	let e = yn()[2];
	return {
		...e,
		x: e.x + 1
	};
}
var Es = [
	{
		id: "demo-guest-near",
		label: "Fictional guest · 3 meters",
		meters: 3
	},
	{
		id: "demo-guest-edge",
		label: "Fictional guest · 5 meters",
		meters: 5
	},
	{
		id: "demo-guest-outside",
		label: "Fictional guest · 6 meters",
		meters: 6
	}
];
function Ds(e, t) {
	if (t === "demo-viewer") return Ts();
	let n = Es.find((e) => e.id === t);
	return n ? {
		...e.location,
		x: e.location.x + n.meters / Jt.metresPerUnit
	} : null;
}
function Os(e, t, n = fs) {
	let r = Ds(t, n), i = e.afterzHosts[t.id];
	return !r || !i ? null : i.nearbyRequests && ws(t.location, r) <= 5.00000001 && e.afterzPushes.some((e) => e.gatheringId === t.id && e.recipientIds.includes(n)) ? "nearby" : i.publicMap ? "public-map" : null;
}
function ks(e, t) {
	return !e.blocked.includes(t.id) && !t.blockedByViewer && !e.hidden.includes(t.id) && t.adultConfirmed && t.age >= 18 && t.presence === "visible-opt-in" && e.lookingFor.some((e) => t.openTo.includes(e)) && t.lookingFor.some((t) => e.openTo.includes(t));
}
function As(e) {
	return e.adultOptIn ? ps.filter((t) => ks(e, t)) : [];
}
function js(e, t) {
	let n = structuredClone(e);
	if ("time" in t && t.time !== void 0) {
		if (!Number.isFinite(Date.parse(t.time))) throw Error("Choose a valid simulation time.");
		n.afterzTime = t.time;
	}
	let r = () => {
		if (!n.signedIn) throw Error("Complete demo signup first. No real account will be created.");
	}, i = () => {
		if (r(), !n.adultOptIn) throw Error("Opt into the 18+ demonstration first.");
	}, a = () => {
		i();
		let e = ps.find((e) => e.id === ("id" in t ? t.id : ""));
		if (!e || !ks(n, e)) throw Error("Profile unavailable or not mutually compatible.");
		return e;
	}, o = (e) => {
		r();
		let t = n.gatherings.find((t) => t.id === e);
		if (!t || t.hostId !== "demo-viewer") throw Error("Only the demo host can change this gathering or review its requests.");
		return t;
	}, s = (e) => {
		if (!_s(e)) throw Error("Afterz opens at 9 PM Los Angeles time.");
	}, c = (e) => {
		if (s(n.afterzTime), !ys(e, n.afterzTime)) throw Error("This gathering has ended or has an invalid event time. Its group is read-only.");
	}, l = (e, t, r) => {
		c(e);
		let i = xs(n, e, t);
		if (!i) throw Error("Join or accept this chat first.");
		r.trim() && i.messages.push({
			id: `${i.id}-${i.messages.length}`,
			senderId: t,
			text: r.trim().slice(0, 400)
		});
	}, u = () => {
		if (a(), n.chats["id" in t ? t.id : ""] !== "accepted") throw Error("Accept chat first. Album permission is separate.");
	};
	switch (t.type) {
		case "afterzTime": break;
		case "signIn": throw Error("Sign in with your Zaylist account.");
		case "adultOptIn": throw r(), Error("Confirm the 18+ gate with the server first.");
		case "sharing":
			i(), n.sharing = t.value;
			break;
		case "preferences":
			i(), n.lookingFor = t.lookingFor.filter((e) => hs.includes(e)), n.openTo = t.openTo.filter((e) => hs.includes(e));
			break;
		case "crew":
			r(), n.crewHostIds = n.crewHostIds.includes(t.id) ? n.crewHostIds.filter((e) => e !== t.id) : [...n.crewHostIds, t.id];
			break;
		case "acceptGathering": {
			r();
			let e = n.gatherings.find((e) => e.id === t.id);
			if (!e || ![
				"pending",
				"approved",
				"accepted"
			].includes(n.invitation[t.id])) throw Error("Request an invitation and wait for host approval first.");
			c(e);
			let i = n.afterzRequests[t.id]?.[fs];
			if ((i || e.inviteSource === "radius-demo") && !["approved", "joined"].includes(i?.status ?? "")) throw Error("Nearby discovery does not grant an invitation. Host approval is required.");
			n.invitation[t.id] = "accepted", i && (i.status = "joined"), Ss(n, e, fs);
			break;
		}
		case "declineGathering":
			if (r(), ["pending", "approved"].includes(n.invitation[t.id])) {
				n.invitation[t.id] = "declined";
				let e = n.afterzRequests[t.id]?.[fs];
				e && (e.status = "declined");
			}
			break;
		case "leaveGathering": {
			r();
			let e = n.gatherings.find((e) => e.id === t.id);
			if (!e || e.hostId === "demo-viewer") throw Error("Only a joined guest can leave this demo gathering.");
			if (n.invitation[t.id] === "left") break;
			if (!xs(n, e)) throw Error("Join or accept this chat first.");
			n.invitation[t.id] = "left";
			let i = n.afterzRequests[t.id]?.[fs];
			i && (i.status = "left"), Cs(n, e, fs);
			break;
		}
		case "createGathering": {
			r(), s(n.afterzTime);
			let e = new Date(n.afterzTime), i = new Date(e.getTime() + 108e5), a = `demo-created-${n.gatherings.length}`;
			n.gatherings.push({
				...structuredClone(ds.afterz.gatherings[0] ?? {}),
				id: a,
				startAt: e.toISOString(),
				endAt: i.toISOString(),
				title: t.title.trim().slice(0, 80) || "Demo: A quiet wind-down",
				hostId: "demo-viewer",
				fictionalAddress: void 0,
				venueType: "house",
				description: "Your own local-only gathering. Choose the offer and practice the invitation flow.",
				tags: t.tags.filter((e) => [
					"alcohol-free",
					"bring-snacks",
					"bring-alcohol",
					"sex-positive"
				].includes(e)),
				inviteSource: "hosted-by-you",
				chatId: `${a}-chat`,
				location: {
					kind: "virtual-demo-scene",
					sceneId: "demo-neighborhood",
					x: 55,
					y: 45,
					notDirections: !0
				}
			}), n.invitation[a] = "accepted", n.afterzHosts[a] = {
				nearbyRequests: !1,
				publicMap: !1,
				radiusMeters: 5
			}, n.afterzRequests[a] = {}, n.afterzRooms[`${a}-chat`] = bs(n.gatherings.at(-1));
			break;
		}
		case "invite":
			if (r(), !n.gatherings.some((e) => e.id === t.id)) throw Error("Gathering unavailable.");
			n.invites.push(t.id);
			break;
		case "afterzMapAudience":
			if (!["personal", "public-demo"].includes(t.audience)) throw Error("Unknown demo map audience.");
			n.afterzMapAudience = t.audience;
			break;
		case "configureAfterzHost":
			if (o(t.id), !["nearbyRequests", "publicMap"].includes(t.setting) || typeof t.value != "boolean") throw Error("Invalid host setting.");
			n.afterzHosts[t.id] ??= {
				nearbyRequests: !1,
				publicMap: !1,
				radiusMeters: 5
			}, n.afterzHosts[t.id][t.setting] = t.value;
			break;
		case "simulateNearbyPush": {
			let e = o(t.id);
			if (c(e), !n.afterzHosts[t.id]?.nearbyRequests) throw Error("Enable the five-meter nearby offer before simulating a push.");
			let r = Es.filter((t) => ws(e.location, Ds(e, t.id)) <= 5.00000001).map((e) => e.id);
			n.afterzPushes.push({
				gatheringId: e.id,
				recipientIds: r
			});
			break;
		}
		case "requestGathering": {
			r(), s(t.time);
			let e = n.gatherings.find((e) => e.id === t.id);
			if (!e || e.hostId === "demo-viewer") throw Error("Choose another fictional host.");
			if (c(e), n.afterzRequests[t.id]?.["demo-viewer"]?.status === "requested") break;
			let i = Os(n, e);
			if (!i || [
				"declined",
				"left",
				"accepted",
				"approved",
				"pending"
			].includes(n.invitation[t.id])) throw Error("This gathering is not open to a new invite request.");
			(n.afterzRequests[t.id] ??= {})[fs] = {
				personId: fs,
				status: "requested",
				route: i
			}, n.invitation[t.id] = "requested";
			break;
		}
		case "cancelGatheringRequest":
			if (r(), n.afterzRequests[t.id]?.["demo-viewer"]?.status !== "requested") throw Error("No pending request to cancel.");
			delete n.afterzRequests[t.id][fs], n.invitation[t.id] = "available";
			break;
		case "simulateAfterzHostDecision": {
			r();
			let e = n.gatherings.find((e) => e.id === t.id), i = n.afterzRequests[t.id]?.[fs];
			if (!e || e.hostId === "demo-viewer" || i?.status !== "requested") throw Error("A pending request to a fictional host is required.");
			c(e), i.status = t.approve ? "approved" : "declined", n.invitation[t.id] = t.approve ? "approved" : "declined";
			break;
		}
		case "simulateAfterzGuestRequest": {
			let e = o(t.id);
			if (c(e), !Es.some((e) => e.id === t.personId)) throw Error("Use a supplied fictional guest.");
			let r = n.afterzRequests[t.id] ??= {}, i = r[t.personId];
			if (i?.status === "requested") break;
			if (i && i.status !== "left") throw Error("This guest already has a reviewed request.");
			let a = Os(n, e, t.personId);
			if (!a) throw Error("Outside the five-meter request radius and public-map requests are off.");
			r[t.personId] = {
				personId: t.personId,
				status: "requested",
				route: a
			};
			break;
		}
		case "reviewAfterzGuest": {
			c(o(t.id));
			let e = n.afterzRequests[t.id]?.[t.personId];
			if (e?.status !== "requested") throw Error("A pending guest request is required before approval.");
			e.status = t.approve ? "approved" : "declined";
			break;
		}
		case "simulateAfterzGuestAccept": {
			let e = o(t.id);
			c(e);
			let r = n.afterzRequests[t.id]?.[t.personId];
			if (!r || !["approved", "joined"].includes(r.status)) throw Error("Host approval is required before joining.");
			r.status = "joined", Ss(n, e, t.personId);
			break;
		}
		case "simulateAfterzGuestLeave": {
			let e = o(t.id), r = n.afterzRequests[t.id]?.[t.personId];
			if (r?.status === "left") break;
			if (r?.status !== "joined") throw Error("Only a joined fictional guest can leave.");
			r.status = "left", Cs(n, e, t.personId);
			break;
		}
		case "simulateAfterzMessage": {
			r();
			let e = n.gatherings.find((e) => e.id === t.id);
			if (!e || !xs(n, e)) throw Error("Join or accept this chat first.");
			if (t.personId === "demo-viewer" || ![e.hostId, ...Es.map((e) => e.id)].includes(t.personId)) throw Error("Choose a supplied fictional participant.");
			l(e, t.personId, t.text);
			break;
		}
		case "requestChat":
			a(), n.chats[t.id] && n.chats[t.id] !== "declined" || (n.chats[t.id] = "requested");
			break;
		case "acceptChat":
			if (a(), !["incoming", "requested"].includes(n.chats[t.id])) throw Error("A pending chat request is required.");
			n.chats[t.id] = "accepted", n.messages[t.id] ??= ["Demo: Happy to connect. Let’s check our boundaries together."];
			break;
		case "declineChat":
			a(), n.chats[t.id] = "declined", n.album[t.id] = "revoked";
			break;
		case "requestAlbum":
			u(), n.album[t.id] = "requested";
			break;
		case "grantAlbum":
			if (u(), n.album[t.id] !== "requested") throw Error("Request the album separately first.");
			n.album[t.id] = "granted";
			break;
		case "revokeAlbum":
			u(), n.album[t.id] = "revoked";
			break;
		case "joinTopic":
			if (i(), !ms.some((e) => e.id === t.id)) throw Error("Unknown topic.");
			n.topics.includes(t.id) || n.topics.push(t.id);
			break;
		case "leaveTopic":
			n.topics = n.topics.filter((e) => e !== t.id), delete n.messages[t.id];
			break;
		case "block":
			r(), n.blocked.includes(t.id) || n.blocked.push(t.id), delete n.chats[t.id], delete n.messages[t.id], n.album[t.id] = "revoked";
			break;
		case "hide":
			r(), n.hidden.includes(t.id) || n.hidden.push(t.id);
			break;
		case "report":
			r(), n.reports.push(t.id);
			break;
		case "message": {
			r();
			let e = n.gatherings.find((e) => e.id === t.id || e.chatId === t.id);
			if (e) {
				if (!xs(n, e)) throw Error("Join or accept this chat first.");
				l(e, fs, t.text);
				break;
			}
			if (!(n.adultOptIn && n.chats[t.id] === "accepted" && As(n).some((e) => e.id === t.id) || n.adultOptIn && n.topics.includes(t.id))) throw Error("Join or accept this chat first.");
			t.text.trim() && (n.messages[t.id] = [...n.messages[t.id] ?? [], `You (demo): ${t.text.trim().slice(0, 400)}`]);
			break;
		}
	}
	return n;
}
function Ms() {
	let e = gs(), t = /* @__PURE__ */ new Set();
	return {
		getSnapshot: () => e,
		subscribe: (e) => (t.add(e), () => {
			t.delete(e);
		}),
		dispatch: (n) => {
			e = js(e, n), t.forEach((e) => e());
		},
		reset: () => {
			e = gs(), t.forEach((e) => e());
		},
		replace: (n) => {
			e = n, t.forEach((e) => e());
		}
	};
}
var Ns = Ms();
function Ps(e, t) {
	us = {
		signedIn: e === !0,
		adultOptIn: e === !0 && t === !0
	}, us.adultOptIn || (ds.zaydark = {
		profiles: [],
		topics: []
	}, ps.splice(0), ms.splice(0), xe([]));
	let n = Ns.getSnapshot();
	Ns.replace({
		...gs(),
		afterzTime: n.afterzTime,
		signedIn: us.signedIn,
		adultOptIn: us.adultOptIn
	});
}
// src/social/api.ts
var Fs = 0, Is = /* @__PURE__ */ new Map();
function Ls() {
	Fs++, Is.delete("zaydark"), Ps(!1, !1);
}
function Rs(e) {
	if (e.assetBase !== void 0 && ve(e.assetBase), e.loginHref !== void 0) {
		if (!e.loginHref.startsWith("/") || e.loginHref.startsWith("//")) throw Error("Use a same-origin login route.");
		e.loginHref;
	}
}
// src/mount.tsx
var zs = "1.0.40", Bs = "zaylist-map-host/v1", Vs = "zaylist-map-api/v1", Hs = /* @__PURE__ */ new WeakMap();
function Us(e, t = {}) {
	if (!(e instanceof HTMLElement)) throw Error("A map mount element is required.");
	if (Hs.has(e)) throw Error("Map is already mounted in this element.");
	if (t.apiBase && t.apiBase !== "/api") throw Error("This release requires the same-origin Zaylist API.");
	if (t.hostContract && t.hostContract !== "zaylist-map-host/v1") throw Error("Unsupported map host contract.");
	if (t.apiContract && t.apiContract !== "zaylist-map-api/v1") throw Error("Unsupported map API contract.");
	if (t.signal?.aborted) throw new DOMException("Map mount aborted", "AbortError");
	Rs({
		loginHref: t.loginHref ?? "/map?mode=zaydark&auth=login",
		assetBase: t.assetBase ?? "./"
	});
	let n = (0, pe.createRoot)(e);
	Hs.set(e, n), e.classList.add("zaylist-maps-root"), n.render(/* @__PURE__ */ (0, M.jsx)(se.Provider, {
		value: t.placezRenderer,
		children: /* @__PURE__ */ (0, M.jsx)(ls, {
			initialMode: t.initialMode ?? t.mode,
			selectedId: t.selectedId,
			loginHref: t.loginHref,
			onNavigate: t.onNavigate
		})
	}));
	let r = !1, i = () => {
		r || (r = !0, t.signal?.removeEventListener("abort", i), n.unmount(), Hs.delete(e), e.classList.remove("zaylist-maps-root"), Ls());
	};
	return t.signal?.addEventListener("abort", i, { once: !0 }), { unmount: i };
}
export { Vs as MAP_API_CONTRACT, Bs as MAP_HOST_CONTRACT, zs as MAP_RELEASE_VERSION, Us as mount };
