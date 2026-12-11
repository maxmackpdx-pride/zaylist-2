(()=>{var U1=Object.create;var o_=Object.defineProperty;var O1=Object.getOwnPropertyDescriptor;var I1=Object.getOwnPropertyNames;var P1=Object.getPrototypeOf,B1=Object.prototype.hasOwnProperty;var Ji=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var z1=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of I1(t))!B1.call(e,s)&&s!==n&&o_(e,s,{get:()=>t[s],enumerable:!(i=O1(t,s))||i.enumerable});return e};var Ki=(e,t,n)=>(n=e!=null?U1(P1(e)):{},z1(t||!e||!e.__esModule?o_(n,"default",{value:e,enumerable:!0}):n,e));var x_=Ji(kt=>{"use strict";var Id=Symbol.for("react.transitional.element"),F1=Symbol.for("react.portal"),H1=Symbol.for("react.fragment"),G1=Symbol.for("react.strict_mode"),V1=Symbol.for("react.profiler"),k1=Symbol.for("react.consumer"),X1=Symbol.for("react.context"),W1=Symbol.for("react.forward_ref"),q1=Symbol.for("react.suspense"),Y1=Symbol.for("react.memo"),f_=Symbol.for("react.lazy"),Z1=Symbol.for("react.activity"),J1=Symbol.for("react.view_transition"),l_=Symbol.iterator;function K1(e){return e===null||typeof e!="object"?null:(e=l_&&e[l_]||e["@@iterator"],typeof e=="function"?e:null)}var d_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},p_=Object.assign,m_={};function Pr(e,t,n){this.props=e,this.context=t,this.refs=m_,this.updater=n||d_}Pr.prototype.isReactComponent={};Pr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Pr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function g_(){}g_.prototype=Pr.prototype;function Pd(e,t,n){this.props=e,this.context=t,this.refs=m_,this.updater=n||d_}var Bd=Pd.prototype=new g_;Bd.constructor=Pd;p_(Bd,Pr.prototype);Bd.isPureReactComponent=!0;var c_=Array.isArray;function Od(){}var Re={H:null,A:null,T:null,S:null},__=Object.prototype.hasOwnProperty;function zd(e,t,n){var i=n.ref;return{$$typeof:Id,type:e,key:t,ref:i!==void 0?i:null,props:n}}function Q1(e,t){return zd(e.type,t,e.props)}function Fd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Id}function j1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var u_=/\/+/g;function Ud(e,t){return typeof e=="object"&&e!==null&&e.key!=null?j1(""+e.key):t.toString(36)}function $1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Od,Od):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ir(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Id:case F1:r=!0;break;case f_:return r=e._init,Ir(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Ud(e,0):i,c_(s)?(n="",r!=null&&(n=r.replace(u_,"$&/")+"/"),Ir(s,t,n,"",function(c){return c})):s!=null&&(Fd(s)&&(s=Q1(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(u_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(c_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Ud(i,l),r+=Ir(i,t,n,a,s);else if(l=K1(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Ud(i,l++),r+=Ir(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Ir($1(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function jc(e,t,n){if(e==null)return e;var i=[],s=0;return Ir(e,i,"","",function(a){return t.call(n,a,s++)}),i}function tT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var h_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function v_(e){var t=Re.T,n={};n.types=t!==null?t.types:null,Re.T=n;try{var i=e(),s=Re.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Od,h_)}catch(a){h_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Re.T=t}}function y_(e){var t=Re.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else v_(y_.bind(null,e))}var eT={map:jc,forEach:function(e,t,n){jc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return jc(e,function(){t++}),t},toArray:function(e){return jc(e,function(t){return t})||[]},only:function(e){if(!Fd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=Z1;kt.Children=eT;kt.Component=Pr;kt.Fragment=H1;kt.Profiler=V1;kt.PureComponent=Pd;kt.StrictMode=G1;kt.Suspense=q1;kt.ViewTransition=J1;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Re;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Re.H.useMemoCache(e)}};kt.addTransitionType=y_;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=p_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!__.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return zd(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:X1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:k1,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)__.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return zd(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:W1,render:e}};kt.isValidElement=Fd;kt.lazy=function(e){return{$$typeof:f_,_payload:{_status:-1,_result:e},_init:tT}};kt.memo=function(e,t){return{$$typeof:Y1,type:e,compare:t===void 0?null:t}};kt.startTransition=v_;kt.unstable_useCacheRefresh=function(){return Re.H.useCacheRefresh()};kt.use=function(e){return Re.H.use(e)};kt.useActionState=function(e,t,n){return Re.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return Re.H.useCallback(e,t)};kt.useContext=function(e){return Re.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return Re.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return Re.H.useEffect(e,t)};kt.useEffectEvent=function(e){return Re.H.useEffectEvent(e)};kt.useId=function(){return Re.H.useId()};kt.useImperativeHandle=function(e,t,n){return Re.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return Re.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return Re.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return Re.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return Re.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return Re.H.useReducer(e,t,n)};kt.useRef=function(e){return Re.H.useRef(e)};kt.useState=function(e){return Re.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return Re.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return Re.H.useTransition()};kt.version="19.3.1"});var Br=Ji((KN,S_)=>{"use strict";S_.exports=x_()});var D_=Ji(ze=>{"use strict";function kd(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<$c(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Qi(e){return e.length===0?null:e[0]}function eu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>$c(o,n))l<s&&0>$c(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>$c(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function $c(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(M_=performance,ze.unstable_now=function(){return M_.now()}):(Hd=Date,b_=Hd.now(),ze.unstable_now=function(){return Hd.now()-b_});var M_,Hd,b_,Ms=[],js=[],nT=1,mi=null,wn=3,Xd=!1,gl=!1,_l=!1,Wd=!1,A_=typeof setTimeout=="function"?setTimeout:null,w_=typeof clearTimeout=="function"?clearTimeout:null,T_=typeof setImmediate<"u"?setImmediate:null;function tu(e){for(var t=Qi(js);t!==null;){if(t.callback===null)eu(js);else if(t.startTime<=e)eu(js),t.sortIndex=t.expirationTime,kd(Ms,t);else break;t=Qi(js)}}function qd(e){if(_l=!1,tu(e),!gl)if(Qi(Ms)!==null)gl=!0,Fr||(Fr=!0,zr());else{var t=Qi(js);t!==null&&Yd(qd,t.startTime-e)}}var Fr=!1,vl=-1,R_=5,C_=-1;function N_(){return Wd?!0:!(ze.unstable_now()-C_<R_)}function Gd(){if(Wd=!1,Fr){var e=ze.unstable_now();C_=e;var t=!0;try{t:{gl=!1,_l&&(_l=!1,w_(vl),vl=-1),Xd=!0;var n=wn;try{e:{for(tu(e),mi=Qi(Ms);mi!==null&&!(mi.expirationTime>e&&N_());){var i=mi.callback;if(typeof i=="function"){mi.callback=null,wn=mi.priorityLevel;var s=i(mi.expirationTime<=e);if(e=ze.unstable_now(),typeof s=="function"){mi.callback=s,tu(e),t=!0;break e}mi===Qi(Ms)&&eu(Ms),tu(e)}else eu(Ms);mi=Qi(Ms)}if(mi!==null)t=!0;else{var a=Qi(js);a!==null&&Yd(qd,a.startTime-e),t=!1}}break t}finally{mi=null,wn=n,Xd=!1}t=void 0}}finally{t?zr():Fr=!1}}}var zr;typeof T_=="function"?zr=function(){T_(Gd)}:typeof MessageChannel<"u"?(Vd=new MessageChannel,E_=Vd.port2,Vd.port1.onmessage=Gd,zr=function(){E_.postMessage(null)}):zr=function(){A_(Gd,0)};var Vd,E_;function Yd(e,t){vl=A_(function(){e(ze.unstable_now())},t)}ze.unstable_IdlePriority=5;ze.unstable_ImmediatePriority=1;ze.unstable_LowPriority=4;ze.unstable_NormalPriority=3;ze.unstable_Profiling=null;ze.unstable_UserBlockingPriority=2;ze.unstable_cancelCallback=function(e){e.callback=null};ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R_=0<e?Math.floor(1e3/e):5};ze.unstable_getCurrentPriorityLevel=function(){return wn};ze.unstable_next=function(e){switch(wn){case 1:case 2:case 3:var t=3;break;default:t=wn}var n=wn;wn=t;try{return e()}finally{wn=n}};ze.unstable_requestPaint=function(){Wd=!0};ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=wn;wn=e;try{return t()}finally{wn=n}};ze.unstable_scheduleCallback=function(e,t,n){var i=ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:nT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,kd(js,e),Qi(Ms)===null&&e===Qi(js)&&(_l?(w_(vl),vl=-1):_l=!0,Yd(qd,n-i))):(e.sortIndex=s,kd(Ms,e),gl||Xd||(gl=!0,Fr||(Fr=!0,zr()))),e};ze.unstable_shouldYield=N_;ze.unstable_wrapCallback=function(e){var t=wn;return function(){var n=wn;wn=t;try{return e.apply(this,arguments)}finally{wn=n}}}});var U_=Ji((jN,L_)=>{"use strict";L_.exports=D_()});var P_=Ji(Rn=>{"use strict";var iT=Br();function I_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function $s(){}var In={d:{f:$s,r:function(){throw Error(I_(522))},D:$s,C:$s,L:$s,m:$s,X:$s,S:$s,M:$s},p:0,findDOMNode:null},sT=Symbol.for("react.portal"),aT=Symbol.for("react.recoverable"),O_=Symbol.for("react.optimistic_key");function rT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sT,key:i==null?null:i===O_?O_:""+i,children:e,containerInfo:t,implementation:n}}var yl=iT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function nu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=In;Rn.browser=function(e){return{$$typeof:aT,_reason:e}};Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(I_(299));return rT(e,t,null,n)};Rn.flushSync=function(e){var t=yl.T,n=In.p;try{if(yl.T=null,In.p=2,e)return e()}finally{yl.T=t,In.p=n,In.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,In.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&In.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=nu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?In.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&In.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=nu(t.as,t.crossOrigin);In.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&In.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=nu(n,t.crossOrigin);In.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=nu(t.as,t.crossOrigin);In.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else In.d.m(e)};Rn.requestFormReset=function(e){In.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return yl.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return yl.H.useHostTransitionStatus()};Rn.version="19.3.1"});var F_=Ji((tD,z_)=>{"use strict";function B_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(B_)}catch(e){console.error(e)}}B_(),z_.exports=P_()});var EM=Ji(Bh=>{"use strict";var an=U_(),Ty=Br(),oT=F_();function ot(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ey(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function rc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Ay(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function wy(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function H_(e){if(rc(e)!==e)throw Error(ot(188))}function lT(e){var t=e.alternate;if(!t){if(t=rc(e),t===null)throw Error(ot(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return H_(s),e;if(a===i)return H_(s),t;a=a.sibling}throw Error(ot(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(ot(189))}}if(n.alternate!==i)throw Error(ot(190))}if(n.tag!==3)throw Error(ot(188));return n.stateNode.current===n?e:t}function Ry(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Ry(e),t!==null)return t;e=e.sibling}return null}function Qn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Qn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function pr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function G_(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Cy(e){var t=[null,null],n=pr(e);return n===null||Ny(t,e,n.child,{foundSelf:!1}),t}function Ny(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Ny(e,t,n.child,i))return!0;n=n.sibling}return!1}function sn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(ot(559))}}var qr=null,Ep=null;function cT(e,t,n){return e===n?!0:e===t?(qr=e,!0):!1}function uT(e,t,n){return e===n?(Ep=e,!1):e===t?(Ep!==null&&(qr=e),!0):!1}function V_(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ap(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var be=Object.assign,hT=Symbol.for("react.element"),iu=Symbol.for("react.transitional.element"),Al=Symbol.for("react.portal"),Yr=Symbol.for("react.fragment"),Dy=Symbol.for("react.strict_mode"),wp=Symbol.for("react.profiler"),Ly=Symbol.for("react.consumer"),is=Symbol.for("react.context"),Pm=Symbol.for("react.forward_ref"),Rp=Symbol.for("react.suspense"),Cp=Symbol.for("react.suspense_list"),Bm=Symbol.for("react.memo"),ia=Symbol.for("react.lazy"),Np=Symbol.for("react.activity"),fT=Symbol.for("react.legacy_hidden"),dT=Symbol.for("react.memo_cache_sentinel"),Dp=Symbol.for("react.view_transition"),pT=Symbol.for("react.recoverable"),k_=Symbol.iterator;function xl(e){return e===null||typeof e!="object"?null:(e=k_&&e[k_]||e["@@iterator"],typeof e=="function"?e:null)}var mT=Symbol.for("react.client.reference");function Lp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===mT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Yr:return"Fragment";case wp:return"Profiler";case Dy:return"StrictMode";case Rp:return"Suspense";case Cp:return"SuspenseList";case Np:return"Activity";case Dp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Al:return"Portal";case is:return e.displayName||"Context";case Ly:return(e._context.displayName||"Context")+".Consumer";case Pm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Bm:return t=e.displayName||null,t!==null?t:Lp(e.type)||"Memo";case ia:t=e._payload,e=e._init;try{return Lp(e(t))}catch{}}return null}var wl=Array.isArray,zt=Ty.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe=oT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,er={pending:!1,data:null,method:null,action:null},Up=[],Zr=-1;function us(e){return{current:e}}function yn(e){0>Zr||(e.current=Up[Zr],Up[Zr]=null,Zr--)}function De(e,t){Zr++,Up[Zr]=e.current,e.current=t}var os=us(null),Xl=us(null),fa=us(null),ku=us(null);function Xu(e,t){switch(De(fa,t),De(Xl,e),De(os,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?iy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=iy(t),e=tM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn(os),De(os,e)}function mo(){yn(os),yn(Xl),yn(fa)}function Op(e){var t=e.memoizedState;t!==null&&(Eo._currentValue=t.memoizedState,De(ku,e)),t=os.current;var n=tM(t,e.type);t!==n&&(De(Xl,e),De(os,n))}function Wu(e){Xl.current===e&&(yn(os),yn(Xl)),ku.current===e&&(yn(ku),Eo._currentValue=er)}var Zd,X_;function ea(e){if(Zd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Zd=t&&t[1]||"",X_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zd+e+X_}var Jd=!1;function Kd(e,t){if(!e||Jd)return"";Jd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var u=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){u=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{Jd=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ea(n):""}function gT(e,t){switch(e.tag){case 26:case 27:case 5:return ea(e.type);case 16:return ea("Lazy");case 13:return e.child!==t&&t!==null?ea("Suspense Fallback"):ea("Suspense");case 19:return ea("SuspenseList");case 0:case 15:return Kd(e.type,!1);case 11:return Kd(e.type.render,!1);case 1:return Kd(e.type,!0);case 31:return ea("Activity");case 30:return ea("ViewTransition");default:return""}}function W_(e){try{var t="",n=null;do t+=gT(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Ip=Object.prototype.hasOwnProperty,zm=an.unstable_scheduleCallback,Qd=an.unstable_cancelCallback,_T=an.unstable_shouldYield,vT=an.unstable_requestPaint,si=an.unstable_now,yT=an.unstable_getCurrentPriorityLevel,Uy=an.unstable_ImmediatePriority,Oy=an.unstable_UserBlockingPriority,qu=an.unstable_NormalPriority,xT=an.unstable_LowPriority,Iy=an.unstable_IdlePriority,ST=an.log,MT=an.unstable_setDisableYieldValue,oc=null,ai=null;function ra(e){if(typeof ST=="function"&&MT(e),ai&&typeof ai.setStrictMode=="function")try{ai.setStrictMode(oc,e)}catch{}}var ri=Math.clz32?Math.clz32:ET,bT=Math.log,TT=Math.LN2;function ET(e){return e>>>=0,e===0?32:31-(bT(e)/TT|0)|0}var su=256,au=262144,ru=4194304;function Ka(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function vh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Ka(i):(r&=o,r!==0?s=Ka(r):n||(n=o&~e,n!==0&&(s=Ka(n))))):(o=i&~a,o!==0?s=Ka(o):r!==0?s=Ka(r):n||(n=i&~e,n!==0&&(s=Ka(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function lc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Py(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ri(n),s=1<<i;t|=e[i],n&=~s}return t}function AT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function By(){var e=ru;return ru<<=1,(ru&62914560)===0&&(ru=4194304),e}function jd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function cc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wT(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-ri(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&zy(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function zy(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ri(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Fy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ri(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Hy(e,t){var n=t&-t;return n=(n&42)!==0?1:Fm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Fm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Hm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Gy(){var e=fe.p;return e!==0?e:(e=window.event,e===void 0?32:MM(e.type))}function q_(e,t){var n=fe.p;try{return fe.p=e,t()}finally{fe.p=n}}var Is=Math.random().toString(36).slice(2),_n="__reactFiber$"+Is,jn="__reactProps$"+Is,Ro="__reactContainer$"+Is,Y_="__reactEvents$"+Is,RT="__reactListeners$"+Is,CT="__reactHandles$"+Is,Z_="__reactResources$"+Is,uc="__reactMarker$"+Is,Yu="__reactLoad$"+Is;function yh(e){delete e[_n],delete e[jn],delete e[RT],delete e[CT]}function $a(e){var t;if(t=e[_n])return t;for(var n=e.parentNode;n;){if(t=n[Ro]||n[_n]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=hy(e);e!==null;){if(n=e[_n])return n;e=hy(e)}return t}e=n,n=e.parentNode}return null}function Co(e){if(e=e[_n]||e[Ro]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Rl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(ot(33))}function so(e){var t=e[Z_];return t||(t=e[Z_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function hn(e){e[uc]=!0}function Vy(e){e[Yu]=void 0}var ky=new Set,Xy={};function mr(e,t){go(e,t),go(e+"Capture",t)}function go(e,t){for(Xy[e]=t,e=0;e<t.length;e++)ky.add(t[e])}var NT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),J_={},K_={};function DT(e){return Ip.call(K_,e)?!0:Ip.call(J_,e)?!1:NT.test(e)?K_[e]=!0:(J_[e]=!0,!1)}var le=!1;function Q_(){var e=le;return le=!1,e}function Tu(e,t,n){if(DT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ou(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function bs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LT(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pp(e){if(!e._valueTracker){var t=Wy(e)?"checked":"value";e._valueTracker=LT(e,t,""+e[t])}}function qy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Wy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var UT=/[\n"\\]/g;function xi(e){return e.replace(UT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Bp(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?$d(e,ti(e.value)):$d(e,ti(t)):n!=null?$d(e,ti(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function Yy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Pp(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Pp(e)}function $d(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ao(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Zy(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function Jy(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(ot(92));if(wl(i)){if(1<i.length)throw Error(ot(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Pp(e)}function _o(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var OT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function j_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||OT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ky(e,t,n){if(t!=null&&typeof t!="object")throw Error(ot(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",le=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(j_(e,s,i),le=!0)}else for(var a in t)t.hasOwnProperty(a)&&j_(e,a,t[a])}function Gm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var IT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Eu(e){return PT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ss(){}var zp=null;function Vm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Jr=null,ro=null;function $_(e){var t=Co(e);if(t&&(e=t.stateNode)){var n=e[jn]||null;t:switch(e=t.stateNode,t.type){case"input":if(Bp(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+xi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[jn]||null;if(!s)throw Error(ot(90));Bp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&qy(i)}break t;case"textarea":Zy(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&ao(e,!!n.multiple,t,!1)}}}var tp=!1;function Qy(e,t,n){if(tp)return e(t,n);tp=!0;try{var i=e(t);return i}finally{if(tp=!1,(Jr!==null||ro!==null)&&(Uh(),Jr&&(t=Jr,e=ro,ro=Jr=null,$_(t),e)))for(t=0;t<e.length;t++)$_(e[t])}}function Wl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[jn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(ot(231,t,typeof n));return n}var Cs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fp=!1;if(Cs)try{Hr={},Object.defineProperty(Hr,"passive",{get:function(){Fp=!0}}),window.addEventListener("test",Hr,Hr),window.removeEventListener("test",Hr,Hr)}catch{Fp=!1}var Hr,oa=null,km=null,Au=null;function jy(){if(Au)return Au;var e,t=km,n=t.length,i,s="value"in oa?oa.value:oa.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Au=s.slice(e,1<i?1-i:void 0)}function wu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function lu(){return!0}function tv(){return!1}function Fn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?lu:tv,this.isPropagationStopped=tv,this}return be(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=lu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=lu)},persist:function(){},isPersistent:lu}),t}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xh=Fn(wa),hc=be({},wa,{view:0,detail:0}),BT=Fn(hc),ep,np,Sl,Sh=be({},hc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sl&&(Sl&&e.type==="mousemove"?(ep=e.screenX-Sl.screenX,np=e.screenY-Sl.screenY):np=ep=0,Sl=e),ep)},movementY:function(e){return"movementY"in e?e.movementY:np}}),ev=Fn(Sh),zT=be({},Sh,{dataTransfer:0}),FT=Fn(zT),HT=be({},hc,{relatedTarget:0}),ip=Fn(HT),GT=be({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),VT=Fn(GT),kT=be({},wa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XT=Fn(kT),WT=be({},wa,{data:0}),nv=Fn(WT),qT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ZT[e])?!!t[e]:!1}function Xm(){return JT}var KT=be({},hc,{key:function(e){if(e.key){var t=qT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=wu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?YT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xm,charCode:function(e){return e.type==="keypress"?wu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),QT=Fn(KT),jT=be({},Sh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iv=Fn(jT),$T=be({},wa,{submitter:0}),tE=Fn($T),eE=be({},hc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xm}),nE=Fn(eE),iE=be({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),sE=Fn(iE),aE=be({},Sh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rE=Fn(aE),oE=be({},wa,{newState:0,oldState:0,source:0}),lE=Fn(oE),cE=[9,13,27,32],Wm=Cs&&"CompositionEvent"in window,Dl=null;Cs&&"documentMode"in document&&(Dl=document.documentMode);var uE=Cs&&"TextEvent"in window&&!Dl,$y=Cs&&(!Wm||Dl&&8<Dl&&11>=Dl),sv=" ",av=!1;function tx(e,t){switch(e){case"keyup":return cE.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ex(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kr=!1;function hE(e,t){switch(e){case"compositionend":return ex(t);case"keypress":return t.which!==32?null:(av=!0,sv);case"textInput":return e=t.data,e===sv&&av?null:e;default:return null}}function fE(e,t){if(Kr)return e==="compositionend"||!Wm&&tx(e,t)?(e=jy(),Au=km=oa=null,Kr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $y&&t.locale!=="ko"?null:t.data;default:return null}}var dE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dE[e.type]:t==="textarea"}function nx(e,t,n,i){Jr?ro?ro.push(i):ro=[i]:Jr=i,t=mh(t,"onChange"),0<t.length&&(n=new xh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ll=null,ql=null;function pE(e){QS(e,0)}function Mh(e){var t=Rl(e);if(qy(t))return e}function ov(e,t){if(e==="change")return t}var ix=!1;Cs&&(Cs?(uu="oninput"in document,uu||(sp=document.createElement("div"),sp.setAttribute("oninput","return;"),uu=typeof sp.oninput=="function"),cu=uu):cu=!1,ix=cu&&(!document.documentMode||9<document.documentMode));var cu,uu,sp;function lv(){Ll&&(Ll.detachEvent("onpropertychange",sx),ql=Ll=null)}function sx(e){if(e.propertyName==="value"&&Mh(ql)){var t=[];nx(t,ql,e,Vm(e)),Qy(pE,t)}}function mE(e,t,n){e==="focusin"?(lv(),Ll=t,ql=n,Ll.attachEvent("onpropertychange",sx)):e==="focusout"&&lv()}function gE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Mh(ql)}function _E(e,t){if(e==="click")return Mh(t)}function vE(e,t){if(e==="input"||e==="change")return Mh(t)}function yE(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var li=typeof Object.is=="function"?Object.is:yE;function Yl(e,t){if(li(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Ip.call(t,s)||!li(e[s],t[s]))return!1}return!0}function Hp(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function cv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function uv(e,t){var n=cv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=cv(n)}}function ax(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ax(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Hp(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Hp(e.document)}return t}function qm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var xE=Cs&&"documentMode"in document&&11>=document.documentMode,Qr=null,Gp=null,Ul=null,Vp=!1;function hv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Vp||Qr==null||Qr!==Hp(i)||(i=Qr,"selectionStart"in i&&qm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ul&&Yl(Ul,i)||(Ul=i,i=mh(Gp,"onSelect"),0<i.length&&(t=new xh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Qr)))}function Za(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var jr={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},ap={},ox={};Cs&&(ox=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function gr(e){if(ap[e])return ap[e];if(!jr[e])return e;var t=jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ox)return ap[e]=t[n];return e}var lx=gr("animationend"),cx=gr("animationiteration"),ux=gr("animationstart"),SE=gr("transitionrun"),ME=gr("transitionstart"),bE=gr("transitioncancel"),hx=gr("transitionend"),fx=new Map,kp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");kp.push("scrollEnd");function zi(e,t){fx.set(e,t),mr(t,[e])}var TE=0;function Ns(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Bi.identifierPrefix;var n=TE++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function fv(e){if(e==null||typeof e=="string")return e;var t=null,n=po;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ps(e,t){return e=fv(e),t=fv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Zu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_i=[],$r=0,Ym=0;function bh(){for(var e=$r,t=Ym=$r=0;t<e;){var n=_i[t];_i[t++]=null;var i=_i[t];_i[t++]=null;var s=_i[t];_i[t++]=null;var a=_i[t];if(_i[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&dx(n,s,a)}}function Th(e,t,n,i){_i[$r++]=e,_i[$r++]=t,_i[$r++]=n,_i[$r++]=i,Ym|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Zm(e,t,n,i){return Th(e,t,n,i),Ju(e)}function _r(e,t){return Th(e,null,null,t),Ju(e)}function dx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ri(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Ju(e){if(50<kl)throw kl=0,Bu=null,Error(ot(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var to={};function EE(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,t,n,i){return new EE(e,t,n,i)}function Jm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ws(e,t){var n=e.alternate;return n===null?(n=Jn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function px(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ru(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")Jm(i)&&(r=1);else if(typeof i=="string")r=QA(e,n,os.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Np:return e=Jn(31,n,t,s),e.elementType=Np,e.lanes=a,e;case Yr:return nr(n.children,s,a,t);case Dy:r=8,s|=24;break;case wp:return e=Jn(12,n,t,s|2),e.elementType=wp,e.lanes=a,e;case Rp:return e=Jn(13,n,t,s),e.elementType=Rp,e.lanes=a,e;case Cp:return e=Jn(19,n,t,s),e.elementType=Cp,e.lanes=a,e;case fT:case Dp:return e=s|32,e=Jn(30,n,t,e),e.elementType=Dp,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case is:r=10;break t;case Ly:r=9;break t;case Pm:r=11;break t;case Bm:r=14;break t;case ia:r=16,i=null;break t}r=29,n=Error(ot(130,e===null?"null":typeof e,"")),i=null}return t=Jn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function nr(e,t,n,i){return e=Jn(7,e,i,t),e.lanes=n,e}function rp(e,t,n){return e=Jn(6,e,null,t),e.lanes=n,e}function mx(e){var t=Jn(18,null,null,0);return t.stateNode=e,t}function op(e,t,n){return t=Jn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var dv=new WeakMap;function Si(e,t){if(typeof e=="object"&&e!==null){var n=dv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:W_(t)},dv.set(e,t),t)}return{value:e,source:t,stack:W_(t)}}var eo=[],no=0,Ku=null,Zl=0,vi=[],yi=0,Ma=null,as=1,rs="";function Es(e,t){eo[no++]=Zl,eo[no++]=Ku,Ku=e,Zl=t}function gx(e,t,n){vi[yi++]=as,vi[yi++]=rs,vi[yi++]=Ma,Ma=e;var i=as;e=rs;var s=32-ri(i)-1;i&=~(1<<s),n+=1;var a=32-ri(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,as=1<<32-ri(t)+s|n<<s|i,rs=a+e}else as=1<<a|n<<s|i,rs=e}function Eh(e){e.return!==null&&(Es(e,1),gx(e,1,0))}function Km(e){for(;e===Ku;)Ku=eo[--no],eo[no]=null,Zl=eo[--no],eo[no]=null;for(;e===Ma;)Ma=vi[--yi],vi[yi]=null,rs=vi[--yi],vi[yi]=null,as=vi[--yi],vi[yi]=null}function _x(e,t){vi[yi++]=as,vi[yi++]=rs,vi[yi++]=Ma,as=t.id,rs=t.overflow,Ma=e}var fn=null,Ne=null,Zt=!1,da=null,Mi=!1,Xp=Error(ot(519));function ba(e){var t=Error(ot(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jl(Si(t,e)),Xp}function pv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[_n]=e,t[jn]=i,n){case"dialog":Kt("cancel",t),Kt("close",t);break;case"iframe":case"object":case"embed":Kt("load",t);break;case"video":case"audio":for(n=0;n<$l.length;n++)Kt($l[n],t);break;case"source":Kt("error",t);break;case"img":case"image":case"link":Kt("error",t),Kt("load",t);break;case"details":Kt("toggle",t);break;case"input":Kt("invalid",t),Yy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Kt("invalid",t);break;case"textarea":Kt("invalid",t),Jy(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||$S(t.textContent,n)?(i.popover!=null&&(Kt("beforetoggle",t),Kt("toggle",t)),i.onScroll!=null&&Kt("scroll",t),i.onScrollEnd!=null&&Kt("scrollend",t),i.onClick!=null&&(t.onclick=ss),t=!0):t=!1,t||ba(e,!0)}function Qu(e){for(fn=e.return;fn;)switch(fn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:fn=fn.return}}function Gr(e){if(e!==fn)return!1;if(!Zt)return Qu(e),Zt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Rm(e.type,e.memoizedProps)),n=!n),n&&Ne&&ba(e),Qu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));Ne=uy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));Ne=uy(e)}else t===27?(t=Ne,Ra(e.type)?(e=Lm,Lm=null,Ne=e):Ne=t):Ne=fn?bi(e.stateNode.nextSibling):null;return!0}function rr(){Ne=fn=null,Zt=!1}function lp(){var e=da;return e!==null&&(Yn===null?Yn=e:Yn.push.apply(Yn,e),da=null),e}function Jl(e){da===null?da=[e]:da.push(e)}var Wp=us(null),vr=null,As=null;function la(e,t,n){De(Wp,t._currentValue),t._currentValue=n}function Rs(e){e._currentValue=Wp.current,yn(Wp)}function Cu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function qp(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Cu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(ot(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Cu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Cu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function or(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(ot(387));if(r=r.memoizedProps,r!==null){var o=s.type;li(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===ku.current){if(r=s.alternate,r===null)throw Error(ot(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Eo):e=[Eo])}s=s.return}return e!==null&&qp(t,e,n,i),t.flags|=262144,e!==null}function ju(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function lr(e){vr=e,As=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return vx(vr,e)}function hu(e,t){return vr===null&&lr(e),vx(e,t)}function vx(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},As===null){if(e===null)throw Error(ot(308));As=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else As=As.next=t;return n}var AE=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},wE=an.unstable_scheduleCallback,RE=an.unstable_NormalPriority,Ke={$$typeof:is,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qm(){return{controller:new AE,data:new Map,refCount:0}}function fc(e){e.refCount--,e.refCount===0&&wE(RE,function(){e.controller.abort()})}function mv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Cl=null;function CE(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ol=null,Yp=0,cr=0,oo=null;function NE(e,t){if(Ol===null){var n=Ol=[];Yp=0,cr=Eg(),oo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Yp++,t.then(gv,gv),t}function gv(){if(--Yp===0&&(Cl=null,Ol!==null)){oo!==null&&(oo.status="fulfilled");var e=Ol;Ol=null,cr=0,oo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function DE(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var _v=zt.S;zt.S=function(e,t){if(PS=si(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&NE(e,t),Cl!==null)for(var n=Mo;n!==null;)mv(n,Cl),n=n.next;if(n=e.types,n!==null){for(var i=Mo;i!==null;)mv(i,n),i=i.next;if(cr!==0){i=Cl,i===null&&(i=Cl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}_v!==null&&_v(e,t)};var ir=us(null);function jm(){var e=ir.current;return e!==null?e:Me.pooledCache}function Nu(e,t){t===null?De(ir,ir.current):De(ir,t.pool)}function yx(){var e=jm();return e===null?null:{parent:Ke._currentValue,pool:e}}var No=Error(ot(460)),$m=Error(ot(474)),Ah=Error(ot(542)),$u={then:function(){}};function vv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function xx(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ss,ss),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xv(e),e===void 0&&!("reason"in t)?Error(ot(600)):e;default:if(typeof t.status=="string")t.then(ss,ss);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(ot(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xv(e),e}throw sr=t,No}}function Qa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(sr=n,No):n}}var sr=null;function yv(){if(sr===null)throw Error(ot(459));var e=sr;return sr=null,e}function xv(e){if(e===No||e===Ah)throw Error(ot(483))}var lo=null,Kl=0;function fu(e){var t=Kl;return Kl+=1,lo===null&&(lo=[]),xx(lo,e,t)}function ta(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function du(e,t){throw t.$$typeof===hT?Error(ot(525)):(e=Object.prototype.toString.call(t),Error(ot(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Sx(e){function t(h,m){if(e){var y=h.deletions;y===null?(h.deletions=[m],h.flags|=16):y.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=ws(h,m),h.index=0,h.sibling=null,h}function a(h,m,y){return h.index=y,e?(y=h.alternate,y!==null?(y=y.index,y<m?(h.flags|=2,m):y):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,y,x){return m===null||m.tag!==6?(m=rp(y,h.mode,x),m.return=h,m):(m=s(m,y),m.return=h,m)}function l(h,m,y,x){var E=y.type;return E===Yr?(h=f(h,m,y.props.children,x,y.key),ta(h,y),h):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ia&&Qa(E)===m.type)?(m=s(m,y.props),ta(m,y),m.return=h,m):(m=Ru(y.type,y.key,y.props,null,h.mode,x),ta(m,y),m.return=h,m)}function c(h,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=op(y,h.mode,x),m.return=h,m):(m=s(m,y.children||[]),m.return=h,m)}function f(h,m,y,x,E){return m===null||m.tag!==7?(m=nr(y,h.mode,x,E),m.return=h,m):(m=s(m,y),m.return=h,m)}function p(h,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=rp(""+m,h.mode,y),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case iu:return y=Ru(m.type,m.key,m.props,null,h.mode,y),ta(y,m),y.return=h,y;case Al:return m=op(m,h.mode,y),m.return=h,m;case ia:return m=Qa(m),p(h,m,y)}if(wl(m)||xl(m))return m=nr(m,h.mode,y,null),m.return=h,m;if(typeof m.then=="function")return p(h,fu(m),y);if(m.$$typeof===is)return p(h,hu(h,m),y);du(h,m)}return null}function u(h,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return E!==null?null:o(h,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case iu:return y.key===E?l(h,m,y,x):null;case Al:return y.key===E?c(h,m,y,x):null;case ia:return y=Qa(y),u(h,m,y,x)}if(wl(y)||xl(y))return E!==null?null:f(h,m,y,x,null);if(typeof y.then=="function")return u(h,m,fu(y),x);if(y.$$typeof===is)return u(h,m,hu(h,y),x);du(h,y)}return null}function d(h,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(y)||null,o(m,h,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case iu:return h=h.get(x.key===null?y:x.key)||null,l(m,h,x,E);case Al:return h=h.get(x.key===null?y:x.key)||null,c(m,h,x,E);case ia:return x=Qa(x),d(h,m,y,x,E)}if(wl(x)||xl(x))return h=h.get(y)||null,f(m,h,x,E,null);if(typeof x.then=="function")return d(h,m,y,fu(x),E);if(x.$$typeof===is)return d(h,m,y,hu(m,x),E);du(m,x)}return null}function v(h,m,y,x){for(var E=null,A=null,_=m,T=m=0,L=null;_!==null&&T<y.length;T++){_.index>T?(L=_,_=null):L=_.sibling;var R=u(h,_,y[T],x);if(R===null){_===null&&(_=L);break}e&&_&&R.alternate===null&&t(h,_),m=a(R,m,T),A===null?E=R:A.sibling=R,A=R,_=L}if(T===y.length)return n(h,_),Zt&&Es(h,T),E;if(_===null){for(;T<y.length;T++)_=p(h,y[T],x),_!==null&&(m=a(_,m,T),A===null?E=_:A.sibling=_,A=_);return Zt&&Es(h,T),E}for(_=i(_);T<y.length;T++)L=d(_,h,T,y[T],x),L!==null&&(e&&(R=L.alternate,R!==null&&_.delete(R.key===null?T:R.key)),m=a(L,m,T),A===null?E=L:A.sibling=L,A=L);return e&&_.forEach(function(U){return t(h,U)}),Zt&&Es(h,T),E}function M(h,m,y,x){if(y==null)throw Error(ot(151));for(var E=null,A=null,_=m,T=m=0,L=null,R=y.next();_!==null&&!R.done;T++,R=y.next()){_.index>T?(L=_,_=null):L=_.sibling;var U=u(h,_,R.value,x);if(U===null){_===null&&(_=L);break}e&&_&&U.alternate===null&&t(h,_),m=a(U,m,T),A===null?E=U:A.sibling=U,A=U,_=L}if(R.done)return n(h,_),Zt&&Es(h,T),E;if(_===null){for(;!R.done;T++,R=y.next())R=p(h,R.value,x),R!==null&&(m=a(R,m,T),A===null?E=R:A.sibling=R,A=R);return Zt&&Es(h,T),E}for(_=i(_);!R.done;T++,R=y.next())R=d(_,h,T,R.value,x),R!==null&&(e&&(L=R.alternate,L!==null&&_.delete(L.key===null?T:L.key)),m=a(R,m,T),A===null?E=R:A.sibling=R,A=R);return e&&_.forEach(function(G){return t(h,G)}),Zt&&Es(h,T),E}function g(h,m,y,x){if(typeof y=="object"&&y!==null&&y.type===Yr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case iu:t:{for(var E=y.key;m!==null;){if(m.key===E){if(E=y.type,E===Yr){if(m.tag===7){n(h,m.sibling),x=s(m,y.props.children),ta(x,y),x.return=h,h=x;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ia&&Qa(E)===m.type){n(h,m.sibling),x=s(m,y.props),ta(x,y),x.return=h,h=x;break t}n(h,m);break}else t(h,m);m=m.sibling}y.type===Yr?(x=nr(y.props.children,h.mode,x,y.key),ta(x,y),x.return=h,h=x):(x=Ru(y.type,y.key,y.props,null,h.mode,x),ta(x,y),x.return=h,h=x)}return r(h);case Al:t:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(h,m.sibling),x=s(m,y.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else t(h,m);m=m.sibling}x=op(y,h.mode,x),x.return=h,h=x}return r(h);case ia:return y=Qa(y),g(h,m,y,x)}if(wl(y))return v(h,m,y,x);if(xl(y)){if(E=xl(y),typeof E!="function")throw Error(ot(150));return y=E.call(y),M(h,m,y,x)}if(typeof y.then=="function")return g(h,m,fu(y),x);if(y.$$typeof===is)return g(h,m,hu(h,y),x);du(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,y),x.return=h,h=x):(n(h,m),x=rp(y,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,y,x){try{Kl=0;var E=g(h,m,y,x);return lo=null,E}catch(_){if(_===No||_===Ah)throw _;var A=Jn(29,_,null,h.mode);return A.lanes=x,A.return=h,A}}}var ur=Sx(!0),Mx=Sx(!1),sa=!1;function tg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ma(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(he&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Ju(e),dx(e,null,n),t}return Th(e,i,t,n),Ju(e)}function Il(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Fy(e,n)}}function cp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Jp=!1;function Pl(){if(Jp){var e=oo;if(e!==null)throw e}}function Bl(e,t,n,i){Jp=!1;var s=e.updateQueue;sa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(ee&u)===u:(i&u)===u){u!==0&&u===cr&&(Jp=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(v=M.payload,typeof v=="function"){p=v.call(g,p,u);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=M.payload,u=typeof v=="function"?v.call(g,p,u):v,u==null)break t;p=be({},p,u);break t;case 2:sa=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Aa|=r,e.lanes=r,e.memoizedState=p}}function bx(e,t){if(typeof e!="function")throw Error(ot(191,e));e.call(t)}function Tx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)bx(n[e],t)}var Ta=us(null),th=us(0);function Sv(e,t){e=Os,De(th,e),De(Ta,t),Os=e|t.baseLanes}function Kp(){De(th,Os),De(Ta,Ta.current)}function eg(){Os=th.current,yn(Ta),yn(th)}var Mn=us(null),Cn=null;function ga(e){var t=e.alternate;De(xn,xn.current&1),De(Mn,e),Cn===null&&(t===null||Ta.current!==null||t.memoizedState!==null)&&(Cn=e)}function Qp(e){De(xn,xn.current),De(Mn,e),Cn===null&&(Cn=e)}function Ex(e){e.tag===22?(De(xn,xn.current),De(Mn,e),Cn===null&&(Cn=e)):_a()}function _a(){De(xn,xn.current),De(Mn,Mn.current)}function ei(e){yn(Mn),Cn===e&&(Cn=null),yn(xn)}var xn=us(0);function Ql(e,t){De(Mn,Mn.current),De(xn,t)}function ng(e){yn(xn),yn(Mn),Cn===e&&(Cn=null)}function eh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Dm(n)||Cg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ds=0,Wt=null,xe=null,Je=null,nh=!1,co=!1,hr=!1,ih=0,jl=0,uo=null,LE=0;function ke(){throw Error(ot(321))}function ig(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!li(e[n],t[n]))return!1;return!0}function sg(e,t,n,i,s,a){return Ds=a,Wt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zt.H=e===null||e.memoizedState===null?nS:iS,hr=!1,a=n(i,s),hr=!1,co&&(a=wx(t,n,i,s)),Ax(e),a}function Ax(e){zt.H=sh;var t=xe!==null&&xe.next!==null;if(Ds=0,Je=xe=Wt=null,nh=!1,jl=0,uo=null,t)throw Error(ot(300));e===null||Qe||(e=e.dependencies,e!==null&&ju(e)&&(Qe=!0))}function wx(e,t,n,i){Wt=e;var s=0;do{if(co&&(uo=null),jl=0,co=!1,25<=s)throw Error(ot(301));if(s+=1,Je=xe=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}zt.H=HE,a=t(n,i)}while(co);return a}function UE(){var e=zt.H,t=e.useState()[0];return t=typeof t.then=="function"?dc(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(Wt.flags|=1024),t}function ag(){var e=ih!==0;return ih=0,e}function rg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function og(e){if(nh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}nh=!1}Ds=0,Je=xe=Wt=null,co=!1,jl=ih=0,uo=null}function zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?Wt.memoizedState=Je=e:Je=Je.next=e,Je}function qe(){if(xe===null){var e=Wt.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=Je===null?Wt.memoizedState:Je.next;if(t!==null)Je=t,xe=e;else{if(e===null)throw Wt.alternate===null?Error(ot(467)):Error(ot(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},Je===null?Wt.memoizedState=Je=e:Je=Je.next=e}return Je}function wh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function dc(e){var t=jl;return jl+=1,uo===null&&(uo=[]),e=xx(uo,e,t),t=Wt,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,zt.H=t===null||t.memoizedState===null?nS:iS),e}function Rh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return dc(e);if(e.$$typeof===pT)return;if(e.$$typeof===is)return vn(e)}throw Error(ot(438,String(e)))}function lg(e){var t=null,n=Wt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Wt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=wh(),Wt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=dT;return t.index++,n}function Ls(e,t){return typeof t=="function"?t(e):t}function Du(e){var t=qe();return cg(t,xe,e)}function cg(e,t,n){var i=e.queue;if(i===null)throw Error(ot(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ee&p)===p:(Ds&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===cr&&(f=!0);else if((Ds&u)===u){c=c.next,u===cr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Wt.lanes|=u,Aa|=u;p=c.action,hr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Wt.lanes|=p,Aa|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!li(a,e.memoizedState)&&(Qe=!0,f&&(n=oo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function up(e){var t=qe(),n=t.queue;if(n===null)throw Error(ot(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);li(a,t.memoizedState)||(Qe=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Rx(e,t,n){var i=Wt,s=qe(),a=Zt;if(a){if(n===void 0)throw Error(ot(407));n=n()}else n=t();var r=!li((xe||s).memoizedState,n);if(r&&(s.memoizedState=n,Qe=!0),s=s.queue,ug(Dx.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Je!==null&&(Je.memoizedState.tag&1)!==0,vo(e?9:8,{destroy:void 0},Nx.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Me===null)throw Error(ot(349));a||(Ds&127)!==0||Cx(i,t,n)}return n}function Cx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Wt.updateQueue,t===null?(t=wh(),Wt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nx(e,t,n,i){t.value=n,t.getSnapshot=i,Lx(t)&&Ux(e)}function Dx(e,t,n){return n(function(){Lx(t)&&Ux(e)})}function Lx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!li(e,n)}catch{return!0}}function Ux(e){var t=_r(e,2);t!==null&&Kn(t,e,2)}function jp(e){var t=zn();if(typeof e=="function"){var n=e;if(e=n(),hr){ra(!0);try{n()}finally{ra(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:e},t}function Ox(e,t,n,i){return e.baseState=n,cg(e,xe,typeof i=="function"?i:Ls)}function OE(e,t,n,i,s){if(Nh(e))throw Error(ot(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};zt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Ix(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ix(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=zt.T,r={};r.types=a!==null?a.types:null,zt.T=r;try{var o=n(s,i),l=zt.S;l!==null&&l(r,o),Mv(e,t,o)}catch(c){$p(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),zt.T=a}}else try{a=n(s,i),Mv(e,t,a)}catch(c){$p(e,t,c)}}function Mv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){bv(e,t,i)},function(i){return $p(e,t,i)}):bv(e,t,n)}function bv(e,t,n){t.status="fulfilled",t.value=n,Px(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ix(e,n)))}function $p(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Px(t),t=t.next;while(t!==i)}e.action=null}function Px(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Bx(e,t){return t}function Tv(e,t){if(Zt){var n=Me.formState;if(n!==null){t:{var i=Wt;if(Zt){if(Ne){e:{for(var s=Ne,a=Mi;s.nodeType!==8;){if(!a){s=null;break e}if(s=bi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ne=bi(s.nextSibling),i=s.data==="F!";break t}}ba(i)}i=!1}i&&(t=n[0])}}return n=zn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bx,lastRenderedState:t},n.queue=i,n=$x.bind(null,Wt,i),i.dispatch=n,i=jp(!1),a=pg.bind(null,Wt,!1,i.queue),i=zn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=OE.bind(null,Wt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function Ev(e){var t=qe();return zx(t,xe,e)}function zx(e,t,n){if(t=cg(e,t,Bx)[0],e=Du(Ls)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=dc(t)}catch(r){throw r===No?Ah:r}else i=t;t=qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Wt.flags|=2048,vo(9,{destroy:void 0},IE.bind(null,s,n),null)),[i,a,e]}function IE(e,t){e.action=t}function Av(e){var t=qe(),n=xe;if(n!==null)return zx(t,n,e);qe(),t=t.memoizedState,n=qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function vo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Wt.updateQueue,t===null&&(t=wh(),Wt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Fx(){return qe().memoizedState}function Lu(e,t,n,i){var s=zn();Wt.flags|=e,s.memoizedState=vo(1|t,{destroy:void 0},n,i===void 0?null:i)}function Ch(e,t,n,i){var s=qe();i=i===void 0?null:i;var a=s.memoizedState.inst;xe!==null&&i!==null&&ig(i,xe.memoizedState.deps)?s.memoizedState=vo(t,a,n,i):(Wt.flags|=e,s.memoizedState=vo(1|t,a,n,i))}function wv(e,t){Lu(8390656,8,e,t)}function ug(e,t){Ch(2048,8,e,t)}function PE(e){Wt.flags|=4;var t=Wt.updateQueue;if(t===null)t=wh(),Wt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Hx(e){var t=qe().memoizedState;return PE({ref:t,nextImpl:e}),function(){if((he&2)!==0)throw Error(ot(440));return t.impl.apply(void 0,arguments)}}function Gx(e,t){return Ch(4,2,e,t)}function Vx(e,t){return Ch(4,4,e,t)}function kx(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xx(e,t,n){n=n!=null?n.concat([e]):null,Ch(4,4,kx.bind(null,t,e),n)}function hg(){}function Wx(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&ig(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function qx(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&ig(t,i[1]))return i[0];if(i=e(),hr){ra(!0);try{e()}finally{ra(!1)}}return n.memoizedState=[i,t],i}function fg(e,t,n){return n===void 0||(Ds&1073741824)!==0&&(ee&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=zS(),Wt.lanes|=e,Aa|=e,n)}function Yx(e,t,n,i){return li(n,t)?n:Ta.current!==null?(e=fg(e,n,i),li(e,t)||(Qe=!0),e):(Ds&106)===0||(Ds&1073741824)!==0&&(ee&261930)===0?(Qe=!0,e.memoizedState=n):(e=zS(),Wt.lanes|=e,Aa|=e,t)}function Zx(e,t,n,i,s){var a=fe.p;fe.p=a!==0&&8>a?a:8;var r=zt.T,o={};o.types=r!==null?r.types:null,zt.T=o,pg(e,!1,t,n);try{var l=s(),c=zt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=DE(l,i);zl(e,t,f,oi(e))}else zl(e,t,i,oi(e))}catch(p){zl(e,t,{then:function(){},status:"rejected",reason:p},oi())}finally{fe.p=a,r!==null&&o.types!==null&&(r.types=o.types),zt.T=r}}function BE(){}function tm(e,t,n,i){if(e.tag!==5)throw Error(ot(476));var s=Jx(e).queue;Zx(e,s,t,er,n===null?BE:function(){return Kx(e),n(i)})}function Jx(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:er,baseState:er,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:er},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ls,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Kx(e){var t=Jx(e);t.next===null&&(t=e.alternate.memoizedState),zl(e,t.next.queue,{},oi())}function dg(){return vn(Eo)}function Qx(){return qe().memoizedState}function jx(){return qe().memoizedState}function zE(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=oi();e=pa(n);var i=ma(t,e,n);i!==null&&(Kn(i,t,n),Il(i,t,n)),t={cache:Qm()},e.payload=t;return}t=t.return}}function FE(e,t,n){var i=oi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nh(e)?tS(t,n):(n=Zm(e,t,n,i),n!==null&&(Kn(n,e,i),eS(n,t,i)))}function $x(e,t,n){var i=oi();zl(e,t,n,i)}function zl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Nh(e))tS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,li(o,r))return Th(e,t,s,0),Me===null&&bh(),!1}catch{}if(n=Zm(e,t,s,i),n!==null)return Kn(n,e,i),eS(n,t,i),!0}return!1}function pg(e,t,n,i){if(i={lane:2,revertLane:Eg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Nh(e)){if(t)throw Error(ot(479))}else t=Zm(e,n,i,2),t!==null&&Kn(t,e,2)}function Nh(e){var t=e.alternate;return e===Wt||t!==null&&t===Wt}function tS(e,t){co=nh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function eS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Fy(e,n)}}var sh={readContext:vn,use:Rh,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useLayoutEffect:ke,useInsertionEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useSyncExternalStore:ke,useId:ke,useHostTransitionStatus:ke,useFormState:ke,useActionState:ke,useOptimistic:ke,useMemoCache:ke,useCacheRefresh:ke,useEffectEvent:ke},nS={readContext:vn,use:Rh,useCallback:function(e,t){return zn().memoizedState=[e,t===void 0?null:t],e},useContext:vn,useEffect:wv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Lu(4194308,4,kx.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Lu(4194308,4,e,t)},useInsertionEffect:function(e,t){Lu(4,2,e,t)},useMemo:function(e,t){var n=zn();t=t===void 0?null:t;var i=e();if(hr){ra(!0);try{e()}finally{ra(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=zn();if(n!==void 0){var s=n(t);if(hr){ra(!0);try{n(t)}finally{ra(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=FE.bind(null,Wt,e),[i.memoizedState,e]},useRef:function(e){var t=zn();return e={current:e},t.memoizedState=e},useState:function(e){e=jp(e);var t=e.queue,n=$x.bind(null,Wt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:hg,useDeferredValue:function(e,t){var n=zn();return fg(n,e,t)},useTransition:function(){var e=jp(!1);return e=Zx.bind(null,Wt,e.queue,!0,!1),zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Wt,s=zn();if(Zt){if(n===void 0)throw Error(ot(407));n=n()}else{if(n=t(),Me===null)throw Error(ot(349));(ee&127)!==0||Cx(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,wv(Dx.bind(null,i,a,e),[e]),i.flags|=2048,vo(9,{destroy:void 0},Nx.bind(null,i,a,n,t),null),n},useId:function(){var e=zn(),t=Me.identifierPrefix;if(Zt){var n=rs,i=as;n=(i&~(1<<32-ri(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ih++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=LE++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:dg,useFormState:Tv,useActionState:Tv,useOptimistic:function(e){var t=zn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pg.bind(null,Wt,!0,n),n.dispatch=t,[e,t]},useMemoCache:lg,useCacheRefresh:function(){return zn().memoizedState=zE.bind(null,Wt)},useEffectEvent:function(e){var t=zn(),n={impl:e};return t.memoizedState=n,function(){if((he&2)!==0)throw Error(ot(440));return n.impl.apply(void 0,arguments)}}},iS={readContext:vn,use:Rh,useCallback:Wx,useContext:vn,useEffect:ug,useImperativeHandle:Xx,useInsertionEffect:Gx,useLayoutEffect:Vx,useMemo:qx,useReducer:Du,useRef:Fx,useState:function(){return Du(Ls)},useDebugValue:hg,useDeferredValue:function(e,t){var n=qe();return Yx(n,xe.memoizedState,e,t)},useTransition:function(){var e=Du(Ls)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:dc(e),t]},useSyncExternalStore:Rx,useId:Qx,useHostTransitionStatus:dg,useFormState:Ev,useActionState:Ev,useOptimistic:function(e,t){var n=qe();return Ox(n,xe,e,t)},useMemoCache:lg,useCacheRefresh:jx,useEffectEvent:Hx},HE={readContext:vn,use:Rh,useCallback:Wx,useContext:vn,useEffect:ug,useImperativeHandle:Xx,useInsertionEffect:Gx,useLayoutEffect:Vx,useMemo:qx,useReducer:up,useRef:Fx,useState:function(){return up(Ls)},useDebugValue:hg,useDeferredValue:function(e,t){var n=qe();return xe===null?fg(n,e,t):Yx(n,xe.memoizedState,e,t)},useTransition:function(){var e=up(Ls)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:dc(e),t]},useSyncExternalStore:Rx,useId:Qx,useHostTransitionStatus:dg,useFormState:Av,useActionState:Av,useOptimistic:function(e,t){var n=qe();return xe!==null?Ox(n,xe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:lg,useCacheRefresh:jx,useEffectEvent:Hx};function hp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:be({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var em={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=oi(),s=pa(i);s.payload=t,n!=null&&(s.callback=n),t=ma(e,s,i),t!==null&&(Kn(t,e,i),Il(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=oi(),s=pa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ma(e,s,i),t!==null&&(Kn(t,e,i),Il(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=oi(),i=pa(n);i.tag=2,t!=null&&(i.callback=t),t=ma(e,i,n),t!==null&&(Kn(t,e,n),Il(t,e,n))}};function Rv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Yl(n,i)||!Yl(s,a):!0}function Cv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&em.enqueueReplaceState(t,t.state,null)}function fr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=be({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function sS(e){Zu(e)}function aS(e){console.error(e)}function rS(e){Zu(e)}function ah(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Nv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function nm(e,t,n){return n=pa(n),n.tag=3,n.payload={element:null},n.callback=function(){ah(e,t)},n}function oS(e){return e=pa(e),e.tag=3,e}function lS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Nv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Nv(t,n,i),typeof s!="function"&&(va===null?va=new Set([this]):va.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function GE(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&or(t,n,s,!0),n=Mn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Cn===null?dh():n.alternate===null&&Xe===0&&(Xe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===$u?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),vp(e,i,s)),!1;case 22:return n.flags|=65536,i===$u?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),vp(e,i,s)),!1}throw Error(ot(435,n.tag))}return vp(e,i,s),dh(),!1}if(Zt)return t=Mn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Xp&&(e=Error(ot(422),{cause:i}),Jl(Si(e,n)))):(i!==Xp&&(t=Error(ot(423),{cause:i}),Jl(Si(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Si(i,n),s=nm(e.stateNode,i,s),cp(e,s),Xe!==4&&(Xe=2)),!1;var a=Error(ot(520),{cause:i});if(a=Si(a,n),Vl===null?Vl=[a]:Vl.push(a),Xe!==4&&(Xe=2),t===null)return!0;i=Si(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=nm(n.stateNode,i,e),cp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(va===null||!va.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=oS(s),lS(s,e,n,i),cp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var mg=Error(ot(461)),Qe=!1;function nn(e,t,n,i){t.child=e===null?Mx(t,null,n,i):ur(t,e.child,n,i)}function Dv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return lr(t),i=sg(e,t,n,r,a,s),o=ag(),e!==null&&!Qe?(rg(e,t,s),Us(e,t,s)):(Zt&&o&&Eh(t),t.flags|=1,nn(e,t,i,s),t.child)}function Lv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Jm(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cS(e,t,a,i,s)):(e=Ru(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!_g(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Yl,n(r,i)&&e.ref===t.ref)return Us(e,t,s)}return t.flags|=1,e=ws(a,i),e.ref=t.ref,e.return=t,t.child=e}function cS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Yl(a,i)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=i=a,_g(e,s))(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,Us(e,t,s)}return im(e,t,n,i,s)}function uS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return Uv(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nu(t,a!==null?a.cachePool:null),a!==null?Sv(t,a):Kp(),Ex(t);else return i=t.lanes=536870912,Uv(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Nu(t,a.cachePool),Sv(t,a),_a(),t.memoizedState=null):(e!==null&&Nu(t,null),Kp(),_a());return nn(e,t,s,n),t.child}function Fl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uv(e,t,n,i,s){var a=jm();return a=a===null?null:{parent:Ke._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Nu(t,null),Kp(),Ex(t),e!==null&&or(e,t,i,!0),t.childLanes=s,null}function Uu(e,t){return t=Dh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ov(e,t,n){return ur(t,e.child,null,n),e=Uu(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function VE(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Zt){if(i.mode==="hidden")return e=Uu(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Fl(null,e);if(Qp(t),(e=Ne)?(e=uM(e,Mi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ma!==null?{id:as,overflow:rs}:null,retryLane:536870912,hydrationErrors:null},n=mx(e),n.return=t,t.child=n,fn=t,Ne=null)):e=null,e===null)throw ba(t);return t.lanes=536870912,null}return Uu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Qp(t),s)if(t.flags&256)t.flags&=-257,t=Ov(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(ot(558));else if(Qe||or(e,t,n,!1),s=(n&e.childLanes)!==0,Qe||s){if(Ta.current===null){if(i=Me,i!==null&&(r=Hy(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,_r(e,r),Kn(i,e,r),mg;dh()}t=Ov(e,t,n)}else e=a.treeContext,Ne=bi(r.nextSibling),fn=t,Zt=!0,da=null,Mi=!1,e!==null&&_x(t,e),t=Uu(t,i),t.flags|=134221824;return t}return e=ws(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function kr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ot(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function im(e,t,n,i,s){return lr(t),n=sg(e,t,n,i,void 0,s),i=ag(),e!==null&&!Qe?(rg(e,t,s),Us(e,t,s)):(Zt&&i&&Eh(t),t.flags|=1,nn(e,t,n,s),t.child)}function Iv(e,t,n,i,s,a){return lr(t),t.updateQueue=null,n=wx(t,i,n,s),Ax(e),i=ag(),e!==null&&!Qe?(rg(e,t,a),Us(e,t,a)):(Zt&&i&&Eh(t),t.flags|=1,nn(e,t,n,a),t.child)}function Pv(e,t,n,i,s){if(lr(t),t.stateNode===null){var a=to,r=n.contextType;typeof r=="object"&&r!==null&&(a=vn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=em,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},tg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?vn(r):to,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(hp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&em.enqueueReplaceState(a,a.state,null),Bl(t,i,a,s),Pl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=fr(n,o);a.props=l;var c=a.context,f=n.contextType;r=to,typeof f=="object"&&f!==null&&(r=vn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&Cv(t,a,i,r),sa=!1;var u=t.memoizedState;a.state=u,Bl(t,i,a,s),Pl(),c=t.memoizedState,o||u!==c||sa?(typeof p=="function"&&(hp(t,n,p,i),c=t.memoizedState),(l=sa||Rv(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Zp(e,t),r=t.memoizedProps,f=fr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=to,typeof c=="object"&&c!==null&&(l=vn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&Cv(t,a,i,l),sa=!1,u=t.memoizedState,a.state=u,Bl(t,i,a,s),Pl();var d=t.memoizedState;r!==p||u!==d||sa||e!==null&&e.dependencies!==null&&ju(e.dependencies)?(typeof o=="function"&&(hp(t,n,o,i),d=t.memoizedState),(f=sa||Rv(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&ju(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,kr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=ur(t,e.child,null,s),t.child=ur(t,null,n,s)):nn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Us(e,t,s),e}function Bv(e,t,n,i){return rr(),t.flags|=256,nn(e,t,n,i),t.child}var sm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function am(e){return{baseLanes:e,cachePool:yx()}}function rm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ii),e}function hS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(xn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Zt){if(s?ga(t):_a(),(e=Ne)?(e=uM(e,Mi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ma!==null?{id:as,overflow:rs}:null,retryLane:536870912,hydrationErrors:null},n=mx(e),n.return=t,t.child=n,fn=t,Ne=null)):e=null,e===null)throw ba(t);return Cg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(_a(),s=t.mode,a=Dh({mode:"hidden",children:a},s),i=nr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=am(n),i.childLanes=rm(e,r,n),t.memoizedState=sm,Fl(null,i)):(ga(t),gg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return kE(e,t,a,r,i,l,o,n)}return s?(_a(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=ws(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=ws(l,s):(s=nr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Fl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=am(n):(a=s.cachePool,a!==null?(o=Ke._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=yx(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=rm(e,r,n),t.memoizedState=sm,Fl(e.child,i)):(ga(t),n=e.child,e=n.sibling,n=ws(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function gg(e,t){return t=Dh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Dh(e,t){return e=Jn(22,e,null,t),e.lanes=0,e}function pu(e,t,n){return ur(t,e.child,null,n),e=gg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kE(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(ga(t),t.flags&=-257,pu(e,t,o)):t.memoizedState!==null?(_a(),t.child=e.child,t.flags|=128,null):(_a(),a=s.fallback,r=t.mode,s=Dh({mode:"visible",children:s.children},r),a=nr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,ur(t,e.child,null,o),s=t.child,s.memoizedState=am(o),s.childLanes=rm(e,i,o),t.memoizedState=sm,Fl(null,s));if(ga(t),Cg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(ot(419)),s.stack="",s.digest=i,Jl({value:s,source:null,stack:null})),pu(e,t,o)}if(Qe||or(e,t,o,!1),i=(o&e.childLanes)!==0,Qe||i){if(Ta.current!==null)return pu(e,t,o);if(i=Me,i!==null&&(s=Hy(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,_r(e,s),Kn(i,e,s),mg;return Dm(a)||dh(),pu(e,t,o)}return Dm(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ne=bi(a.nextSibling),fn=t,Zt=!0,da=null,Mi=!1,e!==null&&_x(t,e),t=gg(t,s.children),t.flags|=134221824,t)}function zv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Cu(e.return,t,n)}function Fv(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&eh(n)===null&&(t=e),e=e.sibling}return t}function mu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function fp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function om(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=xn.current;if(t.flags&128)return Ql(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Ql(t,r),s==="backwards"&&e!==null?(fp(e),nn(e,t,i,n),fp(e)):nn(e,t,i,n),i=Zt?Zl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zv(e,n,t);else if(e.tag===19)zv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Fv(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,fp(t)),mu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&eh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}mu(t,!0,n,null,a,i);break;case"together":mu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Fv(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),mu(t,!1,s,n,a,i)}return t.child}function Hv(e,t,n){var i=t.pendingProps;return la(t,t.type,i.value),nn(e,t,i.children,n),t.child}function Us(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Aa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(or(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(ot(153));if(t.child!==null){for(e=t.child,n=ws(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ws(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function _g(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ju(e)))}function XE(e,t,n){switch(t.tag){case 3:Xu(t,t.stateNode.containerInfo),la(t,Ke,e.memoizedState.cache),rr();break;case 27:case 5:Op(t);break;case 4:Xu(t,t.stateNode.containerInfo);break;case 10:la(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Qp(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ga(t),t.flags|=128,null;i=or(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?hS(e,t,n):(ga(t),e=Us(e,t,n),e!==null?e.sibling:null)}ga(t);break;case 19:if(t.flags&128)return om(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(or(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return om(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ql(t,xn.current),i)break;return null;case 22:return t.lanes=0,uS(e,t,n,t.pendingProps);case 24:la(t,Ke,e.memoizedState.cache)}return Us(e,t,n)}function fS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qe=!0;else{if(!_g(e,n)&&(t.flags&128)===0)return Qe=!1,XE(e,t,n);Qe=(e.flags&131072)!==0}else Qe=!1,Zt&&(t.flags&1048576)!==0&&gx(t,Zl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Qa(t.elementType),t.type=e,typeof e=="function")Jm(e)?(i=fr(e,i),t.tag=1,t=Pv(null,t,e,i,n)):(t.tag=0,t=im(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===Pm){t.tag=11,t=Dv(null,t,e,i,n);break t}else if(s===Bm){t.tag=14,t=Lv(null,t,e,i,n);break t}else if(s===is){t.tag=10,t.type=e,t=Hv(null,t,n);break t}}throw t=Lp(e)||e,Error(ot(306,t,""))}}return t;case 0:return im(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=fr(i,t.pendingProps),Pv(e,t,i,s,n);case 3:t:{if(Xu(t,t.stateNode.containerInfo),e===null)throw Error(ot(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Zp(e,t),Bl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,la(t,Ke,i),i!==a.cache&&qp(t,[Ke],n,!0),Pl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Bv(e,t,i,n);break t}else if(i!==s){s=Si(Error(ot(424)),t),Jl(s),t=Bv(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ne=bi(e.firstChild),fn=t,Zt=!0,da=null,Mi=!0,n=Mx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(rr(),i===s){t=Us(e,t,n);break t}nn(e,t,i,n)}t=t.child}return t;case 26:return kr(e,t),e===null?(n=dy(t.type,null,t.pendingProps,null))?t.memoizedState=n:Zt||(t.stateNode=eM(t.type,t.pendingProps,fa.current,t)):t.memoizedState=dy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Op(t),e===null&&Zt&&(i=t.stateNode=hM(t.type,t.pendingProps,fa.current),fn=t,Mi=!0,s=Ne,Ra(t.type)?(Lm=s,Ne=bi(i.firstChild)):Ne=s),nn(e,t,t.pendingProps.children,n),kr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Zt&&((s=i=Ne)&&(i=PA(i,t.type,t.pendingProps,Mi),i!==null?(t.stateNode=i,fn=t,Ne=bi(i.firstChild),Mi=!1,s=!0):s=!1),s||ba(t)),Op(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Rm(s,a)?i=null:r!==null&&Rm(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=sg(e,t,UE,null,null,n),Eo._currentValue=s),kr(e,t),nn(e,t,i,n),t.child;case 6:return e===null&&Zt&&((e=n=Ne)&&(n=BA(n,t.pendingProps,Mi),n!==null?(t.stateNode=n,fn=t,Ne=null,e=!0):e=!1),e||ba(t)),null;case 13:return hS(e,t,n);case 4:return Xu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ur(t,null,i,n):nn(e,t,i,n),t.child;case 11:return Dv(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,kr(e,t),nn(e,t,i,n),t.child;case 8:return nn(e,t,t.pendingProps.children,n),t.child;case 12:return nn(e,t,t.pendingProps.children,n),t.child;case 10:return Hv(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,lr(t),s=vn(s),i=i(s),t.flags|=1,nn(e,t,i,n),t.child;case 14:return Lv(e,t,t.type,t.pendingProps,n);case 15:return cS(e,t,t.type,t.pendingProps,n);case 19:return om(e,t,n);case 31:return VE(e,t,n);case 22:return uS(e,t,n,t.pendingProps);case 24:return lr(t),i=vn(Ke),e===null?(s=jm(),s===null&&(s=Me,a=Qm(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},tg(t),la(t,Ke,s)):((e.lanes&n)!==0&&(Zp(e,t),Bl(t,null,null,n),Pl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),la(t,Ke,i)):(i=a.cache,la(t,Ke,i),i!==s.cache&&qp(t,[Ke],n,!0))),nn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Zt&&Eh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:kr(e,t),nn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(ot(156,t.tag))}function Ts(e){e.flags|=4}function dp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?gy(t,i):gy(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(GS())e.flags|=8192;else throw sr=$u,$m}else e.flags&=-16777217}function Gv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!mM(t))if(GS())e.flags|=8192;else throw sr=$u,$m}function gu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?By():536870912,e.lanes|=t,yo|=t)}function Ml(e,t){if(!Zt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function WE(e,t,n){var i=t.pendingProps;switch(Km(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ce(t),null;case 1:return Ce(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Rs(Ke),mo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gr(t)?Ts(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,lp())),Ce(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ts(t),a!==null?(Ce(t),Gv(t,a)):(Ce(t),dp(t,s,null,i,n))):a?a!==e.memoizedState?(Ts(t),Ce(t),Gv(t,a)):(Ce(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ts(t),Ce(t),dp(t,s,e,i,n)),null;case 27:if(Wu(t),n=fa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ce(t),t.subtreeFlags&=-33554433,null}e=os.current,Gr(t)?pv(t,e):(e=hM(s,i,n),t.stateNode=e,Ts(t))}return Ce(t),t.subtreeFlags&=-33554433,null;case 5:if(Wu(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ce(t),t.subtreeFlags&=-33554433,null}if(a=os.current,Gr(t))pv(t,a);else{var r=ec(fa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[_n]=t,a[jn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Sn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ts(t)}}return Ce(t),t.subtreeFlags&=-33554433,dp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(ot(166));if(e=fa.current,Gr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=fn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[_n]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||$S(e.nodeValue,n)),e||ba(t,!0)}else e=ec(e).createTextNode(i),e[_n]=t,t.stateNode=e}return Ce(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Gr(t),n!==null){if(e===null){if(!i)throw Error(ot(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(557));e[_n]=t}else rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),e=!1}else n=lp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if((t.flags&128)!==0)throw Error(ot(558))}return Ce(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Gr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(ot(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ot(317));s[_n]=t}else rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),s=!1}else s=lp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gu(t,t.updateQueue),Ce(t),null);case 4:return mo(),e===null&&Ag(t.stateNode.containerInfo),t.flags|=67108864,Ce(t),null;case 10:return Rs(t.type),Ce(t),null;case 19:if(ng(t),i=t.memoizedState,i===null)return Ce(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Ml(i,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=eh(e),a!==null){for(t.flags|=128,Ml(i,!1),e=a.updateQueue,t.updateQueue=e,gu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)px(n,e),n=n.sibling;return Ql(t,xn.current&1|2),Zt&&Es(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&si()>hh&&(t.flags|=128,s=!0,Ml(i,!1),t.lanes=4194304)}else{if(!s)if(e=eh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,gu(t,e),Ml(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Zt)return Ce(t),null}else 2*si()-i.renderingStartTime>hh&&n!==536870912&&(t.flags|=128,s=!0,Ml(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=si(),e.sibling=null,a=xn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Zt?Ql(t,a):(n=a,De(Mn,t),De(xn,n),Cn===null&&(Cn=t)),Zt&&Es(t,i.treeForkCount),e}return Ce(t),null;case 22:case 23:return ei(t),eg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ce(t),t.subtreeFlags&6&&(t.flags|=8192)):Ce(t),n=t.updateQueue,n!==null&&gu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&yn(ir),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rs(Ke),Ce(t),null;case 25:return null;case 30:return t.flags|=33554432,Ce(t),null}throw Error(ot(156,t.tag))}function qE(e,t){switch(Km(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rs(Ke),mo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Wu(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(ot(340));rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(ot(340));rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ng(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return mo(),null;case 10:return Rs(t.type),null;case 22:case 23:return ei(t),eg(),e!==null&&yn(ir),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rs(Ke),null;case 25:return null;default:return null}}function dS(e,t){switch(Km(t),t.tag){case 3:Rs(Ke),mo();break;case 26:case 27:case 5:Wu(t);break;case 4:mo();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:ng(t);break;case 10:Rs(t.type);break;case 22:case 23:ei(t),eg(),e!==null&&yn(ir);break;case 24:Rs(Ke)}}function pc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){ye(t,t.return,o)}}function Ea(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){ye(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){ye(t,t.return,f)}}function pS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Tx(t,n)}catch(i){ye(e,e.return,i)}}}function mS(e,t,n){n.props=fr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ye(e,t,i)}}function es(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Ns(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=aM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new ci(e);Qn(e.child,!1,OA,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ye(e,t,o)}}function gn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){ye(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){ye(e,t,s)}else n.current=null}function rh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)cM(e.stateNode,t[n])}function Vv(e){for(var t=e.return;t!==null&&(yg(t)&&cM(e.stateNode,t.stateNode),!vg(t));)t=t.return}function Hl(e){for(var t=e.return;t!==null&&(yg(t)&&IA(e.stateNode,t.stateNode),!vg(t));)t=t.return}function vg(e){return e.tag===5||e.tag===3||e.tag===27}function yg(e){return e&&e.tag===7&&e.stateNode!==null}function lm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){ye(e,e.return,s)}}function pp(e,t,n){try{var i=e.stateNode;gA(i,e.type,n,t),i[jn]=t}catch(s){ye(e,e.return,s)}}function gS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ra(e.type)||e.tag===4}function mp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||gS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ss)),rh(e,i),le=!0;else if(s!==4&&(s===27&&(rh(e,i),i=null,Ra(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(cm(e,t,n,i),e=e.sibling;e!==null;)cm(e,t,n,i),e=e.sibling}function oh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),rh(e,i),le=!0;else if(s!==4&&(s===27&&(rh(e,i),i=null,Ra(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(oh(e,t,n,i),e=e.sibling;e!==null;)oh(e,t,n,i),e=e.sibling}function _S(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Sn(t,i,n),t[_n]=e,t[jn]=n}catch(a){ye(e,e.return,a)}}var lh=!1,ni=null;function kv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(lh=!0)}var ns=null;function Xv(){var e=ns;return ns=null,e}var Zn=0;function Do(e,t,n,i,s){return Zn=0,vS(e.child,t,n,i,s)}function vS(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Cm(r);i.push(o),o.view&&(a=!0)}else a||Cm(r).view&&(a=!0);lh=!0,nM(r,Zn===0?t:t+"_"+Zn,n),Zn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||vS(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function cs(e,t){for(;e!==null;)e.tag===5?iM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||cs(e.child,t)),e=e.sibling}function Ou(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ou(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(ot(544));var n=t.name;t=Ps(t.default,t.share),t!=="none"&&(Do(e,n,t,null,!1)||cs(e.child,!1))}e=e.sibling}}function um(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Ns(i,n),a=Ps(i.default,n.paired?i.share:i.enter);a!=="none"?Do(e,s,a,null,!1)?(Ou(e),n.paired||t||xo(e,i.onEnter)):cs(e.child,!1):Ou(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)um(e,t),e=e.sibling;else Ou(e)}function hm(e){if(ni!==null&&ni.size!==0){var t=ni;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ps(n.default,n.share);if(a!=="none"&&(Do(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,xo(e,n.onShare)):cs(e.child,!1)),t.delete(i),t.size===0)break}}}hm(e)}e=e.sibling}}}function fm(e){if(e.tag===30){var t=e.memoizedProps,n=Ns(t,e.stateNode),i=ni!==null?ni.get(n):void 0,s=Ps(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Do(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ni.delete(n),xo(e,t.onShare)):xo(e,t.onExit):cs(e.child,!1)),ni!==null&&hm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)fm(e),e=e.sibling;else ni!==null&&hm(e)}function yS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ns(t,e.stateNode);t=Ps(t.default,t.update),e.flags&=-5,t!=="none"&&Do(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&yS(e);e=e.sibling}}function dm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,cs(e.child,!1))}dm(e)}e=e.sibling}}function Iu(e){if(e.tag===30)e.stateNode.paired=null,cs(e.child,!1),dm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Iu(e),e=e.sibling;else dm(e)}function xS(e){for(e=e.child;e!==null;)e.tag===30?cs(e.child,!1):(e.subtreeFlags&33554432)!==0&&xS(e),e=e.sibling}function xg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Zn<a.length){var c=a[Zn],f=Cm(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&nM(l,Zn===0?n:n+"_"+Zn,s),o&&(e.flags&4)!==0||(ns===null&&(ns=[]),ns.push(l,Zn===0?i:i+"_"+Zn,t.memoizedProps)),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:xg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function SS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Ns(n,i),a=Ps(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(MA)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Zn=0,s=xg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||xo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&SS(e,t);e=e.sibling}}var cn=!1,me=!1,ji=!1,gp=!1,Wv=typeof WeakSet=="function"?WeakSet:Set,un=null,$i=!1,Nl=!1,ch=!1,pm=!1;function YE(e,t,n){if(e=e.containerInfo,Am=Ao,e=rx(e),qm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var v;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(v=u.firstChild)!==null;)d=u,u=v;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(v=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(wm={focusedElem:e,selectionRange:i},Ao=!1,n=(n&335544064)===n,un=t,t=n?9270:1024;un!==null;){if(e=un,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&fm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&kv(e),_u(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&fm(i),_u(n);continue}else if(i!==null&&i.memoizedState!==null){n&&kv(e),_u(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,un=i):(n&&yS(e),_u(n))}}ni=null}function _u(e){for(;un!==null;){var t=un,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=fr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){ye(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Nm(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Nm(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ns(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ps(s.default,s.update),s!=="none"&&Do(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(ot(163))}if(i=t.sibling,i!==null){i.return=t.return,un=i;break}un=t.return}}function MS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ts(e,n),i&4&&pc(5,n);break;case 1:if(ts(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ye(n,n.return,r)}else{var s=fr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ye(n,n.return,r)}}i&64&&pS(n),i&512&&es(n,n.return);break;case 3:if(ts(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Tx(e,t)}catch(r){ye(n,n.return,r)}}break;case 27:t===null&&i&4&&_S(n);case 26:case 5:ts(e,n),t===null&&i&4&&lm(n),i&512&&es(n,n.return);break;case 12:ts(e,n);break;case 31:ts(e,n),i&4&&AS(e,n);break;case 13:ts(e,n),i&4&&wS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=aA.bind(null,n),zA(e,n))));break;case 22:if(i=n.memoizedState!==null||cn,!i){var a=t!==null&&t.memoizedState!==null||me;t=cn,s=me,cn=i,(me=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Oi(e,n,i)):ts(e,n),cn=t,me=s}break;case 30:ts(e,n),i&512&&es(n,n.return);break;case 7:i&512&&es(n,n.return);default:ts(e,n)}}function mm(e,t){for(e=e.child;e!==null;)bS(e,t),e=e.sibling}function bS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ye(e,e.return,l)}gm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,le=!0}catch(l){ye(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?oy(o,!0):oy(e.stateNode,!1)}catch(l){ye(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&mm(e,t);break;default:mm(e,t)}}function gm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:bS(n,i);break t;case 22:n.memoizedState===null&&gm(n,i);break t;default:gm(n,i)}}e=e.sibling}}function TS(e){var t=e.alternate;t!==null&&(e.alternate=null,TS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&yh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Fe=null,qn=!1;function Ui(e,t,n){for(n=n.child;n!==null;)ES(e,t,n),n=n.sibling}function ES(e,t,n){if(ai&&typeof ai.onCommitFiberUnmount=="function")try{ai.onCommitFiberUnmount(oc,n)}catch{}switch(n.tag){case 26:me||gn(n,t),Ui(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:me||gn(n,t),Hl(n);var i=Fe,s=qn;Ra(n.type)&&(Fe=n.stateNode,qn=!1),Ui(e,t,n),fM(n.stateNode,n.type,n.memoizedProps),Fe=i,qn=s;break;case 5:me||gn(n,t),Hl(n);case 6:if(n.tag===6&&Hl(n),i=Fe,s=qn,Fe=null,Ui(e,t,n),Fe=i,qn=s,Fe!==null)if(qn)try{(Fe.nodeType===9?Fe.body:Fe.nodeName==="HTML"?Fe.ownerDocument.body:Fe).removeChild(n.stateNode),le=!0}catch(a){ye(n,t,a)}else try{Fe.removeChild(n.stateNode),le=!0}catch(a){ye(n,t,a)}break;case 18:Fe!==null&&(qn?(e=Fe,ry(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),wo(e)):ry(Fe,n.stateNode));break;case 4:i=Fe,s=qn,Fe=n.stateNode.containerInfo,qn=!0,Ui(e,t,n),Fe=i,qn=s;break;case 0:case 11:case 14:case 15:Ea(2,n,t),me||Ea(4,n,t),Ui(e,t,n);break;case 1:me||(gn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&mS(n,t,i)),Ui(e,t,n);break;case 21:Ui(e,t,n);break;case 22:me=(i=me)||n.memoizedState!==null,Ui(e,t,n),me=i;break;case 30:gn(n,t),Ui(e,t,n);break;case 7:me||gn(n,t),Ui(e,t,n);break;default:Ui(e,t,n)}}function AS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{wo(e)}catch(n){ye(t,t.return,n)}}}function wS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wo(e)}catch(n){ye(t,t.return,n)}}function ZE(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Wv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Wv),t;default:throw Error(ot(435,e.tag))}}function vu(e,t){var n=ZE(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=rA.bind(null,e,i);i.then(s,s)}})}function Pn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ra(l.type)){Fe=l.stateNode,qn=!1;break t}break;case 5:Fe=l.stateNode,qn=!1;break t;case 3:case 4:Fe=l.stateNode.containerInfo,qn=!0;break t}l=l.return}if(Fe===null)throw Error(ot(160));ES(r,o,a),Fe=null,qn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)RS(t,e,n),t=t.sibling}var Ii=null;function RS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Pn(t,e,n),Bn(e),s&4&&(Ea(3,e,e.return),pc(3,e),Ea(5,e,e.return));break;case 1:Pn(t,e,n),Bn(e),s&512&&(me||i===null||gn(i,i.return)),s&64&&cn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Ii,Pn(t,e,n),Bn(e),s&512&&(me||i===null||gn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(cn)e.stateNode=eM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[uc]||i[_n]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Sn(i,t,n),i[_n]=e,hn(i),t=i;break t;case"link":if(a=my("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=my("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Sn(i,t,n),s.head.appendChild(i);break;default:throw Error(ot(468,t))}i[_n]=e,hn(i),t=i}e.stateNode=t}else cn||Um(a,e.type,e.stateNode);else e.stateNode=py(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||me||t.parentNode.removeChild(t)):s.count--,n===null?cn||Um(a,e.type,e.stateNode):py(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&pp(e,e.memoizedProps,i.memoizedProps);break;case 27:Pn(t,e,n),Bn(e),s&512&&(me||i===null||gn(i,i.return)),i!==null&&s&4&&pp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ji,ji=!1,Pn(t,e,n),ji=a,Bn(e),s&512&&(me||i===null||gn(i,i.return)),e.flags&32){t=e.stateNode;try{_o(t,""),le=!0}catch(f){ye(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,pp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(gp=!0);break;case 6:if(Pn(t,e,n),Bn(e),s&4){if(e.stateNode===null)throw Error(ot(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,le=!0}catch(f){ye(e,e.return,f)}}break;case 3:if(le=!1,Fu=null,a=Ii,Ii=nc(t.containerInfo),Pn(t,e,n),Ii=a,Bn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{wo(t.containerInfo)}catch(f){ye(e,e.return,f)}gp&&(gp=!1,CS(e)),le=!1;break;case 4:s=ji,ji=cn,i=Q_(),a=Ii,Ii=nc(e.stateNode.containerInfo),Pn(t,e,n),Bn(e),Ii=a,le&&Nl&&(ch=!0),le=i,ji=s;break;case 12:Pn(t,e,n),Bn(e);break;case 31:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 13:Pn(t,e,n),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Lh=si()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=cn,l=me,c=ji;cn=o||a,ji=c||a,me=l||r,Pn(t,e,n),me=l,ji=c,cn=o,Bn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||cn||me||(t=r||me,n=cn,i=me,cn=a||cn,me=t,na(e,2),cn=n,me=i),!a&&ji||mm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,vu(e,n))));break;case 19:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vu(e,t)));break;case 30:s&512&&(me||i===null||gn(i,i.return)),s=Q_(),a=Nl,r=(n&335544064)===n,o=e.memoizedProps,Nl=r&&Ps(o.default,o.update)!=="none",Pn(t,e,n),Bn(e),r&&i!==null&&le&&(e.flags|=4),Nl=a,le=s;break;case 21:break;case 7:s&512&&(me||i===null||gn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Pn(t,e,n),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(gS(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(yg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(vg(s))break;s=s.return}var r=i;if(n==null)throw Error(ot(160));switch(n.tag){case 27:var o=n.stateNode,l=mp(e);oh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(_o(c,""),n.flags&=-33);var f=mp(e);oh(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=mp(e);cm(e,u,p,r);break;default:throw Error(ot(161))}}catch(d){ye(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function CS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;CS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ao=!0,t.reset(),Ao=!1),e=e.sibling}}function Vr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)NS(t,e),t=t.sibling;else SS(t,!1)}function NS(e,t){var n=e.alternate;if(n===null)um(e,!1);else switch(e.tag){case 3:if(pm=$i=!1,Xv(),Vr(t,e),!$i&&!ch){if(e=ns,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];iM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),pm=!0}ns=null;break;case 5:Vr(t,e);break;case 4:i=$i,$i=!1,Vr(t,e),$i&&(ch=!0),$i=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?um(e,!1):Vr(t,e));break;case 30:i=$i,s=Xv(),$i=!1,Vr(t,e),$i&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Ns(a,r),r=Ns(n.memoizedProps,r);var o=Ps(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Zn=0,t=xg(e,n,t,r,o,a,!0),Zn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(xo(e,e.memoizedProps.onUpdate),ns=s):s!==null&&(s.push.apply(s,ns),ns=s),$i=(e.flags&32)!==0?!0:i;break;default:Vr(t,e)}}function ts(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)MS(e,t.alternate,t),t=t.sibling}function na(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ea(4,n,n.return),na(n,i);break;case 1:gn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&mS(n,n.return,s),na(n,i);break;case 27:(i&2)!==0&&fM(n.stateNode,n.type,n.memoizedProps);case 5:gn(n,n.return),n.tag!==5&&n.tag!==27||Hl(n),na(n,i);break;case 6:Hl(n);break;case 26:gn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||me||s.parentNode.removeChild(s),na(n,i);break;case 22:n.memoizedState===null&&na(n,i);break;case 30:gn(n,n.return),na(n,i);break;case 7:gn(n,n.return);default:na(n,i)}e=e.sibling}}function Oi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Oi(s,a,n),pc(4,a);break;case 1:if(Oi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){ye(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)bx(c[s],l)}catch(f){ye(i,i.return,f)}}o&&r&64&&pS(a),es(a,a.return);break;case 27:(n&2)!==0&&_S(a);case 5:a.tag!==5&&a.tag!==27||Vv(a),Oi(s,a,n),o&&i===null&&r&4&&lm(a),es(a,a.return);break;case 6:Vv(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||cn||Um(nc(l.ownerDocument),a.type,l),Oi(s,a,n),o&&i===null&&r&4&&lm(a),es(a,a.return);break;case 12:Oi(s,a,n);break;case 31:Oi(s,a,n),o&&r&4&&AS(s,a);break;case 13:Oi(s,a,n),o&&r&4&&wS(s,a);break;case 22:a.memoizedState===null&&Oi(s,a,n),es(a,a.return);break;case 30:Oi(s,a,n),es(a,a.return);break;case 7:es(a,a.return);default:Oi(s,a,n)}t=t.sibling}}function Sg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&fc(n))}function Mg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fc(e))}function gi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)DS(e,t,n,i),t=t.sibling;else s&&xS(t)}function DS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Iu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:gi(e,t,n,i),a&2048&&pc(9,t);break;case 1:gi(e,t,n,i);break;case 3:gi(e,t,n,i),s&&pm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&fc(a)));break;case 12:if(a&2048){gi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){ye(t,t.return,c)}}else gi(e,t,n,i);break;case 31:gi(e,t,n,i);break;case 13:gi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Iu(o),r._visibility&2?gi(e,t,n,i):Gl(e,t)):(s&&o!==null&&o.memoizedState!==null&&Iu(t),r._visibility&2?gi(e,t,n,i):(r._visibility|=2,Xr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Sg(o,t);break;case 24:gi(e,t,n,i),a&2048&&Mg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(cs(a.child,!0),cs(t.child,!0))),gi(e,t,n,i);break;default:gi(e,t,n,i)}}function Xr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Xr(a,r,o,l,s),pc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Xr(a,r,o,l,s):Gl(a,r):(f._visibility|=2,Xr(a,r,o,l,s)),s&&c&2048&&Sg(r.alternate,r);break;case 24:Xr(a,r,o,l,s),s&&c&2048&&Mg(r.alternate,r);break;default:Xr(a,r,o,l,s)}t=t.sibling}}function Gl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Gl(n,i),s&2048&&Sg(i.alternate,i);break;case 24:Gl(n,i),s&2048&&Mg(i.alternate,i);break;default:Gl(n,i)}t=t.sibling}}var ja=8192;function Ja(e,t,n){if(e.subtreeFlags&ja)for(e=e.child;e!==null;)LS(e,t,n),e=e.sibling}function LS(e,t,n){switch(e.tag){case 26:Ja(e,t,n),e.flags&ja&&(e.memoizedState!==null?jA(n,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&_y(n,e)));break;case 5:Ja(e,t,n),e.flags&ja&&(e=e.stateNode,(t&335544128)===t&&_y(n,e));break;case 3:case 4:var i=Ii;Ii=nc(e.stateNode.containerInfo),Ja(e,t,n),Ii=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ja,ja=16777216,Ja(e,t,n),ja=i):Ja(e,t,n));break;case 30:if((e.flags&ja)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ni===null&&(ni=new Map),ni.set(i,s)}Ja(e,t,n);break;default:Ja(e,t,n)}}function US(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function bl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,IS(i,e)}US(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)OS(e),e=e.sibling}function OS(e){switch(e.tag){case 0:case 11:case 15:bl(e),e.flags&2048&&Ea(9,e,e.return);break;case 3:bl(e);break;case 12:bl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Pu(e)):bl(e);break;default:bl(e)}}function Pu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,IS(i,e)}US(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ea(8,t,t.return),Pu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Pu(t));break;default:Pu(t)}e=e.sibling}}function IS(e,t){for(;un!==null;){var n=un;switch(n.tag){case 0:case 11:case 15:Ea(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:fc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,un=i;else t:for(n=e;un!==null;){i=un;var s=i.sibling,a=i.return;if(TS(i),i===n){un=null;break t}if(s!==null){s.return=a,un=s;break t}un=a}}}var JE={getCacheForType:function(e){var t=vn(Ke),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vn(Ke).controller.signal}},KE=typeof WeakMap=="function"?WeakMap:Map,he=0,Me=null,Qt=null,ee=0,_e=0,$n=null,ca=!1,Lo=!1,bg=!1,Os=0,Xe=0,Aa=0,ar=0,uh=0,ii=0,yo=0,Vl=null,Yn=null,_m=!1,Lh=0,PS=0,hh=1/0,fh=null,va=null,Ge=0,Bi=null,dr=null,ls=0,vm=0,ym=null,BS=null,ho=null,fo=null,po=null,kl=0,Bu=null;function oi(){return(he&2)!==0&&ee!==0?ee&-ee:zt.T!==null?Eg():Gy()}function zS(){if(ii===0)if((ee&536870912)===0||Zt){var e=au;au<<=1,(au&3932160)===0&&(au=262144),ii=e}else ii=536870912;return e=Mn.current,e!==null&&(e.flags|=32),ii}function xo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=aM(Ns(e.memoizedProps,n))),fo===null&&(fo=[]),fo.push(t.bind(null,i))}}function Kn(e,t,n){(e===Me&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(So(e,0),ua(e,ee,ii,!1)),cc(e,n),((he&2)===0||e!==Me)&&(e===Me&&((he&2)===0&&(ar|=n),Xe===4&&ua(e,ee,ii,!1)),hs(e))}function FS(e,t,n){if((he&6)!==0)throw Error(ot(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||lc(e,t),s=i?$E(e,t):_p(e,t,!0),a=i;do{if(s===0){Lo&&!i&&ua(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!QE(n)){s=_p(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Vl;var l=o.current.memoizedState.isDehydrated;if(l&&(So(o,r).flags|=256),r=_p(o,r,!1),r!==2&&r!==6){if(bg&&!l){o.errorRecoveryDisabledLanes|=a,ar|=a,s=4;break t}a=Yn,Yn=s,a!==null&&(Yn===null?Yn=a:Yn.push.apply(Yn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){So(e,0),ua(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(ot(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ua(i,t,ii,!ca);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(ot(329))}if((t&62914560)===t&&(s=Lh+300-si(),10<s)){if(ua(i,t,ii,!ca),vh(i,0,!0)!==0)break t;ls=t,i.timeoutHandle=wg(qv.bind(null,i,n,Yn,fh,_m,t,ii,ar,yo,ca,a,"Throttled",-0,0),s);break t}qv(i,n,Yn,fh,_m,t,ii,ar,yo,ca,a,null,-0,0)}}break}while(!0);hs(e)}function qv(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var v=t.subtreeFlags,M=(a&335544064)===a;if(p=null,(M||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ss},ni=null,LS(t,a,p),M&&(v=p,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(v.count++,v.waitingForViewTransition=!0,v=ic.bind(v),M.finished.then(v,v))),v=(a&62914560)===a?Lh-si():(a&4194048)===a?PS-si():0,v=$A(p,v),v!==null)){ls=a,e.cancelPendingCommit=v(Zv.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),ua(e,a,r,!c);return}Zv(e,t,a,n,i,s,r,o,l,c,f,p)}function QE(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!li(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ua(e,t,n,i){t=Py(e,t),t&=~uh,t&=~ar,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ri(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&zy(e,n,t)}function Uh(){return(he&6)===0?(mc(0,!1),!1):!0}function Tg(){if(Qt!==null){if(_e===0)var e=Qt.return;else e=Qt,As=vr=null,og(e),lo=null,Kl=0,e=Qt;for(;e!==null;)dS(e.alternate,e),e=e.return;Qt=null}}function So(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,yA(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ls=0,Tg(),Me=e,Qt=n=ws(e.current,null),ee=t,_e=0,$n=null,ca=!1,Lo=lc(e,t),bg=!1,yo=ii=uh=ar=Aa=Xe=0,Yn=Vl=null,_m=!1,Os=Py(e,t),bh(),n}function HS(e,t){Wt=null,zt.H=sh,t===No||t===Ah?(t=yv(),_e=3):t===$m?(t=yv(),_e=4):_e=t===mg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,Qt===null&&(Xe=1,ah(e,Si(t,e.current)))}function GS(){var e=Mn.current;return e===null?!0:(ee&4194048)===ee?Cn===null:(ee&62914560)===ee||(ee&536870912)!==0?e===Cn:!1}function VS(){var e=zt.H;return zt.H=sh,e===null?sh:e}function kS(){var e=zt.A;return zt.A=JE,e}function dh(){Xe=4,ca||(ee&4194048)!==ee&&Mn.current!==null||(Lo=!0),(Aa&134217727)===0&&(ar&134217727)===0||Me===null||ua(Me,ee,ii,!1)}function _p(e,t,n){var i=he;he|=2;var s=VS(),a=kS();(Me!==e||ee!==t)&&(fh=null,So(e,t)),t=!1;var r=Xe;t:do try{if(_e!==0&&Qt!==null){var o=Qt,l=$n;switch(_e){case 8:Tg(),r=6;break t;case 3:case 2:case 9:case 6:Mn.current===null&&(t=!0);var c=_e;if(_e=0,$n=null,io(e,o,l,c),n&&Lo){r=0;break t}break;default:c=_e,_e=0,$n=null,io(e,o,l,c)}}jE(),r=Xe;break}catch(f){HS(e,f)}while(!0);return t&&e.shellSuspendCounter++,As=vr=null,he=i,zt.H=s,zt.A=a,Qt===null&&(Me=null,ee=0,bh()),r}function jE(){for(;Qt!==null;)XS(Qt)}function $E(e,t){var n=he;he|=2;var i=VS(),s=kS();Me!==e||ee!==t?(fh=null,hh=si()+500,So(e,t)):Lo=lc(e,t);t:do try{if(_e!==0&&Qt!==null){t=Qt;var a=$n;e:switch(_e){case 1:_e=0,$n=null,io(e,t,a,1);break;case 2:case 9:if(vv(a)){_e=0,$n=null,Yv(t);break}t=function(){_e!==2&&_e!==9||Me!==e||(_e=7),hs(e)},a.then(t,t);break t;case 3:_e=7;break t;case 4:_e=5;break t;case 7:vv(a)?(_e=0,$n=null,Yv(t)):(_e=0,$n=null,io(e,t,a,7));break;case 5:var r=null;switch(Qt.tag){case 26:r=Qt.memoizedState;case 5:case 27:var o=Qt;if(r?mM(r):o.stateNode.complete){_e=0,$n=null;var l=o.sibling;if(l!==null)Qt=l;else{var c=o.return;c!==null?(Qt=c,Oh(c)):Qt=null}break e}}_e=0,$n=null,io(e,t,a,5);break;case 6:_e=0,$n=null,io(e,t,a,6);break;case 8:Tg(),Xe=6;break t;default:throw Error(ot(462))}}tA();break}catch(f){HS(e,f)}while(!0);return As=vr=null,zt.H=i,zt.A=s,he=n,Qt!==null?0:(Me=null,ee=0,bh(),Xe)}function tA(){for(;Qt!==null&&!_T();)XS(Qt)}function XS(e){var t=fS(e.alternate,e,Os);e.memoizedProps=e.pendingProps,t===null?Oh(e):Qt=t}function Yv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Iv(n,t,t.pendingProps,t.type,void 0,ee);break;case 11:t=Iv(n,t,t.pendingProps,t.type.render,t.ref,ee);break;case 5:og(t);var i=t;i===fn&&(Zt?(Qu(i),i.tag===5&&i.stateNode!=null&&(Ne=i.stateNode)):(Qu(i),Zt=!0));default:dS(n,t),t=Qt=px(t,Os),t=fS(n,t,Os)}e.memoizedProps=e.pendingProps,t===null?Oh(e):Qt=t}function io(e,t,n,i){As=vr=null,og(t),lo=null,Kl=0;var s=t.return;try{if(GE(e,s,t,n,ee)){Xe=1,ah(e,Si(n,e.current)),Qt=null;return}}catch(a){if(s!==null)throw Qt=s,a;Xe=1,ah(e,Si(n,e.current)),Qt=null;return}t.flags&32768?(Zt||i===1?e=!0:Lo||(ee&536870912)!==0?e=!1:(ca=e=!0,(i===2||i===9||i===3||i===6)&&(i=Mn.current,i!==null&&i.tag===13&&(i.flags|=16384))),WS(t,e)):Oh(t)}function Oh(e){var t=e;do{if((t.flags&32768)!==0){WS(t,ca);return}e=t.return;var n=WE(t.alternate,t,Os);if(n!==null){Qt=n;return}if(t=t.sibling,t!==null){Qt=t;return}Qt=t=e}while(t!==null);Xe===0&&(Xe=5)}function WS(e,t){do{var n=qE(e.alternate,e);if(n!==null){n.flags&=32767,Qt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Qt=e;return}Qt=e=n}while(e!==null);Xe=6,Qt=null}function Zv(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do Ih();while(Ge!==0);if((he&6)!==0)throw Error(ot(327));if(t!==null){if(t===e.current)throw Error(ot(177));e===Me&&(Qt=Me=null,ee=0),dr=t,Bi=e,ls=n,ym=s,BS=i,eA(e,t,n,r,o,l,p)}}function eA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(vm=o,o|=Ym,wT(e,n,o,i,s,a),fo=null,(n&335544064)===n?(po=CE(e),i=10262):(po=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,oA(qu,function(){return bm(),null})):(e.callbackNode=null,e.callbackPriority=0),lh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null,s=fe.p,fe.p=2,a=he,he|=4;try{YE(e,t,n)}finally{he=a,fe.p=s,zt.T=i}}Ge=1,lh?ho=EA(r,e.containerInfo,po,xm,Sm,iA,Mm,bm,nA,null,null):(xm(),Sm(),Mm())}function nA(e){if(Ge!==0){var t=Bi.onRecoverableError;t(e,{componentStack:null})}}function iA(){Ge===3&&(Ge=0,NS(dr,Bi),Ge=4)}function xm(){if(Ge===1){Ge=0;var e=Bi,t=dr,n=ls,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null;var s=fe.p;fe.p=2;var a=he;he|=4;try{Nl=ch=!1,RS(t,e,n),n=wm;var r=rx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&ax(o.ownerDocument.documentElement,o)){if(l!==null&&qm(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),v=o.textContent.length,M=Math.min(l.start,v),g=l.end===void 0?M:Math.min(l.end,v);!d.extend&&M>g&&(r=g,g=M,M=r);var h=uv(o,M),m=uv(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var y=p.createRange();y.setStart(h.node,h.offset),d.removeAllRanges(),M>g?(d.addRange(y),d.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),d.addRange(y))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Ao=!!Am,wm=Am=null}finally{he=a,fe.p=s,zt.T=i}}e.current=t,Ge=2}}function Sm(){if(Ge===2){Ge=0;var e=Bi,t=dr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=zt.T,zt.T=null;var i=fe.p;fe.p=2;var s=he;he|=4;try{MS(e,t.alternate,t)}finally{he=s,fe.p=i,zt.T=n}}Ge=3}}function Mm(){if(Ge===4||Ge===3){Ge=0;var e=ho;ho=null,vT();var t=Bi,n=dr,i=ls,s=BS,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ge=5:(Ge=0,dr=Bi=null,qS(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(va=null),Hm(i),n=n.stateNode,ai&&typeof ai.onCommitFiberRoot=="function")try{ai.onCommitFiberRoot(oc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=zt.T,a=fe.p,fe.p=2,zt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{zt.T=n,fe.p=a}}if(s=fo,r=po,po=null,s!==null&&(fo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ls&3)!==0&&Ih(),hs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Bu?kl++:(kl=0,Bu=t):(kl=0,Bu=null),mc(0,!1)}}function qS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,fc(t)))}function Ih(){return ho!==null&&(ho.skipTransition(),ho=null),xm(),Sm(),Mm(),bm()}function bm(){if(Ge!==5)return!1;var e=Bi,t=vm;vm=0;var n=Hm(ls),i=zt.T,s=fe.p;try{fe.p=32>n?32:n,zt.T=null,n=ym,ym=null;var a=Bi,r=ls;if(Ge=0,dr=Bi=null,ls=0,(he&6)!==0)throw Error(ot(331));var o=he;if(he|=4,OS(a.current),DS(a,a.current,r,n),he=o,mc(0,!1),ai&&typeof ai.onPostCommitFiberRoot=="function")try{ai.onPostCommitFiberRoot(oc,a)}catch{}return!0}finally{fe.p=s,zt.T=i,qS(e,t)}}function Jv(e,t,n){t=Si(n,t),t=nm(e.stateNode,t,2),e=ma(e,t,2),e!==null&&(cc(e,2),hs(e))}function ye(e,t,n){if(e.tag===3)Jv(e,e,n);else for(;t!==null;){if(t.tag===3){Jv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(va===null||!va.has(i))){e=Si(n,e),n=oS(2),i=ma(t,n,2),i!==null&&(lS(n,i,t,e),cc(i,2),hs(i));break}}t=t.return}}function vp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new KE;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(bg=!0,s.add(n),e=sA.bind(null,e,t,n),t.then(e,e))}function sA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Me===e&&(ee&n)===n&&((Xe===4||Xe===3&&(ee&62914560)===ee&&300>si()-Lh)&&(he&2)===0?So(e,0):uh|=n,yo===ee&&(yo=0)),hs(e)}function YS(e,t){t===0&&(t=By()),e=_r(e,t),e!==null&&(cc(e,t),hs(e))}function aA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),YS(e,n)}function rA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(ot(314))}i!==null&&i.delete(t),YS(e,n)}function oA(e,t){return zm(e,t)}var Mo=null,Wr=null,Tm=!1,ph=!1,yp=!1,ha=0;function hs(e){e!==Wr&&e.next===null&&(Wr===null?Mo=Wr=e:Wr=Wr.next=e),ph=!0,Tm||(Tm=!0,cA())}function mc(e,t){if(!yp&&ph){yp=!0;do for(var n=!1,i=Mo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ri(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Kv(i,a))}else a=ee,a=vh(i,i===Me?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||lc(i,a)||(n=!0,Kv(i,a));i=i.next}while(n);yp=!1}}function lA(){ZS()}function ZS(){ph=Tm=!1;var e=0;ha!==0&&vA()&&(e=ha);for(var t=si(),n=null,i=Mo;i!==null;){var s=i.next,a=JS(i,t);a===0?(i.next=null,n===null?Mo=s:n.next=s,s===null&&(Wr=n)):(n=i,(e!==0||(a&3)!==0)&&(ph=!0)),i=s}Ge!==0&&Ge!==5||mc(e,!1),ha!==0&&(ha=0)}function JS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ri(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=AT(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Me,n=ee,n=vh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Qd(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||lc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Qd(i),Hm(n)){case 2:case 8:n=Oy;break;case 32:n=qu;break;case 268435456:n=Iy;break;default:n=qu}return i=KS.bind(null,e),n=zm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Qd(i),e.callbackPriority=2,e.callbackNode=null,2}function KS(e,t){if(Ge!==0&&Ge!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ih()&&e.callbackNode!==n)return null;var i=ee;return i=vh(e,e===Me?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(FS(e,i,t),JS(e,si()),e.callbackNode!=null&&e.callbackNode===n?KS.bind(null,e):null)}function Kv(e,t){if(Ih())return null;FS(e,t,!0)}function cA(){xA(function(){(he&6)!==0?zm(Uy,lA):ZS()})}function Eg(){if(ha===0){var e=cr;e===0&&(e=su,su<<=1,(su&261888)===0&&(su=256)),ha=e}return ha}function Qv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Eu(e)}function uA(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Qv((s[jn]||null).action),r=i.submitter;r&&(t=(t=r[jn]||null)?Qv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new xh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ha!==0){var l=new FormData(s,r);tm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),tm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(yu=0;yu<kp.length;yu++)xu=kp[yu],jv=xu.toLowerCase(),$v=xu[0].toUpperCase()+xu.slice(1),zi(jv,"on"+$v);var xu,jv,$v,yu;zi(lx,"onAnimationEnd");zi(cx,"onAnimationIteration");zi(ux,"onAnimationStart");zi("dblclick","onDoubleClick");zi("focusin","onFocus");zi("focusout","onBlur");zi(SE,"onTransitionRun");zi(ME,"onTransitionStart");zi(bE,"onTransitionCancel");zi(hx,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);mr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));mr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mr("onBeforeInput",["compositionend","keypress","textInput","paste"]);mr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($l));function QS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Zu(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Zu(f)}s.currentTarget=null,a=l}}}}function Kt(e,t){var n=t[Y_];n===void 0&&(n=t[Y_]=new Set);var i=e+"__bubble";n.has(i)||(jS(t,e,2,!1),n.add(i))}function xp(e,t,n){var i=0;t&&(i|=4),jS(n,e,i,t)}var Su="_reactListening"+Math.random().toString(36).slice(2);function Ag(e){if(!e[Su]){e[Su]=!0,ky.forEach(function(n){n!=="selectionchange"&&(hA.has(n)||xp(n,!1,e),xp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Su]||(t[Su]=!0,xp("selectionchange",!1,t))}}function jS(e,t,n,i){switch(MM(t)){case 2:var s=iw;break;case 8:s=sw;break;default:s=Ug}n=s.bind(null,t,n,e),s=void 0,!Fp||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Sp(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=$a(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Qy(function(){var c=a,f=Vm(n),p=[];t:{var u=fx.get(e);if(u!==void 0){var d=xh,v=e;switch(e){case"keypress":if(wu(n)===0)break t;case"keydown":case"keyup":d=QT;break;case"focusin":v="focus",d=ip;break;case"focusout":v="blur",d=ip;break;case"beforeblur":case"afterblur":d=ip;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=ev;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=FT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=nE;break;case lx:case cx:case ux:d=VT;break;case hx:d=sE;break;case"scroll":case"scrollend":d=BT;break;case"wheel":d=rE;break;case"copy":case"cut":case"paste":d=XT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=iv;break;case"submit":d=tE;break;case"toggle":case"beforetoggle":d=lE}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),h=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,y;m!==null;){var x=m;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||h===null||(x=Wl(m,h),x!=null&&M.push(tc(m,x,y))),g)break;m=m.return}0<M.length&&(u=new d(u,v,null,n,f),p.push({event:u,listeners:M}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==zp&&(v=n.relatedTarget||n.fromElement)&&($a(v)||v[Ro]))break t;(u||d)&&(v=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?$a(d):null,d!==null&&(g=rc(d),M=d.tag,d!==g||M!==5&&M!==27&&M!==6)&&(d=null)):(u=null,d=c),u!==d&&(M=ev,x="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=iv,x="onPointerLeave",h="onPointerEnter",m="pointer"),g=u==null?v:Rl(u),y=d==null?v:Rl(d),v=new M(x,m+"leave",u,n,f),v.target=g,v.relatedTarget=y,x=null,$a(f)===c&&(M=new M(h,m+"enter",d,n,f),M.target=y,M.relatedTarget=g,x=M),g=x,M=u&&d?Ap(u,d,fA):null,u!==null&&ty(p,v,u,M,!1),d!==null&&g!==null&&ty(p,g,d,M,!0)))}t:{if(u=c?Rl(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var E=ov;else if(rv(u))if(ix)E=vE;else{E=gE;var A=mE}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Gm(c.elementType)&&(E=ov):E=_E;if(E&&(E=E(e,c))){nx(p,E,n,f);break t}A&&A(e,u,c)}switch(A=c?Rl(c):window,e){case"focusin":(rv(A)||A.contentEditable==="true")&&(Qr=A,Gp=c,Ul=null);break;case"focusout":Ul=Gp=Qr=null;break;case"mousedown":Vp=!0;break;case"contextmenu":case"mouseup":case"dragend":Vp=!1,hv(p,n,f);break;case"selectionchange":if(xE)break;case"keydown":case"keyup":hv(p,n,f)}var _;if(Wm)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else Kr?tx(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&($y&&n.locale!=="ko"&&(Kr||T!=="onCompositionStart"?T==="onCompositionEnd"&&Kr&&(_=jy()):(oa=f,km="value"in oa?oa.value:oa.textContent,Kr=!0)),A=mh(c,T),0<A.length&&(T=new nv(T,e,null,n,f),p.push({event:T,listeners:A}),_?T.data=_:(_=ex(n),_!==null&&(T.data=_)))),(_=uE?hE(e,n):fE(e,n))&&(T=mh(c,"onBeforeInput"),0<T.length&&(A=new nv("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:T}),A.data=_)),uA(p,e,c,n,f)}QS(p,t)})}function tc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function mh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Wl(e,n),s!=null&&i.unshift(tc(e,s,a)),s=Wl(e,t),s!=null&&i.push(tc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function fA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ty(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Wl(n,a),c!=null&&r.unshift(tc(n,c,l))):s||(c=Wl(n,a),c!=null&&r.push(tc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var dA=/\r\n?/g,pA=/\u0000|\uFFFD/g;function ey(e){return(typeof e=="string"?e:""+e).replace(dA,`
`).replace(pA,"")}function $S(e,t){return t=ey(t),ey(e)===t}function ve(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||_o(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&_o(e,""+i);else return;break;case"className":ou(e,"class",i);break;case"tabIndex":ou(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ou(e,n,i);break;case"style":Ky(e,i,a);return;case"data":if(t!=="object"){ou(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Eu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&ve(e,t,"name",s.name,s,null),ve(e,t,"formEncType",s.formEncType,s,null),ve(e,t,"formMethod",s.formMethod,s,null),ve(e,t,"formTarget",s.formTarget,s,null)):(ve(e,t,"encType",s.encType,s,null),ve(e,t,"method",s.method,s,null),ve(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Eu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ss);return;case"onScroll":i!=null&&Kt("scroll",e);return;case"onScrollEnd":i!=null&&Kt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Eu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Kt("beforetoggle",e),Kt("toggle",e),Tu(e,"popover",i);break;case"xlinkActuate":bs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":bs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":bs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":bs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":bs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":bs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":bs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":bs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":bs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Tu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=IT.get(n)||n,Tu(e,n,i);else return}le=!0}function Em(e,t,n,i,s,a){switch(n){case"style":Ky(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")_o(e,i);else if(typeof i=="number"||typeof i=="bigint")_o(e,""+i);else return;break;case"onScroll":i!=null&&Kt("scroll",e);return;case"onScrollEnd":i!=null&&Kt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ss);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[jn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}le=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Tu(e,n,i)}return}le=!0}function Sn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Kt("error",e),Kt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:ve(e,t,a,r,n,null)}}s&&ve(e,t,"srcSet",n.srcSet,n,null),i&&ve(e,t,"src",n.src,n,null);return;case"input":Kt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ot(137,t));break;default:ve(e,t,i,f,n,null)}}Yy(e,a,o,l,c,r,s,!1);return;case"select":Kt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ve(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?ao(e,!!i,t,!1):n!=null&&ao(e,!!i,n,!0);return;case"textarea":Kt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ot(91));break;default:ve(e,t,r,o,n,null)}Jy(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ve(e,t,l,i,n,null));return;case"dialog":Kt("beforetoggle",e),Kt("toggle",e),Kt("cancel",e),Kt("close",e);break;case"iframe":case"object":Kt("load",e);break;case"video":case"audio":for(i=0;i<$l.length;i++)Kt($l[i],e);break;case"image":Kt("error",e),Kt("load",e);break;case"details":Kt("toggle",e);break;case"embed":case"source":case"link":Kt("error",e),Kt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:ve(e,t,c,i,n,null)}return;default:if(Gm(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Em(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ve(e,t,o,i,n,null))}var mA={};function gA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||ve(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(le=!0),a=d;break;case"name":d!==p&&(le=!0),s=d;break;case"checked":d!==p&&(le=!0),c=d;break;case"defaultChecked":d!==p&&(le=!0),f=d;break;case"value":d!==p&&(le=!0),r=d;break;case"defaultValue":d!==p&&(le=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(ot(137,t));break;default:d!==p&&ve(e,t,u,d,i,p)}}Bp(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||ve(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(le=!0),u=a;break;case"defaultValue":a!==l&&(le=!0),o=a;break;case"multiple":a!==l&&(le=!0),r=a;default:a!==l&&ve(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?ao(e,!!n,u,!1):!!i!=!!n&&(t!=null?ao(e,!!n,t,!0):ao(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ve(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(le=!0),u=s;break;case"defaultValue":s!==a&&(le=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(ot(91));break;default:s!==a&&ve(e,t,r,s,i,a)}Zy(e,u,d);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:ve(e,t,v,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(le=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):ve(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&ve(e,t,M,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ot(137,t));break;default:ve(e,t,c,u,i,d)}return;default:if(Gm(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Em(e,t,g,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Em(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&ve(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||ve(e,t,p,u,i,d)}function ny(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _A(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&ny(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&ny(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Am=null,wm=null;function ec(e){return e.nodeType===9?e:e.ownerDocument}function iy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function tM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function eM(e,t,n,i){return n=ec(n).createElement(e),n[_n]=i,n[jn]=t,Sn(n,e,t),hn(n),n}function Rm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Mp=null;function vA(){var e=window.event;return e&&e.type==="popstate"?e===Mp?!1:(Mp=e,!0):(Mp=null,!1)}var wg=typeof setTimeout=="function"?setTimeout:void 0,yA=typeof clearTimeout=="function"?clearTimeout:void 0,sy=typeof Promise=="function"?Promise:void 0,ay=typeof requestAnimationFrame=="function"?requestAnimationFrame:wg,xA=typeof queueMicrotask=="function"?queueMicrotask:typeof sy<"u"?function(e){return sy.resolve(null).then(e).catch(SA)}:wg;function SA(e){setTimeout(function(){throw e})}function Ra(e){return e==="head"}function ry(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),wo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Tp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Tp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[uc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Tp(e.ownerDocument.body);n=s}while(n);wo(t)}function oy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function nM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function iM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function sM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Cm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return sM(t,n,e)}function MA(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return sM(t,n,e)}function bA(e){return e.documentElement.clientHeight}function TA(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EA(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,v=c.fonts.status;i();var M=[];if(v==="loaded"&&(bA(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),v=M.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var y=g[m];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<u.innerHeight&&x.left<u.innerWidth){if(h+=gM(y),h>Hu){M.length=v;break}y=new Promise(TA.bind(y)),M.push(y)}}}if(0<M.length)return u=Promise.race([Promise.all(M),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var v=u[d],M=v.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(v),v=M.getKeyframes();for(var h=g=void 0,m=!0,y=0;y<v.length;y++){var x=v[y],E=x.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=x.height,h===void 0)h=E;else if(h!==E){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&h!==void 0&&(M.setKeyframes(v),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==h)&&(m=v[0],m.width=g,m.height=h,m=v[v.length-1],m.width=g,m.height=h,M.setKeyframes(v))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function tr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}tr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:be({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};tr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};tr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function aM(e){return{name:e,group:new tr("group",e),imagePair:new tr("image-pair",e),old:new tr("old",e),new:new tr("new",e)}}function ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(rM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=bo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Qn(this._fragmentFiber.child,!1,AA,e,o,i)}this._eventListeners=a}};function AA(e,t,n,i){return sn(e).addEventListener(t,n,i),!1}ci.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=rM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=bo(s.optionsOrUseCapture),Qn(this._fragmentFiber.child,!1,wA,e,n,s),i.splice(t,1),a!==null&&a()}};function wA(e,t,n,i){return sn(e).removeEventListener(t,n,i),!1}function bo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ly(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function rM(e,t,n,i){if(e.length===0)return-1;i=ly(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&ly(a.optionsOrUseCapture)===i)return s}return-1}ci.prototype.dispatchEvent=function(e){var t=pr(this._fragmentFiber);if(t===null)return!0;t=sn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,bo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,bo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ci.prototype.focus=function(e){Qn(this._fragmentFiber.child,!0,oM,e,void 0,void 0)};function oM(e,t){return e.tag===6?!1:(e=sn(e),FA(e,t))}ci.prototype.focusLast=function(e){var t=[];Qn(this._fragmentFiber.child,!0,Rg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!oM(t[n],e);n--);};function Rg(e,t){return t.push(e),!1}ci.prototype.blur=function(){var e=pr(this._fragmentFiber);e!==null&&(e=sn(e),e=ec(e).activeElement,e!==null&&Qn(this._fragmentFiber.child,!1,RA,e,void 0,void 0))};function RA(e,t){return e.tag===6?!1:(e=sn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Qn(this._fragmentFiber.child,!1,CA,e,void 0,void 0)};function CA(e,t){return e.tag===6||(e=sn(e),t.observe(e)),!1}ci.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Qn(this._fragmentFiber.child,!1,NA,e,void 0,void 0);for(var n=t=0;n<Pi.length;n++){var i=Pi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Pi[t++]=i}Pi.length=t}};function NA(e,t){return e.tag===6||(e=sn(e),t.unobserve(e)),!1}var Pi=[],bp=!1;function DA(e,t,n){Pi.push({fragmentInstance:e,observer:t,instance:n}),bp||(bp=!0,HA(function(){bp=!1;var i=Pi;Pi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}ci.prototype.getClientRects=function(){var e=[];return Qn(this._fragmentFiber.child,!1,LA,e,void 0,void 0),e};function LA(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=sn(e),t.push.apply(t,e.getClientRects());return!1}ci.prototype.getRootNode=function(e){var t=pr(this._fragmentFiber);return t===null?this:sn(t).getRootNode(e)};ci.prototype.compareDocumentPosition=function(e){var t=pr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Qn(this._fragmentFiber.child,!1,Rg,n,void 0,void 0);var i=sn(t);if(n.length===0){if(n=i,G_(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Cy(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=sn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=sn(n[0]),s=sn(n[n.length-1]);var a=G_(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||UA(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function UA(e,t,n,i,s){var a=$a(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=pr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Ap(n,a,V_),t===null?t=!1:(Qn(t,!0,cT,a,n),a=qr,qr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Ap(i,a,V_),t===null?t=!1:(Qn(t,!0,uT,a,i),a=qr,Ep=qr=null,t=a!==null)),t):!1}function cy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(ot(566));var t=[];Qn(this._fragmentFiber.child,!1,Rg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Cy(this._fragmentFiber);if(i=n?i[1]||i[0]||pr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=sn(i),cy(e,n);return}if(i=sn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=sn(s),cy(s,n)):sn(s).scrollIntoView(e),i+=n?-1:1}};function OA(e,t){return e=sn(e),lM(e,t),!1}function lM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function cM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Pi.length;o++){var l=Pi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Pi[r++]=l)}Pi.length=r,a.observe(e)}),lM(e,t))}function IA(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?DA(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Nm(n),yh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function PA(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[uc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=bi(e.nextSibling),e===null)break}return null}function BA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=bi(e.nextSibling),e===null))return null;return e}function uM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=bi(e.nextSibling),e===null))return null;return e}function Dm(e){return e.data==="$?"||e.data==="$~"}function Cg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function bi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Lm=null;function uy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return bi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function hy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function FA(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function HA(e){ay(function(){ay(function(t){return e(t)})})}function hM(e,t,n){switch(t=ec(n),e){case"html":if(e=t.documentElement,!e)throw Error(ot(452));return e;case"head":if(e=t.head,!e)throw Error(ot(453));return e;case"body":if(e=t.body,!e)throw Error(ot(454));return e;default:throw Error(ot(451))}}function fM(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&ve(e,t,i,null,mA,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ss&&(e.onclick=null),yh(e)}function Tp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);yh(e)}var Ti=new Map,fy=new Set;function nc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Bs=fe.d;fe.d={f:GA,r:VA,D:kA,C:XA,L:WA,m:qA,X:ZA,S:YA,M:JA};function GA(){var e=Bs.f(),t=Uh();return e||t}function VA(e){var t=Co(e);t!==null&&t.tag===5&&t.type==="form"?Kx(t):Bs.r(e)}var Uo=typeof document>"u"?null:document;function dM(e,t,n){var i=Uo;if(i&&typeof t=="string"&&t){var s=xi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),fy.has(s)||(fy.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Sn(t,"link",e),hn(t),i.head.appendChild(t)))}}function kA(e){Bs.D(e),dM("dns-prefetch",e,null)}function XA(e,t){Bs.C(e,t),dM("preconnect",e,t)}function WA(e,t,n){Bs.L(e,t,n);var i=Uo;if(i&&e&&t){var s='link[rel="preload"][as="'+xi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+xi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+xi(n.imageSizes)+'"]')):s+='[href="'+xi(e)+'"]';var a=s;switch(t){case"style":a=To(e);break;case"script":a=Oo(e)}if(!(Ti.has(a)||(e=be({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ti.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(gc(a))||t==="script"&&i.querySelector(_c(a))))){var r=i.createElement("link");Sn(r,"link",e),t==="style"&&(r[Yu]=!0,r.onload=r.onerror=function(){Vy(r)}),hn(r),i.head.appendChild(r)}}}function qA(e,t){Bs.m(e,t);var n=Uo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+xi(i)+'"][href="'+xi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Oo(e)}if(!Ti.has(a)&&(e=be({rel:"modulepreload",href:e},t),Ti.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(_c(a)))return}i=n.createElement("link"),Sn(i,"link",e),hn(i),n.head.appendChild(i)}}}function YA(e,t,n){Bs.S(e,t,n);var i=Uo;if(i&&e){var s=so(i).hoistableStyles,a=To(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(gc(a)))o.loading=5;else{e=be({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ti.get(a))&&Ng(e,n);var l=r=i.createElement("link");hn(l),Sn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,zu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function ZA(e,t){Bs.X(e,t);var n=Uo;if(n&&e){var i=so(n).hoistableScripts,s=Oo(e),a=i.get(s);a||(a=n.querySelector(_c(s)),a||(e=be({src:e,async:!0},t),(t=Ti.get(s))&&Dg(e,t),a=n.createElement("script"),hn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function JA(e,t){Bs.M(e,t);var n=Uo;if(n&&e){var i=so(n).hoistableScripts,s=Oo(e),a=i.get(s);a||(a=n.querySelector(_c(s)),a||(e=be({src:e,async:!0,type:"module"},t),(t=Ti.get(s))&&Dg(e,t),a=n.createElement("script"),hn(a),Sn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function dy(e,t,n,i){var s=(s=fa.current)?nc(s):null;if(!s)throw Error(ot(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=To(n.href),t=so(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=To(n.href);var a=so(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(gc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ti.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ti.set(e,a)),KA(s,e,a,r.state))),t&&i===null)throw Error(ot(528,""));return r}if(t&&i!==null)throw Error(ot(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Oo(n),t=so(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ot(444,e))}}function To(e){return'href="'+xi(e)+'"'}function gc(e){return'link[rel="stylesheet"]['+e+"]"}function pM(e){return be({},e,{"data-precedence":e.precedence,precedence:null})}function KA(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yu]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Yu]=!0,t.onload=t.onerror=Vy.bind(null,t),Sn(t,"link",n),hn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Oo(e){return'[src="'+xi(e)+'"]'}function _c(e){return"script[async]"+e}function py(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+xi(n.href)+'"]');if(i)return t.instance=i,hn(i),i;var s=be({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),hn(i),Sn(i,"style",s),zu(i,n.precedence,e),t.instance=i;case"stylesheet":s=To(n.href);var a=e.querySelector(gc(s));if(a)return t.state.loading|=4,t.instance=a,hn(a),a;i=pM(n),(s=Ti.get(s))&&Ng(i,s),a=(e.ownerDocument||e).createElement("link"),hn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),t.state.loading|=4,zu(a,n.precedence,e),t.instance=a;case"script":return a=Oo(n.src),(s=e.querySelector(_c(a)))?(t.instance=s,hn(s),s):(i=n,(s=Ti.get(a))&&(i=be({},n),Dg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),hn(s),Sn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(ot(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,zu(i,n.precedence,e));return t.instance}function zu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ng(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Dg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Fu=null;function my(e,t,n){if(Fu===null){var i=new Map,s=Fu=new Map;s.set(n,i)}else s=Fu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[uc]||a[_n]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Um(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function QA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function gy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function mM(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function gM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function _y(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=gM(t),e.suspenseyImages.push(t)),e=tw.bind(e),t.decode().then(e,e))}function jA(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=To(i.href),a=t.querySelector(gc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ic.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,hn(a);return}a=t.ownerDocument||t,i=pM(i),(s=Ti.get(s))&&Ng(i,s),a=a.createElement("link"),hn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Sn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ic.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Hu=0;function $A(e,t){return e.stylesheets&&e.count===0&&Gu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Gu(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Hu===0&&(Hu=62500*_A());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Gu(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Hu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function _M(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Gu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ic(){this.count--,_M(this)}function tw(){this.imgCount--,_M(this)}var gh=null;function Gu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,gh=new Map,t.forEach(ew,e),gh=null,ic.call(e))}function ew(e,t){if(!(t.state.loading&4)){var n=gh.get(e);if(n)var i=n.get(null);else{n=new Map,gh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=ic.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Eo={$$typeof:is,Provider:null,Consumer:null,_currentValue:er,_currentValue2:er,_threadCount:0};function nw(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jd(0),this.hiddenUpdates=jd(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function vM(e,t,n,i,s,a,r,o,l,c,f,p){return e=new nw(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Jn(3,null,null,t),e.current=a,a.stateNode=e,t=Qm(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},tg(a),e}function yM(e){return e?(e=to,e):to}function xM(e,t,n,i,s,a){s=yM(s),i.context===null?i.context=s:i.pendingContext=s,i=pa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=ma(e,i,t),n!==null&&(Kn(n,e,t),Il(n,e,t))}function vy(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Lg(e,t){vy(e,t),(e=e.alternate)&&vy(e,t)}function SM(e){if(e.tag===13||e.tag===31){var t=_r(e,67108864);t!==null&&Kn(t,e,67108864),Lg(e,67108864)}}function yy(e){if(e.tag===13||e.tag===31){var t=oi();t=Fm(t);var n=_r(e,t);n!==null&&Kn(n,e,t),Lg(e,t)}}var Ao=!0;function iw(e,t,n,i){var s=zt.T;zt.T=null;var a=fe.p;try{fe.p=2,Ug(e,t,n,i)}finally{fe.p=a,zt.T=s}}function sw(e,t,n,i){var s=zt.T;zt.T=null;var a=fe.p;try{fe.p=8,Ug(e,t,n,i)}finally{fe.p=a,zt.T=s}}function Ug(e,t,n,i){if(Ao){var s=Om(i);if(s===null)Sp(e,t,i,_h,n),xy(e,i);else if(rw(s,e,t,n,i))i.stopPropagation();else if(xy(e,i),t&4&&-1<aw.indexOf(e)){for(;s!==null;){var a=Co(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Ka(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ri(r);o.entanglements[1]|=l,r&=~l}hs(a),(he&6)===0&&(hh=si()+500,mc(0,!1))}}break;case 31:case 13:o=_r(a,2),o!==null&&Kn(o,a,2),Uh(),Lg(a,2)}if(a=Om(i),a===null&&Sp(e,t,i,_h,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Sp(e,t,i,null,n)}}function Om(e){return e=Vm(e),Og(e)}var _h=null;function Og(e){if(_h=null,e=$a(e),e!==null){var t=rc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Ay(t),e!==null)return e;e=null}else if(n===31){if(e=wy(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return _h=e,null}function MM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yT()){case Uy:return 2;case Oy:return 8;case qu:case xT:return 32;case Iy:return 268435456;default:return 32}default:return 32}}var Im=!1,ya=null,xa=null,Sa=null,sc=new Map,ac=new Map,aa=[],aw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xy(e,t){switch(e){case"focusin":case"focusout":ya=null;break;case"dragenter":case"dragleave":xa=null;break;case"mouseover":case"mouseout":Sa=null;break;case"pointerover":case"pointerout":sc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ac.delete(t.pointerId)}}function Tl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Co(t),t!==null&&SM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function rw(e,t,n,i,s){switch(t){case"focusin":return ya=Tl(ya,e,t,n,i,s),!0;case"dragenter":return xa=Tl(xa,e,t,n,i,s),!0;case"mouseover":return Sa=Tl(Sa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return sc.set(a,Tl(sc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,ac.set(a,Tl(ac.get(a)||null,e,t,n,i,s)),!0}return!1}function bM(e){var t=$a(e.target);if(t!==null){var n=rc(t);if(n!==null){if(t=n.tag,t===13){if(t=Ay(n),t!==null){e.blockedOn=t,q_(e.priority,function(){yy(n)});return}}else if(t===31){if(t=wy(n),t!==null){e.blockedOn=t,q_(e.priority,function(){yy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Om(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);zp=i,n.target.dispatchEvent(i),zp=null}else return t=Co(n),t!==null&&SM(t),e.blockedOn=n,!1;t.shift()}return!0}function Sy(e,t,n){Vu(e)&&n.delete(t)}function ow(){Im=!1,ya!==null&&Vu(ya)&&(ya=null),xa!==null&&Vu(xa)&&(xa=null),Sa!==null&&Vu(Sa)&&(Sa=null),sc.forEach(Sy),ac.forEach(Sy)}function Mu(e,t){e.blockedOn===t&&(e.blockedOn=null,Im||(Im=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,ow)))}var bu=null;function My(e){bu!==e&&(bu=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){bu===e&&(bu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Og(i||n)===null)continue;break}var a=Co(n);a!==null&&(e.splice(t,3),t-=3,tm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function wo(e){function t(l){return Mu(l,e)}ya!==null&&Mu(ya,e),xa!==null&&Mu(xa,e),Sa!==null&&Mu(Sa,e),sc.forEach(t),ac.forEach(t);for(var n=0;n<aa.length;n++){var i=aa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<aa.length&&(n=aa[0],n.blockedOn===null);)bM(n),n.blockedOn===null&&aa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[jn]||null;if(typeof a=="function")r||My(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[jn]||null)o=r.formAction;else if(Og(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),My(n)}}}function TM(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Ig(e){this._internalRoot=e}Ph.prototype.render=Ig.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(ot(409));var n=t.current,i=oi();xM(n,i,e,t,null,null)};Ph.prototype.unmount=Ig.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;xM(e.current,2,null,e,null,null),Uh(),t[Ro]=null}};function Ph(e){this._internalRoot=e}Ph.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gy();e={blockedOn:null,target:e,priority:t};for(var n=0;n<aa.length&&t!==0&&t<aa[n].priority;n++);aa.splice(n,0,e),n===0&&bM(e)}};var by=Ty.version;if(by!=="19.3.1")throw Error(ot(527,by,"19.3.1"));fe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ot(188)):(e=Object.keys(e).join(","),Error(ot(268,e)));return e=lT(t),e=e!==null?Ry(e):null,e=e===null?null:e.stateNode,e};var lw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:zt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(El=__REACT_DEVTOOLS_GLOBAL_HOOK__,!El.isDisabled&&El.supportsFiber))try{oc=El.inject(lw),ai=El}catch{}var El;Bh.createRoot=function(e,t){if(!Ey(e))throw Error(ot(299));var n=!1,i="",s=sS,a=aS,r=rS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=vM(e,1,!1,null,null,n,i,null,s,a,r,TM),e[Ro]=t.current,Ag(e),new Ig(t)};Bh.hydrateRoot=function(e,t,n){if(!Ey(e))throw Error(ot(299));var i=!1,s="",a=sS,r=aS,o=rS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=vM(e,1,!0,t,n??null,i,s,l,a,r,o,TM),t.context=yM(null),n=t.current,i=oi(),i=Fm(i),s=pa(i),s.callback=null,ma(n,s,i),n=i,t.current.lanes=n,cc(t,n),hs(t),e[Ro]=t.current,Ag(e),new Ph(t)};Bh.version="19.3.1"});var RM=Ji((nD,wM)=>{"use strict";function AM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(AM)}catch(e){console.error(e)}}AM(),wM.exports=EM()});var v1=Ji(Dd=>{"use strict";var UN=Symbol.for("react.transitional.element"),ON=Symbol.for("react.fragment");function _1(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:UN,type:e,key:i,ref:t!==void 0?t:null,props:n}}Dd.Fragment=ON;Dd.jsx=_1;Dd.jsxs=_1});var Lr=Ji((WO,y1)=>{"use strict";y1.exports=v1()});var e_=Ki(Br(),1),A1=Ki(RM(),1);var $e=Ki(Br(),1);var QM=0,c0=1,jM=2;var zc=1,$M=2,rl=3,Ga=0,kn=1,Ni=2,wr=0,ol=1,u0=2,h0=3,f0=4,tb=5;var Rr=100,eb=101,nb=102,ib=103,sb=104,ab=200,rb=201,ob=202,lb=203,d0=204,p0=205,cb=206,ub=207,hb=208,fb=209,db=210,pb=211,mb=212,gb=213,_b=214,lf=0,cf=1,uf=2,Ko=3,hf=4,ff=5,df=6,pf=7,m0=0,vb=1,yb=2,vs=0,g0=1,_0=2,v0=3,y0=4,x0=5,S0=6,M0=7;var b0=300,Cr=301,ll=302,Hf=303,Gf=304,mf=1e3,ds=1001,gf=1002,pn=1003,xb=1004;var Fc=1005;var Gn=1006,Vf=1007;var qs=1008;var pi=1009,T0=1010,E0=1011,cl=1012,kf=1013,ki=1014,Xi=1015,Wi=1016,Xf=1017,Wf=1018,Nr=1020,A0=35902,w0=35899,R0=1021,C0=1022,qi=1023,Xs=1026,Ys=1027,N0=1028,qf=1029,Va=1030,Yf=1031;var Zf=1033,Hc=33776,Gc=33777,Vc=33778,kc=33779,Jf=35840,Kf=35841,Qf=35842,jf=35843,$f=36196,td=37492,ed=37496,nd=37488,id=37489,Xc=37490,sd=37491,ad=37808,rd=37809,od=37810,ld=37811,cd=37812,ud=37813,hd=37814,fd=37815,dd=37816,pd=37817,md=37818,gd=37819,_d=37820,vd=37821,yd=36492,xd=36494,Sd=36495,Md=36283,bd=36284,Wc=36285,Td=36286;var bc=2300,_f=2301,af=2302,i0=2303,s0=2400,a0=2401,r0=2402;var Sb=3200;var D0=0,Mb=1,Zs="",Ln="srgb",Tc="srgb-linear",Ec="linear",ge="srgb";var rf=7680;var bb=519,Tb=512,Eb=513,Ab=514,L0=515,wb=516,Rb=517,U0=518,O0=519,Cb=35044;var I0="300 es",Ai=2e3,Ac=2001;function cw(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Nb(){let e=Qo("canvas");return e.style.display="block",e}var CM={},jo=null;function P0(...e){let t="THREE."+e.shift();jo?jo("log",t,...e):console.log(t,...e)}function Db(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Pt(...e){e=Db(e);let t="THREE."+e.shift();if(jo)jo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ft(...e){e=Db(e);let t="THREE."+e.shift();if(jo)jo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Mc(...e){let t=e.join(" ");t in CM||(CM[t]=!0,Pt(...e))}function Lb(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Ub={[lf]:lf,[uf]:df,[hf]:hf,[Ko]:ff,[cf]:cf,[df]:uf,[pf]:pf,[ff]:Ko},ms=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pg=Math.PI/180,vf=180/Math.PI;function qc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[e&255]+Nn[e>>8&255]+Nn[e>>16&255]+Nn[e>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function ie(e,t,n){return Math.max(t,Math.min(n,e))}function hw(e,t){return(e%t+t)%t}function Bg(e,t,n){return(1-n)*e+n*t}function Ob(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function B0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fw(e,t){if(t.constructor===Float32Array)return e;let n=B0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function dw(e,t){if(t.constructor===Float32Array)return e;let n=B0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var ce=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],v=a[r+2],M=a[r+3];if(p!==M||l!==u||c!==d||f!==v){let g=l*u+c*d+f*v+p*M;g<0&&(u=-u,d=-d,v=-v,M=-M,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),y=Math.sin(m);h=Math.sin(h*m)/y,o=Math.sin(o*m)/y,l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+M*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+M*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+f*p+l*d-c*u,t[n+1]=l*v+f*u+c*p-o*d,t[n+2]=c*v+f*d+o*u-l*p,t[n+3]=f*v-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"YXZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"ZXY":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"ZYX":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"YZX":this._x=u*f*p+c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p-u*d*v;break;case"XZY":this._x=u*f*p-c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p+u*d*v;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(NM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(NM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zg.copy(this).projectOnVector(t),this.sub(zg)}reflect(t){return this.sub(zg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zg=new Y,NM=new gs,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],v=i[8],M=s[0],g=s[3],h=s[6],m=s[1],y=s[4],x=s[7],E=s[2],A=s[5],_=s[8];return a[0]=r*M+o*m+l*E,a[3]=r*g+o*y+l*A,a[6]=r*h+o*x+l*_,a[1]=c*M+f*m+p*E,a[4]=c*g+f*y+p*A,a[7]=c*h+f*x+p*_,a[2]=u*M+d*m+v*E,a[5]=u*g+d*y+v*A,a[8]=u*h+d*x+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,v=n*p+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*c-f*i)*M,t[2]=(o*i-s*r)*M,t[3]=u*M,t[4]=(f*n-s*l)*M,t[5]=(s*a-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fg.makeScale(t,n)),this}rotate(t){return Mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fg.makeRotation(-t)),this}translate(t,n){return Mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fg=new Ht,DM=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),LM=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pw(){let e={enabled:!0,workingColorSpace:Tc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ge&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(s.r=Jo(s.r),s.g=Jo(s.g),s.b=Jo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Ec:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Tc]:{primaries:t,whitePoint:i,transfer:Ec,toXYZ:DM,fromXYZ:LM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:DM,fromXYZ:LM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),e}var ne=pw();function ks(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Jo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Io,yf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Io===void 0&&(Io=Qo("canvas")),Io.width=t.width,Io.height=t.height;let s=Io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Io}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Qo("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ks(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ks(n[i]/255)*255):n[i]=ks(n[i]);return{data:n,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mw=0,$o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mw++}),this.uuid=qc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Hg(s[r].image)):a.push(Hg(s[r]))}else a=Hg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Hg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?yf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var gw=0,Gg=new Y,Vn=class e extends ms{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ds,s=ds,a=Gn,r=qs,o=qi,l=pi,c=e.DEFAULT_ANISOTROPY,f=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gw++}),this.uuid=qc(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gg).x}get height(){return this.source.getSize(Gg).y}get depth(){return this.source.getSize(Gg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Pt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==b0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mf:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case gf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mf:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case gf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=b0;Vn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],v=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-M)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+M)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(h+1)/2,A=(f+u)/4,_=(p+M)/4,T=(v+g)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=A/i,a=_/i):x>E?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=A/s,a=T/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=_/a,s=T/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-M)*(p-M)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-M)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this.w=ie(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this.w=ie(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xf=class extends ms{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Vn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends xf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},wc=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sf=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=v,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Po.setFromMatrixColumn(t,0).length(),a=1/Po.setFromMatrixColumn(t,1).length(),r=1/Po.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,v=o*f,M=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,v=c*f,M=c*p;n[0]=u+M*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-v,n[6]=M+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,v=c*f,M=c*p;n[0]=u-M*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*f,n[9]=M-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,v=o*f,M=o*p;n[0]=l*f,n[4]=v*c-d,n[8]=u*c+M,n[1]=l*p,n[5]=M*c+u,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*f,n[4]=M-u*p,n[8]=v*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+v,n[10]=u-M*p}else if(t.order==="XZY"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+M,n[5]=r*f,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*f,n[10]=M*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_w,t,vw)}lookAt(t,n,i){let s=this.elements;return ui.subVectors(t,n),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ca.crossVectors(i,ui),Ca.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ca.crossVectors(i,ui)),Ca.normalize(),zh.crossVectors(ui,Ca),s[0]=Ca.x,s[4]=zh.x,s[8]=ui.x,s[1]=Ca.y,s[5]=zh.y,s[9]=ui.y,s[2]=Ca.z,s[6]=zh.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],v=i[2],M=i[6],g=i[10],h=i[14],m=i[3],y=i[7],x=i[11],E=i[15],A=s[0],_=s[4],T=s[8],L=s[12],R=s[1],U=s[5],G=s[9],j=s[13],N=s[2],J=s[6],tt=s[10],O=s[14],V=s[3],P=s[7],K=s[11],Z=s[15];return a[0]=r*A+o*R+l*N+c*V,a[4]=r*_+o*U+l*J+c*P,a[8]=r*T+o*G+l*tt+c*K,a[12]=r*L+o*j+l*O+c*Z,a[1]=f*A+p*R+u*N+d*V,a[5]=f*_+p*U+u*J+d*P,a[9]=f*T+p*G+u*tt+d*K,a[13]=f*L+p*j+u*O+d*Z,a[2]=v*A+M*R+g*N+h*V,a[6]=v*_+M*U+g*J+h*P,a[10]=v*T+M*G+g*tt+h*K,a[14]=v*L+M*j+g*O+h*Z,a[3]=m*A+y*R+x*N+E*V,a[7]=m*_+y*U+x*J+E*P,a[11]=m*T+y*G+x*tt+E*K,a[15]=m*L+y*j+x*O+E*Z,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],v=t[3],M=t[7],g=t[11],h=t[15],m=l*d-c*u,y=o*d-c*p,x=o*u-l*p,E=r*d-c*f,A=r*u-l*f,_=r*p-o*f;return n*(M*m-g*y+h*x)-i*(v*m-g*E+h*A)+s*(v*y-M*E+h*_)-a*(v*x-M*A+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],v=t[12],M=t[13],g=t[14],h=t[15],m=n*o-i*r,y=n*l-s*r,x=n*c-a*r,E=i*l-s*o,A=i*c-a*o,_=s*c-a*l,T=f*M-p*v,L=f*g-u*v,R=f*h-d*v,U=p*g-u*M,G=p*h-d*M,j=u*h-d*g,N=m*j-y*G+x*U+E*R-A*L+_*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/N;return t[0]=(o*j-l*G+c*U)*J,t[1]=(s*G-i*j-a*U)*J,t[2]=(M*_-g*A+h*E)*J,t[3]=(u*A-p*_-d*E)*J,t[4]=(l*R-r*j-c*L)*J,t[5]=(n*j-s*R+a*L)*J,t[6]=(g*x-v*_-h*y)*J,t[7]=(f*_-u*x+d*y)*J,t[8]=(r*G-o*R+c*T)*J,t[9]=(i*R-n*G-a*T)*J,t[10]=(v*A-M*x+h*m)*J,t[11]=(p*x-f*A-d*m)*J,t[12]=(o*L-r*U-l*T)*J,t[13]=(n*U-i*L+s*T)*J,t[14]=(M*y-v*E-g*m)*J,t[15]=(f*E-p*y+u*m)*J,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,v=a*p,M=r*f,g=r*p,h=o*p,m=l*c,y=l*f,x=l*p,E=i.x,A=i.y,_=i.z;return s[0]=(1-(M+h))*E,s[1]=(d+x)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(u+h))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+y)*_,s[9]=(g-m)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Po.set(s[0],s[1],s[2]).length(),o=Po.set(s[4],s[5],s[6]).length(),l=Po.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Fi.copy(this);let c=1/r,f=1/o,p=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=f,Fi.elements[5]*=f,Fi.elements[6]*=f,Fi.elements[8]*=p,Fi.elements[9]*=p,Fi.elements[10]*=p,n.setFromRotationMatrix(Fi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ai,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),v,M;if(l)v=a/(r-a),M=r*a/(r-a);else if(o===Ai)v=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Ac)v=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ai,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),v,M;if(l)v=1/(r-a),M=r/(r-a);else if(o===Ai)v=-2/(r-a),M=-(r+a)/(r-a);else if(o===Ac)v=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Po=new Y,Fi=new We,_w=new Y(0,0,0),vw=new Y(1,1,1),Ca=new Y,zh=new Y,ui=new Y,UM=new We,OM=new gs,Ia=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return UM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(UM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return OM.setFromEuler(this),this.setFromQuaternion(OM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ia.DEFAULT_ORDER="XYZ";var Rc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yw=0,IM=new Y,Bo=new gs,zs=new We,Fh=new Y,vc=new Y,xw=new Y,Sw=new gs,PM=new Y(1,0,0),BM=new Y(0,1,0),zM=new Y(0,0,1),FM={type:"added"},Mw={type:"removed"},zo={type:"childadded",child:null},Vg={type:"childremoved",child:null},Ri=class e extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=qc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new Ia,i=new gs,s=new Y(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Ht}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Bo.setFromAxisAngle(t,n),this.quaternion.multiply(Bo),this}rotateOnWorldAxis(t,n){return Bo.setFromAxisAngle(t,n),this.quaternion.premultiply(Bo),this}rotateX(t){return this.rotateOnAxis(PM,t)}rotateY(t){return this.rotateOnAxis(BM,t)}rotateZ(t){return this.rotateOnAxis(zM,t)}translateOnAxis(t,n){return IM.copy(t).applyQuaternion(this.quaternion),this.position.add(IM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(PM,t)}translateY(t){return this.translateOnAxis(BM,t)}translateZ(t){return this.translateOnAxis(zM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Fh.copy(t):Fh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(vc,Fh,this.up):zs.lookAt(Fh,vc,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),Bo.setFromRotationMatrix(zs),this.quaternion.premultiply(Bo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(FM),zo.child=t,this.dispatchEvent(zo),zo.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Mw),Vg.child=t,this.dispatchEvent(Vg),Vg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(FM),zo.child=t,this.dispatchEvent(zo),zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,t,xw),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,Sw,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ri.DEFAULT_UP=new Y(0,1,0);Ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var br=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},bw={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let M of t.hand.values()){let g=n.getJointPose(M,i),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bw)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new br;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Ib={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Na={h:0,s:0,l:0},Hh={h:0,s:0,l:0};function kg(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var re=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ne.workingColorSpace){return this.r=t,this.g=n,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ne.workingColorSpace){if(t=hw(t,1),n=ie(n,0,1),i=ie(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=kg(r,a,t+1/3),this.g=kg(r,a,t),this.b=kg(r,a,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,n=Ln){function i(a){a!==void 0&&parseFloat(a)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ln){let i=Ib[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ne.workingToColorSpace(Dn.copy(this),t),Math.round(ie(Dn.r*255,0,255))*65536+Math.round(ie(Dn.g*255,0,255))*256+Math.round(ie(Dn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ne.workingColorSpace){ne.workingToColorSpace(Dn.copy(this),n);let i=Dn.r,s=Dn.g,a=Dn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=ne.workingColorSpace){return ne.workingToColorSpace(Dn.copy(this),n),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ln){ne.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,s=Dn.b;return t!==Ln?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Na),this.setHSL(Na.h+t,Na.s+n,Na.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Na),t.getHSL(Hh);let i=Bg(Na.h,Hh.h,n),s=Bg(Na.s,Hh.s,n),a=Bg(Na.l,Hh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new re;re.NAMES=Ib;var Cc=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ia,this.environmentIntensity=1,this.environmentRotation=new Ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Hi=new Y,Fs=new Y,Xg=new Y,Hs=new Y,Fo=new Y,Ho=new Y,HM=new Y,Wg=new Y,qg=new Y,Yg=new Y,Zg=new Ve,Jg=new Ve,Kg=new Ve,Oa=class e{constructor(t=new Y,n=new Y,i=new Y){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Hi.subVectors(t,n),s.cross(Hi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Hi.subVectors(s,n),Fs.subVectors(i,n),Xg.subVectors(t,n);let r=Hi.dot(Hi),o=Hi.dot(Fs),l=Hi.dot(Xg),c=Fs.dot(Fs),f=Fs.dot(Xg),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,v=(r*f-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hs.x),l.addScaledVector(r,Hs.y),l.addScaledVector(o,Hs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Zg.setScalar(0),Jg.setScalar(0),Kg.setScalar(0),Zg.fromBufferAttribute(t,n),Jg.fromBufferAttribute(t,i),Kg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Zg,a.x),r.addScaledVector(Jg,a.y),r.addScaledVector(Kg,a.z),r}static isFrontFacing(t,n,i,s){return Hi.subVectors(i,n),Fs.subVectors(t,n),Hi.cross(Fs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),Hi.cross(Fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Fo.subVectors(s,i),Ho.subVectors(a,i),Wg.subVectors(t,i);let l=Fo.dot(Wg),c=Ho.dot(Wg);if(l<=0&&c<=0)return n.copy(i);qg.subVectors(t,s);let f=Fo.dot(qg),p=Ho.dot(qg);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(Fo,r);Yg.subVectors(t,a);let d=Fo.dot(Yg),v=Ho.dot(Yg);if(v>=0&&d<=v)return n.copy(a);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Ho,o);let g=f*v-d*p;if(g<=0&&p-f>=0&&d-v>=0)return HM.subVectors(a,s),o=(p-f)/(p-f+(d-v)),n.copy(s).addScaledVector(HM,o);let h=1/(g+M+u);return r=M*h,o=u*h,n.copy(i).addScaledVector(Fo,r).addScaledVector(Ho,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pa=class{constructor(t=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Gi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Gi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Gi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Gi):Gi.fromBufferAttribute(a,r),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gh.copy(i.boundingBox)),Gh.applyMatrix4(t.matrixWorld),this.union(Gh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yc),Vh.subVectors(this.max,yc),Go.subVectors(t.a,yc),Vo.subVectors(t.b,yc),ko.subVectors(t.c,yc),Da.subVectors(Vo,Go),La.subVectors(ko,Vo),yr.subVectors(Go,ko);let n=[0,-Da.z,Da.y,0,-La.z,La.y,0,-yr.z,yr.y,Da.z,0,-Da.x,La.z,0,-La.x,yr.z,0,-yr.x,-Da.y,Da.x,0,-La.y,La.x,0,-yr.y,yr.x,0];return!Qg(n,Go,Vo,ko,Vh)||(n=[1,0,0,0,1,0,0,0,1],!Qg(n,Go,Vo,ko,Vh))?!1:(kh.crossVectors(Da,La),n=[kh.x,kh.y,kh.z],Qg(n,Go,Vo,ko,Vh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Gi=new Y,Gh=new Pa,Go=new Y,Vo=new Y,ko=new Y,Da=new Y,La=new Y,yr=new Y,yc=new Y,Vh=new Y,kh=new Y,xr=new Y;function Qg(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){xr.fromArray(e,a);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=n.dot(xr),f=i.dot(xr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var je=new Y,Xh=new ce,Tw=0,ps=class extends ms{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tw++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Cb,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=t!==void 0?B0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Xh.fromBufferAttribute(this,n),Xh.applyMatrix3(t),this.setXY(n,Xh.x,Xh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix3(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix4(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyNormalMatrix(t),this.setXYZ(n,je.x,je.y,je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.transformDirection(t),this.setXYZ(n,je.x,je.y,je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):fw(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):dw(t,this.array)}};var Nc=class extends ps{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Dc=class extends ps{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var wi=class extends ps{constructor(t,n,i){super(new Float32Array(t),n,i)}},Ew=new Pa,xc=new Y,jg=new Y,el=class{constructor(t=new Y,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Ew.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xc.subVectors(t,this.center);let n=xc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(xc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xc.copy(t.center).add(jg)),this.expandByPoint(xc.copy(t.center).sub(jg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Aw=0,Ei=new We,$g=new Ri,Xo=new Y,hi=new Pa,Sc=new Pa,dn=new Y,Ba=class e extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Aw++}),this.uuid=qc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cw(t)?Dc:Nc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ht().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,n,i){return Ei.makeTranslation(t,n,i),this.applyMatrix4(Ei),this}scale(t,n,i){return Ei.makeScale(t,n,i),this.applyMatrix4(Ei),this}lookAt(t){return $g.lookAt(t),$g.updateMatrix(),this.applyMatrix4($g.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];hi.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Sc.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(hi.min,Sc.min),hi.expandByPoint(dn),dn.addVectors(hi.max,Sc.max),hi.expandByPoint(dn)):(hi.expandByPoint(Sc.min),hi.expandByPoint(Sc.max))}hi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)dn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(dn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)dn.fromBufferAttribute(o,c),l&&(Xo.fromBufferAttribute(t,c),dn.add(Xo)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ps(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new Y,l[L]=new Y;let f=new Y,p=new Y,u=new Y,d=new ce,v=new ce,M=new ce,g=new Y,h=new Y;function m(L,R,U){c[L]=c[R]=c[U]=1,f.fromBufferAttribute(i,L),p.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),d.fromBufferAttribute(a,L),v.fromBufferAttribute(a,R),M.fromBufferAttribute(a,U),p.sub(f),u.sub(f),v.sub(d),M.sub(d);let G=1/(v.x*M.y-M.x*v.y);isFinite(G)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(G),h.copy(u).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(G),o[L].add(g),o[R].add(g),o[U].add(g),l[L].add(h),l[R].add(h),l[U].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,R=y.length;L<R;++L){let U=y[L],G=U.start,j=U.count;for(let N=G,J=G+j;N<J;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new Y,E=new Y,A=new Y,_=new Y;function T(L){A.fromBufferAttribute(s,L),_.copy(A);let R=o[L];x.copy(R),x.sub(A.multiplyScalar(A.dot(R))).normalize(),E.crossVectors(_,R);let G=E.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,G)}for(let L=0,R=i.count;L<R;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ps(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new Y,a=new Y,r=new Y,o=new Y,l=new Y,c=new Y,f=new Y,p=new Y;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)dn.fromBufferAttribute(t,n),dn.normalize(),t.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,v=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*f;for(let h=0;h<f;h++)u[v++]=c[d++]}return new ps(u,f,p)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var t0=new Y,ww=new Y,Rw=new Ht,Vi=class{constructor(t=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=t0.subVectors(i,n).cross(ww.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(t0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Rw.getNormalMatrix(t),s=this.coplanarPoint(t0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cw=0,Tr=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cw++}),this.uuid=qc(),this.name="",this.type="Material",this.blending=ol,this.side=Ga,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=d0,this.blendDst=p0,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rf,this.stencilZFail=rf,this.stencilZPass=rf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Pt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vs=new Y,e0=new Y,Wh=new Y,qh=new Y,Mf=class{constructor(t=new Y,n=new Y(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Vs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Vs.copy(this.origin).addScaledVector(this.direction,n),Vs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){e0.copy(t).add(n).multiplyScalar(.5),Wh.copy(n).sub(t).normalize(),qh.copy(this.origin).sub(e0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Wh),o=qh.dot(this.direction),l=-qh.dot(Wh),c=qh.lengthSq(),f=Math.abs(1-r*r),p,u,d,v;if(f>0)if(p=r*l-o,u=r*o-l,v=a*f,p>=0)if(u>=-v)if(u<=v){let M=1/f;p*=M,u*=M,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(e0).addScaledVector(Wh,u),d}intersectSphere(t,n){if(t.radius<0)return null;Vs.subVectors(t.center,this.origin);let i=Vs.dot(this.direction),s=Vs.dot(Vs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Vs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,v=n.x-r.x,M=n.y-r.y,g=n.z-r.z,h=i.x-r.x,m=i.y-r.y,y=i.z-r.z,x=Math.abs(l),E=Math.abs(c),A=Math.abs(f),_,T,L,R,U,G,j,N,J,tt,O,V;if(x>=E&&x>=A?(L=l,G=p,J=v,V=h,l>=0?(_=c,T=f,R=u,U=d,j=M,N=g,tt=m,O=y):(_=f,T=c,R=d,U=u,j=g,N=M,tt=y,O=m)):E>=A?(L=c,G=u,J=M,V=m,c>=0?(_=f,T=l,R=d,U=p,j=g,N=v,tt=y,O=h):(_=l,T=f,R=p,U=d,j=v,N=g,tt=h,O=y)):(L=f,G=d,J=g,V=y,f>=0?(_=l,T=c,R=p,U=u,j=v,N=M,tt=h,O=m):(_=c,T=l,R=u,U=p,j=M,N=v,tt=m,O=h)),L===0)return null;let P=_/L,K=T/L,Z=1/L,q=R-P*G,ct=U-K*G,B=j-P*J,ut=N-K*J,mt=tt-P*V,Et=O-K*V,vt=mt*ut-Et*B,Lt=q*Et-ct*mt,Jt=B*ct-ut*q;if(s){if(vt<0||Lt<0||Jt<0)return null}else if((vt<0||Lt<0||Jt<0)&&(vt>0||Lt>0||Jt>0))return null;let ht=vt+Lt+Jt;if(ht===0)return null;let qt=Z*(vt*G+Lt*J+Jt*V);return(ht>0?qt<0:qt>0)?null:this.at(qt/ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nl=class extends Tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},GM=new We,Sr=new Mf,Yh=new el,VM=new Y,Zh=new Y,Jh=new Y,Kh=new Y,n0=new Y,Qh=new Y,kM=new Y,jh=new Y,Ci=class extends Ri{constructor(t=new Ba,n=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Qh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(n0.fromBufferAttribute(p,t),r?Qh.addScaledVector(n0,f):Qh.addScaledVector(n0.sub(n),f))}n.add(Qh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yh.copy(i.boundingSphere),Yh.applyMatrix4(a),Sr.copy(t.ray).recast(t.near),!(Yh.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Yh,VM)===null||Sr.origin.distanceToSquared(VM)>(t.far-t.near)**2))&&(GM.copy(a).invert(),Sr.copy(t.ray).applyMatrix4(GM),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Sr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let A=o.getX(x),_=o.getX(x+1),T=o.getX(x+2);s=$h(this,h,t,i,c,f,p,A,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=v,h=M;g<h;g+=3){let m=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=$h(this,r,t,i,c,f,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let A=x,_=x+1,T=x+2;s=$h(this,h,t,i,c,f,p,A,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=v,h=M;g<h;g+=3){let m=g,y=g+1,x=g+2;s=$h(this,r,t,i,c,f,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Nw(e,t,n,i,s,a,r,o){let l;if(t.side===kn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ga,o),l===null)return null;jh.copy(o),jh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(jh);return c<n.near||c>n.far?null:{distance:c,point:jh.clone(),object:e}}function $h(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,Zh),e.getVertexPosition(l,Jh),e.getVertexPosition(c,Kh);let f=Nw(e,t,n,i,Zh,Jh,Kh,kM);if(f){let p=new Y;Oa.getBarycoord(kM,Zh,Jh,Kh,p),s&&(f.uv=Oa.getInterpolatedAttribute(s,o,l,c,p,new ce)),a&&(f.uv1=Oa.getInterpolatedAttribute(a,o,l,c,p,new ce)),r&&(f.normal=Oa.getInterpolatedAttribute(r,o,l,c,p,new Y),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};Oa.getNormal(Zh,Jh,Kh,u.normal),f.face=u,f.barycoord=p}return f}var bf=class extends Vn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=pn,f=pn,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=new el,Dw=new ce(.5,.5),tf=new Y,Er=class{constructor(t=new Vi,n=new Vi,i=new Vi,s=new Vi,a=new Vi,r=new Vi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ai,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],v=a[8],M=a[9],g=a[10],h=a[11],m=a[12],y=a[13],x=a[14],E=a[15];if(s[0].setComponents(c-r,d-f,h-v,E-m).normalize(),s[1].setComponents(c+r,d+f,h+v,E+m).normalize(),s[2].setComponents(c+o,d+p,h+M,E+y).normalize(),s[3].setComponents(c-o,d-p,h-M,E-y).normalize(),i)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,h-g,E-x).normalize();else if(s[4].setComponents(c-l,d-u,h-g,E-x).normalize(),n===Ai)s[5].setComponents(c+l,d+u,h+g,E+x).normalize();else if(n===Ac)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let n=Dw.distanceTo(t.center);return Mr.radius=.7071067811865476+n,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(tf.x=s.normal.x>0?t.max.x:t.min.x,tf.y=s.normal.y>0?t.max.y:t.min.y,tf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},XM=new We,Tf=class e{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];XM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Er),i[s].setFromProjectionMatrix(XM,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Er),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Lc=class extends Vn{constructor(t=[],n=Cr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ws=class extends Vn{constructor(t,n,i=ki,s,a,r,o=pn,l=pn,c,f=Xs,p=1){if(f!==Xs&&f!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Uc=class extends Ws{constructor(t,n=ki,i=Cr,s,a,r=pn,o=pn,l,c=Xs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oc=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},il=class e extends Ba{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new wi(c,3)),this.setAttribute("normal",new wi(f,3)),this.setAttribute("uv",new wi(p,2));function v(M,g,h,m,y,x,E,A,_,T,L){let R=x/_,U=E/T,G=x/2,j=E/2,N=A/2,J=_+1,tt=T+1,O=0,V=0,P=new Y;for(let K=0;K<tt;K++){let Z=K*U-j;for(let q=0;q<J;q++){let ct=q*R-G;P[M]=ct*m,P[g]=Z*y,P[h]=N,c.push(P.x,P.y,P.z),P[M]=0,P[g]=0,P[h]=A>0?1:-1,f.push(P.x,P.y,P.z),p.push(q/_),p.push(1-K/T),O+=1}}for(let K=0;K<T;K++)for(let Z=0;Z<_;Z++){let q=u+Z+J*K,ct=u+Z+J*(K+1),B=u+(Z+1)+J*(K+1),ut=u+(Z+1)+J*K;l.push(q,ct,ut),l.push(ct,B,ut),V+=6}o.addGroup(d,V,L),d+=V,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class e extends Ba{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],v=[],M=[],g=[];for(let h=0;h<f;h++){let m=h*u-r;for(let y=0;y<c;y++){let x=y*p-a;v.push(x,-m,0),M.push(0,0,1),g.push(y/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let y=m+c*h,x=m+c*(h+1),E=m+1+c*(h+1),A=m+1+c*h;d.push(y,x,A),d.push(x,E,A)}this.setIndex(d),this.setAttribute("position",new wi(v,3)),this.setAttribute("normal",new wi(M,3)),this.setAttribute("uv",new wi(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Dr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(WM(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(WM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Un(e){let t={};for(let n=0;n<e.length;n++){let i=Dr(e[n]);for(let s in i)t[s]=i[s]}return t}function WM(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Lw(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function z0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Pb={clone:Dr,merge:Un},Uw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ow=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_s=class extends Tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uw,this.fragmentShader=Ow,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Lw(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new We().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ef=class extends _s{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Af=class extends Tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wf=class extends Tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ef(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var za=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rf=class extends za{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:s0,endingEnd:s0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case a0:a=t,o=2*n-i;break;case r0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case a0:r=t,l=2*i-n;break;case r0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),M=v*v,g=M*v,h=-u*g+2*u*M-u*v,m=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*v+1,y=(-1-d)*g+(1.5+d)*M+.5*v,x=d*g-d*M;for(let E=0;E!==o;++E)a[E]=h*r[f+E]+m*r[c+E]+y*r[l+E]+x*r[p+E];return a}},Cf=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Nf=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Df=class extends za{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-n)/(s-n),M=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*M+r[l+g]*v;return a}let u=o*2,d=t-1;for(let v=0;v!==o;++v){let M=r[c+v],g=r[l+v],h=d*u+v*2,m=p[h],y=p[h+1],x=t*u+v*2,E=f[x],A=f[x+1],_=Pw(i,n,m,E,s);a[v]=Bb(_,M,y,A,g)}return a}};function Bb(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function Iw(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function Pw(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=Bb(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=Iw(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var di=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(n,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ef(t.settings)&&(i.settings={inTangents:Wo(t.settings.inTangents,Array),outTangents:Wo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Df(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case bc:n=this.InterpolantFactoryMethodDiscrete;break;case _f:n=this.InterpolantFactoryMethodLinear;break;case af:n=this.InterpolantFactoryMethodSmooth;break;case i0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bc;case this.InterpolantFactoryMethodLinear:return _f;case this.InterpolantFactoryMethodSmooth:return af;case this.InterpolantFactoryMethodBezier:return i0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;ef(this.settings)&&(qM(this.settings.inTangents,t),qM(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;ef(this.settings)&&(YM(this.settings.inTangents,t),YM(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&uw(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===af,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let v=0;v!==i;++v){let M=n[p+v];if(M!==n[u+v]||M!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,ef(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function YM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=_f;var Fa=class extends di{constructor(t,n,i){super(t,n,i)}};Fa.prototype.ValueTypeName="bool";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=bc;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Lf=class extends di{constructor(t,n,i,s){super(t,n,i,s)}};Lf.prototype.ValueTypeName="color";var Uf=class extends di{constructor(t,n,i,s){super(t,n,i,s)}};Uf.prototype.ValueTypeName="number";var Of=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)gs.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ic=class extends di{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Of(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends di{constructor(t,n,i){super(t,n,i)}};Ha.prototype.ValueTypeName="string";Ha.prototype.ValueBufferType=Array;Ha.prototype.DefaultInterpolation=bc;Ha.prototype.InterpolantFactoryMethodLinear=void 0;Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var If=class extends di{constructor(t,n,i,s){super(t,n,i,s)}};If.prototype.ValueTypeName="vector";var of={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ZM(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ZM(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ZM(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zb=new Pf,sl=class{constructor(t){this.manager=t!==void 0?t:zb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=new WeakMap,Bf=class extends sl{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,r=of.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){n&&n(r),a.manager.itemEnd(t)},0);else{let p=qo.get(r);p===void 0&&(p=[],qo.set(r,p)),p.push({onLoad:n,onError:s})}return r}let o=Qo("img");function l(){f(),n&&n(this);let p=qo.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onLoad&&d.onLoad(this)}qo.delete(this),a.manager.itemEnd(t)}function c(p){f(),s&&s(p),of.remove(`image:${t}`);let u=qo.get(this)||[];for(let d=0;d<u.length;d++){let v=u[d];v.onError&&v.onError(p)}qo.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),of.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pc=class extends sl{constructor(t){super(t)}load(t,n,i,s){let a=new Vn,r=new Bf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,n!==void 0&&n(a)},i,s),a}};var nf=new Y,sf=new gs,fs=new Y,Bc=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nf,sf,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nf,sf,fs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(nf,sf,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nf,sf,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ua=new Y,JM=new ce,KM=new ce,Hn=class extends Bc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=vf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vf*2*Math.atan(Math.tan(Pg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ua.x,Ua.y).multiplyScalar(-t/Ua.z),Ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ua.x,Ua.y).multiplyScalar(-t/Ua.z)}getViewSize(t,n){return this.getViewBounds(t,JM,KM),n.subVectors(KM,JM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Pg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var zf=class extends Bc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Yo=-90,Zo=1,al=class extends Ri{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Yo,Zo,t,n);s.layers=this.layers,this.add(s);let a=new Hn(Yo,Zo,t,n);a.layers=this.layers,this.add(a);let r=new Hn(Yo,Zo,t,n);r.layers=this.layers,this.add(r);let o=new Hn(Yo,Zo,t,n);o.layers=this.layers,this.add(o);let l=new Hn(Yo,Zo,t,n);l.layers=this.layers,this.add(l);let c=new Hn(Yo,Zo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ac)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ff=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var F0="\\[\\]\\.:\\/",Bw=new RegExp("["+F0+"]","g"),H0="[^"+F0+"]",zw="[^"+F0.replace("\\.","")+"]",Fw=/((?:WC+[\/:])*)/.source.replace("WC",H0),Hw=/(WCOD+)?/.source.replace("WCOD",zw),Gw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",H0),Vw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",H0),kw=new RegExp("^"+Fw+Hw+Gw+Vw+"$"),Xw=["material","materials","bones","map"],o0=class{constructor(t,n,i){let s=i||Oe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Oe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bw,"")}static parseTrackName(t){let n=kw.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Xw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=o0;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iD=new Float32Array(1);var l0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function G0(e,t,n,i){let s=Ww(i);switch(n){case R0:return e*t;case N0:return e*t/s.components*s.byteLength;case qf:return e*t/s.components*s.byteLength;case Va:return e*t*2/s.components*s.byteLength;case Yf:return e*t*2/s.components*s.byteLength;case C0:return e*t*3/s.components*s.byteLength;case qi:return e*t*4/s.components*s.byteLength;case Zf:return e*t*4/s.components*s.byteLength;case Hc:case Gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Vc:case kc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kf:case jf:return Math.max(e,16)*Math.max(t,8)/4;case Jf:case Qf:return Math.max(e,8)*Math.max(t,8)/2;case $f:case td:case nd:case id:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ed:case Xc:case sd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ad:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case od:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ld:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case cd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ud:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case md:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _d:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yd:case xd:case Sd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Md:case bd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Wc:case Td:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ww(e){switch(e){case pi:case T0:return{byteLength:1,components:1};case cl:case E0:case Wi:return{byteLength:2,components:1};case Xf:case Wf:return{byteLength:2,components:4};case ki:case kf:case Xi:return{byteLength:4,components:1};case A0:case w0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function r1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function Yw(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],M=p[d];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let M=p[d];e.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Zw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$w=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tR=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nR=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,iR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rR=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,oR=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lR=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cR=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,uR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_R=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vR=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,yR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bR="gl_FragColor = linearToOutputTexel( gl_FragColor );",TR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ER=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,AR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wR=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,RR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,NR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OR=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,IR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BR=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zR=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,FR=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,HR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GR=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kR=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XR=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,WR=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qR=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,YR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ZR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JR=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,KR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$R=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oC=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_C=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,NC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,DC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,LC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,UC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,IC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PC=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,BC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HC=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,GC=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VC=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,XC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,WC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZC=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$C=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,t3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,n3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,i3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,l3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,f3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,p3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Zw,alphahash_pars_fragment:Jw,alphamap_fragment:Kw,alphamap_pars_fragment:Qw,alphatest_fragment:jw,alphatest_pars_fragment:$w,aomap_fragment:tR,aomap_pars_fragment:eR,batching_pars_vertex:nR,batching_vertex:iR,begin_vertex:sR,beginnormal_vertex:aR,bsdfs:rR,iridescence_fragment:oR,bumpmap_pars_fragment:lR,clipping_planes_fragment:cR,clipping_planes_pars_fragment:uR,clipping_planes_pars_vertex:hR,clipping_planes_vertex:fR,color_fragment:dR,color_pars_fragment:pR,color_pars_vertex:mR,color_vertex:gR,common:_R,defaultnormal_vertex:vR,displacementmap_pars_vertex:yR,displacementmap_vertex:xR,emissivemap_fragment:SR,emissivemap_pars_fragment:MR,colorspace_fragment:bR,colorspace_pars_fragment:TR,envmap_fragment:ER,envmap_common_pars_fragment:AR,envmap_pars_fragment:wR,envmap_pars_vertex:RR,envmap_physical_pars_fragment:FR,envmap_vertex:CR,fog_vertex:NR,fog_pars_vertex:DR,fog_fragment:LR,fog_pars_fragment:UR,gradientmap_pars_fragment:OR,lightmap_pars_fragment:IR,lights_lambert_fragment:PR,lights_lambert_pars_fragment:BR,lights_pars_begin:zR,lights_toon_fragment:HR,lights_toon_pars_fragment:GR,lights_phong_fragment:VR,lights_phong_pars_fragment:kR,lights_physical_fragment:XR,lights_physical_pars_fragment:WR,lights_fragment_begin:qR,lights_fragment_maps:YR,lights_fragment_end:ZR,lightprobes_pars_fragment:JR,logdepthbuf_fragment:KR,logdepthbuf_pars_fragment:QR,logdepthbuf_pars_vertex:jR,logdepthbuf_vertex:$R,map_fragment:tC,map_pars_fragment:eC,map_particle_fragment:nC,map_particle_pars_fragment:iC,metalnessmap_fragment:sC,metalnessmap_pars_fragment:aC,morphinstance_vertex:rC,morphcolor_vertex:oC,morphnormal_vertex:lC,morphtarget_pars_vertex:cC,morphtarget_vertex:uC,normal_fragment_begin:hC,normal_fragment_maps:fC,normal_pars_fragment:dC,normal_pars_vertex:pC,normal_vertex:mC,normalmap_pars_fragment:gC,clearcoat_normal_fragment_begin:_C,clearcoat_normal_fragment_maps:vC,clearcoat_pars_fragment:yC,iridescence_pars_fragment:xC,opaque_fragment:SC,packing:MC,premultiplied_alpha_fragment:bC,project_vertex:TC,dithering_fragment:EC,dithering_pars_fragment:AC,roughnessmap_fragment:wC,roughnessmap_pars_fragment:RC,shadowmap_pars_fragment:CC,shadowmap_pars_vertex:NC,shadowmap_vertex:DC,shadowmask_pars_fragment:LC,skinbase_vertex:UC,skinning_pars_vertex:OC,skinning_vertex:IC,skinnormal_vertex:PC,specularmap_fragment:BC,specularmap_pars_fragment:zC,tonemapping_fragment:FC,tonemapping_pars_fragment:HC,transmission_fragment:GC,transmission_pars_fragment:VC,uv_pars_fragment:kC,uv_pars_vertex:XC,uv_vertex:WC,worldpos_vertex:qC,background_vert:YC,background_frag:ZC,backgroundCube_vert:JC,backgroundCube_frag:KC,cube_vert:QC,cube_frag:jC,depth_vert:$C,depth_frag:t3,distance_vert:e3,distance_frag:n3,equirect_vert:i3,equirect_frag:s3,linedashed_vert:a3,linedashed_frag:r3,meshbasic_vert:o3,meshbasic_frag:l3,meshlambert_vert:c3,meshlambert_frag:u3,meshmatcap_vert:h3,meshmatcap_frag:f3,meshnormal_vert:d3,meshnormal_frag:p3,meshphong_vert:m3,meshphong_frag:g3,meshphysical_vert:_3,meshphysical_frag:v3,meshtoon_vert:y3,meshtoon_frag:x3,points_vert:S3,points_frag:M3,shadow_vert:b3,shadow_frag:T3,sprite_vert:E3,sprite_frag:A3},Tt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},xs={basic:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Un([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Un([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new re(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Un([Tt.points,Tt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Un([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Un([Tt.common,Tt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Un([Tt.sprite,Tt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Un([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Un([Tt.lights,Tt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};xs.physical={uniforms:Un([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ed={r:0,b:0,g:0},w3=new We,o1=new Ht;o1.set(-1,0,0,0,1,0,0,0,1);function R3(e,t,n,i,s,a){let r=new re(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let x=m.backgroundBlurriness>0;y=t.get(y,x)}return y}function v(m){let y=!1,x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new Ci(new il(1,1,1),new _s({name:"BackgroundCubeMaterial",uniforms:Dr(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w3.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o1),c.material.toneMapped=ne.getTransfer(x.colorSpace)!==ge,(f!==x||p!==x.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ci(new Ar(2,2),new _s({name:"BackgroundMaterial",uniforms:Dr(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Ga,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=x,p=x.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(Ed,z0(e)),n.buffers.color.setClear(Ed.r,Ed.g,Ed.b,y,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,y=1){r.set(m),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:M,dispose:h}}function C3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(U,G,j,N,J){let tt=!1,O=p(U,N,j,G);a!==O&&(a=O,c(a.object)),tt=d(U,N,j,J),tt&&v(U,N,j,J),J!==null&&t.update(J,e.ELEMENT_ARRAY_BUFFER),(tt||r)&&(r=!1,x(U,G,j,N),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return e.createVertexArray()}function c(U){return e.bindVertexArray(U)}function f(U){return e.deleteVertexArray(U)}function p(U,G,j,N){let J=N.wireframe===!0,tt=i[G.id];tt===void 0&&(tt={},i[G.id]=tt);let O=U.isInstancedMesh===!0?U.id:0,V=tt[O];V===void 0&&(V={},tt[O]=V);let P=V[j.id];P===void 0&&(P={},V[j.id]=P);let K=P[J];return K===void 0&&(K=u(l()),P[J]=K),K}function u(U){let G=[],j=[],N=[];for(let J=0;J<n;J++)G[J]=0,j[J]=0,N[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:j,attributeDivisors:N,object:U,attributes:{},index:null}}function d(U,G,j,N){let J=a.attributes,tt=G.attributes,O=0,V=j.getAttributes();for(let P in V)if(V[P].location>=0){let Z=J[P],q=tt[P];if(q===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),Z===void 0||Z.attribute!==q||q&&Z.data!==q.data)return!0;O++}return a.attributesNum!==O||a.index!==N}function v(U,G,j,N){let J={},tt=G.attributes,O=0,V=j.getAttributes();for(let P in V)if(V[P].location>=0){let Z=tt[P];Z===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let q={};q.attribute=Z,Z&&Z.data&&(q.data=Z.data),J[P]=q,O++}a.attributes=J,a.attributesNum=O,a.index=N}function M(){let U=a.newAttributes;for(let G=0,j=U.length;G<j;G++)U[G]=0}function g(U){h(U,0)}function h(U,G){let j=a.newAttributes,N=a.enabledAttributes,J=a.attributeDivisors;j[U]=1,N[U]===0&&(e.enableVertexAttribArray(U),N[U]=1),J[U]!==G&&(e.vertexAttribDivisor(U,G),J[U]=G)}function m(){let U=a.newAttributes,G=a.enabledAttributes;for(let j=0,N=G.length;j<N;j++)G[j]!==U[j]&&(e.disableVertexAttribArray(j),G[j]=0)}function y(U,G,j,N,J,tt,O){O===!0?e.vertexAttribIPointer(U,G,j,J,tt):e.vertexAttribPointer(U,G,j,N,J,tt)}function x(U,G,j,N){M();let J=N.attributes,tt=j.getAttributes(),O=G.defaultAttributeValues;for(let V in tt){let P=tt[V];if(P.location>=0){let K=J[V];if(K===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let Z=K.normalized,q=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let B=ct.buffer,ut=ct.type,mt=ct.bytesPerElement,Et=ut===e.INT||ut===e.UNSIGNED_INT||K.gpuType===kf;if(K.isInterleavedBufferAttribute){let vt=K.data,Lt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Jt=K.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let ht=0;ht<P.locationSize;ht++)h(P.location+ht,vt.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ht=0;ht<P.locationSize;ht++)g(P.location+ht);e.bindBuffer(e.ARRAY_BUFFER,B);for(let ht=0;ht<P.locationSize;ht++)y(P.location+ht,q/P.locationSize,ut,Z,Lt*mt,(Jt+q/P.locationSize*ht)*mt,Et)}else{if(K.isInstancedBufferAttribute){for(let vt=0;vt<P.locationSize;vt++)h(P.location+vt,K.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<P.locationSize;vt++)g(P.location+vt);e.bindBuffer(e.ARRAY_BUFFER,B);for(let vt=0;vt<P.locationSize;vt++)y(P.location+vt,q/P.locationSize,ut,Z,q*mt,q/P.locationSize*vt*mt,Et)}}else if(O!==void 0){let Z=O[V];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(P.location,Z);break;case 3:e.vertexAttrib3fv(P.location,Z);break;case 4:e.vertexAttrib4fv(P.location,Z);break;default:e.vertexAttrib1fv(P.location,Z)}}}}m()}function E(){L();for(let U in i){let G=i[U];for(let j in G){let N=G[j];for(let J in N){let tt=N[J];for(let O in tt)f(tt[O].object),delete tt[O];delete N[J]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let j in G){let N=G[j];for(let J in N){let tt=N[J];for(let O in tt)f(tt[O].object),delete tt[O];delete N[J]}}delete i[U.id]}function _(U){for(let G in i){let j=i[G];for(let N in j){let J=j[N];if(J[U.id]===void 0)continue;let tt=J[U.id];for(let O in tt)f(tt[O].object),delete tt[O];delete J[U.id]}}}function T(U){for(let G in i){let j=i[G],N=U.isInstancedMesh===!0?U.id:0,J=j[N];if(J!==void 0){for(let tt in J){let O=J[tt];for(let V in O)f(O[V].object),delete O[V];delete J[tt]}delete j[N],Object.keys(j).length===0&&delete i[G]}}}function L(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function N3(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function D3(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==qi&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pi&&_!==Xi&&!T&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Pt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:A}}function L3(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Vi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,y=m*4,x=h.clippingState||null;l.value=x,x=f(v,u,y,d);for(let E=0;E!==y;++E)x[E]=n[E];h.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,v){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,v!==!0||g===null){let h=d+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,x=d;y!==M;++y,x+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Jc=class extends fi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new il(5,5,5),a=new _s({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:wr});a.uniforms.tEquirect.value=n;let r=new Ci(s,a),o=n.minFilter;return n.minFilter===qs&&(n.minFilter=Gn),new al(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Fb=256,U3=3,O3=20,l1=256,c1=16,I3=3,P3=new Y,B3=new re,wd=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new al(1,10,null),this._boxMesh=new Ci(new il(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=P3}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(B3));let g=new al(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=M,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Fb,Ob(t))}_fromTexture(t,n){t.mapping===Cr||t.mapping===ll?this._setSize(t.image.length===0?Fb:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Hb(t,!1,!1),i=Math.log2(t)-U3;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hb(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Cr||t.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vb()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gb()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z3(),this._integrationMaterial=F3());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c1);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-I3)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(l1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=H3());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function Hb(e,t,n){return new Jc(e,{minFilter:qs,generateMipmaps:t,type:Wi,colorSpace:Tc,depthBuffer:n})}function Kc(e,t,n){return new _s({name:e,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:n,side:kn,blending:wr,depthTest:!1,depthWrite:!1})}function z3(){return Kc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F3(){return Kc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H3(){return Kc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gb(){return Kc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vb(){return Kc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G3(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===Hf||d===Gf)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new Jc(v.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===Hf||d===Gf,M=d===Cr||d===ll;if(v||M){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new wd(e)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return v&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new wd(e)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Hf?u.mapping=Cr:d===Gf&&(u.mapping=ll),u}function l(u){let d=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function V3(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Mc("WebGLRenderer: "+i+" extension not supported."),s}}}function k3(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let M=a.get(v);M&&(t.remove(M),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function f(v){let M=v.attributes;for(let g in M)t.update(M[g],e.ARRAY_BUFFER)}function p(v){let M=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=M!==null?M.array.length:g.array.length/3-1,y=g.count>=65535?Dc:Nc,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(M!==null){let _=M.array;h=M.version;for(let T=0,L=0;T<m;T+=3){let R=_[T+0],U=_[T+1],G=_[T+2];E[L++]=R,E[L++]=U,E[L++]=U,E[L++]=G,E[L++]=G,E[L++]=R}}else{h=g.version;for(let _=0,T=0;_<m;_+=3){let L=_+0,R=_+1,U=_+2;E[T++]=L,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=L}}x.version=h;let A=a.get(v);A&&t.remove(A),a.set(v,x)}function u(v){let M=a.get(v);if(M){let g=v.index;g!==null&&M.version<g.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function X3(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function W3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Ft("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function q3(e,t,n){let i=new WeakMap,s=new Ve;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;d===!0&&(y=1),v===!0&&(y=2),M===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*E*4*p),_=new wc(A,x,E,p);_.type=Xi,_.needsUpdate=!0;let T=y*4;for(let R=0;R<p;R++){let U=g[R],G=h[R],j=m[R],N=x*E*4*R;for(let J=0;J<U.count;J++){let tt=J*T;d===!0&&(s.fromBufferAttribute(U,J),A[N+tt+0]=s.x,A[N+tt+1]=s.y,A[N+tt+2]=s.z,A[N+tt+3]=0),v===!0&&(s.fromBufferAttribute(G,J),A[N+tt+4]=s.x,A[N+tt+5]=s.y,A[N+tt+6]=s.z,A[N+tt+7]=0),M===!0&&(s.fromBufferAttribute(j,J),A[N+tt+8]=s.x,A[N+tt+9]=s.y,A[N+tt+10]=s.z,A[N+tt+11]=j.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new ce(x,E)},i.set(o,u),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Y3(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var Z3={[g0]:"LINEAR_TONE_MAPPING",[_0]:"REINHARD_TONE_MAPPING",[v0]:"CINEON_TONE_MAPPING",[y0]:"ACES_FILMIC_TONE_MAPPING",[S0]:"AGX_TONE_MAPPING",[M0]:"NEUTRAL_TONE_MAPPING",[x0]:"CUSTOM_TONE_MAPPING"};function J3(e,t,n,i,s,a){let r=new fi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ba;f.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new wi([0,2,0,0,2,0],2));let p=new Ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ci(f,p),d=new zf(-1,1,1,-1,0,1),v=null,M=null,g=!1,h,m=null,y=[],x=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let _=0;_<y.length;_++){let T=y[_];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let A=r.width,_=r.height;y.length>0&&o===null&&(o=new fi(A,_,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(A,_,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(L=>L.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ws(A,_),a===!0&&(c.format=Ys,c.type=Nr)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let L=0;L<y.length;L++){let R=y[L];R.setSize&&R.setSize(A,_),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===vs&&y.length===0)return!1;if(m=A,A!==null){let _=A.width,T=A.height;(r.width!==_||r.height!==T)&&this.setSize(_,T)}return x===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return x},this.end=function(E,A){E.toneMapping=h,g=!0;let _=r,T=o;for(let L=0;L<y.length;L++){let R=y[L];R.enabled!==!1&&(R.render(E,T,_,A),R.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(v!==E.outputColorSpace||M!==E.toneMapping){v=E.outputColorSpace,M=E.toneMapping,p.defines={},ne.getTransfer(v)===ge&&(p.defines.SRGB_TRANSFER="");let L=Z3[M];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var u1=new Vn,h1=new Ws(1,1),f1=new Uc(1),d1=new wc,p1=new Sf,m1=new Lc,kb=[],Xb=[],Wb=new Float32Array(16),qb=new Float32Array(9),Yb=new Float32Array(4);function hl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=kb[s];if(a===void 0&&(a=new Float32Array(s),kb[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Cd(e,t){let n=Xb[t];n===void 0&&(n=new Int32Array(t),Xb[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function K3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Q3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function j3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function $3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function t2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;Yb.set(i),e.uniformMatrix2fv(this.addr,!1,Yb),on(n,i)}}function e2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;qb.set(i),e.uniformMatrix3fv(this.addr,!1,qb),on(n,i)}}function n2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;Wb.set(i),e.uniformMatrix4fv(this.addr,!1,Wb),on(n,i)}}function i2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function o2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function Nd(e){return e.version===0&&(e.compareFunction=O0,e.needsUpdate=!0),e}function h2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Nd(h1):a=u1,n.setTexture2D(t||a,s)}function f2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||p1,s)}function d2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Nd(f1):a=m1,n.setTextureCube(t||a,s)}function p2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||d1,s)}function m2(e){switch(e){case 5126:return K3;case 35664:return Q3;case 35665:return j3;case 35666:return $3;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return a2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return l2;case 36295:return c2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(e,t){e.uniform1fv(this.addr,t)}function _2(e,t){let n=hl(t,this.size,2);e.uniform2fv(this.addr,n)}function v2(e,t){let n=hl(t,this.size,3);e.uniform3fv(this.addr,n)}function y2(e,t){let n=hl(t,this.size,4);e.uniform4fv(this.addr,n)}function x2(e,t){let n=hl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S2(e,t){let n=hl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function M2(e,t){let n=hl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b2(e,t){e.uniform1iv(this.addr,t)}function T2(e,t){e.uniform2iv(this.addr,t)}function E2(e,t){e.uniform3iv(this.addr,t)}function A2(e,t){e.uniform4iv(this.addr,t)}function w2(e,t){e.uniform1uiv(this.addr,t)}function R2(e,t){e.uniform2uiv(this.addr,t)}function C2(e,t){e.uniform3uiv(this.addr,t)}function N2(e,t){e.uniform4uiv(this.addr,t)}function D2(e,t,n){let i=this.cache,s=t.length,a=Cd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Nd(h1):r=u1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function L2(e,t,n){let i=this.cache,s=t.length,a=Cd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||p1,a[r])}function U2(e,t,n){let i=this.cache,s=t.length,a=Cd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Nd(f1):r=m1;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function O2(e,t,n){let i=this.cache,s=t.length,a=Cd(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||d1,a[r])}function I2(e){switch(e){case 5126:return g2;case 35664:return _2;case 35665:return v2;case 35666:return y2;case 35674:return x2;case 35675:return S2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return T2;case 35668:case 35672:return E2;case 35669:case 35673:return A2;case 5125:return w2;case 36294:return R2;case 36295:return C2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return O2}}var X0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=m2(n.type)}},W0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=I2(n.type)}},q0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},V0=/(\w+)(\])?(\[|\.)?/g;function Zb(e,t){e.seq.push(t),e.map[t.id]=t}function P2(e,t,n){let i=e.name,s=i.length;for(V0.lastIndex=0;;){let a=V0.exec(i),r=V0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Zb(n,c===void 0?new X0(o,e,t):new W0(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new q0(o),Zb(n,p)),n=p}}}var ul=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);P2(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function Jb(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var B2=37297,z2=0;function F2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var Kb=new Ht;function H2(e){ne._getMatrix(Kb,ne.workingColorSpace,e);let t=`mat3( ${Kb.elements.map(n=>n.toFixed(4))} )`;switch(ne.getTransfer(e)){case Ec:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Qb(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+F2(e.getShaderSource(t),o)}else return a}function G2(e,t){let n=H2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V2={[g0]:"Linear",[_0]:"Reinhard",[v0]:"Cineon",[y0]:"ACESFilmic",[S0]:"AgX",[M0]:"Neutral",[x0]:"Custom"};function k2(e,t){let n=V2[t];return n===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ad=new Y;function X2(){ne.getLuminanceCoefficients(Ad);let e=Ad.x.toFixed(4),t=Ad.y.toFixed(4),n=Ad.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zc).join(`
`)}function q2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Y2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Zc(e){return e!==""}function jb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $b(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Y0(e){return e.replace(Z2,J2)}function J2(e,t){let n=Yt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Y0(n)}var K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t1(e){return e.replace(K2,Q2)}function Q2(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function e1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j2={[zc]:"SHADOWMAP_TYPE_PCF",[rl]:"SHADOWMAP_TYPE_VSM"};function $2(e){return j2[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tN={[ll]:"ENVMAP_MODE_REFRACTION"};function eN(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":tN[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nN={[m0]:"ENVMAP_BLENDING_MULTIPLY",[vb]:"ENVMAP_BLENDING_MIX",[yb]:"ENVMAP_BLENDING_ADD"};function iN(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":nN[e.combine]||"ENVMAP_BLENDING_NONE"}function sN(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=$2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=eN(n),p=iN(n),u=W2(n),d=q2(a),v=s.createProgram(),M,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Zc).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Zc).join(`
`),g.length>0&&(g+=`
`)):(M=[e1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zc).join(`
`),g=[e1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vs?"#define TONE_MAPPING":"",n.toneMapping!==vs?Yt.tonemapping_pars_fragment:"",n.toneMapping!==vs?k2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,G2("linearToOutputTexel",n.outputColorSpace),X2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zc).join(`
`)),r=Y0(r),r=jb(r,n),r=$b(r,n),o=Y0(o),o=jb(o,n),o=$b(o,n),r=t1(r),o=t1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===I0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===I0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+M+r,y=h+g+o,x=Jb(s,s.VERTEX_SHADER,m),E=Jb(s,s.FRAGMENT_SHADER,y);s.attachShader(v,x),s.attachShader(v,E),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(x)||"",j=s.getShaderInfoLog(E)||"",N=U.trim(),J=G.trim(),tt=j.trim(),O=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,x,E);else{let P=Qb(s,x,"vertex"),K=Qb(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+P+`
`+K)}else N!==""?Pt("WebGLProgram: Program Info Log:",N):(J===""||tt==="")&&(V=!1);V&&(R.diagnostics={runnable:O,programLog:N,vertexShader:{log:J,prefix:M},fragmentShader:{log:tt,prefix:g}})}s.deleteShader(x),s.deleteShader(E),_=new ul(s,v),T=Y2(s,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,B2)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=z2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=E,this}var aN=0,Z0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new J0(t),n.set(t,i)),i}},J0=class{constructor(t){this.id=aN++,this.code=t,this.usedTimes=0}};function rN(e){return e===Va||e===Xc||e===Wc}function oN(e,t,n,i,s,a){let r=new Rc,o=new Z0,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,T,L,R,U,G){let j=R.fog,N=U.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||J,tt),V=u[_.type],P=i.precision;_.precision!==null&&(P=i.getMaxPrecision(_.precision),P!==_.precision&&Pt("WebGLProgram.getParameters:",_.precision,"not supported, using",P,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=K!==void 0?K.length:0,q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let ct,B,ut,mt;if(V){let et=xs[V];ct=et.vertexShader,B=et.fragmentShader}else{ct=_.vertexShader,B=_.fragmentShader;let et=o.getVertexShaderStage(_),Nt=o.getFragmentShaderStage(_);o.update(_,et,Nt),ut=et.id,mt=Nt.id}let Et=e.getRenderTarget(),vt=e.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,Jt=U.isBatchedMesh===!0,ht=!!_.map,qt=!!_.matcap,se=!!O,It=se&&O.isPMREMTexture===!0,Ie=!!_.aoMap,Le=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,tn=!!_.displacementMap,Ee=!!_.emissiveMap,Ue=!!_.metalnessMap,Ye=!!_.roughnessMap,Pe=_.anisotropy>0,I=_.clearcoat>0,Be=_.diffuseRoughness>0,Gt=_.dispersion>0,pe=_.retroreflectivity>0,Mt=_.iridescence>0,Ut=_.sheen>0,Ot=_.transmission>0,Bt=Pe&&!!_.anisotropyMap,w=I&&!!_.clearcoatMap,S=I&&!!_.clearcoatNormalMap,z=I&&!!_.clearcoatRoughnessMap,lt=Be&&!!_.diffuseRoughnessMap,rt=Mt&&!!_.iridescenceMap,yt=Mt&&!!_.iridescenceThicknessMap,xt=Ut&&!!_.sheenColorMap,$=Ut&&!!_.sheenRoughnessMap,nt=!!_.specularMap,gt=!!_.specularColorMap,C=!!_.specularIntensityMap,it=Ot&&!!_.transmissionMap,Q=Ot&&!!_.thicknessMap,dt=!!_.gradientMap,pt=!!_.alphaMap,_t=_.alphaTest>0,X=!!_.alphaHash,at=!!_.extensions,k=vs;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(k=e.toneMapping);let st=It?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ft={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:B,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:P,batching:Jt,batchingColor:Jt&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,outputColorSpace:Et===null?e.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:qt,envMap:se,envMapMode:se&&O.mapping,envMapPMREM:It,envMapMaxLod:It?st.length-1:null,envMapSize:It?st[0].width:null,aoMap:Ie,lightMap:Le,bumpMap:Te,normalMap:oe,displacementMap:tn,emissiveMap:Ee,normalMapObjectSpace:oe&&_.normalMapType===Mb,normalMapTangentSpace:oe&&_.normalMapType===D0,packedNormalMap:oe&&_.normalMapType===D0&&rN(_.normalMap.format),metalnessMap:Ue,roughnessMap:Ye,anisotropy:Pe,anisotropyMap:Bt,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Be,diffuseRoughnessMap:lt,dispersion:Gt,retroreflection:pe,iridescence:Mt,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:Ut,sheenColorMap:xt,sheenRoughnessMap:$,specularMap:nt,specularColorMap:gt,specularIntensityMap:C,transmission:Ot,transmissionMap:it,thicknessMap:Q,gradientMap:dt,opaque:_.transparent===!1&&_.blending===ol&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:_t,alphaHash:X,combine:_.combine,mapUv:ht&&d(_.map.channel),aoMapUv:Ie&&d(_.aoMap.channel),lightMapUv:Le&&d(_.lightMap.channel),bumpMapUv:Te&&d(_.bumpMap.channel),normalMapUv:oe&&d(_.normalMap.channel),displacementMapUv:tn&&d(_.displacementMap.channel),emissiveMapUv:Ee&&d(_.emissiveMap.channel),metalnessMapUv:Ue&&d(_.metalnessMap.channel),roughnessMapUv:Ye&&d(_.roughnessMap.channel),anisotropyMapUv:Bt&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:gt&&d(_.specularColorMap.channel),specularIntensityMapUv:C&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:pt&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(oe||Pe),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(ht||pt),fog:!!j,useFog:_.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:q,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(et=>et.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:k,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Ee&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ni,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function M(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)T.push(L),T.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(T,_),h(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function h(_,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function m(_){let T=u[_.type],L;if(T){let R=xs[T];L=Pb.clone(R.uniforms)}else L=_.uniforms;return L}function y(_,T){let L=f.get(T);return L!==void 0?++L.usedTimes:(L=new sN(e,T,_,s),c.push(L),f.set(T,L)),L}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:A}}function lN(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function cN(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function n1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function i1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,M,g,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=v,m.materialVariant=r(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=h),t++,m}function l(u,d,v,M,g,h,m){m.reversedDepth===!0&&(g=-g);let y=o(u,d,v,M,g,h);v.transmission>0?i.push(y):v.transparent===!0?s.push(y):n.push(y)}function c(u,d,v,M,g,h){let m=o(u,d,v,M,g,h);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||cN),i.length>1&&i.sort(d||n1),s.length>1&&s.sort(d||n1)}function p(){for(let u=t,d=e.length;u<d;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function uN(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new i1,e.set(i,[r])):s>=a.length?(r=new i1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function hN(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new re};break;case"SpotLight":n={position:new Y,direction:new Y,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new re,groundColor:new re};break;case"RectAreaLight":n={color:new re,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=n,n}}}function fN(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var dN=0;function pN(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function mN(e){let t=new hN,n=fN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,a=new We,r=new We;function o(c){let f=0,p=0,u=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let d=0,v=0,M=0,g=0,h=0,m=0,y=0,x=0,E=0,A=0,_=0,T=0,L=0,R=0;c.sort(pN);for(let G=0,j=c.length;G<j;G++){let N=c[G],J=N.color,tt=N.intensity,O=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Va?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=J.r*tt,p+=J.g*tt,u+=J.b*tt;else if(N.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(N.sh.coefficients[P],tt);R++}else if(N.isSunLight){let P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Z=n.get(N);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=V;let q=K.getViewportCount();for(let ct=0;ct<q;ct++)i.sunShadowMatrix[M+ct]=K.getMatrix(ct),i.sunShadowCascade[M+ct]=K._cascadeData[ct];M+=q,v++}i.sun[d]=P,d++}else if(N.isDirectionalLight){let P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Z=n.get(N);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=N.shadow.matrix,E++}i.directional[g]=P,g++}else if(N.isSpotLight){let P=t.get(N);P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(J).multiplyScalar(tt),P.distance=O,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,i.spot[m]=P;let K=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,K.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[m]=K.matrix,N.castShadow){let Z=n.get(N);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,i.spotShadow[m]=Z,i.spotShadowMap[m]=V,_++}m++}else if(N.isRectAreaLight){let P=t.get(N);P.color.copy(J).multiplyScalar(tt),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=P,y++}else if(N.isPointLight){let P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),P.distance=N.distance,P.decay=N.decay,N.castShadow){let K=N.shadow,Z=n.get(N);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,i.pointShadow[h]=Z,i.pointShadowMap[h]=V,i.pointShadowMatrix[h]=N.shadow.matrix,A++}i.point[h]=P,h++}else if(N.isHemisphereLight){let P=t.get(N);P.skyColor.copy(N.color).multiplyScalar(tt),P.groundColor.copy(N.groundColor).multiplyScalar(tt),i.hemi[x]=P,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let U=i.hash;(U.sunLength!==d||U.directionalLength!==g||U.pointLength!==h||U.spotLength!==m||U.rectAreaLength!==y||U.hemiLength!==x||U.numSunShadows!==v||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==_||U.numSpotMaps!==T||U.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=y,i.point.length=h,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,U.sunLength=d,U.directionalLength=g,U.pointLength=h,U.spotLength=m,U.rectAreaLength=y,U.hemiLength=x,U.numSunShadows=v,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=_,U.numSpotMaps=T,U.numLightProbes=R,i.version=dN++)}function l(c,f){let p=0,u=0,d=0,v=0,M=0,g=0,h=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let x=c[m];if(x.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),p++}else if(x.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(x.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(x.isRectAreaLight){let E=i.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),M++}else if(x.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),d++}else if(x.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function s1(e){let t=new mN(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function gN(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new s1(e),t.set(s,[o])):a>=r.length?(o=new s1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var _N=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yN=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],xN=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],a1=new We,Yc=new Y,k0=new Y;function SN(e,t,n){let i=new Er,s=new ce,a=new ce,r=new Ve,o=new Af,l=new wf,c={},f=n.maxTextureSize,p={[Ga]:kn,[kn]:Ga,[Ni]:Ni},u=new _s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:_N,fragmentShader:vN}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new Ba;v.setAttribute("position",new ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ci(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let h=this.type;this.render=function(A,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===$M&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zc);let L=e.getRenderTarget(),R=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),G=e.state;G.setBlending(wr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let j=h!==this.type;j&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(J=>J.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,J=A.length;N<J;N++){let tt=A[N],O=tt.shadow;if(O===void 0){Pt("WebGLShadowMap:",tt,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),a.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/V.x),s.x=a.x*V.x,O.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/V.y),s.y=a.y*V.y,O.mapSize.y=a.y));let P=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||j===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===rl){if(tt.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new fi(s.x,s.y,{format:Va,type:Wi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),O.map.texture.name=tt.name+".shadowMap",O.map.depthTexture=new Ws(s.x,s.y,Xi),O.map.depthTexture.name=tt.name+".shadowMapDepth",O.map.depthTexture.format=Xs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn}else tt.isPointLight?(O.map=new Jc(s.x),O.map.depthTexture=new Uc(s.x,ki)):(O.map=new fi(s.x,s.y),O.map.depthTexture=new Ws(s.x,s.y,ki)),O.map.depthTexture.name=tt.name+".shadowMap",O.map.depthTexture.format=Xs,this.type===zc?(O.map.depthTexture.compareFunction=P?U0:L0,O.map.depthTexture.minFilter=Gn,O.map.depthTexture.magFilter=Gn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();tt.isPointLight!==!0&&O.updateMatrices(tt,T);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let q=0;q<K;q++){let ct=O.getCamera(q);if(tt.isPointLight){let B=O.camera,ut=O.matrix,mt=tt.distance||B.far;mt!==B.far&&(B.far=mt,B.updateProjectionMatrix()),Yc.setFromMatrixPosition(tt.matrixWorld),B.position.copy(Yc),k0.copy(B.position),k0.add(yN[q]),B.up.copy(xN[q]),B.lookAt(k0),B.updateMatrixWorld(),ut.makeTranslation(-Yc.x,-Yc.y,-Yc.z),a1.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O._frustum.setFromProjectionMatrix(a1,B.coordinateSystem,B.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,q),e.clear();else{q===0&&(e.setRenderTarget(O.map),e.clear());let B=O.getViewport(q);r.set(a.x*B.x,a.y*B.y,a.x*B.z,a.y*B.w),G.viewport(r)}i=O.getFrustum(q),x(_,T,ct,tt,Z,this.type)}O.isPointLightShadow!==!0&&this.type===rl&&m(O,T),O.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(L,R,U)};function m(A,_){let T=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new fi(s.x,s.y,{format:Va,type:Wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,T,u,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,T,d,M,null)}function y(A,_,T,L){let R=null,U=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=R.uuid,j=_.uuid,N=c[G];N===void 0&&(N={},c[G]=N);let J=N[j];J===void 0&&(J=R.clone(),N[j]=J,_.addEventListener("dispose",E)),R=J}if(R.visible=_.visible,R.wireframe=_.wireframe,L===rl?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=e.properties.get(R);G.light=T}return R}function x(A,_,T,L,R,U){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===rl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let N=t.update(A),J=A.material;if(Array.isArray(J)){let tt=N.groups;for(let O=0,V=tt.length;O<V;O++){let P=tt[O],K=J[P.materialIndex];if(K&&K.visible){let Z=y(A,K,L,U);A.onBeforeShadow(e,A,_,T,N,Z,P),e.renderBufferDirect(T,null,N,Z,A,P),A.onAfterShadow(e,A,_,T,N,Z,P)}}}else if(J.visible){let tt=y(A,J,L,U);A.onBeforeShadow(e,A,_,T,N,tt,null),e.renderBufferDirect(T,null,N,tt,A,null),A.onAfterShadow(e,A,_,T,N,tt,null)}}let j=A.children;for(let N=0,J=j.length;N<J;N++)x(j[N],_,T,L,R,U)}function E(A){A.target.removeEventListener("dispose",E);for(let T in c){let L=c[T],R=A.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function MN(e,t){function n(){let C=!1,it=new Ve,Q=null,dt=new Ve(0,0,0,0);return{setMask:function(pt){Q!==pt&&!C&&(e.colorMask(pt,pt,pt,pt),Q=pt)},setLocked:function(pt){C=pt},setClear:function(pt,_t,X,at,k){k===!0&&(pt*=at,_t*=at,X*=at),it.set(pt,_t,X,at),dt.equals(it)===!1&&(e.clearColor(pt,_t,X,at),dt.copy(it))},reset:function(){C=!1,Q=null,dt.set(-1,0,0,0)}}}function i(){let C=!1,it=!1,Q=null,dt=null,pt=null;return{setReversed:function(_t){if(it!==_t){let X=t.get("EXT_clip_control");_t?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),it=_t;let at=pt;pt=null,this.setClear(at)}},getReversed:function(){return it},setTest:function(_t){_t?vt(e.DEPTH_TEST):Lt(e.DEPTH_TEST)},setMask:function(_t){Q!==_t&&!C&&(e.depthMask(_t),Q=_t)},setFunc:function(_t){if(it&&(_t=Ub[_t]),dt!==_t){switch(_t){case lf:e.depthFunc(e.NEVER);break;case cf:e.depthFunc(e.ALWAYS);break;case uf:e.depthFunc(e.LESS);break;case Ko:e.depthFunc(e.LEQUAL);break;case hf:e.depthFunc(e.EQUAL);break;case ff:e.depthFunc(e.GEQUAL);break;case df:e.depthFunc(e.GREATER);break;case pf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}dt=_t}},setLocked:function(_t){C=_t},setClear:function(_t){pt!==_t&&(pt=_t,it&&(_t=1-_t),e.clearDepth(_t))},reset:function(){C=!1,Q=null,dt=null,pt=null,it=!1}}}function s(){let C=!1,it=null,Q=null,dt=null,pt=null,_t=null,X=null,at=null,k=null;return{setTest:function(st){C||(st?vt(e.STENCIL_TEST):Lt(e.STENCIL_TEST))},setMask:function(st){it!==st&&!C&&(e.stencilMask(st),it=st)},setFunc:function(st,ft,et){(Q!==st||dt!==ft||pt!==et)&&(e.stencilFunc(st,ft,et),Q=st,dt=ft,pt=et)},setOp:function(st,ft,et){(_t!==st||X!==ft||at!==et)&&(e.stencilOp(st,ft,et),_t=st,X=ft,at=et)},setLocked:function(st){C=st},setClear:function(st){k!==st&&(e.clearStencil(st),k=st)},reset:function(){C=!1,it=null,Q=null,dt=null,pt=null,_t=null,X=null,at=null,k=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,v=[],M=null,g=!1,h=null,m=null,y=null,x=null,E=null,A=null,_=null,T=new re(0,0,0),L=0,R=!1,U=null,G=null,j=null,N=null,J=null,tt=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,P=e.getParameter(e.VERSION);P.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=V>=1):P.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=V>=2);let K=null,Z={},q=e.getParameter(e.SCISSOR_BOX),ct=e.getParameter(e.VIEWPORT),B=new Ve().fromArray(q),ut=new Ve().fromArray(ct);function mt(C,it,Q,dt){let pt=new Uint8Array(4),_t=e.createTexture();e.bindTexture(C,_t),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let X=0;X<Q;X++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(it,0,e.RGBA,1,1,dt,0,e.RGBA,e.UNSIGNED_BYTE,pt):e.texImage2D(it+X,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pt);return _t}let Et={};Et[e.TEXTURE_2D]=mt(e.TEXTURE_2D,e.TEXTURE_2D,1),Et[e.TEXTURE_CUBE_MAP]=mt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[e.TEXTURE_2D_ARRAY]=mt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Et[e.TEXTURE_3D]=mt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),vt(e.DEPTH_TEST),r.setFunc(Ko),Te(!1),oe(c0),vt(e.CULL_FACE),Ie(wr);function vt(C){f[C]!==!0&&(e.enable(C),f[C]=!0)}function Lt(C){f[C]!==!1&&(e.disable(C),f[C]=!1)}function Jt(C,it){return u[C]!==it?(e.bindFramebuffer(C,it),u[C]=it,C===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=it),C===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=it),!0):!1}function ht(C,it){let Q=v,dt=!1;if(C){Q=d.get(it),Q===void 0&&(Q=[],d.set(it,Q));let pt=C.textures;if(Q.length!==pt.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let _t=0,X=pt.length;_t<X;_t++)Q[_t]=e.COLOR_ATTACHMENT0+_t;Q.length=pt.length,dt=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,dt=!0);dt&&e.drawBuffers(Q)}function qt(C){return M!==C?(e.useProgram(C),M=C,!0):!1}let se={[Rr]:e.FUNC_ADD,[eb]:e.FUNC_SUBTRACT,[nb]:e.FUNC_REVERSE_SUBTRACT};se[ib]=e.MIN,se[sb]=e.MAX;let It={[ab]:e.ZERO,[rb]:e.ONE,[ob]:e.SRC_COLOR,[d0]:e.SRC_ALPHA,[db]:e.SRC_ALPHA_SATURATE,[hb]:e.DST_COLOR,[cb]:e.DST_ALPHA,[lb]:e.ONE_MINUS_SRC_COLOR,[p0]:e.ONE_MINUS_SRC_ALPHA,[fb]:e.ONE_MINUS_DST_COLOR,[ub]:e.ONE_MINUS_DST_ALPHA,[pb]:e.CONSTANT_COLOR,[mb]:e.ONE_MINUS_CONSTANT_COLOR,[gb]:e.CONSTANT_ALPHA,[_b]:e.ONE_MINUS_CONSTANT_ALPHA};function Ie(C,it,Q,dt,pt,_t,X,at,k,st){if(C===wr){g===!0&&(Lt(e.BLEND),g=!1);return}if(g===!1&&(vt(e.BLEND),g=!0),C!==tb){if(C!==h||st!==R){if((m!==Rr||E!==Rr)&&(e.blendEquation(e.FUNC_ADD),m=Rr,E=Rr),st)switch(C){case ol:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case u0:e.blendFunc(e.ONE,e.ONE);break;case h0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case f0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ft("WebGLState: Invalid blending: ",C);break}else switch(C){case ol:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case u0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case h0:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",C);break}y=null,x=null,A=null,_=null,T.set(0,0,0),L=0,h=C,R=st}return}pt=pt||it,_t=_t||Q,X=X||dt,(it!==m||pt!==E)&&(e.blendEquationSeparate(se[it],se[pt]),m=it,E=pt),(Q!==y||dt!==x||_t!==A||X!==_)&&(e.blendFuncSeparate(It[Q],It[dt],It[_t],It[X]),y=Q,x=dt,A=_t,_=X),(at.equals(T)===!1||k!==L)&&(e.blendColor(at.r,at.g,at.b,k),T.copy(at),L=k),h=C,R=!1}function Le(C,it){C.side===Ni?Lt(e.CULL_FACE):vt(e.CULL_FACE);let Q=C.side===kn;it&&(Q=!Q),Te(Q),C.blending===ol&&C.transparent===!1?Ie(wr):Ie(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(e.SAMPLE_ALPHA_TO_COVERAGE):Lt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(C){U!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),U=C)}function oe(C){C!==QM?(vt(e.CULL_FACE),C!==G&&(C===c0?e.cullFace(e.BACK):C===jM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Lt(e.CULL_FACE),G=C}function tn(C){C!==j&&(O&&e.lineWidth(C),j=C)}function Ee(C,it,Q){C?(vt(e.POLYGON_OFFSET_FILL),(N!==it||J!==Q)&&(N=it,J=Q,r.getReversed()&&(it=-it,Q=-Q),e.polygonOffset(it,Q))):Lt(e.POLYGON_OFFSET_FILL)}function Ue(C){C?vt(e.SCISSOR_TEST):Lt(e.SCISSOR_TEST)}function Ye(C){C===void 0&&(C=e.TEXTURE0+tt-1),K!==C&&(e.activeTexture(C),K=C)}function Pe(C,it,Q){Q===void 0&&(K===null?Q=e.TEXTURE0+tt-1:Q=K);let dt=Z[Q];dt===void 0&&(dt={type:void 0,texture:void 0},Z[Q]=dt),(dt.type!==C||dt.texture!==it)&&(K!==Q&&(e.activeTexture(Q),K=Q),e.bindTexture(C,it||Et[C]),dt.type=C,dt.texture=it)}function I(){let C=Z[K];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Be(){try{e.compressedTexImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Gt(){try{e.compressedTexImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function pe(){try{e.texSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Mt(){try{e.texSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Ut(){try{e.compressedTexSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Ot(){try{e.compressedTexSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Bt(){try{e.texStorage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function w(){try{e.texStorage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function S(){try{e.texImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function z(){try{e.texImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function lt(C){return p[C]!==void 0?p[C]:e.getParameter(C)}function rt(C,it){p[C]!==it&&(e.pixelStorei(C,it),p[C]=it)}function yt(C){B.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),B.copy(C))}function xt(C){ut.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),ut.copy(C))}function $(C,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let dt=Q.get(C);dt===void 0&&(dt=e.getUniformBlockIndex(it,C.name),e.uniformBlockBinding(it,dt,dt),Q.set(C,dt))}function nt(C,it,Q){let pt=c.get(it).get(C);l[pt]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,pt,Q),l[pt]=Q)}function gt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},K=null,Z={},u={},l={},d=new WeakMap,v=[],M=null,g=!1,h=null,m=null,y=null,x=null,E=null,A=null,_=null,T=new re(0,0,0),L=0,R=!1,U=null,G=null,j=null,N=null,J=null,B.set(0,0,e.canvas.width,e.canvas.height),ut.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:vt,disable:Lt,bindFramebuffer:Jt,drawBuffers:ht,useProgram:qt,setBlending:Ie,setMaterial:Le,setFlipSided:Te,setCullFace:oe,setLineWidth:tn,setPolygonOffset:Ee,setScissorTest:Ue,activeTexture:Ye,bindTexture:Pe,unbindTexture:I,compressedTexImage2D:Be,compressedTexImage3D:Gt,texImage2D:S,texImage3D:z,pixelStorei:rt,getParameter:lt,updateUBOMapping:$,uniformBlockBinding:nt,texStorage2D:Bt,texStorage3D:w,texSubImage2D:pe,texSubImage3D:Mt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:yt,viewport:xt,reset:gt}}function bN(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,f=new WeakMap,p=new Set,u,d=new WeakMap,v=new Set,M=new FinalizationRegistry(w=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,S){return g?new OffscreenCanvas(w,S):Qo("canvas")}function m(w,S,z){let lt=1,rt=Bt(w);if((rt.width>z||rt.height>z)&&(lt=z/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let yt=Math.floor(lt*rt.width),xt=Math.floor(lt*rt.height);u===void 0&&(u=h(yt,xt));let $=S?h(yt,xt):u;return $.width=yt,$.height=xt,$.getContext("2d").drawImage(w,0,0,yt,xt),Pt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+yt+"x"+xt+")."),$}else return"data"in w&&Pt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),w;return w}function y(w){return w.generateMipmaps}function x(w){e.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,S,z,lt,rt,yt=!1){if(w!==null){if(e[w]!==void 0)return e[w];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let xt;lt&&(xt=t.get("EXT_texture_norm16"),xt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===e.RED&&(z===e.FLOAT&&($=e.R32F),z===e.HALF_FLOAT&&($=e.R16F),z===e.UNSIGNED_BYTE&&($=e.R8),z===e.UNSIGNED_SHORT&&xt&&($=xt.R16_EXT),z===e.SHORT&&xt&&($=xt.R16_SNORM_EXT)),S===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&($=e.R8UI),z===e.UNSIGNED_SHORT&&($=e.R16UI),z===e.UNSIGNED_INT&&($=e.R32UI),z===e.BYTE&&($=e.R8I),z===e.SHORT&&($=e.R16I),z===e.INT&&($=e.R32I)),S===e.RG&&(z===e.FLOAT&&($=e.RG32F),z===e.HALF_FLOAT&&($=e.RG16F),z===e.UNSIGNED_BYTE&&($=e.RG8),z===e.UNSIGNED_SHORT&&xt&&($=xt.RG16_EXT),z===e.SHORT&&xt&&($=xt.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&($=e.RG8UI),z===e.UNSIGNED_SHORT&&($=e.RG16UI),z===e.UNSIGNED_INT&&($=e.RG32UI),z===e.BYTE&&($=e.RG8I),z===e.SHORT&&($=e.RG16I),z===e.INT&&($=e.RG32I)),S===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&($=e.RGB8UI),z===e.UNSIGNED_SHORT&&($=e.RGB16UI),z===e.UNSIGNED_INT&&($=e.RGB32UI),z===e.BYTE&&($=e.RGB8I),z===e.SHORT&&($=e.RGB16I),z===e.INT&&($=e.RGB32I)),S===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&($=e.RGBA8UI),z===e.UNSIGNED_SHORT&&($=e.RGBA16UI),z===e.UNSIGNED_INT&&($=e.RGBA32UI),z===e.BYTE&&($=e.RGBA8I),z===e.SHORT&&($=e.RGBA16I),z===e.INT&&($=e.RGBA32I)),S===e.RGB&&(z===e.UNSIGNED_SHORT&&xt&&($=xt.RGB16_EXT),z===e.SHORT&&xt&&($=xt.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),S===e.RGBA){let nt=yt?Ec:ne.getTransfer(rt);z===e.FLOAT&&($=e.RGBA32F),z===e.HALF_FLOAT&&($=e.RGBA16F),z===e.UNSIGNED_BYTE&&($=nt===ge?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&xt&&($=xt.RGBA16_EXT),z===e.SHORT&&xt&&($=xt.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(w,S){let z;return w?S===null||S===ki||S===Nr?z=e.DEPTH24_STENCIL8:S===Xi?z=e.DEPTH32F_STENCIL8:S===cl&&(z=e.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===Nr?z=e.DEPTH_COMPONENT24:S===Xi?z=e.DEPTH_COMPONENT32F:S===cl&&(z=e.DEPTH_COMPONENT16),z}function T(w,S){return y(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function L(w){let S=new WeakRef(w);i.get(w).__ref=S,v.add(S),M.register(w,S,S)}function R(w){let S=i.get(w).__ref;S!==void 0&&(v.delete(S),M.unregister(S))}function U(w){j(w.target)}function G(w){N(w.target)}function j(w){w.removeEventListener("dispose",U),R(w),tt(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function N(w){w.removeEventListener("dispose",G),R(w),V(w)}function J(){for(let w of v){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):j(S))}v.clear(),p.clear()}function tt(w){let S=i.get(w);if(S.__webglInit===void 0)return;let z=w.source,lt=d.get(z);if(lt){let rt=lt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&O(w),Object.keys(lt).length===0&&d.delete(z)}i.remove(w)}function O(w){let S=i.get(w);e.deleteTexture(S.__webglTexture);let z=w.source,lt=d.get(z);delete lt[S.__cacheKey],r.memory.textures--}function V(w){let S=i.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&j(z),w.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let yt=0;yt<S.__webglFramebuffer[rt].length;yt++)e.deleteFramebuffer(S.__webglFramebuffer[rt][yt]);else e.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)e.deleteFramebuffer(S.__webglFramebuffer[rt]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=w.textures;for(let rt=0,yt=lt.length;rt<yt;rt++){let xt=i.get(lt[rt]);xt.__webglTexture&&(e.deleteTexture(xt.__webglTexture),r.memory.textures--),i.remove(lt[rt])}i.remove(w)}let P=0;function K(){P=0}function Z(){return P}function q(w){P=w}function ct(){let w=P;return w>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function B(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function ut(w,S){let z=i.get(w);if(w.isVideoTexture&&Ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let lt=w.image;if(lt===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,w,S);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+S)}function mt(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,S);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+S)}function Et(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,S);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+S)}function vt(w,S){let z=i.get(w);if(w.version>0&&z.__version!==w.version){Te(z,w,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+S)}let Lt={[mf]:e.REPEAT,[ds]:e.CLAMP_TO_EDGE,[gf]:e.MIRRORED_REPEAT},Jt={[pn]:e.NEAREST,[xb]:e.NEAREST_MIPMAP_NEAREST,[Fc]:e.NEAREST_MIPMAP_LINEAR,[Gn]:e.LINEAR,[Vf]:e.LINEAR_MIPMAP_NEAREST,[qs]:e.LINEAR_MIPMAP_LINEAR},ht={[Tb]:e.NEVER,[O0]:e.ALWAYS,[Eb]:e.LESS,[L0]:e.LEQUAL,[Ab]:e.EQUAL,[U0]:e.GEQUAL,[wb]:e.GREATER,[Rb]:e.NOTEQUAL};function qt(w,S){if(S.type===Xi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Gn||S.magFilter===Vf||S.magFilter===Fc||S.magFilter===qs||S.minFilter===Gn||S.minFilter===Vf||S.minFilter===Fc||S.minFilter===qs)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Lt[S.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Lt[S.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Lt[S.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Jt[S.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Jt[S.minFilter]),S.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Fc&&S.minFilter!==qs||S.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",U),L(S));let lt=S.source,rt=d.get(lt);rt===void 0&&(rt={},d.set(lt,rt));let yt=B(S);if(yt!==w.__cacheKey){rt[yt]===void 0&&(rt[yt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,z=!0),rt[yt].usedTimes++;let xt=rt[w.__cacheKey];xt!==void 0&&(rt[w.__cacheKey].usedTimes--,xt.usedTimes===0&&O(S)),w.__cacheKey=yt,w.__webglTexture=rt[yt].texture}return z}function It(w,S,z){return Math.floor(Math.floor(w/z)/S)}function Ie(w,S,z,lt){let yt=w.updateRanges;if(yt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,z,lt,S.data);else{yt.sort((C,it)=>C.start-it.start);let xt=0;for(let C=1;C<yt.length;C++){let it=yt[xt],Q=yt[C],dt=it.start+it.count,pt=It(Q.start,S.width,4),_t=It(it.start,S.width,4);Q.start<=dt+1&&pt===_t&&It(Q.start+Q.count-1,S.width,4)===pt?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++xt,yt[xt]=Q)}yt.length=xt+1;let $=n.getParameter(e.UNPACK_ROW_LENGTH),nt=n.getParameter(e.UNPACK_SKIP_PIXELS),gt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let C=0,it=yt.length;C<it;C++){let Q=yt[C],dt=Math.floor(Q.start/4),pt=Math.ceil(Q.count/4),_t=dt%S.width,X=Math.floor(dt/S.width),at=pt,k=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(e.UNPACK_SKIP_ROWS,X),n.texSubImage2D(e.TEXTURE_2D,0,_t,X,at,k,z,lt,S.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,$),n.pixelStorei(e.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(e.UNPACK_SKIP_ROWS,gt)}}function Le(w,S,z){let lt=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=e.TEXTURE_3D);let rt=se(w,S),yt=S.source;n.bindTexture(lt,w.__webglTexture,e.TEXTURE0+z);let xt=i.get(yt);if(yt.version!==xt.__version||rt===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let k=ne.getPrimaries(ne.workingColorSpace),st=S.colorSpace===Zs?null:ne.getPrimaries(S.colorSpace),ft=S.colorSpace===Zs||k===st?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=m(S.image,!1,s.maxTextureSize);nt=Ot(S,nt);let gt=a.convert(S.format,S.colorSpace),C=a.convert(S.type),it=A(S.internalFormat,gt,C,S.normalized,S.colorSpace,S.isVideoTexture);qt(lt,S);let Q,dt=S.mipmaps,pt=S.isVideoTexture!==!0,_t=xt.__version===void 0||rt===!0,X=yt.dataReady,at=T(S,nt);if(S.isDepthTexture)it=_(S.format===Ys,S.type),_t&&(pt?n.texStorage2D(e.TEXTURE_2D,1,it,nt.width,nt.height):n.texImage2D(e.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,C,null));else if(S.isDataTexture)if(dt.length>0){pt&&_t&&n.texStorage2D(e.TEXTURE_2D,at,it,dt[0].width,dt[0].height);for(let k=0,st=dt.length;k<st;k++)Q=dt[k],pt?X&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,Q.width,Q.height,gt,C,Q.data):n.texImage2D(e.TEXTURE_2D,k,it,Q.width,Q.height,0,gt,C,Q.data);S.generateMipmaps=!1}else pt?(_t&&n.texStorage2D(e.TEXTURE_2D,at,it,nt.width,nt.height),X&&Ie(S,nt,gt,C)):n.texImage2D(e.TEXTURE_2D,0,it,nt.width,nt.height,0,gt,C,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pt&&_t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,at,it,dt[0].width,dt[0].height,nt.depth);for(let k=0,st=dt.length;k<st;k++)if(Q=dt[k],S.format!==qi)if(gt!==null)if(pt){if(X)if(S.layerUpdates.size>0){let ft=G0(Q.width,Q.height,S.format,S.type);for(let et of S.layerUpdates){let Nt=Q.data.subarray(et*ft/Q.data.BYTES_PER_ELEMENT,(et+1)*ft/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,et,Q.width,Q.height,1,gt,Nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,Q.width,Q.height,nt.depth,gt,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,k,it,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?X&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,Q.width,Q.height,nt.depth,gt,C,Q.data):n.texImage3D(e.TEXTURE_2D_ARRAY,k,it,Q.width,Q.height,nt.depth,0,gt,C,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pt&&_t&&n.texStorage2D(e.TEXTURE_2D,at,it,dt[0].width,dt[0].height);for(let k=0,st=dt.length;k<st;k++)Q=dt[k],S.format!==qi?gt!==null?pt?X&&n.compressedTexSubImage2D(e.TEXTURE_2D,k,0,0,Q.width,Q.height,gt,Q.data):n.compressedTexImage2D(e.TEXTURE_2D,k,it,Q.width,Q.height,0,Q.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?X&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,Q.width,Q.height,gt,C,Q.data):n.texImage2D(e.TEXTURE_2D,k,it,Q.width,Q.height,0,gt,C,Q.data)}else if(S.isDataArrayTexture)if(pt){if(_t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,at,it,nt.width,nt.height,nt.depth),X)if(S.layerUpdates.size>0){let k=G0(nt.width,nt.height,S.format,S.type);for(let st of S.layerUpdates){let ft=nt.data.subarray(st*k/nt.data.BYTES_PER_ELEMENT,(st+1)*k/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,st,nt.width,nt.height,1,gt,C,ft)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,C,nt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,gt,C,nt.data);else if(S.isData3DTexture)pt?(_t&&n.texStorage3D(e.TEXTURE_3D,at,it,nt.width,nt.height,nt.depth),X&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,C,nt.data)):n.texImage3D(e.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,gt,C,nt.data);else if(S.isFramebufferTexture){if(_t)if(pt)n.texStorage2D(e.TEXTURE_2D,at,it,nt.width,nt.height);else{let k=nt.width,st=nt.height;for(let ft=0;ft<at;ft++)n.texImage2D(e.TEXTURE_2D,ft,it,k,st,0,gt,C,null),k>>=1,st>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in e){let k=e.canvas;if(k.hasAttribute("layoutsubtree")||k.setAttribute("layoutsubtree","true"),nt.parentNode!==k){k.appendChild(nt),p.add(S),k.onpaint=st=>{let ft=st.changedElements;for(let et of p)ft.includes(et.image)&&(et.needsUpdate=!0)},k.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,nt);else{let ft=e.RGBA,et=e.RGBA,Nt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ft,et,Nt,nt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(dt.length>0){if(pt&&_t){let k=Bt(dt[0]);n.texStorage2D(e.TEXTURE_2D,at,it,k.width,k.height)}for(let k=0,st=dt.length;k<st;k++)Q=dt[k],pt?X&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,gt,C,Q):n.texImage2D(e.TEXTURE_2D,k,it,gt,C,Q);S.generateMipmaps=!1}else if(pt){if(_t){let k=Bt(nt);n.texStorage2D(e.TEXTURE_2D,at,it,k.width,k.height)}X&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,gt,C,nt)}else n.texImage2D(e.TEXTURE_2D,0,it,gt,C,nt);y(S)&&S.mipmapsAutoUpdate===!0&&x(lt),xt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Te(w,S,z){if(S.image.length!==6)return;let lt=se(w,S),rt=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+z);let yt=i.get(rt);if(rt.version!==yt.__version||lt===!0){n.activeTexture(e.TEXTURE0+z);let xt=ne.getPrimaries(ne.workingColorSpace),$=S.colorSpace===Zs?null:ne.getPrimaries(S.colorSpace),nt=S.colorSpace===Zs||xt===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,C=S.image[0]&&S.image[0].isDataTexture,it=[];for(let et=0;et<6;et++)!gt&&!C?it[et]=m(S.image[et],!0,s.maxCubemapSize):it[et]=C?S.image[et].image:S.image[et],it[et]=Ot(S,it[et]);let Q=it[0],dt=a.convert(S.format,S.colorSpace),pt=a.convert(S.type),_t=A(S.internalFormat,dt,pt,S.normalized,S.colorSpace),X=S.isVideoTexture!==!0,at=yt.__version===void 0||lt===!0,k=rt.dataReady,st=T(S,Q);qt(e.TEXTURE_CUBE_MAP,S);let ft;if(S.isDepthTexture){if(_t=_(S.format===Ys,S.type),at)if(X)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let et=0;et<6;et++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,_t,Q.width,Q.height,0,dt,pt,null)}else if(gt){X&&at&&n.texStorage2D(e.TEXTURE_CUBE_MAP,st,_t,Q.width,Q.height);for(let et=0;et<6;et++){ft=it[et].mipmaps;for(let Nt=0;Nt<ft.length;Nt++){let Vt=ft[Nt];S.format!==qi?dt!==null?X?k&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt,0,0,Vt.width,Vt.height,dt,Vt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt,_t,Vt.width,Vt.height,0,Vt.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt,0,0,Vt.width,Vt.height,dt,pt,Vt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt,_t,Vt.width,Vt.height,0,dt,pt,Vt.data)}}}else{if(ft=S.mipmaps,X&&at){ft.length>0&&st++;let et=Bt(it[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,st,_t,et.width,et.height)}for(let et=0;et<6;et++)if(C){X?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,it[et].width,it[et].height,dt,pt,it[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,_t,it[et].width,it[et].height,0,dt,pt,it[et].data);for(let Nt=0;Nt<ft.length;Nt++){let Ae=ft[Nt].image[et].image;X?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt+1,0,0,Ae.width,Ae.height,dt,pt,Ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt+1,_t,Ae.width,Ae.height,0,dt,pt,Ae.data)}}else{X?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt,pt,it[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,_t,dt,pt,it[et]);for(let Nt=0;Nt<ft.length;Nt++){let Vt=ft[Nt];X?k&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt+1,0,0,dt,pt,Vt.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Nt+1,_t,dt,pt,Vt.image[et])}}}y(S)&&S.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),yt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function oe(w,S,z,lt,rt,yt){let xt=a.convert(z.format,z.colorSpace),$=a.convert(z.type),nt=A(z.internalFormat,xt,$,z.normalized,z.colorSpace),gt=i.get(S),C=i.get(z);if(C.__renderTarget=S,!gt.__hasExternalTextures){let it=Math.max(1,S.width>>yt),Q=Math.max(1,S.height>>yt);rt===e.TEXTURE_3D||rt===e.TEXTURE_2D_ARRAY?n.texImage3D(rt,yt,nt,it,Q,S.depth,0,xt,$,null):n.texImage2D(rt,yt,nt,it,Q,0,xt,$,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),Mt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,rt,C.__webglTexture,0,pe(S)):(rt===e.TEXTURE_2D||rt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,lt,rt,C.__webglTexture,yt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tn(w,S,z){if(e.bindRenderbuffer(e.RENDERBUFFER,w),S.depthBuffer){let lt=S.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,yt=_(S.stencilBuffer,rt),xt=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Mt(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),yt,S.width,S.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),yt,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,yt,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,w)}else{let lt=S.textures;for(let rt=0;rt<lt.length;rt++){let yt=lt[rt],xt=a.convert(yt.format,yt.colorSpace),$=a.convert(yt.type),nt=A(yt.internalFormat,xt,$,yt.normalized,yt.colorSpace);Mt(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),nt,S.width,S.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),nt,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,nt,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(w,S,z){let lt=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let yt=lt?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),lt?vt(S.depthTexture,0):ut(S.depthTexture,0);let xt=rt.__webglTexture,$=pe(S),nt=lt?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,gt=S.depthTexture.format===Ys?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xs)Mt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,gt,nt,xt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,gt,nt,xt,0);else if(S.depthTexture.format===Ys)Mt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,gt,nt,xt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,gt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(w){let S=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let lt=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=lt}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let lt=0;lt<6;lt++)Ee(S.__webglFramebuffer[lt],w,lt);else w.texture.mipmaps.length>0?Ee(S.__webglFramebuffer[0],w,0):Ee(S.__webglFramebuffer,w,0);else if(z){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=e.createRenderbuffer(),tn(S.__webglDepthbuffer[lt],w,!1);else{let rt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[lt];e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,yt)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),tn(S.__webglDepthbuffer,w,!1);else{let rt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,yt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ye(w,S,z){let lt=i.get(w);S!==void 0&&oe(lt.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&Ue(w)}function Pe(w){let S=w.texture,z=i.get(w),lt=i.get(S);w.addEventListener("dispose",G),L(w);let rt=w.textures,yt=w.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture()),lt.__version=S.version,r.memory.textures++),yt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let nt=0;nt<S.mipmaps.length;nt++)z.__webglFramebuffer[$][nt]=e.createFramebuffer()}else z.__webglFramebuffer[$]=e.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[$]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(xt)for(let $=0,nt=rt.length;$<nt;$++){let gt=i.get(rt[$]);gt.__webglTexture===void 0&&(gt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&Mt(w)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<rt.length;$++){let nt=rt[$];z.__webglColorRenderbuffer[$]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let gt=a.convert(nt.format,nt.colorSpace),C=a.convert(nt.type),it=A(nt.internalFormat,gt,C,nt.normalized,nt.colorSpace,w.isXRRenderTarget===!0),Q=pe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,it,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,z.__webglColorRenderbuffer[$])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),tn(z.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(yt){n.bindTexture(e.TEXTURE_CUBE_MAP,lt.__webglTexture),qt(e.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)oe(z.__webglFramebuffer[$][nt],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,nt);else oe(z.__webglFramebuffer[$],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(S)?x(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(xt){for(let $=0,nt=rt.length;$<nt;$++){let gt=rt[$],C=i.get(gt),it=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(it=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(it,C.__webglTexture),qt(it,gt),oe(z.__webglFramebuffer,w,gt,e.COLOR_ATTACHMENT0+$,it,0),y(gt)&&x(it)}n.unbindTexture()}else{let $=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture($,lt.__webglTexture),qt($,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)oe(z.__webglFramebuffer[nt],w,S,e.COLOR_ATTACHMENT0,$,nt);else oe(z.__webglFramebuffer,w,S,e.COLOR_ATTACHMENT0,$,0);y(S)?x($):S.mipmaps.length>0&&e.texParameteri($,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Ue(w)}function I(w){let S=w.textures;for(let z=0,lt=S.length;z<lt;z++){let rt=S[z];if(y(rt)&&rt.mipmapsAutoUpdate===!0){let yt=E(w),xt=i.get(rt).__webglTexture;n.bindTexture(yt,xt),x(yt),n.unbindTexture()}}}let Be=[];function Gt(w){if(w.samples>0){if(Mt(w)===!1){let S=w.textures,z=w.width,lt=w.height,rt=e.COLOR_BUFFER_BIT,yt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=i.get(w),$=S.length>1;if($)for(let gt=0;gt<S.length;gt++)n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(rt|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(rt|=e.STENCIL_BUFFER_BIT)),$){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let C=i.get(S[gt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0)}e.blitFramebuffer(0,0,z,lt,0,0,z,lt,rt,e.NEAREST),l===!0&&(Be.length=0,Be.push(e.COLOR_ATTACHMENT0+gt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Be.push(yt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),$)for(let gt=0;gt<S.length;gt++){n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let C=i.get(S[gt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.TEXTURE_2D,C,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function pe(w){return Math.min(s.maxSamples,w.samples)}function Mt(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ut(w){let S=r.render.frame;f.get(w)!==S&&(f.set(w,S),w.update())}function Ot(w,S){let z=w.colorSpace,lt=w.format,rt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Tc&&z!==Zs&&(ne.getTransfer(z)===ge?(lt!==qi||rt!==pi)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),S}function Bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=K,this.getTextureUnits=Z,this.setTextureUnits=q,this.setTexture2D=ut,this.setTexture2DArray=mt,this.setTexture3D=Et,this.setTextureCube=vt,this.rebindTextures=Ye,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Mt,this.dispose=J}function TN(e,t){function n(i,s=Zs){let a,r=ne.getTransfer(s);if(i===pi)return e.UNSIGNED_BYTE;if(i===Xf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===A0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===w0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===T0)return e.BYTE;if(i===E0)return e.SHORT;if(i===cl)return e.UNSIGNED_SHORT;if(i===kf)return e.INT;if(i===ki)return e.UNSIGNED_INT;if(i===Xi)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===R0)return e.ALPHA;if(i===C0)return e.RGB;if(i===qi)return e.RGBA;if(i===Xs)return e.DEPTH_COMPONENT;if(i===Ys)return e.DEPTH_STENCIL;if(i===N0)return e.RED;if(i===qf)return e.RED_INTEGER;if(i===Va)return e.RG;if(i===Yf)return e.RG_INTEGER;if(i===Zf)return e.RGBA_INTEGER;if(i===Hc||i===Gc||i===Vc||i===kc)if(r===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Hc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Hc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jf||i===Kf||i===Qf||i===jf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Jf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$f||i===td||i===ed||i===nd||i===id||i===Xc||i===sd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===$f||i===td)return r===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ed)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===nd)return a.COMPRESSED_R11_EAC;if(i===id)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Xc)return a.COMPRESSED_RG11_EAC;if(i===sd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ad||i===rd||i===od||i===ld||i===cd||i===ud||i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===_d||i===vd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ad)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===od)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ld)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ud)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===md)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_d)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vd)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yd||i===xd||i===Sd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===yd)return r===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Md||i===bd||i===Wc||i===Td)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Md)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Td)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var EN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AN=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,K0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Oc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new _s({vertexShader:EN,fragmentShader:AN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ci(new Ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Q0=class extends ms{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,v=null,M=typeof XRWebGLBinding<"u",g=new K0,h={},m=n.getContextAttributes(),y=null,x=null,E=[],A=[],_=new ce,T=null,L=null,R=new Hn;R.viewport=new Ve;let U=new Hn;U.viewport=new Ve;let G=[R,U],j=new Ff,N=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ut=E[B];return ut===void 0&&(ut=new tl,E[B]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(B){let ut=E[B];return ut===void 0&&(ut=new tl,E[B]=ut),ut.getGripSpace()},this.getHand=function(B){let ut=E[B];return ut===void 0&&(ut=new tl,E[B]=ut),ut.getHandSpace()};function tt(B){let ut=A.indexOf(B.inputSource);if(ut===-1)return;let mt=E[ut];mt!==void 0&&(mt.update(B.inputSource,B.frame,c||r),mt.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let B=0;B<E.length;B++){let ut=A[B];ut!==null&&(A[B]=null,E[B].disconnect(ut))}N=null,J=null,g.reset();for(let B in h)delete h[B];if(t.setRenderTarget(y),d=null,u=null,p=null,s=null,x=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),L!==null){let B=L.camera;B.fov=L.fov,B.zoom=L.zoom,B.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){a=B,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Et=null,vt=null;m.depth&&(vt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,mt=m.stencil?Ys:Xs,Et=m.stencil?Nr:ki);let Lt={colorFormat:n.RGBA8,depthFormat:vt,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new fi(u.textureWidth,u.textureHeight,{format:qi,type:pi,depthTexture:new Ws(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new fi(d.framebufferWidth,d.framebufferHeight,{format:qi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(B){for(let ut=0;ut<B.removed.length;ut++){let mt=B.removed[ut],Et=A.indexOf(mt);Et>=0&&(A[Et]=null,E[Et].disconnect(mt))}for(let ut=0;ut<B.added.length;ut++){let mt=B.added[ut],Et=A.indexOf(mt);if(Et===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=A.length){A.push(mt),Et=Lt;break}else if(A[Lt]===null){A[Lt]=mt,Et=Lt;break}if(Et===-1)break}let vt=E[Et];vt&&vt.connect(mt)}}function P(B,ut){ut===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ut.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let ut=B.near,mt=B.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),j.near=U.near=R.near=ut,j.far=U.far=R.far=mt,(N!==j.near||J!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),N=j.near,J=j.far),j.layers.mask=B.layers.mask|6,R.layers.mask=j.layers.mask&-5,U.layers.mask=j.layers.mask&-3;let Et=B.parent,vt=j.cameras;P(j,Et);for(let Lt=0;Lt<vt.length;Lt++)P(vt[Lt],Et);j.projectionMatrix.copy(R.projectionMatrix),j.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&B.isPerspectiveCamera&&(L={camera:B,fov:B.fov,zoom:B.zoom}),K(B,j,Et)};function K(B,ut,mt){mt===null?B.matrix.copy(ut.matrixWorld):(B.matrix.copy(mt.matrixWorld),B.matrix.invert(),B.matrix.multiply(ut.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ut.projectionMatrix),B.projectionMatrixInverse.copy(ut.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=vf*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(B){return h[B]};let Z=null;function q(B,ut){if(f=ut.getViewerPose(c||r),v=ut,f!==null){let mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Et=!1;mt.length!==j.cameras.length&&(j.cameras.length=0,Et=!0);for(let ht=0;ht<mt.length;ht++){let qt=mt[ht],se=null;if(d!==null)se=d.getViewport(qt);else{let Ie=p.getViewSubImage(u,qt);se=Ie.viewport,ht===0&&(t.setRenderTargetTextures(x,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(x))}let It=G[ht];It===void 0&&(It=new Hn,It.layers.enable(ht),It.viewport=new Ve,G[ht]=It),It.matrix.fromArray(qt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(qt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(se.x,se.y,se.width,se.height),ht===0&&(j.matrix.copy(It.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Et===!0&&j.cameras.push(It)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let ht=p.getDepthInformation(mt[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,s.renderState)}if(vt&&vt.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let ht=0;ht<mt.length;ht++){let qt=mt[ht].camera;if(qt){let se=h[qt];se||(se=new Oc,h[qt]=se);let It=p.getCameraImage(qt);se.sourceTexture=It}}}}for(let mt=0;mt<E.length;mt++){let Et=A[mt],vt=E[mt];Et!==null&&vt!==void 0&&vt.update(Et,ut,c||r)}Z&&Z(B,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),v=null}let ct=new r1;ct.setAnimationLoop(q),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},wN=new We,g1=new Ht;g1.set(-1,0,0,0,1,0,0,0,1);function RN(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,z0(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,y,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,x)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),M(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,y):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===kn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===kn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),y=m.envMap,x=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(wN.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(g1),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=y*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===kn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CN(e,t,n,i){let s={},a={};function r(m,y){let x=y.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,y){let x=s[m.id];x===void 0&&(v(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let y=e.createBuffer(),x=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(m){let y=s[m.id],x=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let A=0,_=x.length;A<_;A++){let T=x[A];if(Array.isArray(T))for(let L=0,R=T.length;L<R;L++)f(T[L],A,L,E);else f(T,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,y,x,E){if(u(m,y,x,E)===!0){let A=m.__offset,_=m.value;if(Array.isArray(_)){let T=0;for(let L=0;L<_.length;L++){let R=_[L],U=M(R,!0);p(R,m.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function u(m,y,x,E){let A=m.value,_=y+"_"+x;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let T=E[_],L=!1;for(let R=0;R<A.length;R++)d(A[R],T,R)===!0&&(L=!0);return L}return d(A,E,_)}function d(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{let E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){let y=m.uniforms,x=0,E=16;for(let _=0,T=y.length;_<T;_++){let L=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,U=L.length;R<U;R++){let G=L[R],j=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(y[_])||Array.isArray(G.value),J=x;for(let O=0,V=j.length;O<V;O++){let P=j[O],K=M(P,N),Z=x%E,q=Z%K.boundary,ct=Z+q;x+=q,ct!==0&&E-ct<K.storage&&(x+=E-ct),O===0&&(J=x),x+=K.storage}let tt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new tt((x-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}let A=x%E;return A>0&&(x+=E-A),m.__size=x,m.__cache={},this}function M(m,y){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){let y=m.target;y.removeEventListener("dispose",g),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var NN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function DN(){return ys===null&&(ys=new bf(NN,16,16,Va,Wi),ys.name="DFG_LUT",ys.minFilter=Gn,ys.magFilter=Gn,ys.wrapS=ds,ys.wrapT=ds,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Rd=class{constructor(t={}){let{canvas:n=Nb(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let M=d,g=new Set([Zf,Yf,qf]),h=new Set([pi,ki,cl,Nr,Xf,Wf]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],T=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,j=null,N=null,J=null;this._outputColorSpace=Ln;let tt=0,O=0,V=null,P=-1,K=null,Z=new Ve,q=new Ve,ct=null,B=new re(0),ut=0,mt=n.width,Et=n.height,vt=1,Lt=null,Jt=null,ht=new Ve(0,0,mt,Et),qt=new Ve(0,0,mt,Et),se=!1,It=new Er,Ie=new Tf,Le=!1,Te=!1,oe=new We,tn=new Y,Ee=new Ve,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Pe(){return V===null?vt:1}let I=i;function Be(b,D){return n.getContext(b,D)}let Gt,pe,Mt,Ut,Ot,Bt,w,S,z,lt,rt,yt,xt,$,nt,gt,C,it,Q,dt,pt,_t,X;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",st,!1),n.addEventListener("webglcontextrestored",ft,!1),n.addEventListener("webglcontextcreationerror",et,!1),I===null){let D="webgl2";if(I=Be(D,b),I===null)throw Be(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(b){throw n.removeEventListener("webglcontextlost",st,!1),n.removeEventListener("webglcontextrestored",ft,!1),n.removeEventListener("webglcontextcreationerror",et,!1),Ft("WebGLRenderer: "+b.message),b}function at(){Gt=new V3(I),Gt.init(),pt=new TN(I,Gt),pe=new D3(I,Gt,t,pt),Mt=new MN(I,Gt),pe.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),j=I.createFramebuffer(),N=I.createFramebuffer(),J=I.createFramebuffer(),Ut=new W3(I),Ot=new lN,Bt=new bN(I,Gt,Mt,Ot,pe,pt,Ut),w=new G3(R),S=new Yw(I),_t=new C3(I,S),z=new k3(I,S,Ut,_t),lt=new Y3(I,z,S,_t,Ut),it=new q3(I,pe,Bt),nt=new L3(Ot),rt=new oN(R,w,Gt,pe,_t,nt),yt=new RN(R,Ot),xt=new uN,$=new gN(Gt),C=new R3(R,w,Mt,lt,v,l),gt=new SN(R,lt,pe),X=new CN(I,Ut,pe,Mt),Q=new N3(I,Gt,Ut),dt=new X3(I,Gt,Ut),Ut.programs=rt.programs,R.capabilities=pe,R.extensions=Gt,R.properties=Ot,R.renderLists=xt,R.shadowMap=gt,R.state=Mt,R.info=Ut}M!==pi&&(L=new J3(M,n.width,n.height,o,s,a));let k=new Q0(R,I);this.xr=k,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b!==void 0&&(vt=b,this.setSize(mt,Et,!1))},this.getSize=function(b){return b.set(mt,Et)},this.setSize=function(b,D,W=!0){if(k.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=b,Et=D,n.width=Math.floor(b*vt),n.height=Math.floor(D*vt),W===!0&&(n.style.width=b+"px",n.style.height=D+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(mt*vt,Et*vt).floor()},this.setDrawingBufferSize=function(b,D,W){mt=b,Et=D,vt=W,n.width=Math.floor(b*W),n.height=Math.floor(D*W),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(M===pi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Z)},this.getViewport=function(b){return b.copy(ht)},this.setViewport=function(b,D,W,F){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,D,W,F),Mt.viewport(Z.copy(ht).multiplyScalar(Pe()).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,D,W,F){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,D,W,F),Mt.scissor(q.copy(qt).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){Mt.setScissorTest(se=b)},this.setOpaqueSort=function(b){Lt=b},this.setTransparentSort=function(b){Jt=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,W=!0){let F=0;if(b){let H=!1;if(V!==null){let bt=V.texture.format;H=g.has(bt)}if(H){let bt=V.texture.type,wt=h.has(bt),St=C.getClearColor(),At=C.getClearAlpha(),Dt=St.r,Xt=St.g,$t=St.b;wt?(m[0]=Dt,m[1]=Xt,m[2]=$t,m[3]=At,I.clearBufferuiv(I.COLOR,0,m)):(y[0]=Dt,y[1]=Xt,y[2]=$t,y[3]=At,I.clearBufferiv(I.COLOR,0,y))}else F|=I.COLOR_BUFFER_BIT}D&&(F|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){n.removeEventListener("webglcontextlost",st,!1),n.removeEventListener("webglcontextrestored",ft,!1),n.removeEventListener("webglcontextcreationerror",et,!1),C.dispose(),xt.dispose(),$.dispose(),Bt.dispose(),Ot.dispose(),w.dispose(),lt.dispose(),z.dispose(),_t.dispose(),X.dispose(),rt.dispose(),k.dispose(),k.removeEventListener("sessionstart",en),k.removeEventListener("sessionend",pl),Zi.stop()};function st(b){b.preventDefault(),P0("WebGLRenderer: Context Lost."),U=!0}function ft(){P0("WebGLRenderer: Context Restored."),U=!1;let b=Ut.autoReset,D=gt.enabled,W=gt.autoUpdate,F=gt.needsUpdate,H=gt.type;at(),Ut.autoReset=b,gt.enabled=D,gt.autoUpdate=W,gt.needsUpdate=F,gt.type=H}function et(b){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){let D=b.target;D.removeEventListener("dispose",Nt),Vt(D)}function Vt(b){Ae(b),Ot.remove(b)}function Ae(b){let D=Ot.get(b).programs;D!==void 0&&(D.forEach(function(W){rt.releaseProgram(W)}),b.isShaderMaterial&&rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,W,F,H,bt){D===null&&(D=Ue);let wt=H.isMesh&&H.matrixWorld.determinantAffine()<0,St=N1(b,D,W,F,H);Mt.setMaterial(F,wt);let At=W.index,Dt=1;if(F.wireframe===!0){if(At=z.getWireframeAttribute(W),At===void 0)return;Dt=2}let Xt=W.drawRange,$t=W.attributes.position,Rt=Xt.start*Dt,te=(Xt.start+Xt.count)*Dt;bt!==null&&(Rt=Math.max(Rt,bt.start*Dt),te=Math.min(te,(bt.start+bt.count)*Dt)),At!==null?(Rt=Math.max(Rt,0),te=Math.min(te,At.count)):$t!=null&&(Rt=Math.max(Rt,0),te=Math.min(te,$t.count));let Ze=te-Rt;if(Ze<0||Ze===1/0)return;_t.setup(H,F,St,W,At);let we,Se=Q;if(At!==null&&(we=S.get(At),Se=dt,Se.setIndex(we)),H.isMesh)F.wireframe===!0?(Mt.setLineWidth(F.wireframeLinewidth*Pe()),Se.setMode(I.LINES)):Se.setMode(I.TRIANGLES);else if(H.isLine){let En=F.linewidth;En===void 0&&(En=1),Mt.setLineWidth(En*Pe()),H.isLineSegments?Se.setMode(I.LINES):H.isLineLoop?Se.setMode(I.LINE_LOOP):Se.setMode(I.LINE_STRIP)}else H.isPoints?Se.setMode(I.POINTS):H.isSprite&&Se.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let En=H._multiDrawStarts,Ct=H._multiDrawCounts,On=H._multiDrawCount,ue=At?S.get(At).bytesPerElement:1,qa=Ot.get(F).currentProgram.getUniforms();for(let An=0;An<On;An++)qa.setValue(I,"_gl_DrawID",An),Se.render(En[An]/ue,Ct[An])}else if(H.isInstancedMesh)Se.renderInstances(Rt,Ze,H.count);else if(W.isInstancedBufferGeometry){let En=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,En);Se.renderInstances(Rt,Ze,Ct)}else Se.render(Rt,Ze)};function Tn(b,D,W,F){G!==null&&b.isNodeMaterial&&G.setObject(F,b),Le===!0&&nt.setState(b,W,!1),b.transparent===!0&&b.side===Ni&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,ml(b,D,F),b.side=Ga,b.needsUpdate=!0,ml(b,D,F),b.side=Ni):ml(b,D,F)}this.compile=function(b,D,W=null){W===null&&(W=b),G!==null&&G.renderStart(b,D,W),A=$.get(W),A.init(D),T.push(A),W.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,Le=nt.init(this.clippingPlanes,Te),Le===!0&&nt.setGlobalState(this.clippingPlanes,D),G!==null&&gt.render(A.state.shadowsArray,W,D);let F=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let bt=H.material;if(bt)if(Array.isArray(bt))for(let wt=0;wt<bt.length;wt++){let St=bt[wt];Tn(St,W,D,H),F.add(St)}else Tn(bt,W,D,H),F.add(bt)}),A=T.pop(),G!==null&&G.renderEnd(),F},this.compileAsync=function(b,D,W=null){let F=this.compile(b,D,W);return new Promise(H=>{function bt(){if(F.forEach(function(wt){let At=Ot.get(wt).currentProgram;(At===void 0||At.isReady())&&F.delete(wt)}),F.size===0){H(b);return}setTimeout(bt,10)}Gt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Wn=null;function Yi(b){Wn&&Wn(b)}function en(){Zi.stop()}function pl(){Zi.start()}let Zi=new r1;Zi.setAnimationLoop(Yi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(b){Wn=b,k.setAnimationLoop(b),b===null?Zi.stop():Zi.start()},k.addEventListener("sessionstart",en),k.addEventListener("sessionend",pl),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(b,D);let W=k.enabled===!0&&k.isPresenting===!0,F=L!==null&&(V===null||W)&&L.begin(R,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(D),D=k.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,V),A=$.get(b,T.length),A.init(D),A.state.textureUnits=Bt.getTextureUnits(),T.push(A),oe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ie.setFromArrayCamera(D):It.setFromProjectionMatrix(oe,Ai,D.reversedDepth),Te=this.localClippingEnabled,Le=nt.init(this.clippingPlanes,Te),E=xt.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,k.enabled===!0&&k.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&Ur(wt,D,-1/0,R.sortObjects)}Ur(b,D,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Lt,Jt),Ye=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ye&&C.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Le===!0&&nt.beginShadows();let H=A.state.shadowsArray;if(gt.render(H,b,D),Le===!0&&nt.endShadows(),(F&&L.hasRenderPass())===!1){let wt=E.opaque,St=E.transmissive;if(A.setupLights(),D.isArrayCamera){let At=D.cameras;if(St.length>0)for(let Dt=0,Xt=At.length;Dt<Xt;Dt++){let $t=At[Dt];Ks(wt,St,b,$t)}Ye&&C.render(b);for(let Dt=0,Xt=At.length;Dt<Xt;Dt++){let $t=At[Dt];Js(E,b,$t,$t.viewport)}}else St.length>0&&Ks(wt,St,b,D),Ye&&C.render(b),Js(E,b,D)}V!==null&&O===0&&(Bt.updateMultisampleRenderTarget(V),Bt.updateRenderTargetMipmap(V)),F&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),_t.resetDefaultState(),P=-1,K=null,T.pop(),T.length>0?(A=T[T.length-1],Bt.setTextureUnits(A.state.textureUnits),Le===!0&&nt.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,G!==null&&G.renderEnd()};function Ur(b,D,W,F){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let wt=D.isArrayCamera?Ie:It;if(!b.frustumCulled||b.intersectsFrustum(wt)){F&&Ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let St=lt.update(b),At=b.material;At.visible&&E.push(b,St,At,W,Ee.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let wt=D.isArrayCamera?Ie:It;if(!b.frustumCulled||b.intersectsFrustum(wt)){let St=lt.update(b),At=b.material;if(F&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ee.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ee.copy(St.boundingSphere.center)),Ee.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(At)){let Dt=St.groups;for(let Xt=0,$t=Dt.length;Xt<$t;Xt++){let Rt=Dt[Xt],te=At[Rt.materialIndex];te&&te.visible&&E.push(b,St,te,W,Ee.z,Rt,D)}}else At.visible&&E.push(b,St,At,W,Ee.z,null,D)}}}let bt=b.children;for(let wt=0,St=bt.length;wt<St;wt++)Ur(bt[wt],D,W,F)}function Js(b,D,W,F){let{opaque:H,transmissive:bt,transparent:wt}=b;A.setupLightsView(W),Le===!0&&nt.setGlobalState(R.clippingPlanes,W),F&&Mt.viewport(Z.copy(F)),H.length>0&&Di(H,D,W),bt.length>0&&Di(bt,D,W),wt.length>0&&Di(wt,D,W),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ks(b,D,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let Rt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new fi(1,1,{generateMipmaps:!0,type:Rt?Wi:pi,minFilter:qs,samples:Math.max(4,pe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let bt=A.state.transmissionRenderTarget[F.id],wt=F.viewport||Z;bt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),At=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(bt),R.getClearColor(B),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&C.render(W);let Xt=R.toneMapping;R.toneMapping=vs;let $t=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),Le===!0&&nt.setGlobalState(R.clippingPlanes,F),Di(b,W,F),Bt.updateMultisampleRenderTarget(bt),Bt.updateRenderTargetMipmap(bt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let te=0,Ze=D.length;te<Ze;te++){let we=D[te],{object:Se,geometry:En,material:Ct,group:On}=we;if(Ct.side===Ni&&Se.layers.test(F.layers)){let ue=Ct.side;Ct.side=kn,Ct.needsUpdate=!0,Or(Se,W,F,En,Ct,On),Ct.side=ue,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Bt.updateMultisampleRenderTarget(bt),Bt.updateRenderTargetMipmap(bt))}R.setRenderTarget(St,At,Dt),R.setClearColor(B,ut),$t!==void 0&&(F.viewport=$t),R.toneMapping=Xt}function Di(b,D,W){let F=D.isScene===!0?D.overrideMaterial:null;for(let H=0,bt=b.length;H<bt;H++){let wt=b[H],{object:St,geometry:At,group:Dt}=wt,Xt=wt.material;Xt.allowOverride===!0&&F!==null&&(Xt=F),St.layers.test(W.layers)&&Or(St,D,W,At,Xt,Dt)}}function Or(b,D,W,F,H,bt){G!==null&&H.isNodeMaterial&&G.setObject(b,H),b.onBeforeRender(R,D,W,F,H,bt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,D,W,F,b,bt),H.transparent===!0&&H.side===Ni&&H.forceSinglePass===!1?(H.side=kn,H.needsUpdate=!0,R.renderBufferDirect(W,D,F,H,b,bt),H.side=Ga,H.needsUpdate=!0,R.renderBufferDirect(W,D,F,H,b,bt),H.side=Ni):R.renderBufferDirect(W,D,F,H,b,bt),b.onAfterRender(R,D,W,F,H,bt)}function n_(b){let D=0;for(let W of b)W.texture!==null&&D++;return D}function ml(b,D,W){D.isScene!==!0&&(D=Ue);let F=Ot.get(b),H=A.state.lights,bt=A.state.shadowsArray,wt=H.state.version,St=rt.getParameters(b,H.state,bt,D,W,A.state.lightProbeGridArray),At=rt.getProgramCacheKey(St),Dt=F.programs;F.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;let Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;F.envMap=w.get(b.envMap||F.environment,Xt),F.envMapRotation=F.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Dt===void 0&&(b.addEventListener("dispose",Nt),Dt=new Map,F.programs=Dt,F.programVariants=new Map);let $t=Dt.get(At);if($t!==void 0){if(F.currentProgram===$t&&F.lightsStateVersion===wt)return s_(b,St),$t}else St.uniforms=rt.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,W,St),b.onBeforeCompile(St,R),$t=rt.acquireProgram(St,At),Dt.set(At,$t),F.uniforms=St.uniforms;let Rt=F.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=nt.uniform),s_(b,St),F.needsLights=L1(b),F.lightsStateVersion=wt,F.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.lightProbe.value=H.state.probe,Rt.sunLights.value=H.state.sun,Rt.sunLightShadows.value=H.state.sunShadow,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.sunShadowMatrix.value=H.state.sunShadowMatrix,Rt.sunShadowCascade.value=H.state.sunShadowCascade,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),F.numLightProbeGrids=n_(A.state.lightProbeGridArray),F.currentProgram=$t,F.uniformsList=null,$t}function C1(b,D,W,F,H){let bt=Ot.get(b),wt=bt.currentProgram.id+","+F+","+H,St=bt.programVariants.get(wt);return St===void 0?(St=ml(b,D,W),bt.programVariants.set(wt,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=F,bt.toneMapping=H),St}function i_(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=ul.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function s_(b,D){let W=Ot.get(b);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function N1(b,D,W,F,H){D.isScene!==!0&&(D=Ue),Bt.resetTextureUnits();let bt=D.fog,wt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,St=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ne.workingColorSpace,At=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Dt=w.get(F.envMap||wt,At),Xt=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Rt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,Ze=!!W.morphAttributes.color,we=vs;F.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(we=R.toneMapping);let Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,En=Se!==void 0?Se.length:0,Ct=Ot.get(F),On=A.state.lights;if(Le===!0&&(Te===!0||b!==K)){let He=b===K&&F.id===P;nt.setState(F,b,He)}let ue=!1,qa=!1;F.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==On.state.version||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==Dt||F.fog===!0&&Ct.fog!==bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==$t||Ct.morphTargets!==Rt||Ct.morphNormals!==te||Ct.morphColors!==Ze||Ct.morphTargetsCount!==En||Ct.numLightProbeGrids!==n_(A.state.lightProbeGridArray)?ue=!0:(Ct.outputColorSpace!==St||Ct.toneMapping!==we)&&(qa=!0):(ue=!0,Ct.__version=F.version);let An=Ct.currentProgram;(ue===!0||qa===!0)&&(An=qa===!0?C1(F,D,H,St,we):ml(F,D,H),G&&F.isNodeMaterial&&G.onUpdateProgram(F,An,Ct));let Qc=!1,Qs=!1,Ya=!1,ae=An.getUniforms(),mn=Ct.uniforms;if(Mt.useProgram(An.program)&&(Qc=!0,Qs=!0,Ya=!0),F.id!==P&&(P=F.id,Qs=!0),Qc||K!==b){Mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ae.setValue(I,"projectionMatrix",b.projectionMatrix),ae.setValue(I,"viewMatrix",b.matrixWorldInverse);let ln=ae.map.cameraPosition;ln!==void 0&&ln.setValue(I,tn.setFromMatrixPosition(b.matrixWorld)),pe.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ae.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Qs=!0,Ya=!0)}if(Ct.needsLights&&(On.state.sunShadowMap.length>0&&ae.setValue(I,"sunShadowMap",On.state.sunShadowMap,Bt),On.state.directionalShadowMap.length>0&&ae.setValue(I,"directionalShadowMap",On.state.directionalShadowMap,Bt),On.state.spotShadowMap.length>0&&ae.setValue(I,"spotShadowMap",On.state.spotShadowMap,Bt),On.state.pointShadowMap.length>0&&ae.setValue(I,"pointShadowMap",On.state.pointShadowMap,Bt)),H.isSkinnedMesh){ae.setOptional(I,H,"bindMatrix"),ae.setOptional(I,H,"bindMatrixInverse");let He=H.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ae.setValue(I,"boneTexture",He.boneTexture,Bt))}H.isBatchedMesh&&(ae.setOptional(I,H,"batchingTexture"),ae.setValue(I,"batchingTexture",H._matricesTexture,Bt),ae.setOptional(I,H,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",H._indirectTexture,Bt),ae.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",H._colorsTexture,Bt));let Li=W.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&it.update(H,W,An),(Qs||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,ae.setValue(I,"receiveShadow",H.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(mn.envMapIntensity.value=D.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=DN()),Qs){if(ae.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&D1(mn,Ya),bt&&F.fog===!0&&yt.refreshFogUniforms(mn,bt),yt.refreshMaterialUniforms(mn,F,vt,Et,A.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let He=x,ln=0;for(let Ss of A.state.lightProbeGridArray)Ss.texture!==null&&(He.textures[ln]=Ss.texture,He.min[ln]=Ss.boundingBox.min,He.max[ln]=Ss.boundingBox.max,He.resolution[ln]=Ss.resolution,ln++);for(let Ss in He)He[Ss].length=ln;mn.probesSH.value=He.textures,mn.probesMin.value=He.min,mn.probesMax.value=He.max,mn.probesResolution.value=He.resolution}ul.upload(I,i_(Ct),mn,Bt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ul.upload(I,i_(Ct),mn,Bt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ae.setValue(I,"center",H.center),ae.setValue(I,"modelViewMatrix",H.modelViewMatrix),ae.setValue(I,"normalMatrix",H.normalMatrix),ae.setValue(I,"modelMatrix",H.matrixWorld),F.uniformsGroups!==void 0){let He=F.uniformsGroups;for(let ln=0,Ss=He.length;ln<Ss;ln++){let r_=He[ln];X.update(r_,An),X.bind(r_,An)}}return An}function D1(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function L1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,D,W){let F=Ot.get(b);F.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ot.get(b.texture).__webglTexture=D,Ot.get(b.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let W=Ot.get(b);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,W=0){V=b,tt=D,O=W;let F=null,H=!1,bt=!1;if(b){let St=Ot.get(b);if(St.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(I.FRAMEBUFFER,St.__webglFramebuffer),Z.copy(b.viewport),q.copy(b.scissor),ct=b.scissorTest,Mt.viewport(Z),Mt.scissor(q),Mt.setScissorTest(ct),P=-1;return}else if(St.__webglFramebuffer===void 0)Bt.setupRenderTarget(b);else if(St.__hasExternalTextures)Bt.rebindTextures(b,Ot.get(b.texture).__webglTexture,Ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(St.__boundDepthTexture!==Xt){if(Xt!==null&&Ot.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(b)}}let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);let Dt=Ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?F=Dt[D][W]:F=Dt[D],H=!0):b.samples>0&&Bt.useMultisampledRTT(b)===!1?F=Ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[W]:F=Dt,Z.copy(b.viewport),q.copy(b.scissor),ct=b.scissorTest}else Z.copy(ht).multiplyScalar(vt).floor(),q.copy(qt).multiplyScalar(vt).floor(),ct=se;if(W!==0&&(F=j),Mt.bindFramebuffer(I.FRAMEBUFFER,F)&&Mt.drawBuffers(b,F),Mt.viewport(Z),Mt.scissor(q),Mt.setScissorTest(ct),H){let St=Ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,W)}else if(bt){let St=D;for(let At=0;At<b.textures.length;At++){let Dt=Ot.get(b.textures[At]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+At,Dt.__webglTexture,W,St)}}else if(b!==null&&W!==0){let St=Ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,W)}P=-1};function a_(b){let D=Ot.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=pe.textureFormatReadable(b.format),D.__typeReadable=pe.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,W,F,H,bt,wt,St=0){if(!(b&&b.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt],Array.isArray(At)&&(At=At[0])),At){Mt.bindFramebuffer(I.FRAMEBUFFER,At);try{let Dt=b.textures[St],Xt=Dt.format,$t=Dt.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St);let Rt=a_(Dt);if(Rt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-F&&W>=0&&W<=b.height-H&&I.readPixels(D,W,F,H,pt.convert(Xt),pt.convert($t),bt)}finally{let Dt=V!==null?Ot.get(V).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,D,W,F,H,bt,wt,St=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt],Array.isArray(At)&&(At=At[0])),At)if(D>=0&&D<=b.width-F&&W>=0&&W<=b.height-H){Mt.bindFramebuffer(I.FRAMEBUFFER,At);let Dt=b.textures[St],Xt=Dt.format,$t=Dt.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St);let Rt=a_(Dt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,bt.byteLength,I.STREAM_READ),I.readPixels(D,W,F,H,pt.convert(Xt),pt.convert($t),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ze=V!==null?Ot.get(V).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Ze);let we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lb(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,bt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(te),I.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,W=0){let F=Math.pow(2,-W),H=Math.floor(b.image.width*F),bt=Math.floor(b.image.height*F),wt=D!==null?D.x:0,St=D!==null?D.y:0;Bt.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,wt,St,H,bt),Mt.unbindTexture()},this.copyTextureToTexture=function(b,D,W=null,F=null,H=0,bt=0){let wt,St,At,Dt,Xt,$t,Rt,te,Ze,we=b.isCompressedTexture?b.mipmaps[bt]:b.image;if(W!==null)wt=W.max.x-W.min.x,St=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Xt=W.min.y,$t=W.isBox3?W.min.z:0;else{let ae=Math.pow(2,-H);wt=Math.floor(we.width*ae),St=Math.floor(we.height*ae),b.isDataArrayTexture?At=we.depth:b.isData3DTexture?At=Math.floor(we.depth*ae):At=1,Dt=0,Xt=0,$t=0}F!==null?(Rt=F.x,te=F.y,Ze=F.z):(Rt=0,te=0,Ze=0);let Se=pt.convert(D.format),En=pt.convert(D.type),Ct;D.isData3DTexture?(Bt.setTexture3D(D,0),Ct=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Bt.setTexture2DArray(D,0),Ct=I.TEXTURE_2D_ARRAY):(Bt.setTexture2D(D,0),Ct=I.TEXTURE_2D),Mt.activeTexture(I.TEXTURE0),Mt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),Mt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Mt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let On=Mt.getParameter(I.UNPACK_ROW_LENGTH),ue=Mt.getParameter(I.UNPACK_IMAGE_HEIGHT),qa=Mt.getParameter(I.UNPACK_SKIP_PIXELS),An=Mt.getParameter(I.UNPACK_SKIP_ROWS),Qc=Mt.getParameter(I.UNPACK_SKIP_IMAGES);Mt.pixelStorei(I.UNPACK_ROW_LENGTH,we.width),Mt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we.height),Mt.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),Mt.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),Mt.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);let Qs=b.isDataArrayTexture||b.isData3DTexture,Ya=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ae=Ot.get(b),mn=Ot.get(D),Li=Ot.get(ae.__renderTarget),He=Ot.get(mn.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Li.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ln=0;ln<At;ln++)Qs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.get(b).__webglTexture,H,$t+ln),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.get(D).__webglTexture,bt,Ze+ln)),I.blitFramebuffer(Dt,Xt,Dt+wt,Xt+St,Rt,te,Rt+wt,te+St,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ot.has(b)){let ae=Ot.get(b),mn=Ot.get(D);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,N),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,J);for(let Li=0;Li<At;Li++)Qs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.__webglTexture,H,$t+Li):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ae.__webglTexture,H),Ya?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,bt,Ze+Li):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,bt),H!==0?I.blitFramebuffer(Dt,Xt,Dt+wt,Xt+St,Rt,te,Rt+wt,te+St,I.COLOR_BUFFER_BIT,I.NEAREST):Ya?I.copyTexSubImage3D(Ct,bt,Rt,te,Ze+Li,Dt,Xt,wt,St):I.copyTexSubImage2D(Ct,bt,Rt,te,Dt,Xt,wt,St);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ya?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ct,bt,Rt,te,Ze,wt,St,At,Se,En,we.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,bt,Rt,te,Ze,wt,St,At,Se,we.data):I.texSubImage3D(Ct,bt,Rt,te,Ze,wt,St,At,Se,En,we):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,bt,Rt,te,wt,St,Se,En,we.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,bt,Rt,te,we.width,we.height,Se,we.data):I.texSubImage2D(I.TEXTURE_2D,bt,Rt,te,wt,St,Se,En,we);Mt.pixelStorei(I.UNPACK_ROW_LENGTH,On),Mt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue),Mt.pixelStorei(I.UNPACK_SKIP_PIXELS,qa),Mt.pixelStorei(I.UNPACK_SKIP_ROWS,An),Mt.pixelStorei(I.UNPACK_SKIP_IMAGES,Qc),bt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(Ct),Mt.unbindTexture()},this.initRenderTarget=function(b){Ot.get(b).__webglFramebuffer===void 0&&Bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Bt.setTextureCube(b,0):b.isData3DTexture?Bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Bt.setTexture2DArray(b,0):Bt.setTexture2D(b,0),Mt.unbindTexture()},this.resetState=function(){tt=0,O=0,V=null,Mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),n.unpackColorSpace=ne._getUnpackColorSpace()}};var de=Ki(Lr(),1),IN="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Outfit:wght@800&display=swap",ka="https://kedhar-components.pages.dev/cloth-works-gallery/",Xa="Kedhareswer builds identities and packaging with loud colour, playful characters and sharp type.",x1=[{src:ka+"project-01.webp",title:"Project 01",description:Xa,tags:["Brand identity","Lettering"]},{src:ka+"project-02.webp",title:"Project 02",description:Xa,tags:["Packaging","Brand identity"]},{src:ka+"project-03.webp",title:"Project 03",description:Xa,tags:["Packaging","Illustration"]},{src:ka+"project-04.webp",title:"Project 04",description:Xa,tags:["Poster","Illustration"]},{src:ka+"project-05.webp",title:"Project 05",description:Xa,tags:["Packaging","Character design"]},{src:ka+"project-06.webp",title:"Project 06",description:Xa,tags:["Merchandise","Brand identity"]},{src:ka+"project-07.webp",title:"Project 07",description:Xa,tags:["Packaging","Art direction"]},{src:ka+"project-08.webp",title:"Project 08",description:Xa,tags:["Poster","Lettering"]}],PN=[{label:"Home",href:"#"},{label:"Works",href:"#",active:!0},{label:"Contact",href:"mailto:kedhareswer.12110626@gmail.com"},{label:"Blog",href:"#"}],S1=.9,Ld=[-3,4,-2.5,5.5,-4,3,-5,2.5],M1=[.05,-.05,.09,-.07,.03,.08,-.06,.02];function b1(e,t){let n=e<640?e*.52:e*.18,i=t*.74*S1,s=Math.max(110,Math.min(n,i,360));return{cw:s,ch:s/S1,pitch:s*1.1}}function j0(e,t,n,i,s){let a=n*i,r=e*n-t+n*2;return s+(r%a+a)%a-n*2}function BN(e,t,n,i,s,a){let r=0,o=1/0;for(let l=0;l<n;l++){let c=Math.abs(j0(l,e,t,n,i)+s/2-a);c<o&&(o=c,r=l)}return r}function zN(e,t,n){return e<1?1:Math.max(1,Math.ceil((n+t*4)/(t*e)))}function FN(e,t,n,i,s){let a=i*i*(n-e)-2*i*t,r=t+a*s;return{pos:e+r*s,vel:r}}var Wa=16,fl=18;function HN(e,t){let n=Math.abs(e-.5)*2,i=Math.abs(t-.5)*2;return Math.min(1,.78*Math.pow(n,1.4)+.32*i*i)}var $0=class{n=(Wa+1)*(fl+1);off=new Float32Array(this.n*3);vel=new Float32Array(this.n*3);k=new Float32Array(this.n);e=new Float32Array(this.n);u=new Float32Array(this.n);v=new Float32Array(this.n);lap=new Float32Array(this.n*3);awake=1;constructor(){for(let t=0;t<=fl;t++)for(let n=0;n<=Wa;n++){let i=t*(Wa+1)+n,s=n/Wa,a=t/fl,r=HN(s,a);this.u[i]=s,this.v[i]=a,this.e[i]=r,this.k[i]=150*(1-.88*r)}}step(t,n){let{off:i,vel:s,lap:a,k:r,e:o,u:l,v:c}=this,f=Wa+1,p=Math.min(Math.abs(n.vx),4200),u=n.vx<0?-1:1;for(let g=0;g<=fl;g++)for(let h=0;h<=Wa;h++){let m=g*f+h;for(let y=0;y<3;y++){let x=0,E=0;h>0&&(x+=i[(m-1)*3+y],E++),h<Wa&&(x+=i[(m+1)*3+y],E++),g>0&&(x+=i[(m-f)*3+y],E++),g<fl&&(x+=i[(m+f)*3+y],E++),a[m*3+y]=x-E*i[m*3+y]}}let d=0,v=(n.w*.32)**2;for(let g=0;g<this.n;g++){let h=o[g],m=g*3,y=-r[g]*i[m]+560*a[m]-4.4*s[m],x=-r[g]*i[m+1]+560*a[m+1]-4.4*s[m+1],E=-r[g]*i[m+2]+560*a[m+2]-4.4*s[m+2];if(y+=(-1.3*n.vx-.12*n.ax)*h,x+=.35*p*h*Math.sin(l[g]*5.2+n.t*7+n.seed),E+=6.5*p*h*Math.sin(5.4*l[g]*u+2.2*c[g]-n.t*9.5+n.seed)*(n.w/260),E+=1.1*n.vx*(l[g]-.5)*2,n.hf>0){let A=(l[g]-.5)*n.w-n.hx,_=(.5-c[g])*n.h-n.hy,T=(A*A+_*_)/v;if(T<6){let L=Math.exp(-T)*(.35+h);y+=n.hvx*7.5*L,x+=n.hvy*7.5*L,E+=n.hf*L*Math.sin(Math.sqrt(T)*5-n.t*13)}}s[m]+=y*t,s[m+1]+=x*t,s[m+2]+=E*t,d+=s[m]**2+s[m+1]**2+s[m+2]**2}let M=n.w*.42;for(let g=0;g<this.n*3;g++){let h=i[g]+s[g]*t;h>M?(h=M,s[g]*=.5):h<-M&&(h=-M,s[g]*=.5),i[g]=h,d+=h*h*.5}this.awake=d/this.n}settle(){this.off.fill(0),this.vel.fill(0),this.awake=0}};function GN(e){e.vertexShader=`varying vec3 vFoldN;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFoldN = normalize(normalMatrix * normal);`),e.fragmentShader=`varying vec3 vFoldN;
`+e.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","vec3 fn = normalize(vFoldN) * (gl_FrontFacing ? 1.0 : -1.0);","vec3 fl = normalize(vec3(0.35, 0.55, 1.0));","float fs = clamp(0.3 + 0.7 * dot(fn, fl) / fl.z, 0.38, 1.12);","diffuseColor.rgb *= gl_FrontFacing ? fs : fs * 0.78;"].join(`
`))}function VN(e,t,n,i){let s;try{s=new Rd({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}e.dataset.renderer="webgl",s.setClearColor(0,0),s.outputColorSpace=Ln;let a=new Cc,r=new Hn(45,1,10,1e4),o=new Pc;o.setCrossOrigin("anonymous");let l=t.map(O=>{let V=o.load(O.src);return V.colorSpace=Ln,V.anisotropy=4,V}),c=[],f=1,p=1,u=24,d=200,v=222,M=220,g=0,h=0,m=0,y=0,x=!1,E=0,A=0,_={x:0,y:0,inside:!1,speed:0,vx:0,vy:0,lastX:0,lastY:0,lastT:0},T=-1,L=i.view==="gallery"?1:0,R=0,U=0,G=performance.now();function j(O){for(let V of c)a.remove(V.mesh),V.geo.dispose(),V.mat.dispose();c=[];for(let V=0;V<O;V++){let P=V%t.length,K=new Ar(1,1,Wa,fl),Z=new nl({map:l[P],side:Ni,transparent:!0});Z.onBeforeCompile=GN;let q=new Ci(K,Z);a.add(q),c.push({mesh:q,geo:K,mat:Z,cloth:new $0,tex:l[P],work:P,tilt:Ld[V%Ld.length],drop:M1[V%M1.length],opacity:L,appear:L,x:0,y:0,w:1,h:1})}}function N(){for(let O=0;O<c.length;O++){let V=c[O];V.w=d,V.h=v,V.x=j0(O,h,M,c.length,u)+d/2,V.y=g+V.drop*v}}function J(O){let V=O.geo.attributes.position,P=V.array,K=O.cloth.off;for(let Z=0;Z<O.cloth.n;Z++)P[Z*3]=(O.cloth.u[Z]-.5)*O.w+K[Z*3],P[Z*3+1]=(.5-O.cloth.v[Z])*O.h+K[Z*3+1],P[Z*3+2]=K[Z*3+2];V.needsUpdate=!0,O.geo.computeVertexNormals()}return e.cwgRects=()=>{let O=r.position.z,V=[];for(let P of c){if(!P.mesh.visible)continue;let K=P.mesh.rotation.z,Z=P.geo.attributes.position.array,q=1/0,ct=-1/0,B=1/0,ut=-1/0;for(let Et=0;Et<Z.length;Et+=3){let vt=Z[Et]*Math.cos(K)-Z[Et+1]*Math.sin(K)+P.mesh.position.x,Lt=Z[Et]*Math.sin(K)+Z[Et+1]*Math.cos(K)+P.mesh.position.y,Jt=O/(O-Z[Et+2]),ht=f/2+vt*Jt,qt=p/2-Lt*Jt;q=Math.min(q,ht),ct=Math.max(ct,ht),B=Math.min(B,qt),ut=Math.max(ut,qt)}let mt=0;for(let Et=2;Et<P.cloth.off.length;Et+=3)mt=Math.max(mt,Math.abs(P.cloth.off[Et]));V.push([q,B,ct,ut,P.opacity,mt])}return V},{resize(O,V,P,K){f=Math.max(1,O),p=Math.max(1,V),s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setSize(f,p,!1),r.aspect=f/p,r.position.set(0,0,p/2/Math.tan(22.5*Math.PI/180)),r.far=r.position.z*4,r.updateProjectionMatrix();let Z=P?P.top-K.top:p*.3,q=P?P.height:p*.5;g=Z+q/2,u=parseFloat(getComputedStyle(e.parentElement).getPropertyValue("--cwg-gutter"))||24;let ct=b1(f,q);d=ct.cw,v=ct.ch,M=ct.pitch;let B=t.length*zN(t.length,M,f);B!==c.length&&j(B),N();for(let ut of c)J(ut)},setView(O){O!==i.view&&(i.view=O,R=O==="gallery"?U+(i.reduced?0:.24):1/0)},setReduced(O){if(i.reduced=O,O)for(let V of c)V.cloth.settle()},pointer(O,V,P){let K=performance.now(),Z=Math.max(8,K-_.lastT)/1e3;if(_.inside&&P){let q=Math.hypot(O-_.lastX,V-_.lastY)/Z;_.speed=Math.max(_.speed,Math.min(q,2600));let ct=q>2600?2600/q:1;_.vx=(O-_.lastX)/Z*ct,_.vy=(V-_.lastY)/Z*ct}_.x=O,_.y=V,_.inside=P,_.lastX=O,_.lastY=V,_.lastT=K},drag(O){x=!0,y-=O},release(O){x=!1,y-=O*.32},nudge(O){y+=O},goTo(O){let V=1/0;for(let P=0;P<c.length;P++){if(c[P].work!==O)continue;let K=j0(P,h,M,c.length,u)+d/2-f/2;Math.abs(K)<Math.abs(V)&&(V=K)}if(isFinite(V)){y=h+V,h=y,m=0;for(let P of c)P.cloth.settle()}},step(){let O=performance.now(),V=Math.min(.05,(O-G)/1e3);G=O,U+=V;let P=i.reduced,K=P?40:x?26:6.5,Z=Math.max(1,Math.ceil(V/(1/120))),q=V/Z,ct=m;for(let Jt=0;Jt<Z;Jt++){let ht=FN(h,m,y,K,q);h=ht.pos,m=ht.vel}let B=-m;E+=(B-E)*Math.min(1,V*14);let ut=V>0?-(m-ct)/V:0;A+=(ut-A)*Math.min(1,V*10),_.speed*=Math.exp(-V*7),_.vx*=Math.exp(-V*7),_.vy*=Math.exp(-V*7),N();let mt=i.view==="gallery"&&U>=R?1:0;mt===0?L=Math.max(0,L-V/(P?.01:.15)):L=Math.min(1,L+V/(P?.01:.6));let Et=BN(h,M,c.length,u,d,f/2),vt=c.length?c[Et].work:0;vt!==T&&(T=vt,n(vt));let Lt=0;for(let Jt=0;Jt<c.length;Jt++){let ht=c[Jt],qt=ht.x+d>-d&&ht.x-d<f+d,se=Math.max(0,Math.min(1,(ht.x-u)/Math.max(1,f))),It=mt,Ie=It===1?Math.max(0,Math.min(1,L*1.6-se*.6)):Math.min(ht.appear,L);ht.appear=P?It:Ie;let Le=1-Math.pow(1-ht.appear,3);if(ht.opacity=Le,!P&&qt&&ht.appear>.01){let Te=0,oe=0,tn=0,Ee=0,Ue=0;if(_.inside&&_.speed>20&&i.view==="gallery"){let Pe=_.x-ht.x,I=_.y-ht.y,Be=ht.tilt*Math.PI/180,Gt=Pe,pe=-I;oe=Gt*Math.cos(Be)-pe*Math.sin(Be),tn=Gt*Math.sin(Be)+pe*Math.cos(Be),Math.abs(oe)<ht.w*.75&&Math.abs(tn)<ht.h*.75&&(Te=_.speed*26,Ee=_.vx*Math.cos(Be)+_.vy*Math.sin(Be),Ue=_.vx*Math.sin(Be)-_.vy*Math.cos(Be))}if(Math.abs(E)>4||Math.abs(A)>40||Te>0||ht.cloth.awake>.02)for(let Pe=0;Pe<Z;Pe++)ht.cloth.step(q,{w:ht.w,h:ht.h,vx:E,ax:A,t:U,seed:Jt*1.7,hx:oe,hy:tn,hf:Te,hvx:Ee,hvy:Ue});else ht.cloth.awake>0&&ht.cloth.settle()}if(J(ht),ht.mesh.position.set(ht.x-f/2,p/2-ht.y+(1-Le)*ht.h*.12,0),ht.mesh.rotation.z=-ht.tilt*Math.PI/180,ht.mat.opacity=ht.opacity,ht.mesh.visible=qt&&ht.opacity>.003,ht.mesh.visible)for(let Te=2;Te<ht.cloth.off.length;Te+=3)Lt=Math.max(Lt,Math.abs(ht.cloth.off[Te]))}e.dataset.fold=Lt.toFixed(2),e.dataset.active=String(T),s.render(a,r)},dispose(){for(let O of c)O.geo.dispose(),O.mat.dispose();for(let O of l)O.dispose();s.dispose(),e.isConnected||s.forceContextLoss(),delete e.cwgRects}}}var kN=[".cwg-root{position:relative;width:100%;overflow:hidden;background:var(--color-background);color:var(--color-foreground);font-family:Inter,ui-sans-serif,system-ui,sans-serif;--cwg-gutter:clamp(16px,3.3cqw,48px);container-type:inline-size;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;isolation:isolate}",".cwg-root img{max-width:none}",".cwg-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0;pointer-events:none}",".cwg-head{grid-row:1;position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px var(--cwg-gutter) 0}",".cwg-links{display:flex;flex-wrap:wrap;gap:6px}",".cwg-pill{display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 14px;border-radius:999px;font-size:12px;font-weight:500;line-height:1;text-decoration:none;color:var(--color-foreground);background:color-mix(in oklab,var(--color-foreground) 7%,transparent);border:1px solid color-mix(in oklab,var(--color-foreground) 8%,transparent);transition:background .2s}",".cwg-pill:hover{background:color-mix(in oklab,var(--color-foreground) 13%,transparent)}",".cwg-pill[data-active='true']{background:color-mix(in oklab,var(--color-foreground) 16%,transparent)}",".cwg-dark{background:var(--color-foreground);color:var(--color-background);border-color:var(--color-foreground)}",".cwg-dark:hover{background:color-mix(in oklab,var(--color-foreground) 82%,var(--color-background))}",".cwg-title{grid-row:2;grid-column:1;align-self:start;position:relative;z-index:2;margin:0;padding:clamp(20px,4.5cqw,56px) var(--cwg-gutter) 0;font-family:Outfit,Inter,ui-sans-serif,system-ui,sans-serif;font-weight:800;text-transform:uppercase;font-size:clamp(34px,4.6cqw,84px);line-height:.95;letter-spacing:-.01em;max-width:min(11ch,100%);box-sizing:content-box;transition:opacity .25s}",".cwg-band{grid-row:3;grid-column:1;position:relative;z-index:1;min-height:0;touch-action:pan-y;cursor:grab;outline:none}",".cwg-band[data-drag='true']{cursor:grabbing}",".cwg-band:focus-visible{box-shadow:inset 0 0 0 2px var(--color-foreground)}",".cwg-index{grid-row:2/4;grid-column:1;container-type:size;position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,66fr) minmax(0,34fr);gap:clamp(16px,3cqw,48px);padding:clamp(12px,2cqw,28px) var(--cwg-gutter) 0;min-height:0;align-items:end}",".cwg-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,.8cqw,12px);align-self:start;width:min(100%,calc(180cqh - 48px))}",".cwg-tile{all:unset;box-sizing:border-box;cursor:pointer;display:block;position:relative;aspect-ratio:9/10;overflow:hidden;background:color-mix(in oklab,var(--color-foreground) 6%,transparent);opacity:0;transform:translateY(14px);transition:opacity .18s ease,transform .2s ease}",".cwg-tile img{display:block;width:100%;height:100%;object-fit:cover;max-width:none;transition:filter .3s}",".cwg-tile:focus-visible{outline:2px solid var(--color-foreground);outline-offset:2px}",".cwg-info{align-self:end;padding-bottom:4px;opacity:0;transition:opacity .35s ease}",".cwg-info-title{margin:0 0 14px;font-family:Outfit,Inter,ui-sans-serif,system-ui,sans-serif;font-weight:800;text-transform:uppercase;font-size:clamp(30px,3.6cqw,64px);line-height:.95;letter-spacing:-.01em}",".cwg-desc{margin:0;font-size:12px;line-height:1.5;color:var(--color-muted-foreground);max-width:34ch}",".cwg-tags{margin:10px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--color-muted-foreground)}",".cwg-foot{grid-row:4;position:relative;z-index:2;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:16px;padding:12px var(--cwg-gutter) 18px}",".cwg-about{grid-column:3;justify-self:end;width:min(100%,300px);transition:opacity .3s}",".cwg-toggle{grid-column:2;grid-row:1;height:32px;padding:0 18px;font:inherit;font-size:12px;font-weight:500;cursor:pointer}",".cwg-root[data-view='index'] .cwg-tile{opacity:1;transform:none;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.8,.2,1)}",".cwg-root[data-view='index'] .cwg-info{opacity:1;transition-delay:.16s}",".cwg-root[data-view='index'] .cwg-about,.cwg-root[data-view='index'] .cwg-title{opacity:0}",".cwg-root[data-view='index'] .cwg-band{visibility:hidden}",".cwg-root[data-view='gallery'] .cwg-index{visibility:hidden;transition:visibility 0s .22s}",".cwg-root[data-view='gallery'] .cwg-tile{transition-delay:0s !important}",".cwg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}","@container (max-width:639px){.cwg-index{grid-template-columns:1fr;grid-template-rows:auto auto;align-items:start;align-content:center;row-gap:16px}.cwg-grid{align-self:start;width:min(100%,calc(180cqh - 430px))}.cwg-info-title{font-size:clamp(26px,8cqw,40px);margin-bottom:8px}.cwg-foot{grid-template-columns:1fr;justify-items:center}.cwg-about{grid-column:1;grid-row:1;justify-self:stretch;width:auto}.cwg-toggle{grid-column:1;grid-row:2}.cwg-links .cwg-pill:nth-child(n+3){display:none}}","@media (prefers-reduced-motion:reduce){.cwg-tile,.cwg-info,.cwg-about,.cwg-title{transition:none !important}}"].join("");function t_({height:e="100svh",works:t=x1,links:n=PN,cta:i={label:"Resume",href:"mailto:kedhareswer.12110626@gmail.com"},defaultView:s="gallery",autoPlay:a=!1,fontHref:r=IN,className:o}){let l=$e.useRef(null),c=$e.useRef(null),f=$e.useRef(null),p=$e.useRef(null),[u,d]=$e.useState(s),[v,M]=$e.useState(0),[g,h]=$e.useState(null),[m,y]=$e.useState(!1),[x,E]=$e.useState(!0),A=$e.useRef(!1),_=$e.useRef(!1),T=$e.useRef(u);T.current=u;let L=t.length?t:x1,R=u==="index"&&g!==null?g:v,U=L[R%L.length];$e.useEffect(()=>{let q=c.current,ct=l.current;if(!q||!ct)return;let B=window.matchMedia("(prefers-reduced-motion: reduce)"),ut={view:T.current,reduced:B.matches},mt=VN(q,L,M,ut);if(!mt){E(!1),q.dataset.renderer="fallback";return}E(!0),p.current=mt;let Et=()=>{let It=ct.getBoundingClientRect(),Ie=f.current?f.current.getBoundingClientRect():null;mt.resize(It.width,It.height,Ie,It)};Et();let vt=new ResizeObserver(Et);vt.observe(ct);let Lt=()=>mt.setReduced(B.matches);B.addEventListener("change",Lt);let Jt=0,ht=!0,qt=new IntersectionObserver(It=>{ht=It[0]?It[0].isIntersecting:!0});qt.observe(ct);let se=()=>{Jt=requestAnimationFrame(se),ht&&!document.hidden&&mt.step(0)};return Jt=requestAnimationFrame(se),()=>{cancelAnimationFrame(Jt),vt.disconnect(),qt.disconnect(),B.removeEventListener("change",Lt),mt.dispose(),p.current=null}},[L]),$e.useEffect(()=>{p.current?.setView(u)},[u]),$e.useEffect(()=>{if(!a)return;let q=0,ct=window.setInterval(()=>{let B=p.current,ut=f.current;if(!B||!ut||A.current||_.current||T.current!=="gallery")return;let mt=ut.getBoundingClientRect().width<640?.52:.18;q++,B.nudge(ut.getBoundingClientRect().width*mt*1.1*(q%3===0?2:1))},2600);return()=>window.clearInterval(ct)},[a]);let G=()=>{A.current=!0},j=$e.useRef({on:!1,id:-1,x:0,t:0,vx:0}),N=q=>{let ct=l.current?l.current.getBoundingClientRect():{left:0,top:0};return{x:q.clientX-ct.left,y:q.clientY-ct.top}},J=q=>{q.button===0&&(G(),j.current={on:!0,id:q.pointerId,x:q.clientX,t:performance.now(),vx:0},q.currentTarget.setPointerCapture(q.pointerId),y(!0))},tt=q=>{q.pointerType==="mouse"&&(_.current=!0);let ct=N(q);p.current?.pointer(ct.x,ct.y,!0);let B=j.current;if(!B.on||B.id!==q.pointerId)return;let ut=performance.now(),mt=q.clientX-B.x,Et=Math.max(1,ut-B.t)/1e3;B.vx=B.vx*.6+mt/Et*.4,B.x=q.clientX,B.t=ut,p.current?.drag(mt)},O=q=>{let ct=j.current;if(!ct.on||ct.id!==q.pointerId)return;ct.on=!1;let B=performance.now()-ct.t>90;p.current?.release(B?0:Math.max(-3e3,Math.min(3e3,ct.vx))),q.currentTarget.hasPointerCapture(q.pointerId)&&q.currentTarget.releasePointerCapture(q.pointerId),y(!1)},V=q=>{_.current=!1;let ct=N(q);p.current?.pointer(ct.x,ct.y,!1)};$e.useEffect(()=>{let q=f.current;if(!q)return;let ct=B=>{let ut=Math.abs(B.deltaX)>Math.abs(B.deltaY)?B.deltaX:B.deltaY;!ut||T.current!=="gallery"||(B.preventDefault(),G(),p.current?.nudge(ut*(B.deltaMode===1?32:1)*1.2))};return q.addEventListener("wheel",ct,{passive:!1}),()=>q.removeEventListener("wheel",ct)},[]);let P=q=>{if(q.key!=="ArrowRight"&&q.key!=="ArrowLeft")return;q.preventDefault(),G();let ct=f.current?f.current.getBoundingClientRect().width:1e3,B=b1(ct,f.current?f.current.getBoundingClientRect().height:500).pitch;p.current?.nudge(q.key==="ArrowRight"?B:-B)},K=()=>{G(),h(null),d(q=>q==="gallery"?"index":"gallery")},Z=q=>{G(),h(null),p.current?.goTo(q),d("gallery")};return(0,de.jsxs)("section",{ref:l,className:"cwg-root"+(o?" "+o:""),style:{height:e,width:"100%"},"data-view":u,"aria-label":"Selected work",children:[r?(0,de.jsx)("link",{rel:"stylesheet",href:r}):null,(0,de.jsx)("style",{children:kN}),(0,de.jsx)("canvas",{ref:c,className:"cwg-canvas","aria-hidden":"true"}),(0,de.jsxs)("header",{className:"cwg-head",children:[(0,de.jsx)("nav",{className:"cwg-links","aria-label":"Site",children:n.map(q=>(0,de.jsx)("a",{className:"cwg-pill",href:q.href,"data-active":q.active?"true":"false",children:q.label},q.label))}),i?(0,de.jsx)("a",{className:"cwg-pill cwg-dark",href:i.href,children:i.label}):null]}),(0,de.jsx)("h2",{className:"cwg-title","aria-live":"polite",children:U.title}),(0,de.jsxs)("div",{ref:f,className:"cwg-band","data-drag":m?"true":"false",role:"region","aria-roledescription":"carousel","aria-label":"Projects. Drag, scroll or use the arrow keys.",tabIndex:0,onPointerDown:J,onPointerMove:tt,onPointerUp:O,onPointerCancel:O,onPointerLeave:V,onKeyDown:P,children:[(0,de.jsx)("ul",{className:"cwg-sr",children:L.map((q,ct)=>(0,de.jsx)("li",{children:q.title},ct))}),x?null:(0,de.jsx)("div",{style:{display:"flex",gap:16,height:"100%",alignItems:"center",padding:"0 var(--cwg-gutter)",overflow:"hidden"},children:L.map((q,ct)=>(0,de.jsx)("img",{src:q.src,alt:"",width:540,height:600,style:{height:"70%",width:"auto",maxWidth:"none",transform:"rotate("+Ld[ct%Ld.length]+"deg)"}},ct))})]}),(0,de.jsxs)("div",{className:"cwg-index","aria-hidden":u!=="index",children:[(0,de.jsx)("div",{className:"cwg-grid",children:L.map((q,ct)=>(0,de.jsx)("button",{type:"button",className:"cwg-tile","data-on":g===ct?"true":"false",tabIndex:u==="index"?0:-1,style:{transitionDelay:u==="index"?180+ct*45+"ms":"0ms"},onPointerEnter:()=>h(ct),onFocus:()=>h(ct),onClick:()=>Z(ct),"aria-label":"Open "+q.title,children:(0,de.jsx)("img",{src:q.src,alt:"",width:540,height:600,loading:"lazy",style:{maxWidth:"none"}})},ct))}),(0,de.jsxs)("div",{className:"cwg-info",children:[(0,de.jsx)("p",{className:"cwg-info-title",children:U.title}),U.description?(0,de.jsx)("p",{className:"cwg-desc",children:U.description}):null,U.tags?.length?(0,de.jsx)("ul",{className:"cwg-tags",children:U.tags.map(q=>(0,de.jsx)("li",{children:q},q))}):null]})]}),(0,de.jsxs)("footer",{className:"cwg-foot",children:[(0,de.jsxs)("div",{className:"cwg-about",children:[U.description?(0,de.jsx)("p",{className:"cwg-desc",children:U.description}):null,U.tags?.length?(0,de.jsx)("ul",{className:"cwg-tags",children:U.tags.map(q=>(0,de.jsx)("li",{children:q},q))}):null]}),(0,de.jsx)("button",{type:"button",className:"cwg-pill cwg-dark cwg-toggle",onClick:K,"aria-pressed":u==="index",children:u==="gallery"?"Index":"Gallery"})]})]})}var dl=Ki(Br(),1),E1=Ki(Lr(),1),jt=56,bn=40,XN=`#version 300 es
in vec2 aPos;
in vec2 aUv;
in vec3 aNormal;
in float aLift;
uniform vec2 uRes;
out vec2 vUv;
out vec3 vNormal;
out float vLift;
void main(){vUv=aUv;vNormal=aNormal;vLift=aLift;gl_Position=vec4(aPos/uRes*2.0-1.0,0.0,1.0);gl_Position.y=-gl_Position.y;}`,WN=`#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vNormal;
in float vLift;
uniform sampler2D uImage;
uniform vec2 uSize;
uniform vec2 uSheet;
uniform float uSheen;
uniform float uShadow;
out vec4 outColor;
void main(){
 float sa=uSheet.x/uSheet.y,ia=uSize.x/max(uSize.y,1.0);
 vec2 s=sa>ia?vec2(1.0,ia/sa):vec2(sa/ia,1.0);
 vec3 col=texture(uImage,(vUv-0.5)*s+0.5).rgb;
 if(uShadow>0.5){outColor=vec4(0.0,0.0,0.0,0.22*clamp(vLift/60.0,0.0,1.0)+0.08);return;}
 vec3 n=normalize(vNormal),l=normalize(vec3(-0.45,-0.55,0.7));
 float flat_=l.z,diffuse=max(0.0,dot(n,l));
 float shade=clamp(0.74+0.3*diffuse/flat_,0.5,1.18);
 vec3 h=normalize(l+vec3(0.0,0.0,1.0));
 float spec=pow(max(0.0,dot(n,h)),18.0),base=pow(h.z,18.0);
 float sheen=max(0.0,spec-base*0.98)*1.3+pow(1.0-n.z,3.0)*0.3;
 vec3 c=col*shade+vec3(1.0,0.97,0.93)*sheen*uSheen;
 outColor=vec4(c,1.0);
}`;function T1({src:e,alt:t,gather:n=.6,sheen:i=.8,className:s=""}){let a=(0,dl.useRef)(null),r=(0,dl.useRef)({gather:n,sheen:i});return(0,dl.useEffect)(()=>{r.current={gather:n,sheen:i}}),(0,dl.useEffect)(()=>{let o=a.current,l=o.getContext("webgl2",{antialias:!0,premultipliedAlpha:!1});if(!l){o.dataset.renderer="fallback";return}o.dataset.ready="false";let c=matchMedia("(prefers-reduced-motion: reduce)"),f=c.matches,p=[],u=(X,at)=>{let k=l.createShader(X);return l.shaderSource(k,at),l.compileShader(k),l.getShaderParameter(k,l.COMPILE_STATUS)?(p.push(k),k):(l.deleteShader(k),null)},d=u(l.VERTEX_SHADER,XN),v=u(l.FRAGMENT_SHADER,WN),M=l.createProgram();if(!d||!v){p.forEach(X=>l.deleteShader(X)),l.deleteProgram(M),o.dataset.renderer="fallback";return}if(l.attachShader(M,d),l.attachShader(M,v),l.linkProgram(M),!l.getProgramParameter(M,l.LINK_STATUS)){p.forEach(X=>l.deleteShader(X)),l.deleteProgram(M),o.dataset.renderer="fallback";return}l.useProgram(M),o.dataset.renderer="webgl2";let g=new Map,h=X=>(g.has(X)||g.set(X,l.getUniformLocation(M,X)),g.get(X));l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA);let m=jt*bn,y=new Float32Array(m),x=new Float32Array(m),E=new Float32Array(m),A=new Float32Array(m),_=new Float32Array(m),T=new Float32Array(m),L=new Float32Array(m),R=new Float32Array(m),U=new Float32Array(m),G=new Float32Array(m),j=new Float32Array(m),N=[],J=[];for(let X=0;X<bn;X++)for(let at=0;at<jt;at++){let k=X*jt+at,st=ft=>{N.push(k),J.push(ft)};at<jt-1&&st(k+1),X<bn-1&&st(k+jt),at<jt-1&&X<bn-1&&st(k+jt+1),at>0&&X<bn-1&&st(k+jt-1)}let tt=Int32Array.from(N),O=Int32Array.from(J),V=new Float32Array(tt.length),P=[],K=[];for(let X=0;X<bn;X++)for(let at=0;at<jt;at++){let k=X*jt+at;at<jt-2&&(P.push(k),K.push(k+2)),X<bn-2&&(P.push(k),K.push(k+jt*2))}let Z=Int32Array.from(P),q=Int32Array.from(K),ct=new Float32Array(Z.length),B=new Float32Array(m*2),ut=new Float32Array(m*2),mt=new Float32Array(m*3),Et=new Float32Array(m),vt=new Float32Array(m*2);for(let X=0;X<bn;X++)for(let at=0;at<jt;at++)vt[(X*jt+at)*2]=at/(jt-1),vt[(X*jt+at)*2+1]=X/(bn-1);let Lt=[];for(let X=0;X<bn-1;X++)for(let at=0;at<jt-1;at++){let k=X*jt+at;Lt.push(k,k+1,k+jt,k+1,k+jt+1,k+jt)}let Jt=l.createVertexArray();l.bindVertexArray(Jt);let ht=(X,at,k,st)=>{let ft=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,ft),l.bufferData(l.ARRAY_BUFFER,at,st);let et=l.getAttribLocation(M,X);return l.enableVertexAttribArray(et),l.vertexAttribPointer(et,k,l.FLOAT,!1,0,0),ft},qt=ht("aPos",B,2,l.DYNAMIC_DRAW),se=ht("aUv",vt,2,l.STATIC_DRAW),It=ht("aNormal",mt,3,l.DYNAMIC_DRAW),Ie=ht("aLift",Et,1,l.DYNAMIC_DRAW),Le=l.createBuffer();l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,Le),l.bufferData(l.ELEMENT_ARRAY_BUFFER,new Uint16Array(Lt),l.STATIC_DRAW);let Te=l.createTexture(),oe={w:1,h:1},tn=!1,Ee=!1,Ue=new Image;Ue.crossOrigin="anonymous",Ue.onload=()=>{Ee||(l.bindTexture(l.TEXTURE_2D,Te),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,Ue),l.generateMipmap(l.TEXTURE_2D),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),oe.w=Ue.naturalWidth,oe.h=Ue.naturalHeight,tn=!0,o.style.backgroundImage="none",o.dataset.ready="true",dt())},Ue.onerror=()=>{o.dataset.renderer="fallback"},Ue.src=e;let Ye=0,Pe=0,I=1,Be=!1,Gt={x:0,y:0,w:0,h:0},pe=()=>{if(o.clientWidth===Ye&&o.clientHeight===Pe)return;Ye=o.clientWidth,Pe=o.clientHeight,I=Math.min(2,window.devicePixelRatio||1),o.width=Math.max(1,Math.round(Ye*I)),o.height=Math.max(1,Math.round(Pe*I)),l.viewport(0,0,o.width,o.height);let X=Math.min(Ye,Pe)*.1;Gt={x:X,y:X,w:Ye-X*2,h:Pe-X*2};for(let at=0;at<bn;at++)for(let k=0;k<jt;k++){let st=at*jt+k;L[st]=Gt.x+k/(jt-1)*Gt.w,R[st]=Gt.y+at/(bn-1)*Gt.h,y[st]=A[st]=L[st],x[st]=_[st]=R[st],E[st]=T[st]=0}for(let at=0;at<tt.length;at++)V[at]=Math.hypot(L[tt[at]]-L[O[at]],R[tt[at]]-R[O[at]]);for(let at=0;at<Z.length;at++)ct[at]=Math.hypot(L[Z[at]]-L[q[at]],R[Z[at]]-R[q[at]]);yt(),tn&&dt()};pe();let Mt=new ResizeObserver(pe);Mt.observe(o);let Ut={on:!1,x:0,y:0,sx:0,sy:0,cx:0,cy:0,lift:0},Ot=X=>{if(X.button!==0||f)return;let at=o.getBoundingClientRect(),k=X.clientX-at.left,st=X.clientY-at.top;if(k<Gt.x-20||k>Gt.x+Gt.w+20||st<Gt.y-20||st>Gt.y+Gt.h+20)return;try{o.setPointerCapture(X.pointerId)}catch{}Ut.on=!0,Ut.x=Ut.cx=Ut.sx=k,Ut.y=Ut.cy=Ut.sy=st,dt();let ft=Math.min(Gt.w,Gt.h)*(.12+r.current.gather*.22);for(let et=0;et<m;et++){let Nt=Math.hypot(y[et]-k,x[et]-st);U[et]=Nt<ft?Math.exp(-((Nt/ft)**2)*3.2)*(1-Nt/ft)**.5:0;let Vt=et%jt,Ae=et/jt|0,Tn=Math.min(Vt,Ae,jt-1-Vt,bn-1-Ae);U[et]*=Math.min(1,(Tn+.5)/5),G[et]=y[et]-k,j[et]=x[et]-st}},Bt=X=>{if(!Ut.on)return;let at=o.getBoundingClientRect(),k=X.clientX-at.left-Ut.sx,st=X.clientY-at.top-Ut.sy,ft=Math.hypot(k,st)||1,et=Math.min(Gt.w,Gt.h)*.22,Nt=et/(et+ft);Ut.x=Ut.sx+k*Nt*1.6,Ut.y=Ut.sy+st*Nt*1.6},w=()=>{Ut.on=!1,U.fill(0)};o.addEventListener("pointerdown",Ot),o.addEventListener("pointermove",Bt),o.addEventListener("pointerup",w),o.addEventListener("pointercancel",w),o.addEventListener("lostpointercapture",w);let S=0,z=X=>{S+=X;let at=900*Math.min(1,.32+S*.45);Ut.lift+=((Ut.on?1:0)-Ut.lift)*(1-Math.exp(-X*(Ut.on?5:8))),Ut.cx+=(Ut.x-Ut.cx)*(1-Math.exp(-X*14)),Ut.cy+=(Ut.y-Ut.cy)*(1-Math.exp(-X*14));let k=1-Ut.lift*.38,st=X*X;for(let ft=0;ft<m;ft++){let et=(y[ft]-A[ft])*.96,Nt=(x[ft]-_[ft])*.96,Vt=(E[ft]-T[ft])*.96;A[ft]=y[ft],_[ft]=x[ft],T[ft]=E[ft];let Ae=Ut.on?1.4:3.2;y[ft]+=et+(L[ft]-y[ft])*Ae*st*10,x[ft]+=Nt+(R[ft]-x[ft])*Ae*st*10,E[ft]+=Vt-at*st-E[ft]*6*st,E[ft]+=(Math.random()-.5)*.02}for(let ft=0;ft<6;ft++){for(let et=0;et<Z.length;et++){let Nt=Z[et],Vt=q[et],Ae=y[Vt]-y[Nt],Tn=x[Vt]-x[Nt],Wn=E[Vt]-E[Nt],Yi=Math.hypot(Ae,Tn,Wn)||1,en=(Yi-ct[et])/Yi*.2;y[Nt]+=Ae*en,x[Nt]+=Tn*en,E[Nt]+=Wn*en,y[Vt]-=Ae*en,x[Vt]-=Tn*en,E[Vt]-=Wn*en}for(let et=0;et<tt.length;et++){let Nt=tt[et],Vt=O[et],Ae=y[Vt]-y[Nt],Tn=x[Vt]-x[Nt],Wn=E[Vt]-E[Nt],Yi=Math.hypot(Ae,Tn,Wn)||1,en=(Yi-V[et])/Yi*.5;y[Nt]+=Ae*en,x[Nt]+=Tn*en,E[Nt]+=Wn*en,y[Vt]-=Ae*en,x[Vt]-=Tn*en,E[Vt]-=Wn*en}if(Ut.lift>.001&&Ut.on)for(let et=0;et<m;et++){let Nt=U[et];if(!Nt)continue;let Vt=Nt*Ut.lift;y[et]+=(Ut.cx+G[et]*k-y[et])*Vt,x[et]+=(Ut.cy+j[et]*k-x[et])*Vt,E[et]+=(Nt*170*Ut.lift-E[et])*Vt}for(let et=0;et<m;et++)E[et]<0&&(E[et]=0)}},lt=()=>{let X=Ye/2,at=Pe/2,k=0;for(let st=0;st<m;st++){let ft=900/(900-Math.min(400,E[st]));B[st*2]=(X+(y[st]-X)*ft)*I,B[st*2+1]=(at+(x[st]-at)*ft)*I,Et[st]=E[st],k=Math.max(k,E[st])}for(let st=0;st<bn;st++)for(let ft=0;ft<jt;ft++){let et=st*jt+ft,Nt=st*jt+Math.max(0,ft-1),Vt=st*jt+Math.min(jt-1,ft+1),Ae=Math.max(0,st-1)*jt+ft,Tn=Math.min(bn-1,st+1)*jt+ft,Wn=y[Vt]-y[Nt],Yi=x[Vt]-x[Nt],en=E[Vt]-E[Nt],pl=y[Tn]-y[Ae],Zi=x[Tn]-x[Ae],Ur=E[Tn]-E[Ae],Js=Yi*Ur-en*Zi,Ks=en*pl-Wn*Ur,Di=Wn*Zi-Yi*pl,Or=Math.hypot(Js,Ks,Di)||1;Js/=Or,Ks/=Or,Di/=Or,Di<0&&(Js=-Js,Ks=-Ks,Di=-Di),mt[et*3]=Js,mt[et*3+1]=Ks,mt[et*3+2]=Di}l.bindBuffer(l.ARRAY_BUFFER,It),l.bufferSubData(l.ARRAY_BUFFER,0,mt),l.bindBuffer(l.ARRAY_BUFFER,Ie),l.bufferSubData(l.ARRAY_BUFFER,0,Et),l.uniform2f(h("uRes"),o.width,o.height),l.uniform2f(h("uSize"),oe.w,oe.h),l.uniform2f(h("uSheet"),Gt.w,Gt.h),l.uniform1f(h("uSheen"),r.current.sheen),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.bindTexture(l.TEXTURE_2D,Te);for(let st=0;st<m;st++)ut[st*2]=(y[st]+E[st]*.25+4)*I,ut[st*2+1]=(x[st]+E[st]*.4+8)*I;l.bindBuffer(l.ARRAY_BUFFER,qt),l.bufferSubData(l.ARRAY_BUFFER,0,ut),l.uniform1f(h("uShadow"),1),l.drawElements(l.TRIANGLES,Lt.length,l.UNSIGNED_SHORT,0),l.bufferSubData(l.ARRAY_BUFFER,0,B),l.uniform1f(h("uShadow"),0),l.drawElements(l.TRIANGLES,Lt.length,l.UNSIGNED_SHORT,0),o.dataset.lift=k.toFixed(2)},rt=()=>{let X=0;for(let at=0;at<m;at++){let k=Math.abs(y[at]-L[at])+Math.abs(x[at]-R[at])+E[at],st=Math.abs(y[at]-A[at])+Math.abs(x[at]-_[at])+Math.abs(E[at]-T[at]);k>X&&(X=k),st*4>X&&(X=st*4)}return X};function yt(){if(!(f||Be))for(let X=0;X<bn;X++)for(let at=0;at<jt;at++){let k=X*jt+at,st=at/(jt-1),ft=X/(bn-1);E[k]=T[k]=90+150*(1-ft)*(.6+.4*st)+26*Math.sin(st*5.2+ft*3.1)}}let xt=()=>{for(let X=0;X<m;X++)y[X]=A[X]=L[X],x[X]=_[X]=R[X],E[X]=T[X]=0},$=0,nt=performance.now(),gt=!0,C=!1,it=0,Q=()=>{if(!gt||Ee||document.hidden){C=!1;return}let X=performance.now(),at=Math.min(.1,(X-nt)/1e3);nt=X;let k=Math.max(1,Math.ceil(at/.017));for(let st=0;st<k;st++)z(at/k);if(!Ut.on&&Ut.lift<.002&&rt()<1?it++:it=0,it>10){Ut.lift=0,xt(),lt(),C=!1;return}lt(),$=requestAnimationFrame(Q)};function dt(){if(!(C||!gt||!tn||Ee||document.hidden)){if(f){lt();return}C=!0,Be=!0,it=0,nt=performance.now(),$=requestAnimationFrame(Q)}}let pt=new IntersectionObserver(([X])=>{gt=X.isIntersecting,dt()});pt.observe(o);let _t=()=>{f=c.matches,f?(cancelAnimationFrame($),C=!1,w(),Ut.lift=0,xt(),tn&&lt()):dt()};return c.addEventListener("change",_t),document.addEventListener("visibilitychange",dt),()=>{Ee=!0,Ue.onload=null,Ue.onerror=null,cancelAnimationFrame($),Mt.disconnect(),pt.disconnect(),o.removeEventListener("pointerdown",Ot),o.removeEventListener("pointermove",Bt),o.removeEventListener("pointerup",w),o.removeEventListener("pointercancel",w),o.removeEventListener("lostpointercapture",w),c.removeEventListener("change",_t),document.removeEventListener("visibilitychange",dt),l.deleteTexture(Te),[qt,It,Ie,se,Le].forEach(X=>l.deleteBuffer(X)),l.deleteVertexArray(Jt),l.deleteProgram(M),p.forEach(X=>l.deleteShader(X)),o.isConnected||l.getExtension("WEBGL_lose_context")?.loseContext()}},[e]),(0,E1.jsx)("canvas",{ref:a,role:"img","aria-label":t+". Press and hold to pinch the fabric.",className:"block size-full cursor-grab touch-none select-none active:cursor-grabbing "+s,style:{display:"block",width:"100%",height:"100%",cursor:"grab",touchAction:"none",userSelect:"none",backgroundImage:"url("+JSON.stringify(e)+")",backgroundSize:"80% 80%",backgroundPosition:"center",backgroundRepeat:"no-repeat"}})}var Xn=Ki(Lr(),1),qN=[".fw-webgl-experiment{height:100%;min-height:0;display:flex;flex-direction:column;color:var(--ink);background:var(--z-black);--color-background:var(--z-black);--color-foreground:var(--ink);--color-muted-foreground:var(--ink-dim)}",".fw-webgl-controls{display:flex;align-items:center;gap:8px;padding:12px 16px;flex-wrap:wrap}",".fw-webgl-controls button,.fw-webgl-controls select{min-height:44px;padding:8px 14px;font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:22px}",".fw-webgl-controls button[aria-selected='true']{border-color:var(--cyan);color:var(--cyan)}",".fw-webgl-controls select{max-width:100%;margin-left:auto}",".fw-webgl-panel{position:relative;flex:1;min-height:0;display:grid;place-items:center;container-type:size}",".fw-webgl-experiment .cwg-root{grid-template-rows:0 0 minmax(0,1fr) auto;font-family:var(--font-body)}",".fw-webgl-experiment .cwg-head,.fw-webgl-experiment .cwg-title,.fw-webgl-experiment .cwg-about,.fw-webgl-experiment .cwg-info{display:none}",".fw-webgl-experiment .cwg-foot{display:flex;justify-content:center;min-height:64px;padding:8px 16px 12px}",".fw-webgl-experiment .cwg-toggle{height:44px;min-width:88px}",".fw-webgl-experiment .cwg-index{grid-template-columns:1fr;align-items:start;overflow-y:auto;container-type:inline-size}",".fw-webgl-experiment .cwg-grid{width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",".fw-webgl-satin{height:min(100%,125cqw);width:min(100%,80cqh);max-height:675px;max-width:540px;margin:0 auto;min-height:0}",".fw-webgl-picker{min-height:44px;max-width:calc(100% - 32px);align-self:center;padding:8px 14px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:22px;font:inherit}",".fw-webgl-hint{margin:0;padding:8px 16px;color:var(--ink-dim);font-size:12px;text-align:center}"].join("");function YN({works:e}){let[t,n]=(0,e_.useState)("gallery"),[i,s]=(0,e_.useState)(0);return(0,Xn.jsxs)("div",{className:"fw-webgl-experiment",children:[(0,Xn.jsx)("style",{children:qN}),(0,Xn.jsxs)("div",{className:"fw-webgl-controls",role:"tablist","aria-label":"Flyer cloth experiment",children:[(0,Xn.jsx)("button",{type:"button",role:"tab","aria-selected":t==="gallery",onClick:()=>n("gallery"),children:"Cloth Gallery"}),(0,Xn.jsx)("button",{type:"button",role:"tab","aria-selected":t==="satin",onClick:()=>n("satin"),children:"Satin"})]}),(0,Xn.jsx)("div",{className:"fw-webgl-panel",role:"tabpanel","aria-label":t==="gallery"?"Cloth Gallery":"Satin",children:t==="gallery"?(0,Xn.jsx)(t_,{works:e,links:[],cta:null,fontHref:null,height:"100%",autoPlay:!0}):(0,Xn.jsx)("div",{className:"fw-webgl-satin",children:(0,Xn.jsx)(T1,{src:e[i].src,alt:e[i].title,gather:.6,sheen:.8})})}),t==="satin"?(0,Xn.jsx)("select",{className:"fw-webgl-picker","aria-label":"Choose a blank flyer",value:i,onChange:a=>s(Number(a.target.value)),children:e.map((a,r)=>(0,Xn.jsx)("option",{value:r,children:a.title},r))}):null,(0,Xn.jsx)("p",{className:"fw-webgl-hint",children:t==="gallery"?"Drag sideways to bend the sheets.":"Press, hold, and pull a sheet. Release to let it settle."})]})}function w1(e){let t=e.querySelector(".fw-body");if(!t)return;let n=Array.from(t.querySelectorAll(".fx-poster,.fx-blank"));if(!n.length)return;let i=n.map((l,c)=>{let f=getComputedStyle(l),p=f.backgroundImage.match(/rgba?\([^)]+\)|#[\da-fA-F]{3,8}/g)||[],u=document.createElement("canvas");u.width=540,u.height=600;let d=u.getContext("2d"),v=d.createLinearGradient(0,0,540,600);return v.addColorStop(0,p[0]||f.backgroundColor),v.addColorStop(1,p[p.length-1]||f.backgroundColor),d.fillStyle=v,d.fillRect(0,0,540,600),{src:u.toDataURL("image/png"),title:"Blank flyer "+(c+1)}}),s=document.createElement("template");for(s.dataset.webglWallBackup="";t.firstChild;)s.content.append(t.firstChild);let a=document.createElement("div");a.style.cssText="height:100%;min-height:0;width:100%";let r={padding:t.style.padding,overflow:t.style.overflow};t.style.padding="0",t.style.overflow="hidden",t.append(s,a);let o=(0,A1.createRoot)(a);return o.render((0,Xn.jsx)(YN,{works:i})),()=>{o.unmount(),a.remove(),s.remove(),t.append(s.content),t.style.padding=r.padding,t.style.overflow=r.overflow}}var R1=document.getElementById("flyerwall");R1&&w1(R1);})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
