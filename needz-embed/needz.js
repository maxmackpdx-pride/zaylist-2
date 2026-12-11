// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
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
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var x = ee.prototype = new b();
	x.constructor = ee, _(x, y.prototype), x.isPureReactComponent = !0;
	var te = Array.isArray;
	function ne() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, re = Object.prototype.hasOwnProperty;
	function C(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ie(e, t) {
		return C(e.type, t, e.props);
	}
	function ae(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function oe(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var w = /\/+/g;
	function se(e, t) {
		return typeof e == "object" && e && e.key != null ? oe("" + e.key) : t.toString(36);
	}
	function ce(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ne, ne) : (e.status = "pending", e.then(function(t) {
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
	function le(e, r, i, a, o) {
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
				case d: return c = e._init, le(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + se(e, 0) : a, te(o) ? (i = "", c != null && (i = c.replace(w, "$&/") + "/"), le(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ae(o) && (o = ie(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(w, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (te(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + se(a, u), c += le(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + se(a, u++), c += le(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return le(ce(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ue(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return le(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function de(e) {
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
	var fe = typeof reportError == "function" ? reportError : function(e) {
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
	function pe(e) {
		var t = S.T, n = {};
		n.types = t === null ? null : t.types, S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ne, fe);
		} catch (e) {
			fe(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}
	function me(e) {
		var t = S.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else pe(me.bind(null, e));
	}
	var he = {
		map: ue,
		forEach: function(e, t, n) {
			ue(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ue(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ue(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ae(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = he, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, e.addTransitionType = me, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !re.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return C(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) re.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return C(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ae, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: de
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = pe, e.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, e.use = function(e) {
		return S.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return S.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, e.useId = function() {
		return S.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return S.H.useRef(e);
	}, e.useState = function(e) {
		return S.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return S.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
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
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, x || (x = !0, ie());
			else {
				var t = n(l);
				t !== null && w(ee, t.startTime - e);
			}
		}
	}
	var x = !1, te = -1, ne = 5, S = -1;
	function re() {
		return g ? !0 : !(e.unstable_now() - S < ne);
	}
	function C() {
		if (g = !1, x) {
			var t = e.unstable_now();
			S = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(te), te = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && re());) {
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
								u !== null && w(ee, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ie() : x = !1;
			}
		}
	}
	var ie;
	if (typeof y == "function") ie = function() {
		y(C);
	};
	else if (typeof MessageChannel < "u") {
		var ae = new MessageChannel(), oe = ae.port2;
		ae.port1.onmessage = C, ie = function() {
			oe.postMessage(null);
		};
	} else ie = function() {
		_(C, 0);
	};
	function w(t, n) {
		te = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ne = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(te), te = -1) : h = !0, w(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, x || (x = !0, ie()))), r;
	}, e.unstable_shouldYield = re, e.unstable_wrapCallback = function(e) {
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
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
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
	function d(e, t) {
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
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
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
					var n = d(t.as, t.crossOrigin);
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
			var n = t.as, r = d(n, t.crossOrigin);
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
				var n = d(t.as, t.crossOrigin);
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
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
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
	function d(e) {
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
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var ee = null, x = null;
	function te(e, t, n) {
		return e === n || e === t && (ee = e, !0);
	}
	function ne(e, t, n) {
		return e === n ? (x = e, !1) : e === t && (x !== null && (ee = e), !0);
	}
	function S(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function re(e, t, n) {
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
	var C = Object.assign, ie = Symbol.for("react.element"), ae = Symbol.for("react.transitional.element"), oe = Symbol.for("react.portal"), w = Symbol.for("react.fragment"), se = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), de = Symbol.for("react.forward_ref"), fe = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), me = Symbol.for("react.memo"), he = Symbol.for("react.lazy"), ge = Symbol.for("react.activity"), _e = Symbol.for("react.legacy_hidden"), ve = Symbol.for("react.memo_cache_sentinel"), ye = Symbol.for("react.view_transition"), be = Symbol.for("react.recoverable"), xe = Symbol.iterator;
	function Se(e) {
		return typeof e != "object" || !e ? null : (e = xe && e[xe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var Ce = Symbol.for("react.client.reference");
	function we(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Ce ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case w: return "Fragment";
			case ce: return "Profiler";
			case se: return "StrictMode";
			case fe: return "Suspense";
			case pe: return "SuspenseList";
			case ge: return "Activity";
			case ye: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case oe: return "Portal";
			case ue: return e.displayName || "Context";
			case le: return (e._context.displayName || "Context") + ".Consumer";
			case de:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case me: return t = e.displayName || null, t === null ? we(e.type) || "Memo" : t;
			case he:
				t = e._payload, e = e._init;
				try {
					return we(e(t));
				} catch {}
		}
		return null;
	}
	var Te = Array.isArray, T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ee = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, De = [], Oe = -1;
	function ke(e) {
		return { current: e };
	}
	function Ae(e) {
		0 > Oe || (e.current = De[Oe], De[Oe] = null, Oe--);
	}
	function D(e, t) {
		Oe++, De[Oe] = e.current, e.current = t;
	}
	var je = ke(null), Me = ke(null), Ne = ke(null), Pe = ke(null);
	function Fe(e, t) {
		switch (D(Ne, t), D(Me, e), D(je, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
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
		Ae(je), D(je, e);
	}
	function Ie() {
		Ae(je), Ae(Me), Ae(Ne);
	}
	function Le(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, D(Pe, e)), t = je.current;
		var n = dp(t, e.type);
		t !== n && (D(Me, e), D(je, n));
	}
	function Re(e) {
		Me.current === e && (Ae(je), Ae(Me)), Pe.current === e && (Ae(Pe), sh._currentValue = Ee);
	}
	var ze, Be;
	function Ve(e) {
		if (ze === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ze = t && t[1] || "", Be = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ze + e + Be;
	}
	var He = !1;
	function Ue(e, t) {
		if (!e || He) return "";
		He = !0;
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
			He = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ve(n) : "";
	}
	function We(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ve(e.type);
			case 16: return Ve("Lazy");
			case 13: return e.child !== t && t !== null ? Ve("Suspense Fallback") : Ve("Suspense");
			case 19: return Ve("SuspenseList");
			case 0:
			case 15: return Ue(e.type, !1);
			case 11: return Ue(e.type.render, !1);
			case 1: return Ue(e.type, !0);
			case 31: return Ve("Activity");
			case 30: return Ve("ViewTransition");
			default: return "";
		}
	}
	function Ge(e) {
		try {
			var t = "", n = null;
			do
				t += We(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ke = Object.prototype.hasOwnProperty, qe = t.unstable_scheduleCallback, Je = t.unstable_cancelCallback, Ye = t.unstable_shouldYield, Xe = t.unstable_requestPaint, Ze = t.unstable_now, Qe = t.unstable_getCurrentPriorityLevel, $e = t.unstable_ImmediatePriority, et = t.unstable_UserBlockingPriority, tt = t.unstable_NormalPriority, nt = t.unstable_LowPriority, rt = t.unstable_IdlePriority, it = t.log, at = t.unstable_setDisableYieldValue, ot = null, st = null;
	function ct(e) {
		if (typeof it == "function" && at(e), st && typeof st.setStrictMode == "function") try {
			st.setStrictMode(ot, e);
		} catch {}
	}
	var lt = Math.clz32 ? Math.clz32 : ft, ut = Math.log, dt = Math.LN2;
	function ft(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (ut(e) / dt | 0) | 0;
	}
	var pt = 256, mt = 262144, ht = 4194304;
	function gt(e) {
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
	function _t(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = gt(n))) : i = gt(o) : i = gt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = gt(n))) : i = gt(o)) : i = gt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function vt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function yt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - lt(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function bt(e, t) {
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
	function xt() {
		var e = ht;
		return ht <<= 1, !(ht & 62914560) && (ht = 4194304), e;
	}
	function St(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Ct(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function wt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - lt(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Tt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Tt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - lt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Et(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - lt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Dt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Ot(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Ot(e) {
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
	function kt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function At() {
		var e = E.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function jt(e, t) {
		var n = E.p;
		try {
			return E.p = e, t();
		} finally {
			E.p = n;
		}
	}
	var Mt = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Mt, Pt = "__reactProps$" + Mt, Ft = "__reactContainer$" + Mt, It = "__reactEvents$" + Mt, Lt = "__reactListeners$" + Mt, Rt = "__reactHandles$" + Mt, zt = "__reactResources$" + Mt, Bt = "__reactMarker$" + Mt, Vt = "__reactLoad$" + Mt;
	function Ht(e) {
		delete e[Nt], delete e[Pt], delete e[Lt], delete e[Rt];
	}
	function Ut(e) {
		var t;
		if (t = e[Nt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Ft] || n[Nt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[Nt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Wt(e) {
		if (e = e[Nt] || e[Ft]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Gt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Kt(e) {
		var t = e[zt];
		return t ||= e[zt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function qt(e) {
		e[Bt] = !0;
	}
	function Jt(e) {
		e[Vt] = void 0;
	}
	var Yt = /* @__PURE__ */ new Set(), Xt = {};
	function Zt(e, t) {
		Qt(e, t), Qt(e + "Capture", t);
	}
	function Qt(e, t) {
		for (Xt[e] = t, e = 0; e < t.length; e++) Yt.add(t[e]);
	}
	var $t = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), en = {}, tn = {};
	function nn(e) {
		return Ke.call(tn, e) ? !0 : Ke.call(en, e) ? !1 : $t.test(e) ? tn[e] = !0 : (en[e] = !0, !1);
	}
	var O = !1;
	function rn() {
		var e = O;
		return O = !1, e;
	}
	function an(e, t, n) {
		if (nn(t)) {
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
	function on(e, t, n) {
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
	function sn(e, t, n, r) {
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
	function cn(e) {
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
	function ln(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function un(e, t, n) {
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
	function dn(e) {
		if (!e._valueTracker) {
			var t = ln(e) ? "checked" : "value";
			e._valueTracker = un(e, t, "" + e[t]);
		}
	}
	function fn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ln(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var pn = /[\n"\\]/g;
	function mn(e) {
		return e.replace(pn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function hn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + cn(t)) : e.value !== "" + cn(t) && (e.value = "" + cn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : _n(e, cn(n)) : o === "number" && e.value == t ? _n(e, cn(e.value)) : _n(e, cn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + cn(s) : e.removeAttribute("name");
	}
	function gn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				dn(e);
				return;
			}
			n = n == null ? "" : "" + cn(n), t = t == null ? n : "" + cn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), dn(e);
	}
	function _n(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function vn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + cn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function yn(e, t, n) {
		t != null && (t = "" + cn(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + cn(n);
	}
	function bn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (Te(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = cn(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), dn(e);
	}
	function xn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Sn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Cn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Sn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function wn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", O = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (Cn(e, a, r), O = !0);
		} else for (var o in t) t.hasOwnProperty(o) && Cn(e, o, t[o]);
	}
	function Tn(e) {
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
	var En = /* @__PURE__ */ new Map([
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
	]), Dn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function On(e) {
		return Dn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function kn() {}
	var An = null;
	function jn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Mn = null, Nn = null;
	function Pn(e) {
		var t = Wt(e);
		if (t && (e = t.stateNode)) {
			var n = e[Pt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (hn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + mn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Pt] || null;
								if (!a) throw Error(i(90));
								hn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && fn(r);
					}
					break a;
				case "textarea":
					yn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && vn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Fn = !1;
	function In(e, t, n) {
		if (Fn) return e(t, n);
		Fn = !0;
		try {
			return e(t);
		} finally {
			if (Fn = !1, (Mn !== null || Nn !== null) && (zd(), Mn && (t = Mn, e = Nn, Nn = Mn = null, Pn(t), e))) for (t = 0; t < e.length; t++) Pn(e[t]);
		}
	}
	function Ln(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Pt] || null;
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
	var Rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, zn = !1;
	if (Rn) try {
		var Bn = {};
		Object.defineProperty(Bn, "passive", { get: function() {
			zn = !0;
		} }), window.addEventListener("test", Bn, Bn), window.removeEventListener("test", Bn, Bn);
	} catch {
		zn = !1;
	}
	var Vn = null, Hn = null, Un = null;
	function Wn() {
		if (Un) return Un;
		var e, t = Hn, n = t.length, r, i = "value" in Vn ? Vn.value : Vn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Un = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Gn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Kn() {
		return !0;
	}
	function qn() {
		return !1;
	}
	function Jn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Kn : qn, this.isPropagationStopped = qn, this;
		}
		return C(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Kn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Kn);
			},
			persist: function() {},
			isPersistent: Kn
		}), t;
	}
	var Yn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Xn = Jn(Yn), Zn = C({}, Yn, {
		view: 0,
		detail: 0
	}), Qn = Jn(Zn), $n, er, tr, nr = C({}, Zn, {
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
		getModifierState: pr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== tr && (tr && e.type === "mousemove" ? ($n = e.screenX - tr.screenX, er = e.screenY - tr.screenY) : er = $n = 0, tr = e), $n);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : er;
		}
	}), rr = Jn(nr), ir = Jn(C({}, nr, { dataTransfer: 0 })), ar = Jn(C({}, Zn, { relatedTarget: 0 })), or = Jn(C({}, Yn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = Jn(C({}, Yn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), cr = Jn(C({}, Yn, { data: 0 })), lr = {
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
	}, ur = {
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
	}, dr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function fr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = dr[e]) ? !!t[e] : !1;
	}
	function pr() {
		return fr;
	}
	var mr = Jn(C({}, Zn, {
		key: function(e) {
			if (e.key) {
				var t = lr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Gn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ur[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: pr,
		charCode: function(e) {
			return e.type === "keypress" ? Gn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Gn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), hr = Jn(C({}, nr, {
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
	})), gr = Jn(C({}, Yn, { submitter: 0 })), _r = Jn(C({}, Zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: pr
	})), vr = Jn(C({}, Yn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), yr = Jn(C({}, nr, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), br = Jn(C({}, Yn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), xr = [
		9,
		13,
		27,
		32
	], Sr = Rn && "CompositionEvent" in window, Cr = null;
	Rn && "documentMode" in document && (Cr = document.documentMode);
	var wr = Rn && "TextEvent" in window && !Cr, Tr = Rn && (!Sr || Cr && 8 < Cr && 11 >= Cr), Er = " ", Dr = !1;
	function Or(e, t) {
		switch (e) {
			case "keyup": return xr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function kr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Ar = !1;
	function jr(e, t) {
		switch (e) {
			case "compositionend": return kr(t);
			case "keypress": return t.which === 32 ? (Dr = !0, Er) : null;
			case "textInput": return e = t.data, e === Er && Dr ? null : e;
			default: return null;
		}
	}
	function Mr(e, t) {
		if (Ar) return e === "compositionend" || !Sr && Or(e, t) ? (e = Wn(), Un = Hn = Vn = null, Ar = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Tr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Nr = {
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
	function Pr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Nr[e.type] : t === "textarea";
	}
	function Fr(e, t, n, r) {
		Mn ? Nn ? Nn.push(r) : Nn = [r] : Mn = r, t = Jf(t, "onChange"), 0 < t.length && (n = new Xn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Ir = null, Lr = null;
	function Rr(e) {
		Vf(e, 0);
	}
	function zr(e) {
		if (fn(Gt(e))) return e;
	}
	function Br(e, t) {
		if (e === "change") return t;
	}
	var Vr = !1;
	if (Rn) {
		var Hr;
		if (Rn) {
			var Ur = "oninput" in document;
			if (!Ur) {
				var Wr = document.createElement("div");
				Wr.setAttribute("oninput", "return;"), Ur = typeof Wr.oninput == "function";
			}
			Hr = Ur;
		} else Hr = !1;
		Vr = Hr && (!document.documentMode || 9 < document.documentMode);
	}
	function Gr() {
		Ir && (Ir.detachEvent("onpropertychange", Kr), Lr = Ir = null);
	}
	function Kr(e) {
		if (e.propertyName === "value" && zr(Lr)) {
			var t = [];
			Fr(t, Lr, e, jn(e)), In(Rr, t);
		}
	}
	function qr(e, t, n) {
		e === "focusin" ? (Gr(), Ir = t, Lr = n, Ir.attachEvent("onpropertychange", Kr)) : e === "focusout" && Gr();
	}
	function Jr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return zr(Lr);
	}
	function Yr(e, t) {
		if (e === "click") return zr(t);
	}
	function Xr(e, t) {
		if (e === "input" || e === "change") return zr(t);
	}
	function Zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Qr = typeof Object.is == "function" ? Object.is : Zr;
	function $r(e, t) {
		if (Qr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ke.call(t, i) || !Qr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ei(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ti(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ni(e, t) {
		var n = ti(e);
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
			n = ti(n);
		}
	}
	function ri(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ri(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ii(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ei(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ei(e.document);
		}
		return t;
	}
	function ai(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var oi = Rn && "documentMode" in document && 11 >= document.documentMode, si = null, ci = null, li = null, ui = !1;
	function di(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ui || si == null || si !== ei(r) || (r = si, "selectionStart" in r && ai(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), li && $r(li, r) || (li = r, r = Jf(ci, "onSelect"), 0 < r.length && (t = new Xn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = si)));
	}
	function fi(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var pi = {
		animationend: fi("Animation", "AnimationEnd"),
		animationiteration: fi("Animation", "AnimationIteration"),
		animationstart: fi("Animation", "AnimationStart"),
		transitionrun: fi("Transition", "TransitionRun"),
		transitionstart: fi("Transition", "TransitionStart"),
		transitioncancel: fi("Transition", "TransitionCancel"),
		transitionend: fi("Transition", "TransitionEnd")
	}, mi = {}, hi = {};
	Rn && (hi = document.createElement("div").style, "AnimationEvent" in window || (delete pi.animationend.animation, delete pi.animationiteration.animation, delete pi.animationstart.animation), "TransitionEvent" in window || delete pi.transitionend.transition);
	function gi(e) {
		if (mi[e]) return mi[e];
		if (!pi[e]) return e;
		var t = pi[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in hi) return mi[e] = t[n];
		return e;
	}
	var _i = gi("animationend"), vi = gi("animationiteration"), yi = gi("animationstart"), bi = gi("transitionrun"), xi = gi("transitionstart"), Si = gi("transitioncancel"), Ci = gi("transitionend"), wi = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ti.push("scrollEnd");
	function Ei(e, t) {
		wi.set(e, t), Zt(t, [e]);
	}
	var Di = 0;
	function Oi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = bd.identifierPrefix;
		var n = Di++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ki(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Od;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Ai(e, t) {
		return e = ki(e), t = ki(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ji = typeof reportError == "function" ? reportError : function(e) {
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
	}, Mi = [], Ni = 0, Pi = 0;
	function Fi() {
		for (var e = Ni, t = Pi = Ni = 0; t < e;) {
			var n = Mi[t];
			Mi[t++] = null;
			var r = Mi[t];
			Mi[t++] = null;
			var i = Mi[t];
			Mi[t++] = null;
			var a = Mi[t];
			if (Mi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && zi(n, i, a);
		}
	}
	function Ii(e, t, n, r) {
		Mi[Ni++] = e, Mi[Ni++] = t, Mi[Ni++] = n, Mi[Ni++] = r, Pi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Li(e, t, n, r) {
		return Ii(e, t, n, r), Bi(e);
	}
	function Ri(e, t) {
		return Ii(e, null, null, t), Bi(e);
	}
	function zi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - lt(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Bi(e) {
		if (50 < kd) throw kd = 0, Ad = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Vi = {};
	function Hi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ui(e, t, n, r) {
		return new Hi(e, t, n, r);
	}
	function Wi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Gi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ui(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ki(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function qi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Wi(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, je.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case ge: return e = Ui(31, n, t, a), e.elementType = ge, e.lanes = o, e;
			case w: return Ji(n.children, a, o, t);
			case se:
				s = 8, a |= 24;
				break;
			case ce: return e = Ui(12, n, t, a | 2), e.elementType = ce, e.lanes = o, e;
			case fe: return e = Ui(13, n, t, a), e.elementType = fe, e.lanes = o, e;
			case pe: return e = Ui(19, n, t, a), e.elementType = pe, e.lanes = o, e;
			case _e:
			case ye: return e = a | 32, e = Ui(30, n, t, e), e.elementType = ye, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ue:
						s = 10;
						break a;
					case le:
						s = 9;
						break a;
					case de:
						s = 11;
						break a;
					case me:
						s = 14;
						break a;
					case he:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ui(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ji(e, t, n, r) {
		return e = Ui(7, e, r, t), e.lanes = n, e;
	}
	function Yi(e, t, n) {
		return e = Ui(6, e, null, t), e.lanes = n, e;
	}
	function Xi(e) {
		var t = Ui(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Zi(e, t, n) {
		return t = Ui(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Qi = /* @__PURE__ */ new WeakMap();
	function $i(e, t) {
		if (typeof e == "object" && e) {
			var n = Qi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ge(t)
			}, Qi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ge(t)
		};
	}
	var ea = [], ta = 0, na = null, ra = 0, ia = [], aa = 0, oa = null, sa = 1, ca = "";
	function la(e, t) {
		ea[ta++] = ra, ea[ta++] = na, na = e, ra = t;
	}
	function ua(e, t, n) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, oa = e;
		var r = sa;
		e = ca;
		var i = 32 - lt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - lt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, sa = 1 << 32 - lt(t) + i | n << i | r, ca = a + e;
		} else sa = 1 << a | n << i | r, ca = e;
	}
	function da(e) {
		e.return !== null && (la(e, 1), ua(e, 1, 0));
	}
	function fa(e) {
		for (; e === na;) na = ea[--ta], ea[ta] = null, ra = ea[--ta], ea[ta] = null;
		for (; e === oa;) oa = ia[--aa], ia[aa] = null, ca = ia[--aa], ia[aa] = null, sa = ia[--aa], ia[aa] = null;
	}
	function pa(e, t) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, sa = t.id, ca = t.overflow, oa = e;
	}
	var k = null, A = null, j = !1, ma = null, ha = !1, ga = Error(i(519));
	function _a(e) {
		throw Ca($i(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ga;
	}
	function va(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Nt] = e, t[Pt] = r, n) {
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
				for (n = 0; n < zf.length; n++) Q(zf[n], t);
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
				Q("invalid", t), gn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), bn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ep(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = kn), t = !0) : t = !1, t || _a(e, !0);
	}
	function ya(e) {
		for (k = e.return; k;) switch (k.tag) {
			case 5:
			case 31:
			case 13:
				ha = !1;
				return;
			case 27:
			case 3:
				ha = !0;
				return;
			default: k = k.return;
		}
	}
	function ba(e) {
		if (e !== k) return !1;
		if (!j) return ya(e), j = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && A && _a(e), ya(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			A = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			A = dm(e);
		} else t === 27 ? (t = A, Sp(e.type) ? (e = um, um = null, A = e) : A = t) : A = k ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function xa() {
		A = k = null, j = !1;
	}
	function Sa() {
		var e = ma;
		return e !== null && (pd === null ? pd = e : pd.push.apply(pd, e), ma = null), e;
	}
	function Ca(e) {
		ma === null ? ma = [e] : ma.push(e);
	}
	var wa = ke(null), Ta = null, Ea = null;
	function Da(e, t, n) {
		D(wa, t._currentValue), t._currentValue = n;
	}
	function Oa(e) {
		e._currentValue = wa.current, Ae(wa);
	}
	function ka(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Aa(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ka(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ka(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ka(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function ja(e, t, n, r) {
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
					Qr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Pe.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && Aa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Ma(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Qr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Na(e) {
		Ta = e, Ea = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Pa(e) {
		return Ia(Ta, e);
	}
	function Fa(e, t) {
		return Ta === null && Na(e), Ia(e, t);
	}
	function Ia(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ea === null) {
			if (e === null) throw Error(i(308));
			Ea = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ea = Ea.next = t;
		return n;
	}
	var La = typeof AbortController < "u" ? AbortController : function() {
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
	}, Ra = t.unstable_scheduleCallback, za = t.unstable_NormalPriority, M = {
		$$typeof: ue,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ba() {
		return {
			controller: new La(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Va(e) {
		e.refCount--, e.refCount === 0 && Ra(za, function() {
			e.controller.abort();
		});
	}
	function Ha(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ua = null;
	function Wa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ga = null, Ka = 0, qa = 0, Ja = null;
	function Ya(e, t) {
		if (Ga === null) {
			var n = Ga = [];
			Ka = 0, qa = Pf(), Ja = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ka++, t.then(Xa, Xa), t;
	}
	function Xa() {
		if (--Ka === 0 && (Ua = null, Ga !== null)) {
			Ja !== null && (Ja.status = "fulfilled");
			var e = Ga;
			Ga = null, qa = 0, Ja = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Za(e, t) {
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
	var Qa = T.S;
	T.S = function(e, t) {
		if (gd = Ze(), typeof t == "object" && t && typeof t.then == "function" && Ya(e, t), Ua !== null) for (var n = bf; n !== null;) Ha(n, Ua), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = bf; r !== null;) Ha(r, n), r = r.next;
			if (qa !== 0) {
				r = Ua, r === null && (r = Ua = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Qa !== null && Qa(e, t);
	};
	var $a = ke(null);
	function eo() {
		var e = $a.current;
		return e === null ? G.pooledCache : e;
	}
	function to(e, t) {
		t === null ? D($a, $a.current) : D($a, t.pool);
	}
	function no() {
		var e = eo();
		return e === null ? null : {
			parent: M._currentValue,
			pool: e
		};
	}
	var ro = Error(i(460)), io = Error(i(474)), ao = Error(i(542)), oo = { then: function() {} };
	function so(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function co(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(kn, kn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, po(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(kn, kn);
				else {
					if (e = G, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, po(e), e;
				}
				throw uo = t, ro;
		}
	}
	function lo(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (uo = e, ro) : e;
		}
	}
	var uo = null;
	function fo() {
		if (uo === null) throw Error(i(459));
		var e = uo;
		return uo = null, e;
	}
	function po(e) {
		if (e === ro || e === ao) throw Error(i(483));
	}
	var mo = null, ho = 0;
	function go(e) {
		var t = ho;
		return ho += 1, mo === null && (mo = []), co(mo, e, t);
	}
	function _o(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function vo(e, t) {
		throw t.$$typeof === ie ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function yo(e) {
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
			return e = Gi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Yi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === w ? (e = d(e, t, n.props.children, r, n.key), _o(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === he && lo(i) === t.type) ? (t = a(t, n.props), _o(t, n), t.return = e, t) : (t = qi(n.type, n.key, n.props, null, e.mode, r), _o(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Zi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Ji(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Yi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ae: return n = qi(t.type, t.key, t.props, null, e.mode, n), _o(n, t), n.return = e, n;
					case oe: return t = Zi(t, e.mode, n), t.return = e, t;
					case he: return t = lo(t), f(e, t, n);
				}
				if (Te(t) || Se(t)) return t = Ji(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, go(t), n);
				if (t.$$typeof === ue) return f(e, Fa(e, t), n);
				vo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ae: return n.key === i ? l(e, t, n, r) : null;
					case oe: return n.key === i ? u(e, t, n, r) : null;
					case he: return n = lo(n), p(e, t, n, r);
				}
				if (Te(n) || Se(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, go(n), r);
				if (n.$$typeof === ue) return p(e, t, Fa(e, n), r);
				vo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ae: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case oe: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case he: return r = lo(r), m(e, t, n, r, i);
				}
				if (Te(r) || Se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, go(r), i);
				if (r.$$typeof === ue) return m(e, t, n, Fa(t, r), i);
				vo(t, r);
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
			if (h === s.length) return n(i, d), j && la(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return j && la(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), j && la(i, h), l;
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
			if (v.done) return n(a, h), j && la(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return j && la(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), j && la(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === w && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case ae:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === w) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), _o(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === he && lo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), _o(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === w ? (c = Ji(o.props.children, e.mode, c, o.key), _o(c, o), c.return = e, e = c) : (c = qi(o.type, o.key, o.props, null, e.mode, c), _o(c, o), c.return = e, e = c);
						}
						return s(e);
					case oe:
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
							c = Zi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case he: return o = lo(o), _(e, r, o, c);
				}
				if (Te(o)) return h(e, r, o, c);
				if (Se(o)) {
					if (l = Se(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, go(o), c);
				if (o.$$typeof === ue) return _(e, r, Fa(e, o), c);
				vo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Yi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ho = 0;
				var i = _(e, t, n, r);
				return mo = null, i;
			} catch (t) {
				if (t === ro || t === ao) throw t;
				var a = Ui(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var bo = yo(!0), xo = yo(!1), So = !1;
	function Co(e) {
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
	function wo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function To(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Eo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Bi(e), zi(e, null, n), t;
		}
		return Ii(e, r, t, n), Bi(e);
	}
	function Do(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Et(e, n);
		}
	}
	function Oo(e, t) {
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
	var ko = !1;
	function Ao() {
		if (ko) {
			var e = Ja;
			if (e !== null) throw e;
		}
	}
	function jo(e, t, n, r) {
		ko = !1;
		var i = e.updateQueue;
		So = !1;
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
				if (p ? (q & f) === f : (r & f) === f) {
					f !== 0 && f === qa && (ko = !0), u !== null && (u = u.next = {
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
								d = C({}, d, f);
								break a;
							case 2: So = !0;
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
	function Mo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function No(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Mo(n[e], t);
	}
	var Po = ke(null), Fo = ke(0);
	function Io(e, t) {
		e = od, D(Fo, e), D(Po, t), od = e | t.baseLanes;
	}
	function Lo() {
		D(Fo, od), D(Po, Po.current);
	}
	function Ro() {
		od = Fo.current, Ae(Po), Ae(Fo);
	}
	var zo = ke(null), Bo = null;
	function Vo(e) {
		var t = e.alternate;
		D(Ko, Ko.current & 1), D(zo, e), Bo === null && (t === null || Po.current !== null || t.memoizedState !== null) && (Bo = e);
	}
	function Ho(e) {
		D(Ko, Ko.current), D(zo, e), Bo === null && (Bo = e);
	}
	function Uo(e) {
		e.tag === 22 ? (D(Ko, Ko.current), D(zo, e), Bo === null && (Bo = e)) : Wo();
	}
	function Wo() {
		D(Ko, Ko.current), D(zo, zo.current);
	}
	function Go(e) {
		Ae(zo), Bo === e && (Bo = null), Ae(Ko);
	}
	var Ko = ke(0);
	function qo(e, t) {
		D(zo, zo.current), D(Ko, t);
	}
	function Jo(e) {
		Ae(Ko), Ae(zo), Bo === e && (Bo = null);
	}
	function Yo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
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
	var Xo = 0, N = null, P = null, F = null, Zo = !1, Qo = !1, $o = !1, es = 0, ts = 0, ns = null, rs = 0;
	function I() {
		throw Error(i(321));
	}
	function is(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Qr(e[n], t[n])) return !1;
		return !0;
	}
	function as(e, t, n, r, i, a) {
		return Xo = a, N = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? xc : Sc, $o = !1, a = n(r, i), $o = !1, Qo && (a = ss(t, n, r, i)), os(e), a;
	}
	function os(e) {
		T.H = bc;
		var t = P !== null && P.next !== null;
		if (Xo = 0, F = P = N = null, Zo = !1, ts = 0, ns = null, t) throw Error(i(300));
		e === null || R || (e = e.dependencies, e !== null && Ma(e) && (R = !0));
	}
	function ss(e, t, n, r) {
		N = e;
		var a = 0;
		do {
			if (Qo && (ns = null), ts = 0, Qo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, F = P = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			T.H = Cc, o = t(n, r);
		} while (Qo);
		return o;
	}
	function cs() {
		var e = T.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ms(t) : t, e = e.useState()[0], (P === null ? null : P.memoizedState) !== e && (N.flags |= 1024), t;
	}
	function ls() {
		var e = es !== 0;
		return es = 0, e;
	}
	function us(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ds(e) {
		if (Zo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Zo = !1;
		}
		Xo = 0, F = P = N = null, Qo = !1, ts = es = 0, ns = null;
	}
	function fs() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return F === null ? N.memoizedState = F = e : F = F.next = e, F;
	}
	function L() {
		if (P === null) {
			var e = N.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = P.next;
		var t = F === null ? N.memoizedState : F.next;
		if (t !== null) F = t, P = e;
		else {
			if (e === null) throw N.alternate === null ? Error(i(467)) : Error(i(310));
			P = e, e = {
				memoizedState: P.memoizedState,
				baseState: P.baseState,
				baseQueue: P.baseQueue,
				queue: P.queue,
				next: null
			}, F === null ? N.memoizedState = F = e : F = F.next = e;
		}
		return F;
	}
	function ps() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ms(e) {
		var t = ts;
		return ts += 1, ns === null && (ns = []), e = co(ns, e, t), t = N, (F === null ? t.memoizedState : F.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? xc : Sc), e;
	}
	function hs(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ms(e);
			if (e.$$typeof === be) return;
			if (e.$$typeof === ue) return Pa(e);
		}
		throw Error(i(438, String(e)));
	}
	function gs(e) {
		var t = null, n = N.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = N.alternate;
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
		}, n === null && (n = ps(), N.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ve;
		return t.index++, n;
	}
	function _s(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function vs(e) {
		return ys(L(), P, e);
	}
	function ys(e, t, n) {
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
				if (f === u.lane ? (Xo & f) === f : (q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === qa && (d = !0);
					else if ((Xo & p) === p) {
						u = u.next, p === qa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, N.lanes |= p, sd |= p;
					f = u.action, $o && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, N.lanes |= f, sd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Qr(o, e.memoizedState) && (R = !0, d && (n = Ja, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function bs(e) {
		var t = L(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Qr(o, t.memoizedState) || (R = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function xs(e, t, n) {
		var r = N, a = L(), o = j;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Qr((P || a).memoizedState, n);
		if (s && (a.memoizedState = n, R = !0), a = a.queue, Ks(ws.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || F !== null && !!(F.memoizedState.tag & 1), Vs(e ? 9 : 8, { destroy: void 0 }, Cs.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, G === null) throw Error(i(349));
			o || Xo & 127 || Ss(r, t, n);
		}
		return n;
	}
	function Ss(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = N.updateQueue, t === null ? (t = ps(), N.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Cs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Ts(t) && Es(e);
	}
	function ws(e, t, n) {
		return n(function() {
			Ts(t) && Es(e);
		});
	}
	function Ts(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Qr(e, n);
		} catch {
			return !0;
		}
	}
	function Es(e) {
		var t = Ri(e, 2);
		t !== null && Pd(t, e, 2);
	}
	function Ds(e) {
		var t = fs();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), $o) {
				ct(!0);
				try {
					n();
				} finally {
					ct(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: _s,
			lastRenderedState: e
		}, t;
	}
	function Os(e, t, n, r) {
		return e.baseState = n, ys(e, P, typeof r == "function" ? r : _s);
	}
	function ks(e, t, n, r, a) {
		if (_c(e)) throw Error(i(485));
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
			T.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, As(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function As(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = T.T, o = {};
			o.types = a === null ? null : a.types, T.T = o;
			try {
				var s = n(i, r), c = T.S;
				c !== null && c(o, s), js(e, t, s);
			} catch (n) {
				Ns(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), T.T = a;
			}
		} else try {
			a = n(i, r), js(e, t, a);
		} catch (n) {
			Ns(e, t, n);
		}
	}
	function js(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ms(e, t, n);
		}, function(n) {
			return Ns(e, t, n);
		}) : Ms(e, t, n);
	}
	function Ms(e, t, n) {
		t.status = "fulfilled", t.value = n, Ps(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, As(e, n)));
	}
	function Ns(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ps(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ps(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Fs(e, t) {
		return t;
	}
	function Is(e, t) {
		if (j) {
			var n = G.formState;
			if (n !== null) {
				a: {
					var r = N;
					if (j) {
						if (A) {
							b: {
								for (var i = A, a = ha; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								A = lm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						_a(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = fs(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Fs,
			lastRenderedState: t
		}, n.queue = r, n = mc.bind(null, N, r), r.dispatch = n, r = Ds(!1), a = gc.bind(null, N, !1, r.queue), r = fs(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ks.bind(null, N, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ls(e) {
		return Rs(L(), P, e);
	}
	function Rs(e, t, n) {
		if (t = ys(e, t, Fs)[0], e = vs(_s)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ms(t);
		} catch (e) {
			throw e === ro ? ao : e;
		}
		else r = t;
		t = L();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (N.flags |= 2048, Vs(9, { destroy: void 0 }, zs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function zs(e, t) {
		e.action = t;
	}
	function Bs(e) {
		var t = L(), n = P;
		if (n !== null) return Rs(t, n, e);
		L(), t = t.memoizedState, n = L();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Vs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = N.updateQueue, t === null && (t = ps(), N.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Hs() {
		return L().memoizedState;
	}
	function Us(e, t, n, r) {
		var i = fs();
		N.flags |= e, i.memoizedState = Vs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ws(e, t, n, r) {
		var i = L();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		P !== null && r !== null && is(r, P.memoizedState.deps) ? i.memoizedState = Vs(t, a, n, r) : (N.flags |= e, i.memoizedState = Vs(1 | t, a, n, r));
	}
	function Gs(e, t) {
		Us(8390656, 8, e, t);
	}
	function Ks(e, t) {
		Ws(2048, 8, e, t);
	}
	function qs(e) {
		N.flags |= 4;
		var t = N.updateQueue;
		if (t === null) t = ps(), N.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Js(e) {
		var t = L().memoizedState;
		return qs({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ys(e, t) {
		return Ws(4, 2, e, t);
	}
	function Xs(e, t) {
		return Ws(4, 4, e, t);
	}
	function Zs(e, t) {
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
	function Qs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ws(4, 4, Zs.bind(null, t, e), n);
	}
	function $s() {}
	function ec(e, t) {
		var n = L();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && is(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function tc(e, t) {
		var n = L();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && is(t, r[1])) return r[0];
		if (r = e(), $o) {
			ct(!0);
			try {
				e();
			} finally {
				ct(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function nc(e, t, n) {
		return n === void 0 || Xo & 1073741824 && !(q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Md(), N.lanes |= e, sd |= e, n);
	}
	function rc(e, t, n, r) {
		return Qr(n, t) ? n : Po.current === null ? !(Xo & 106) || Xo & 1073741824 && !(q & 261930) ? (R = !0, e.memoizedState = n) : (e = Md(), N.lanes |= e, sd |= e, t) : (e = nc(e, n, r), Qr(e, t) || (R = !0), e);
	}
	function ic(e, t, n, r, i) {
		var a = E.p;
		E.p = a !== 0 && 8 > a ? a : 8;
		var o = T.T, s = {};
		s.types = o === null ? null : o.types, T.T = s, gc(e, !1, t, n);
		try {
			var c = i(), l = T.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? hc(e, t, Za(c, r), jd(e)) : hc(e, t, r, jd(e));
		} catch (n) {
			hc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, jd());
		} finally {
			E.p = a, o !== null && s.types !== null && (o.types = s.types), T.T = o;
		}
	}
	function ac() {}
	function oc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = sc(e).queue;
		ic(e, a, t, Ee, n === null ? ac : function() {
			return cc(e), n(r);
		});
	}
	function sc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ee,
			baseState: Ee,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _s,
				lastRenderedState: Ee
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
				lastRenderedReducer: _s,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function cc(e) {
		var t = sc(e);
		t.next === null && (t = e.alternate.memoizedState), hc(e, t.next.queue, {}, jd());
	}
	function lc() {
		return Pa(sh);
	}
	function uc() {
		return L().memoizedState;
	}
	function dc() {
		return L().memoizedState;
	}
	function fc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = jd();
					e = To(n);
					var r = Eo(t, e, n);
					r !== null && (Pd(r, t, n), Do(r, t, n)), t = { cache: Ba() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function pc(e, t, n) {
		var r = jd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, _c(e) ? vc(t, n) : (n = Li(e, t, n, r), n !== null && (Pd(n, e, r), yc(n, t, r)));
	}
	function mc(e, t, n) {
		hc(e, t, n, jd());
	}
	function hc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (_c(e)) vc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Qr(s, o)) return Ii(e, t, i, 0), G === null && Fi(), !1;
			} catch {}
			if (n = Li(e, t, i, r), n !== null) return Pd(n, e, r), yc(n, t, r), !0;
		}
		return !1;
	}
	function gc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Pf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, _c(e)) {
			if (t) throw Error(i(479));
		} else t = Li(e, n, r, 2), t !== null && Pd(t, e, 2);
	}
	function _c(e) {
		var t = e.alternate;
		return e === N || t !== null && t === N;
	}
	function vc(e, t) {
		Qo = Zo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function yc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Et(e, n);
		}
	}
	var bc = {
		readContext: Pa,
		use: hs,
		useCallback: I,
		useContext: I,
		useEffect: I,
		useImperativeHandle: I,
		useLayoutEffect: I,
		useInsertionEffect: I,
		useMemo: I,
		useReducer: I,
		useRef: I,
		useState: I,
		useDebugValue: I,
		useDeferredValue: I,
		useTransition: I,
		useSyncExternalStore: I,
		useId: I,
		useHostTransitionStatus: I,
		useFormState: I,
		useActionState: I,
		useOptimistic: I,
		useMemoCache: I,
		useCacheRefresh: I,
		useEffectEvent: I
	}, xc = {
		readContext: Pa,
		use: hs,
		useCallback: function(e, t) {
			return fs().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Pa,
		useEffect: Gs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Us(4194308, 4, Zs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Us(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Us(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = fs();
			t = t === void 0 ? null : t;
			var r = e();
			if ($o) {
				ct(!0);
				try {
					e();
				} finally {
					ct(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = fs();
			if (n !== void 0) {
				var i = n(t);
				if ($o) {
					ct(!0);
					try {
						n(t);
					} finally {
						ct(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = pc.bind(null, N, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = fs();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ds(e);
			var t = e.queue, n = mc.bind(null, N, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			return nc(fs(), e, t);
		},
		useTransition: function() {
			var e = Ds(!1);
			return e = ic.bind(null, N, e.queue, !0, !1), fs().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = N, a = fs();
			if (j) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), G === null) throw Error(i(349));
				q & 127 || Ss(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Gs(ws.bind(null, r, o, e), [e]), r.flags |= 2048, Vs(9, { destroy: void 0 }, Cs.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = fs(), t = G.identifierPrefix;
			if (j) {
				var n = ca, r = sa;
				n = (r & ~(1 << 32 - lt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = es++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = rs++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: lc,
		useFormState: Is,
		useActionState: Is,
		useOptimistic: function(e) {
			var t = fs();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = gc.bind(null, N, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: gs,
		useCacheRefresh: function() {
			return fs().memoizedState = fc.bind(null, N);
		},
		useEffectEvent: function(e) {
			var t = fs(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Sc = {
		readContext: Pa,
		use: hs,
		useCallback: ec,
		useContext: Pa,
		useEffect: Ks,
		useImperativeHandle: Qs,
		useInsertionEffect: Ys,
		useLayoutEffect: Xs,
		useMemo: tc,
		useReducer: vs,
		useRef: Hs,
		useState: function() {
			return vs(_s);
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			return rc(L(), P.memoizedState, e, t);
		},
		useTransition: function() {
			var e = vs(_s)[0], t = L().memoizedState;
			return [typeof e == "boolean" ? e : ms(e), t];
		},
		useSyncExternalStore: xs,
		useId: uc,
		useHostTransitionStatus: lc,
		useFormState: Ls,
		useActionState: Ls,
		useOptimistic: function(e, t) {
			return Os(L(), P, e, t);
		},
		useMemoCache: gs,
		useCacheRefresh: dc,
		useEffectEvent: Js
	}, Cc = {
		readContext: Pa,
		use: hs,
		useCallback: ec,
		useContext: Pa,
		useEffect: Ks,
		useImperativeHandle: Qs,
		useInsertionEffect: Ys,
		useLayoutEffect: Xs,
		useMemo: tc,
		useReducer: bs,
		useRef: Hs,
		useState: function() {
			return bs(_s);
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			var n = L();
			return P === null ? nc(n, e, t) : rc(n, P.memoizedState, e, t);
		},
		useTransition: function() {
			var e = bs(_s)[0], t = L().memoizedState;
			return [typeof e == "boolean" ? e : ms(e), t];
		},
		useSyncExternalStore: xs,
		useId: uc,
		useHostTransitionStatus: lc,
		useFormState: Bs,
		useActionState: Bs,
		useOptimistic: function(e, t) {
			var n = L();
			return P === null ? (n.baseState = e, [e, n.queue.dispatch]) : Os(n, P, e, t);
		},
		useMemoCache: gs,
		useCacheRefresh: dc,
		useEffectEvent: Js
	};
	function wc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Tc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = To(r);
			i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Pd(t, e, r), Do(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = To(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Pd(t, e, r), Do(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = jd(), r = To(n);
			r.tag = 2, t != null && (r.callback = t), t = Eo(e, r, n), t !== null && (Pd(t, e, n), Do(t, e, n));
		}
	};
	function Ec(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, r) || !$r(i, a) : !0;
	}
	function Dc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Tc.enqueueReplaceState(t, t.state, null);
	}
	function Oc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = C({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function kc(e) {
		ji(e);
	}
	function Ac(e) {
		console.error(e);
	}
	function jc(e) {
		ji(e);
	}
	function Mc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Nc(e, t, n) {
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
	function Pc(e, t, n) {
		return n = To(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Mc(e, t);
		}, n;
	}
	function Fc(e) {
		return e = To(e), e.tag = 3, e;
	}
	function Ic(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Nc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Nc(t, n, r), typeof i != "function" && (yd === null ? yd = /* @__PURE__ */ new Set([this]) : yd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Lc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ja(t, n, a, !0), n = zo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Bo === null ? Kd() : n.alternate === null && Y === 0 && (Y = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), mf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), mf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return mf(e, r, a), Kd(), !1;
		}
		if (j) return t = zo.current, t === null ? (r !== ga && (t = Error(i(423), { cause: r }), Ca($i(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = $i(r, n), a = Pc(e.stateNode, r, a), Oo(e, a), Y !== 4 && (Y = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ga && (e = Error(i(422), { cause: r }), Ca($i(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = $i(o, n), fd === null ? fd = [o] : fd.push(o), Y !== 4 && (Y = 2), t === null) return !0;
		r = $i(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Pc(n.stateNode, r, e), Oo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (yd === null || !yd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Fc(a), Ic(a, e, n, r), Oo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Rc = Error(i(461)), R = !1;
	function z(e, t, n, r) {
		t.child = e === null ? xo(t, null, n, r) : bo(t, e.child, n, r);
	}
	function zc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Na(t), r = as(e, t, n, o, a, i), s = ls(), e !== null && !R ? (us(e, t, i), pl(e, t, i)) : (j && s && da(t), t.flags |= 1, z(e, t, r, i), t.child);
	}
	function Bc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Wi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Vc(e, t, a, r, i)) : (e = qi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ml(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? $r : n, n(o, r) && e.ref === t.ref) return pl(e, t, i);
		}
		return t.flags |= 1, e = Gi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Vc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if ($r(a, r) && e.ref === t.ref) {
				if (R = !1, t.pendingProps = r = a, ml(e, i)) e.flags & 131072 && (R = !0);
				else return t.lanes = e.lanes, pl(e, t, i);
			}
		}
		return Yc(e, t, n, r, i);
	}
	function Hc(e, t, n, r) {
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
				return Wc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && to(t, a === null ? null : a.cachePool), a === null ? Lo() : Io(t, a), Uo(t);
			else return r = t.lanes = 536870912, Wc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && to(t, null), Lo(), Wo()) : (to(t, a.cachePool), Io(t, a), Wo(), t.memoizedState = null);
		return z(e, t, i, n), t.child;
	}
	function Uc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Wc(e, t, n, r, i) {
		var a = eo();
		return a = a === null ? null : {
			parent: M._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && to(t, null), Lo(), Uo(t), e !== null && ja(e, t, r, !0), t.childLanes = i, null;
	}
	function Gc(e, t) {
		return t = il({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Kc(e, t, n) {
		return bo(t, e.child, null, n), e = Gc(t, t.pendingProps), e.flags |= 2, Go(t), t.memoizedState = null, e;
	}
	function qc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (j) {
				if (r.mode === "hidden") return e = Gc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Uc(null, e);
				if (Ho(t), (e = A) ? (e = am(e, ha), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, k = t, A = null)) : e = null, e === null) throw _a(t);
				return t.lanes = 536870912, null;
			}
			return Gc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Ho(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Kc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (R || ja(e, t, n, !1), a = (n & e.childLanes) !== 0, R || a) {
				if (Po.current === null) {
					if (r = G, r !== null && (s = Dt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ri(e, s), Pd(r, e, s), Rc;
					Kd();
				}
				t = Kc(e, t, n);
			} else e = o.treeContext, A = lm(s.nextSibling), k = t, j = !0, ma = null, ha = !1, e !== null && pa(t, e), t = Gc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Gi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Jc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Yc(e, t, n, r, i) {
		return Na(t), n = as(e, t, n, r, void 0, i), r = ls(), e !== null && !R ? (us(e, t, i), pl(e, t, i)) : (j && r && da(t), t.flags |= 1, z(e, t, n, i), t.child);
	}
	function Xc(e, t, n, r, i, a) {
		return Na(t), t.updateQueue = null, n = ss(t, r, n, i), os(e), r = ls(), e !== null && !R ? (us(e, t, a), pl(e, t, a)) : (j && r && da(t), t.flags |= 1, z(e, t, n, a), t.child);
	}
	function Zc(e, t, n, r, i) {
		if (Na(t), t.stateNode === null) {
			var a = Vi, o = n.contextType;
			typeof o == "object" && o && (a = Pa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Tc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Co(t), o = n.contextType, a.context = typeof o == "object" && o ? Pa(o) : Vi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (wc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Tc.enqueueReplaceState(a, a.state, null), jo(t, r, a, i), Ao(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Oc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Vi, typeof u == "object" && u && (o = Pa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Dc(t, a, r, o), So = !1;
			var f = t.memoizedState;
			a.state = f, jo(t, r, a, i), Ao(), l = t.memoizedState, s || f !== l || So ? (typeof d == "function" && (wc(t, n, d, r), l = t.memoizedState), (c = So || Ec(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, wo(e, t), o = t.memoizedProps, u = Oc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Vi, typeof l == "object" && l && (c = Pa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Dc(t, a, r, c), So = !1, f = t.memoizedState, a.state = f, jo(t, r, a, i), Ao();
			var p = t.memoizedState;
			o !== d || f !== p || So || e !== null && e.dependencies !== null && Ma(e.dependencies) ? (typeof s == "function" && (wc(t, n, s, r), p = t.memoizedState), (u = So || Ec(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ma(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Jc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = bo(t, e.child, null, i), t.child = bo(t, null, n, i)) : z(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = pl(e, t, i), e;
	}
	function Qc(e, t, n, r) {
		return xa(), t.flags |= 256, z(e, t, n, r), t.child;
	}
	var $c = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function el(e) {
		return {
			baseLanes: e,
			cachePool: no()
		};
	}
	function tl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ud), e;
	}
	function nl(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Ko.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (j) {
				if (i ? Vo(t) : Wo(), (e = A) ? (e = am(e, ha), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, k = t, A = null)) : e = null, e === null) throw _a(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Wo(), i = t.mode, a = il({
				mode: "hidden",
				children: a
			}, i), r = Ji(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = el(n), r.childLanes = tl(e, o, n), t.memoizedState = $c, Uc(null, r)) : (Vo(t), rl(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return ol(e, t, a, o, r, c, s, n);
		}
		return i ? (Wo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Gi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = Ji(i, a, n, null), i.flags |= 2) : i = Gi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Uc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = el(n) : (a = i.cachePool, a === null ? a = no() : (s = M._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = tl(e, o, n), t.memoizedState = $c, Uc(e.child, r)) : (Vo(t), n = e.child, e = n.sibling, n = Gi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function rl(e, t) {
		return t = il({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function il(e, t) {
		return e = Ui(22, e, null, t), e.lanes = 0, e;
	}
	function al(e, t, n) {
		return bo(t, e.child, null, n), e = rl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function ol(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Vo(t), t.flags &= -257, al(e, t, c)) : t.memoizedState === null ? (Wo(), o = a.fallback, s = t.mode, a = il({
			mode: "visible",
			children: a.children
		}, s), o = Ji(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, bo(t, e.child, null, c), a = t.child, a.memoizedState = el(c), a.childLanes = tl(e, r, c), t.memoizedState = $c, Uc(null, a)) : (Wo(), t.child = e.child, t.flags |= 128, null);
		if (Vo(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, Ca({
				value: a,
				source: null,
				stack: null
			})), al(e, t, c);
		}
		if (R || ja(e, t, c, !1), r = (c & e.childLanes) !== 0, R || r) {
			if (Po.current !== null) return al(e, t, c);
			if (r = G, r !== null && (a = Dt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ri(e, a), Pd(r, e, a), Rc;
			return om(o) || Kd(), al(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, A = lm(o.nextSibling), k = t, j = !0, ma = null, ha = !1, e !== null && pa(t, e), t = rl(t, a.children), t.flags |= 134221824, t);
	}
	function sl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ka(e.return, t, n);
	}
	function cl(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Yo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function ll(e, t, n, r, i, a) {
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
	function ul(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function dl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ko.current;
		if (t.flags & 128) return qo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, qo(t, o), i === "backwards" && e !== null ? (ul(e), z(e, t, r, n), ul(e)) : z(e, t, r, n), r = j ? ra : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && sl(e, n, t);
			else if (e.tag === 19) sl(e, n, t);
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
				n = cl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ul(t)), ll(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Yo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ll(t, !0, n, null, a, r);
				break;
			case "together":
				ll(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = cl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ll(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function fl(e, t, n) {
		var r = t.pendingProps;
		return Da(t, t.type, r.value), z(e, t, r.children, n), t.child;
	}
	function pl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), sd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ja(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Gi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Gi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ml(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ma(e)));
	}
	function hl(e, t, n) {
		switch (t.tag) {
			case 3:
				Fe(t, t.stateNode.containerInfo), Da(t, M, e.memoizedState.cache), xa();
				break;
			case 27:
			case 5:
				Le(t);
				break;
			case 4:
				Fe(t, t.stateNode.containerInfo);
				break;
			case 10:
				Da(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Ho(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Vo(t), t.flags |= 128, null;
					r = ja(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? nl(e, t, n) : (Vo(t), e = pl(e, t, n), e === null ? null : e.sibling);
				}
				Vo(t);
				break;
			case 19:
				if (t.flags & 128) return dl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ja(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return dl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), qo(t, Ko.current), r) break;
				return null;
			case 22: return t.lanes = 0, Hc(e, t, n, t.pendingProps);
			case 24: Da(t, M, e.memoizedState.cache);
		}
		return pl(e, t, n);
	}
	function gl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) R = !0;
			else {
				if (!ml(e, n) && !(t.flags & 128)) return R = !1, hl(e, t, n);
				R = !!(e.flags & 131072);
			}
		} else R = !1, j && t.flags & 1048576 && ua(t, ra, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = lo(t.elementType), t.type = e, typeof e == "function") Wi(e) ? (r = Oc(e, r), t.tag = 1, t = Zc(null, t, e, r, n)) : (t.tag = 0, t = Yc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === de) {
								t.tag = 11, t = zc(null, t, e, r, n);
								break a;
							}
							if (a === me) {
								t.tag = 14, t = Bc(null, t, e, r, n);
								break a;
							}
							if (a === ue) {
								t.tag = 10, t.type = e, t = fl(null, t, n);
								break a;
							}
						}
						throw t = we(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Yc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Oc(r, t.pendingProps), Zc(e, t, r, a, n);
			case 3:
				a: {
					if (Fe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, wo(e, t), jo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Da(t, M, r), r !== o.cache && Aa(t, [M], n, !0), Ao(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Qc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = $i(Error(i(424)), t), Ca(a), t = Qc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (A = lm(e.firstChild), k = t, j = !0, ma = null, ha = !0, n = xo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (xa(), r === a) {
							t = pl(e, t, n);
							break a;
						}
						z(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Jc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : j || (t.stateNode = fp(t.type, t.pendingProps, Ne.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Le(t), e === null && j && (r = t.stateNode = hm(t.type, t.pendingProps, Ne.current), k = t, ha = !0, a = A, Sp(t.type) ? (um = a, A = lm(r.firstChild)) : A = a), z(e, t, t.pendingProps.children, n), Jc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && j && ((a = r = A) && (r = rm(r, t.type, t.pendingProps, ha), r === null ? a = !1 : (t.stateNode = r, k = t, A = lm(r.firstChild), ha = !1, a = !0)), a || _a(t)), Le(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = as(e, t, cs, null, null, n), sh._currentValue = a), Jc(e, t), z(e, t, r, n), t.child;
			case 6: return e === null && j && ((e = n = A) && (n = im(n, t.pendingProps, ha), n === null ? e = !1 : (t.stateNode = n, k = t, A = null, e = !0)), e || _a(t)), null;
			case 13: return nl(e, t, n);
			case 4: return Fe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = bo(t, null, r, n) : z(e, t, r, n), t.child;
			case 11: return zc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Jc(e, t), z(e, t, r, n), t.child;
			case 8: return z(e, t, t.pendingProps.children, n), t.child;
			case 12: return z(e, t, t.pendingProps.children, n), t.child;
			case 10: return fl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Na(t), a = Pa(a), r = r(a), t.flags |= 1, z(e, t, r, n), t.child;
			case 14: return Bc(e, t, t.type, t.pendingProps, n);
			case 15: return Vc(e, t, t.type, t.pendingProps, n);
			case 19: return dl(e, t, n);
			case 31: return qc(e, t, n);
			case 22: return Hc(e, t, n, t.pendingProps);
			case 24: return Na(t), r = Pa(M), e === null ? (a = eo(), a === null && (a = G, o = Ba(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Co(t), Da(t, M, a)) : ((e.lanes & n) !== 0 && (wo(e, t), jo(t, null, null, n), Ao()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Da(t, M, r), r !== a.cache && Aa(t, [M], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Da(t, M, r))), z(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : j && da(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Jc(e, t), z(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function _l(e) {
		e.flags |= 4;
	}
	function vl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ud()) e.flags |= 8192;
				else throw uo = oo, io;
			}
		} else e.flags &= -16777217;
	}
	function yl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Ud()) e.flags |= 8192;
			else throw uo = oo, io;
		}
	}
	function bl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : xt(), e.lanes |= t, dd |= t);
	}
	function xl(e, t) {
		if (!j) switch (e.tailMode) {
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
	function B(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Sl(e, t, n) {
		var r = t.pendingProps;
		switch (fa(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return B(t), null;
			case 1: return B(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Oa(M), Ie(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ba(t) ? _l(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Sa())), B(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (_l(t), o === null ? (B(t), vl(t, a, null, r, n)) : (B(t), yl(t, o))) : o ? o === e.memoizedState ? (B(t), t.flags &= -16777217) : (_l(t), B(t), yl(t, o)) : (e = e.memoizedProps, e !== r && _l(t), B(t), vl(t, a, e, r, n)), null;
			case 27:
				if (Re(t), n = Ne.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return B(t), t.subtreeFlags &= -33554433, null;
					}
					e = je.current, ba(t) ? va(t, e) : (e = hm(a, r, n), t.stateNode = e, _l(t));
				}
				return B(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Re(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return B(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = je.current, ba(t)) va(t, o);
					else {
						var s = lp(Ne.current);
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
						o[Nt] = t, o[Pt] = r;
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
						a: switch (np(o, a, r), a) {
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
						r && _l(t);
					}
				}
				return B(t), t.subtreeFlags &= -33554433, vl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && _l(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Ne.current, ba(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = k, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Nt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ep(e.nodeValue, n)), e || _a(t, !0);
					} else e = lp(e).createTextNode(r), e[Nt] = t, t.stateNode = e;
				}
				return B(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ba(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Nt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						B(t), e = !1;
					} else n = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return B(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ba(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Nt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						B(t), a = !1;
					} else a = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
				}
				return Go(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), bl(t, t.updateQueue), B(t), null);
			case 4: return Ie(), e === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, B(t), null;
			case 10: return Oa(t.type), B(t), null;
			case 19:
				if (Jo(t), r = t.memoizedState, r === null) return B(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) xl(r, !1);
					else {
						if (Y !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Yo(e), o !== null) {
								for (t.flags |= 128, xl(r, !1), e = o.updateQueue, t.updateQueue = e, bl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ki(n, e), n = n.sibling;
								return qo(t, Ko.current & 1 | 2), j && la(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ze() > _d && (t.flags |= 128, a = !0, xl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Yo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, bl(t, e), xl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !j) return B(t), null;
						} else 2 * Ze() - r.renderingStartTime > _d && n !== 536870912 && (t.flags |= 128, a = !0, xl(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ze(), e.sibling = null, o = Ko.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || j ? qo(t, o) : (n = o, D(zo, t), D(Ko, n), Bo === null && (Bo = t)), j && la(t, r.treeForkCount), e;
				}
				return B(t), null;
			case 22:
			case 23: return Go(t), Ro(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (B(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : B(t), n = t.updateQueue, n !== null && bl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Ae($a), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Oa(M), B(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, B(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function Cl(e, t) {
		switch (fa(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Oa(M), Ie(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Re(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Go(t), t.alternate === null) throw Error(i(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Go(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Ie(), null;
			case 10: return Oa(t.type), null;
			case 22:
			case 23: return Go(t), Ro(), e !== null && Ae($a), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Oa(M), null;
			case 25: return null;
			default: return null;
		}
	}
	function wl(e, t) {
		switch (fa(t), t.tag) {
			case 3:
				Oa(M), Ie();
				break;
			case 26:
			case 27:
			case 5:
				Re(t);
				break;
			case 4:
				Ie();
				break;
			case 31:
				t.memoizedState !== null && Go(t);
				break;
			case 13:
				Go(t);
				break;
			case 19:
				Jo(t);
				break;
			case 10:
				Oa(t.type);
				break;
			case 22:
			case 23:
				Go(t), Ro(), e !== null && Ae($a);
				break;
			case 24: Oa(M);
		}
	}
	function Tl(e, t) {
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
	function El(e, t, n) {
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
	function Dl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				No(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function Ol(e, t, n) {
		n.props = Oc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function kl(e, t) {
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
						var i = e.stateNode, a = Oi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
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
	function Al(e, t) {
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
	function jl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Ml(e) {
		for (var t = e.return; t !== null && (Fl(t) && em(e.stateNode, t.stateNode), !Pl(t));) t = t.return;
	}
	function Nl(e) {
		for (var t = e.return; t !== null && (Fl(t) && tm(e.stateNode, t.stateNode), !Pl(t));) t = t.return;
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Fl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Il(e) {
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
	function Ll(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[Pt] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Rl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function zl(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Rl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Bl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = kn)), jl(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (jl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Bl(e, t, n, r), e = e.sibling; e !== null;) Bl(e, t, n, r), e = e.sibling;
	}
	function Vl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), jl(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (jl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Vl(e, t, n, r), e = e.sibling; e !== null;) Vl(e, t, n, r), e = e.sibling;
	}
	function Hl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[Nt] = e, t[Pt] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var Ul = !1, Wl = null;
	function Gl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Ul = !0);
	}
	var Kl = null;
	function ql() {
		var e = Kl;
		return Kl = null, e;
	}
	var Jl = 0;
	function Yl(e, t, n, r, i) {
		return Jl = 0, Xl(e.child, t, n, r, i);
	}
	function Xl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Ul = !0, Tp(o, Jl === 0 ? t : t + "_" + Jl, n), Jl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Xl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Zl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Zl(e.child, t), e = e.sibling;
	}
	function Ql(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Ql(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Ai(t.default, t.share), t !== "none" && (Yl(e, n, t, null, !1) || Zl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function $l(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Oi(r, n), a = Ai(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Ql(e) : Yl(e, i, a, null, !1) ? (Ql(e), n.paired || t || Nd(e, r.onEnter)) : Zl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) $l(e, t), e = e.sibling;
		else Ql(e);
	}
	function eu(e) {
		if (Wl !== null && Wl.size !== 0) {
			var t = Wl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Ai(n.default, n.share);
								if (a !== "none" && (Yl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Nd(e, n.onShare)) : Zl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					eu(e);
				}
				e = e.sibling;
			}
		}
	}
	function tu(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Oi(t, e.stateNode), r = Wl === null ? void 0 : Wl.get(n), i = Ai(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Yl(e, n, i, null, !1) ? r === void 0 ? Nd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Wl.delete(n), Nd(e, t.onShare)) : Zl(e.child, !1)), Wl !== null && eu(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tu(e), e = e.sibling;
		else Wl !== null && eu(e);
	}
	function nu(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Oi(t, e.stateNode);
				t = Ai(t.default, t.update), e.flags &= -5, t !== "none" && Yl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && nu(e);
			e = e.sibling;
		}
	}
	function ru(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Zl(e.child, !1));
				}
				ru(e);
			}
			e = e.sibling;
		}
	}
	function iu(e) {
		if (e.tag === 30) e.stateNode.paired = null, Zl(e.child, !1), ru(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) iu(e), e = e.sibling;
		else ru(e);
	}
	function au(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Zl(e.child, !1) : e.subtreeFlags & 33554432 && au(e), e = e.sibling;
	}
	function ou(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Jl < a.length) {
					var l = a[Jl], u = Op(c);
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
				e.flags & 4 && Tp(c, Jl === 0 ? n : n + "_" + Jl, i), s && e.flags & 4 || (Kl === null && (Kl = []), Kl.push(c, Jl === 0 ? r : r + "_" + Jl, t.memoizedProps)), Jl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ou(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function su(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Oi(n, r), a = Ai(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Jl = 0, i = ou(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Nd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && su(e, t);
			e = e.sibling;
		}
	}
	var V = !1, H = !1, cu = !1, lu = !1, uu = typeof WeakSet == "function" ? WeakSet : Set, du = null, fu = !1, pu = !1, mu = !1, hu = !1;
	function gu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = ii(e), ai(e)) {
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
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, du = t, t = n ? 9270 : 1024; du !== null;) {
			if (e = du, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && tu(r[a]);
			if (e.alternate === null && e.flags & 2) n && Gl(e), _u(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && tu(r), _u(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Gl(e), _u(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, du = r) : (n && nu(e), _u(n));
			}
		}
		Wl = null;
	}
	function _u(e) {
		for (; du !== null;) {
			var t = du, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Oc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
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
					n && r !== null && (n = Oi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Ai(a.default, a.update), a !== "none" && Yl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, du = r;
				break;
			}
			du = t.return;
		}
	}
	function vu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Lu(e, n), r & 4 && Tl(5, n);
				break;
			case 1:
				if (Lu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Oc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Dl(n), r & 512 && kl(n, n.return);
				break;
			case 3:
				if (Lu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						No(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Hl(n);
			case 26:
			case 5:
				Lu(e, n), t === null && r & 4 && Il(n), r & 512 && kl(n, n.return);
				break;
			case 12:
				Lu(e, n);
				break;
			case 31:
				Lu(e, n), r & 4 && Eu(e, n);
				break;
			case 13:
				Lu(e, n), r & 4 && Du(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = _f.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || V, !r) {
					var a = t !== null && t.memoizedState !== null || H;
					t = V, i = H, V = r, (H = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), zu(e, n, r)) : Lu(e, n), V = t, H = i;
				}
				break;
			case 30:
				Lu(e, n), r & 512 && kl(n, n.return);
				break;
			case 7: r & 512 && kl(n, n.return);
			default: Lu(e, n);
		}
	}
	function yu(e, t) {
		for (e = e.child; e !== null;) bu(e, t), e = e.sibling;
	}
	function bu(e, t) {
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
				xu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, O = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && yu(e, t);
				break;
			default: yu(e, t);
		}
	}
	function xu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						bu(n, r);
						break a;
					case 22:
						n.memoizedState === null && xu(n, r);
						break a;
					default: xu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function Su(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Su(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ht(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var U = null, Cu = !1;
	function wu(e, t, n) {
		for (n = n.child; n !== null;) Tu(e, t, n), n = n.sibling;
	}
	function Tu(e, t, n) {
		if (st && typeof st.onCommitFiberUnmount == "function") try {
			st.onCommitFiberUnmount(ot, n);
		} catch {}
		switch (n.tag) {
			case 26:
				H || Al(n, t), wu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !H && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				H || Al(n, t), Nl(n);
				var r = U, i = Cu;
				Sp(n.type) && (U = n.stateNode, Cu = !1), wu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), U = r, Cu = i;
				break;
			case 5: H || Al(n, t), Nl(n);
			case 6:
				if (n.tag === 6 && Nl(n), r = U, i = Cu, U = null, wu(e, t, n), U = r, Cu = i, U !== null) {
					if (Cu) try {
						(U.nodeType === 9 ? U.body : U.nodeName === "HTML" ? U.ownerDocument.body : U).removeChild(n.stateNode), O = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						U.removeChild(n.stateNode), O = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				U !== null && (Cu ? (e = U, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(U, n.stateNode));
				break;
			case 4:
				r = U, i = Cu, U = n.stateNode.containerInfo, Cu = !0, wu(e, t, n), U = r, Cu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				El(2, n, t), H || El(4, n, t), wu(e, t, n);
				break;
			case 1:
				H || (Al(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Ol(n, t, r)), wu(e, t, n);
				break;
			case 21:
				wu(e, t, n);
				break;
			case 22:
				H = (r = H) || n.memoizedState !== null, wu(e, t, n), H = r;
				break;
			case 30:
				Al(n, t), wu(e, t, n);
				break;
			case 7:
				H || Al(n, t), wu(e, t, n);
				break;
			default: wu(e, t, n);
		}
	}
	function Eu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Du(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Ou(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new uu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new uu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ku(e, t) {
		var n = Ou(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = vf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Au(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							U = l.stateNode, Cu = !1;
							break a;
						}
						break;
					case 5:
						U = l.stateNode, Cu = !1;
						break a;
					case 3:
					case 4:
						U = l.stateNode.containerInfo, Cu = !0;
						break a;
				}
				l = l.return;
			}
			if (U === null) throw Error(i(160));
			Tu(s, c, o), U = null, Cu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Mu(t, e, n), t = t.sibling;
	}
	var ju = null;
	function Mu(e, t, n) {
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
				Au(t, e, n), Nu(e), a & 4 && (El(3, e, e.return), Tl(3, e), El(5, e, e.return));
				break;
			case 1:
				Au(t, e, n), Nu(e), a & 512 && (H || r === null || Al(r, r.return)), a & 64 && V && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = ju, Au(t, e, n), Nu(e), a & 512 && (H || r === null || Al(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (V) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Bt] || r[Nt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[Nt] = e, qt(r), t = r;
												break a;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Nt] = e, qt(r), t = r;
									}
									e.stateNode = t;
								}
							} else V || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Ll(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || H || t.parentNode.removeChild(t)) : a.count--, n === null ? V || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Au(t, e, n), Nu(e), a & 512 && (H || r === null || Al(r, r.return)), r !== null && a & 4 && Ll(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = cu, cu = !1, Au(t, e, n), cu = o, Nu(e), a & 512 && (H || r === null || Al(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						xn(t, ""), O = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Ll(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (lu = !0);
				break;
			case 6:
				if (Au(t, e, n), Nu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, O = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (O = !1, Wm = null, o = ju, ju = bm(t.containerInfo), Au(t, e, n), ju = o, Nu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				lu && (lu = !1, Pu(e)), O = !1;
				break;
			case 4:
				a = cu, cu = V, r = rn(), o = ju, ju = bm(e.stateNode.containerInfo), Au(t, e, n), Nu(e), ju = o, O && pu && (mu = !0), O = r, cu = a;
				break;
			case 12:
				Au(t, e, n), Nu(e);
				break;
			case 31:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 13:
				Au(t, e, n), Nu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (hd = Ze()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = V, l = H, u = cu;
				V = c || o, cu = u || o, H = l || s, Au(t, e, n), H = l, cu = u, V = c, Nu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || V || H || (t = s || H, n = V, r = H, V = o || V, H = t, Ru(e, 2), V = n, H = r), !o && cu || yu(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ku(e, n))));
				break;
			case 19:
				Au(t, e, n), Nu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ku(e, t)));
				break;
			case 30:
				a & 512 && (H || r === null || Al(r, r.return)), a = rn(), o = pu, s = (n & 335544064) === n, c = e.memoizedProps, pu = s && Ai(c.default, c.update) !== "none", Au(t, e, n), Nu(e), s && r !== null && O && (e.flags |= 4), pu = o, O = a;
				break;
			case 21: break;
			case 7: a & 512 && (H || r === null || Al(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Au(t, e, n), Nu(e);
		}
	}
	function Nu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Rl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Fl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Pl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Vl(e, zl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (xn(l, ""), n.flags &= -33), Vl(e, zl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Bl(e, zl(e), u, s);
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
	function Pu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Pu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Iu(t, e), t = t.sibling;
		else su(t, !1);
	}
	function Iu(e, t) {
		var n = e.alternate;
		if (n === null) $l(e, !1);
		else switch (e.tag) {
			case 3:
				if (hu = fu = !1, ql(), Fu(t, e), !fu && !mu) {
					if (e = Kl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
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
					})), hu = !0;
				}
				Kl = null;
				break;
			case 5:
				Fu(t, e);
				break;
			case 4:
				r = fu, fu = !1, Fu(t, e), fu && (mu = !0), fu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Fu(t, e) : $l(e, !1));
				break;
			case 30:
				r = fu, i = ql(), fu = !1, Fu(t, e), fu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Oi(a, o), o = Oi(n.memoizedProps, o);
				var s = Ai(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Jl = 0, t = ou(e, n, t, o, s, a, !0), Jl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Nd(e, e.memoizedProps.onUpdate), Kl = i) : i !== null && (i.push.apply(i, Kl), Kl = i), fu = e.flags & 32 ? !0 : r;
				break;
			default: Fu(t, e);
		}
	}
	function Lu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) vu(e, t.alternate, t), t = t.sibling;
	}
	function Ru(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					El(4, n, n.return), Ru(n, r);
					break;
				case 1:
					Al(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Ol(n, n.return, i), Ru(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Al(n, n.return), n.tag !== 5 && n.tag !== 27 || Nl(n), Ru(n, r);
					break;
				case 6:
					Nl(n);
					break;
				case 26:
					Al(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || H || i.parentNode.removeChild(i), Ru(n, r);
					break;
				case 22:
					n.memoizedState === null && Ru(n, r);
					break;
				case 30:
					Al(n, n.return), Ru(n, r);
					break;
				case 7: Al(n, n.return);
				default: Ru(n, r);
			}
			e = e.sibling;
		}
	}
	function zu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					zu(i, a, n), Tl(4, a);
					break;
				case 1:
					if (zu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Mo(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Dl(a), kl(a, a.return);
					break;
				case 27: n & 2 && Hl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ml(a), zu(i, a, n), s && r === null && o & 4 && Il(a), kl(a, a.return);
					break;
				case 6:
					Ml(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || V || Km(bm(c.ownerDocument), a.type, c), zu(i, a, n), s && r === null && o & 4 && Il(a), kl(a, a.return);
					break;
				case 12:
					zu(i, a, n);
					break;
				case 31:
					zu(i, a, n), s && o & 4 && Eu(i, a);
					break;
				case 13:
					zu(i, a, n), s && o & 4 && Du(i, a);
					break;
				case 22:
					a.memoizedState === null && zu(i, a, n), kl(a, a.return);
					break;
				case 30:
					zu(i, a, n), kl(a, a.return);
					break;
				case 7: kl(a, a.return);
				default: zu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Bu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Va(n));
	}
	function Vu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Va(e));
	}
	function Hu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Uu(e, t, n, r), t = t.sibling;
		else i && au(t);
	}
	function Uu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && iu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Hu(e, t, n, r), a & 2048 && Tl(9, t);
				break;
			case 1:
				Hu(e, t, n, r);
				break;
			case 3:
				Hu(e, t, n, r), i && hu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Va(a)));
				break;
			case 12:
				if (a & 2048) {
					Hu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Hu(e, t, n, r);
				break;
			case 31:
				Hu(e, t, n, r);
				break;
			case 13:
				Hu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && iu(t), o._visibility & 2 ? Hu(e, t, n, r) : (o._visibility |= 2, Wu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && iu(s), o._visibility & 2 ? Hu(e, t, n, r) : Gu(e, t)), a & 2048 && Bu(s, t);
				break;
			case 24:
				Hu(e, t, n, r), a & 2048 && Vu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Zl(a.child, !0), Zl(t.child, !0))), Hu(e, t, n, r);
				break;
			default: Hu(e, t, n, r);
		}
	}
	function Wu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Wu(a, o, s, c, i), Tl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Wu(a, o, s, c, i)) : u._visibility & 2 ? Wu(a, o, s, c, i) : Gu(a, o), i && l & 2048 && Bu(o.alternate, o);
					break;
				case 24:
					Wu(a, o, s, c, i), i && l & 2048 && Vu(o.alternate, o);
					break;
				default: Wu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Gu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Gu(n, r), i & 2048 && Bu(r.alternate, r);
					break;
				case 24:
					Gu(n, r), i & 2048 && Vu(r.alternate, r);
					break;
				default: Gu(n, r);
			}
			t = t.sibling;
		}
	}
	var Ku = 8192;
	function qu(e, t, n) {
		if (e.subtreeFlags & Ku) for (e = e.child; e !== null;) Ju(e, t, n), e = e.sibling;
	}
	function Ju(e, t, n) {
		switch (e.tag) {
			case 26:
				qu(e, t, n), e.flags & Ku && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, ju, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				qu(e, t, n), e.flags & Ku && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = ju;
				ju = bm(e.stateNode.containerInfo), qu(e, t, n), ju = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ku, Ku = 16777216, qu(e, t, n), Ku = r) : qu(e, t, n));
				break;
			case 30:
				if ((e.flags & Ku) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Wl === null && (Wl = /* @__PURE__ */ new Map()), Wl.set(r, i);
				}
				qu(e, t, n);
				break;
			default: qu(e, t, n);
		}
	}
	function Yu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				du = r, $u(r, e);
			}
			Yu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Zu(e), e = e.sibling;
	}
	function Zu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Xu(e), e.flags & 2048 && El(9, e, e.return);
				break;
			case 3:
				Xu(e);
				break;
			case 12:
				Xu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Qu(e)) : Xu(e);
				break;
			default: Xu(e);
		}
	}
	function Qu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				du = r, $u(r, e);
			}
			Yu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					El(8, t, t.return), Qu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Qu(t));
					break;
				default: Qu(t);
			}
			e = e.sibling;
		}
	}
	function $u(e, t) {
		for (; du !== null;) {
			var n = du;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					El(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Va(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, du = r;
			else a: for (n = e; du !== null;) {
				r = du;
				var i = r.sibling, a = r.return;
				if (Su(r), r === n) {
					du = null;
					break a;
				}
				if (i !== null) {
					i.return = a, du = i;
					break a;
				}
				du = a;
			}
		}
	}
	var ed = {
		getCacheForType: function(e) {
			var t = Pa(M), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Pa(M).controller.signal;
		}
	}, td = typeof WeakMap == "function" ? WeakMap : Map, W = 0, G = null, K = null, q = 0, J = 0, nd = null, rd = !1, id = !1, ad = !1, od = 0, Y = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = null, pd = null, md = !1, hd = 0, gd = 0, _d = Infinity, vd = null, yd = null, X = 0, bd = null, xd = null, Sd = 0, Cd = 0, wd = null, Td = null, Ed = null, Dd = null, Od = null, kd = 0, Ad = null;
	function jd() {
		return W & 2 && q !== 0 ? q & -q : T.T === null ? At() : Pf();
	}
	function Md() {
		if (ud === 0) {
			if (!(q & 536870912) || j) {
				var e = mt;
				mt <<= 1, !(mt & 3932160) && (mt = 262144), ud = e;
			} else ud = 536870912;
		}
		return e = zo.current, e !== null && (e.flags |= 32), ud;
	}
	function Nd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(Oi(e.memoizedProps, n))), Dd === null && (Dd = []), Dd.push(t.bind(null, r));
		}
	}
	function Pd(e, t, n) {
		(e === G && (J === 2 || J === 9) || e.cancelPendingCommit !== null) && (Vd(e, 0), Rd(e, q, ud, !1)), Ct(e, n), W & 2 && e === G || (e === G && (!(W & 2) && (cd |= n), Y === 4 && Rd(e, q, ud, !1)), Ef(e));
	}
	function Fd(e, t, n) {
		if (W & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || vt(e, t), a = r ? Yd(e, t) : qd(e, t, !0), o = r;
		do {
			if (a === 0) {
				id && !r && Rd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Ld(n)) a = qd(e, t, !1), o = !1;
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
							if (l && (Vd(c, s).flags |= 256), s = qd(c, s, !1), s !== 2 && s !== 6) {
								if (ad && !l) {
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
					Vd(e, 0), Rd(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Rd(r, t, ud, !rd);
							break a;
						case 2:
							pd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = hd + 300 - Ze(), 10 < a)) {
						if (Rd(r, t, ud, !rd), _t(r, 0, !0) !== 0) break a;
						Sd = t, r.timeoutHandle = gp(Id.bind(null, r, n, pd, vd, md, t, ud, cd, dd, rd, o, "Throttled", -0, 0), a);
						break a;
					}
					Id(r, n, pd, vd, md, t, ud, cd, dd, rd, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Ef(e);
	}
	function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: kn
		}, Wl = null, Ju(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? hd - Ze() : (a & 4194048) === a ? gd - Ze() : 0, m = eh(d, m), m !== null) ? (Sd = a, e.cancelPendingCommit = m(nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Rd(e, a, o, !l)) : nf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Ld(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Qr(a(), i)) return !1;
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
	function Rd(e, t, n, r) {
		t = yt(e, t), t &= ~ld, t &= ~cd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - lt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Tt(e, n, t);
	}
	function zd() {
		return W & 6 ? !0 : (Df(0, !1), !1);
	}
	function Bd() {
		if (K !== null) {
			if (J === 0) var e = K.return;
			else e = K, Ea = Ta = null, ds(e), mo = null, ho = 0, e = K;
			for (; e !== null;) wl(e.alternate, e), e = e.return;
			K = null;
		}
	}
	function Vd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Sd = 0, Bd(), G = e, K = n = Gi(e.current, null), q = t, J = 0, nd = null, rd = !1, id = vt(e, t), ad = !1, dd = ud = ld = cd = sd = Y = 0, pd = fd = null, md = !1, od = yt(e, t), Fi(), n;
	}
	function Hd(e, t) {
		N = null, T.H = bc, t === ro || t === ao ? (t = fo(), J = 3) : t === io ? (t = fo(), J = 4) : J = t === Rc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, nd = t, K === null && (Y = 1, Mc(e, $i(t, e.current)));
	}
	function Ud() {
		var e = zo.current;
		return e === null ? !0 : (q & 4194048) === q ? Bo === null : (q & 62914560) === q || q & 536870912 ? e === Bo : !1;
	}
	function Wd() {
		var e = T.H;
		return T.H = bc, e === null ? bc : e;
	}
	function Gd() {
		var e = T.A;
		return T.A = ed, e;
	}
	function Kd() {
		Y = 4, rd || (q & 4194048) !== q && zo.current !== null || (id = !0), !(sd & 134217727) && !(cd & 134217727) || G === null || Rd(G, q, ud, !1);
	}
	function qd(e, t, n) {
		var r = W;
		W |= 2;
		var i = Wd(), a = Gd();
		(G !== e || q !== t) && (vd = null, Vd(e, t)), t = !1;
		var o = Y;
		a: do
			try {
				if (J !== 0 && K !== null) {
					var s = K, c = nd;
					switch (J) {
						case 8:
							Bd(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							zo.current === null && (t = !0);
							var l = J;
							if (J = 0, nd = null, $d(e, s, c, l), n && id) {
								o = 0;
								break a;
							}
							break;
						default: l = J, J = 0, nd = null, $d(e, s, c, l);
					}
				}
				Jd(), o = Y;
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Ea = Ta = null, W = r, T.H = i, T.A = a, K === null && (G = null, q = 0, Fi()), o;
	}
	function Jd() {
		for (; K !== null;) Zd(K);
	}
	function Yd(e, t) {
		var n = W;
		W |= 2;
		var r = Wd(), a = Gd();
		G !== e || q !== t ? (vd = null, _d = Ze() + 500, Vd(e, t)) : id = vt(e, t);
		a: do
			try {
				if (J !== 0 && K !== null) {
					t = K;
					var o = nd;
					b: switch (J) {
						case 1:
							J = 0, nd = null, $d(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (so(o)) {
								J = 0, nd = null, Qd(t);
								break;
							}
							t = function() {
								J !== 2 && J !== 9 || G !== e || (J = 7), Ef(e);
							}, o.then(t, t);
							break a;
						case 3:
							J = 7;
							break a;
						case 4:
							J = 5;
							break a;
						case 7:
							so(o) ? (J = 0, nd = null, Qd(t)) : (J = 0, nd = null, $d(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (K.tag) {
								case 26: s = K.memoizedState;
								case 5:
								case 27:
									var c = K;
									if (s ? Ym(s) : c.stateNode.complete) {
										J = 0, nd = null;
										var l = c.sibling;
										if (l !== null) K = l;
										else {
											var u = c.return;
											u === null ? K = null : (K = u, ef(u));
										}
										break b;
									}
							}
							J = 0, nd = null, $d(e, t, o, 5);
							break;
						case 6:
							J = 0, nd = null, $d(e, t, o, 6);
							break;
						case 8:
							Bd(), Y = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Xd();
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return Ea = Ta = null, T.H = r, T.A = a, W = n, K === null ? (G = null, q = 0, Fi(), Y) : 0;
	}
	function Xd() {
		for (; K !== null && !Ye();) Zd(K);
	}
	function Zd(e) {
		var t = gl(e.alternate, e, od);
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : K = t;
	}
	function Qd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Xc(n, t, t.pendingProps, t.type, void 0, q);
				break;
			case 11:
				t = Xc(n, t, t.pendingProps, t.type.render, t.ref, q);
				break;
			case 5:
				ds(t);
				var r = t;
				r === k && (j ? (ya(r), r.tag === 5 && r.stateNode != null && (A = r.stateNode)) : (ya(r), j = !0));
			default: wl(n, t), t = K = Ki(t, od), t = gl(n, t, od);
		}
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : K = t;
	}
	function $d(e, t, n, r) {
		Ea = Ta = null, ds(t), mo = null, ho = 0;
		var i = t.return;
		try {
			if (Lc(e, i, t, n, q)) {
				Y = 1, Mc(e, $i(n, e.current)), K = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw K = i, t;
			Y = 1, Mc(e, $i(n, e.current)), K = null;
			return;
		}
		t.flags & 32768 ? (j || r === 1 ? e = !0 : id || q & 536870912 ? e = !1 : (rd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = zo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), tf(t, e)) : ef(t);
	}
	function ef(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				tf(t, rd);
				return;
			}
			e = t.return;
			var n = Sl(t.alternate, t, od);
			if (n !== null) {
				K = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				K = t;
				return;
			}
			K = t = e;
		} while (t !== null);
		Y === 0 && (Y = 5);
	}
	function tf(e, t) {
		do {
			var n = Cl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, K = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				K = e;
				return;
			}
			K = e = n;
		} while (e !== null);
		Y = 6, K = null;
	}
	function nf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			df();
		while (X !== 0);
		if (W & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === G && (K = G = null, q = 0), xd = t, bd = e, Sd = n, wd = a, Td = r, rf(e, t, n, s, c, l, f);
		}
	}
	function rf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Cd = s, s |= Pi, wt(e, n, s, r, i, a), Dd = null, (n & 335544064) === n ? (Od = Wa(e), r = 10262) : (Od = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yf(tt, function() {
			return ff(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Ul = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = T.T, T.T = null, i = E.p, E.p = 2, a = W, W |= 4;
			try {
				gu(e, t, n);
			} finally {
				W = a, E.p = i, T.T = r;
			}
		}
		X = 1, Ul ? Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null) : (sf(), cf(), lf());
	}
	function af(e) {
		if (X !== 0) {
			var t = bd.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function of() {
		X === 3 && (X = 0, Iu(xd, bd), X = 4);
	}
	function sf() {
		if (X === 1) {
			X = 0;
			var e = bd, t = xd, n = Sd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = T.T, T.T = null;
				var i = E.p;
				E.p = 2;
				var a = W;
				W |= 4;
				try {
					pu = mu = !1, Mu(t, e, n), n = cp;
					var o = ii(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ri(s.ownerDocument.documentElement, s)) {
						if (c !== null && ai(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ni(s, h), v = ni(s, g);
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
					gh = !!sp, cp = sp = null;
				} finally {
					W = a, E.p = i, T.T = r;
				}
			}
			e.current = t, X = 2;
		}
	}
	function cf() {
		if (X === 2) {
			X = 0;
			var e = bd, t = xd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = W;
				W |= 4;
				try {
					vu(e, t.alternate, t);
				} finally {
					W = i, E.p = r, T.T = n;
				}
			}
			X = 3;
		}
	}
	function lf() {
		if (X === 4 || X === 3) {
			X = 0;
			var e = Ed;
			Ed = null, Xe();
			var t = bd, n = xd, r = Sd, i = Td, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? X = 5 : (X = 0, xd = bd = null, uf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (yd = null), kt(r), n = n.stateNode, st && typeof st.onCommitFiberRoot == "function") try {
				st.onCommitFiberRoot(ot, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = T.T, a = E.p, E.p = 2, T.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					T.T = n, E.p = a;
				}
			}
			if (i = Dd, o = Od, Od = null, i !== null && (Dd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Sd & 3 && df(), Ef(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ad ? kd++ : (kd = 0, Ad = t) : (kd = 0, Ad = null), Df(0, !1);
		}
	}
	function uf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Va(t)));
	}
	function df() {
		return Ed !== null && (Ed.skipTransition(), Ed = null), sf(), cf(), lf(), ff();
	}
	function ff() {
		if (X !== 5) return !1;
		var e = bd, t = Cd;
		Cd = 0;
		var n = kt(Sd), r = T.T, a = E.p;
		try {
			E.p = 32 > n ? 32 : n, T.T = null, n = wd, wd = null;
			var o = bd, s = Sd;
			if (X = 0, xd = bd = null, Sd = 0, W & 6) throw Error(i(331));
			var c = W;
			if (W |= 4, Zu(o.current), Uu(o, o.current, s, n), W = c, Df(0, !1), st && typeof st.onPostCommitFiberRoot == "function") try {
				st.onPostCommitFiberRoot(ot, o);
			} catch {}
			return !0;
		} finally {
			E.p = a, T.T = r, uf(e, t);
		}
	}
	function pf(e, t, n) {
		t = $i(n, t), t = Pc(e.stateNode, t, 2), e = Eo(e, t, 2), e !== null && (Ct(e, 2), Ef(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) pf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				pf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yd === null || !yd.has(r))) {
					e = $i(n, e), n = Fc(2), r = Eo(t, n, 2), r !== null && (Ic(n, r, t, e), Ct(r, 2), Ef(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new td();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (ad = !0, i.add(n), e = hf.bind(null, e, t, n), t.then(e, e));
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, G === e && (q & n) === n && (Y === 4 || Y === 3 && (q & 62914560) === q && 300 > Ze() - hd ? W & 2 ? ld |= n : Vd(e, 0) : ld |= n, dd === q && (dd = 0)), Ef(e);
	}
	function gf(e, t) {
		t === 0 && (t = xt()), e = Ri(e, t), e !== null && (Ct(e, t), Ef(e));
	}
	function _f(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), gf(e, n);
	}
	function vf(e, t) {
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
		r !== null && r.delete(t), gf(e, n);
	}
	function yf(e, t) {
		return qe(e, t);
	}
	var bf = null, xf = null, Sf = !1, Cf = !1, wf = !1, Tf = 0;
	function Ef(e) {
		e !== xf && e.next === null && (xf === null ? bf = xf = e : xf = xf.next = e), Cf = !0, Sf || (Sf = !0, Nf());
	}
	function Df(e, t) {
		if (!wf && Cf) {
			wf = !0;
			do
				for (var n = !1, r = bf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - lt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Mf(r, a));
						} else a = q, a = _t(r, r === G ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || vt(r, a) || (n = !0, Mf(r, a));
					}
					r = r.next;
				}
			while (n);
			wf = !1;
		}
	}
	function Of() {
		kf();
	}
	function kf() {
		Cf = Sf = !1;
		var e = 0;
		Tf !== 0 && hp() && (e = Tf);
		for (var t = Ze(), n = null, r = bf; r !== null;) {
			var i = r.next, a = Af(r, t);
			a === 0 ? (r.next = null, n === null ? bf = i : n.next = i, i === null && (xf = n)) : (n = r, (e !== 0 || a & 3) && (Cf = !0)), r = i;
		}
		X !== 0 && X !== 5 || Df(e, !1), Tf !== 0 && (Tf = 0);
	}
	function Af(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - lt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = bt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = G, n = q, n = _t(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (J === 2 || J === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Je(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || vt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Je(r), kt(n)) {
				case 2:
				case 8:
					n = et;
					break;
				case 32:
					n = tt;
					break;
				case 268435456:
					n = rt;
					break;
				default: n = tt;
			}
			return r = jf.bind(null, e), n = qe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Je(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function jf(e, t) {
		if (X !== 0 && X !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (df() && e.callbackNode !== n) return null;
		var r = q;
		return r = _t(e, e === G ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Fd(e, r, t), Af(e, Ze()), e.callbackNode != null && e.callbackNode === n ? jf.bind(null, e) : null);
	}
	function Mf(e, t) {
		if (df()) return null;
		Fd(e, t, !0);
	}
	function Nf() {
		bp(function() {
			W & 6 ? qe($e, Of) : kf();
		});
	}
	function Pf() {
		if (Tf === 0) {
			var e = qa;
			e === 0 && (e = pt, pt <<= 1, !(pt & 261888) && (pt = 256)), Tf = e;
		}
		return Tf;
	}
	function Ff(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : On(e);
	}
	function If(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Ff((i[Pt] || null).action), o = r.submitter;
			o && (t = (t = o[Pt] || null) ? Ff(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Xn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Tf !== 0) {
								var e = new FormData(i, o);
								oc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), oc(n, {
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
	for (var Lf = 0; Lf < Ti.length; Lf++) {
		var Rf = Ti[Lf];
		Ei(Rf.toLowerCase(), "on" + (Rf[0].toUpperCase() + Rf.slice(1)));
	}
	Ei(_i, "onAnimationEnd"), Ei(vi, "onAnimationIteration"), Ei(yi, "onAnimationStart"), Ei("dblclick", "onDoubleClick"), Ei("focusin", "onFocus"), Ei("focusout", "onBlur"), Ei(bi, "onTransitionRun"), Ei(xi, "onTransitionStart"), Ei(Si, "onTransitionCancel"), Ei(Ci, "onTransitionEnd"), Qt("onMouseEnter", ["mouseout", "mouseover"]), Qt("onMouseLeave", ["mouseout", "mouseover"]), Qt("onPointerEnter", ["pointerout", "pointerover"]), Qt("onPointerLeave", ["pointerout", "pointerover"]), Zt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Zt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Zt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Zt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var zf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zf));
	function Vf(e, t) {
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
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[It];
		n === void 0 && (n = t[It] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Gf(t, e, 2, !1), n.add(r));
	}
	function Hf(e, t, n) {
		var r = 0;
		t && (r |= 4), Gf(n, e, r, t);
	}
	var Uf = "_reactListening" + Math.random().toString(36).slice(2);
	function Wf(e) {
		if (!e[Uf]) {
			e[Uf] = !0, Yt.forEach(function(t) {
				t !== "selectionchange" && (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Uf] || (t[Uf] = !0, Hf("selectionchange", !1, t));
		}
	}
	function Gf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !zn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Kf(e, t, n, r, i) {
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
					if (s = Ut(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		In(function() {
			var r = a, i = jn(n), s = [];
			a: {
				var c = wi.get(e);
				if (c !== void 0) {
					var l = Xn, u = e;
					switch (e) {
						case "keypress": if (Gn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = mr;
							break;
						case "focusin":
							u = "focus", l = ar;
							break;
						case "focusout":
							u = "blur", l = ar;
							break;
						case "beforeblur":
						case "afterblur":
							l = ar;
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
							l = rr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ir;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = _r;
							break;
						case _i:
						case vi:
						case yi:
							l = or;
							break;
						case Ci:
							l = vr;
							break;
						case "scroll":
						case "scrollend":
							l = Qn;
							break;
						case "wheel":
							l = yr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = sr;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = hr;
							break;
						case "submit":
							l = gr;
							break;
						case "toggle":
						case "beforetoggle": l = br;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Ln(m, p), g != null && d.push(qf(m, g, h))), f) break;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== An && (u = n.relatedTarget || n.fromElement) && (Ut(u) || u[Ft])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ut(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = rr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = hr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Gt(c), h = l == null ? u : Gt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ut(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? re(c, l, Yf) : null, c !== null && Xf(s, u, c, d, !1), l !== null && f !== null && Xf(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? Gt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Br;
					else if (Pr(c)) {
						if (Vr) _ = Xr;
						else {
							_ = Jr;
							var v = qr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Tn(r.elementType) && (_ = Br) : _ = Yr;
					if (_ &&= _(e, r)) {
						Fr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Gt(r) : window, e) {
					case "focusin":
						(Pr(v) || v.contentEditable === "true") && (si = v, ci = r, li = null);
						break;
					case "focusout":
						li = ci = si = null;
						break;
					case "mousedown":
						ui = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ui = !1, di(s, n, i);
						break;
					case "selectionchange": if (oi) break;
					case "keydown":
					case "keyup": di(s, n, i);
				}
				var y;
				if (Sr) b: {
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
				else Ar ? Or(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (Tr && n.locale !== "ko" && (Ar || b !== "onCompositionStart" ? b === "onCompositionEnd" && Ar && (y = Wn()) : (Vn = i, Hn = "value" in Vn ? Vn.value : Vn.textContent, Ar = !0)), v = Jf(r, b), 0 < v.length && (b = new cr(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = kr(n), y !== null && (b.data = y)))), (y = wr ? jr(e, n) : Mr(e, n)) && (b = Jf(r, "onBeforeInput"), 0 < b.length && (v = new cr("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), If(s, e, r, n, i);
			}
			Vf(s, t);
		});
	}
	function qf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Jf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Ln(e, n), i != null && r.unshift(qf(e, i, a)), i = Ln(e, t), i != null && r.push(qf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Yf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Xf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Ln(n, a), l != null && o.unshift(qf(n, l, c))) : i || (l = Ln(n, a), l != null && o.push(qf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Zf = /\r\n?/g, Qf = /\u0000|\uFFFD/g;
	function $f(e) {
		return (typeof e == "string" ? e : "" + e).replace(Zf, "\n").replace(Qf, "");
	}
	function ep(e, t) {
		return t = $f(t), $f(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && xn(e, "" + r);
				else return;
				break;
			case "className":
				on(e, "class", r);
				break;
			case "tabIndex":
				on(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				on(e, n, r);
				break;
			case "style":
				wn(e, r, o);
				return;
			case "data": if (t !== "object") {
				on(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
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
				r = On(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = kn);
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
				n = On(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), an(e, "popover", r);
				break;
			case "xlinkActuate":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				an(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = En.get(n) || n, an(e, n, r);
			else return;
		}
		O = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				wn(e, r, o);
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
				if (typeof r == "string") xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") xn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Xt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Pt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					O = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : an(e, n, r);
				}
				return;
		}
		O = !0;
	}
	function np(e, t, n) {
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
				gn(e, o, c, l, u, s, a, !1);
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
				t = o, n = s, e.multiple = !!r, t == null ? n != null && vn(e, !!r, n, !0) : vn(e, !!r, t, !1);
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
				bn(e, r, a, o);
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
				for (r = 0; r < zf.length; r++) Q(zf[r], e);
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
			default: if (Tn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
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
							m !== f && (O = !0), o = m;
							break;
						case "name":
							m !== f && (O = !0), a = m;
							break;
						case "checked":
							m !== f && (O = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (O = !0), d = m;
							break;
						case "value":
							m !== f && (O = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (O = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				hn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (O = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (O = !0), c = o;
						break;
					case "multiple": o !== l && (O = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? vn(e, !!n, n ? [] : "", !1) : vn(e, !!n, t, !0)) : vn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (O = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (O = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				yn(e, p, m);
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
						p !== m && (O = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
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
			default: if (Tn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function ap(e) {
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
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[Nt] = r, n[Pt] = t, np(n, e, t), qt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Bt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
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
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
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
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : C({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ut(i);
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
				for (a = t, t = g(t); a !== null;) {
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
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = re(n, a, S), t === null ? t = !1 : (h(t, !0, te, a, n), a = ee, ee = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = re(r, a, S), t === null ? t = !1 : (h(t, !0, ne, a, r), a = ee, x = ee = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), Zp(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Ht(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Bt]) switch (t) {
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
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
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
	function lm(e) {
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
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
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
	function pm(e, t) {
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
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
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
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kn && (e.onclick = null), Ht(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ht(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = E.d;
	E.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = zd();
		return e || t;
	}
	function Cm(e) {
		var t = Wt(e);
		t !== null && t.tag === 5 && t.type === "form" ? cc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = mn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), qt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + mn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + mn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + mn(n.imageSizes) + "\"]")) : i += "[href=\"" + mn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = C({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Vt] = !0, o.onload = o.onerror = function() {
					Jt(o);
				}), qt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + mn(r) + "\"][href=\"" + mn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = C({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), qt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Kt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = C({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					qt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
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
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = C({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), qt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = C({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), qt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = Ne.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Kt(a).hoistableStyles, r = t.get(n), r || (r = {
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
					e = Pm(n.href);
					var o = Kt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Kt(a).hoistableScripts, r = t.get(n), r || (r = {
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
	function Pm(e) {
		return "href=\"" + mn(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return C({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Vt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Vt] = !0, t.onload = t.onerror = Jt.bind(null, t), np(t, "link", n), qt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + mn(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + mn(n.href) + "\"]");
				if (r) return t.instance = r, qt(r), r;
				var a = C({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), qt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, qt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), qt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, qt(a), a) : (r = n, (a = vm.get(o)) && (r = C({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), qt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Bt] || a[Nt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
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
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, qt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), qt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: ue,
		Provider: null,
		Consumer: null,
		_currentValue: Ee,
		_currentValue2: Ee,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = St(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = St(0), this.hiddenUpdates = St(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ui(3, null, null, t), e.current = a, a.stateNode = e, t = Ba(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Co(a), e;
	}
	function uh(e) {
		return e ? (e = Vi, e) : Vi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = To(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Eo(e, r, t), n !== null && (Pd(n, e, t), Do(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ri(e, 67108864);
			t !== null && Pd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = jd();
			t = Ot(t);
			var n = Ri(e, t);
			n !== null && Pd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 2, yh(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 8, yh(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Wt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = gt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - lt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Ef(a), !(W & 6) && (_d = Ze() + 500, Df(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ri(a, 2), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Kf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Kf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = jn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ut(e), e !== null) {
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
		return xh = e, null;
	}
	function Ch(e) {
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
			case "message": switch (Qe()) {
				case $e: return 2;
				case et: return 8;
				case tt:
				case nt: return 32;
				case rt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Wt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Ut(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, jt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, jt(e.priority, function() {
							hh(n);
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
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				An = r, n.target.dispatchEvent(r), An = null;
			} else return t = Wt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Wt(n);
				a !== null && (e.splice(t, 3), t -= 3, oc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Pt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Pt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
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
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		dh(n, jd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), zd(), t[Ft] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = At();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	E.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: T,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			ot = Jh.inject(qh), st = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = kc, s = Ac, c = jc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[Ft] = t.current, Wf(e), new Wh(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ c(u(), 1), v = g(), y = /* @__PURE__ */ o(((e) => {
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
})), b = (/* @__PURE__ */ o(((e, t) => {
	t.exports = y();
})))(), ee = (e) => e === "event" || e === "place" || e === "destination", x = (0, _.createContext)(null), te = (0, _.createContext)(null);
function ne() {
	let e = (0, _.useContext)(x);
	if (!e) throw Error("DropInProvider is required.");
	return e;
}
function S({ children: e }) {
	let [t, n] = (0, _.useState)(null), [r, i] = (0, _.useState)(!1), a = (0, _.useRef)(null), o = (0, _.useRef)(0), s = (0, _.useRef)({
		room: null,
		session: null
	}), c = (0, _.useRef)(/* @__PURE__ */ new Map()), [l, u] = (0, _.useState)(c.current), d = (0, _.useCallback)(() => u(new Map(c.current)), []), f = (0, _.useRef)(null), p = (0, _.useRef)(!1), m = (0, _.useRef)(null), h = (0, _.useCallback)((e) => {
		a.current = e, p.current = !1, f.current = null, n(e), i(!1);
	}, []), g = (0, _.useCallback)(() => h(null), [h]);
	(0, _.useEffect)(() => {
		function e(e) {
			m.current = e.composedPath().find((e) => e instanceof HTMLElement && e.matches("button, a[href], [role=\"button\"]")) || null;
			let t = m.current;
			setTimeout(() => {
				t === m.current && (m.current = null);
			}, 0);
		}
		document.addEventListener("click", e, !0);
		function t() {
			c.current.clear(), d(), g();
		}
		return window.addEventListener("account-changed", t), () => {
			document.removeEventListener("click", e, !0), window.removeEventListener("account-changed", t);
		};
	}, [g, d]);
	let v = () => !p.current || window.confirm("Discard your unsaved changes?"), y = (0, _.useCallback)((e) => {
		if (a.current?.id === e.id || !v()) return;
		let t = m.current ?? (document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null), n = a.current, r = !!n && !!t?.closest(".dropin-host"), i = r && ee(e.presentation) && e.presentation === n.presentation, s = i ? n.opener : t;
		for (let t = r ? n.returnTo : null; t; t = t.returnTo) if (t.id === e.id) {
			h(t);
			return;
		}
		let c = s?.getBoundingClientRect();
		h({
			...e,
			key: ++o.current,
			opener: s,
			slot: i ? n.slot : c?.width && c.height ? c : null,
			returnTo: r ? i ? n.returnTo : n : null
		});
	}, [h]), ne = (0, _.useCallback)((e) => {
		a.current ? (f.current || v()) && (f.current = e, i(!0)) : e();
	}, []), S = (0, _.useCallback)((e) => {
		let t = a.current, n = s.current.room, r = t;
		for (; r && !r.remember;) r = r.returnTo;
		if (!n || !r) {
			ne(e);
			return;
		}
		let i = r, o = () => {
			c.current.set(n, i), d(), h(null), e();
		};
		t === i ? o() : ne(o);
	}, [
		ne,
		h,
		d
	]), re = (0, _.useCallback)((e, t) => {
		let n = s.current;
		if (s.current = {
			room: e,
			session: t
		}, n.session !== t && n.session !== null) {
			c.current.clear(), d(), h(null);
			return;
		}
		let r = e && c.current.get(e);
		r && e && (c.current.delete(e), d(), a.current || h(r));
	}, [h, d]), C = (0, _.useCallback)((e) => {
		let t = a.current;
		t?.id !== e || f.current || (f.current = () => {
			h(t.returnTo), requestAnimationFrame(() => {
				let e = t.opener;
				a.current === t.returnTo && e?.isConnected && !e.closest("[inert],[hidden]") && e.focus({ preventScroll: !0 });
			});
		}, i(!0));
	}, [h]), ie = (0, _.useCallback)(() => {
		a.current && v() && C(a.current.id);
	}, [C]), ae = (0, _.useCallback)(() => ne(() => {}), [ne]), oe = (0, _.useCallback)(() => {
		let e = f.current;
		e && (g(), e());
	}, [g]), w = t;
	for (; w && ee(w.presentation);) w = w.returnTo;
	let se = !!w && (!r || w !== t), ce = (0, _.useMemo)(() => ({
		activeId: t?.id ?? null,
		expanded: se,
		open: y,
		close: C,
		collapse: ae,
		clear: g,
		depart: ne,
		leaveRoom: S,
		restoreRoom: re
	}), [
		t,
		se,
		y,
		C,
		ae,
		g,
		ne,
		S,
		re
	]);
	return /* @__PURE__ */ (0, b.jsx)(x.Provider, {
		value: ce,
		children: /* @__PURE__ */ (0, b.jsx)(te.Provider, {
			value: {
				card: t,
				parked: l,
				leaving: r,
				dismiss: ie,
				finish: oe,
				dirty: () => {
					p.current = !0;
				}
			},
			children: e
		})
	});
}
// src/needz/crisisSearch.ts
var re = [
	{
		name: "988 Suicide & Crisis Lifeline",
		number: "988",
		tel: "988",
		text: {
			label: "Text 988",
			href: "sms:988"
		},
		note: "Call or text, 24/7, for emotional distress or a mental health crisis.",
		source: "https://988lifeline.org/"
	},
	{
		name: "The Trevor Project",
		number: "866-488-7386",
		tel: "18664887386",
		text: {
			label: "Text START to 678678",
			href: "sms:678678?body=START"
		},
		note: "24/7 crisis counselors for LGBTQ+ young people. Call, text, or chat.",
		source: "https://www.thetrevorproject.org/get-help/"
	},
	{
		name: "Trans Lifeline",
		number: "877-565-8860",
		tel: "18775658860",
		note: "Trans peer support, run by trans people. Mon–Fri 10am–6pm PT; check the site for closures.",
		source: "https://translifeline.org/hotline/"
	},
	{
		name: "Call to Safety",
		number: "503-235-5333",
		tel: "15032355333",
		note: "Portland 24/7 domestic and sexual violence crisis line. Free and confidential.",
		source: "https://calltosafety.org/services/crisis-line/"
	}
], C = RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${(/* @__PURE__ */ "crisis.suicide.suicidal.kill myself.end my life.want to die.self harm.self-harm.hurt myself.hotline.helpline.lifeline.988.911.emergency.help now.need help now.urgent.in danger.unsafe.not safe.overdose.abuse.abused.talk to someone.someone to talk to".split(".")).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+")).join("|")})(?![\\p{L}\\p{N}])`, "iu");
function ie(e) {
	return C.test(e.trim());
}
function ae(e) {
	let t = e.toLowerCase(), n = 0;
	return /\b(crisis|hotline|helpline|lifeline|988)\b/.test(t) && (n += 2), /\b(suicide|suicidal|self[- ]harm|emergency|24\/7|24 hours)\b/.test(t) && (n += 1), /\b(housing|rent|eviction)\b/.test(t) && n <= 2 && !/\b(hotline|lifeline|helpline|988|suicide)\b/.test(t) && --n, n;
}
function oe(e, t, n, r) {
	return ie(t) ? e.map((e, t) => ({
		row: e,
		index: t,
		crisis: ae(n(e)),
		score: ae(n(e)) + (r(e) ? .5 : 0)
	})).filter((e) => e.crisis > 0).sort((e, t) => t.score - e.score || e.index - t.index).map((e) => e.row) : e;
}
// src/needz/resources.ts
var w;
function se() {
	return w ??= fetch("../data/needz.json").then((e) => {
		if (!e.ok) throw Error("Directory unavailable.");
		return e.json();
	}).catch((e) => {
		throw w = void 0, e;
	});
}
function ce(e) {
	return [
		e.name,
		e.sub,
		e.scope,
		e.desc,
		e.addr,
		e.howToStart,
		...e.categories,
		...e.aliases || [],
		...e.serviceTags || [],
		...(e.programs || []).flatMap((e) => [
			e.name,
			e.desc,
			e.scope,
			e.addr
		]),
		...(e.locations || []).flatMap((e) => [e.name, e.address])
	].filter(Boolean).join(" ").toLowerCase();
}
var le = (e) => e.replace(/\D/g, "");
function ue(e, t) {
	let n = t.trim().toLowerCase(), r = n.split(/\s+/), i = /^[\d()+ .-]+$/.test(n) ? le(n) : "", a = (e) => {
		let t = ce(e);
		return r.every((e) => t.includes(e)) || i.length >= 3 && [
			e.phone,
			...(e.programs || []).map((e) => e.phone),
			...(e.locations || []).map((e) => e.phone)
		].some((e) => e && le(e).includes(i));
	};
	if (ie(n)) return oe(e, n, ce, a);
	let o = (e) => {
		let t = e.name.toLowerCase();
		return t === n ? 0 : t.startsWith(n) ? 1 : t.includes(n) ? 2 : 3;
	};
	return e.filter(a).sort((e, t) => o(e) - o(t));
}
function de(e, t) {
	if (t === "ALL" || /\bnational\b|^U\.S\.|Pacific Northwest/i.test(e.scope)) return !0;
	let n = /Vancouver, WA|Southwest Washington|Clark County/i.test(e.scope);
	return t === "WA" ? n : !n || /\bOregon\b|Vancouver|Clark County/i.test(e.scope);
}
var fe = [
	{
		id: "home",
		accent: "var(--red)",
		title: "Housing & shelter",
		hint: "Rent, a place to stay",
		cats: ["safety"],
		guide: "Start with the intake number or application listed by the provider.",
		filters: [
			["Shelter tonight", "shelter"],
			["Rent help", "rent"],
			["Eviction", "eviction"]
		]
	},
	{
		id: "food",
		accent: "var(--orange)",
		title: "Food & groceries",
		hint: "Pantries, meals, SNAP",
		cats: ["food"],
		guide: "Choose a pantry or meal program. Check pickup hours and what to bring.",
		filters: [
			["Pantries", "pantr"],
			["Meals", "meal"],
			["SNAP", "snap"]
		]
	},
	{
		id: "health",
		accent: "var(--cyan)",
		title: "Health & care",
		hint: "Clinics, testing, coverage",
		cats: [
			"health",
			"mental-health",
			"harm-reduction"
		],
		guide: "Check how to book, which services are offered and whether walk-ins are accepted.",
		filters: [
			["Testing", "testing"],
			["Mental health", "mental"],
			["Coverage", "insurance"]
		]
	},
	{
		id: "work",
		accent: "var(--acid-green)",
		title: "Work & money",
		hint: "Jobs, bills, money help",
		cats: ["money", "legal"],
		guide: "Check the program’s service area and eligibility before applying.",
		filters: [
			["Work", "employ"],
			["Bills", "utility"],
			["Legal help", "legal"]
		]
	},
	{
		id: "people",
		accent: "var(--acid-yellow)",
		title: "Find your people",
		hint: "Groups and community",
		cats: [
			"community",
			"family",
			"youth",
			"arts"
		],
		guide: "Find a group, check who it serves and see how to join.",
		filters: [
			["Youth", "youth"],
			["Families", "famil"],
			["Older adults", "older"]
		]
	},
	{
		id: "unsure",
		accent: "var(--afterz-yellow)",
		title: "I’m not sure",
		hint: "Help me find a start",
		cats: [],
		guide: "211info can help you identify a service. You can also search across the directory.",
		filters: [
			["Referrals", "referral"],
			["Drop-in", "drop-in"],
			["Peer support", "peer"]
		]
	}
];
function pe(e, t) {
	return t.id === "unsure" ? e : e.filter((e) => {
		if (e.categories.some((e) => t.cats.includes(e))) return !0;
		let n = [
			e.name,
			e.sub,
			...e.serviceTags || [],
			...(e.programs || []).map((e) => e.name)
		].filter(Boolean).join(" ");
		return t.id === "home" ? /shelter|rent assistance|eviction|housing (help|assistance|support|navigation)/i.test(n) : t.id === "food" && /food (bank|pantr|assistance)|grocer|free meals|meal program|\bsnap\b/i.test(n);
	});
}
function me(e) {
	let [t, n] = e.replace(/^tel:/, "").split(/;ext=/i), r = le(t).replace(/^1(?=\d{10}$)/, "");
	return (r.length === 10 ? r.slice(0, 3) + "-" + r.slice(3, 6) + "-" + r.slice(6) : t) + (n ? " ext. " + n : "");
}
var he = {
	"bywater-health": 0,
	"reconstructed-wellness": 1,
	"virginia-garcia-beaverton-wellness-center": 2,
	"oregon-health-plan-ohp": 3,
	"multnomah-county-free-outreach-testing": 4,
	"oregon-free-hiv-syphilis-lab-testing": 5,
	"prism-health": 6,
	"evergreen-urgent-care": 7,
	"cap-northwest-our-house": 8,
	"the-marie-equi-center": 9,
	"ohsu-transgender-health-program": 10,
	"quest-center-for-integrative-health": 11,
	"outside-in": 12,
	makewithpdx: 13,
	"family-peace-center-of-washington-county": 14,
	"ywca-clark-county-safechoice": 15,
	"share-vancouver": 16,
	"beaverton-resource-center": 17,
	"marsha-s-folx-bradley-angle": 18,
	"eviction-housing-crisis-support": 19,
	"211info": 20,
	"energy-utility-assistance": 21,
	"werq-together": 22,
	"hand-up-project": 23,
	"rahab-s-sisters": 24,
	"beyond-these-walls": 25,
	"oregon-state-bar": 26,
	ogalla: 27,
	"basic-rights-oregon": 28,
	"intersect-nw": 29,
	"il-youth-2-youth": 30,
	"queer-youth-resource-center": 31,
	"homeplate-youth-services": 32,
	"new-avenues-for-youth-smyrc": 33,
	"the-living-room": 34,
	"trans-youth-care-collective": 35,
	"transactive-gender-project": 36,
	"bridge-city-mentors": 37,
	"pairs-with-pride": 38,
	"p-ear": 39,
	"rainbow-youth": 40,
	"northwest-gender-alliance": 41,
	"q-center": 42,
	"westside-q-center": 43,
	"pride-northwest": 44,
	"lesbian-culture-club": 45,
	"queer-social-club": 46,
	"oregon-queer-history-project": 47,
	"oregon-department-of-veterans-affairs": 48,
	transponder: 49,
	"mid-willamette-trans-support-network": 50,
	"rogue-action-center": 51,
	"people-like-us": 52,
	"pflag-vancouver": 53,
	"pflag-portland": 54,
	"pdx-transparent": 55,
	"friendly-house": 56,
	naya: 57,
	"utopia-pdx": 58,
	"oregon-pride-in-business": 59,
	"pride-foundation": 60,
	"cash-oregon": 61,
	"portland-small-business-development-center": 62,
	"score-portland": 63,
	"prosper-portland": 64,
	"business-oregon": 65,
	"food-banks-pantries": 66,
	"portland-gay-men-s-chorus": 67,
	"portland-queer-arts-foundation": 68,
	"regional-arts-culture-council": 69,
	"multnomah-county-cultural-coalition": 70,
	"oregon-arts-commission": 71,
	"future-prairie": 72,
	"foundation-for-contemporary-arts": 73,
	"ori-gallery": 74,
	"independent-publishing-resource-center": 75,
	"sincere-studio": 76,
	"portland-playhouse": 77,
	"radical-faerie-arts-fest": 78,
	"fertile-ground-festival": 79,
	"portland-area-theatre-alliance": 80,
	pdxbackstage: 81,
	backstage: 82,
	"rebel-heart-therapy": 83,
	"full-spectrum-therapy": 84,
	"sprout-therapy-pdx": 85,
	"the-center-for-couples-sex-therapy": 86,
	"plus-psychiatry": 87,
	"trans-advocacy-care-team-tact": 88,
	emergence: 89,
	"multnomah-county-harm-reduction": 90,
	"hiv-alliance-syringe-services": 91,
	"just-in-case-oregon-free-naloxone": 92,
	"eastern-oregon-center-for-independent-living": 93,
	"sunshine-division": 94
}, ge = "data:image/webp;base64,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", _e = [
	["groceries", "Pantries"],
	["meals", "Meals"],
	["produce", "Produce"],
	["snap", "Use SNAP"]
];
function ve() {
	let [e, t] = (0, _.useState)(""), [n, r] = (0, _.useState)("groceries"), [i, a] = (0, _.useState)(null), [o, s] = (0, _.useState)(null), [c, l] = (0, _.useState)(!1), [u, d] = (0, _.useState)(""), f = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		if (!i) return;
		let e = new AbortController();
		l(!0), d(""), s(null);
		let t = new URL("../api/food-resources", location.href);
		return t.search = new URLSearchParams({
			zip: i.zip,
			type: i.type,
			page: String(i.page)
		}).toString(), fetch(t, { signal: e.signal }).then(async (e) => {
			if (!e.ok || !e.headers.get("content-type")?.includes("application/json")) throw Error("unavailable");
			let t = await e.json();
			if (!Array.isArray(t.resources)) throw Error("unavailable");
			return t;
		}).then((t) => {
			e.signal.aborted || s(t);
		}).catch(() => {
			e.signal.aborted || d("Food search is unavailable here. Open Oregon Food Bank’s Food Finder for current listings, or try again.");
		}).finally(() => {
			e.signal.aborted || l(!1);
		}), () => e.abort();
	}, [i]);
	function p(t) {
		t.preventDefault(), a({
			zip: e,
			type: n,
			page: 1,
			retry: 0
		});
	}
	let m = `https://foodfinder.oregonfoodbank.org/?q=${encodeURIComponent(i?.zip || e)}${n === "snap" ? "&campaign=1" : ""}`;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "nz-food",
		"aria-label": "Food and groceries",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "Food & groceries" }),
			/* @__PURE__ */ (0, b.jsx)("p", { children: "Find food near you, or get help with benefits." }),
			/* @__PURE__ */ (0, b.jsxs)("form", {
				onSubmit: p,
				children: [
					/* @__PURE__ */ (0, b.jsx)("label", {
						htmlFor: "food-zip",
						children: "ZIP Code"
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "nz-zip",
						children: [/* @__PURE__ */ (0, b.jsx)("input", {
							id: "food-zip",
							inputMode: "numeric",
							autoComplete: "postal-code",
							pattern: "[0-9]{5}",
							maxLength: 5,
							required: !0,
							placeholder: "97215",
							value: e,
							onChange: (e) => t(e.target.value.replace(/\D/g, ""))
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							className: "nz-contact",
							type: "submit",
							children: "Find food"
						})]
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "nz-options",
						role: "group",
						"aria-label": "Food type",
						children: _e.map(([e, t]) => /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							"aria-pressed": n === e,
							onClick: () => {
								r(e), i && a({
									zip: i.zip,
									type: e,
									page: 1,
									retry: 0
								});
							},
							children: t
						}, e))
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-food-results",
				ref: f,
				"aria-live": "polite",
				"aria-busy": c,
				children: [
					c && /* @__PURE__ */ (0, b.jsxs)("p", {
						role: "status",
						children: [
							"Looking for food near ",
							i?.zip,
							"…"
						]
					}),
					u && /* @__PURE__ */ (0, b.jsxs)("div", {
						role: "alert",
						children: [/* @__PURE__ */ (0, b.jsx)("p", { children: u }), /* @__PURE__ */ (0, b.jsx)("button", {
							className: "nz-contact",
							onClick: () => a((e) => e && {
								...e,
								retry: e.retry + 1
							}),
							children: "Retry"
						})]
					}),
					o && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
						/* @__PURE__ */ (0, b.jsxs)("p", {
							className: "nz-food-source",
							children: [
								o.stale ? "Saved results" : "Source refreshed",
								" ",
								new Date(o.fetchedAt).toLocaleString("en-US", {
									timeZone: "America/Los_Angeles",
									month: "short",
									day: "numeric",
									hour: "numeric",
									minute: "2-digit"
								}),
								" PT · Oregon Food Bank. Confirm hours and availability with the provider."
							]
						}),
						!o.resources.length && /* @__PURE__ */ (0, b.jsx)("p", { children: "No matching food programs on this page. Try another food type or Food Finder directly." }),
						o.resources.map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
							className: "nz-food-row",
							children: [
								/* @__PURE__ */ (0, b.jsx)("small", { children: e.categories.join(" · ") }),
								/* @__PURE__ */ (0, b.jsx)("h4", { children: e.name }),
								/* @__PURE__ */ (0, b.jsx)("p", { children: e.address }),
								e.hours.map((e, t) => /* @__PURE__ */ (0, b.jsx)("p", { children: e }, t)),
								e.serviceArea && /* @__PURE__ */ (0, b.jsxs)("p", { children: ["Serves: ", e.serviceArea] }),
								e.notes && /* @__PURE__ */ (0, b.jsx)("p", {
									className: "nz-food-notes",
									children: e.notes
								}),
								/* @__PURE__ */ (0, b.jsxs)("div", {
									className: "nz-actions",
									children: [
										e.phone && /* @__PURE__ */ (0, b.jsx)("a", {
											href: "tel:" + e.phone.replace(/[^+\d]/g, ""),
											children: e.phone
										}),
										/* @__PURE__ */ (0, b.jsxs)("a", {
											href: e.website || e.sourceUrl,
											target: "_blank",
											rel: "noreferrer",
											children: [e.website ? "Resource website" : "Food Finder listing", " ↗"]
										}),
										e.onlineUrl && /* @__PURE__ */ (0, b.jsx)("a", {
											href: e.onlineUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "Online options ↗"
										})
									]
								})
							]
						}, e.id)),
						o.totalPages > 1 && /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "nz-actions",
							children: [
								/* @__PURE__ */ (0, b.jsx)("button", {
									className: "nz-contact",
									disabled: o.page <= 1,
									onClick: () => a((e) => e && {
										...e,
										page: e.page - 1
									}),
									children: "Previous"
								}),
								/* @__PURE__ */ (0, b.jsxs)("span", { children: [
									"Page ",
									o.page,
									" of ",
									o.totalPages
								] }),
								/* @__PURE__ */ (0, b.jsx)("button", {
									className: "nz-contact",
									disabled: o.page >= o.totalPages,
									onClick: () => a((e) => e && {
										...e,
										page: e.page + 1
									}),
									children: "Next"
								})
							]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("a", {
				className: "nz-more",
				href: m,
				target: "_blank",
				rel: "noreferrer",
				children: "Search Oregon Food Bank ↗"
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "nz-benefits",
				children: [
					/* @__PURE__ */ (0, b.jsx)("h4", { children: "Help paying for groceries" }),
					/* @__PURE__ */ (0, b.jsx)("p", { children: "SNAP helps pay for food. Double Up Food Bucks can stretch eligible SNAP purchases at participating locations." }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "nz-actions",
						children: [
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: "https://www.oregon.gov/odhs/food/Pages/snap.aspx",
								target: "_blank",
								rel: "noreferrer",
								children: "Oregon SNAP ↗"
							}),
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: "https://doubleuporegon.org/how-it-works/",
								target: "_blank",
								rel: "noreferrer",
								children: "Double Up Food Bucks ↗"
							}),
							/* @__PURE__ */ (0, b.jsx)("a", {
								href: "https://www.dshs.wa.gov/esa/community-services-offices/basic-food",
								target: "_blank",
								rel: "noreferrer",
								children: "Washington Basic Food ↗"
							})
						]
					})
				]
			})
		]
	});
}
// src/needz/Directory.tsx
var ye = {
	query: "",
	id: ""
}, be = {
	home: "M3 10.5 12 3l9 7.5 M5 9.5V21h5v-7h4v7h5V9.5",
	food: "m3 9 2 11h14l2-11H3Zm4 0 4-6m6 6-4-6M9 13v3m6-3v3",
	health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
	work: "M3 8h18v12H3z M8 8V5h8v3 M3 12q9 4 18 0 M10 13h4",
	people: "M14.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM3 20v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2 M17 5a3.5 3.5 0 0 1 0 7m3 2a5 5 0 0 1 2 4",
	unsure: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 8a2.5 2.5 0 0 1 5 .5c0 2-2.5 2-2.5 4M12 17h.01",
	search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM15 15l6 6",
	area: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
	talk: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
	chevron: "m9 5 7 7-7 7",
	down: "m6 9 6 6 6-6",
	clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2",
	email: "M3 5h18v14H3z m0 1 9 7 9-7",
	phone: "m7 3 3 4-2 3c1 3 3 5 6 6l3-2 4 3-1 4C12 23 1 12 3 4z"
};
function xe({ type: e }) {
	return /* @__PURE__ */ (0, b.jsx)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.65",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, b.jsx)("path", { d: be[e] })
	});
}
function Se({ r: e }) {
	let t = he[e.id];
	return t === void 0 ? /* @__PURE__ */ (0, b.jsx)("span", {
		"aria-hidden": "true",
		className: "nz-monogram",
		children: e.mark || e.name.slice(0, 1)
	}) : /* @__PURE__ */ (0, b.jsx)("span", {
		"aria-hidden": "true",
		className: "nz-mark",
		style: {
			backgroundImage: "url(" + ge + ")",
			backgroundPosition: t % 10 * 100 / 9 + "% " + Math.floor(t / 10) * 100 / 9 + "%"
		}
	});
}
function Ce({ value: e, set: t, scope: n = "the directory" }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "nz-search",
		children: [
			/* @__PURE__ */ (0, b.jsx)(xe, { type: "search" }),
			/* @__PURE__ */ (0, b.jsx)("input", {
				type: "search",
				autoComplete: "off",
				"aria-label": "Search " + n,
				placeholder: "Search name, service or phone",
				value: e,
				onChange: (e) => t(e.target.value)
			}),
			e && /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				onClick: () => t(""),
				"aria-label": "Clear search",
				children: "×"
			})
		]
	});
}
var we = (e) => e.startsWith("tel:") ? e : "tel:" + e;
function Te({ value: e, label: t }) {
	let n = me(e), r = t?.trim(), i = r && r.replace(/\D/g, "").includes(n.replace(/\D/g, "")) ? r : n;
	return /* @__PURE__ */ (0, b.jsxs)("a", {
		className: "nz-contact nz-call",
		href: we(e),
		children: [/* @__PURE__ */ (0, b.jsx)(xe, { type: "phone" }), i]
	});
}
function T({ urgent: e }) {
	let [t, n] = (0, _.useState)(e), r = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		e && n(!0);
	}, [e]);
	let i = (0, _.useId)(), a = re[0];
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		ref: r,
		className: "nz-talk" + (t ? " is-open" : ""),
		children: [/* @__PURE__ */ (0, b.jsxs)("button", {
			type: "button",
			className: "nz-talk-trigger",
			"aria-expanded": t,
			"aria-controls": i,
			onClick: () => {
				n(!t), t || requestAnimationFrame(() => r.current?.scrollIntoView({ block: "nearest" }));
			},
			children: [
				/* @__PURE__ */ (0, b.jsx)(xe, { type: "talk" }),
				/* @__PURE__ */ (0, b.jsx)("span", { children: "I need someone to talk to" }),
				/* @__PURE__ */ (0, b.jsx)("span", {
					className: "nz-disclosure",
					children: /* @__PURE__ */ (0, b.jsx)(xe, { type: "down" })
				})
			]
		}), t && /* @__PURE__ */ (0, b.jsxs)("div", {
			id: i,
			className: "nz-talk-body",
			children: [
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: "nz-back",
					onClick: () => n(!1),
					children: "Back to all needs"
				}),
				/* @__PURE__ */ (0, b.jsx)("h3", { children: "Someone to talk to, now" }),
				/* @__PURE__ */ (0, b.jsxs)("p", { children: [a.name, " · Free and confidential"] }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "nz-actions",
					children: [/* @__PURE__ */ (0, b.jsxs)("a", {
						className: "nz-contact nz-call",
						href: "tel:" + a.tel,
						children: ["Call ", a.number]
					}), /* @__PURE__ */ (0, b.jsxs)("a", {
						className: "nz-contact",
						href: a.text?.href,
						children: ["Text ", a.number]
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("section", {
					className: "nz-line",
					children: [
						/* @__PURE__ */ (0, b.jsx)("strong", { children: re[1].name }),
						/* @__PURE__ */ (0, b.jsx)("p", { children: re[1].note }),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "nz-actions",
							children: [
								/* @__PURE__ */ (0, b.jsx)(Te, { value: re[1].tel }),
								/* @__PURE__ */ (0, b.jsx)("a", {
									className: "nz-contact",
									href: re[1].text?.href,
									children: re[1].text?.label
								}),
								/* @__PURE__ */ (0, b.jsx)("a", {
									href: re[1].source,
									target: "_blank",
									rel: "noreferrer",
									children: "Chat & service info ↗"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "More options" }), re.slice(2).map((e) => /* @__PURE__ */ (0, b.jsxs)("section", {
					className: "nz-line",
					children: [
						/* @__PURE__ */ (0, b.jsx)("strong", { children: e.name }),
						/* @__PURE__ */ (0, b.jsx)("p", { children: e.note }),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "nz-actions",
							children: [
								/* @__PURE__ */ (0, b.jsx)(Te, { value: e.tel }),
								e.text && /* @__PURE__ */ (0, b.jsx)("a", {
									className: "nz-contact",
									href: e.text.href,
									children: e.text.label
								}),
								/* @__PURE__ */ (0, b.jsx)("a", {
									href: e.source,
									target: "_blank",
									rel: "noreferrer",
									children: "Service info ↗"
								})
							]
						})
					]
				}, e.name))] }),
				/* @__PURE__ */ (0, b.jsxs)("p", {
					className: "nz-emergency",
					children: ["In immediate danger? ", /* @__PURE__ */ (0, b.jsx)("a", {
						href: "tel:911",
						children: "Call 911"
					})]
				})
			]
		})]
	});
}
function E(e) {
	return {
		health: "var(--cyan)",
		safety: "var(--red)",
		food: "var(--orange)",
		money: "var(--acid-green)",
		community: "var(--acid-yellow)",
		family: "var(--magenta)",
		youth: "var(--blue)",
		legal: "var(--blue)",
		arts: "var(--violet)",
		"mental-health": "var(--cyan)",
		"harm-reduction": "var(--orange)"
	}[e.categories[0]] || "var(--red)";
}
function Ee() {
	return /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "nz-safety",
		children: [
			/* @__PURE__ */ (0, b.jsx)("summary", { children: "Are you safe?" }),
			/* @__PURE__ */ (0, b.jsx)("p", { children: "If there’s immediate danger, call 911. If you can’t call, text 911 where available. Include your location and what is happening." }),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-actions",
				children: [/* @__PURE__ */ (0, b.jsx)("a", {
					className: "nz-contact",
					href: "tel:911",
					children: "Call 911"
				}), /* @__PURE__ */ (0, b.jsx)("a", {
					className: "nz-contact",
					href: "sms:911",
					children: "Text 911"
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)("p", { children: "Text-to-911 is available in Portland and Clark County. Availability varies elsewhere." }),
			/* @__PURE__ */ (0, b.jsx)("a", {
				href: "https://www.portland.gov/911/when-text-9-1-1",
				target: "_blank",
				rel: "noreferrer",
				children: "Text-to-911 guidance ↗"
			})
		]
	});
}
function De({ rows: e, show: t }) {
	let [n, r] = (0, _.useState)(8);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		"aria-label": "Matching services",
		className: "nz-results",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-results-head",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "Services" }), /* @__PURE__ */ (0, b.jsxs)("small", {
					"aria-live": "polite",
					children: [
						e.length,
						" ",
						e.length === 1 ? "match" : "matches"
					]
				})]
			}),
			!e.length && /* @__PURE__ */ (0, b.jsx)("p", { children: "No matching services. Try another name or need." }),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "nz-organizations",
				children: e.slice(0, n).map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
					className: "nz-provider",
					style: { "--nz": E(e) },
					children: [/* @__PURE__ */ (0, b.jsxs)("button", {
						className: "nz-provider-open",
						type: "button",
						"aria-label": "Open " + e.name,
						onClick: () => t(e),
						children: [/* @__PURE__ */ (0, b.jsxs)("span", {
							className: "nz-id",
							children: [/* @__PURE__ */ (0, b.jsx)(Se, { r: e }), /* @__PURE__ */ (0, b.jsx)("span", {
								className: "nz-profile-arrow",
								children: /* @__PURE__ */ (0, b.jsx)(xe, { type: "chevron" })
							})]
						}), /* @__PURE__ */ (0, b.jsxs)("span", {
							className: "nz-provider-copy",
							children: [
								/* @__PURE__ */ (0, b.jsx)("strong", { children: e.name }),
								/* @__PURE__ */ (0, b.jsx)("small", { children: e.sub || e.serviceTags?.slice(0, 2).join(" · ") || e.scope }),
								e.hours && /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "nz-row-hours",
									children: [/* @__PURE__ */ (0, b.jsx)(xe, { type: "clock" }), /* @__PURE__ */ (0, b.jsx)("span", { children: e.hours })]
								})
							]
						})]
					}), e.phone && /* @__PURE__ */ (0, b.jsxs)("a", {
						href: we(e.phone),
						className: "nz-quick-call",
						"aria-label": "Call " + e.name + " at " + me(e.phone),
						children: [/* @__PURE__ */ (0, b.jsx)(xe, { type: "phone" }), me(e.phone)]
					})]
				}, e.id))
			}),
			e.length > n && /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				className: "nz-more",
				onClick: () => r((e) => e + 8),
				children: "Show more services"
			})
		]
	});
}
function DeckHeart({ name }) {
  const saved = _.useSyncExternalStore(window.DeckNeeds.subscribe, () => window.DeckNeeds.has(name));
  return b.jsx("button", {
    type: "button", className: "nz-back", "aria-pressed": saved,
    onClick: () => window.DeckNeeds.toggle(name),
    children: saved ? "♥ Saved to Deck" : "♡ Save to Deck"
  });
}
function Oe({ r: e, category: t }) {
	let n = e.howToStart || e.desc;
	return /* @__PURE__ */ (0, b.jsxs)("article", {
		className: "nz-details",
		"data-category": t?.id,
		children: [
            b.jsx(DeckHeart, { name: e.name }),
			/* @__PURE__ */ (0, b.jsxs)("header", {
				className: "nz-provider-head",
				children: [/* @__PURE__ */ (0, b.jsx)("span", {
					className: "nz-logo-field",
					children: /* @__PURE__ */ (0, b.jsx)(Se, { r: e })
				}), /* @__PURE__ */ (0, b.jsx)("p", { children: e.sub || e.scope })]
			}),
			n && /* @__PURE__ */ (0, b.jsxs)("section", {
				className: "nz-first-step",
				children: [/* @__PURE__ */ (0, b.jsx)("h4", { children: "How to start" }), /* @__PURE__ */ (0, b.jsx)("p", { children: n })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-actions",
				children: [
					e.phone && /* @__PURE__ */ (0, b.jsx)(Te, {
						value: e.phone,
						label: e.phoneLabel
					}),
					" ",
					e.url && /* @__PURE__ */ (0, b.jsxs)("a", {
						className: "nz-contact",
						href: e.url,
						target: "_blank",
						rel: "noreferrer",
						children: [e.cta || "Website", " ↗"]
					}),
					e.email && /* @__PURE__ */ (0, b.jsxs)("a", {
						className: "nz-contact",
						href: "mailto:" + e.email,
						children: [/* @__PURE__ */ (0, b.jsx)(xe, { type: "email" }), " Email"]
					}),
					e.alt?.startsWith("tel:") && (!e.phone || me(e.alt) !== me(e.phone)) && /* @__PURE__ */ (0, b.jsx)(Te, {
						value: e.alt,
						label: e.altLabel
					}),
					e.alt?.startsWith("mailto:") && !e.email && /* @__PURE__ */ (0, b.jsxs)("a", {
						className: "nz-contact",
						href: e.alt,
						children: [/* @__PURE__ */ (0, b.jsx)(xe, { type: "email" }), " Email"]
					})
				]
			}),
			(e.hours || e.addr || e.sub && e.scope) && /* @__PURE__ */ (0, b.jsxs)("dl", {
				className: "nz-facts",
				children: [
					e.hours && /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("dt", { children: "Hours" }), /* @__PURE__ */ (0, b.jsx)("dd", { children: e.hours })] }),
					e.addr && /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("dt", { children: "Location" }), /* @__PURE__ */ (0, b.jsx)("dd", { children: /* @__PURE__ */ (0, b.jsxs)("a", {
						href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.addr),
						target: "_blank",
						rel: "noreferrer",
						children: [e.addr, " ↗"]
					}) })] }),
					e.sub && e.scope && /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("dt", { children: "Coverage" }), /* @__PURE__ */ (0, b.jsx)("dd", { children: e.scope })] })
				]
			}),
			e.howToStart && e.desc !== n && /* @__PURE__ */ (0, b.jsx)("p", { children: e.desc }),
			!!e.programs?.length && /* @__PURE__ */ (0, b.jsxs)("details", {
				className: "nz-fold",
				children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: ["Programs ", /* @__PURE__ */ (0, b.jsx)("small", { children: e.programs.length })] }), e.programs.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("section", { children: [
					/* @__PURE__ */ (0, b.jsx)("h4", { children: e.name }),
					/* @__PURE__ */ (0, b.jsx)("p", { children: e.desc }),
					e.scope && /* @__PURE__ */ (0, b.jsx)("small", { children: e.scope }),
					e.addr && /* @__PURE__ */ (0, b.jsx)("p", { children: e.addr }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "nz-actions",
						children: [
							e.phone && /* @__PURE__ */ (0, b.jsx)(Te, {
								value: e.phone,
								label: e.phoneLabel
							}),
							" ",
							e.url && /* @__PURE__ */ (0, b.jsxs)("a", {
								href: e.url,
								target: "_blank",
								rel: "noreferrer",
								children: [e.cta || "Program details", " ↗"]
							})
						]
					})
				] }, e.name + t))]
			}),
			!!e.locations?.length && /* @__PURE__ */ (0, b.jsxs)("details", {
				className: "nz-fold",
				children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: ["Locations ", /* @__PURE__ */ (0, b.jsx)("small", { children: e.locations.length })] }), e.locations.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("section", { children: [
					/* @__PURE__ */ (0, b.jsx)("h4", { children: e.name }),
					/* @__PURE__ */ (0, b.jsxs)("a", {
						href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.address),
						target: "_blank",
						rel: "noreferrer",
						children: [e.address, " ↗"]
					}),
					e.hours && /* @__PURE__ */ (0, b.jsx)("p", { children: e.hours }),
					e.phone && /* @__PURE__ */ (0, b.jsx)(Te, { value: e.phone })
				] }, e.name + t))]
			}),
			e.sourceChecked && /* @__PURE__ */ (0, b.jsx)("small", {
				className: "nz-source",
				children: e.sourceUrl ? /* @__PURE__ */ (0, b.jsxs)("a", {
					href: e.sourceUrl,
					target: "_blank",
					rel: "noreferrer",
					children: [
						"Source checked ",
						e.sourceChecked,
						" ↗"
					]
				}) : "Source checked " + e.sourceChecked
			})
		]
	});
}
function ke({ start: e, records: t, nav: n, show: r }) {
	let [i, a] = (0, _.useState)(""), [o, s] = (0, _.useState)(""), { depart: c } = ne(), l = pe(t, e), u = ue(l.filter((e) => !o || ce(e).includes(o)), i);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "nz-category",
		"data-category": e.id,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "nz-first-step",
				children: [/* @__PURE__ */ (0, b.jsx)("h4", { children: "How to start" }), /* @__PURE__ */ (0, b.jsx)("p", { children: e.guide })]
			}),
			/* @__PURE__ */ (0, b.jsx)(Ce, {
				value: i,
				set: a,
				scope: e.title
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-options",
				role: "group",
				"aria-label": "Filter services",
				children: [/* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					"aria-pressed": !o,
					onClick: () => s(""),
					children: "All"
				}), e.filters.filter(([, e]) => l.some((t) => ce(t).includes(e))).map(([e, t]) => /* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					"aria-pressed": o === t,
					onClick: () => s(o === t ? "" : t),
					children: e
				}, t))]
			}),
			e.id === "home" && n && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "nz-links",
				children: [/* @__PURE__ */ (0, b.jsx)("button", {
					onClick: () => n.goWorld("houz"),
					children: "Our Haüz listings ↗"
				}), /* @__PURE__ */ (0, b.jsx)("button", {
					onClick: () => c(() => n.setDetent("closed")),
					children: "Services on the Placez map ↗"
				})]
			}),
			e.id === "unsure" && l.some((e) => e.id === "211info") && /* @__PURE__ */ (0, b.jsx)("button", {
				className: "nz-more",
				onClick: () => r(l.find((e) => e.id === "211info")),
				children: "Start with 211info ↗"
			}),
			ie(i) && /* @__PURE__ */ (0, b.jsx)(T, { urgent: !0 }),
			/* @__PURE__ */ (0, b.jsx)("div", {
				id: "needz-start-results",
				children: /* @__PURE__ */ (0, b.jsx)(De, {
					rows: u,
					show: r
				}, o)
			})
		]
	});
}
function Ae({ nav: e, embedded: t = !1 }) {
	let [n, r] = (0, _.useState)(null), [i, a] = (0, _.useState)(null), [o, s] = (0, _.useState)(!1), c = (0, _.useRef)(null), [l, u] = (0, _.useState)(() => ye), [d, f] = (0, _.useState)(() => ye.id || ye.query ? "ALL" : "OR"), [p, m] = (0, _.useState)(null), [h, g] = (0, _.useState)(!1), [v, y] = (0, _.useState)(0), { open: ee } = ne();
	(0, _.useEffect)(() => {
		(n || i) && (c.current?.focus({ preventScroll: !0 }), c.current?.scrollIntoView({ block: "start" }));
	}, [n, i]);
	let x = (0, _.useCallback)((e, n) => t ? a(e) : ee({
		id: "needz:" + e.id,
		remember: !0,
		title: e.name,
		accent: E(e),
		content: /* @__PURE__ */ (0, b.jsx)(Oe, {
			r: e,
			category: n
		})
	}), [ee, t]);
	(0, _.useEffect)(() => {
		let e = () => {
			u(ye), f("ALL"), ye = {
				query: "",
				id: ""
			};
		};
		return (ye.query || ye.id) && e(), window.addEventListener("needz-focus", e), () => window.removeEventListener("needz-focus", e);
	}, []), (0, _.useEffect)(() => {
		let e = !0;
		return g(!1), se().then((t) => {
			e && m(t);
		}).catch(() => {
			e && g(!0);
		}), () => {
			e = !1;
		};
	}, [v]), (0, _.useEffect)(() => {
		if (!l.id || !p) return;
		let e = p.resources.find((e) => e.id === l.id);
		e && x(e), u((e) => ({
			...e,
			id: ""
		}));
	}, [
		l.id,
		p,
		x
	]);
	let te = p?.resources.filter((e) => de(e, d)) || [], S = l.query.trim(), re = ie(S);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "nz-directory",
		"aria-label": "Needz resource directory",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("header", {
				className: "nz-heading",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "nz-region",
					children: [
						/* @__PURE__ */ (0, b.jsx)(xe, { type: "area" }),
						/* @__PURE__ */ (0, b.jsxs)("select", {
							value: d,
							"aria-label": "Service area",
							onChange: (e) => f(e.target.value),
							children: [
								/* @__PURE__ */ (0, b.jsx)("option", {
									value: "OR",
									children: "Oregon + Vancouver"
								}),
								/* @__PURE__ */ (0, b.jsx)("option", {
									value: "WA",
									children: "Washington"
								}),
								/* @__PURE__ */ (0, b.jsx)("option", {
									value: "ALL",
									children: "All areas"
								})
							]
						}),
						/* @__PURE__ */ (0, b.jsx)(xe, { type: "down" })
					]
				}), p && /* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("b", { children: te.length }), " organizations"] })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("h2", {
				className: "display",
				children: ["What do you ", /* @__PURE__ */ (0, b.jsx)("em", { children: "need?" })]
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "nz-intro",
				children: "Choose a starting point."
			}),
			/* @__PURE__ */ (0, b.jsx)(Ce, {
				value: l.query,
				set: (e) => u({
					id: "",
					query: e
				})
			}),
			!S && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "nz-starts",
				children: fe.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
					type: "button",
					style: { "--nz": e.accent },
					"aria-expanded": n?.id === e.id,
					"aria-controls": "needz-selection",
					onClick: () => {
						a(null), s(!1), r(n?.id === e.id ? null : e);
					},
					disabled: !p && e.id !== "food",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "nz-route-icon",
							children: /* @__PURE__ */ (0, b.jsx)(xe, { type: e.id })
						}),
						/* @__PURE__ */ (0, b.jsxs)("span", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e.title }), /* @__PURE__ */ (0, b.jsx)("small", { children: e.hint })] }),
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "nz-start-chevron",
							children: /* @__PURE__ */ (0, b.jsx)(xe, { type: "chevron" })
						})
					]
				}, e.id))
			}),
			!n && /* @__PURE__ */ (0, b.jsx)(T, { urgent: re }),
			!S && /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				className: "nz-browse",
				onClick: () => {
					r(null), a(null), s(!0);
				},
				children: "Browse all resources"
			}),
			(n || i || o) && /* @__PURE__ */ (0, b.jsxs)("section", {
				id: "needz-selection",
				tabIndex: -1,
				ref: c,
				className: "nz-selection",
				style: { "--nz": n?.accent || "var(--red)" },
				children: [
					/* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "nz-back",
						onClick: () => {
							r(null), a(null), s(!1);
						},
						children: "Back to all needs"
					}),
					i ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "nz-back",
							onClick: () => a(null),
							children: "Back to results"
						}),
						/* @__PURE__ */ (0, b.jsx)("h3", { children: i.name }),
						/* @__PURE__ */ (0, b.jsx)(Oe, {
							r: i,
							category: n || void 0
						})
					] }) : n?.id === "food" ? /* @__PURE__ */ (0, b.jsx)(ve, {}) : n ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: n.title }), /* @__PURE__ */ (0, b.jsx)(ke, {
						start: n,
						records: te,
						nav: e,
						show: (e) => x(e, n)
					}, n.id + d)] }) : /* @__PURE__ */ (0, b.jsx)(De, {
						rows: te,
						show: x
					}),
					/* @__PURE__ */ (0, b.jsx)(Ee, {})
				]
			}),
			h ? /* @__PURE__ */ (0, b.jsxs)("p", {
				role: "alert",
				children: [
					"Directory unavailable.",
					" ",
					/* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "nz-back",
						onClick: () => y((e) => e + 1),
						children: "Retry"
					})
				]
			}) : p ? S ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(De, {
				rows: ue(te, S),
				show: x
			}), /* @__PURE__ */ (0, b.jsx)(Ee, {})] }) : null : /* @__PURE__ */ (0, b.jsx)("p", {
				role: "status",
				children: "Loading services…"
			})
		]
	});
}
// src/tokens.css?inline
var D = ":root{--blue:#06f;--cyan:#0ff;--magenta:#ff1fa0;--acid-yellow:#d4ff00;--violet:#7b00ff;--orange:#ff7b00;--red:red;--acid-green:#2bff00;--afterz-yellow:#fd0;--z-oled:#000;--z-black:#050506;--ink:#fff;--ink-dim:#b9b9c4;--ink-faint:#76767f;--line:#26262e;--surface:#0b0b0e;--surface-2:#121218;--day-mon:#7b00ff;--day-tue:#06f;--day-wed:#fd0;--day-thu:#0ff;--day-fri:#ff1fa0;--day-sat:#2bff00;--day-sun:#ff7b00;--spectrum-seam:linear-gradient(90deg, #06f, #0ff, #2bff00, #d4ff00, #fd0, #ff7b00, red, #ff1fa0, #7b00ff);--lens-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 36' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='0'/%3E%3Cstop offset='.012' stop-color='%23fff' stop-opacity='.3'/%3E%3Cstop offset='.03' stop-color='%23fff' stop-opacity='.62'/%3E%3Cstop offset='.06' stop-color='%23fff' stop-opacity='.88'/%3E%3Cstop offset='.1' stop-color='%23fff' stop-opacity='1'/%3E%3Cstop offset='.9' stop-color='%23fff' stop-opacity='1'/%3E%3Cstop offset='.94' stop-color='%23fff' stop-opacity='.88'/%3E%3Cstop offset='.97' stop-color='%23fff' stop-opacity='.62'/%3E%3Cstop offset='.988' stop-color='%23fff' stop-opacity='.3'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M0 36L0 26A26 26 0 0 1 26 0L374 0A26 26 0 0 1 400 26L400 36L399.72 31L399.5 26A25.3 25.3 0 0 0 374 1.02C367 0.98 360 1.05 344 1.66C330 1.9 318 2.1 308 2.38C296 2.66 286 2.98 278 3.3C268 3.62 258 3.86 248 4.04C238 4.2 230 4.29 222 4.36C214 4.4 207 4.4 200 4.4C193 4.4 186 4.4 178 4.36C170 4.29 162 4.2 152 4.04C142 3.86 132 3.62 122 3.3C114 2.98 104 2.66 92 2.38C78 2.06 66 1.82 56 1.66C48 1.5 40 1.3 34 1.16C30 1.08 28 1.04 26 1.02A25.3 25.3 0 0 0 0.5 26L0.28 31Z'/%3E%3C/svg%3E\");--spectrum-ring:conic-gradient(from 210deg, #06f, #0ff, #2bff00, #d4ff00, #fd0, #ff7b00, red, #ff1fa0, #7b00ff, #06f);--panel-cyan:#19e3ff;--panel-orange:#ff8c00;--prod-chrome:#aeb7c4;--ink-border-strong:#333;--w-hub:#fff;--w-placez:#fff;--w-afterz:#fd0;--w-outzide:#ff7b00;--w-zaydark:red;--w-mizzed:#ff1fa0;--w-ridez:#ff7b00;--w-houz:#0ff;--w-needz:#2bff00;--w-gigz:#7b00ff;--w-gigz-acid:#d4ff00;--w-glitz:#d4af37;--w-scenez:#2e5bff;--w-heart:#f35;--w-tire-cyan:#0ff;--w-tire-white:#fff;--w-smoke-pink:#ffc7e3;--ease:cubic-bezier(.16, 1, .3, 1);--font-display:\"Barlow Condensed\", \"Arial Narrow\", sans-serif;--font-body:\"Barlow\", \"Helvetica Neue\", sans-serif;--font-mono:\"JetBrains Mono\", ui-monospace, monospace}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{background:#000;margin:0;padding:0}body{font-family:var(--font-body);color:var(--ink);overscroll-behavior:none}button{color:inherit;cursor:pointer;background:0 0;border:none;font-family:inherit}input,textarea,select{font-family:inherit}img{max-width:100%;display:block}a{color:var(--cyan)}#root{min-height:100dvh}.phone{background:var(--z-oled);flex-direction:column;width:100%;max-width:480px;height:100dvh;margin:0 auto;display:flex;position:relative;overflow:hidden}.glass{-webkit-backdrop-filter:blur(18px)saturate(1.3);border:1px solid var(--glass-edge,var(--cyan));background:#050506c7;border-radius:22px}.seam{background:var(--spectrum-seam);border:none;height:2px}.eyebrow{font-family:var(--font-mono);letter-spacing:.22em;text-transform:uppercase;color:var(--ink-faint);font-size:10px}.display{font-family:var(--font-display);text-transform:uppercase;letter-spacing:.01em}.mono{font-family:var(--font-mono)}.btn-word{border:1px solid var(--btn-edge,var(--cyan));background:var(--z-black);min-height:44px;font-family:var(--font-display);letter-spacing:.08em;text-transform:uppercase;border-radius:22px;justify-content:center;align-items:center;gap:8px;padding:0 18px;font-size:17px;font-weight:700;display:inline-flex}.btn-word:active{transform:scale(.98)}.chip{border:1px solid var(--chip-edge,var(--line));min-height:30px;font-family:var(--font-mono);letter-spacing:.06em;white-space:nowrap;background:#050506b8;border-radius:999px;align-items:center;gap:6px;padding:3px 10px;font-size:11px;display:inline-flex}.heart-btn{border:1px solid var(--orange);background:#050506b8;border-radius:50%;flex:none;justify-content:center;align-items:center;width:44px;height:44px;display:inline-flex}.heart-btn svg{width:20px;height:20px}.heart-btn .heart-fill{fill:none;stroke:var(--drawer-accent,var(--orange));stroke-width:2px;transition:stroke .5s var(--ease), fill .5s var(--ease)}.heart-btn.on .heart-fill{fill:var(--drawer-accent,var(--red));stroke:var(--drawer-accent,var(--red))}.stub-note{border:1px dashed var(--ink-faint);color:var(--ink-dim);border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.45}.stub-note b{color:var(--ink);font-family:var(--font-mono);letter-spacing:.18em;margin-bottom:4px;font-size:10px;display:block}@media (prefers-reduced-motion:reduce){*,:before,:after{transition-duration:.01ms!important;animation-duration:.01ms!important}}.maplibregl-ctrl-attrib{color:#9a9aa2!important;background:#050506c7!important;font-size:9.5px!important}.maplibregl-ctrl-attrib a{color:#c9c9cf!important}.maplibregl-ctrl-attrib-button{filter:invert(.8)}.boardz-punk-scope{--text-hi:#fff;--text-mid:#ababab;--ab-accent:var(--magenta)}.section-title{align-items:center;gap:8px;min-width:0;display:inline-flex}.section-mark{object-fit:contain;width:24px;height:24px;display:block}.project-links{flex-wrap:wrap;align-items:center;gap:.5rem;padding:1rem;display:flex}.project-links a{align-items:center;min-height:44px;display:inline-flex}", je = ".nz-directory,.nz-category,.nz-details{--nz:var(--card-edge,var(--w-needz));--nz-label:var(--nz);--nz-on-fill:var(--z-black);--nz-edge:color-mix(in srgb, var(--nz) 28%, var(--line));--nz-wash:color-mix(in srgb, var(--nz) 7%, var(--surface));min-width:0;color:var(--ink);font-family:var(--font-body);overflow-wrap:anywhere}:is(.nz-category,.nz-details):is([data-category=work],[data-category=people]){--nz-label:var(--ink);--nz-on-fill:var(--ink)}.nz-directory{--nz:var(--w-needz);gap:8px;padding:0 16px 16px;display:grid}.nz-heading,.nz-region,.nz-results-head,.nz-search,.nz-quick-call,.nz-row-hours,.nz-provider-head,.nz-talk-trigger{align-items:center;display:flex}.nz-directory svg,.nz-category svg,.nz-details svg{flex:none;width:20px;height:20px}.nz-directory :is(button,a,select):focus-visible,.nz-category :is(a,summary):focus-visible,.nz-details :is(a,summary):focus-visible{outline:2px solid var(--nz);outline-offset:-2px}.nz-heading{justify-content:space-between;gap:8px;min-width:0}.nz-heading>span,.nz-results-head small{color:var(--ink-dim);font:400 13px/1.25 var(--font-body)}.nz-heading>span b{font:400 12px var(--font-mono);color:var(--ink)}.nz-region{min-height:44px;color:var(--nz);flex:none;position:relative}.nz-region>svg{pointer-events:none;width:15px;height:15px;position:absolute;left:0}.nz-region>svg:last-child{width:12px;height:12px;color:var(--ink-dim);left:auto;right:2px}.nz-region select{appearance:none;min-height:44px;color:var(--ink);font:600 14px var(--font-body);cursor:pointer;background:0 0;border:0;border-radius:0;padding:0 19px 0 21px}.nz-region option{color:var(--ink);background:var(--z-black)}.nz-directory>h2{font:800 clamp(28px, 8vw, 38px)/1 var(--font-display);letter-spacing:-.01em;margin:-3px 0 2px}.nz-directory>h2 em{color:var(--nz);font-style:normal}.nz-search{border:1px solid var(--line);background:var(--surface-2);border-radius:22px;gap:9px;min-height:44px;padding:0 5px 0 14px;box-shadow:inset 0 1px #ffffff0d}.nz-search:focus-within{border-color:var(--nz)}.nz-search>svg{width:18px;height:18px;color:var(--ink-dim)}.nz-search input{min-width:0;height:42px;color:var(--ink);font:400 16px/1.2 var(--font-body);background:0 0;border:0;outline:none;flex:1;padding:0}.nz-search input::placeholder{opacity:1;color:var(--ink-dim)}.nz-search input::-webkit-search-cancel-button{display:none}.nz-search button{min-width:44px;min-height:44px;color:var(--ink);font-size:23px}.nz-starts{isolation:isolate;border:1px solid var(--line);background:var(--line);border-radius:16px;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;display:grid;overflow:hidden;box-shadow:0 3px 10px #0000003d}.nz-starts>button{text-align:left;background:color-mix(in srgb, var(--nz) 6%, var(--surface));min-width:0;min-height:58px;box-shadow:inset 2px 0 var(--nz);grid-template-columns:23px minmax(0,1fr);align-items:center;gap:8px;padding:6px 9px;display:grid}.nz-starts>button:is(:hover,:focus-visible){background:color-mix(in srgb, var(--nz) 15%, var(--surface))}.nz-provider:focus-within{background:var(--nz-wash)}.nz-route-icon{color:var(--nz);place-items:center;display:grid}.nz-starts strong,.nz-starts small{display:block}.nz-starts strong{font:600 clamp(13px, 3.7vw, 16px)/1.13 var(--font-body);color:var(--ink)}.nz-starts small{font:400 12px/1.15 var(--font-body);color:var(--ink-dim);margin-top:3px}.nz-talk{border:1px solid var(--nz-edge);background:linear-gradient(105deg, var(--nz-wash), var(--surface) 75%);border-radius:22px;align-self:start;min-width:0;overflow:hidden}.nz-talk-trigger{text-align:left;width:100%;min-height:44px;color:var(--ink);font:600 15px/1.2 var(--font-body);gap:9px;padding:5px 13px}.nz-talk-trigger>svg{color:var(--nz)}.nz-disclosure{color:var(--nz);place-items:center;margin-left:auto;display:grid}.nz-disclosure svg{width:16px;height:16px}.nz-talk.is-open .nz-disclosure{transform:rotate(180deg)}.nz-talk-body{border-top:1px solid var(--nz-edge);padding:10px 14px 8px}.nz-talk-body h3,.nz-results-head h3,.nz-first-step h4{font:700 22px/1.06 var(--font-display);text-transform:uppercase;letter-spacing:.01em;margin:0}.nz-talk-body p,.nz-category p,.nz-details p{color:var(--ink-dim);font:400 15px/1.42 var(--font-body);margin:.3em 0 .55em}.nz-talk-body .nz-line{border-top:1px solid var(--line);padding:9px 0}.nz-line>strong,.nz-fold h4{font:600 16px/1.2 var(--font-body);color:var(--ink)}.nz-talk-body .nz-emergency{margin-bottom:0}.nz-actions,.nz-links{flex-wrap:wrap;align-items:center;gap:6px;display:flex}.nz-contact,.nz-more,.nz-links button{border:1px solid var(--nz-edge);min-width:44px;min-height:44px;font:700 16px/1.1 var(--font-display);letter-spacing:.025em;text-align:center;color:var(--ink);background:var(--z-black);border-radius:22px;justify-content:center;align-items:center;gap:6px;padding:5px 13px;text-decoration:none;display:inline-flex}.nz-contact svg{width:15px;height:15px}.nz-actions>.nz-call:first-child{background:var(--nz);color:var(--nz-on-fill);border-color:var(--nz)}.nz-back,.nz-more{color:var(--nz-label);min-height:44px}.nz-actions>a:not(.nz-contact),.nz-emergency>a,.nz-source a,.nz-fold section>a{min-height:44px;color:var(--nz-label);text-underline-offset:.15em;align-items:center;text-decoration-thickness:1px;display:inline-flex}.nz-category,.nz-details{gap:14px;display:grid}.nz-first-step{padding:0 0 2px}.nz-first-step h4{margin-bottom:5px;font-size:20px}.nz-first-step p{color:var(--ink-dim);margin:0}.nz-options{flex-wrap:wrap;align-items:center;gap:4px;display:flex}.nz-options button{border:1px solid var(--line);background:var(--surface);min-width:44px;min-height:44px;color:var(--ink-dim);font:400 12px/1.15 var(--font-mono);border-radius:999px;justify-content:center;align-items:center;padding:0 10px;display:inline-flex}.nz-options button[aria-pressed=true]{color:var(--nz-label);border-color:var(--nz);background:var(--nz-wash)}.nz-links button{flex:1}.nz-results-head{justify-content:space-between;gap:7px;padding-bottom:9px}.nz-organizations{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.nz-provider{aspect-ratio:4/5;border:1px solid var(--line);background:var(--surface);border-radius:16px;flex-direction:column;min-width:0;display:flex;position:relative;overflow:hidden}.nz-provider-open{text-align:left;width:100%;min-width:0;min-height:0;color:var(--ink);flex-direction:column;flex:1;align-items:stretch;padding:0;display:flex}.nz-id,.nz-logo-field{isolation:isolate;background:radial-gradient(ellipse at 44% 0%, #ffffff21, transparent 73%), var(--surface-2);place-items:center;display:grid;position:relative;overflow:hidden}.nz-id{aspect-ratio:3;border-bottom:1px solid var(--line);flex:none;grid-template:minmax(0,1fr)/minmax(0,1fr);width:100%;padding:2px 16px}.nz-profile-arrow{color:var(--ink-dim);position:absolute;top:7px;right:7px}.nz-profile-arrow svg{width:13px;height:13px}.nz-mark,.nz-monogram{aspect-ratio:128/80;width:88px;max-width:100%;display:block}.nz-id>.nz-mark{width:auto;height:100%}.nz-mark{background-repeat:no-repeat;background-size:1000% 1000%}.nz-monogram{color:var(--nz);font:800 23px var(--font-display);place-items:center;display:grid}.nz-provider-copy{grid-auto-rows:max-content;align-content:start;gap:4px;min-height:0;padding:9px 10px;display:grid;overflow:hidden}.nz-provider-copy strong,.nz-provider-copy small,.nz-row-hours>span{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.nz-provider-copy strong{color:var(--ink);font:600 16px/1.13 var(--font-body)}.nz-provider-copy small{color:var(--ink-dim);font:400 12px/1.2 var(--font-body)}.nz-row-hours{color:var(--ink-dim);font:400 11px/1.2 var(--font-body);gap:4px}.nz-row-hours svg{width:12px;height:12px}.nz-row-hours>span{-webkit-line-clamp:1}.nz-quick-call{border-top:1px solid var(--line);min-height:44px;color:var(--nz-label);font:400 12px/1.15 var(--font-mono);flex:none;gap:6px;padding:4px 10px;text-decoration:none}.nz-quick-call svg{color:var(--nz);width:14px;height:14px}.nz-more{margin:10px 0 0}.nz-provider-head{gap:13px}.nz-provider-head .nz-logo-field{aspect-ratio:5/3;border:1px solid var(--line);border-radius:12px;flex:none;width:76px;padding:3px 8px}.nz-provider-head p{color:var(--ink);margin:0;font-weight:600}.nz-facts{background:var(--surface);border-radius:16px;margin:0;padding:0 12px}.nz-facts>div{grid-template-columns:minmax(56px,22%) minmax(0,1fr);align-items:baseline;gap:9px;padding:10px 0;display:grid}.nz-facts>div+div{border-top:1px solid var(--line)}.nz-facts dt,.nz-facts dd{font:400 14px/1.36 var(--font-body);margin:0}.nz-facts dt{color:var(--ink-dim)}.nz-facts dd a{min-height:44px;color:var(--ink);-webkit-text-decoration-color:var(--nz-edge);text-decoration-color:var(--nz-edge);text-underline-offset:.2em;align-items:center;display:flex}.nz-fold{border-top:1px solid var(--line)}.nz-fold summary,.nz-talk-body details summary{cursor:pointer;min-height:44px;color:var(--ink);font:600 16px/1.2 var(--font-body);padding:12px 0}.nz-fold summary small{font:400 12px var(--font-mono);color:var(--ink-dim);margin-left:5px}.nz-fold section{border-top:1px solid var(--line);padding:12px 0}.nz-fold h4{margin:0 0 4px}.nz-fold .nz-actions{margin-top:4px}.nz-source{border-top:1px solid var(--line);font:400 12px/1.3 var(--font-body);color:var(--ink-dim);padding-top:3px}.nz-source a{color:var(--ink-dim)}@media (width<=385px){.nz-provider-copy:has(.nz-row-hours) small{-webkit-line-clamp:1}}@media (width<=355px){.nz-directory{padding-inline:12px}.nz-starts>button{grid-template-columns:17px minmax(0,1fr);gap:5px;padding-inline:6px}.nz-route-icon svg{width:17px;height:17px}.nz-starts small{font-size:11px}.nz-provider-copy{gap:3px;min-height:0;padding:7px;overflow:hidden}.nz-provider-copy strong{font-size:14px}.nz-quick-call{padding-inline:7px;font-size:11px}}@media (height<=740px){.mdock.drawer[data-detent=tall] .wheel-hero-header .wheel-hero[data-world=needz]{height:46px}.nz-directory{grid-template-columns:auto minmax(0,1fr);align-items:center;gap:4px 7px}.nz-heading{display:contents}.nz-heading>span{display:none}.nz-directory>h2{justify-self:end;margin:0;font-size:clamp(20px,6.4vw,29px)}.nz-directory>:not(.nz-heading,h2){grid-column:1/-1}.nz-starts>button{min-height:44px;padding-block:2px}}.nz-directory{--nz:var(--red);gap:12px;padding-top:12px}.nz-intro{color:var(--ink-dim);font:400 17px/1.4 var(--font-body);margin:0 0 3px}.nz-starts{box-shadow:none;background:0 0;border:0;border-radius:0;flex-direction:column;gap:0;display:flex}.nz-starts>button{border-bottom:1px solid var(--line);min-height:76px;box-shadow:none;background:0 0;grid-template-columns:30px minmax(0,1fr);gap:16px;padding:13px 4px}.nz-starts>button[aria-expanded=true]{background:color-mix(in srgb,var(--nz) 8%,transparent)}.nz-route-icon svg{width:27px;height:27px}.nz-starts strong{font:700 23px/1.1 var(--font-display);text-transform:uppercase}.nz-starts small{font:400 15px/1.35 var(--font-body)}.nz-talk{--nz:var(--red);border-color:var(--red);background:var(--z-black);border-radius:16px}.nz-talk-trigger{min-height:56px;font:700 20px/1.2 var(--font-display)}.nz-browse{min-height:44px;color:var(--ink-dim);font:400 16px var(--font-body);justify-self:start;text-decoration:underline}.nz-selection{gap:14px;scroll-margin-top:12px;display:grid}.nz-selection h3{font:700 29px/1.1 var(--font-display);margin:0}.nz-organizations{grid-template-columns:minmax(0,1fr)}.nz-provider{--nz-edge:color-mix(in srgb,var(--nz) 50%,var(--line));aspect-ratio:auto;border-color:var(--nz-edge)}.nz-id{aspect-ratio:2.6;border-color:var(--nz-edge);background:linear-gradient(135deg,color-mix(in srgb,var(--nz) 12%,var(--surface)),var(--surface))}.nz-id>.nz-mark{width:150px}.nz-provider-copy{padding:14px}.nz-provider-copy strong{font:700 25px/1.1 var(--font-display)}.nz-provider-copy small{font-size:15px}.nz-quick-call{border-color:var(--nz-edge)}.nz-safety{border:1px solid var(--line);color:var(--ink-dim);border-radius:12px;margin:8px 0;padding:14px}.nz-safety summary{cursor:pointer;min-height:44px;color:var(--ink);font:600 18px var(--font-body);align-items:center;display:flex}.nz-food{--nz:var(--orange);gap:14px;display:grid}.nz-food h4{font:700 24px/1.15 var(--font-display);margin:0}.nz-food p{font:400 16px/1.45 var(--font-body);margin:0}.nz-food form{gap:10px;display:grid}.nz-food label{font:600 14px var(--font-body)}.nz-zip{gap:8px;display:flex}.nz-zip input{border:1px solid var(--line);width:0;min-width:0;min-height:48px;color:var(--ink);background:var(--surface);font:400 18px var(--font-body);border-radius:12px;flex:1;padding:10px 14px}.nz-food .nz-options{gap:8px}.nz-food-row{border-bottom:1px solid var(--line);gap:8px;padding:18px 0;display:grid}.nz-food-row small{color:var(--orange);font:400 12px var(--font-mono)}.nz-food .nz-actions a{min-height:44px;color:var(--ink);text-underline-offset:4px;align-items:center;display:inline-flex}.nz-food-notes{white-space:pre-line;color:var(--ink-dim)}.nz-food .nz-food-source{color:var(--ink-dim);font-size:12px}.nz-benefits{border-top:1px solid var(--line);gap:10px;padding-top:14px;display:grid}@media (width<=355px){.nz-starts>button{grid-template-columns:27px minmax(0,1fr);gap:12px;padding:12px 4px}.nz-starts small{font-size:14px}.nz-starts strong{font-size:23px}}@media (height<=740px){.nz-directory{grid-template-columns:minmax(0,1fr);display:grid}.nz-heading{display:flex}.nz-heading>span{display:block}.nz-directory>h2{justify-self:start;font-size:32px}.nz-starts>button{min-height:76px;padding-block:13px}}.nz-starts>button{grid-template-columns:30px minmax(0,1fr) 20px}.nz-start-chevron{color:var(--ink-dim)}.nz-selection{outline:none;min-height:calc(100dvh - 240px)}", Me = class extends HTMLElement {
	root = null;
	connectedCallback() {
		if (this.root) return;
		let e = this.shadowRoot || this.attachShadow({ mode: "open" }), t = document.createElement("style");
		t.textContent = D.replaceAll(":root", ":host") + "\n" + je + "\n:host{display:block;color:var(--ink);background:var(--z-black);font-family:var(--font-body)} button:disabled{opacity:.45;cursor:wait}";
		let n = document.createElement("div");
		e.replaceChildren(t, n), this.root = (0, v.createRoot)(n), this.root.render(/* @__PURE__ */ (0, b.jsx)(S, { children: /* @__PURE__ */ (0, b.jsx)(Ae, { embedded: !0 }) }));
	}
	disconnectedCallback() {
		queueMicrotask(() => {
			this.isConnected || (this.root?.unmount(), this.root = null);
		});
	}
};
customElements.get("needz-demo") || customElements.define("needz-demo", Me);
