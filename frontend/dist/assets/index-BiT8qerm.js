(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var X0={exports:{}},uu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var GS=Symbol.for("react.transitional.element"),VS=Symbol.for("react.fragment");function W0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:GS,type:t,key:i,ref:e!==void 0?e:null,props:n}}uu.Fragment=VS;uu.jsx=W0;uu.jsxs=W0;X0.exports=uu;var d=X0.exports,q0={exports:{}},Xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fh=Symbol.for("react.transitional.element"),kS=Symbol.for("react.portal"),jS=Symbol.for("react.fragment"),XS=Symbol.for("react.strict_mode"),WS=Symbol.for("react.profiler"),qS=Symbol.for("react.consumer"),YS=Symbol.for("react.context"),ZS=Symbol.for("react.forward_ref"),KS=Symbol.for("react.suspense"),QS=Symbol.for("react.memo"),Y0=Symbol.for("react.lazy"),JS=Symbol.for("react.activity"),fm=Symbol.iterator;function $S(t){return t===null||typeof t!="object"?null:(t=fm&&t[fm]||t["@@iterator"],typeof t=="function"?t:null)}var Z0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},K0=Object.assign,Q0={};function Or(t,e,n){this.props=t,this.context=e,this.refs=Q0,this.updater=n||Z0}Or.prototype.isReactComponent={};Or.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Or.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function J0(){}J0.prototype=Or.prototype;function zh(t,e,n){this.props=t,this.context=e,this.refs=Q0,this.updater=n||Z0}var Bh=zh.prototype=new J0;Bh.constructor=zh;K0(Bh,Or.prototype);Bh.isPureReactComponent=!0;var dm=Array.isArray;function Zf(){}var Ct={H:null,A:null,T:null,S:null},$0=Object.prototype.hasOwnProperty;function Hh(t,e,n){var i=n.ref;return{$$typeof:Fh,type:t,key:e,ref:i!==void 0?i:null,props:n}}function eM(t,e){return Hh(t.type,e,t.props)}function Gh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Fh}function tM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var hm=/\/+/g;function Ou(t,e){return typeof t=="object"&&t!==null&&t.key!=null?tM(""+t.key):e.toString(36)}function nM(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Zf,Zf):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Xs(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Fh:case kS:r=!0;break;case Y0:return r=t._init,Xs(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+Ou(t,0):i,dm(a)?(n="",r!=null&&(n=r.replace(hm,"$&/")+"/"),Xs(a,e,n,"",function(c){return c})):a!=null&&(Gh(a)&&(a=eM(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(hm,"$&/")+"/")+r)),e.push(a)),1;r=0;var l=i===""?".":i+":";if(dm(t))for(var o=0;o<t.length;o++)i=t[o],s=l+Ou(i,o),r+=Xs(i,e,n,s,a);else if(o=$S(t),typeof o=="function")for(t=o.call(t),o=0;!(i=t.next()).done;)i=i.value,s=l+Ou(i,o++),r+=Xs(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return Xs(nM(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function fo(t,e,n){if(t==null)return t;var i=[],a=0;return Xs(t,i,"","",function(s){return e.call(n,s,a++)}),i}function iM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var pm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},aM={map:fo,forEach:function(t,e,n){fo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fo(t,function(){e++}),e},toArray:function(t){return fo(t,function(e){return e})||[]},only:function(t){if(!Gh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Activity=JS;Xe.Children=aM;Xe.Component=Or;Xe.Fragment=jS;Xe.Profiler=WS;Xe.PureComponent=zh;Xe.StrictMode=XS;Xe.Suspense=KS;Xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ct;Xe.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Ct.H.useMemoCache(t)}};Xe.cache=function(t){return function(){return t.apply(null,arguments)}};Xe.cacheSignal=function(){return null};Xe.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=K0({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!$0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),l=0;l<s;l++)r[l]=arguments[l+2];i.children=r}return Hh(t.type,a,i)};Xe.createContext=function(t){return t={$$typeof:YS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:qS,_context:t},t};Xe.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)$0.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Hh(t,s,a)};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:ZS,render:t}};Xe.isValidElement=Gh;Xe.lazy=function(t){return{$$typeof:Y0,_payload:{_status:-1,_result:t},_init:iM}};Xe.memo=function(t,e){return{$$typeof:QS,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=Ct.T,n={};Ct.T=n;try{var i=t(),a=Ct.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Zf,pm)}catch(s){pm(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),Ct.T=e}};Xe.unstable_useCacheRefresh=function(){return Ct.H.useCacheRefresh()};Xe.use=function(t){return Ct.H.use(t)};Xe.useActionState=function(t,e,n){return Ct.H.useActionState(t,e,n)};Xe.useCallback=function(t,e){return Ct.H.useCallback(t,e)};Xe.useContext=function(t){return Ct.H.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t,e){return Ct.H.useDeferredValue(t,e)};Xe.useEffect=function(t,e){return Ct.H.useEffect(t,e)};Xe.useEffectEvent=function(t){return Ct.H.useEffectEvent(t)};Xe.useId=function(){return Ct.H.useId()};Xe.useImperativeHandle=function(t,e,n){return Ct.H.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return Ct.H.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return Ct.H.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return Ct.H.useMemo(t,e)};Xe.useOptimistic=function(t,e){return Ct.H.useOptimistic(t,e)};Xe.useReducer=function(t,e,n){return Ct.H.useReducer(t,e,n)};Xe.useRef=function(t){return Ct.H.useRef(t)};Xe.useState=function(t){return Ct.H.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return Ct.H.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return Ct.H.useTransition()};Xe.version="19.2.7";q0.exports=Xe;var ne=q0.exports,e_={exports:{}},fu={},t_={exports:{}},n_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(U,O){var W=U.length;U.push(O);e:for(;0<W;){var H=W-1>>>1,K=U[H];if(0<a(K,O))U[H]=O,U[W]=K,W=H;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var O=U[0],W=U.pop();if(W!==O){U[0]=W;e:for(var H=0,K=U.length,re=K>>>1;H<re;){var Ee=2*(H+1)-1,se=U[Ee],B=Ee+1,ie=U[B];if(0>a(se,W))B<K&&0>a(ie,se)?(U[H]=ie,U[B]=W,H=B):(U[H]=se,U[Ee]=W,H=Ee);else if(B<K&&0>a(ie,W))U[H]=ie,U[B]=W,H=B;else break e}}return O}function a(U,O){var W=U.sortIndex-O.sortIndex;return W!==0?W:U.id-O.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,l=r.now();t.unstable_now=function(){return r.now()-l}}var o=[],c=[],h=1,m=null,u=3,p=!1,x=!1,S=!1,_=!1,f=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function y(U){for(var O=n(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=U)i(c),O.sortIndex=O.expirationTime,e(o,O);else break;O=n(c)}}function C(U){if(S=!1,y(U),!x)if(n(o)!==null)x=!0,A||(A=!0,G());else{var O=n(c);O!==null&&X(C,O.startTime-U)}}var A=!1,v=-1,b=5,w=-1;function N(){return _?!0:!(t.unstable_now()-w<b)}function P(){if(_=!1,A){var U=t.unstable_now();w=U;var O=!0;try{e:{x=!1,S&&(S=!1,g(v),v=-1),p=!0;var W=u;try{t:{for(y(U),m=n(o);m!==null&&!(m.expirationTime>U&&N());){var H=m.callback;if(typeof H=="function"){m.callback=null,u=m.priorityLevel;var K=H(m.expirationTime<=U);if(U=t.unstable_now(),typeof K=="function"){m.callback=K,y(U),O=!0;break t}m===n(o)&&i(o),y(U)}else i(o);m=n(o)}if(m!==null)O=!0;else{var re=n(c);re!==null&&X(C,re.startTime-U),O=!1}}break e}finally{m=null,u=W,p=!1}O=void 0}}finally{O?G():A=!1}}}var G;if(typeof M=="function")G=function(){M(P)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,L=Z.port2;Z.port1.onmessage=P,G=function(){L.postMessage(null)}}else G=function(){f(P,0)};function X(U,O){v=f(function(){U(t.unstable_now())},O)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(U){U.callback=null},t.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<U?Math.floor(1e3/U):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_next=function(U){switch(u){case 1:case 2:case 3:var O=3;break;default:O=u}var W=u;u=O;try{return U()}finally{u=W}},t.unstable_requestPaint=function(){_=!0},t.unstable_runWithPriority=function(U,O){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var W=u;u=U;try{return O()}finally{u=W}},t.unstable_scheduleCallback=function(U,O,W){var H=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?H+W:H):W=H,U){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=W+K,U={id:h++,callback:O,priorityLevel:U,startTime:W,expirationTime:K,sortIndex:-1},W>H?(U.sortIndex=W,e(c,U),n(o)===null&&U===n(c)&&(S?(g(v),v=-1):S=!0,X(C,W-H))):(U.sortIndex=K,e(o,U),x||p||(x=!0,A||(A=!0,G()))),U},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(U){var O=u;return function(){var W=u;u=O;try{return U.apply(this,arguments)}finally{u=W}}}})(n_);t_.exports=n_;var sM=t_.exports,i_={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rM=ne;function a_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function da(){}var yn={d:{f:da,r:function(){throw Error(a_(522))},D:da,C:da,L:da,m:da,X:da,S:da,M:da},p:0,findDOMNode:null},lM=Symbol.for("react.portal");function oM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lM,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var hl=rM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function du(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yn;Tn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(a_(299));return oM(t,e,null,n)};Tn.flushSync=function(t){var e=hl.T,n=yn.p;try{if(hl.T=null,yn.p=2,t)return t()}finally{hl.T=e,yn.p=n,yn.d.f()}};Tn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,yn.d.C(t,e))};Tn.prefetchDNS=function(t){typeof t=="string"&&yn.d.D(t)};Tn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=du(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?yn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&yn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Tn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=du(e.as,e.crossOrigin);yn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&yn.d.M(t)};Tn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=du(n,e.crossOrigin);yn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Tn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=du(e.as,e.crossOrigin);yn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else yn.d.m(t)};Tn.requestFormReset=function(t){yn.d.r(t)};Tn.unstable_batchedUpdates=function(t,e){return t(e)};Tn.useFormState=function(t,e,n){return hl.H.useFormState(t,e,n)};Tn.useFormStatus=function(){return hl.H.useHostTransitionStatus()};Tn.version="19.2.7";function s_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s_)}catch(t){console.error(t)}}s_(),i_.exports=Tn;var cM=i_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qt=sM,r_=ne,uM=cM;function ae(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function o_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function c_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function mm(t){if(Wl(t)!==t)throw Error(ae(188))}function fM(t){var e=t.alternate;if(!e){if(e=Wl(t),e===null)throw Error(ae(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return mm(a),t;if(s===i)return mm(a),e;s=s.sibling}throw Error(ae(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,l=a.child;l;){if(l===n){r=!0,n=a,i=s;break}if(l===i){r=!0,i=a,n=s;break}l=l.sibling}if(!r){for(l=s.child;l;){if(l===n){r=!0,n=s,i=a;break}if(l===i){r=!0,i=s,n=a;break}l=l.sibling}if(!r)throw Error(ae(189))}}if(n.alternate!==i)throw Error(ae(190))}if(n.tag!==3)throw Error(ae(188));return n.stateNode.current===n?t:e}function u_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=u_(t),e!==null)return e;t=t.sibling}return null}var wt=Object.assign,dM=Symbol.for("react.element"),ho=Symbol.for("react.transitional.element"),sl=Symbol.for("react.portal"),Zs=Symbol.for("react.fragment"),f_=Symbol.for("react.strict_mode"),Kf=Symbol.for("react.profiler"),d_=Symbol.for("react.consumer"),Yi=Symbol.for("react.context"),Vh=Symbol.for("react.forward_ref"),Qf=Symbol.for("react.suspense"),Jf=Symbol.for("react.suspense_list"),kh=Symbol.for("react.memo"),va=Symbol.for("react.lazy"),$f=Symbol.for("react.activity"),hM=Symbol.for("react.memo_cache_sentinel"),gm=Symbol.iterator;function Wr(t){return t===null||typeof t!="object"?null:(t=gm&&t[gm]||t["@@iterator"],typeof t=="function"?t:null)}var pM=Symbol.for("react.client.reference");function ed(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===pM?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Zs:return"Fragment";case Kf:return"Profiler";case f_:return"StrictMode";case Qf:return"Suspense";case Jf:return"SuspenseList";case $f:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case sl:return"Portal";case Yi:return t.displayName||"Context";case d_:return(t._context.displayName||"Context")+".Consumer";case Vh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case kh:return e=t.displayName||null,e!==null?e:ed(t.type)||"Memo";case va:e=t._payload,t=t._init;try{return ed(t(e))}catch{}}return null}var rl=Array.isArray,Ge=r_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ht=uM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cs={pending:!1,data:null,method:null,action:null},td=[],Ks=-1;function Li(t){return{current:t}}function nn(t){0>Ks||(t.current=td[Ks],td[Ks]=null,Ks--)}function Tt(t,e){Ks++,td[Ks]=t.current,t.current=e}var Ci=Li(null),wl=Li(null),Ua=Li(null),Ec=Li(null);function bc(t,e){switch(Tt(Ua,e),Tt(wl,t),Tt(Ci,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?yg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=yg(e),t=Lx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}nn(Ci),Tt(Ci,t)}function xr(){nn(Ci),nn(wl),nn(Ua)}function nd(t){t.memoizedState!==null&&Tt(Ec,t);var e=Ci.current,n=Lx(e,t.type);e!==n&&(Tt(wl,t),Tt(Ci,n))}function Tc(t){wl.current===t&&(nn(Ci),nn(wl)),Ec.current===t&&(nn(Ec),Hl._currentValue=cs)}var Pu,_m;function as(t){if(Pu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Pu=e&&e[1]||"",_m=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pu+t+_m}var Iu=!1;function Fu(t,e){if(!t||Iu)return"";Iu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var m=function(){throw Error()};if(Object.defineProperty(m.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(m,[])}catch(p){var u=p}Reflect.construct(t,[],m)}else{try{m.call()}catch(p){u=p}t.call(m.prototype)}}else{try{throw Error()}catch(p){u=p}(m=t())&&typeof m.catch=="function"&&m.catch(function(){})}}catch(p){if(p&&u&&typeof p.stack=="string")return[p.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],l=s[1];if(r&&l){var o=r.split(`
`),c=l.split(`
`);for(a=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===o.length||a===c.length)for(i=o.length-1,a=c.length-1;1<=i&&0<=a&&o[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==c[a]){var h=`
`+o[i].replace(" at new "," at ");return t.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",t.displayName)),h}while(1<=i&&0<=a);break}}}finally{Iu=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?as(n):""}function mM(t,e){switch(t.tag){case 26:case 27:case 5:return as(t.type);case 16:return as("Lazy");case 13:return t.child!==e&&e!==null?as("Suspense Fallback"):as("Suspense");case 19:return as("SuspenseList");case 0:case 15:return Fu(t.type,!1);case 11:return Fu(t.type.render,!1);case 1:return Fu(t.type,!0);case 31:return as("Activity");default:return""}}function vm(t){try{var e="",n=null;do e+=mM(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var id=Object.prototype.hasOwnProperty,jh=qt.unstable_scheduleCallback,zu=qt.unstable_cancelCallback,gM=qt.unstable_shouldYield,_M=qt.unstable_requestPaint,Vn=qt.unstable_now,vM=qt.unstable_getCurrentPriorityLevel,h_=qt.unstable_ImmediatePriority,p_=qt.unstable_UserBlockingPriority,Ac=qt.unstable_NormalPriority,xM=qt.unstable_LowPriority,m_=qt.unstable_IdlePriority,SM=qt.log,MM=qt.unstable_setDisableYieldValue,ql=null,kn=null;function Aa(t){if(typeof SM=="function"&&MM(t),kn&&typeof kn.setStrictMode=="function")try{kn.setStrictMode(ql,t)}catch{}}var jn=Math.clz32?Math.clz32:bM,yM=Math.log,EM=Math.LN2;function bM(t){return t>>>=0,t===0?32:31-(yM(t)/EM|0)|0}var po=256,mo=262144,go=4194304;function ss(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hu(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var l=i&134217727;return l!==0?(i=l&~s,i!==0?a=ss(i):(r&=l,r!==0?a=ss(r):n||(n=l&~t,n!==0&&(a=ss(n))))):(l=i&~s,l!==0?a=ss(l):r!==0?a=ss(r):n||(n=i&~t,n!==0&&(a=ss(n)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function Yl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function TM(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function g_(){var t=go;return go<<=1,!(go&62914560)&&(go=4194304),t}function Bu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Zl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function AM(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var l=t.entanglements,o=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var h=31-jn(n),m=1<<h;l[h]=0,o[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var p=u[h];p!==null&&(p.lane&=-536870913)}n&=~m}i!==0&&__(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function __(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-jn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function v_(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-jn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function x_(t,e){var n=e&-e;return n=n&42?1:Xh(n),n&(t.suspendedLanes|e)?0:n}function Xh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Wh(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function S_(){var t=ht.p;return t!==0?t:(t=window.event,t===void 0?32:kx(t.type))}function xm(t,e){var n=ht.p;try{return ht.p=t,e()}finally{ht.p=n}}var Ya=Math.random().toString(36).slice(2),rn="__reactFiber$"+Ya,On="__reactProps$"+Ya,Pr="__reactContainer$"+Ya,ad="__reactEvents$"+Ya,RM="__reactListeners$"+Ya,CM="__reactHandles$"+Ya,Sm="__reactResources$"+Ya,Kl="__reactMarker$"+Ya;function qh(t){delete t[rn],delete t[On],delete t[ad],delete t[RM],delete t[CM]}function Qs(t){var e=t[rn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Pr]||n[rn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Rg(t);t!==null;){if(n=t[rn])return n;t=Rg(t)}return e}t=n,n=t.parentNode}return null}function Ir(t){if(t=t[rn]||t[Pr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ll(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ae(33))}function or(t){var e=t[Sm];return e||(e=t[Sm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function tn(t){t[Kl]=!0}var M_=new Set,y_={};function bs(t,e){Sr(t,e),Sr(t+"Capture",e)}function Sr(t,e){for(y_[t]=e,t=0;t<e.length;t++)M_.add(e[t])}var wM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mm={},ym={};function NM(t){return id.call(ym,t)?!0:id.call(Mm,t)?!1:wM.test(t)?ym[t]=!0:(Mm[t]=!0,!1)}function tc(t,e,n){if(NM(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function _o(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Pi(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function E_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DM(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function sd(t){if(!t._valueTracker){var e=E_(t)?"checked":"value";t._valueTracker=DM(t,e,""+t[e])}}function b_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=E_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Rc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var LM=/[\n"\\]/g;function ti(t){return t.replace(LM,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function rd(t,e,n,i,a,s,r,l){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Jn(e)):t.value!==""+Jn(e)&&(t.value=""+Jn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?ld(t,r,Jn(e)):n!=null?ld(t,r,Jn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+Jn(l):t.removeAttribute("name")}function T_(t,e,n,i,a,s,r,l){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){sd(t);return}n=n!=null?""+Jn(n):"",e=e!=null?""+Jn(e):n,l||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=l?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),sd(t)}function ld(t,e,n){e==="number"&&Rc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function cr(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Jn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function A_(t,e,n){if(e!=null&&(e=""+Jn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Jn(n):""}function R_(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(ae(92));if(rl(i)){if(1<i.length)throw Error(ae(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Jn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),sd(t)}function Mr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var UM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Em(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||UM.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function C_(t,e,n){if(e!=null&&typeof e!="object")throw Error(ae(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&Em(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&Em(t,s,e[s])}function Yh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var OM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nc(t){return PM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var od=null;function Zh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Js=null,ur=null;function bm(t){var e=Ir(t);if(e&&(t=e.stateNode)){var n=t[On]||null;e:switch(t=e.stateNode,e.type){case"input":if(rd(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ti(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[On]||null;if(!a)throw Error(ae(90));rd(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&b_(i)}break e;case"textarea":A_(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&cr(t,!!n.multiple,e,!1)}}}var Hu=!1;function w_(t,e,n){if(Hu)return t(e,n);Hu=!0;try{var i=t(e);return i}finally{if(Hu=!1,(Js!==null||ur!==null)&&(Tu(),Js&&(e=Js,t=ur,ur=Js=null,bm(e),t)))for(e=0;e<t.length;e++)bm(t[e])}}function Nl(t,e){var n=t.stateNode;if(n===null)return null;var i=n[On]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ae(231,e,typeof n));return n}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cd=!1;if(ia)try{var qr={};Object.defineProperty(qr,"passive",{get:function(){cd=!0}}),window.addEventListener("test",qr,qr),window.removeEventListener("test",qr,qr)}catch{cd=!1}var Ra=null,Kh=null,ic=null;function N_(){if(ic)return ic;var t,e=Kh,n=e.length,i,a="value"in Ra?Ra.value:Ra.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return ic=a.slice(t,1<i?1-i:void 0)}function ac(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function vo(){return!0}function Tm(){return!1}function Pn(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vo:Tm,this.isPropagationStopped=Tm,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=vo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=vo)},persist:function(){},isPersistent:vo}),e}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pu=Pn(Ts),Ql=wt({},Ts,{view:0,detail:0}),IM=Pn(Ql),Gu,Vu,Yr,mu=wt({},Ql,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Yr&&(Yr&&t.type==="mousemove"?(Gu=t.screenX-Yr.screenX,Vu=t.screenY-Yr.screenY):Vu=Gu=0,Yr=t),Gu)},movementY:function(t){return"movementY"in t?t.movementY:Vu}}),Am=Pn(mu),FM=wt({},mu,{dataTransfer:0}),zM=Pn(FM),BM=wt({},Ql,{relatedTarget:0}),ku=Pn(BM),HM=wt({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),GM=Pn(HM),VM=wt({},Ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kM=Pn(VM),jM=wt({},Ts,{data:0}),Rm=Pn(jM),XM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=qM[t])?!!e[t]:!1}function Qh(){return YM}var ZM=wt({},Ql,{key:function(t){if(t.key){var e=XM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ac(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?WM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qh,charCode:function(t){return t.type==="keypress"?ac(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ac(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),KM=Pn(ZM),QM=wt({},mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=Pn(QM),JM=wt({},Ql,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qh}),$M=Pn(JM),ey=wt({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),ty=Pn(ey),ny=wt({},mu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),iy=Pn(ny),ay=wt({},Ts,{newState:0,oldState:0}),sy=Pn(ay),ry=[9,13,27,32],Jh=ia&&"CompositionEvent"in window,pl=null;ia&&"documentMode"in document&&(pl=document.documentMode);var ly=ia&&"TextEvent"in window&&!pl,D_=ia&&(!Jh||pl&&8<pl&&11>=pl),wm=" ",Nm=!1;function L_(t,e){switch(t){case"keyup":return ry.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function U_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $s=!1;function oy(t,e){switch(t){case"compositionend":return U_(e);case"keypress":return e.which!==32?null:(Nm=!0,wm);case"textInput":return t=e.data,t===wm&&Nm?null:t;default:return null}}function cy(t,e){if($s)return t==="compositionend"||!Jh&&L_(t,e)?(t=N_(),ic=Kh=Ra=null,$s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return D_&&e.locale!=="ko"?null:e.data;default:return null}}var uy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!uy[t.type]:e==="textarea"}function O_(t,e,n,i){Js?ur?ur.push(i):ur=[i]:Js=i,e=Xc(e,"onChange"),0<e.length&&(n=new pu("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ml=null,Dl=null;function fy(t){wx(t,0)}function gu(t){var e=ll(t);if(b_(e))return t}function Lm(t,e){if(t==="change")return e}var P_=!1;if(ia){var ju;if(ia){var Xu="oninput"in document;if(!Xu){var Um=document.createElement("div");Um.setAttribute("oninput","return;"),Xu=typeof Um.oninput=="function"}ju=Xu}else ju=!1;P_=ju&&(!document.documentMode||9<document.documentMode)}function Om(){ml&&(ml.detachEvent("onpropertychange",I_),Dl=ml=null)}function I_(t){if(t.propertyName==="value"&&gu(Dl)){var e=[];O_(e,Dl,t,Zh(t)),w_(fy,e)}}function dy(t,e,n){t==="focusin"?(Om(),ml=e,Dl=n,ml.attachEvent("onpropertychange",I_)):t==="focusout"&&Om()}function hy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return gu(Dl)}function py(t,e){if(t==="click")return gu(e)}function my(t,e){if(t==="input"||t==="change")return gu(e)}function gy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Wn=typeof Object.is=="function"?Object.is:gy;function Ll(t,e){if(Wn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!id.call(e,a)||!Wn(t[a],e[a]))return!1}return!0}function Pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Im(t,e){var n=Pm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Pm(n)}}function F_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?F_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function z_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Rc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Rc(t.document)}return e}function $h(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var _y=ia&&"documentMode"in document&&11>=document.documentMode,er=null,ud=null,gl=null,fd=!1;function Fm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fd||er==null||er!==Rc(i)||(i=er,"selectionStart"in i&&$h(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),gl&&Ll(gl,i)||(gl=i,i=Xc(ud,"onSelect"),0<i.length&&(e=new pu("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=er)))}function $a(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var tr={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},Wu={},B_={};ia&&(B_=document.createElement("div").style,"AnimationEvent"in window||(delete tr.animationend.animation,delete tr.animationiteration.animation,delete tr.animationstart.animation),"TransitionEvent"in window||delete tr.transitionend.transition);function As(t){if(Wu[t])return Wu[t];if(!tr[t])return t;var e=tr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in B_)return Wu[t]=e[n];return t}var H_=As("animationend"),G_=As("animationiteration"),V_=As("animationstart"),vy=As("transitionrun"),xy=As("transitionstart"),Sy=As("transitioncancel"),k_=As("transitionend"),j_=new Map,dd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dd.push("scrollEnd");function vi(t,e){j_.set(t,e),bs(e,[t])}var Cc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Kn=[],nr=0,ep=0;function _u(){for(var t=nr,e=ep=nr=0;e<t;){var n=Kn[e];Kn[e++]=null;var i=Kn[e];Kn[e++]=null;var a=Kn[e];Kn[e++]=null;var s=Kn[e];if(Kn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&X_(n,a,s)}}function vu(t,e,n,i){Kn[nr++]=t,Kn[nr++]=e,Kn[nr++]=n,Kn[nr++]=i,ep|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function tp(t,e,n,i){return vu(t,e,n,i),wc(t)}function Rs(t,e){return vu(t,null,null,e),wc(t)}function X_(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-jn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function wc(t){if(50<Tl)throw Tl=0,Ud=null,Error(ae(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ir={};function My(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,e,n,i){return new My(t,e,n,i)}function np(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ji(t,e){var n=t.alternate;return n===null?(n=Hn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function W_(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function sc(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")np(t)&&(r=1);else if(typeof t=="string")r=AE(t,n,Ci.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case $f:return t=Hn(31,n,e,a),t.elementType=$f,t.lanes=s,t;case Zs:return us(n.children,a,s,e);case f_:r=8,a|=24;break;case Kf:return t=Hn(12,n,e,a|2),t.elementType=Kf,t.lanes=s,t;case Qf:return t=Hn(13,n,e,a),t.elementType=Qf,t.lanes=s,t;case Jf:return t=Hn(19,n,e,a),t.elementType=Jf,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Yi:r=10;break e;case d_:r=9;break e;case Vh:r=11;break e;case kh:r=14;break e;case va:r=16,i=null;break e}r=29,n=Error(ae(130,t===null?"null":typeof t,"")),i=null}return e=Hn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function us(t,e,n,i){return t=Hn(7,t,i,e),t.lanes=n,t}function qu(t,e,n){return t=Hn(6,t,null,e),t.lanes=n,t}function q_(t){var e=Hn(18,null,null,0);return e.stateNode=t,e}function Yu(t,e,n){return e=Hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var zm=new WeakMap;function ni(t,e){if(typeof t=="object"&&t!==null){var n=zm.get(t);return n!==void 0?n:(e={value:t,source:e,stack:vm(e)},zm.set(t,e),e)}return{value:t,source:e,stack:vm(e)}}var ar=[],sr=0,Nc=null,Ul=0,$n=[],ei=0,ka=null,Ei=1,bi="";function Xi(t,e){ar[sr++]=Ul,ar[sr++]=Nc,Nc=t,Ul=e}function Y_(t,e,n){$n[ei++]=Ei,$n[ei++]=bi,$n[ei++]=ka,ka=t;var i=Ei;t=bi;var a=32-jn(i)-1;i&=~(1<<a),n+=1;var s=32-jn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Ei=1<<32-jn(e)+a|n<<a|i,bi=s+t}else Ei=1<<s|n<<a|i,bi=t}function ip(t){t.return!==null&&(Xi(t,1),Y_(t,1,0))}function ap(t){for(;t===Nc;)Nc=ar[--sr],ar[sr]=null,Ul=ar[--sr],ar[sr]=null;for(;t===ka;)ka=$n[--ei],$n[ei]=null,bi=$n[--ei],$n[ei]=null,Ei=$n[--ei],$n[ei]=null}function Z_(t,e){$n[ei++]=Ei,$n[ei++]=bi,$n[ei++]=ka,Ei=e.id,bi=e.overflow,ka=t}var ln=null,Rt=null,st=!1,Oa=null,ii=!1,hd=Error(ae(519));function ja(t){var e=Error(ae(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ol(ni(e,t)),hd}function Bm(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[rn]=t,e[On]=i,n){case"dialog":Qe("cancel",e),Qe("close",e);break;case"iframe":case"object":case"embed":Qe("load",e);break;case"video":case"audio":for(n=0;n<zl.length;n++)Qe(zl[n],e);break;case"source":Qe("error",e);break;case"img":case"image":case"link":Qe("error",e),Qe("load",e);break;case"details":Qe("toggle",e);break;case"input":Qe("invalid",e),T_(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Qe("invalid",e);break;case"textarea":Qe("invalid",e),R_(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Dx(e.textContent,n)?(i.popover!=null&&(Qe("beforetoggle",e),Qe("toggle",e)),i.onScroll!=null&&Qe("scroll",e),i.onScrollEnd!=null&&Qe("scrollend",e),i.onClick!=null&&(e.onclick=Zi),e=!0):e=!1,e||ja(t,!0)}function Hm(t){for(ln=t.return;ln;)switch(ln.tag){case 5:case 31:case 13:ii=!1;return;case 27:case 3:ii=!0;return;default:ln=ln.return}}function Ns(t){if(t!==ln)return!1;if(!st)return Hm(t),st=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||zd(t.type,t.memoizedProps)),n=!n),n&&Rt&&ja(t),Hm(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Rt=Ag(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));Rt=Ag(t)}else e===27?(e=Rt,Za(t.type)?(t=Vd,Vd=null,Rt=t):Rt=e):Rt=ln?ri(t.stateNode.nextSibling):null;return!0}function ps(){Rt=ln=null,st=!1}function Zu(){var t=Oa;return t!==null&&(Nn===null?Nn=t:Nn.push.apply(Nn,t),Oa=null),t}function Ol(t){Oa===null?Oa=[t]:Oa.push(t)}var pd=Li(null),Cs=null,Ki=null;function Ma(t,e,n){Tt(pd,e._currentValue),e._currentValue=n}function $i(t){t._currentValue=pd.current,nn(pd)}function md(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function gd(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var l=s;s=a;for(var o=0;o<e.length;o++)if(l.context===e[o]){s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),md(s.return,n,t),i||(r=null);break e}s=l.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(ae(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),md(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Fr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(ae(387));if(r=r.memoizedProps,r!==null){var l=a.type;Wn(a.pendingProps.value,r.value)||(t!==null?t.push(l):t=[l])}}else if(a===Ec.current){if(r=a.alternate,r===null)throw Error(ae(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Hl):t=[Hl])}a=a.return}t!==null&&gd(e,t,n,i),e.flags|=262144}function Dc(t){for(t=t.firstContext;t!==null;){if(!Wn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ms(t){Cs=t,Ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function on(t){return K_(Cs,t)}function xo(t,e){return Cs===null&&ms(t),K_(t,e)}function K_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Ki===null){if(t===null)throw Error(ae(308));Ki=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ki=Ki.next=e;return n}var yy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},Ey=qt.unstable_scheduleCallback,by=qt.unstable_NormalPriority,jt={$$typeof:Yi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sp(){return{controller:new yy,data:new Map,refCount:0}}function Jl(t){t.refCount--,t.refCount===0&&Ey(by,function(){t.controller.abort()})}var _l=null,_d=0,yr=0,fr=null;function Ty(t,e){if(_l===null){var n=_l=[];_d=0,yr=Np(),fr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return _d++,e.then(Gm,Gm),e}function Gm(){if(--_d===0&&_l!==null){fr!==null&&(fr.status="fulfilled");var t=_l;_l=null,yr=0,fr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ay(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var Vm=Ge.S;Ge.S=function(t,e){ux=Vn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Ty(t,e),Vm!==null&&Vm(t,e)};var fs=Li(null);function rp(){var t=fs.current;return t!==null?t:yt.pooledCache}function rc(t,e){e===null?Tt(fs,fs.current):Tt(fs,e.pool)}function Q_(){var t=rp();return t===null?null:{parent:jt._currentValue,pool:t}}var zr=Error(ae(460)),lp=Error(ae(474)),xu=Error(ae(542)),Lc={then:function(){}};function km(t){return t=t.status,t==="fulfilled"||t==="rejected"}function J_(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Zi,Zi),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t;default:if(typeof e.status=="string")e.then(Zi,Zi);else{if(t=yt,t!==null&&100<t.shellSuspendCounter)throw Error(ae(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t}throw ds=e,zr}}function rs(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ds=n,zr):n}}var ds=null;function jm(){if(ds===null)throw Error(ae(459));var t=ds;return ds=null,t}function Xm(t){if(t===zr||t===xu)throw Error(ae(483))}var dr=null,Pl=0;function So(t){var e=Pl;return Pl+=1,dr===null&&(dr=[]),J_(dr,t,e)}function Zr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Mo(t,e){throw e.$$typeof===dM?Error(ae(525)):(t=Object.prototype.toString.call(e),Error(ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function $_(t){function e(f,g){if(t){var M=f.deletions;M===null?(f.deletions=[g],f.flags|=16):M.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f){for(var g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function a(f,g){return f=Ji(f,g),f.index=0,f.sibling=null,f}function s(f,g,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<g?(f.flags|=67108866,g):M):(f.flags|=67108866,g)):(f.flags|=1048576,g)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function l(f,g,M,y){return g===null||g.tag!==6?(g=qu(M,f.mode,y),g.return=f,g):(g=a(g,M),g.return=f,g)}function o(f,g,M,y){var C=M.type;return C===Zs?h(f,g,M.props.children,y,M.key):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===va&&rs(C)===g.type)?(g=a(g,M.props),Zr(g,M),g.return=f,g):(g=sc(M.type,M.key,M.props,null,f.mode,y),Zr(g,M),g.return=f,g)}function c(f,g,M,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=Yu(M,f.mode,y),g.return=f,g):(g=a(g,M.children||[]),g.return=f,g)}function h(f,g,M,y,C){return g===null||g.tag!==7?(g=us(M,f.mode,y,C),g.return=f,g):(g=a(g,M),g.return=f,g)}function m(f,g,M){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=qu(""+g,f.mode,M),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ho:return M=sc(g.type,g.key,g.props,null,f.mode,M),Zr(M,g),M.return=f,M;case sl:return g=Yu(g,f.mode,M),g.return=f,g;case va:return g=rs(g),m(f,g,M)}if(rl(g)||Wr(g))return g=us(g,f.mode,M,null),g.return=f,g;if(typeof g.then=="function")return m(f,So(g),M);if(g.$$typeof===Yi)return m(f,xo(f,g),M);Mo(f,g)}return null}function u(f,g,M,y){var C=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return C!==null?null:l(f,g,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ho:return M.key===C?o(f,g,M,y):null;case sl:return M.key===C?c(f,g,M,y):null;case va:return M=rs(M),u(f,g,M,y)}if(rl(M)||Wr(M))return C!==null?null:h(f,g,M,y,null);if(typeof M.then=="function")return u(f,g,So(M),y);if(M.$$typeof===Yi)return u(f,g,xo(f,M),y);Mo(f,M)}return null}function p(f,g,M,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(M)||null,l(g,f,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ho:return f=f.get(y.key===null?M:y.key)||null,o(g,f,y,C);case sl:return f=f.get(y.key===null?M:y.key)||null,c(g,f,y,C);case va:return y=rs(y),p(f,g,M,y,C)}if(rl(y)||Wr(y))return f=f.get(M)||null,h(g,f,y,C,null);if(typeof y.then=="function")return p(f,g,M,So(y),C);if(y.$$typeof===Yi)return p(f,g,M,xo(g,y),C);Mo(g,y)}return null}function x(f,g,M,y){for(var C=null,A=null,v=g,b=g=0,w=null;v!==null&&b<M.length;b++){v.index>b?(w=v,v=null):w=v.sibling;var N=u(f,v,M[b],y);if(N===null){v===null&&(v=w);break}t&&v&&N.alternate===null&&e(f,v),g=s(N,g,b),A===null?C=N:A.sibling=N,A=N,v=w}if(b===M.length)return n(f,v),st&&Xi(f,b),C;if(v===null){for(;b<M.length;b++)v=m(f,M[b],y),v!==null&&(g=s(v,g,b),A===null?C=v:A.sibling=v,A=v);return st&&Xi(f,b),C}for(v=i(v);b<M.length;b++)w=p(v,f,b,M[b],y),w!==null&&(t&&w.alternate!==null&&v.delete(w.key===null?b:w.key),g=s(w,g,b),A===null?C=w:A.sibling=w,A=w);return t&&v.forEach(function(P){return e(f,P)}),st&&Xi(f,b),C}function S(f,g,M,y){if(M==null)throw Error(ae(151));for(var C=null,A=null,v=g,b=g=0,w=null,N=M.next();v!==null&&!N.done;b++,N=M.next()){v.index>b?(w=v,v=null):w=v.sibling;var P=u(f,v,N.value,y);if(P===null){v===null&&(v=w);break}t&&v&&P.alternate===null&&e(f,v),g=s(P,g,b),A===null?C=P:A.sibling=P,A=P,v=w}if(N.done)return n(f,v),st&&Xi(f,b),C;if(v===null){for(;!N.done;b++,N=M.next())N=m(f,N.value,y),N!==null&&(g=s(N,g,b),A===null?C=N:A.sibling=N,A=N);return st&&Xi(f,b),C}for(v=i(v);!N.done;b++,N=M.next())N=p(v,f,b,N.value,y),N!==null&&(t&&N.alternate!==null&&v.delete(N.key===null?b:N.key),g=s(N,g,b),A===null?C=N:A.sibling=N,A=N);return t&&v.forEach(function(G){return e(f,G)}),st&&Xi(f,b),C}function _(f,g,M,y){if(typeof M=="object"&&M!==null&&M.type===Zs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ho:e:{for(var C=M.key;g!==null;){if(g.key===C){if(C=M.type,C===Zs){if(g.tag===7){n(f,g.sibling),y=a(g,M.props.children),y.return=f,f=y;break e}}else if(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===va&&rs(C)===g.type){n(f,g.sibling),y=a(g,M.props),Zr(y,M),y.return=f,f=y;break e}n(f,g);break}else e(f,g);g=g.sibling}M.type===Zs?(y=us(M.props.children,f.mode,y,M.key),y.return=f,f=y):(y=sc(M.type,M.key,M.props,null,f.mode,y),Zr(y,M),y.return=f,f=y)}return r(f);case sl:e:{for(C=M.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(f,g.sibling),y=a(g,M.children||[]),y.return=f,f=y;break e}else{n(f,g);break}else e(f,g);g=g.sibling}y=Yu(M,f.mode,y),y.return=f,f=y}return r(f);case va:return M=rs(M),_(f,g,M,y)}if(rl(M))return x(f,g,M,y);if(Wr(M)){if(C=Wr(M),typeof C!="function")throw Error(ae(150));return M=C.call(M),S(f,g,M,y)}if(typeof M.then=="function")return _(f,g,So(M),y);if(M.$$typeof===Yi)return _(f,g,xo(f,M),y);Mo(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,g!==null&&g.tag===6?(n(f,g.sibling),y=a(g,M),y.return=f,f=y):(n(f,g),y=qu(M,f.mode,y),y.return=f,f=y),r(f)):n(f,g)}return function(f,g,M,y){try{Pl=0;var C=_(f,g,M,y);return dr=null,C}catch(v){if(v===zr||v===xu)throw v;var A=Hn(29,v,null,f.mode);return A.lanes=y,A.return=f,A}finally{}}}var gs=$_(!0),ev=$_(!1),xa=!1;function op(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vd(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Pa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ia(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=wc(t),X_(t,null,n),e}return vu(t,i,e,n),wc(t)}function vl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,v_(t,n)}}function Ku(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var xd=!1;function xl(){if(xd){var t=fr;if(t!==null)throw t}}function Sl(t,e,n,i){xd=!1;var a=t.updateQueue;xa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,c=o.next;o.next=null,r===null?s=c:r.next=c,r=o;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==r&&(l===null?h.firstBaseUpdate=c:l.next=c,h.lastBaseUpdate=o))}if(s!==null){var m=a.baseState;r=0,h=c=o=null,l=s;do{var u=l.lane&-536870913,p=u!==l.lane;if(p?(tt&u)===u:(i&u)===u){u!==0&&u===yr&&(xd=!0),h!==null&&(h=h.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=t,S=l;u=e;var _=n;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){m=x.call(_,m,u);break e}m=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,u=typeof x=="function"?x.call(_,m,u):x,u==null)break e;m=wt({},m,u);break e;case 2:xa=!0}}u=l.callback,u!==null&&(t.flags|=64,p&&(t.flags|=8192),p=a.callbacks,p===null?a.callbacks=[u]:p.push(u))}else p={lane:u,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(c=h=p,o=m):h=h.next=p,r|=u;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;p=l,l=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);h===null&&(o=m),a.baseState=o,a.firstBaseUpdate=c,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),Wa|=r,t.lanes=r,t.memoizedState=m}}function tv(t,e){if(typeof t!="function")throw Error(ae(191,t));t.call(e)}function nv(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)tv(n[t],e)}var Er=Li(null),Uc=Li(0);function Wm(t,e){t=la,Tt(Uc,t),Tt(Er,e),la=t|e.baseLanes}function Sd(){Tt(Uc,la),Tt(Er,Er.current)}function cp(){la=Uc.current,nn(Er),nn(Uc)}var qn=Li(null),si=null;function ya(t){var e=t.alternate;Tt(zt,zt.current&1),Tt(qn,t),si===null&&(e===null||Er.current!==null||e.memoizedState!==null)&&(si=t)}function Md(t){Tt(zt,zt.current),Tt(qn,t),si===null&&(si=t)}function iv(t){t.tag===22?(Tt(zt,zt.current),Tt(qn,t),si===null&&(si=t)):Ea()}function Ea(){Tt(zt,zt.current),Tt(qn,qn.current)}function Bn(t){nn(qn),si===t&&(si=null),nn(zt)}var zt=Li(0);function Oc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Hd(n)||Gd(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var aa=0,Ye=null,vt=null,Vt=null,Pc=!1,hr=!1,_s=!1,Ic=0,Il=0,pr=null,Ry=0;function Pt(){throw Error(ae(321))}function up(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Wn(t[n],e[n]))return!1;return!0}function fp(t,e,n,i,a,s){return aa=s,Ye=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ge.H=t===null||t.memoizedState===null?Ov:yp,_s=!1,s=n(i,a),_s=!1,hr&&(s=sv(e,n,i,a)),av(t),s}function av(t){Ge.H=Fl;var e=vt!==null&&vt.next!==null;if(aa=0,Vt=vt=Ye=null,Pc=!1,Il=0,pr=null,e)throw Error(ae(300));t===null||Xt||(t=t.dependencies,t!==null&&Dc(t)&&(Xt=!0))}function sv(t,e,n,i){Ye=t;var a=0;do{if(hr&&(pr=null),Il=0,hr=!1,25<=a)throw Error(ae(301));if(a+=1,Vt=vt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ge.H=Pv,s=e(n,i)}while(hr);return s}function Cy(){var t=Ge.H,e=t.useState()[0];return e=typeof e.then=="function"?$l(e):e,t=t.useState()[0],(vt!==null?vt.memoizedState:null)!==t&&(Ye.flags|=1024),e}function dp(){var t=Ic!==0;return Ic=0,t}function hp(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function pp(t){if(Pc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Pc=!1}aa=0,Vt=vt=Ye=null,hr=!1,Il=Ic=0,pr=null}function Mn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?Ye.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function Bt(){if(vt===null){var t=Ye.alternate;t=t!==null?t.memoizedState:null}else t=vt.next;var e=Vt===null?Ye.memoizedState:Vt.next;if(e!==null)Vt=e,vt=t;else{if(t===null)throw Ye.alternate===null?Error(ae(467)):Error(ae(310));vt=t,t={memoizedState:vt.memoizedState,baseState:vt.baseState,baseQueue:vt.baseQueue,queue:vt.queue,next:null},Vt===null?Ye.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function Su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $l(t){var e=Il;return Il+=1,pr===null&&(pr=[]),t=J_(pr,t,e),e=Ye,(Vt===null?e.memoizedState:Vt.next)===null&&(e=e.alternate,Ge.H=e===null||e.memoizedState===null?Ov:yp),t}function Mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $l(t);if(t.$$typeof===Yi)return on(t)}throw Error(ae(438,String(t)))}function mp(t){var e=null,n=Ye.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Ye.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Su(),Ye.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=hM;return e.index++,n}function sa(t,e){return typeof e=="function"?e(t):e}function lc(t){var e=Bt();return gp(e,vt,t)}function gp(t,e,n){var i=t.queue;if(i===null)throw Error(ae(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var l=r=null,o=null,c=e,h=!1;do{var m=c.lane&-536870913;if(m!==c.lane?(tt&m)===m:(aa&m)===m){var u=c.revertLane;if(u===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),m===yr&&(h=!0);else if((aa&u)===u){c=c.next,u===yr&&(h=!0);continue}else m={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=m,r=s):o=o.next=m,Ye.lanes|=u,Wa|=u;m=c.action,_s&&n(s,m),s=c.hasEagerState?c.eagerState:n(s,m)}else u={lane:m,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=u,r=s):o=o.next=u,Ye.lanes|=m,Wa|=m;c=c.next}while(c!==null&&c!==e);if(o===null?r=s:o.next=l,!Wn(s,t.memoizedState)&&(Xt=!0,h&&(n=fr,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=o,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Qu(t){var e=Bt(),n=e.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);Wn(s,e.memoizedState)||(Xt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function rv(t,e,n){var i=Ye,a=Bt(),s=st;if(s){if(n===void 0)throw Error(ae(407));n=n()}else n=e();var r=!Wn((vt||a).memoizedState,n);if(r&&(a.memoizedState=n,Xt=!0),a=a.queue,_p(cv.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Vt!==null&&Vt.memoizedState.tag&1){if(i.flags|=2048,br(9,{destroy:void 0},ov.bind(null,i,a,n,e),null),yt===null)throw Error(ae(349));s||aa&127||lv(i,e,n)}return n}function lv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ye.updateQueue,e===null?(e=Su(),Ye.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ov(t,e,n,i){e.value=n,e.getSnapshot=i,uv(e)&&fv(t)}function cv(t,e,n){return n(function(){uv(e)&&fv(t)})}function uv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Wn(t,n)}catch{return!0}}function fv(t){var e=Rs(t,2);e!==null&&Ln(e,t,2)}function yd(t){var e=Mn();if(typeof t=="function"){var n=t;if(t=n(),_s){Aa(!0);try{n()}finally{Aa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e}function dv(t,e,n,i){return t.baseState=n,gp(t,vt,typeof i=="function"?i:sa)}function wy(t,e,n,i,a){if(Eu(t))throw Error(ae(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ge.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,hv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function hv(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=Ge.T,r={};Ge.T=r;try{var l=n(a,i),o=Ge.S;o!==null&&o(r,l),qm(t,e,l)}catch(c){Ed(t,e,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ge.T=s}}else try{s=n(a,i),qm(t,e,s)}catch(c){Ed(t,e,c)}}function qm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Ym(t,e,i)},function(i){return Ed(t,e,i)}):Ym(t,e,n)}function Ym(t,e,n){e.status="fulfilled",e.value=n,pv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,hv(t,n)))}function Ed(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,pv(e),e=e.next;while(e!==i)}t.action=null}function pv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function mv(t,e){return e}function Zm(t,e){if(st){var n=yt.formState;if(n!==null){e:{var i=Ye;if(st){if(Rt){t:{for(var a=Rt,s=ii;a.nodeType!==8;){if(!s){a=null;break t}if(a=ri(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Rt=ri(a.nextSibling),i=a.data==="F!";break e}}ja(i)}i=!1}i&&(e=n[0])}}return n=Mn(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mv,lastRenderedState:e},n.queue=i,n=Dv.bind(null,Ye,i),i.dispatch=n,i=yd(!1),s=Mp.bind(null,Ye,!1,i.queue),i=Mn(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=wy.bind(null,Ye,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function Km(t){var e=Bt();return gv(e,vt,t)}function gv(t,e,n){if(e=gp(t,e,mv)[0],t=lc(sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=$l(e)}catch(r){throw r===zr?xu:r}else i=e;e=Bt();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(Ye.flags|=2048,br(9,{destroy:void 0},Ny.bind(null,a,n),null)),[i,s,t]}function Ny(t,e){t.action=e}function Qm(t){var e=Bt(),n=vt;if(n!==null)return gv(e,n,t);Bt(),e=e.memoizedState,n=Bt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function br(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Ye.updateQueue,e===null&&(e=Su(),Ye.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function _v(){return Bt().memoizedState}function oc(t,e,n,i){var a=Mn();Ye.flags|=t,a.memoizedState=br(1|e,{destroy:void 0},n,i===void 0?null:i)}function yu(t,e,n,i){var a=Bt();i=i===void 0?null:i;var s=a.memoizedState.inst;vt!==null&&i!==null&&up(i,vt.memoizedState.deps)?a.memoizedState=br(e,s,n,i):(Ye.flags|=t,a.memoizedState=br(1|e,s,n,i))}function Jm(t,e){oc(8390656,8,t,e)}function _p(t,e){yu(2048,8,t,e)}function Dy(t){Ye.flags|=4;var e=Ye.updateQueue;if(e===null)e=Su(),Ye.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function vv(t){var e=Bt().memoizedState;return Dy({ref:e,nextImpl:t}),function(){if(dt&2)throw Error(ae(440));return e.impl.apply(void 0,arguments)}}function xv(t,e){return yu(4,2,t,e)}function Sv(t,e){return yu(4,4,t,e)}function Mv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function yv(t,e,n){n=n!=null?n.concat([t]):null,yu(4,4,Mv.bind(null,e,t),n)}function vp(){}function Ev(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&up(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function bv(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&up(e,i[1]))return i[0];if(i=t(),_s){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i}function xp(t,e,n){return n===void 0||aa&1073741824&&!(tt&261930)?t.memoizedState=e:(t.memoizedState=n,t=dx(),Ye.lanes|=t,Wa|=t,n)}function Tv(t,e,n,i){return Wn(n,e)?n:Er.current!==null?(t=xp(t,n,i),Wn(t,e)||(Xt=!0),t):!(aa&42)||aa&1073741824&&!(tt&261930)?(Xt=!0,t.memoizedState=n):(t=dx(),Ye.lanes|=t,Wa|=t,e)}function Av(t,e,n,i,a){var s=ht.p;ht.p=s!==0&&8>s?s:8;var r=Ge.T,l={};Ge.T=l,Mp(t,!1,e,n);try{var o=a(),c=Ge.S;if(c!==null&&c(l,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var h=Ay(o,i);Ml(t,e,h,Xn(t))}else Ml(t,e,i,Xn(t))}catch(m){Ml(t,e,{then:function(){},status:"rejected",reason:m},Xn())}finally{ht.p=s,r!==null&&l.types!==null&&(r.types=l.types),Ge.T=r}}function Ly(){}function bd(t,e,n,i){if(t.tag!==5)throw Error(ae(476));var a=Rv(t).queue;Av(t,a,e,cs,n===null?Ly:function(){return Cv(t),n(i)})}function Rv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:cs,baseState:cs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:cs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Cv(t){var e=Rv(t);e.next===null&&(e=t.alternate.memoizedState),Ml(t,e.next.queue,{},Xn())}function Sp(){return on(Hl)}function wv(){return Bt().memoizedState}function Nv(){return Bt().memoizedState}function Uy(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Xn();t=Pa(n);var i=Ia(e,t,n);i!==null&&(Ln(i,e,n),vl(i,e,n)),e={cache:sp()},t.payload=e;return}e=e.return}}function Oy(t,e,n){var i=Xn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Eu(t)?Lv(e,n):(n=tp(t,e,n,i),n!==null&&(Ln(n,t,i),Uv(n,e,i)))}function Dv(t,e,n){var i=Xn();Ml(t,e,n,i)}function Ml(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Eu(t))Lv(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,l=s(r,n);if(a.hasEagerState=!0,a.eagerState=l,Wn(l,r))return vu(t,e,a,0),yt===null&&_u(),!1}catch{}finally{}if(n=tp(t,e,a,i),n!==null)return Ln(n,t,i),Uv(n,e,i),!0}return!1}function Mp(t,e,n,i){if(i={lane:2,revertLane:Np(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Eu(t)){if(e)throw Error(ae(479))}else e=tp(t,n,i,2),e!==null&&Ln(e,t,2)}function Eu(t){var e=t.alternate;return t===Ye||e!==null&&e===Ye}function Lv(t,e){hr=Pc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Uv(t,e,n){if(n&4194048){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,v_(t,n)}}var Fl={readContext:on,use:Mu,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useLayoutEffect:Pt,useInsertionEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useSyncExternalStore:Pt,useId:Pt,useHostTransitionStatus:Pt,useFormState:Pt,useActionState:Pt,useOptimistic:Pt,useMemoCache:Pt,useCacheRefresh:Pt};Fl.useEffectEvent=Pt;var Ov={readContext:on,use:Mu,useCallback:function(t,e){return Mn().memoizedState=[t,e===void 0?null:e],t},useContext:on,useEffect:Jm,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,oc(4194308,4,Mv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return oc(4194308,4,t,e)},useInsertionEffect:function(t,e){oc(4,2,t,e)},useMemo:function(t,e){var n=Mn();e=e===void 0?null:e;var i=t();if(_s){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=Mn();if(n!==void 0){var a=n(e);if(_s){Aa(!0);try{n(e)}finally{Aa(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=Oy.bind(null,Ye,t),[i.memoizedState,t]},useRef:function(t){var e=Mn();return t={current:t},e.memoizedState=t},useState:function(t){t=yd(t);var e=t.queue,n=Dv.bind(null,Ye,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:vp,useDeferredValue:function(t,e){var n=Mn();return xp(n,t,e)},useTransition:function(){var t=yd(!1);return t=Av.bind(null,Ye,t.queue,!0,!1),Mn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Ye,a=Mn();if(st){if(n===void 0)throw Error(ae(407));n=n()}else{if(n=e(),yt===null)throw Error(ae(349));tt&127||lv(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,Jm(cv.bind(null,i,s,t),[t]),i.flags|=2048,br(9,{destroy:void 0},ov.bind(null,i,s,n,e),null),n},useId:function(){var t=Mn(),e=yt.identifierPrefix;if(st){var n=bi,i=Ei;n=(i&~(1<<32-jn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Ic++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Ry++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Sp,useFormState:Zm,useActionState:Zm,useOptimistic:function(t){var e=Mn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Mp.bind(null,Ye,!0,n),n.dispatch=e,[t,e]},useMemoCache:mp,useCacheRefresh:function(){return Mn().memoizedState=Uy.bind(null,Ye)},useEffectEvent:function(t){var e=Mn(),n={impl:t};return e.memoizedState=n,function(){if(dt&2)throw Error(ae(440));return n.impl.apply(void 0,arguments)}}},yp={readContext:on,use:Mu,useCallback:Ev,useContext:on,useEffect:_p,useImperativeHandle:yv,useInsertionEffect:xv,useLayoutEffect:Sv,useMemo:bv,useReducer:lc,useRef:_v,useState:function(){return lc(sa)},useDebugValue:vp,useDeferredValue:function(t,e){var n=Bt();return Tv(n,vt.memoizedState,t,e)},useTransition:function(){var t=lc(sa)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:$l(t),e]},useSyncExternalStore:rv,useId:wv,useHostTransitionStatus:Sp,useFormState:Km,useActionState:Km,useOptimistic:function(t,e){var n=Bt();return dv(n,vt,t,e)},useMemoCache:mp,useCacheRefresh:Nv};yp.useEffectEvent=vv;var Pv={readContext:on,use:Mu,useCallback:Ev,useContext:on,useEffect:_p,useImperativeHandle:yv,useInsertionEffect:xv,useLayoutEffect:Sv,useMemo:bv,useReducer:Qu,useRef:_v,useState:function(){return Qu(sa)},useDebugValue:vp,useDeferredValue:function(t,e){var n=Bt();return vt===null?xp(n,t,e):Tv(n,vt.memoizedState,t,e)},useTransition:function(){var t=Qu(sa)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:$l(t),e]},useSyncExternalStore:rv,useId:wv,useHostTransitionStatus:Sp,useFormState:Qm,useActionState:Qm,useOptimistic:function(t,e){var n=Bt();return vt!==null?dv(n,vt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:mp,useCacheRefresh:Nv};Pv.useEffectEvent=vv;function Ju(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:wt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Td={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Xn(),a=Pa(i);a.payload=e,n!=null&&(a.callback=n),e=Ia(t,a,i),e!==null&&(Ln(e,t,i),vl(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Xn(),a=Pa(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Ia(t,a,i),e!==null&&(Ln(e,t,i),vl(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Xn(),i=Pa(n);i.tag=2,e!=null&&(i.callback=e),e=Ia(t,i,n),e!==null&&(Ln(e,t,n),vl(e,t,n))}};function $m(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!Ll(n,i)||!Ll(a,s):!0}function eg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Td.enqueueReplaceState(e,e.state,null)}function vs(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=wt({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function Iv(t){Cc(t)}function Fv(t){console.error(t)}function zv(t){Cc(t)}function Fc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function tg(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Ad(t,e,n){return n=Pa(n),n.tag=3,n.payload={element:null},n.callback=function(){Fc(t,e)},n}function Bv(t){return t=Pa(t),t.tag=3,t}function Hv(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){tg(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){tg(e,n,i),typeof a!="function"&&(Fa===null?Fa=new Set([this]):Fa.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Py(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Fr(e,n,a,!0),n=qn.current,n!==null){switch(n.tag){case 31:case 13:return si===null?Vc():n.alternate===null&&It===0&&(It=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Lc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),uf(t,i,a)),!1;case 22:return n.flags|=65536,i===Lc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),uf(t,i,a)),!1}throw Error(ae(435,n.tag))}return uf(t,i,a),Vc(),!1}if(st)return e=qn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==hd&&(t=Error(ae(422),{cause:i}),Ol(ni(t,n)))):(i!==hd&&(e=Error(ae(423),{cause:i}),Ol(ni(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=ni(i,n),a=Ad(t.stateNode,i,a),Ku(t,a),It!==4&&(It=2)),!1;var s=Error(ae(520),{cause:i});if(s=ni(s,n),bl===null?bl=[s]:bl.push(s),It!==4&&(It=2),e===null)return!0;i=ni(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Ad(n.stateNode,i,t),Ku(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Fa===null||!Fa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Bv(a),Hv(a,t,n,i),Ku(n,a),!1}n=n.return}while(n!==null);return!1}var Ep=Error(ae(461)),Xt=!1;function sn(t,e,n,i){e.child=t===null?ev(e,null,n,i):gs(e,t.child,n,i)}function ng(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}else r=i;return ms(e),i=fp(t,e,n,r,s,a),l=dp(),t!==null&&!Xt?(hp(t,e,a),ra(t,e,a)):(st&&l&&ip(e),e.flags|=1,sn(t,e,i,a),e.child)}function ig(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!np(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,Gv(t,e,s,i,a)):(t=sc(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!bp(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ll,n(r,i)&&t.ref===e.ref)return ra(t,e,a)}return e.flags|=1,t=Ji(s,i),t.ref=e.ref,t.return=e,e.child=t}function Gv(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(Ll(s,i)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=i=s,bp(t,a))t.flags&131072&&(Xt=!0);else return e.lanes=t.lanes,ra(t,e,a)}return Rd(t,e,n,i,a)}function Vv(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return ag(t,e,s,n,i)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&rc(e,s!==null?s.cachePool:null),s!==null?Wm(e,s):Sd(),iv(e);else return i=e.lanes=536870912,ag(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(rc(e,s.cachePool),Wm(e,s),Ea(),e.memoizedState=null):(t!==null&&rc(e,null),Sd(),Ea());return sn(t,e,a,n),e.child}function ol(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function ag(t,e,n,i,a){var s=rp();return s=s===null?null:{parent:jt._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&rc(e,null),Sd(),iv(e),t!==null&&Fr(t,e,i,!0),e.childLanes=a,null}function cc(t,e){return e=zc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function sg(t,e,n){return gs(e,t.child,null,n),t=cc(e,e.pendingProps),t.flags|=2,Bn(e),e.memoizedState=null,t}function Iy(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(st){if(i.mode==="hidden")return t=cc(e,i),e.lanes=536870912,ol(null,t);if(Md(e),(t=Rt)?(t=Ox(t,ii),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},n=q_(t),n.return=e,e.child=n,ln=e,Rt=null)):t=null,t===null)throw ja(e);return e.lanes=536870912,null}return cc(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Md(e),a)if(e.flags&256)e.flags&=-257,e=sg(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ae(558));else if(Xt||Fr(t,e,n,!1),a=(n&t.childLanes)!==0,Xt||a){if(i=yt,i!==null&&(r=x_(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,Rs(t,r),Ln(i,t,r),Ep;Vc(),e=sg(t,e,n)}else t=s.treeContext,Rt=ri(r.nextSibling),ln=e,st=!0,Oa=null,ii=!1,t!==null&&Z_(e,t),e=cc(e,i),e.flags|=4096;return e}return t=Ji(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function uc(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ae(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Rd(t,e,n,i,a){return ms(e),n=fp(t,e,n,i,void 0,a),i=dp(),t!==null&&!Xt?(hp(t,e,a),ra(t,e,a)):(st&&i&&ip(e),e.flags|=1,sn(t,e,n,a),e.child)}function rg(t,e,n,i,a,s){return ms(e),e.updateQueue=null,n=sv(e,i,n,a),av(t),i=dp(),t!==null&&!Xt?(hp(t,e,s),ra(t,e,s)):(st&&i&&ip(e),e.flags|=1,sn(t,e,n,s),e.child)}function lg(t,e,n,i,a){if(ms(e),e.stateNode===null){var s=ir,r=n.contextType;typeof r=="object"&&r!==null&&(s=on(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Td,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},op(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?on(r):ir,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Ju(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Td.enqueueReplaceState(s,s.state,null),Sl(e,i,s,a),xl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var l=e.memoizedProps,o=vs(n,l);s.props=o;var c=s.context,h=n.contextType;r=ir,typeof h=="object"&&h!==null&&(r=on(h));var m=n.getDerivedStateFromProps;h=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l||c!==r)&&eg(e,s,i,r),xa=!1;var u=e.memoizedState;s.state=u,Sl(e,i,s,a),xl(),c=e.memoizedState,l||u!==c||xa?(typeof m=="function"&&(Ju(e,n,m,i),c=e.memoizedState),(o=xa||$m(e,n,o,i,u,c,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,vd(t,e),r=e.memoizedProps,h=vs(n,r),s.props=h,m=e.pendingProps,u=s.context,c=n.contextType,o=ir,typeof c=="object"&&c!==null&&(o=on(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==m||u!==o)&&eg(e,s,i,o),xa=!1,u=e.memoizedState,s.state=u,Sl(e,i,s,a),xl();var p=e.memoizedState;r!==m||u!==p||xa||t!==null&&t.dependencies!==null&&Dc(t.dependencies)?(typeof l=="function"&&(Ju(e,n,l,i),p=e.memoizedState),(h=xa||$m(e,n,h,i,u,p,o)||t!==null&&t.dependencies!==null&&Dc(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,p,o),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,p,o)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),s.props=i,s.state=p,s.context=o,i=h):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,uc(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=gs(e,t.child,null,a),e.child=gs(e,null,n,a)):sn(t,e,n,a),e.memoizedState=s.state,t=e.child):t=ra(t,e,a),t}function og(t,e,n,i){return ps(),e.flags|=256,sn(t,e,n,i),e.child}var $u={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ef(t){return{baseLanes:t,cachePool:Q_()}}function tf(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Gn),t}function kv(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(zt.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(st){if(a?ya(e):Ea(),(t=Rt)?(t=Ox(t,ii),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},n=q_(t),n.return=e,e.child=n,ln=e,Rt=null)):t=null,t===null)throw ja(e);return Gd(t)?e.lanes=32:e.lanes=536870912,null}var l=i.children;return i=i.fallback,a?(Ea(),a=e.mode,l=zc({mode:"hidden",children:l},a),i=us(i,a,n,null),l.return=e,i.return=e,l.sibling=i,e.child=l,i=e.child,i.memoizedState=ef(n),i.childLanes=tf(t,r,n),e.memoizedState=$u,ol(null,i)):(ya(e),Cd(e,l))}var o=t.memoizedState;if(o!==null&&(l=o.dehydrated,l!==null)){if(s)e.flags&256?(ya(e),e.flags&=-257,e=nf(t,e,n)):e.memoizedState!==null?(Ea(),e.child=t.child,e.flags|=128,e=null):(Ea(),l=i.fallback,a=e.mode,i=zc({mode:"visible",children:i.children},a),l=us(l,a,n,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,gs(e,t.child,null,n),i=e.child,i.memoizedState=ef(n),i.childLanes=tf(t,r,n),e.memoizedState=$u,e=ol(null,i));else if(ya(e),Gd(l)){if(r=l.nextSibling&&l.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ae(419)),i.stack="",i.digest=r,Ol({value:i,source:null,stack:null}),e=nf(t,e,n)}else if(Xt||Fr(t,e,n,!1),r=(n&t.childLanes)!==0,Xt||r){if(r=yt,r!==null&&(i=x_(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Rs(t,i),Ln(r,t,i),Ep;Hd(l)||Vc(),e=nf(t,e,n)}else Hd(l)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,Rt=ri(l.nextSibling),ln=e,st=!0,Oa=null,ii=!1,t!==null&&Z_(e,t),e=Cd(e,i.children),e.flags|=4096);return e}return a?(Ea(),l=i.fallback,a=e.mode,o=t.child,c=o.sibling,i=Ji(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&65011712,c!==null?l=Ji(c,l):(l=us(l,a,n,null),l.flags|=2),l.return=e,i.return=e,i.sibling=l,e.child=i,ol(null,i),i=e.child,l=t.child.memoizedState,l===null?l=ef(n):(a=l.cachePool,a!==null?(o=jt._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=Q_(),l={baseLanes:l.baseLanes|n,cachePool:a}),i.memoizedState=l,i.childLanes=tf(t,r,n),e.memoizedState=$u,ol(t.child,i)):(ya(e),n=t.child,t=n.sibling,n=Ji(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function Cd(t,e){return e=zc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function zc(t,e){return t=Hn(22,t,null,e),t.lanes=0,t}function nf(t,e,n){return gs(e,t.child,null,n),t=Cd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),md(t.return,e,n)}function af(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function jv(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=zt.current,l=(r&2)!==0;if(l?(r=r&1|2,e.flags|=128):r&=1,Tt(zt,r),sn(t,e,i,n),i=st?Ul:0,!l&&t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cg(t,n,e);else if(t.tag===19)cg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&Oc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),af(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&Oc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}af(e,!0,n,null,s,i);break;case"together":af(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function ra(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Wa|=e.lanes,!(n&e.childLanes))if(t!==null){if(Fr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ae(153));if(e.child!==null){for(t=e.child,n=Ji(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ji(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function bp(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&Dc(t)))}function Fy(t,e,n){switch(e.tag){case 3:bc(e,e.stateNode.containerInfo),Ma(e,jt,t.memoizedState.cache),ps();break;case 27:case 5:nd(e);break;case 4:bc(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Md(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(ya(e),e.flags|=128,null):n&e.child.childLanes?kv(t,e,n):(ya(e),t=ra(t,e,n),t!==null?t.sibling:null);ya(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Fr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return jv(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Tt(zt,zt.current),i)break;return null;case 22:return e.lanes=0,Vv(t,e,n,e.pendingProps);case 24:Ma(e,jt,t.memoizedState.cache)}return ra(t,e,n)}function Xv(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!bp(t,n)&&!(e.flags&128))return Xt=!1,Fy(t,e,n);Xt=!!(t.flags&131072)}else Xt=!1,st&&e.flags&1048576&&Y_(e,Ul,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=rs(e.elementType),e.type=t,typeof t=="function")np(t)?(i=vs(t,i),e.tag=1,e=lg(null,e,t,i,n)):(e.tag=0,e=Rd(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Vh){e.tag=11,e=ng(null,e,t,i,n);break e}else if(a===kh){e.tag=14,e=ig(null,e,t,i,n);break e}}throw e=ed(t)||t,Error(ae(306,e,""))}}return e;case 0:return Rd(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=vs(i,e.pendingProps),lg(t,e,i,a,n);case 3:e:{if(bc(e,e.stateNode.containerInfo),t===null)throw Error(ae(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,vd(t,e),Sl(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ma(e,jt,i),i!==s.cache&&gd(e,[jt],n,!0),xl(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=og(t,e,i,n);break e}else if(i!==a){a=ni(Error(ae(424)),e),Ol(a),e=og(t,e,i,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Rt=ri(t.firstChild),ln=e,st=!0,Oa=null,ii=!0,n=ev(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ps(),i===a){e=ra(t,e,n);break e}sn(t,e,i,n)}e=e.child}return e;case 26:return uc(t,e),t===null?(n=wg(e.type,null,e.pendingProps,null))?e.memoizedState=n:st||(n=e.type,t=e.pendingProps,i=Wc(Ua.current).createElement(n),i[rn]=e,i[On]=t,un(i,n,t),tn(i),e.stateNode=i):e.memoizedState=wg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nd(e),t===null&&st&&(i=e.stateNode=Px(e.type,e.pendingProps,Ua.current),ln=e,ii=!0,a=Rt,Za(e.type)?(Vd=a,Rt=ri(i.firstChild)):Rt=a),sn(t,e,e.pendingProps.children,n),uc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&st&&((a=i=Rt)&&(i=hE(i,e.type,e.pendingProps,ii),i!==null?(e.stateNode=i,ln=e,Rt=ri(i.firstChild),ii=!1,a=!0):a=!1),a||ja(e)),nd(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,zd(a,s)?i=null:r!==null&&zd(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=fp(t,e,Cy,null,null,n),Hl._currentValue=a),uc(t,e),sn(t,e,i,n),e.child;case 6:return t===null&&st&&((t=n=Rt)&&(n=pE(n,e.pendingProps,ii),n!==null?(e.stateNode=n,ln=e,Rt=null,t=!0):t=!1),t||ja(e)),null;case 13:return kv(t,e,n);case 4:return bc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=gs(e,null,i,n):sn(t,e,i,n),e.child;case 11:return ng(t,e,e.type,e.pendingProps,n);case 7:return sn(t,e,e.pendingProps,n),e.child;case 8:return sn(t,e,e.pendingProps.children,n),e.child;case 12:return sn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ma(e,e.type,i.value),sn(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,ms(e),a=on(a),i=i(a),e.flags|=1,sn(t,e,i,n),e.child;case 14:return ig(t,e,e.type,e.pendingProps,n);case 15:return Gv(t,e,e.type,e.pendingProps,n);case 19:return jv(t,e,n);case 31:return Iy(t,e,n);case 22:return Vv(t,e,n,e.pendingProps);case 24:return ms(e),i=on(jt),t===null?(a=rp(),a===null&&(a=yt,s=sp(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},op(e),Ma(e,jt,a)):(t.lanes&n&&(vd(t,e),Sl(e,null,null,n),xl()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),Ma(e,jt,i)):(i=s.cache,Ma(e,jt,i),i!==a.cache&&gd(e,[jt],n,!0))),sn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(ae(156,e.tag))}function Ii(t){t.flags|=4}function sf(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(mx())t.flags|=8192;else throw ds=Lc,lp}else t.flags&=-16777217}function ug(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!zx(e))if(mx())t.flags|=8192;else throw ds=Lc,lp}function yo(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?g_():536870912,t.lanes|=e,Tr|=e)}function Kr(t,e){if(!st)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function At(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function zy(t,e,n){var i=e.pendingProps;switch(ap(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return At(e),null;case 1:return At(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),$i(jt),xr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ns(e)?Ii(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Zu())),At(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Ii(e),s!==null?(At(e),ug(e,s)):(At(e),sf(e,a,null,i,n))):s?s!==t.memoizedState?(Ii(e),At(e),ug(e,s)):(At(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ii(e),At(e),sf(e,a,t,i,n)),null;case 27:if(Tc(e),n=Ua.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(!i){if(e.stateNode===null)throw Error(ae(166));return At(e),null}t=Ci.current,Ns(e)?Bm(e):(t=Px(a,i,n),e.stateNode=t,Ii(e))}return At(e),null;case 5:if(Tc(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(!i){if(e.stateNode===null)throw Error(ae(166));return At(e),null}if(s=Ci.current,Ns(e))Bm(e);else{var r=Wc(Ua.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[rn]=e,s[On]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(un(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ii(e)}}return At(e),sf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ae(166));if(t=Ua.current,Ns(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=ln,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[rn]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Dx(t.nodeValue,n)),t||ja(e,!0)}else t=Wc(t).createTextNode(i),t[rn]=e,e.stateNode=t}return At(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Ns(e),n!==null){if(t===null){if(!i)throw Error(ae(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(557));t[rn]=e}else ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;At(e),t=!1}else n=Zu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Bn(e),e):(Bn(e),null);if(e.flags&128)throw Error(ae(558))}return At(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Ns(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(ae(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ae(317));a[rn]=e}else ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;At(e),a=!1}else a=Zu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(Bn(e),e):(Bn(e),null)}return Bn(e),e.flags&128?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),yo(e,e.updateQueue),At(e),null);case 4:return xr(),t===null&&Dp(e.stateNode.containerInfo),At(e),null;case 10:return $i(e.type),At(e),null;case 19:if(nn(zt),i=e.memoizedState,i===null)return At(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)Kr(i,!1);else{if(It!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Oc(t),s!==null){for(e.flags|=128,Kr(i,!1),t=s.updateQueue,e.updateQueue=t,yo(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)W_(n,t),n=n.sibling;return Tt(zt,zt.current&1|2),st&&Xi(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Vn()>Hc&&(e.flags|=128,a=!0,Kr(i,!1),e.lanes=4194304)}else{if(!a)if(t=Oc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,yo(e,t),Kr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!st)return At(e),null}else 2*Vn()-i.renderingStartTime>Hc&&n!==536870912&&(e.flags|=128,a=!0,Kr(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Vn(),t.sibling=null,n=zt.current,Tt(zt,a?n&1|2:n&1),st&&Xi(e,i.treeForkCount),t):(At(e),null);case 22:case 23:return Bn(e),cp(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(At(e),e.subtreeFlags&6&&(e.flags|=8192)):At(e),n=e.updateQueue,n!==null&&yo(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&nn(fs),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),$i(jt),At(e),null;case 25:return null;case 30:return null}throw Error(ae(156,e.tag))}function By(t,e){switch(ap(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return $i(jt),xr(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Tc(e),null;case 31:if(e.memoizedState!==null){if(Bn(e),e.alternate===null)throw Error(ae(340));ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Bn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return nn(zt),null;case 4:return xr(),null;case 10:return $i(e.type),null;case 22:case 23:return Bn(e),cp(),t!==null&&nn(fs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return $i(jt),null;case 25:return null;default:return null}}function Wv(t,e){switch(ap(e),e.tag){case 3:$i(jt),xr();break;case 26:case 27:case 5:Tc(e);break;case 4:xr();break;case 31:e.memoizedState!==null&&Bn(e);break;case 13:Bn(e);break;case 19:nn(zt);break;case 10:$i(e.type);break;case 22:case 23:Bn(e),cp(),t!==null&&nn(fs);break;case 24:$i(jt)}}function eo(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(l){gt(e,e.return,l)}}function Xa(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,l=r.destroy;if(l!==void 0){r.destroy=void 0,a=e;var o=n,c=l;try{c()}catch(h){gt(a,o,h)}}}i=i.next}while(i!==s)}}catch(h){gt(e,e.return,h)}}function qv(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{nv(e,n)}catch(i){gt(t,t.return,i)}}}function Yv(t,e,n){n.props=vs(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){gt(t,e,i)}}function yl(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){gt(t,e,a)}}function Ti(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){gt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){gt(t,e,a)}else n.current=null}function Zv(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){gt(t,t.return,a)}}function rf(t,e,n){try{var i=t.stateNode;lE(i,t.type,n,e),i[On]=e}catch(a){gt(t,t.return,a)}}function Kv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function lf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Kv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Zi));else if(i!==4&&(i===27&&Za(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(wd(t,e,n),t=t.sibling;t!==null;)wd(t,e,n),t=t.sibling}function Bc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Za(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Bc(t,e,n),t=t.sibling;t!==null;)Bc(t,e,n),t=t.sibling}function Qv(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);un(e,i,n),e[rn]=t,e[On]=n}catch(s){gt(t,t.return,s)}}var Wi=!1,kt=!1,of=!1,fg=typeof WeakSet=="function"?WeakSet:Set,en=null;function Hy(t,e){if(t=t.containerInfo,Id=Kc,t=z_(t),$h(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,l=-1,o=-1,c=0,h=0,m=t,u=null;t:for(;;){for(var p;m!==n||a!==0&&m.nodeType!==3||(l=r+a),m!==s||i!==0&&m.nodeType!==3||(o=r+i),m.nodeType===3&&(r+=m.nodeValue.length),(p=m.firstChild)!==null;)u=m,m=p;for(;;){if(m===t)break t;if(u===n&&++c===a&&(l=r),u===s&&++h===i&&(o=r),(p=m.nextSibling)!==null)break;m=u,u=m.parentNode}m=p}n=l===-1||o===-1?null:{start:l,end:o}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fd={focusedElem:t,selectionRange:n},Kc=!1,en=e;en!==null;)if(e=en,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,en=t;else for(;en!==null;){switch(e=en,s=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=vs(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){gt(n,n.return,S)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Bd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Bd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(ae(163))}if(t=e.sibling,t!==null){t.return=e.return,en=t;break}en=e.return}}function Jv(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:zi(t,n),i&4&&eo(5,n);break;case 1:if(zi(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){gt(n,n.return,r)}else{var a=vs(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){gt(n,n.return,r)}}i&64&&qv(n),i&512&&yl(n,n.return);break;case 3:if(zi(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{nv(t,e)}catch(r){gt(n,n.return,r)}}break;case 27:e===null&&i&4&&Qv(n);case 26:case 5:zi(t,n),e===null&&i&4&&Zv(n),i&512&&yl(n,n.return);break;case 12:zi(t,n);break;case 31:zi(t,n),i&4&&tx(t,n);break;case 13:zi(t,n),i&4&&nx(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=Zy.bind(null,n),mE(t,n))));break;case 22:if(i=n.memoizedState!==null||Wi,!i){e=e!==null&&e.memoizedState!==null||kt,a=Wi;var s=kt;Wi=i,(kt=e)&&!s?ji(t,n,(n.subtreeFlags&8772)!==0):zi(t,n),Wi=a,kt=s}break;case 30:break;default:zi(t,n)}}function $v(t){var e=t.alternate;e!==null&&(t.alternate=null,$v(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&qh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Dt=null,wn=!1;function Fi(t,e,n){for(n=n.child;n!==null;)ex(t,e,n),n=n.sibling}function ex(t,e,n){if(kn&&typeof kn.onCommitFiberUnmount=="function")try{kn.onCommitFiberUnmount(ql,n)}catch{}switch(n.tag){case 26:kt||Ti(n,e),Fi(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:kt||Ti(n,e);var i=Dt,a=wn;Za(n.type)&&(Dt=n.stateNode,wn=!1),Fi(t,e,n),Al(n.stateNode),Dt=i,wn=a;break;case 5:kt||Ti(n,e);case 6:if(i=Dt,a=wn,Dt=null,Fi(t,e,n),Dt=i,wn=a,Dt!==null)if(wn)try{(Dt.nodeType===9?Dt.body:Dt.nodeName==="HTML"?Dt.ownerDocument.body:Dt).removeChild(n.stateNode)}catch(s){gt(n,e,s)}else try{Dt.removeChild(n.stateNode)}catch(s){gt(n,e,s)}break;case 18:Dt!==null&&(wn?(t=Dt,bg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),wr(t)):bg(Dt,n.stateNode));break;case 4:i=Dt,a=wn,Dt=n.stateNode.containerInfo,wn=!0,Fi(t,e,n),Dt=i,wn=a;break;case 0:case 11:case 14:case 15:Xa(2,n,e),kt||Xa(4,n,e),Fi(t,e,n);break;case 1:kt||(Ti(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Yv(n,e,i)),Fi(t,e,n);break;case 21:Fi(t,e,n);break;case 22:kt=(i=kt)||n.memoizedState!==null,Fi(t,e,n),kt=i;break;default:Fi(t,e,n)}}function tx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{wr(t)}catch(n){gt(e,e.return,n)}}}function nx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{wr(t)}catch(n){gt(e,e.return,n)}}function Gy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new fg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new fg),e;default:throw Error(ae(435,t.tag))}}function Eo(t,e){var n=Gy(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=Ky.bind(null,t,i);i.then(a,a)}})}function Rn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,l=r;e:for(;l!==null;){switch(l.tag){case 27:if(Za(l.type)){Dt=l.stateNode,wn=!1;break e}break;case 5:Dt=l.stateNode,wn=!1;break e;case 3:case 4:Dt=l.stateNode.containerInfo,wn=!0;break e}l=l.return}if(Dt===null)throw Error(ae(160));ex(s,r,a),Dt=null,wn=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ix(e,t),e=e.sibling}var hi=null;function ix(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Rn(e,t),Cn(t),i&4&&(Xa(3,t,t.return),eo(3,t),Xa(5,t,t.return));break;case 1:Rn(e,t),Cn(t),i&512&&(kt||n===null||Ti(n,n.return)),i&64&&Wi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=hi;if(Rn(e,t),Cn(t),i&512&&(kt||n===null||Ti(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[Kl]||s[rn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),un(s,i,n),s[rn]=t,tn(s),i=s;break e;case"link":var r=Dg("link","href",a).get(i+(n.href||""));if(r){for(var l=0;l<r.length;l++)if(s=r[l],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}s=a.createElement(i),un(s,i,n),a.head.appendChild(s);break;case"meta":if(r=Dg("meta","content",a).get(i+(n.content||""))){for(l=0;l<r.length;l++)if(s=r[l],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}s=a.createElement(i),un(s,i,n),a.head.appendChild(s);break;default:throw Error(ae(468,i))}s[rn]=t,tn(s),i=s}t.stateNode=i}else Lg(a,t.type,t.stateNode);else t.stateNode=Ng(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Lg(a,t.type,t.stateNode):Ng(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&rf(t,t.memoizedProps,n.memoizedProps)}break;case 27:Rn(e,t),Cn(t),i&512&&(kt||n===null||Ti(n,n.return)),n!==null&&i&4&&rf(t,t.memoizedProps,n.memoizedProps);break;case 5:if(Rn(e,t),Cn(t),i&512&&(kt||n===null||Ti(n,n.return)),t.flags&32){a=t.stateNode;try{Mr(a,"")}catch(x){gt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,rf(t,a,n!==null?n.memoizedProps:a)),i&1024&&(of=!0);break;case 6:if(Rn(e,t),Cn(t),i&4){if(t.stateNode===null)throw Error(ae(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){gt(t,t.return,x)}}break;case 3:if(hc=null,a=hi,hi=qc(e.containerInfo),Rn(e,t),hi=a,Cn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{wr(e.containerInfo)}catch(x){gt(t,t.return,x)}of&&(of=!1,ax(t));break;case 4:i=hi,hi=qc(t.stateNode.containerInfo),Rn(e,t),Cn(t),hi=i;break;case 12:Rn(e,t),Cn(t);break;case 31:Rn(e,t),Cn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Eo(t,i)));break;case 13:Rn(e,t),Cn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(bu=Vn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Eo(t,i)));break;case 22:a=t.memoizedState!==null;var o=n!==null&&n.memoizedState!==null,c=Wi,h=kt;if(Wi=c||a,kt=h||o,Rn(e,t),kt=h,Wi=c,Cn(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||o||Wi||kt||ls(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){o=n=e;try{if(s=o.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{l=o.stateNode;var m=o.memoizedProps.style,u=m!=null&&m.hasOwnProperty("display")?m.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(x){gt(o,o.return,x)}}}else if(e.tag===6){if(n===null){o=e;try{o.stateNode.nodeValue=a?"":o.memoizedProps}catch(x){gt(o,o.return,x)}}}else if(e.tag===18){if(n===null){o=e;try{var p=o.stateNode;a?Tg(p,!0):Tg(o.stateNode,!1)}catch(x){gt(o,o.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Eo(t,n))));break;case 19:Rn(e,t),Cn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Eo(t,i)));break;case 30:break;case 21:break;default:Rn(e,t),Cn(t)}}function Cn(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(Kv(i)){n=i;break}i=i.return}if(n==null)throw Error(ae(160));switch(n.tag){case 27:var a=n.stateNode,s=lf(t);Bc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(Mr(r,""),n.flags&=-33);var l=lf(t);Bc(t,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,c=lf(t);wd(t,c,o);break;default:throw Error(ae(161))}}catch(h){gt(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ax(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;ax(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function zi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Jv(t,e.alternate,e),e=e.sibling}function ls(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Xa(4,e,e.return),ls(e);break;case 1:Ti(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Yv(e,e.return,n),ls(e);break;case 27:Al(e.stateNode);case 26:case 5:Ti(e,e.return),ls(e);break;case 22:e.memoizedState===null&&ls(e);break;case 30:ls(e);break;default:ls(e)}t=t.sibling}}function ji(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:ji(a,s,n),eo(4,s);break;case 1:if(ji(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){gt(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var o=a.shared.hiddenCallbacks;if(o!==null)for(a.shared.hiddenCallbacks=null,a=0;a<o.length;a++)tv(o[a],l)}catch(c){gt(i,i.return,c)}}n&&r&64&&qv(s),yl(s,s.return);break;case 27:Qv(s);case 26:case 5:ji(a,s,n),n&&i===null&&r&4&&Zv(s),yl(s,s.return);break;case 12:ji(a,s,n);break;case 31:ji(a,s,n),n&&r&4&&tx(a,s);break;case 13:ji(a,s,n),n&&r&4&&nx(a,s);break;case 22:s.memoizedState===null&&ji(a,s,n),yl(s,s.return);break;case 30:break;default:ji(a,s,n)}e=e.sibling}}function Tp(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Jl(n))}function Ap(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Jl(t))}function ci(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sx(t,e,n,i),e=e.sibling}function sx(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:ci(t,e,n,i),a&2048&&eo(9,e);break;case 1:ci(t,e,n,i);break;case 3:ci(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Jl(t)));break;case 12:if(a&2048){ci(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,l=s.onPostCommit;typeof l=="function"&&l(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){gt(e,e.return,o)}}else ci(t,e,n,i);break;case 31:ci(t,e,n,i);break;case 13:ci(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?ci(t,e,n,i):El(t,e):s._visibility&2?ci(t,e,n,i):(s._visibility|=2,Ws(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&Tp(r,e);break;case 24:ci(t,e,n,i),a&2048&&Ap(e.alternate,e);break;default:ci(t,e,n,i)}}function Ws(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,l=n,o=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ws(s,r,l,o,a),eo(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Ws(s,r,l,o,a):El(s,r):(h._visibility|=2,Ws(s,r,l,o,a)),a&&c&2048&&Tp(r.alternate,r);break;case 24:Ws(s,r,l,o,a),a&&c&2048&&Ap(r.alternate,r);break;default:Ws(s,r,l,o,a)}e=e.sibling}}function El(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:El(n,i),a&2048&&Tp(i.alternate,i);break;case 24:El(n,i),a&2048&&Ap(i.alternate,i);break;default:El(n,i)}e=e.sibling}}var cl=8192;function Ds(t,e,n){if(t.subtreeFlags&cl)for(t=t.child;t!==null;)rx(t,e,n),t=t.sibling}function rx(t,e,n){switch(t.tag){case 26:Ds(t,e,n),t.flags&cl&&t.memoizedState!==null&&RE(n,hi,t.memoizedState,t.memoizedProps);break;case 5:Ds(t,e,n);break;case 3:case 4:var i=hi;hi=qc(t.stateNode.containerInfo),Ds(t,e,n),hi=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=cl,cl=16777216,Ds(t,e,n),cl=i):Ds(t,e,n));break;default:Ds(t,e,n)}}function lx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Qr(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];en=i,cx(i,t)}lx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ox(t),t=t.sibling}function ox(t){switch(t.tag){case 0:case 11:case 15:Qr(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Qr(t);break;case 12:Qr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,fc(t)):Qr(t);break;default:Qr(t)}}function fc(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];en=i,cx(i,t)}lx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Xa(8,e,e.return),fc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,fc(e));break;default:fc(e)}t=t.sibling}}function cx(t,e){for(;en!==null;){var n=en;switch(n.tag){case 0:case 11:case 15:Xa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Jl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,en=i;else e:for(n=t;en!==null;){i=en;var a=i.sibling,s=i.return;if($v(i),i===n){en=null;break e}if(a!==null){a.return=s,en=a;break e}en=s}}}var Vy={getCacheForType:function(t){var e=on(jt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return on(jt).controller.signal}},ky=typeof WeakMap=="function"?WeakMap:Map,dt=0,yt=null,Je=null,tt=0,mt=0,zn=null,Ca=!1,Br=!1,Rp=!1,la=0,It=0,Wa=0,hs=0,Cp=0,Gn=0,Tr=0,bl=null,Nn=null,Nd=!1,bu=0,ux=0,Hc=1/0,Gc=null,Fa=null,Wt=0,za=null,Ar=null,ea=0,Dd=0,Ld=null,fx=null,Tl=0,Ud=null;function Xn(){return dt&2&&tt!==0?tt&-tt:Ge.T!==null?Np():S_()}function dx(){if(Gn===0)if(!(tt&536870912)||st){var t=mo;mo<<=1,!(mo&3932160)&&(mo=262144),Gn=t}else Gn=536870912;return t=qn.current,t!==null&&(t.flags|=32),Gn}function Ln(t,e,n){(t===yt&&(mt===2||mt===9)||t.cancelPendingCommit!==null)&&(Rr(t,0),wa(t,tt,Gn,!1)),Zl(t,n),(!(dt&2)||t!==yt)&&(t===yt&&(!(dt&2)&&(hs|=n),It===4&&wa(t,tt,Gn,!1)),Ui(t))}function hx(t,e,n){if(dt&6)throw Error(ae(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Yl(t,e),a=i?Wy(t,e):cf(t,e,!0),s=i;do{if(a===0){Br&&!i&&wa(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!jy(n)){a=cf(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var l=t;a=bl;var o=l.current.memoizedState.isDehydrated;if(o&&(Rr(l,r).flags|=256),r=cf(l,r,!1),r!==2){if(Rp&&!o){l.errorRecoveryDisabledLanes|=s,hs|=s,a=4;break e}s=Nn,Nn=a,s!==null&&(Nn===null?Nn=s:Nn.push.apply(Nn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Rr(t,0),wa(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(ae(345));case 4:if((e&4194048)!==e)break;case 6:wa(i,e,Gn,!Ca);break e;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(ae(329))}if((e&62914560)===e&&(a=bu+300-Vn(),10<a)){if(wa(i,e,Gn,!Ca),hu(i,0,!0)!==0)break e;ea=e,i.timeoutHandle=Ux(dg.bind(null,i,n,Nn,Gc,Nd,e,Gn,hs,Tr,Ca,s,"Throttled",-0,0),a);break e}dg(i,n,Nn,Gc,Nd,e,Gn,hs,Tr,Ca,s,null,-0,0)}}break}while(!0);Ui(t)}function dg(t,e,n,i,a,s,r,l,o,c,h,m,u,p){if(t.timeoutHandle=-1,m=e.subtreeFlags,m&8192||(m&16785408)===16785408){m={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},rx(e,s,m);var x=(s&62914560)===s?bu-Vn():(s&4194048)===s?ux-Vn():0;if(x=CE(m,x),x!==null){ea=s,t.cancelPendingCommit=x(pg.bind(null,t,e,s,n,i,a,r,l,o,h,m,null,u,p)),wa(t,s,r,!c);return}}pg(t,e,s,n,i,a,r,l,o)}function jy(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!Wn(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function wa(t,e,n,i){e&=~Cp,e&=~hs,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-jn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&__(t,n,e)}function Tu(){return dt&6?!0:(to(0),!1)}function wp(){if(Je!==null){if(mt===0)var t=Je.return;else t=Je,Ki=Cs=null,pp(t),dr=null,Pl=0,t=Je;for(;t!==null;)Wv(t.alternate,t),t=t.return;Je=null}}function Rr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,uE(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ea=0,wp(),yt=t,Je=n=Ji(t.current,null),tt=e,mt=0,zn=null,Ca=!1,Br=Yl(t,e),Rp=!1,Tr=Gn=Cp=hs=Wa=It=0,Nn=bl=null,Nd=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-jn(i),s=1<<a;e|=t[a],i&=~s}return la=e,_u(),n}function px(t,e){Ye=null,Ge.H=Fl,e===zr||e===xu?(e=jm(),mt=3):e===lp?(e=jm(),mt=4):mt=e===Ep?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,zn=e,Je===null&&(It=1,Fc(t,ni(e,t.current)))}function mx(){var t=qn.current;return t===null?!0:(tt&4194048)===tt?si===null:(tt&62914560)===tt||tt&536870912?t===si:!1}function gx(){var t=Ge.H;return Ge.H=Fl,t===null?Fl:t}function _x(){var t=Ge.A;return Ge.A=Vy,t}function Vc(){It=4,Ca||(tt&4194048)!==tt&&qn.current!==null||(Br=!0),!(Wa&134217727)&&!(hs&134217727)||yt===null||wa(yt,tt,Gn,!1)}function cf(t,e,n){var i=dt;dt|=2;var a=gx(),s=_x();(yt!==t||tt!==e)&&(Gc=null,Rr(t,e)),e=!1;var r=It;e:do try{if(mt!==0&&Je!==null){var l=Je,o=zn;switch(mt){case 8:wp(),r=6;break e;case 3:case 2:case 9:case 6:qn.current===null&&(e=!0);var c=mt;if(mt=0,zn=null,rr(t,l,o,c),n&&Br){r=0;break e}break;default:c=mt,mt=0,zn=null,rr(t,l,o,c)}}Xy(),r=It;break}catch(h){px(t,h)}while(!0);return e&&t.shellSuspendCounter++,Ki=Cs=null,dt=i,Ge.H=a,Ge.A=s,Je===null&&(yt=null,tt=0,_u()),r}function Xy(){for(;Je!==null;)vx(Je)}function Wy(t,e){var n=dt;dt|=2;var i=gx(),a=_x();yt!==t||tt!==e?(Gc=null,Hc=Vn()+500,Rr(t,e)):Br=Yl(t,e);e:do try{if(mt!==0&&Je!==null){e=Je;var s=zn;t:switch(mt){case 1:mt=0,zn=null,rr(t,e,s,1);break;case 2:case 9:if(km(s)){mt=0,zn=null,hg(e);break}e=function(){mt!==2&&mt!==9||yt!==t||(mt=7),Ui(t)},s.then(e,e);break e;case 3:mt=7;break e;case 4:mt=5;break e;case 7:km(s)?(mt=0,zn=null,hg(e)):(mt=0,zn=null,rr(t,e,s,7));break;case 5:var r=null;switch(Je.tag){case 26:r=Je.memoizedState;case 5:case 27:var l=Je;if(r?zx(r):l.stateNode.complete){mt=0,zn=null;var o=l.sibling;if(o!==null)Je=o;else{var c=l.return;c!==null?(Je=c,Au(c)):Je=null}break t}}mt=0,zn=null,rr(t,e,s,5);break;case 6:mt=0,zn=null,rr(t,e,s,6);break;case 8:wp(),It=6;break e;default:throw Error(ae(462))}}qy();break}catch(h){px(t,h)}while(!0);return Ki=Cs=null,Ge.H=i,Ge.A=a,dt=n,Je!==null?0:(yt=null,tt=0,_u(),It)}function qy(){for(;Je!==null&&!gM();)vx(Je)}function vx(t){var e=Xv(t.alternate,t,la);t.memoizedProps=t.pendingProps,e===null?Au(t):Je=e}function hg(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=rg(n,e,e.pendingProps,e.type,void 0,tt);break;case 11:e=rg(n,e,e.pendingProps,e.type.render,e.ref,tt);break;case 5:pp(e);default:Wv(n,e),e=Je=W_(e,la),e=Xv(n,e,la)}t.memoizedProps=t.pendingProps,e===null?Au(t):Je=e}function rr(t,e,n,i){Ki=Cs=null,pp(e),dr=null,Pl=0;var a=e.return;try{if(Py(t,a,e,n,tt)){It=1,Fc(t,ni(n,t.current)),Je=null;return}}catch(s){if(a!==null)throw Je=a,s;It=1,Fc(t,ni(n,t.current)),Je=null;return}e.flags&32768?(st||i===1?t=!0:Br||tt&536870912?t=!1:(Ca=t=!0,(i===2||i===9||i===3||i===6)&&(i=qn.current,i!==null&&i.tag===13&&(i.flags|=16384))),xx(e,t)):Au(e)}function Au(t){var e=t;do{if(e.flags&32768){xx(e,Ca);return}t=e.return;var n=zy(e.alternate,e,la);if(n!==null){Je=n;return}if(e=e.sibling,e!==null){Je=e;return}Je=e=t}while(e!==null);It===0&&(It=5)}function xx(t,e){do{var n=By(t.alternate,t);if(n!==null){n.flags&=32767,Je=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Je=t;return}Je=t=n}while(t!==null);It=6,Je=null}function pg(t,e,n,i,a,s,r,l,o){t.cancelPendingCommit=null;do Ru();while(Wt!==0);if(dt&6)throw Error(ae(327));if(e!==null){if(e===t.current)throw Error(ae(177));if(s=e.lanes|e.childLanes,s|=ep,AM(t,n,s,r,l,o),t===yt&&(Je=yt=null,tt=0),Ar=e,za=t,ea=n,Dd=s,Ld=a,fx=i,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Qy(Ac,function(){return bx(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=Ge.T,Ge.T=null,a=ht.p,ht.p=2,r=dt,dt|=4;try{Hy(t,e,n)}finally{dt=r,ht.p=a,Ge.T=i}}Wt=1,Sx(),Mx(),yx()}}function Sx(){if(Wt===1){Wt=0;var t=za,e=Ar,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=Ge.T,Ge.T=null;var i=ht.p;ht.p=2;var a=dt;dt|=4;try{ix(e,t);var s=Fd,r=z_(t.containerInfo),l=s.focusedElem,o=s.selectionRange;if(r!==l&&l&&l.ownerDocument&&F_(l.ownerDocument.documentElement,l)){if(o!==null&&$h(l)){var c=o.start,h=o.end;if(h===void 0&&(h=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(h,l.value.length);else{var m=l.ownerDocument||document,u=m&&m.defaultView||window;if(u.getSelection){var p=u.getSelection(),x=l.textContent.length,S=Math.min(o.start,x),_=o.end===void 0?S:Math.min(o.end,x);!p.extend&&S>_&&(r=_,_=S,S=r);var f=Im(l,S),g=Im(l,_);if(f&&g&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var M=m.createRange();M.setStart(f.node,f.offset),p.removeAllRanges(),S>_?(p.addRange(M),p.extend(g.node,g.offset)):(M.setEnd(g.node,g.offset),p.addRange(M))}}}}for(m=[],p=l;p=p.parentNode;)p.nodeType===1&&m.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<m.length;l++){var y=m[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Kc=!!Id,Fd=Id=null}finally{dt=a,ht.p=i,Ge.T=n}}t.current=e,Wt=2}}function Mx(){if(Wt===2){Wt=0;var t=za,e=Ar,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=Ge.T,Ge.T=null;var i=ht.p;ht.p=2;var a=dt;dt|=4;try{Jv(t,e.alternate,e)}finally{dt=a,ht.p=i,Ge.T=n}}Wt=3}}function yx(){if(Wt===4||Wt===3){Wt=0,_M();var t=za,e=Ar,n=ea,i=fx;e.subtreeFlags&10256||e.flags&10256?Wt=5:(Wt=0,Ar=za=null,Ex(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(Fa=null),Wh(n),e=e.stateNode,kn&&typeof kn.onCommitFiberRoot=="function")try{kn.onCommitFiberRoot(ql,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Ge.T,a=ht.p,ht.p=2,Ge.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var l=i[r];s(l.value,{componentStack:l.stack})}}finally{Ge.T=e,ht.p=a}}ea&3&&Ru(),Ui(t),a=t.pendingLanes,n&261930&&a&42?t===Ud?Tl++:(Tl=0,Ud=t):Tl=0,to(0)}}function Ex(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Jl(e)))}function Ru(){return Sx(),Mx(),yx(),bx()}function bx(){if(Wt!==5)return!1;var t=za,e=Dd;Dd=0;var n=Wh(ea),i=Ge.T,a=ht.p;try{ht.p=32>n?32:n,Ge.T=null,n=Ld,Ld=null;var s=za,r=ea;if(Wt=0,Ar=za=null,ea=0,dt&6)throw Error(ae(331));var l=dt;if(dt|=4,ox(s.current),sx(s,s.current,r,n),dt=l,to(0,!1),kn&&typeof kn.onPostCommitFiberRoot=="function")try{kn.onPostCommitFiberRoot(ql,s)}catch{}return!0}finally{ht.p=a,Ge.T=i,Ex(t,e)}}function mg(t,e,n){e=ni(n,e),e=Ad(t.stateNode,e,2),t=Ia(t,e,2),t!==null&&(Zl(t,2),Ui(t))}function gt(t,e,n){if(t.tag===3)mg(t,t,n);else for(;e!==null;){if(e.tag===3){mg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fa===null||!Fa.has(i))){t=ni(n,t),n=Bv(2),i=Ia(e,n,2),i!==null&&(Hv(n,i,e,t),Zl(i,2),Ui(i));break}}e=e.return}}function uf(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new ky;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(Rp=!0,a.add(n),t=Yy.bind(null,t,e,n),e.then(t,t))}function Yy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,yt===t&&(tt&n)===n&&(It===4||It===3&&(tt&62914560)===tt&&300>Vn()-bu?!(dt&2)&&Rr(t,0):Cp|=n,Tr===tt&&(Tr=0)),Ui(t)}function Tx(t,e){e===0&&(e=g_()),t=Rs(t,e),t!==null&&(Zl(t,e),Ui(t))}function Zy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Tx(t,n)}function Ky(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(ae(314))}i!==null&&i.delete(e),Tx(t,n)}function Qy(t,e){return jh(t,e)}var kc=null,qs=null,Od=!1,jc=!1,ff=!1,Na=0;function Ui(t){t!==qs&&t.next===null&&(qs===null?kc=qs=t:qs=qs.next=t),jc=!0,Od||(Od=!0,$y())}function to(t,e){if(!ff&&jc){ff=!0;do for(var n=!1,i=kc;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,l=i.pingedLanes;s=(1<<31-jn(42|t)+1)-1,s&=a&~(r&~l),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,gg(i,s))}else s=tt,s=hu(i,i===yt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Yl(i,s)||(n=!0,gg(i,s));i=i.next}while(n);ff=!1}}function Jy(){Ax()}function Ax(){jc=Od=!1;var t=0;Na!==0&&cE()&&(t=Na);for(var e=Vn(),n=null,i=kc;i!==null;){var a=i.next,s=Rx(i,e);s===0?(i.next=null,n===null?kc=a:n.next=a,a===null&&(qs=n)):(n=i,(t!==0||s&3)&&(jc=!0)),i=a}Wt!==0&&Wt!==5||to(t),Na!==0&&(Na=0)}function Rx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-jn(s),l=1<<r,o=a[r];o===-1?(!(l&n)||l&i)&&(a[r]=TM(l,e)):o<=e&&(t.expiredLanes|=l),s&=~l}if(e=yt,n=tt,n=hu(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(mt===2||mt===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&zu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||Yl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&zu(i),Wh(n)){case 2:case 8:n=p_;break;case 32:n=Ac;break;case 268435456:n=m_;break;default:n=Ac}return i=Cx.bind(null,t),n=jh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&zu(i),t.callbackPriority=2,t.callbackNode=null,2}function Cx(t,e){if(Wt!==0&&Wt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Ru()&&t.callbackNode!==n)return null;var i=tt;return i=hu(t,t===yt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(hx(t,i,e),Rx(t,Vn()),t.callbackNode!=null&&t.callbackNode===n?Cx.bind(null,t):null)}function gg(t,e){if(Ru())return null;hx(t,e,!0)}function $y(){fE(function(){dt&6?jh(h_,Jy):Ax()})}function Np(){if(Na===0){var t=yr;t===0&&(t=po,po<<=1,!(po&261888)&&(po=256)),Na=t}return Na}function _g(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:nc(""+t)}function vg(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function eE(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=_g((a[On]||null).action),r=i.submitter;r&&(e=(e=r[On]||null)?_g(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var l=new pu("action","action",null,i,a);t.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Na!==0){var o=r?vg(a,r):new FormData(a);bd(n,{pending:!0,data:o,method:a.method,action:s},null,o)}}else typeof s=="function"&&(l.preventDefault(),o=r?vg(a,r):new FormData(a),bd(n,{pending:!0,data:o,method:a.method,action:s},s,o))},currentTarget:a}]})}}for(var df=0;df<dd.length;df++){var hf=dd[df],tE=hf.toLowerCase(),nE=hf[0].toUpperCase()+hf.slice(1);vi(tE,"on"+nE)}vi(H_,"onAnimationEnd");vi(G_,"onAnimationIteration");vi(V_,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(vy,"onTransitionRun");vi(xy,"onTransitionStart");vi(Sy,"onTransitionCancel");vi(k_,"onTransitionEnd");Sr("onMouseEnter",["mouseout","mouseover"]);Sr("onMouseLeave",["mouseout","mouseover"]);Sr("onPointerEnter",["pointerout","pointerover"]);Sr("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zl));function wx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var l=i[r],o=l.instance,c=l.currentTarget;if(l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(h){Cc(h)}a.currentTarget=null,s=o}else for(r=0;r<i.length;r++){if(l=i[r],o=l.instance,c=l.currentTarget,l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(h){Cc(h)}a.currentTarget=null,s=o}}}}function Qe(t,e){var n=e[ad];n===void 0&&(n=e[ad]=new Set);var i=t+"__bubble";n.has(i)||(Nx(e,t,2,!1),n.add(i))}function pf(t,e,n){var i=0;e&&(i|=4),Nx(n,t,i,e)}var bo="_reactListening"+Math.random().toString(36).slice(2);function Dp(t){if(!t[bo]){t[bo]=!0,M_.forEach(function(n){n!=="selectionchange"&&(iE.has(n)||pf(n,!1,t),pf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[bo]||(e[bo]=!0,pf("selectionchange",!1,e))}}function Nx(t,e,n,i){switch(kx(e)){case 2:var a=DE;break;case 8:a=LE;break;default:a=Pp}n=a.bind(null,e,n,t),a=void 0,!cd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function mf(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var l=i.stateNode.containerInfo;if(l===a)break;if(r===4)for(r=i.return;r!==null;){var o=r.tag;if((o===3||o===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;l!==null;){if(r=Qs(l),r===null)return;if(o=r.tag,o===5||o===6||o===26||o===27){i=s=r;continue e}l=l.parentNode}}i=i.return}w_(function(){var c=s,h=Zh(n),m=[];e:{var u=j_.get(t);if(u!==void 0){var p=pu,x=t;switch(t){case"keypress":if(ac(n)===0)break e;case"keydown":case"keyup":p=KM;break;case"focusin":x="focus",p=ku;break;case"focusout":x="blur",p=ku;break;case"beforeblur":case"afterblur":p=ku;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=zM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=$M;break;case H_:case G_:case V_:p=GM;break;case k_:p=ty;break;case"scroll":case"scrollend":p=IM;break;case"wheel":p=iy;break;case"copy":case"cut":case"paste":p=kM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Cm;break;case"toggle":case"beforetoggle":p=sy}var S=(e&4)!==0,_=!S&&(t==="scroll"||t==="scrollend"),f=S?u!==null?u+"Capture":null:u;S=[];for(var g=c,M;g!==null;){var y=g;if(M=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||M===null||f===null||(y=Nl(g,f),y!=null&&S.push(Bl(g,y,M))),_)break;g=g.return}0<S.length&&(u=new p(u,x,null,n,h),m.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==od&&(x=n.relatedTarget||n.fromElement)&&(Qs(x)||x[Pr]))break e;if((p||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,p?(x=n.relatedTarget||n.toElement,p=c,x=x?Qs(x):null,x!==null&&(_=Wl(x),S=x.tag,x!==_||S!==5&&S!==27&&S!==6)&&(x=null)):(p=null,x=c),p!==x)){if(S=Am,y="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(S=Cm,y="onPointerLeave",f="onPointerEnter",g="pointer"),_=p==null?u:ll(p),M=x==null?u:ll(x),u=new S(y,g+"leave",p,n,h),u.target=_,u.relatedTarget=M,y=null,Qs(h)===c&&(S=new S(f,g+"enter",x,n,h),S.target=M,S.relatedTarget=_,y=S),_=y,p&&x)t:{for(S=aE,f=p,g=x,M=0,y=f;y;y=S(y))M++;y=0;for(var C=g;C;C=S(C))y++;for(;0<M-y;)f=S(f),M--;for(;0<y-M;)g=S(g),y--;for(;M--;){if(f===g||g!==null&&f===g.alternate){S=f;break t}f=S(f),g=S(g)}S=null}else S=null;p!==null&&xg(m,u,p,S,!1),x!==null&&_!==null&&xg(m,_,x,S,!0)}}e:{if(u=c?ll(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=Lm;else if(Dm(u))if(P_)A=my;else{A=hy;var v=dy}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Yh(c.elementType)&&(A=Lm):A=py;if(A&&(A=A(t,c))){O_(m,A,n,h);break e}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&ld(u,"number",u.value)}switch(v=c?ll(c):window,t){case"focusin":(Dm(v)||v.contentEditable==="true")&&(er=v,ud=c,gl=null);break;case"focusout":gl=ud=er=null;break;case"mousedown":fd=!0;break;case"contextmenu":case"mouseup":case"dragend":fd=!1,Fm(m,n,h);break;case"selectionchange":if(_y)break;case"keydown":case"keyup":Fm(m,n,h)}var b;if(Jh)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else $s?L_(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(D_&&n.locale!=="ko"&&($s||w!=="onCompositionStart"?w==="onCompositionEnd"&&$s&&(b=N_()):(Ra=h,Kh="value"in Ra?Ra.value:Ra.textContent,$s=!0)),v=Xc(c,w),0<v.length&&(w=new Rm(w,t,null,n,h),m.push({event:w,listeners:v}),b?w.data=b:(b=U_(n),b!==null&&(w.data=b)))),(b=ly?oy(t,n):cy(t,n))&&(w=Xc(c,"onBeforeInput"),0<w.length&&(v=new Rm("onBeforeInput","beforeinput",null,n,h),m.push({event:v,listeners:w}),v.data=b)),eE(m,t,c,n,h)}wx(m,e)})}function Bl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Xc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Nl(t,n),a!=null&&i.unshift(Bl(t,a,s)),a=Nl(t,e),a!=null&&i.push(Bl(t,a,s))),t.tag===3)return i;t=t.return}return[]}function aE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xg(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var l=n,o=l.alternate,c=l.stateNode;if(l=l.tag,o!==null&&o===i)break;l!==5&&l!==26&&l!==27||c===null||(o=c,a?(c=Nl(n,s),c!=null&&r.unshift(Bl(n,c,o))):a||(c=Nl(n,s),c!=null&&r.push(Bl(n,c,o)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var sE=/\r\n?/g,rE=/\u0000|\uFFFD/g;function Sg(t){return(typeof t=="string"?t:""+t).replace(sE,`
`).replace(rE,"")}function Dx(t,e){return e=Sg(e),Sg(t)===e}function _t(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||Mr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&Mr(t,""+i);break;case"className":_o(t,"class",i);break;case"tabIndex":_o(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":_o(t,n,i);break;case"style":C_(t,i,s);break;case"data":if(e!=="object"){_o(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=nc(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&_t(t,e,"name",a.name,a,null),_t(t,e,"formEncType",a.formEncType,a,null),_t(t,e,"formMethod",a.formMethod,a,null),_t(t,e,"formTarget",a.formTarget,a,null)):(_t(t,e,"encType",a.encType,a,null),_t(t,e,"method",a.method,a,null),_t(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=nc(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Zi);break;case"onScroll":i!=null&&Qe("scroll",t);break;case"onScrollEnd":i!=null&&Qe("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ae(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ae(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=nc(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":Qe("beforetoggle",t),Qe("toggle",t),tc(t,"popover",i);break;case"xlinkActuate":Pi(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Pi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Pi(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Pi(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Pi(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Pi(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":tc(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=OM.get(n)||n,tc(t,n,i))}}function Pd(t,e,n,i,a,s){switch(n){case"style":C_(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ae(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ae(60));t.innerHTML=n}}break;case"children":typeof i=="string"?Mr(t,i):(typeof i=="number"||typeof i=="bigint")&&Mr(t,""+i);break;case"onScroll":i!=null&&Qe("scroll",t);break;case"onScrollEnd":i!=null&&Qe("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!y_.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[On]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):tc(t,n,i)}}}function un(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Qe("error",t),Qe("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:_t(t,e,s,r,n,null)}}a&&_t(t,e,"srcSet",n.srcSet,n,null),i&&_t(t,e,"src",n.src,n,null);return;case"input":Qe("invalid",t);var l=s=r=a=null,o=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":o=h;break;case"defaultChecked":c=h;break;case"value":s=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ae(137,e));break;default:_t(t,e,i,h,n,null)}}T_(t,s,l,o,c,r,a,!1);return;case"select":Qe("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":s=l;break;case"defaultValue":r=l;break;case"multiple":i=l;default:_t(t,e,a,l,n,null)}e=s,n=r,t.multiple=!!i,e!=null?cr(t,!!i,e,!1):n!=null&&cr(t,!!i,n,!0);return;case"textarea":Qe("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":a=l;break;case"children":s=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(ae(91));break;default:_t(t,e,r,l,n,null)}R_(t,i,a,s);return;case"option":for(o in n)if(n.hasOwnProperty(o)&&(i=n[o],i!=null))switch(o){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_t(t,e,o,i,n,null)}return;case"dialog":Qe("beforetoggle",t),Qe("toggle",t),Qe("cancel",t),Qe("close",t);break;case"iframe":case"object":Qe("load",t);break;case"video":case"audio":for(i=0;i<zl.length;i++)Qe(zl[i],t);break;case"image":Qe("error",t),Qe("load",t);break;case"details":Qe("toggle",t);break;case"embed":case"source":case"link":Qe("error",t),Qe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ae(137,e));default:_t(t,e,c,i,n,null)}return;default:if(Yh(e)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Pd(t,e,h,i,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null&&_t(t,e,l,i,n,null))}function lE(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,l=null,o=null,c=null,h=null;for(p in n){var m=n[p];if(n.hasOwnProperty(p)&&m!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":o=m;default:i.hasOwnProperty(p)||_t(t,e,p,null,i,m)}}for(var u in i){var p=i[u];if(m=n[u],i.hasOwnProperty(u)&&(p!=null||m!=null))switch(u){case"type":s=p;break;case"name":a=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(ae(137,e));break;default:p!==m&&_t(t,e,u,p,i,m)}}rd(t,r,l,o,c,h,s,a);return;case"select":p=r=l=u=null;for(s in n)if(o=n[s],n.hasOwnProperty(s)&&o!=null)switch(s){case"value":break;case"multiple":p=o;default:i.hasOwnProperty(s)||_t(t,e,s,null,i,o)}for(a in i)if(s=i[a],o=n[a],i.hasOwnProperty(a)&&(s!=null||o!=null))switch(a){case"value":u=s;break;case"defaultValue":l=s;break;case"multiple":r=s;default:s!==o&&_t(t,e,a,s,i,o)}e=l,n=r,i=p,u!=null?cr(t,!!n,u,!1):!!i!=!!n&&(e!=null?cr(t,!!n,e,!0):cr(t,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:_t(t,e,l,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":u=a;break;case"defaultValue":p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(ae(91));break;default:a!==s&&_t(t,e,r,a,i,s)}A_(t,u,p);return;case"option":for(var x in n)if(u=n[x],n.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:_t(t,e,x,null,i,u)}for(o in i)if(u=i[o],p=n[o],i.hasOwnProperty(o)&&u!==p&&(u!=null||p!=null))switch(o){case"selected":t.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:_t(t,e,o,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&_t(t,e,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ae(137,e));break;default:_t(t,e,c,u,i,p)}return;default:if(Yh(e)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&Pd(t,e,_,void 0,i,u);for(h in i)u=i[h],p=n[h],!i.hasOwnProperty(h)||u===p||u===void 0&&p===void 0||Pd(t,e,h,u,i,p);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&_t(t,e,f,null,i,u);for(m in i)u=i[m],p=n[m],!i.hasOwnProperty(m)||u===p||u==null&&p==null||_t(t,e,m,u,i,p)}function Mg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,l=a.duration;if(s&&l&&Mg(r)){for(r=0,l=a.responseEnd,i+=1;i<n.length;i++){var o=n[i],c=o.startTime;if(c>l)break;var h=o.transferSize,m=o.initiatorType;h&&Mg(m)&&(o=o.responseEnd,r+=h*(o<l?1:(l-c)/(o-c)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Id=null,Fd=null;function Wc(t){return t.nodeType===9?t:t.ownerDocument}function yg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function zd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gf=null;function cE(){var t=window.event;return t&&t.type==="popstate"?t===gf?!1:(gf=t,!0):(gf=null,!1)}var Ux=typeof setTimeout=="function"?setTimeout:void 0,uE=typeof clearTimeout=="function"?clearTimeout:void 0,Eg=typeof Promise=="function"?Promise:void 0,fE=typeof queueMicrotask=="function"?queueMicrotask:typeof Eg<"u"?function(t){return Eg.resolve(null).then(t).catch(dE)}:Ux;function dE(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function bg(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),wr(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Al(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Al(n);for(var s=n.firstChild;s;){var r=s.nextSibling,l=s.nodeName;s[Kl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&Al(t.ownerDocument.body);n=a}while(n);wr(e)}function Tg(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Bd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Bd(n),qh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function hE(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Kl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=ri(t.nextSibling),t===null)break}return null}function pE(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ri(t.nextSibling),t===null))return null;return t}function Ox(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ri(t.nextSibling),t===null))return null;return t}function Hd(t){return t.data==="$?"||t.data==="$~"}function Gd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function mE(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function ri(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Vd=null;function Ag(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return ri(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Rg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Px(t,e,n){switch(e=Wc(n),t){case"html":if(t=e.documentElement,!t)throw Error(ae(452));return t;case"head":if(t=e.head,!t)throw Error(ae(453));return t;case"body":if(t=e.body,!t)throw Error(ae(454));return t;default:throw Error(ae(451))}}function Al(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);qh(t)}var li=new Map,Cg=new Set;function qc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var oa=ht.d;ht.d={f:gE,r:_E,D:vE,C:xE,L:SE,m:ME,X:EE,S:yE,M:bE};function gE(){var t=oa.f(),e=Tu();return t||e}function _E(t){var e=Ir(t);e!==null&&e.tag===5&&e.type==="form"?Cv(e):oa.r(t)}var Hr=typeof document>"u"?null:document;function Ix(t,e,n){var i=Hr;if(i&&typeof e=="string"&&e){var a=ti(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Cg.has(a)||(Cg.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),un(e,"link",t),tn(e),i.head.appendChild(e)))}}function vE(t){oa.D(t),Ix("dns-prefetch",t,null)}function xE(t,e){oa.C(t,e),Ix("preconnect",t,e)}function SE(t,e,n){oa.L(t,e,n);var i=Hr;if(i&&t&&e){var a='link[rel="preload"][as="'+ti(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+ti(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+ti(n.imageSizes)+'"]')):a+='[href="'+ti(t)+'"]';var s=a;switch(e){case"style":s=Cr(t);break;case"script":s=Gr(t)}li.has(s)||(t=wt({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),li.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector(no(s))||e==="script"&&i.querySelector(io(s))||(e=i.createElement("link"),un(e,"link",t),tn(e),i.head.appendChild(e)))}}function ME(t,e){oa.m(t,e);var n=Hr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+ti(i)+'"][href="'+ti(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Gr(t)}if(!li.has(s)&&(t=wt({rel:"modulepreload",href:t},e),li.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(io(s)))return}i=n.createElement("link"),un(i,"link",t),tn(i),n.head.appendChild(i)}}}function yE(t,e,n){oa.S(t,e,n);var i=Hr;if(i&&t){var a=or(i).hoistableStyles,s=Cr(t);e=e||"default";var r=a.get(s);if(!r){var l={loading:0,preload:null};if(r=i.querySelector(no(s)))l.loading=5;else{t=wt({rel:"stylesheet",href:t,"data-precedence":e},n),(n=li.get(s))&&Lp(t,n);var o=r=i.createElement("link");tn(o),un(o,"link",t),o._p=new Promise(function(c,h){o.onload=c,o.onerror=h}),o.addEventListener("load",function(){l.loading|=1}),o.addEventListener("error",function(){l.loading|=2}),l.loading|=4,dc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:l},a.set(s,r)}}}function EE(t,e){oa.X(t,e);var n=Hr;if(n&&t){var i=or(n).hoistableScripts,a=Gr(t),s=i.get(a);s||(s=n.querySelector(io(a)),s||(t=wt({src:t,async:!0},e),(e=li.get(a))&&Up(t,e),s=n.createElement("script"),tn(s),un(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function bE(t,e){oa.M(t,e);var n=Hr;if(n&&t){var i=or(n).hoistableScripts,a=Gr(t),s=i.get(a);s||(s=n.querySelector(io(a)),s||(t=wt({src:t,async:!0,type:"module"},e),(e=li.get(a))&&Up(t,e),s=n.createElement("script"),tn(s),un(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function wg(t,e,n,i){var a=(a=Ua.current)?qc(a):null;if(!a)throw Error(ae(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Cr(n.href),n=or(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Cr(n.href);var s=or(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector(no(t)))&&!s._p&&(r.instance=s,r.state.loading=5),li.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},li.set(t,n),s||TE(a,t,n,r.state))),e&&i===null)throw Error(ae(528,""));return r}if(e&&i!==null)throw Error(ae(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Gr(n),n=or(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ae(444,t))}}function Cr(t){return'href="'+ti(t)+'"'}function no(t){return'link[rel="stylesheet"]['+t+"]"}function Fx(t){return wt({},t,{"data-precedence":t.precedence,precedence:null})}function TE(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),un(e,"link",n),tn(e),t.head.appendChild(e))}function Gr(t){return'[src="'+ti(t)+'"]'}function io(t){return"script[async]"+t}function Ng(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+ti(n.href)+'"]');if(i)return e.instance=i,tn(i),i;var a=wt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),tn(i),un(i,"style",a),dc(i,n.precedence,t),e.instance=i;case"stylesheet":a=Cr(n.href);var s=t.querySelector(no(a));if(s)return e.state.loading|=4,e.instance=s,tn(s),s;i=Fx(n),(a=li.get(a))&&Lp(i,a),s=(t.ownerDocument||t).createElement("link"),tn(s);var r=s;return r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),un(s,"link",i),e.state.loading|=4,dc(s,n.precedence,t),e.instance=s;case"script":return s=Gr(n.src),(a=t.querySelector(io(s)))?(e.instance=a,tn(a),a):(i=n,(a=li.get(s))&&(i=wt({},n),Up(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),tn(a),un(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(ae(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,dc(i,n.precedence,t));return e.instance}function dc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var l=i[r];if(l.dataset.precedence===e)s=l;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Lp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Up(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var hc=null;function Dg(t,e,n){if(hc===null){var i=new Map,a=hc=new Map;a.set(n,i)}else a=hc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[Kl]||s[rn]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var l=i.get(r);l?l.push(s):i.set(r,[s])}}return i}function Lg(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function AE(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function zx(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function RE(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Cr(i.href),s=e.querySelector(no(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Yc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,tn(s);return}s=e.ownerDocument||e,i=Fx(i),(a=li.get(a))&&Lp(i,a),s=s.createElement("link"),tn(s);var r=s;r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),un(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&!(n.state.loading&3)&&(t.count++,n=Yc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var _f=0;function CE(t,e){return t.stylesheets&&t.count===0&&pc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&pc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&_f===0&&(_f=62500*oE());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&pc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>_f?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Yc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)pc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Zc=null;function pc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zc=new Map,e.forEach(wE,t),Zc=null,Yc.call(t))}function wE(t,e){if(!(e.state.loading&4)){var n=Zc.get(t);if(n)var i=n.get(null);else{n=new Map,Zc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Yc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Hl={$$typeof:Yi,Provider:null,Consumer:null,_currentValue:cs,_currentValue2:cs,_threadCount:0};function NE(t,e,n,i,a,s,r,l,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bu(0),this.hiddenUpdates=Bu(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Bx(t,e,n,i,a,s,r,l,o,c,h,m){return t=new NE(t,e,n,r,o,c,h,m,l),e=1,s===!0&&(e|=24),s=Hn(3,null,null,e),t.current=s,s.stateNode=t,e=sp(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},op(s),t}function Hx(t){return t?(t=ir,t):ir}function Gx(t,e,n,i,a,s){a=Hx(a),i.context===null?i.context=a:i.pendingContext=a,i=Pa(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Ia(t,i,e),n!==null&&(Ln(n,t,e),vl(n,t,e))}function Ug(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Op(t,e){Ug(t,e),(t=t.alternate)&&Ug(t,e)}function Vx(t){if(t.tag===13||t.tag===31){var e=Rs(t,67108864);e!==null&&Ln(e,t,67108864),Op(t,67108864)}}function Og(t){if(t.tag===13||t.tag===31){var e=Xn();e=Xh(e);var n=Rs(t,e);n!==null&&Ln(n,t,e),Op(t,e)}}var Kc=!0;function DE(t,e,n,i){var a=Ge.T;Ge.T=null;var s=ht.p;try{ht.p=2,Pp(t,e,n,i)}finally{ht.p=s,Ge.T=a}}function LE(t,e,n,i){var a=Ge.T;Ge.T=null;var s=ht.p;try{ht.p=8,Pp(t,e,n,i)}finally{ht.p=s,Ge.T=a}}function Pp(t,e,n,i){if(Kc){var a=kd(i);if(a===null)mf(t,e,i,Qc,n),Pg(t,i);else if(OE(a,t,e,n,i))i.stopPropagation();else if(Pg(t,i),e&4&&-1<UE.indexOf(t)){for(;a!==null;){var s=Ir(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ss(s.pendingLanes);if(r!==0){var l=s;for(l.pendingLanes|=2,l.entangledLanes|=2;r;){var o=1<<31-jn(r);l.entanglements[1]|=o,r&=~o}Ui(s),!(dt&6)&&(Hc=Vn()+500,to(0))}}break;case 31:case 13:l=Rs(s,2),l!==null&&Ln(l,s,2),Tu(),Op(s,2)}if(s=kd(i),s===null&&mf(t,e,i,Qc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else mf(t,e,i,null,n)}}function kd(t){return t=Zh(t),Ip(t)}var Qc=null;function Ip(t){if(Qc=null,t=Qs(t),t!==null){var e=Wl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=o_(e),t!==null)return t;t=null}else if(n===31){if(t=c_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Qc=t,null}function kx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vM()){case h_:return 2;case p_:return 8;case Ac:case xM:return 32;case m_:return 268435456;default:return 32}default:return 32}}var jd=!1,Ba=null,Ha=null,Ga=null,Gl=new Map,Vl=new Map,ba=[],UE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pg(t,e){switch(t){case"focusin":case"focusout":Ba=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Ga=null;break;case"pointerover":case"pointerout":Gl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vl.delete(e.pointerId)}}function Jr(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=Ir(e),e!==null&&Vx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function OE(t,e,n,i,a){switch(e){case"focusin":return Ba=Jr(Ba,t,e,n,i,a),!0;case"dragenter":return Ha=Jr(Ha,t,e,n,i,a),!0;case"mouseover":return Ga=Jr(Ga,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Gl.set(s,Jr(Gl.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Vl.set(s,Jr(Vl.get(s)||null,t,e,n,i,a)),!0}return!1}function jx(t){var e=Qs(t.target);if(e!==null){var n=Wl(e);if(n!==null){if(e=n.tag,e===13){if(e=o_(n),e!==null){t.blockedOn=e,xm(t.priority,function(){Og(n)});return}}else if(e===31){if(e=c_(n),e!==null){t.blockedOn=e,xm(t.priority,function(){Og(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=kd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);od=i,n.target.dispatchEvent(i),od=null}else return e=Ir(n),e!==null&&Vx(e),t.blockedOn=n,!1;e.shift()}return!0}function Ig(t,e,n){mc(t)&&n.delete(e)}function PE(){jd=!1,Ba!==null&&mc(Ba)&&(Ba=null),Ha!==null&&mc(Ha)&&(Ha=null),Ga!==null&&mc(Ga)&&(Ga=null),Gl.forEach(Ig),Vl.forEach(Ig)}function To(t,e){t.blockedOn===e&&(t.blockedOn=null,jd||(jd=!0,qt.unstable_scheduleCallback(qt.unstable_NormalPriority,PE)))}var Ao=null;function Fg(t){Ao!==t&&(Ao=t,qt.unstable_scheduleCallback(qt.unstable_NormalPriority,function(){Ao===t&&(Ao=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(Ip(i||n)===null)continue;break}var s=Ir(n);s!==null&&(t.splice(e,3),e-=3,bd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function wr(t){function e(o){return To(o,t)}Ba!==null&&To(Ba,t),Ha!==null&&To(Ha,t),Ga!==null&&To(Ga,t),Gl.forEach(e),Vl.forEach(e);for(var n=0;n<ba.length;n++){var i=ba[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<ba.length&&(n=ba[0],n.blockedOn===null);)jx(n),n.blockedOn===null&&ba.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[On]||null;if(typeof s=="function")r||Fg(n);else if(r){var l=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[On]||null)l=r.formAction;else if(Ip(a)!==null)continue}else l=r.action;typeof l=="function"?n[i+1]=l:(n.splice(i,3),i-=3),Fg(n)}}}function Xx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Fp(t){this._internalRoot=t}Cu.prototype.render=Fp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ae(409));var n=e.current,i=Xn();Gx(n,i,t,e,null,null)};Cu.prototype.unmount=Fp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Gx(t.current,2,null,t,null,null),Tu(),e[Pr]=null}};function Cu(t){this._internalRoot=t}Cu.prototype.unstable_scheduleHydration=function(t){if(t){var e=S_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ba.length&&e!==0&&e<ba[n].priority;n++);ba.splice(n,0,t),n===0&&jx(t)}};var zg=r_.version;if(zg!=="19.2.7")throw Error(ae(527,zg,"19.2.7"));ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ae(188)):(t=Object.keys(t).join(","),Error(ae(268,t)));return t=fM(e),t=t!==null?u_(t):null,t=t===null?null:t.stateNode,t};var IE={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:Ge,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ro=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ro.isDisabled&&Ro.supportsFiber)try{ql=Ro.inject(IE),kn=Ro}catch{}}fu.createRoot=function(t,e){if(!l_(t))throw Error(ae(299));var n=!1,i="",a=Iv,s=Fv,r=zv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bx(t,1,!1,null,null,n,i,null,a,s,r,Xx),t[Pr]=e.current,Dp(t),new Fp(e)};fu.hydrateRoot=function(t,e,n){if(!l_(t))throw Error(ae(299));var i=!1,a="",s=Iv,r=Fv,l=zv,o=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(o=n.formState)),e=Bx(t,1,!0,e,n??null,i,a,o,s,r,l,Xx),e.context=Hx(null),n=e.current,i=Xn(),i=Xh(i),a=Pa(i),a.callback=null,Ia(n,a,i),n=i,e.current.lanes=n,Zl(e,n),Ui(e),t[Pr]=e.current,Dp(t),new Cu(e)};fu.version="19.2.7";function Wx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wx)}catch(t){console.error(t)}}Wx(),e_.exports=fu;var FE=e_.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zp="187",zE=0,Bg=1,BE=2,gc=1,HE=2,ul=3,xs=0,Un=1,qi=2,mr=0,Rl=1,Hg=2,Gg=3,Vg=4,qx=5,os=100,GE=101,VE=102,kE=103,jE=104,XE=200,Xd=201,WE=202,qE=203,Bp=204,Jc=205,YE=206,ZE=207,KE=208,QE=209,JE=210,$E=211,eb=212,tb=213,nb=214,Wd=0,qd=1,Yd=2,kl=3,Zd=4,Kd=5,Qd=6,Jd=7,Yx=0,ib=1,ab=2,ta=0,Zx=1,Kx=2,Qx=3,Jx=4,$x=5,eS=6,tS=7,nS=300,Nr=301,jl=302,vf=303,xf=304,$d=1e3,Qi=1001,eh=1002,cn=1003,sb=1004,Co=1005,Dn=1006,Sf=1007,Da=1008,ai=1009,iS=1010,aS=1011,Xl=1012,Hp=1013,Ni=1014,Ai=1015,Di=1016,Gp=1017,Vp=1018,Dr=1020,sS=35902,rS=35899,lS=1021,oS=1022,Ri=1023,qa=1026,La=1027,cS=1028,kp=1029,Ss=1030,jp=1031,Xp=1033,_c=33776,vc=33777,xc=33778,Sc=33779,th=35840,nh=35841,ih=35842,ah=35843,sh=36196,rh=37492,lh=37496,oh=37488,ch=37489,$c=37490,uh=37491,fh=37808,dh=37809,hh=37810,ph=37811,mh=37812,gh=37813,_h=37814,vh=37815,xh=37816,Sh=37817,Mh=37818,yh=37819,Eh=37820,bh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,wh=36284,eu=36285,Nh=36286,rb=3200,kg=0,lb=1,Ta="",Qn="srgb",tu="srgb-linear",nu="linear",pt="srgb",Mf=7680,ob=519,cb=512,ub=513,fb=514,uS=515,db=516,hb=517,fS=518,dS=519,pb=35044,jg="300 es",mi=2e3,iu=2001;function mb(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function au(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gb(){const t=au("canvas");return t.style.display="block",t}const Xg={};function Wg(...t){const e="THREE."+t.shift();console.log(e,...t)}function hS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function He(...t){t=hS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ft(...t){t=hS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Mc(...t){const e=t.join(" ");e in Xg||(Xg[e]=!0,He(...t))}function _b(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const vb={[Wd]:Wd,[Yd]:Qd,[Zd]:Zd,[kl]:Kd,[qd]:qd,[Qd]:Yd,[Jd]:Jd,[Kd]:kl};class ws{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=Math.PI/180,Dh=180/Math.PI;function ao(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function at(t,e,n){return Math.max(e,Math.min(n,t))}function xb(t,e){return(t%e+e)%e}function Ef(t,e,n){return(1-n)*t+n*e}function Sb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Wp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mb(t,e){if(e.constructor===Float32Array)return t;const n=Wp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function yb(t,e){if(e.constructor===Float32Array)return t;const n=Wp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Jp=class Jp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jp.prototype.isVector2=!0;let rt=Jp;class Vr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,l){let o=i[a+0],c=i[a+1],h=i[a+2],m=i[a+3],u=s[r+0],p=s[r+1],x=s[r+2],S=s[r+3];if(m!==S||o!==u||c!==p||h!==x){let _=o*u+c*p+h*x+m*S;_<0&&(u=-u,p=-p,x=-x,S=-S,_=-_);let f=1-l;if(_<.9995){const g=Math.acos(_),M=Math.sin(g);f=Math.sin(f*g)/M,l=Math.sin(l*g)/M,o=o*f+u*l,c=c*f+p*l,h=h*f+x*l,m=m*f+S*l}else{o=o*f+u*l,c=c*f+p*l,h=h*f+x*l,m=m*f+S*l;const g=1/Math.sqrt(o*o+c*c+h*h+m*m);o*=g,c*=g,h*=g,m*=g}}e[n]=o,e[n+1]=c,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,a,s,r){const l=i[a],o=i[a+1],c=i[a+2],h=i[a+3],m=s[r],u=s[r+1],p=s[r+2],x=s[r+3];return e[n]=l*x+h*m+o*p-c*u,e[n+1]=o*x+h*u+c*m-l*p,e[n+2]=c*x+h*p+l*u-o*m,e[n+3]=h*x-l*m-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(a/2),m=l(s/2),u=o(i/2),p=o(a/2),x=o(s/2);switch(r){case"XYZ":this._x=u*h*m+c*p*x,this._y=c*p*m-u*h*x,this._z=c*h*x+u*p*m,this._w=c*h*m-u*p*x;break;case"YXZ":this._x=u*h*m+c*p*x,this._y=c*p*m-u*h*x,this._z=c*h*x-u*p*m,this._w=c*h*m+u*p*x;break;case"ZXY":this._x=u*h*m-c*p*x,this._y=c*p*m+u*h*x,this._z=c*h*x+u*p*m,this._w=c*h*m-u*p*x;break;case"ZYX":this._x=u*h*m-c*p*x,this._y=c*p*m+u*h*x,this._z=c*h*x-u*p*m,this._w=c*h*m+u*p*x;break;case"YZX":this._x=u*h*m+c*p*x,this._y=c*p*m+u*h*x,this._z=c*h*x-u*p*m,this._w=c*h*m-u*p*x;break;case"XZY":this._x=u*h*m-c*p*x,this._y=c*p*m-u*h*x,this._z=c*h*x+u*p*m,this._w=c*h*m+u*p*x;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],l=n[5],o=n[9],c=n[2],h=n[6],m=n[10],u=i+l+m;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>l&&i>m){const p=2*Math.sqrt(1+i-l-m);this._w=(h-o)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(l>m){const p=2*Math.sqrt(1+l-i-m);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(o+h)/p}else{const p=2*Math.sqrt(1+m-i-l);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,l=n._x,o=n._y,c=n._z,h=n._w;return this._x=i*h+r*l+a*c-s*o,this._y=a*h+r*o+s*l-i*c,this._z=s*h+r*c+i*o-a*l,this._w=r*h-i*l-a*o-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,s=-s,r=-r,l=-l);let o=1-n;if(l<.9995){const c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,n=Math.sin(n*c)/h,this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $p=class $p{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(qg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(qg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*a-l*i),h=2*(l*n-s*a),m=2*(s*i-r*n);return this.x=n+o*c+r*m-l*h,this.y=i+o*h+l*c-s*m,this.z=a+o*m+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,l=n.y,o=n.z;return this.x=a*o-s*l,this.y=s*r-i*o,this.z=i*l-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bf.copy(this).projectOnVector(e),this.sub(bf)}reflect(e){return this.sub(bf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$p.prototype.isVector3=!0;let q=$p;const bf=new q,qg=new Vr,em=class em{constructor(e,n,i,a,s,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c)}set(e,n,i,a,s,r,l,o,c){const h=this.elements;return h[0]=e,h[1]=a,h[2]=l,h[3]=n,h[4]=s,h[5]=o,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[3],o=i[6],c=i[1],h=i[4],m=i[7],u=i[2],p=i[5],x=i[8],S=a[0],_=a[3],f=a[6],g=a[1],M=a[4],y=a[7],C=a[2],A=a[5],v=a[8];return s[0]=r*S+l*g+o*C,s[3]=r*_+l*M+o*A,s[6]=r*f+l*y+o*v,s[1]=c*S+h*g+m*C,s[4]=c*_+h*M+m*A,s[7]=c*f+h*y+m*v,s[2]=u*S+p*g+x*C,s[5]=u*_+p*M+x*A,s[8]=u*f+p*y+x*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return n*r*h-n*l*c-i*s*h+i*l*o+a*s*c-a*r*o}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],m=h*r-l*c,u=l*o-h*s,p=c*s-r*o,x=n*m+i*u+a*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=m*S,e[1]=(a*c-h*i)*S,e[2]=(l*i-a*r)*S,e[3]=u*S,e[4]=(h*n-a*o)*S,e[5]=(a*s-l*n)*S,e[6]=p*S,e[7]=(i*o-c*n)*S,e[8]=(r*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,l){const o=Math.cos(s),c=Math.sin(s);return this.set(i*o,i*c,-i*(o*r+c*l)+r+e,-a*c,a*o,-a*(-c*r+o*l)+l+n,0,0,1),this}scale(e,n){return Mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(e,n)),this}rotate(e){return Mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-e)),this}translate(e,n){return Mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};em.prototype.isMatrix3=!0;let Ve=em;const Tf=new Ve,Yg=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zg=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eb(){const t={enabled:!0,workingColorSpace:tu,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(a.r=na(a.r),a.g=na(a.g),a.b=na(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(a.r=gr(a.r),a.g=gr(a.g),a.b=gr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ta?nu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[tu]:{primaries:e,whitePoint:i,transfer:nu,toXYZ:Yg,fromXYZ:Zg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Yg,fromXYZ:Zg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),t}const it=Eb();function na(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function gr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ls;class bb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=au("canvas")),Ls.width=e.width,Ls.height=e.height;const a=Ls.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=au("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=na(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(na(n[i]/255)*255):n[i]=na(n[i]);return{data:n,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tb=0;class qp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,l=a.length;r<l;r++)a[r].isDataTexture?s.push(Af(a[r].image)):s.push(Af(a[r]))}else s=Af(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function Af(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?bb.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let Ab=0;const Rf=new q;class En extends ws{constructor(e=En.DEFAULT_IMAGE,n=En.DEFAULT_MAPPING,i=Qi,a=Qi,s=Dn,r=Da,l=Ri,o=ai,c=En.DEFAULT_ANISOTROPY,h=Ta){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=ao(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){He(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){He(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $d:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $d:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=nS;En.DEFAULT_ANISOTROPY=1;const tm=class tm{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const o=e.elements,c=o[0],h=o[4],m=o[8],u=o[1],p=o[5],x=o[9],S=o[2],_=o[6],f=o[10];if(Math.abs(h-u)<.01&&Math.abs(m-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,y=(p+1)/2,C=(f+1)/2,A=(h+u)/4,v=(m+S)/4,b=(x+_)/4;return M>y&&M>C?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=A/i,s=v/i):y>C?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=A/a,s=b/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=v/s,a=b/s),this.set(i,a,s,n),this}let g=Math.sqrt((_-x)*(_-x)+(m-S)*(m-S)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(_-x)/g,this.y=(m-S)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this.w=at(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this.w=at(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tm.prototype.isVector4=!0;let Ut=tm;class Rb extends ws{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new En({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new qp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Rb{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class pS extends En{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=cn,this.minFilter=cn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cb extends En{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=cn,this.minFilter=cn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const cu=class cu{constructor(e,n,i,a,s,r,l,o,c,h,m,u,p,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c,h,m,u,p,x,S,_)}set(e,n,i,a,s,r,l,o,c,h,m,u,p,x,S,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=p,f[7]=x,f[11]=S,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),r=1/Us.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(a),c=Math.sin(a),h=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const u=r*h,p=r*m,x=l*h,S=l*m;n[0]=o*h,n[4]=-o*m,n[8]=c,n[1]=p+x*c,n[5]=u-S*c,n[9]=-l*o,n[2]=S-u*c,n[6]=x+p*c,n[10]=r*o}else if(e.order==="YXZ"){const u=o*h,p=o*m,x=c*h,S=c*m;n[0]=u+S*l,n[4]=x*l-p,n[8]=r*c,n[1]=r*m,n[5]=r*h,n[9]=-l,n[2]=p*l-x,n[6]=S+u*l,n[10]=r*o}else if(e.order==="ZXY"){const u=o*h,p=o*m,x=c*h,S=c*m;n[0]=u-S*l,n[4]=-r*m,n[8]=x+p*l,n[1]=p+x*l,n[5]=r*h,n[9]=S-u*l,n[2]=-r*c,n[6]=l,n[10]=r*o}else if(e.order==="ZYX"){const u=r*h,p=r*m,x=l*h,S=l*m;n[0]=o*h,n[4]=x*c-p,n[8]=u*c+S,n[1]=o*m,n[5]=S*c+u,n[9]=p*c-x,n[2]=-c,n[6]=l*o,n[10]=r*o}else if(e.order==="YZX"){const u=r*o,p=r*c,x=l*o,S=l*c;n[0]=o*h,n[4]=S-u*m,n[8]=x*m+p,n[1]=m,n[5]=r*h,n[9]=-l*h,n[2]=-c*h,n[6]=p*m+x,n[10]=u-S*m}else if(e.order==="XZY"){const u=r*o,p=r*c,x=l*o,S=l*c;n[0]=o*h,n[4]=-m,n[8]=c*h,n[1]=u*m+S,n[5]=r*h,n[9]=p*m-x,n[2]=x*m-p,n[6]=l*h,n[10]=S*m+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wb,e,Nb)}lookAt(e,n,i){const a=this.elements;return In.subVectors(e,n),In.lengthSq()===0&&(In.z=1),In.normalize(),ha.crossVectors(i,In),ha.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ha.crossVectors(i,In)),ha.normalize(),wo.crossVectors(In,ha),a[0]=ha.x,a[4]=wo.x,a[8]=In.x,a[1]=ha.y,a[5]=wo.y,a[9]=In.y,a[2]=ha.z,a[6]=wo.z,a[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[4],o=i[8],c=i[12],h=i[1],m=i[5],u=i[9],p=i[13],x=i[2],S=i[6],_=i[10],f=i[14],g=i[3],M=i[7],y=i[11],C=i[15],A=a[0],v=a[4],b=a[8],w=a[12],N=a[1],P=a[5],G=a[9],Z=a[13],L=a[2],X=a[6],U=a[10],O=a[14],W=a[3],H=a[7],K=a[11],re=a[15];return s[0]=r*A+l*N+o*L+c*W,s[4]=r*v+l*P+o*X+c*H,s[8]=r*b+l*G+o*U+c*K,s[12]=r*w+l*Z+o*O+c*re,s[1]=h*A+m*N+u*L+p*W,s[5]=h*v+m*P+u*X+p*H,s[9]=h*b+m*G+u*U+p*K,s[13]=h*w+m*Z+u*O+p*re,s[2]=x*A+S*N+_*L+f*W,s[6]=x*v+S*P+_*X+f*H,s[10]=x*b+S*G+_*U+f*K,s[14]=x*w+S*Z+_*O+f*re,s[3]=g*A+M*N+y*L+C*W,s[7]=g*v+M*P+y*X+C*H,s[11]=g*b+M*G+y*U+C*K,s[15]=g*w+M*Z+y*O+C*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],l=e[5],o=e[9],c=e[13],h=e[2],m=e[6],u=e[10],p=e[14],x=e[3],S=e[7],_=e[11],f=e[15],g=o*p-c*u,M=l*p-c*m,y=l*u-o*m,C=r*p-c*h,A=r*u-o*h,v=r*m-l*h;return n*(S*g-_*M+f*y)-i*(x*g-_*C+f*A)+a*(x*M-S*C+f*v)-s*(x*y-S*A+_*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return n*(r*h-l*c)-i*(s*h-l*o)+a*(s*c-r*o)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],h=e[8],m=e[9],u=e[10],p=e[11],x=e[12],S=e[13],_=e[14],f=e[15],g=n*l-i*r,M=n*o-a*r,y=n*c-s*r,C=i*o-a*l,A=i*c-s*l,v=a*c-s*o,b=h*S-m*x,w=h*_-u*x,N=h*f-p*x,P=m*_-u*S,G=m*f-p*S,Z=u*f-p*_,L=g*Z-M*G+y*P+C*N-A*w+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/L;return e[0]=(l*Z-o*G+c*P)*X,e[1]=(a*G-i*Z-s*P)*X,e[2]=(S*v-_*A+f*C)*X,e[3]=(u*A-m*v-p*C)*X,e[4]=(o*N-r*Z-c*w)*X,e[5]=(n*Z-a*N+s*w)*X,e[6]=(_*y-x*v-f*M)*X,e[7]=(h*v-u*y+p*M)*X,e[8]=(r*G-l*N+c*b)*X,e[9]=(i*N-n*G-s*b)*X,e[10]=(x*A-S*y+f*g)*X,e[11]=(m*y-h*A-p*g)*X,e[12]=(l*w-r*P-o*b)*X,e[13]=(n*P-i*w+a*b)*X,e[14]=(S*M-x*C-_*g)*X,e[15]=(h*C-m*M+u*g)*X,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,l=e.y,o=e.z,c=s*r,h=s*l;return this.set(c*r+i,c*l-a*o,c*o+a*l,0,c*l+a*o,h*l+i,h*o-a*r,0,c*o-a*l,h*o+a*r,s*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,l=n._z,o=n._w,c=s+s,h=r+r,m=l+l,u=s*c,p=s*h,x=s*m,S=r*h,_=r*m,f=l*m,g=o*c,M=o*h,y=o*m,C=i.x,A=i.y,v=i.z;return a[0]=(1-(S+f))*C,a[1]=(p+y)*C,a[2]=(x-M)*C,a[3]=0,a[4]=(p-y)*A,a[5]=(1-(u+f))*A,a[6]=(_+g)*A,a[7]=0,a[8]=(x+M)*v,a[9]=(_-g)*v,a[10]=(1-(u+S))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=Us.set(a[0],a[1],a[2]).length();const l=Us.set(a[4],a[5],a[6]).length(),o=Us.set(a[8],a[9],a[10]).length();s<0&&(r=-r),ui.copy(this);const c=1/r,h=1/l,m=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=m,ui.elements[9]*=m,ui.elements[10]*=m,n.setFromRotationMatrix(ui),i.x=r,i.y=l,i.z=o,this}makePerspective(e,n,i,a,s,r,l=mi,o=!1){const c=this.elements,h=2*s/(n-e),m=2*s/(i-a),u=(n+e)/(n-e),p=(i+a)/(i-a);let x,S;if(o)x=s/(r-s),S=r*s/(r-s);else if(l===mi)x=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(l===iu)x=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,a,s,r,l=mi,o=!1){const c=this.elements,h=2/(n-e),m=2/(i-a),u=-(n+e)/(n-e),p=-(i+a)/(i-a);let x,S;if(o)x=1/(r-s),S=r/(r-s);else if(l===mi)x=-2/(r-s),S=-(r+s)/(r-s);else if(l===iu)x=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};cu.prototype.isMatrix4=!0;let Ot=cu;const Us=new q,ui=new Ot,wb=new q(0,0,0),Nb=new q(1,1,1),ha=new q,wo=new q,In=new q,Kg=new Ot,Qg=new Vr;class Ms{constructor(e=0,n=0,i=0,a=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],l=a[8],o=a[1],c=a[5],h=a[9],m=a[2],u=a[6],p=a[10];switch(n){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-at(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Kg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Qg.setFromEuler(this),this.setFromQuaternion(Qg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class mS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Db=0;const Jg=new q,Os=new Vr,Bi=new Ot,No=new q,$r=new q,Lb=new q,Ub=new Vr,$g=new q(1,0,0),e0=new q(0,1,0),t0=new q(0,0,1),n0={type:"added"},Ob={type:"removed"},Ps={type:"childadded",child:null},Cf={type:"childremoved",child:null};class bn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new q,n=new Ms,i=new Vr,a=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ve}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis($g,e)}rotateY(e){return this.rotateOnAxis(e0,e)}rotateZ(e){return this.rotateOnAxis(t0,e)}translateOnAxis(e,n){return Jg.copy(e).applyQuaternion(this.quaternion),this.position.add(Jg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($g,e)}translateY(e){return this.translateOnAxis(e0,e)}translateZ(e){return this.translateOnAxis(t0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?No.copy(e):No.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt($r,No,this.up):Bi.lookAt(No,$r,this.up),this.quaternion.setFromRotationMatrix(Bi),a&&(Bi.extractRotation(a.matrixWorld),Os.setFromRotationMatrix(Bi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ob),Cf.child=e,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const m=o[c];s(e.shapes,m)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(e.materials,this.material[o]));a.material=l}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];a.animations.push(s(e.animations,o))}}if(n){const l=r(e.geometries),o=r(e.materials),c=r(e.textures),h=r(e.images),m=r(e.shapes),u=r(e.skeletons),p=r(e.animations),x=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bn.DEFAULT_UP=new q(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Do extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pb={type:"move"};class wf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Do,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Do,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Do,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const l=this._targetRay,o=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const S of e.hand.values()){const _=n.getJointPose(S,i),f=this._getHandJoint(c,S);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Pb)))}return l!==null&&(l.visible=a!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Do;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const gS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pa={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Nf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ot{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=it.workingColorSpace){if(e=xb(e,1),n=at(n,0,1),i=at(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Nf(r,s,e+1/3),this.g=Nf(r,s,e),this.b=Nf(r,s,e-1/3)}return it.colorSpaceToWorking(this,a),this}setStyle(e,n=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],l=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:He("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qn){const i=gS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return it.workingToColorSpace(mn.copy(this),e),Math.round(at(mn.r*255,0,255))*65536+Math.round(at(mn.g*255,0,255))*256+Math.round(at(mn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),n);const i=mn.r,a=mn.g,s=mn.b,r=Math.max(i,a,s),l=Math.min(i,a,s);let o,c;const h=(l+r)/2;if(l===r)o=0,c=0;else{const m=r-l;switch(c=h<=.5?m/(r+l):m/(2-r-l),r){case i:o=(a-s)/m+(a<s?6:0);break;case a:o=(s-i)/m+2;break;case s:o=(i-a)/m+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Qn){it.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,a=mn.b;return e!==Qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(pa),this.setHSL(pa.h+e,pa.s+n,pa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pa),e.getHSL(Lo);const i=Ef(pa.h,Lo.h,n),a=Ef(pa.s,Lo.s,n),s=Ef(pa.l,Lo.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new ot;ot.NAMES=gS;let Ib=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const fi=new q,Hi=new q,Df=new q,Gi=new q,Is=new q,Fs=new q,i0=new q,Lf=new q,Uf=new q,Of=new q,Pf=new Ut,If=new Ut,Ff=new Ut;class pi{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),fi.subVectors(e,n),a.cross(fi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){fi.subVectors(a,n),Hi.subVectors(i,n),Df.subVectors(e,n);const r=fi.dot(fi),l=fi.dot(Hi),o=fi.dot(Df),c=Hi.dot(Hi),h=Hi.dot(Df),m=r*c-l*l;if(m===0)return s.set(0,0,0),null;const u=1/m,p=(c*o-l*h)*u,x=(r*h-l*o)*u;return s.set(1-p-x,x,p)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,n,i,a,s,r,l,o){return this.getBarycoord(e,n,i,a,Gi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Gi.x),o.addScaledVector(r,Gi.y),o.addScaledVector(l,Gi.z),o)}static getInterpolatedAttribute(e,n,i,a,s,r){return Pf.setScalar(0),If.setScalar(0),Ff.setScalar(0),Pf.fromBufferAttribute(e,n),If.fromBufferAttribute(e,i),Ff.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Pf,s.x),r.addScaledVector(If,s.y),r.addScaledVector(Ff,s.z),r}static isFrontFacing(e,n,i,a){return fi.subVectors(i,n),Hi.subVectors(e,n),fi.cross(Hi).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),fi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,l;Is.subVectors(a,i),Fs.subVectors(s,i),Lf.subVectors(e,i);const o=Is.dot(Lf),c=Fs.dot(Lf);if(o<=0&&c<=0)return n.copy(i);Uf.subVectors(e,a);const h=Is.dot(Uf),m=Fs.dot(Uf);if(h>=0&&m<=h)return n.copy(a);const u=o*m-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),n.copy(i).addScaledVector(Is,r);Of.subVectors(e,s);const p=Is.dot(Of),x=Fs.dot(Of);if(x>=0&&p<=x)return n.copy(s);const S=p*c-o*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),n.copy(i).addScaledVector(Fs,l);const _=h*x-p*m;if(_<=0&&m-h>=0&&p-x>=0)return i0.subVectors(s,a),l=(m-h)/(m-h+(p-x)),n.copy(a).addScaledVector(i0,l);const f=1/(_+S+u);return r=S*f,l=u*f,n.copy(i).addScaledVector(Is,r).addScaledVector(Fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class so{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=s.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,di):di.fromBufferAttribute(s,r),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),Oo.subVectors(this.max,el),zs.subVectors(e.a,el),Bs.subVectors(e.b,el),Hs.subVectors(e.c,el),ma.subVectors(Bs,zs),ga.subVectors(Hs,Bs),es.subVectors(zs,Hs);let n=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-es.z,es.y,ma.z,0,-ma.x,ga.z,0,-ga.x,es.z,0,-es.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-es.y,es.x,0];return!zf(n,zs,Bs,Hs,Oo)||(n=[1,0,0,0,1,0,0,0,1],!zf(n,zs,Bs,Hs,Oo))?!1:(Po.crossVectors(ma,ga),n=[Po.x,Po.y,Po.z],zf(n,zs,Bs,Hs,Oo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new q,new q,new q,new q,new q,new q,new q,new q],di=new q,Uo=new so,zs=new q,Bs=new q,Hs=new q,ma=new q,ga=new q,es=new q,el=new q,Oo=new q,Po=new q,ts=new q;function zf(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){ts.fromArray(t,s);const l=a.x*Math.abs(ts.x)+a.y*Math.abs(ts.y)+a.z*Math.abs(ts.z),o=e.dot(ts),c=n.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const Gt=new q,Io=new rt;let Fb=0;class Va extends ws{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=pb,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Wp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Io.fromBufferAttribute(this,n),Io.applyMatrix3(e),this.setXY(n,Io.x,Io.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix3(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix4(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyNormalMatrix(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.transformDirection(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Mb(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):yb(e,this.array)}}class _S extends Va{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class vS extends Va{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class gi extends Va{constructor(e,n,i){super(new Float32Array(e),n,i)}}const zb=new so,tl=new q,Bf=new q;class ro{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):zb.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);const n=tl.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(tl,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(Bf)),this.expandByPoint(tl.copy(e.center).sub(Bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bb=0;const Zn=new Ot,Hf=new bn,Gs=new q,Fn=new so,nl=new so,$t=new q;class _i extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mb(e)?vS:_S)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,n,i){return Zn.makeTranslation(e,n,i),this.applyMatrix4(Zn),this}scale(e,n,i){return Zn.makeScale(e,n,i),this.applyMatrix4(Zn),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gi(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const l=n[s];nl.setFromBufferAttribute(l),this.morphTargetsRelative?($t.addVectors(Fn.min,nl.min),Fn.expandByPoint($t),$t.addVectors(Fn.max,nl.max),Fn.expandByPoint($t)):(Fn.expandByPoint(nl.min),Fn.expandByPoint(nl.max))}Fn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)$t.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared($t));if(n)for(let s=0,r=n.length;s<r;s++){const l=n[s],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)$t.fromBufferAttribute(l,c),o&&(Gs.fromBufferAttribute(e,c),$t.add(Gs)),a=Math.max(a,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Va(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const l=[],o=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)l[w]=new q,o[w]=new q;const h=new q,m=new q,u=new q,p=new rt,x=new rt,S=new rt,_=new q,f=new q;function g(w,N,P){c[w]=c[N]=c[P]=1,h.fromBufferAttribute(i,w),m.fromBufferAttribute(i,N),u.fromBufferAttribute(i,P),p.fromBufferAttribute(s,w),x.fromBufferAttribute(s,N),S.fromBufferAttribute(s,P),m.sub(h),u.sub(h),x.sub(p),S.sub(p);const G=1/(x.x*S.y-S.x*x.y);isFinite(G)&&(_.copy(m).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(G),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-S.x).multiplyScalar(G),l[w].add(_),l[N].add(_),l[P].add(_),o[w].add(f),o[N].add(f),o[P].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,N=M.length;w<N;++w){const P=M[w],G=P.start,Z=P.count;for(let L=G,X=G+Z;L<X;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new q,C=new q,A=new q,v=new q;function b(w){A.fromBufferAttribute(a,w),v.copy(A);const N=l[w];y.copy(N),y.sub(A.multiplyScalar(A.dot(N))).normalize(),C.crossVectors(v,N);const G=C.dot(o[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,G)}for(let w=0,N=i.count;w<N;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Va(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const a=new q,s=new q,r=new q,l=new q,o=new q,c=new q,h=new q,m=new q;if(e)for(let u=0,p=e.count;u<p;u+=3){const x=e.getX(u+0),S=e.getX(u+1),_=e.getX(u+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,S),r.fromBufferAttribute(n,_),h.subVectors(r,s),m.subVectors(a,s),h.cross(m),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),l.add(h),o.add(h),c.add(h),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),h.subVectors(r,s),m.subVectors(a,s),h.cross(m),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)$t.fromBufferAttribute(e,n),$t.normalize(),e.setXYZ(n,$t.x,$t.y,$t.z)}toNonIndexed(){function e(l,o){const c=l.array,h=l.itemSize,m=l.normalized,u=new c.constructor(o.length*h);let p=0,x=0;for(let S=0,_=o.length;S<_;S++){l.isInterleavedBufferAttribute?p=o[S]*l.data.stride+l.offset:p=o[S]*h;for(let f=0;f<h;f++)u[x++]=c[p++]}return new Va(u,h,m)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new _i,i=this.index.array,a=this.attributes;for(const l in a){const o=a[l],c=e(o,i);n.setAttribute(l,c)}const s=this.morphAttributes;for(const l in s){const o=[],c=s[l];for(let h=0,m=c.length;h<m;h++){const u=c[h],p=e(u,i);o.push(p)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const c=r[l];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const a={};let s=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let m=0,u=c.length;m<u;m++){const p=c[m];h.push(p.toJSON(e.data))}h.length>0&&(a[o]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],m=s[c];for(let u=0,p=m.length;u<p;u++)h.push(m[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const m=r[c];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gf=new q,Hb=new q,Gb=new Ve;class Sa{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Gf.subVectors(i,n).cross(Hb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(Gf),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Gb.getNormalMatrix(e),a=this.coplanarPoint(Gf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vb=0;class kr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=Rl,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bp,this.blendDst=Jc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ob,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mf,this.stencilZFail=Mf,this.stencilZPass=Mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){He(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){He(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const l in s){const o=s[l];delete o.metadata,r.push(o)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sa().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new q,Vf=new q,Fo=new q,zo=new q;class Yp{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,n),ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){Vf.copy(e).add(n).multiplyScalar(.5),Fo.copy(n).sub(e).normalize(),zo.copy(this.origin).sub(Vf);const s=e.distanceTo(n)*.5,r=-this.direction.dot(Fo),l=zo.dot(this.direction),o=-zo.dot(Fo),c=zo.lengthSq(),h=Math.abs(1-r*r);let m,u,p,x;if(h>0)if(m=r*o-l,u=r*l-o,x=s*h,m>=0)if(u>=-x)if(u<=x){const S=1/h;m*=S,u*=S,p=m*(m+r*u+2*l)+u*(r*m+u+2*o)+c}else u=s,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*o)+c;else u=-s,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*o)+c;else u<=-x?(m=Math.max(0,-(-r*s+l)),u=m>0?-s:Math.min(Math.max(-s,-o),s),p=-m*m+u*(u+2*o)+c):u<=x?(m=0,u=Math.min(Math.max(-s,-o),s),p=u*(u+2*o)+c):(m=Math.max(0,-(r*s+l)),u=m>0?s:Math.min(Math.max(-s,-o),s),p=-m*m+u*(u+2*o)+c);else u=r>0?-s:s,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(Vf).addScaledVector(Fo,u),p}intersectSphere(e,n){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const i=ki.dot(this.direction),a=ki.dot(ki)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,l,o;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),m>=0?(l=(e.min.z-u.z)*m,o=(e.max.z-u.z)*m):(l=(e.max.z-u.z)*m,o=(e.min.z-u.z)*m),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,m=e.x-r.x,u=e.y-r.y,p=e.z-r.z,x=n.x-r.x,S=n.y-r.y,_=n.z-r.z,f=i.x-r.x,g=i.y-r.y,M=i.z-r.z,y=Math.abs(o),C=Math.abs(c),A=Math.abs(h);let v,b,w,N,P,G,Z,L,X,U,O,W;if(y>=C&&y>=A?(w=o,G=m,X=x,W=f,o>=0?(v=c,b=h,N=u,P=p,Z=S,L=_,U=g,O=M):(v=h,b=c,N=p,P=u,Z=_,L=S,U=M,O=g)):C>=A?(w=c,G=u,X=S,W=g,c>=0?(v=h,b=o,N=p,P=m,Z=_,L=x,U=M,O=f):(v=o,b=h,N=m,P=p,Z=x,L=_,U=f,O=M)):(w=h,G=p,X=_,W=M,h>=0?(v=o,b=c,N=m,P=u,Z=x,L=S,U=f,O=g):(v=c,b=o,N=u,P=m,Z=S,L=x,U=g,O=f)),w===0)return null;const H=v/w,K=b/w,re=1/w,Ee=N-H*G,se=P-K*G,B=Z-H*X,ie=L-K*X,fe=U-H*W,he=O-K*W,ce=fe*ie-he*B,xe=Ee*he-se*fe,We=B*se-ie*Ee;if(a){if(ce<0||xe<0||We<0)return null}else if((ce<0||xe<0||We<0)&&(ce>0||xe>0||We>0))return null;const Ne=ce+xe+We;if(Ne===0)return null;const Fe=re*(ce*G+xe*X+We*W);return(Ne>0?Fe<0:Fe>0)?null:this.at(Fe/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kb extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=Yx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const a0=new Ot,ns=new Yp,Bo=new ro,s0=new q,Ho=new q,Go=new q,Vo=new q,kf=new q,ko=new q,r0=new q,jo=new q;class ys extends bn{constructor(e=new _i,n=new kb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(s&&l){ko.set(0,0,0);for(let o=0,c=s.length;o<c;o++){const h=l[o],m=s[o];h!==0&&(kf.fromBufferAttribute(m,e),r?ko.addScaledVector(kf,h):ko.addScaledVector(kf.sub(n),h))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Bo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Bo,s0)===null||ns.origin.distanceToSquared(s0)>(e.far-e.near)**2))&&(a0.copy(s).invert(),ns.copy(e.ray).applyMatrix4(a0),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ns)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,m=s.attributes.normal,u=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],g=Math.max(_.start,p.start),M=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let y=g,C=M;y<C;y+=3){const A=l.getX(y),v=l.getX(y+1),b=l.getX(y+2);a=Xo(this,f,e,i,c,h,m,A,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let _=x,f=S;_<f;_+=3){const g=l.getX(_),M=l.getX(_+1),y=l.getX(_+2);a=Xo(this,r,e,i,c,h,m,g,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}else if(o!==void 0)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],g=Math.max(_.start,p.start),M=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let y=g,C=M;y<C;y+=3){const A=y,v=y+1,b=y+2;a=Xo(this,f,e,i,c,h,m,A,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let _=x,f=S;_<f;_+=3){const g=_,M=_+1,y=_+2;a=Xo(this,r,e,i,c,h,m,g,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}}}function jb(t,e,n,i,a,s,r,l){let o;if(e.side===Un?o=i.intersectTriangle(r,s,a,!0,l):o=i.intersectTriangle(a,s,r,e.side===xs,l),o===null)return null;jo.copy(l),jo.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(jo);return c<n.near||c>n.far?null:{distance:c,point:jo.clone(),object:t}}function Xo(t,e,n,i,a,s,r,l,o,c){t.getVertexPosition(l,Ho),t.getVertexPosition(o,Go),t.getVertexPosition(c,Vo);const h=jb(t,e,n,i,Ho,Go,Vo,r0);if(h){const m=new q;pi.getBarycoord(r0,Ho,Go,Vo,m),a&&(h.uv=pi.getInterpolatedAttribute(a,l,o,c,m,new rt)),s&&(h.uv1=pi.getInterpolatedAttribute(s,l,o,c,m,new rt)),r&&(h.normal=pi.getInterpolatedAttribute(r,l,o,c,m,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:l,b:o,c,normal:new q,materialIndex:0};pi.getNormal(Ho,Go,Vo,u.normal),h.face=u,h.barycoord=m}return h}class Xb extends En{constructor(e=null,n=1,i=1,a,s,r,l,o,c=cn,h=cn,m,u){super(null,r,l,o,c,h,a,s,m,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const is=new ro,Wb=new rt(.5,.5),Wo=new q;class su{constructor(e=new Sa,n=new Sa,i=new Sa,a=new Sa,s=new Sa,r=new Sa){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(a),l[4].copy(s),l[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const a=this.planes,s=e.elements,r=s[0],l=s[1],o=s[2],c=s[3],h=s[4],m=s[5],u=s[6],p=s[7],x=s[8],S=s[9],_=s[10],f=s[11],g=s[12],M=s[13],y=s[14],C=s[15];if(a[0].setComponents(c-r,p-h,f-x,C-g).normalize(),a[1].setComponents(c+r,p+h,f+x,C+g).normalize(),a[2].setComponents(c+l,p+m,f+S,C+M).normalize(),a[3].setComponents(c-l,p-m,f-S,C-M).normalize(),i)a[4].setComponents(o,u,_,y).normalize(),a[5].setComponents(c-o,p-u,f-_,C-y).normalize();else if(a[4].setComponents(c-o,p-u,f-_,C-y).normalize(),n===mi)a[5].setComponents(c+o,p+u,f+_,C+y).normalize();else if(n===iu)a[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const n=Wb.distanceTo(e.center);return is.radius=.7071067811865476+n,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Wo.x=a.normal.x>0?e.max.x:e.min.x,Wo.y=a.normal.y>0?e.max.y:e.min.y,Wo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const l0=new Ot;class Zp{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];l0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new su),i[a].setFromProjectionMatrix(l0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new su),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new Zp().copy(this)}}class qb extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ru=new q,lu=new q,o0=new Ot,il=new Yp,qo=new ro,jf=new q,c0=new q;class Yb extends bn{constructor(e=new _i,n=new qb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)ru.fromBufferAttribute(n,a-1),lu.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=ru.distanceTo(lu);e.setAttribute("lineDistance",new gi(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(a),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;o0.copy(a).invert(),il.copy(e.ray).applyMatrix4(o0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,r.start),x=Math.min(h.count,r.start+r.count);for(let S=p,_=x-1;S<_;S+=c){const f=h.getX(S),g=h.getX(S+1),M=Yo(this,e,il,o,f,g,S);M&&n.push(M)}if(this.isLineLoop){const S=h.getX(x-1),_=h.getX(p),f=Yo(this,e,il,o,S,_,x-1);f&&n.push(f)}}else{const p=Math.max(0,r.start),x=Math.min(u.count,r.start+r.count);for(let S=p,_=x-1;S<_;S+=c){const f=Yo(this,e,il,o,S,S+1,S);f&&n.push(f)}if(this.isLineLoop){const S=Yo(this,e,il,o,x-1,p,x-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Yo(t,e,n,i,a,s,r){const l=t.geometry.attributes.position;if(ru.fromBufferAttribute(l,a),lu.fromBufferAttribute(l,s),n.distanceSqToSegment(ru,lu,jf,c0)>i)return;jf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(jf);if(!(c<e.near||c>e.far))return{distance:c,point:c0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const u0=new q,f0=new q;class Zb extends Yb{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)u0.fromBufferAttribute(n,a),f0.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+u0.distanceTo(f0);e.setAttribute("lineDistance",new gi(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kb extends kr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const d0=new Ot,Lh=new Yp,Zo=new ro,Ko=new q;class h0 extends bn{constructor(e=new _i,n=new Kb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(a),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;d0.copy(a).invert(),Lh.copy(e.ray).applyMatrix4(d0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,m=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let x=u,S=p;x<S;x++){const _=c.getX(x);Ko.fromBufferAttribute(m,_),p0(Ko,_,o,a,e,n,this)}}else{const u=Math.max(0,r.start),p=Math.min(m.count,r.start+r.count);for(let x=u,S=p;x<S;x++)Ko.fromBufferAttribute(m,x),p0(Ko,x,o,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function p0(t,e,n,i,a,s,r){const l=Lh.distanceSqToPoint(t);if(l<n){const o=new q;Lh.closestPointToPoint(t,o),o.applyMatrix4(i);const c=a.ray.origin.distanceTo(o);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class xS extends En{constructor(e=[],n=Nr,i,a,s,r,l,o,c,h){super(e,n,i,a,s,r,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lr extends En{constructor(e,n,i=Ni,a,s,r,l=cn,o=cn,c,h=qa,m=1){if(h!==qa&&h!==La)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:m};super(u,a,s,r,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class SS extends Lr{constructor(e,n=Ni,i=Nr,a,s,r=cn,l=cn,o,c=qa){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,a,s,r,l,o,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class MS extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lo extends _i{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const l=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const o=[],c=[],h=[],m=[];let u=0,p=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(o),this.setAttribute("position",new gi(c,3)),this.setAttribute("normal",new gi(h,3)),this.setAttribute("uv",new gi(m,2));function x(S,_,f,g,M,y,C,A,v,b,w){const N=y/v,P=C/b,G=y/2,Z=C/2,L=A/2,X=v+1,U=b+1;let O=0,W=0;const H=new q;for(let K=0;K<U;K++){const re=K*P-Z;for(let Ee=0;Ee<X;Ee++){const se=Ee*N-G;H[S]=se*g,H[_]=re*M,H[f]=L,c.push(H.x,H.y,H.z),H[S]=0,H[_]=0,H[f]=A>0?1:-1,h.push(H.x,H.y,H.z),m.push(Ee/v),m.push(1-K/b),O+=1}}for(let K=0;K<b;K++)for(let re=0;re<v;re++){const Ee=u+re+X*K,se=u+re+X*(K+1),B=u+(re+1)+X*(K+1),ie=u+(re+1)+X*K;o.push(Ee,se,ie),o.push(se,B,ie),W+=6}l.addGroup(p,W,w),p+=W,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wu extends _i{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,l=Math.floor(i),o=Math.floor(a),c=l+1,h=o+1,m=e/l,u=n/o,p=[],x=[],S=[],_=[];for(let f=0;f<h;f++){const g=f*u-r;for(let M=0;M<c;M++){const y=M*m-s;x.push(y,-g,0),S.push(0,0,1),_.push(M/l),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let g=0;g<l;g++){const M=g+c*f,y=g+c*(f+1),C=g+1+c*(f+1),A=g+1+c*f;p.push(M,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new gi(x,3)),this.setAttribute("normal",new gi(S,3)),this.setAttribute("uv",new gi(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ur(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(m0(a))a.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(m0(a[0])){const s=[];for(let r=0,l=a.length;r<l;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function Sn(t){const e={};for(let n=0;n<t.length;n++){const i=Ur(t[n]);for(const a in i)e[a]=i[a]}return e}function m0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Qb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function yS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Jb={clone:Ur,merge:Sn};var $b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Es extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$b,this.fragmentShader=eT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(a.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ES extends Es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tT extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nT extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qo=new q,Jo=new Vr,xi=new q;class Kp extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,Jo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,Jo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Qo,Jo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,Jo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _a=new q,g0=new rt,_0=new rt;class Mi extends Kp{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Dh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(yf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){_a.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_a.x,_a.y).multiplyScalar(-e/_a.z),_a.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_a.x,_a.y).multiplyScalar(-e/_a.z)}getViewSize(e,n){return this.getViewBounds(e,g0,_0),n.subVectors(_0,g0)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(yf*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/o,n-=r.offsetY*i/c,a*=r.width/o,i*=r.height/c}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class iT extends Kp{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,l=a+n,o=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Vs=-90,ks=1;class Uh extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Mi(Vs,ks,e,n);a.layers=this.layers,this.add(a);const s=new Mi(Vs,ks,e,n);s.layers=this.layers,this.add(s);const r=new Mi(Vs,ks,e,n);r.layers=this.layers,this.add(r);const l=new Mi(Vs,ks,e,n);l.layers=this.layers,this.add(l);const o=new Mi(Vs,ks,e,n);o.layers=this.layers,this.add(o);const c=new Mi(Vs,ks,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,l,o]=n;for(const c of n)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===iu)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,l,o,c,h]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,u,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class aT extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function v0(t,e,n,i){const a=sT(i);switch(n){case lS:return t*e;case cS:return t*e/a.components*a.byteLength;case kp:return t*e/a.components*a.byteLength;case Ss:return t*e*2/a.components*a.byteLength;case jp:return t*e*2/a.components*a.byteLength;case oS:return t*e*3/a.components*a.byteLength;case Ri:return t*e*4/a.components*a.byteLength;case Xp:return t*e*4/a.components*a.byteLength;case _c:case vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xc:case Sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:case ah:return Math.max(t,16)*Math.max(e,8)/4;case th:case ih:return Math.max(t,8)*Math.max(e,8)/2;case sh:case rh:case oh:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lh:case $c:case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ch:case wh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case eu:case Nh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function sT(t){switch(t){case ai:case iS:return{byteLength:1,components:1};case Xl:case aS:case Di:return{byteLength:2,components:1};case Gp:case Vp:return{byteLength:2,components:4};case Ni:case Hp:case Ai:return{byteLength:4,components:1};case sS:case rS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bS(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function rT(t){const e=new WeakMap;function n(l,o){const c=l.array,h=l.usage,m=c.byteLength,u=t.createBuffer();t.bindBuffer(o,u),t.bufferData(o,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,o,c){const h=o.array,m=o.updateRanges;if(t.bindBuffer(c,l),m.length===0)t.bufferSubData(c,0,h);else{m.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<m.length;p++){const x=m[u],S=m[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,m[u]=S)}m.length=u+1;for(let p=0,x=m.length;p<x;p++){const S=m[p];t.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}o.clearUpdateRanges()}o.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=e.get(l);o&&(t.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,n(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:a,remove:s,update:r}}var lT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oT=`#ifdef USE_ALPHAHASH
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
#endif`,cT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hT=`#ifdef USE_AOMAP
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
#endif`,pT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mT=`#ifdef USE_BATCHING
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
#endif`,gT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_T=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ST=`#ifdef USE_IRIDESCENCE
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
#endif`,MT=`#ifdef USE_BUMPMAP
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
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NT=`#define PI 3.141592653589793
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
} // validated`,DT=`vec3 transformedNormal = objectNormal;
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
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IT="gl_FragColor = linearToOutputTexel( gl_FragColor );",FT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zT=`#ifdef USE_ENVMAP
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
#endif`,BT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qT=`#ifdef USE_GRADIENTMAP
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
}`,YT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iA=`PhysicalMaterial material;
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
#endif`,aA=`uniform sampler2D dfgLUT;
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
}`,sA=`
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
#endif`,rA=`#if defined( RE_IndirectDiffuse )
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
#endif`,lA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gA=`#if defined( USE_POINTS_UV )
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
#endif`,_A=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SA=`#if defined( USE_MORPHCOLORS )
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
#endif`,MA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yA=`#ifdef USE_MORPHTARGETS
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
#endif`,EA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wA=`#ifdef USE_NORMALMAP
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
#endif`,NA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,BA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XA=`float getShadowMask() {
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
}`,WA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qA=`#ifdef USE_SKINNING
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
#endif`,YA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZA=`#ifdef USE_SKINNING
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
#endif`,KA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$A=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,b1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,U1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:lT,alphahash_pars_fragment:oT,alphamap_fragment:cT,alphamap_pars_fragment:uT,alphatest_fragment:fT,alphatest_pars_fragment:dT,aomap_fragment:hT,aomap_pars_fragment:pT,batching_pars_vertex:mT,batching_vertex:gT,begin_vertex:_T,beginnormal_vertex:vT,bsdfs:xT,iridescence_fragment:ST,bumpmap_pars_fragment:MT,clipping_planes_fragment:yT,clipping_planes_pars_fragment:ET,clipping_planes_pars_vertex:bT,clipping_planes_vertex:TT,color_fragment:AT,color_pars_fragment:RT,color_pars_vertex:CT,color_vertex:wT,common:NT,defaultnormal_vertex:DT,displacementmap_pars_vertex:LT,displacementmap_vertex:UT,emissivemap_fragment:OT,emissivemap_pars_fragment:PT,colorspace_fragment:IT,colorspace_pars_fragment:FT,envmap_fragment:zT,envmap_common_pars_fragment:BT,envmap_pars_fragment:HT,envmap_pars_vertex:GT,envmap_physical_pars_fragment:JT,envmap_vertex:VT,fog_vertex:kT,fog_pars_vertex:jT,fog_fragment:XT,fog_pars_fragment:WT,gradientmap_pars_fragment:qT,lightmap_pars_fragment:YT,lights_lambert_fragment:ZT,lights_lambert_pars_fragment:KT,lights_pars_begin:QT,lights_toon_fragment:$T,lights_toon_pars_fragment:eA,lights_phong_fragment:tA,lights_phong_pars_fragment:nA,lights_physical_fragment:iA,lights_physical_pars_fragment:aA,lights_fragment_begin:sA,lights_fragment_maps:rA,lights_fragment_end:lA,lightprobes_pars_fragment:oA,logdepthbuf_fragment:cA,logdepthbuf_pars_fragment:uA,logdepthbuf_pars_vertex:fA,logdepthbuf_vertex:dA,map_fragment:hA,map_pars_fragment:pA,map_particle_fragment:mA,map_particle_pars_fragment:gA,metalnessmap_fragment:_A,metalnessmap_pars_fragment:vA,morphinstance_vertex:xA,morphcolor_vertex:SA,morphnormal_vertex:MA,morphtarget_pars_vertex:yA,morphtarget_vertex:EA,normal_fragment_begin:bA,normal_fragment_maps:TA,normal_pars_fragment:AA,normal_pars_vertex:RA,normal_vertex:CA,normalmap_pars_fragment:wA,clearcoat_normal_fragment_begin:NA,clearcoat_normal_fragment_maps:DA,clearcoat_pars_fragment:LA,iridescence_pars_fragment:UA,opaque_fragment:OA,packing:PA,premultiplied_alpha_fragment:IA,project_vertex:FA,dithering_fragment:zA,dithering_pars_fragment:BA,roughnessmap_fragment:HA,roughnessmap_pars_fragment:GA,shadowmap_pars_fragment:VA,shadowmap_pars_vertex:kA,shadowmap_vertex:jA,shadowmask_pars_fragment:XA,skinbase_vertex:WA,skinning_pars_vertex:qA,skinning_vertex:YA,skinnormal_vertex:ZA,specularmap_fragment:KA,specularmap_pars_fragment:QA,tonemapping_fragment:JA,tonemapping_pars_fragment:$A,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:a1,worldpos_vertex:s1,background_vert:r1,background_frag:l1,backgroundCube_vert:o1,backgroundCube_frag:c1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:h1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:_1,linedashed_vert:v1,linedashed_frag:x1,meshbasic_vert:S1,meshbasic_frag:M1,meshlambert_vert:y1,meshlambert_frag:E1,meshmatcap_vert:b1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:w1,meshphysical_vert:N1,meshphysical_frag:D1,meshtoon_vert:L1,meshtoon_frag:U1,points_vert:O1,points_frag:P1,shadow_vert:I1,shadow_frag:F1,sprite_vert:z1,sprite_frag:B1},be={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},yi={basic:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Sn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Sn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Sn([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Sn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Sn([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Sn([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Sn([be.common,be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Sn([be.lights,be.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};yi.physical={uniforms:Sn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const $o={r:0,b:0,g:0},H1=new Ot,TS=new Ve;TS.set(-1,0,0,0,1,0,0,0,1);function G1(t,e,n,i,a,s){const r=new ot(0);let l=a===!0?0:1,o,c,h=null,m=0,u=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const y=g.backgroundBlurriness>0;M=e.get(M,y)}return M}function x(g){let M=!1;const y=p(g);y===null?_(r,l):y&&y.isColor&&(_(y,1),M=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(g,M){const y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new ys(new lo(1,1,1),new Es({name:"BackgroundCubeMaterial",uniforms:Ur(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(TS),c.material.toneMapped=it.getTransfer(y.colorSpace)!==pt,(h!==y||m!==y.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,m=y.version,u=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new ys(new wu(2,2),new Es({name:"BackgroundMaterial",uniforms:Ur(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=it.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||m!==y.version||u!==t.toneMapping)&&(o.material.needsUpdate=!0,h=y,m=y.version,u=t.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))}function _(g,M){g.getRGB($o,yS(t)),n.buffers.color.setClear($o.r,$o.g,$o.b,M,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,M=1){r.set(g),l=M,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(r,l)},render:x,addToRenderList:S,dispose:f}}function V1(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function l(P,G,Z,L,X){let U=!1;const O=m(P,L,Z,G);s!==O&&(s=O,c(s.object)),U=p(P,L,Z,X),U&&x(P,L,Z,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,y(P,G,Z,L),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function o(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function h(P){return t.deleteVertexArray(P)}function m(P,G,Z,L){const X=L.wireframe===!0;let U=i[G.id];U===void 0&&(U={},i[G.id]=U);const O=P.isInstancedMesh===!0?P.id:0;let W=U[O];W===void 0&&(W={},U[O]=W);let H=W[Z.id];H===void 0&&(H={},W[Z.id]=H);let K=H[X];return K===void 0&&(K=u(o()),H[X]=K),K}function u(P){const G=[],Z=[],L=[];for(let X=0;X<n;X++)G[X]=0,Z[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Z,attributeDivisors:L,object:P,attributes:{},index:null}}function p(P,G,Z,L){const X=s.attributes,U=G.attributes;let O=0;const W=Z.getAttributes();for(const H in W)if(W[H].location>=0){const re=X[H];let Ee=U[H];if(Ee===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(Ee=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(Ee=P.instanceColor)),re===void 0||re.attribute!==Ee||Ee&&re.data!==Ee.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function x(P,G,Z,L){const X={},U=G.attributes;let O=0;const W=Z.getAttributes();for(const H in W)if(W[H].location>=0){let re=U[H];re===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(re=P.instanceColor));const Ee={};Ee.attribute=re,re&&re.data&&(Ee.data=re.data),X[H]=Ee,O++}s.attributes=X,s.attributesNum=O,s.index=L}function S(){const P=s.newAttributes;for(let G=0,Z=P.length;G<Z;G++)P[G]=0}function _(P){f(P,0)}function f(P,G){const Z=s.newAttributes,L=s.enabledAttributes,X=s.attributeDivisors;Z[P]=1,L[P]===0&&(t.enableVertexAttribArray(P),L[P]=1),X[P]!==G&&(t.vertexAttribDivisor(P,G),X[P]=G)}function g(){const P=s.newAttributes,G=s.enabledAttributes;for(let Z=0,L=G.length;Z<L;Z++)G[Z]!==P[Z]&&(t.disableVertexAttribArray(Z),G[Z]=0)}function M(P,G,Z,L,X,U,O){O===!0?t.vertexAttribIPointer(P,G,Z,X,U):t.vertexAttribPointer(P,G,Z,L,X,U)}function y(P,G,Z,L){S();const X=L.attributes,U=Z.getAttributes(),O=G.defaultAttributeValues;for(const W in U){const H=U[W];if(H.location>=0){let K=X[W];if(K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const re=K.normalized,Ee=K.itemSize,se=e.get(K);if(se===void 0)continue;const B=se.buffer,ie=se.type,fe=se.bytesPerElement,he=ie===t.INT||ie===t.UNSIGNED_INT||K.gpuType===Hp;if(K.isInterleavedBufferAttribute){const ce=K.data,xe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,We=K.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ne=0;Ne<H.locationSize;Ne++)f(H.location+Ne,ce.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)_(H.location+Ne);t.bindBuffer(t.ARRAY_BUFFER,B);for(let Ne=0;Ne<H.locationSize;Ne++)M(H.location+Ne,Ee/H.locationSize,ie,re,xe*fe,(We+Ee/H.locationSize*Ne)*fe,he)}else{if(K.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)f(H.location+ce,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ce=0;ce<H.locationSize;ce++)_(H.location+ce);t.bindBuffer(t.ARRAY_BUFFER,B);for(let ce=0;ce<H.locationSize;ce++)M(H.location+ce,Ee/H.locationSize,ie,re,Ee*fe,Ee/H.locationSize*ce*fe,he)}}else if(O!==void 0){const re=O[W];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(H.location,re);break;case 3:t.vertexAttrib3fv(H.location,re);break;case 4:t.vertexAttrib4fv(H.location,re);break;default:t.vertexAttrib1fv(H.location,re)}}}}g()}function C(){w();for(const P in i){const G=i[P];for(const Z in G){const L=G[Z];for(const X in L){const U=L[X];for(const O in U)h(U[O].object),delete U[O];delete L[X]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;const G=i[P.id];for(const Z in G){const L=G[Z];for(const X in L){const U=L[X];for(const O in U)h(U[O].object),delete U[O];delete L[X]}}delete i[P.id]}function v(P){for(const G in i){const Z=i[G];for(const L in Z){const X=Z[L];if(X[P.id]===void 0)continue;const U=X[P.id];for(const O in U)h(U[O].object),delete U[O];delete X[P.id]}}}function b(P){for(const G in i){const Z=i[G],L=P.isInstancedMesh===!0?P.id:0,X=Z[L];if(X!==void 0){for(const U in X){const O=X[U];for(const W in O)h(O[W].object),delete O[W];delete X[U]}delete Z[L],Object.keys(Z).length===0&&delete i[G]}}}function w(){N(),r=!0,s!==a&&(s=a,c(s.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:w,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:g}}function k1(t,e,n){let i;function a(o){i=o}function s(o,c){t.drawArrays(i,o,c),n.update(c,i,1)}function r(o,c,h){h!==0&&(t.drawArraysInstanced(i,o,c,h),n.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=l}function j1(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==Ri&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const b=v===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ai&&v!==Ai&&!b&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=o(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,maxSamples:C,samples:A}}function X1(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new Sa,l=new Ve,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const p=m.length!==0||u||i!==0||a;return a=u,i=m.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,u){n=h(m,u,0)},this.setState=function(m,u,p){const x=m.clippingPlanes,S=m.clipIntersection,_=m.clipShadows,f=t.get(m);if(!a||x===null||x.length===0||s&&!_)s?h(null):c();else{const g=s?0:i,M=g*4;let y=f.clippingState||null;o.value=y,y=h(x,u,M,p);for(let C=0;C!==M;++C)y[C]=n[C];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,u,p,x){const S=m!==null?m.length:0;let _=null;if(S!==0){if(_=o.value,x!==!0||_===null){const f=p+S*4,g=u.matrixWorldInverse;l.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let M=0,y=p;M!==S;++M,y+=4)r.copy(m[M]).applyMatrix4(g,l),r.normal.toArray(_,y),_[y+3]=r.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class Qp extends wi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new xS(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new lo(5,5,5),s=new Es({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:mr});s.uniforms.tEquirect.value=n;const r=new ys(a,s),l=n.minFilter;return n.minFilter===Da&&(n.minFilter=Dn),new Uh(1,10,this).update(e,r),n.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const x0=256,W1=3,q1=20,AS=256,RS=16,Y1=3,Z1=new q,K1=new ot;class ou{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Uh(1,10,null),this._boxMesh=new ys(new lo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:l=Z1}=s,o=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const m=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,x=o.autoClearStencil,S=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(e.background=o.getClearColor(K1));const _=new Uh(i,a,h);return _.position.copy(l),_.update(o,e),o.autoClear=m,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=x,e.background=S,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(x0,Sb(e))}_fromTexture(e,n){e.mapping===Nr||e.mapping===jl?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=S0(e,!1,!1),i=Math.log2(e)-W1;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=S0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Nr||e.mapping===jl?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=J1());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/RS);for(let r=0;r<=i;r++){const l=ou.lodToRoughness(r,i);if(r>i-Y1)s.roughness.value=l,this._renderCube(e,r,this._integrationMaterial);else{const o=l>0?Math.log2(n)+.5*Math.log2(6/(AS*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=$1());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function S0(t,e,n){return new Qp(t,{minFilter:Da,generateMipmaps:e,type:Di,colorSpace:tu,depthBuffer:n})}function oo(t,e,n){return new Es({name:t,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:n,side:Un,blending:mr,depthTest:!1,depthWrite:!1})}function Q1(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${AS}u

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
	`)}function J1(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:RS}},`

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
	`)}function $1(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q1}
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
	`)}function M0(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eR(t){let e=new WeakMap,n=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===vf||p===xf)if(e.has(u)){const x=e.get(u).texture;return l(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const S=new Qp(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),l(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,x=p===vf||p===xf,S=p===Nr||p===jl;if(x||S){let _=n.get(u);const f=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new ou(t)),_=x?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const g=u.image;return x&&g&&g.height>0||S&&g&&o(g)?(i===null&&(i=new ou(t)),_=x?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function l(u,p){return p===vf?u.mapping=Nr:p===xf&&(u.mapping=jl),u}function o(u){let p=0;const x=6;for(let S=0;S<x;S++)u[S]!==void 0&&p++;return p===x}function c(u){const p=u.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const x=n.get(p);x!==void 0&&(n.delete(p),x.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:m}}function tR(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&Mc("WebGLRenderer: "+i+" extension not supported."),a}}}function nR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",l),delete a[x.id],r.unregister(x);const S=s.get(x);S&&(e.remove(S),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,S){return a[S.id]!==void 0||(S.addEventListener("dispose",l),a[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function h(x){const S=x.attributes;for(const _ in S)e.update(S[_],t.ARRAY_BUFFER)}function m(x){const S=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const g=S!==null?S.array.length:_.array.length/3-1,M=_.count>=65535?vS:_S,y=new M(Math.ceil(g/3)*6,1),C=y.array;if(S!==null){const v=S.array;f=S.version;for(let b=0,w=0;b<g;b+=3){const N=v[b+0],P=v[b+1],G=v[b+2];C[w++]=N,C[w++]=P,C[w++]=P,C[w++]=G,C[w++]=G,C[w++]=N}}else{f=_.version;for(let v=0,b=0;v<g;v+=3){const w=v+0,N=v+1,P=v+2;C[b++]=w,C[b++]=N,C[b++]=N,C[b++]=P,C[b++]=P,C[b++]=w}}y.version=f;const A=s.get(x);A&&e.remove(A),s.set(x,y)}function u(x){const S=s.get(x);if(S){const _=x.index;_!==null&&S.version<_.version&&m(x)}else m(x);return s.get(x)}function p(){for(const x in a){const S=a[x].deref();S!==void 0&&o(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function iR(t,e,n){let i;function a(m){i=m}let s,r;function l(m){s=m.type,r=m.bytesPerElement}function o(m,u){t.drawElements(i,u,s,m*r),n.update(u,i,1)}function c(m,u,p){p!==0&&(t.drawElementsInstanced(i,u,s,m*r,p),n.update(u,i,p))}function h(m,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,m,0,p);let S=0;for(let _=0;_<p;_++)S+=u[_];n.update(S,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function aR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,l){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:ft("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function sR(t,e,n){const i=new WeakMap,a=new Ut;function s(r,l,o){const c=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0;let u=i.get(l);if(u===void 0||u.count!==m){let N=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",N)};var p=N;u!==void 0&&u.texture.dispose();const x=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let y=0;x===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let C=l.attributes.position.count*y,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const v=new Float32Array(C*A*4*m),b=new pS(v,C,A,m);b.type=Ai,b.needsUpdate=!0;const w=y*4;for(let P=0;P<m;P++){const G=f[P],Z=g[P],L=M[P],X=C*A*4*P;for(let U=0;U<G.count;U++){const O=U*w;x===!0&&(a.fromBufferAttribute(G,U),v[X+O+0]=a.x,v[X+O+1]=a.y,v[X+O+2]=a.z,v[X+O+3]=0),S===!0&&(a.fromBufferAttribute(Z,U),v[X+O+4]=a.x,v[X+O+5]=a.y,v[X+O+6]=a.z,v[X+O+7]=0),_===!0&&(a.fromBufferAttribute(L,U),v[X+O+8]=a.x,v[X+O+9]=a.y,v[X+O+10]=a.z,v[X+O+11]=L.itemSize===4?a.w:1)}}u={count:m,texture:b,size:new rt(C,A)},i.set(l,u),l.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const S=l.morphTargetsRelative?1:1-x;o.getUniforms().setValue(t,"morphTargetBaseInfluence",S),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function rR(t,e,n,i,a){let s=new WeakMap;function r(c){const h=a.render.frame,m=c.geometry,u=e.get(c,m);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function l(){s=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:l}}const lR={[Zx]:"LINEAR_TONE_MAPPING",[Kx]:"REINHARD_TONE_MAPPING",[Qx]:"CINEON_TONE_MAPPING",[Jx]:"ACES_FILMIC_TONE_MAPPING",[eS]:"AGX_TONE_MAPPING",[tS]:"NEUTRAL_TONE_MAPPING",[$x]:"CUSTOM_TONE_MAPPING"};function oR(t,e,n,i,a,s){const r=new wi(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const h=new _i;h.setAttribute("position",new gi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gi([0,2,0,0,2,0],2));const m=new ES({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ys(h,m),p=new iT(-1,1,1,-1,0,1);let x=null,S=null,_=!1,f,g=null,M=[],y=!1;this.setSize=function(C,A){r.setSize(C,A),l!==null&&l.setSize(C,A),o!==null&&o.setSize(C,A);for(let v=0;v<M.length;v++){const b=M[v];b.setSize&&b.setSize(C,A)}},this.setEffects=function(C){M=C,y=M.length>0&&M[0].isRenderPass===!0;const A=r.width,v=r.height;M.length>0&&l===null&&(l=new wi(A,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}),o=new wi(A,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&M.some(w=>w.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new Lr(A,v),s===!0&&(c.format=La,c.type=Dr)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let w=0;w<M.length;w++){const N=M[w];N.setSize&&N.setSize(A,v),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(C,A){if(_||C.toneMapping===ta&&M.length===0)return!1;if(g=A,A!==null){const v=A.width,b=A.height;(r.width!==v||r.height!==b)&&this.setSize(v,b)}return y===!1&&C.setRenderTarget(r),f=C.toneMapping,C.toneMapping=ta,!0},this.hasRenderPass=function(){return y},this.end=function(C,A){C.toneMapping=f,_=!0;let v=r,b=l;for(let w=0;w<M.length;w++){const N=M[w];N.enabled!==!1&&(N.render(C,b,v,A),N.needsSwap!==!1&&(v=b,b=b===l?o:l))}if(x!==C.outputColorSpace||S!==C.toneMapping){x=C.outputColorSpace,S=C.toneMapping,m.defines={},it.getTransfer(x)===pt&&(m.defines.SRGB_TRANSFER="");const w=lR[S];w&&(m.defines[w]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(g),C.render(u,p),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),m.dispose()}}const CS=new En,wS=new Lr(1,1),NS=new SS(1),DS=new pS,LS=new Cb,US=new xS,E0=[],b0=[],T0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);function jr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=E0[a];if(s===void 0&&(s=new Float32Array(a),E0[a]=s),e!==0){i.toArray(s,0);for(let r=1,l=0;r!==e;++r)l+=n,t[r].toArray(s,l)}return s}function Yt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Nu(t,e){let n=b0[e];n===void 0&&(n=new Int32Array(e),b0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function cR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function uR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function fR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function dR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function hR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;R0.set(i),t.uniformMatrix2fv(this.addr,!1,R0),Zt(n,i)}}function pR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;A0.set(i),t.uniformMatrix3fv(this.addr,!1,A0),Zt(n,i)}}function mR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;T0.set(i),t.uniformMatrix4fv(this.addr,!1,T0),Zt(n,i)}}function gR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function _R(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function vR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function xR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function SR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function MR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function yR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function ER(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function Du(t){return t.version===0&&(t.compareFunction=dS,t.needsUpdate=!0),t}function bR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=Du(wS):s=CS,n.setTexture2D(e||s,a)}function TR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||LS,a)}function AR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Du(NS):s=US,n.setTextureCube(e||s,a)}function RR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||DS,a)}function CR(t){switch(t){case 5126:return cR;case 35664:return uR;case 35665:return fR;case 35666:return dR;case 35674:return hR;case 35675:return pR;case 35676:return mR;case 5124:case 35670:return gR;case 35667:case 35671:return _R;case 35668:case 35672:return vR;case 35669:case 35673:return xR;case 5125:return SR;case 36294:return MR;case 36295:return yR;case 36296:return ER;case 35678:case 36198:case 36298:case 36306:case 35682:return bR;case 35679:case 36299:case 36307:return TR;case 35680:case 36300:case 36308:case 36293:return AR;case 36289:case 36303:case 36311:case 36292:return RR}}function wR(t,e){t.uniform1fv(this.addr,e)}function NR(t,e){const n=jr(e,this.size,2);t.uniform2fv(this.addr,n)}function DR(t,e){const n=jr(e,this.size,3);t.uniform3fv(this.addr,n)}function LR(t,e){const n=jr(e,this.size,4);t.uniform4fv(this.addr,n)}function UR(t,e){const n=jr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function OR(t,e){const n=jr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function PR(t,e){const n=jr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function IR(t,e){t.uniform1iv(this.addr,e)}function FR(t,e){t.uniform2iv(this.addr,e)}function zR(t,e){t.uniform3iv(this.addr,e)}function BR(t,e){t.uniform4iv(this.addr,e)}function HR(t,e){t.uniform1uiv(this.addr,e)}function GR(t,e){t.uniform2uiv(this.addr,e)}function VR(t,e){t.uniform3uiv(this.addr,e)}function kR(t,e){t.uniform4uiv(this.addr,e)}function jR(t,e,n){const i=this.cache,a=e.length,s=Nu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Du(wS):r=CS;for(let l=0;l!==a;++l)n.setTexture2D(e[l]||r,s[l])}function XR(t,e,n){const i=this.cache,a=e.length,s=Nu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||LS,s[r])}function WR(t,e,n){const i=this.cache,a=e.length,s=Nu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Du(NS):r=US;for(let l=0;l!==a;++l)n.setTextureCube(e[l]||r,s[l])}function qR(t,e,n){const i=this.cache,a=e.length,s=Nu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||DS,s[r])}function YR(t){switch(t){case 5126:return wR;case 35664:return NR;case 35665:return DR;case 35666:return LR;case 35674:return UR;case 35675:return OR;case 35676:return PR;case 5124:case 35670:return IR;case 35667:case 35671:return FR;case 35668:case 35672:return zR;case 35669:case 35673:return BR;case 5125:return HR;case 36294:return GR;case 36295:return VR;case 36296:return kR;case 35678:case 36198:case 36298:case 36306:case 35682:return jR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return qR}}class ZR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=CR(n.type)}}class KR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=YR(n.type)}}class QR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const l=a[s];l.setValue(e,n[l.id],i)}}}const Xf=/(\w+)(\])?(\[|\.)?/g;function C0(t,e){t.seq.push(e),t.map[e.id]=e}function JR(t,e,n){const i=t.name,a=i.length;for(Xf.lastIndex=0;;){const s=Xf.exec(i),r=Xf.lastIndex;let l=s[1];const o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===a){C0(n,c===void 0?new ZR(l,t,e):new KR(l,t,e));break}else{let m=n.map[l];m===void 0&&(m=new QR(l),C0(n,m)),n=m}}}class yc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const l=e.getActiveUniform(n,r),o=e.getUniformLocation(n,l.name);JR(l,o,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const l=n[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function w0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $R=37297;let eC=0;function tC(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${n[r]}`)}return i.join(`
`)}const N0=new Ve;function nC(t){it._getMatrix(N0,it.workingColorSpace,t);const e=`mat3( ${N0.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case nu:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function D0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const l=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+tC(t.getShaderSource(e),l)}else return s}function iC(t,e){const n=nC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aC={[Zx]:"Linear",[Kx]:"Reinhard",[Qx]:"Cineon",[Jx]:"ACESFilmic",[eS]:"AgX",[tS]:"Neutral",[$x]:"Custom"};function sC(t,e){const n=aC[e];return n===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ec=new q;function rC(){it.getLuminanceCoefficients(ec);const t=ec.x.toFixed(4),e=ec.y.toFixed(4),n=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lC(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function oC(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function cC(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:l}}return n}function fl(t){return t!==""}function L0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function U0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(t){return t.replace(uC,fC)}function fC(t,e){const n=Ke[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(n)}const dC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(t){return t.replace(dC,hC)}function hC(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function P0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pC={[gc]:"SHADOWMAP_TYPE_PCF",[ul]:"SHADOWMAP_TYPE_VSM"};function mC(t){return pC[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gC={[jl]:"ENVMAP_MODE_REFRACTION"};function _C(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":gC[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vC={[Yx]:"ENVMAP_BLENDING_MULTIPLY",[ib]:"ENVMAP_BLENDING_MIX",[ab]:"ENVMAP_BLENDING_ADD"};function xC(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":vC[t.combine]||"ENVMAP_BLENDING_NONE"}function SC(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,l=n.fragmentShader;const o=mC(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_C(n),m=xC(n),u=lC(n),p=oC(s),x=a.createProgram();let S,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(fl).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(fl).join(`
`),_.length>0&&(_+=`
`)):(S=[P0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),_=[P0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ta?"#define TONE_MAPPING":"",n.toneMapping!==ta?Ke.tonemapping_pars_fragment:"",n.toneMapping!==ta?sC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,iC("linearToOutputTexel",n.outputColorSpace),rC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fl).join(`
`)),r=Oh(r),r=L0(r,n),r=U0(r,n),l=Oh(l),l=L0(l,n),l=U0(l,n),r=O0(r),l=O0(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===jg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=f+S+r,M=f+_+l,y=w0(a,a.VERTEX_SHADER,g),C=w0(a,a.FRAGMENT_SHADER,M);a.attachShader(x,y),a.attachShader(x,C),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(N){if(t.debug.checkShaderErrors){const P=a.getProgramInfoLog(x)||"",G=a.getShaderInfoLog(y)||"",Z=a.getShaderInfoLog(C)||"",L=P.trim(),X=G.trim(),U=Z.trim();let O=!0,W=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,C);else{const H=D0(a,y,"vertex"),K=D0(a,C,"fragment");ft("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+H+`
`+K)}else L!==""?He("WebGLProgram: Program Info Log:",L):(X===""||U==="")&&(W=!1);W&&(N.diagnostics={runnable:O,programLog:L,vertexShader:{log:X,prefix:S},fragmentShader:{log:U,prefix:_}})}a.deleteShader(y),a.deleteShader(C),v=new yc(a,x),b=cC(a,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(x,$R)),w},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eC++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}let MC=0;class yC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new EC(e),n.set(e,i)),i}}class EC{constructor(e){this.id=MC++,this.code=e,this.usedTimes=0}}function bC(t){return t===Ss||t===$c||t===eu}function TC(t,e,n,i,a,s){const r=new mS,l=new yC,o=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return o.add(v),v===0?"uv":`uv${v}`}function x(v,b,w,N,P,G){const Z=N.fog,L=P.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||X,U),W=u[v.type];let H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&He("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=K!==void 0?K.length:0;let Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let se,B,ie,fe;if(W){const ue=yi[W];se=ue.vertexShader,B=ue.fragmentShader}else{se=v.vertexShader,B=v.fragmentShader;const ue=l.getVertexShaderStage(v),je=l.getFragmentShaderStage(v);l.update(v,ue,je),ie=ue.id,fe=je.id}const he=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,We=P.isBatchedMesh===!0,Ne=!!v.map,Fe=!!v.matcap,Ae=!!O,Re=Ae&&O.isPMREMTexture===!0,Ze=!!v.aoMap,ze=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,nt=!!v.normalMap,Kt=!!v.displacementMap,Ft=!!v.emissiveMap,fn=!!v.metalnessMap,An=!!v.roughnessMap,Qt=v.anisotropy>0,F=v.clearcoat>0,_n=v.diffuseRoughness>0,xt=v.dispersion>0,St=v.retroreflectivity>0,Me=v.iridescence>0,ct=v.sheen>0,Ie=v.transmission>0,Be=Qt&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,V=F&&!!v.clearcoatRoughnessMap,oe=_n&&!!v.diffuseRoughnessMap,te=Me&&!!v.iridescenceMap,pe=Me&&!!v.iridescenceThicknessMap,ve=ct&&!!v.sheenColorMap,J=ct&&!!v.sheenRoughnessMap,$=!!v.specularMap,_e=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=Ie&&!!v.transmissionMap,Q=Ie&&!!v.thicknessMap,me=!!v.gradientMap,le=!!v.alphaMap,ge=v.alphaTest>0,Oe=!!v.alphaHash,qe=!!v.extensions;let z=ta;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(z=t.toneMapping);const de=Re?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:B,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:We,batchingColor:We&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,outputColorSpace:he===null?t.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:Fe,envMap:Ae,envMapMode:Ae&&O.mapping,envMapPMREM:Re,envMapMaxLod:Re?de.length-1:null,envMapSize:Re?de[0].width:null,aoMap:Ze,lightMap:ze,bumpMap:Et,normalMap:nt,displacementMap:Kt,emissiveMap:Ft,normalMapObjectSpace:nt&&v.normalMapType===lb,normalMapTangentSpace:nt&&v.normalMapType===kg,packedNormalMap:nt&&v.normalMapType===kg&&bC(v.normalMap.format),metalnessMap:fn,roughnessMap:An,anisotropy:Qt,anisotropyMap:Be,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:_n,diffuseRoughnessMap:oe,dispersion:xt,retroreflection:St,iridescence:Me,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:ct,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:$,specularColorMap:_e,specularIntensityMap:D,transmission:Ie,transmissionMap:ee,thicknessMap:Q,gradientMap:me,opaque:v.transparent===!1&&v.blending===Rl&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:Oe,combine:v.combine,mapUv:Ne&&p(v.map.channel),aoMapUv:Ze&&p(v.aoMap.channel),lightMapUv:ze&&p(v.lightMap.channel),bumpMapUv:Et&&p(v.bumpMap.channel),normalMapUv:nt&&p(v.normalMap.channel),displacementMapUv:Kt&&p(v.displacementMap.channel),emissiveMapUv:Ft&&p(v.emissiveMap.channel),metalnessMapUv:fn&&p(v.metalnessMap.channel),roughnessMapUv:An&&p(v.roughnessMap.channel),anisotropyMapUv:Be&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(v.sheenRoughnessMap.channel),specularMapUv:$&&p(v.specularMap.channel),specularColorMapUv:_e&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:ee&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:le&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(nt||Qt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ne||le),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:z,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qi,flipSided:v.side===Un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function S(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)b.push(w),b.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(_(b,v),f(b,v),b.push(t.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function g(v){const b=u[v.type];let w;if(b){const N=yi[b];w=Jb.clone(N.uniforms)}else w=v.uniforms;return w}function M(v,b){let w=h.get(b);return w!==void 0?++w.usedTimes:(w=new SC(t,b,v,a),c.push(w),h.set(b,w)),w}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){l.remove(v)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:g,acquireProgram:M,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:A}}function AC(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let l=t.get(r);return l===void 0&&(l={},t.set(r,l)),l}function i(r){t.delete(r)}function a(r,l,o){t.get(r)[l]=o}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function RC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function I0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function F0(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,x,S,_,f){let g=t[e];return g===void 0?(g={id:u.id,object:u,geometry:p,material:x,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:f},t[e]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=x,g.materialVariant=r(u),g.groupOrder=S,g.renderOrder=u.renderOrder,g.z=_,g.group=f),e++,g}function o(u,p,x,S,_,f,g){g.reversedDepth===!0&&(_=-_);const M=l(u,p,x,S,_,f);x.transmission>0?i.push(M):x.transparent===!0?a.push(M):n.push(M)}function c(u,p,x,S,_,f){const g=l(u,p,x,S,_,f);x.transmission>0?i.unshift(g):x.transparent===!0?a.unshift(g):n.unshift(g)}function h(u,p){n.length>1&&n.sort(u||RC),i.length>1&&i.sort(p||I0),a.length>1&&a.sort(p||I0)}function m(){for(let u=e,p=t.length;u<p;u++){const x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:o,unshift:c,finish:m,sort:h}}function CC(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new F0,t.set(i,[r])):a>=s.length?(r=new F0,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function wC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new ot};break;case"SpotLight":n={position:new q,direction:new q,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function NC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let DC=0;function LC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function UC(t){const e=new wC,n=NC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const a=new q,s=new Ot,r=new Ot;function l(c){let h=0,m=0,u=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,x=0,S=0,_=0,f=0,g=0,M=0,y=0,C=0,A=0,v=0,b=0,w=0,N=0;c.sort(LC);for(let G=0,Z=c.length;G<Z;G++){const L=c[G],X=L.color,U=L.intensity,O=L.distance;let W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=X.r*U,m+=X.g*U,u+=X.b*U;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],U);N++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,re=n.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=re,i.sunShadowMap[x]=W;const Ee=K.getViewportCount();for(let se=0;se<Ee;se++)i.sunShadowMatrix[S+se]=K.getMatrix(se),i.sunShadowCascade[S+se]=K._cascadeData[se];S+=Ee,x++}i.sun[p]=H,p++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,re=n.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,i.directionalShadow[_]=re,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=L.shadow.matrix,C++}i.directional[_]=H,_++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(X).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[g]=H;const K=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[g]=K.matrix,L.castShadow){const re=n.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,i.spotShadow[g]=re,i.spotShadowMap[g]=W,v++}g++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(X).multiplyScalar(U),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=H,M++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const K=L.shadow,re=n.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,re.shadowCameraNear=K.camera.near,re.shadowCameraFar=K.camera.far,i.pointShadow[f]=re,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=L.shadow.matrix,A++}i.point[f]=H,f++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(U),H.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[y]=H,y++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=u;const P=i.hash;(P.sunLength!==p||P.directionalLength!==_||P.pointLength!==f||P.spotLength!==g||P.rectAreaLength!==M||P.hemiLength!==y||P.numSunShadows!==x||P.numDirectionalShadows!==C||P.numPointShadows!==A||P.numSpotShadows!==v||P.numSpotMaps!==b||P.numLightProbes!==N)&&(i.sun.length=p,i.directional.length=_,i.spot.length=g,i.rectArea.length=M,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=N,P.sunLength=p,P.directionalLength=_,P.pointLength=f,P.spotLength=g,P.rectAreaLength=M,P.hemiLength=y,P.numSunShadows=x,P.numDirectionalShadows=C,P.numPointShadows=A,P.numSpotShadows=v,P.numSpotMaps=b,P.numLightProbes=N,i.version=DC++)}function o(c,h){let m=0,u=0,p=0,x=0,S=0,_=0;const f=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const y=c[g];if(y.isSunLight){const C=i.sun[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),m++}else if(y.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),u++}else if(y.isSpotLight){const C=i.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),x++}else if(y.isRectAreaLight){const C=i.rectArea[S];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){const C=i.point[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const C=i.hemi[_];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),_++}}}return{setup:l,setupView:o,state:i}}function z0(t){const e=new UC(t),n=[],i=[],a=[];function s(m){h.camera=m,n.length=0,i.length=0,a.length=0}function r(m){m.isLightProbeGrid?a.push(m):n.push(m)}function l(m){i.push(m)}function o(){e.setup(n),a.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function OC(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let l;return r===void 0?(l=new z0(t),e.set(a,[l])):s>=r.length?(l=new z0(t),r.push(l)):l=r[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const PC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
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
}`,FC=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],zC=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],B0=new Ot,al=new q,Wf=new q;function BC(t,e,n){let i=new su;const a=new rt,s=new rt,r=new Ut,l=new tT,o=new nT,c={},h=n.maxTextureSize,m={[xs]:Un,[Un]:xs,[qi]:qi},u=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:PC,fragmentShader:IC}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const x=new _i;x.setAttribute("position",new Va(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ys(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let f=this.type;this.render=function(A,v,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===HE&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gc);const w=t.getRenderTarget(),N=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),G=t.state;G.setBlending(mr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Z=f!==this.type;Z&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=A.length;L<X;L++){const U=A[L],O=U.shadow;if(O===void 0){He("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);const W=O.getFrameExtents();a.multiply(W),s.copy(O.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/W.x),a.x=s.x*W.x,O.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/W.y),a.y=s.y*W.y,O.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||Z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ul){if(U.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new wi(a.x,a.y,{format:Ss,type:Di,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Lr(a.x,a.y,Ai),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=qa,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn}else U.isPointLight?(O.map=new Qp(a.x),O.map.depthTexture=new SS(a.x,Ni)):(O.map=new wi(a.x,a.y),O.map.depthTexture=new Lr(a.x,a.y,Ni)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=qa,this.type===gc?(O.map.depthTexture.compareFunction=H?fS:uS,O.map.depthTexture.minFilter=Dn,O.map.depthTexture.magFilter=Dn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);const K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,b);const re=O.camera.layers.mask&4294967294?O.camera.layers:b.layers;for(let Ee=0;Ee<K;Ee++){const se=O.getCamera(Ee);if(U.isPointLight){const B=O.camera,ie=O.matrix,fe=U.distance||B.far;fe!==B.far&&(B.far=fe,B.updateProjectionMatrix()),al.setFromMatrixPosition(U.matrixWorld),B.position.copy(al),Wf.copy(B.position),Wf.add(FC[Ee]),B.up.copy(zC[Ee]),B.lookAt(Wf),B.updateMatrixWorld(),ie.makeTranslation(-al.x,-al.y,-al.z),B0.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O._frustum.setFromProjectionMatrix(B0,B.coordinateSystem,B.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,Ee),t.clear();else{Ee===0&&(t.setRenderTarget(O.map),t.clear());const B=O.getViewport(Ee);r.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),G.viewport(r)}i=O.getFrustum(Ee),y(v,b,se,U,re,this.type)}O.isPointLightShadow!==!0&&this.type===ul&&g(O,b),O.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(w,N,P)};function g(A,v){const b=e.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new wi(a.x,a.y,{format:Ss,type:Di}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,b,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,b,p,S,null)}function M(A,v,b,w){let N=null;const P=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)N=P;else if(N=b.isPointLight===!0?o:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const G=N.uuid,Z=v.uuid;let L=c[G];L===void 0&&(L={},c[G]=L);let X=L[Z];X===void 0&&(X=N.clone(),L[Z]=X,v.addEventListener("dispose",C)),N=X}if(N.visible=v.visible,N.wireframe=v.wireframe,w===ul?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:m[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const G=t.properties.get(N);G.light=b}return N}function y(A,v,b,w,N,P){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ul)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const L=e.update(A),X=A.material;if(Array.isArray(X)){const U=L.groups;for(let O=0,W=U.length;O<W;O++){const H=U[O],K=X[H.materialIndex];if(K&&K.visible){const re=M(A,K,w,P);A.onBeforeShadow(t,A,v,b,L,re,H),t.renderBufferDirect(b,null,L,re,A,H),A.onAfterShadow(t,A,v,b,L,re,H)}}}else if(X.visible){const U=M(A,X,w,P);A.onBeforeShadow(t,A,v,b,L,U,null),t.renderBufferDirect(b,null,L,U,A,null),A.onAfterShadow(t,A,v,b,L,U,null)}}const Z=A.children;for(let L=0,X=Z.length;L<X;L++)y(Z[L],v,b,w,N,P)}function C(A){A.target.removeEventListener("dispose",C);for(const b in c){const w=c[b],N=A.target.uuid;N in w&&(w[N].dispose(),delete w[N])}}}function HC(t,e){function n(){let D=!1;const ee=new Ut;let Q=null;const me=new Ut(0,0,0,0);return{setMask:function(le){Q!==le&&!D&&(t.colorMask(le,le,le,le),Q=le)},setLocked:function(le){D=le},setClear:function(le,ge,Oe,qe,z){z===!0&&(le*=qe,ge*=qe,Oe*=qe),ee.set(le,ge,Oe,qe),me.equals(ee)===!1&&(t.clearColor(le,ge,Oe,qe),me.copy(ee))},reset:function(){D=!1,Q=null,me.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Q=null,me=null,le=null;return{setReversed:function(ge){if(ee!==ge){const Oe=e.get("EXT_clip_control");ge?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=ge;const qe=le;le=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(ge){ge?ce(t.DEPTH_TEST):xe(t.DEPTH_TEST)},setMask:function(ge){Q!==ge&&!D&&(t.depthMask(ge),Q=ge)},setFunc:function(ge){if(ee&&(ge=vb[ge]),me!==ge){switch(ge){case Wd:t.depthFunc(t.NEVER);break;case qd:t.depthFunc(t.ALWAYS);break;case Yd:t.depthFunc(t.LESS);break;case kl:t.depthFunc(t.LEQUAL);break;case Zd:t.depthFunc(t.EQUAL);break;case Kd:t.depthFunc(t.GEQUAL);break;case Qd:t.depthFunc(t.GREATER);break;case Jd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=ge}},setLocked:function(ge){D=ge},setClear:function(ge){le!==ge&&(le=ge,ee&&(ge=1-ge),t.clearDepth(ge))},reset:function(){D=!1,Q=null,me=null,le=null,ee=!1}}}function a(){let D=!1,ee=null,Q=null,me=null,le=null,ge=null,Oe=null,qe=null,z=null;return{setTest:function(de){D||(de?ce(t.STENCIL_TEST):xe(t.STENCIL_TEST))},setMask:function(de){ee!==de&&!D&&(t.stencilMask(de),ee=de)},setFunc:function(de,De,ue){(Q!==de||me!==De||le!==ue)&&(t.stencilFunc(de,De,ue),Q=de,me=De,le=ue)},setOp:function(de,De,ue){(ge!==de||Oe!==De||qe!==ue)&&(t.stencilOp(de,De,ue),ge=de,Oe=De,qe=ue)},setLocked:function(de){D=de},setClear:function(de){z!==de&&(t.clearStencil(de),z=de)},reset:function(){D=!1,ee=null,Q=null,me=null,le=null,ge=null,Oe=null,qe=null,z=null}}}const s=new n,r=new i,l=new a;let o={};const c=new WeakMap;let h={},m={},u={},p=new WeakMap,x=[],S=null,_=!1,f=null,g=null,M=null,y=null,C=null,A=null,v=null,b=new ot(0,0,0),w=0,N=!1,P=null,G=null,Z=null,L=null,X=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=W>=2);let K=null,re={};const Ee=t.getParameter(t.SCISSOR_BOX),se=t.getParameter(t.VIEWPORT),B=new Ut().fromArray(Ee),ie=new Ut().fromArray(se);function fe(D,ee,Q,me){const le=new Uint8Array(4),ge=t.createTexture();t.bindTexture(D,ge),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<Q;Oe++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(ee+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return ge}const he={};he[t.TEXTURE_2D]=fe(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=fe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=fe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=fe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),l.setClear(0),ce(t.DEPTH_TEST),r.setFunc(kl),Et(!1),nt(Bg),ce(t.CULL_FACE),Ze(mr);function ce(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function xe(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function We(D,ee){return u[D]!==ee?(t.bindFramebuffer(D,ee),u[D]=ee,D===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ee),D===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ne(D,ee){let Q=x,me=!1;if(D){Q=p.get(ee),Q===void 0&&(Q=[],p.set(ee,Q));const le=D.textures;if(Q.length!==le.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Oe=le.length;ge<Oe;ge++)Q[ge]=t.COLOR_ATTACHMENT0+ge;Q.length=le.length,me=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,me=!0);me&&t.drawBuffers(Q)}function Fe(D){return S!==D?(t.useProgram(D),S=D,!0):!1}const Ae={[os]:t.FUNC_ADD,[GE]:t.FUNC_SUBTRACT,[VE]:t.FUNC_REVERSE_SUBTRACT};Ae[kE]=t.MIN,Ae[jE]=t.MAX;const Re={[XE]:t.ZERO,[Xd]:t.ONE,[WE]:t.SRC_COLOR,[Bp]:t.SRC_ALPHA,[JE]:t.SRC_ALPHA_SATURATE,[KE]:t.DST_COLOR,[YE]:t.DST_ALPHA,[qE]:t.ONE_MINUS_SRC_COLOR,[Jc]:t.ONE_MINUS_SRC_ALPHA,[QE]:t.ONE_MINUS_DST_COLOR,[ZE]:t.ONE_MINUS_DST_ALPHA,[$E]:t.CONSTANT_COLOR,[eb]:t.ONE_MINUS_CONSTANT_COLOR,[tb]:t.CONSTANT_ALPHA,[nb]:t.ONE_MINUS_CONSTANT_ALPHA};function Ze(D,ee,Q,me,le,ge,Oe,qe,z,de){if(D===mr){_===!0&&(xe(t.BLEND),_=!1);return}if(_===!1&&(ce(t.BLEND),_=!0),D!==qx){if(D!==f||de!==N){if((g!==os||C!==os)&&(t.blendEquation(t.FUNC_ADD),g=os,C=os),de)switch(D){case Rl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hg:t.blendFunc(t.ONE,t.ONE);break;case Gg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Rl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Gg:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vg:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",D);break}M=null,y=null,A=null,v=null,b.set(0,0,0),w=0,f=D,N=de}return}le=le||ee,ge=ge||Q,Oe=Oe||me,(ee!==g||le!==C)&&(t.blendEquationSeparate(Ae[ee],Ae[le]),g=ee,C=le),(Q!==M||me!==y||ge!==A||Oe!==v)&&(t.blendFuncSeparate(Re[Q],Re[me],Re[ge],Re[Oe]),M=Q,y=me,A=ge,v=Oe),(qe.equals(b)===!1||z!==w)&&(t.blendColor(qe.r,qe.g,qe.b,z),b.copy(qe),w=z),f=D,N=!1}function ze(D,ee){D.side===qi?xe(t.CULL_FACE):ce(t.CULL_FACE);let Q=D.side===Un;ee&&(Q=!Q),Et(Q),D.blending===Rl&&D.transparent===!1?Ze(mr):Ze(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const me=D.stencilWrite;l.setTest(me),me&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):xe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){P!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),P=D)}function nt(D){D!==zE?(ce(t.CULL_FACE),D!==G&&(D===Bg?t.cullFace(t.BACK):D===BE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):xe(t.CULL_FACE),G=D}function Kt(D){D!==Z&&(O&&t.lineWidth(D),Z=D)}function Ft(D,ee,Q){D?(ce(t.POLYGON_OFFSET_FILL),(L!==ee||X!==Q)&&(L=ee,X=Q,r.getReversed()&&(ee=-ee,Q=-Q),t.polygonOffset(ee,Q))):xe(t.POLYGON_OFFSET_FILL)}function fn(D){D?ce(t.SCISSOR_TEST):xe(t.SCISSOR_TEST)}function An(D){D===void 0&&(D=t.TEXTURE0+U-1),K!==D&&(t.activeTexture(D),K=D)}function Qt(D,ee,Q){Q===void 0&&(K===null?Q=t.TEXTURE0+U-1:Q=K);let me=re[Q];me===void 0&&(me={type:void 0,texture:void 0},re[Q]=me),(me.type!==D||me.texture!==ee)&&(K!==Q&&(t.activeTexture(Q),K=Q),t.bindTexture(D,ee||he[D]),me.type=D,me.texture=ee)}function F(){const D=re[K];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _n(){try{t.compressedTexImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function xt(){try{t.compressedTexImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function St(){try{t.texSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function Me(){try{t.texSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function ct(){try{t.compressedTexSubImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function Ie(){try{t.compressedTexSubImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function Be(){try{t.texStorage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function R(){try{t.texStorage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function E(){try{t.texImage2D(...arguments)}catch(D){ft("WebGLState:",D)}}function V(){try{t.texImage3D(...arguments)}catch(D){ft("WebGLState:",D)}}function oe(D){return m[D]!==void 0?m[D]:t.getParameter(D)}function te(D,ee){m[D]!==ee&&(t.pixelStorei(D,ee),m[D]=ee)}function pe(D){B.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),B.copy(D))}function ve(D){ie.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function J(D,ee){let Q=c.get(ee);Q===void 0&&(Q=new WeakMap,c.set(ee,Q));let me=Q.get(D);me===void 0&&(me=t.getUniformBlockIndex(ee,D.name),t.uniformBlockBinding(ee,me,me),Q.set(D,me))}function $(D,ee,Q){const le=c.get(ee).get(D);o[le]!==Q&&(t.bindBufferBase(t.UNIFORM_BUFFER,le,Q),o[le]=Q)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},K=null,re={},u={},o={},p=new WeakMap,x=[],S=null,_=!1,f=null,g=null,M=null,y=null,C=null,A=null,v=null,b=new ot(0,0,0),w=0,N=!1,P=null,G=null,Z=null,L=null,X=null,B.set(0,0,t.canvas.width,t.canvas.height),ie.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),l.reset()}return{buffers:{color:s,depth:r,stencil:l},enable:ce,disable:xe,bindFramebuffer:We,drawBuffers:Ne,useProgram:Fe,setBlending:Ze,setMaterial:ze,setFlipSided:Et,setCullFace:nt,setLineWidth:Kt,setPolygonOffset:Ft,setScissorTest:fn,activeTexture:An,bindTexture:Qt,unbindTexture:F,compressedTexImage2D:_n,compressedTexImage3D:xt,texImage2D:E,texImage3D:V,pixelStorei:te,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Be,texStorage3D:R,texSubImage2D:St,texSubImage3D:Me,compressedTexSubImage2D:ct,compressedTexSubImage3D:Ie,scissor:pe,viewport:ve,reset:_e}}function GC(t,e,n,i,a,s,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,m=new Set;let u;const p=new WeakMap,x=new Set,S=new FinalizationRegistry(R=>x.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return _?new OffscreenCanvas(R,E):au("canvas")}function g(R,E,V){let oe=1;const te=Be(R);if((te.width>V||te.height>V)&&(oe=V/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const pe=Math.floor(oe*te.width),ve=Math.floor(oe*te.height);u===void 0&&(u=f(pe,ve));const J=E?f(pe,ve):u;return J.width=pe,J.height=ve,J.getContext("2d").drawImage(R,0,0,pe,ve),He("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+ve+")."),J}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){t.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(R,E,V,oe,te,pe=!1){if(R!==null){if(t[R]!==void 0)return t[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(V===t.FLOAT&&(J=t.R32F),V===t.HALF_FLOAT&&(J=t.R16F),V===t.UNSIGNED_BYTE&&(J=t.R8),V===t.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),V===t.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),E===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.R8UI),V===t.UNSIGNED_SHORT&&(J=t.R16UI),V===t.UNSIGNED_INT&&(J=t.R32UI),V===t.BYTE&&(J=t.R8I),V===t.SHORT&&(J=t.R16I),V===t.INT&&(J=t.R32I)),E===t.RG&&(V===t.FLOAT&&(J=t.RG32F),V===t.HALF_FLOAT&&(J=t.RG16F),V===t.UNSIGNED_BYTE&&(J=t.RG8),V===t.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),V===t.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RG8UI),V===t.UNSIGNED_SHORT&&(J=t.RG16UI),V===t.UNSIGNED_INT&&(J=t.RG32UI),V===t.BYTE&&(J=t.RG8I),V===t.SHORT&&(J=t.RG16I),V===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGB8UI),V===t.UNSIGNED_SHORT&&(J=t.RGB16UI),V===t.UNSIGNED_INT&&(J=t.RGB32UI),V===t.BYTE&&(J=t.RGB8I),V===t.SHORT&&(J=t.RGB16I),V===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),V===t.UNSIGNED_INT&&(J=t.RGBA32UI),V===t.BYTE&&(J=t.RGBA8I),V===t.SHORT&&(J=t.RGBA16I),V===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(V===t.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),V===t.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),V===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){const $=pe?nu:it.getTransfer(te);V===t.FLOAT&&(J=t.RGBA32F),V===t.HALF_FLOAT&&(J=t.RGBA16F),V===t.UNSIGNED_BYTE&&(J=$===pt?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),V===t.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),V===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(R,E){let V;return R?E===null||E===Ni||E===Dr?V=t.DEPTH24_STENCIL8:E===Ai?V=t.DEPTH32F_STENCIL8:E===Xl&&(V=t.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===Dr?V=t.DEPTH_COMPONENT24:E===Ai?V=t.DEPTH_COMPONENT32F:E===Xl&&(V=t.DEPTH_COMPONENT16),V}function b(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){const E=new WeakRef(R);i.get(R).__ref=E,x.add(E),S.register(R,E,E)}function N(R){const E=i.get(R).__ref;E!==void 0&&(x.delete(E),S.unregister(E))}function P(R){Z(R.target)}function G(R){L(R.target)}function Z(R){R.removeEventListener("dispose",P),N(R),U(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function L(R){R.removeEventListener("dispose",G),N(R),W(R)}function X(){for(const R of x){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):Z(E))}x.clear(),m.clear()}function U(R){const E=i.get(R);if(E.__webglInit===void 0)return;const V=R.source,oe=p.get(V);if(oe){const te=oe[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(R),Object.keys(oe).length===0&&p.delete(V)}i.remove(R)}function O(R){const E=i.get(R);t.deleteTexture(E.__webglTexture);const V=R.source,oe=p.get(V);delete oe[E.__cacheKey],r.memory.textures--}function W(R){const E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&Z(V),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let pe=0;pe<E.__webglFramebuffer[te].length;pe++)t.deleteFramebuffer(E.__webglFramebuffer[te][pe]);else t.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)t.deleteFramebuffer(E.__webglFramebuffer[te]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const oe=R.textures;for(let te=0,pe=oe.length;te<pe;te++){const ve=i.get(oe[te]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(oe[te])}i.remove(R)}let H=0;function K(){H=0}function re(){return H}function Ee(R){H=R}function se(){const R=H;return R>=a.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),H+=1,R}function B(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ie(R,E){const V=i.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const oe=R.image;if(oe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+E)}function fe(R,E){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ze(V,R,E);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+E)}function he(R,E){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ze(V,R,E);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+E)}function ce(R,E){const V=i.get(R);if(R.version>0&&V.__version!==R.version){Et(V,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+E)}const xe={[$d]:t.REPEAT,[Qi]:t.CLAMP_TO_EDGE,[eh]:t.MIRRORED_REPEAT},We={[cn]:t.NEAREST,[sb]:t.NEAREST_MIPMAP_NEAREST,[Co]:t.NEAREST_MIPMAP_LINEAR,[Dn]:t.LINEAR,[Sf]:t.LINEAR_MIPMAP_NEAREST,[Da]:t.LINEAR_MIPMAP_LINEAR},Ne={[cb]:t.NEVER,[dS]:t.ALWAYS,[ub]:t.LESS,[uS]:t.LEQUAL,[fb]:t.EQUAL,[fS]:t.GEQUAL,[db]:t.GREATER,[hb]:t.NOTEQUAL};function Fe(R,E){if(E.type===Ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Dn||E.magFilter===Sf||E.magFilter===Co||E.magFilter===Da||E.minFilter===Dn||E.minFilter===Sf||E.minFilter===Co||E.minFilter===Da)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,xe[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,xe[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,xe[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,We[E.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,We[E.minFilter]),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==Co&&E.minFilter!==Da||E.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ae(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),w(E));const oe=E.source;let te=p.get(oe);te===void 0&&(te={},p.set(oe,te));const pe=B(E);if(pe!==R.__cacheKey){te[pe]===void 0&&(te[pe]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,V=!0),te[pe].usedTimes++;const ve=te[R.__cacheKey];ve!==void 0&&(te[R.__cacheKey].usedTimes--,ve.usedTimes===0&&O(E)),R.__cacheKey=pe,R.__webglTexture=te[pe].texture}return V}function Re(R,E,V){return Math.floor(Math.floor(R/V)/E)}function Ze(R,E,V,oe){const pe=R.updateRanges;if(pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,V,oe,E.data);else{pe.sort((D,ee)=>D.start-ee.start);let ve=0;for(let D=1;D<pe.length;D++){const ee=pe[ve],Q=pe[D],me=ee.start+ee.count,le=Re(Q.start,E.width,4),ge=Re(ee.start,E.width,4);Q.start<=me+1&&le===ge&&Re(Q.start+Q.count-1,E.width,4)===le?ee.count=Math.max(ee.count,Q.start+Q.count-ee.start):(++ve,pe[ve]=Q)}pe.length=ve+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),$=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let D=0,ee=pe.length;D<ee;D++){const Q=pe[D],me=Math.floor(Q.start/4),le=Math.ceil(Q.count/4),ge=me%E.width,Oe=Math.floor(me/E.width),qe=le,z=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(t.UNPACK_SKIP_ROWS,Oe),n.texSubImage2D(t.TEXTURE_2D,0,ge,Oe,qe,z,V,oe,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,$),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function ze(R,E,V){let oe=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=t.TEXTURE_3D);const te=Ae(R,E),pe=E.source;n.bindTexture(oe,R.__webglTexture,t.TEXTURE0+V);const ve=i.get(pe);if(pe.version!==ve.__version||te===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const z=it.getPrimaries(it.workingColorSpace),de=E.colorSpace===Ta?null:it.getPrimaries(E.colorSpace),De=E.colorSpace===Ta||z===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let $=g(E.image,!1,a.maxTextureSize);$=Ie(E,$);const _e=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let ee=A(E.internalFormat,_e,D,E.normalized,E.colorSpace,E.isVideoTexture);Fe(oe,E);let Q;const me=E.mipmaps,le=E.isVideoTexture!==!0,ge=ve.__version===void 0||te===!0,Oe=pe.dataReady,qe=b(E,$);if(E.isDepthTexture)ee=v(E.format===La,E.type),ge&&(le?n.texStorage2D(t.TEXTURE_2D,1,ee,$.width,$.height):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,_e,D,null));else if(E.isDataTexture)if(me.length>0){le&&ge&&n.texStorage2D(t.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let z=0,de=me.length;z<de;z++)Q=me[z],le?Oe&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,Q.width,Q.height,_e,D,Q.data):n.texImage2D(t.TEXTURE_2D,z,ee,Q.width,Q.height,0,_e,D,Q.data);E.generateMipmaps=!1}else le?(ge&&n.texStorage2D(t.TEXTURE_2D,qe,ee,$.width,$.height),Oe&&Ze(E,$,_e,D)):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,_e,D,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,ee,me[0].width,me[0].height,$.depth);for(let z=0,de=me.length;z<de;z++)if(Q=me[z],E.format!==Ri)if(_e!==null)if(le){if(Oe)if(E.layerUpdates.size>0){const De=v0(Q.width,Q.height,E.format,E.type);for(const ue of E.layerUpdates){const je=Q.data.subarray(ue*De/Q.data.BYTES_PER_ELEMENT,(ue+1)*De/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,ue,Q.width,Q.height,1,_e,je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,0,Q.width,Q.height,$.depth,_e,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,z,ee,Q.width,Q.height,$.depth,0,Q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Oe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,0,Q.width,Q.height,$.depth,_e,D,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,z,ee,Q.width,Q.height,$.depth,0,_e,D,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&ge&&n.texStorage2D(t.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let z=0,de=me.length;z<de;z++)Q=me[z],E.format!==Ri?_e!==null?le?Oe&&n.compressedTexSubImage2D(t.TEXTURE_2D,z,0,0,Q.width,Q.height,_e,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,z,ee,Q.width,Q.height,0,Q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Oe&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,Q.width,Q.height,_e,D,Q.data):n.texImage2D(t.TEXTURE_2D,z,ee,Q.width,Q.height,0,_e,D,Q.data)}else if(E.isDataArrayTexture)if(le){if(ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,ee,$.width,$.height,$.depth),Oe)if(E.layerUpdates.size>0){const z=v0($.width,$.height,E.format,E.type);for(const de of E.layerUpdates){const De=$.data.subarray(de*z/$.data.BYTES_PER_ELEMENT,(de+1)*z/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,$.width,$.height,1,_e,D,De)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,D,$.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,_e,D,$.data);else if(E.isData3DTexture)le?(ge&&n.texStorage3D(t.TEXTURE_3D,qe,ee,$.width,$.height,$.depth),Oe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,D,$.data)):n.texImage3D(t.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,_e,D,$.data);else if(E.isFramebufferTexture){if(ge)if(le)n.texStorage2D(t.TEXTURE_2D,qe,ee,$.width,$.height);else{let z=$.width,de=$.height;for(let De=0;De<qe;De++)n.texImage2D(t.TEXTURE_2D,De,ee,z,de,0,_e,D,null),z>>=1,de>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const z=t.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),$.parentNode!==z){z.appendChild($),m.add(E),z.onpaint=de=>{const De=de.changedElements;for(const ue of m)De.includes(ue.image)&&(ue.needsUpdate=!0)},z.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,$);else{const De=t.RGBA,ue=t.RGBA,je=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,De,ue,je,$)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&ge){const z=Be(me[0]);n.texStorage2D(t.TEXTURE_2D,qe,ee,z.width,z.height)}for(let z=0,de=me.length;z<de;z++)Q=me[z],le?Oe&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,_e,D,Q):n.texImage2D(t.TEXTURE_2D,z,ee,_e,D,Q);E.generateMipmaps=!1}else if(le){if(ge){const z=Be($);n.texStorage2D(t.TEXTURE_2D,qe,ee,z.width,z.height)}Oe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,D,$)}else n.texImage2D(t.TEXTURE_2D,0,ee,_e,D,$);M(E)&&E.mipmapsAutoUpdate===!0&&y(oe),ve.__version=pe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Et(R,E,V){if(E.image.length!==6)return;const oe=Ae(R,E),te=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+V);const pe=i.get(te);if(te.version!==pe.__version||oe===!0){n.activeTexture(t.TEXTURE0+V);const ve=it.getPrimaries(it.workingColorSpace),J=E.colorSpace===Ta?null:it.getPrimaries(E.colorSpace),$=E.colorSpace===Ta||ve===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let ue=0;ue<6;ue++)!_e&&!D?ee[ue]=g(E.image[ue],!0,a.maxCubemapSize):ee[ue]=D?E.image[ue].image:E.image[ue],ee[ue]=Ie(E,ee[ue]);const Q=ee[0],me=s.convert(E.format,E.colorSpace),le=s.convert(E.type);let ge=A(E.internalFormat,me,le,E.normalized,E.colorSpace);const Oe=E.isVideoTexture!==!0,qe=pe.__version===void 0||oe===!0,z=te.dataReady;let de=b(E,Q);Fe(t.TEXTURE_CUBE_MAP,E);let De;if(E.isDepthTexture){if(ge=v(E.format===La,E.type),qe)if(Oe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,Q.width,Q.height);else for(let ue=0;ue<6;ue++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ge,Q.width,Q.height,0,me,le,null)}else if(_e){Oe&&qe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,ge,Q.width,Q.height);for(let ue=0;ue<6;ue++){De=ee[ue].mipmaps;for(let je=0;je<De.length;je++){const Nt=De[je];E.format!==Ri?me!==null?Oe?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,0,0,Nt.width,Nt.height,me,Nt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,ge,Nt.width,Nt.height,0,Nt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,0,0,Nt.width,Nt.height,me,le,Nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je,ge,Nt.width,Nt.height,0,me,le,Nt.data)}}}else{if(De=E.mipmaps,Oe&&qe){De.length>0&&de++;const ue=Be(ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,ge,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(D){Oe?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee[ue].width,ee[ue].height,me,le,ee[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ge,ee[ue].width,ee[ue].height,0,me,le,ee[ue].data);for(let je=0;je<De.length;je++){const vn=De[je].image[ue].image;Oe?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,0,0,vn.width,vn.height,me,le,vn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,ge,vn.width,vn.height,0,me,le,vn.data)}}else{Oe?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me,le,ee[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ge,me,le,ee[ue]);for(let je=0;je<De.length;je++){const Nt=De[je];Oe?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,0,0,me,le,Nt.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,je+1,ge,me,le,Nt.image[ue])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),pe.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function nt(R,E,V,oe,te,pe){const ve=s.convert(V.format,V.colorSpace),J=s.convert(V.type),$=A(V.internalFormat,ve,J,V.normalized,V.colorSpace),_e=i.get(E),D=i.get(V);if(D.__renderTarget=E,!_e.__hasExternalTextures){const ee=Math.max(1,E.width>>pe),Q=Math.max(1,E.height>>pe);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,pe,$,ee,Q,E.depth,0,ve,J,null):n.texImage2D(te,pe,$,ee,Q,0,ve,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),Me(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,te,D.__webglTexture,0,St(E)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,te,D.__webglTexture,pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Kt(R,E,V){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){const oe=E.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,pe=v(E.stencilBuffer,te),ve=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(E),pe,E.width,E.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(E),pe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,pe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,R)}else{const oe=E.textures;for(let te=0;te<oe.length;te++){const pe=oe[te],ve=s.convert(pe.format,pe.colorSpace),J=s.convert(pe.type),$=A(pe.internalFormat,ve,J,pe.normalized,pe.colorSpace);Me(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(E),$,E.width,E.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(E),$,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,$,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ft(R,E,V){const oe=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(E.depthTexture);te.__renderTarget=E;const pe=oe?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||pe.width!==E.width||pe.height!==E.height)&&(pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0),oe?ce(E.depthTexture,0):ie(E.depthTexture,0);const ve=te.__webglTexture,J=St(E),$=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,_e=E.depthTexture.format===La?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===qa)Me(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,_e,$,ve,0);else if(E.depthTexture.format===La)Me(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,_e,$,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(R){const E=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const oe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=oe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let oe=0;oe<6;oe++)Ft(E.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],R,0):Ft(E.__webglFramebuffer,R,0);else if(V){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=t.createRenderbuffer(),Kt(E.__webglDepthbuffer[oe],R,!1);else{const te=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Kt(E.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function An(R,E,V){const oe=i.get(R);E!==void 0&&nt(oe.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&fn(R)}function Qt(R){const E=R.texture,V=i.get(R),oe=i.get(E);R.addEventListener("dispose",G),w(R);const te=R.textures,pe=R.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=E.version,r.memory.textures++),pe){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<E.mipmaps.length;$++)V.__webglFramebuffer[J][$]=t.createFramebuffer()}else V.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[J]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(ve)for(let J=0,$=te.length;J<$;J++){const _e=i.get(te[J]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),r.memory.textures++)}if(R.samples>0&&Me(R)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const $=te[J];V.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const _e=s.convert($.format,$.colorSpace),D=s.convert($.type),ee=A($.internalFormat,_e,D,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Q=St(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,ee,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,V.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),Kt(V.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Fe(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)nt(V.__webglFramebuffer[J][$],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else nt(V.__webglFramebuffer[J],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(E)?y(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ve){for(let J=0,$=te.length;J<$;J++){const _e=te[J],D=i.get(_e);let ee=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,D.__webglTexture),Fe(ee,_e),nt(V.__webglFramebuffer,R,_e,t.COLOR_ATTACHMENT0+J,ee,0),M(_e)&&y(ee)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,oe.__webglTexture),Fe(J,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)nt(V.__webglFramebuffer[$],R,E,t.COLOR_ATTACHMENT0,J,$);else nt(V.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,J,0);M(E)?y(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&fn(R)}function F(R){const E=R.textures;for(let V=0,oe=E.length;V<oe;V++){const te=E[V];if(M(te)&&te.mipmapsAutoUpdate===!0){const pe=C(R),ve=i.get(te).__webglTexture;n.bindTexture(pe,ve),y(pe),n.unbindTexture()}}}const _n=[];function xt(R){if(R.samples>0){if(Me(R)===!1){const E=R.textures,V=R.width,oe=R.height;let te=t.COLOR_BUFFER_BIT;const pe=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=i.get(R),J=E.length>1;if(J)for(let _e=0;_e<E.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const D=i.get(E[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,V,oe,0,0,V,oe,te,t.NEAREST),o===!0&&(_n.length=0,_n.push(t.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_n.push(pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,_n))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let _e=0;_e<E.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const D=i.get(E[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function St(R){return Math.min(a.maxSamples,R.samples)}function Me(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ct(R){const E=r.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ie(R,E){const V=R.colorSpace,oe=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==tu&&V!==Ta&&(it.getTransfer(V)===pt?(oe!==Ri||te!==ai)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",V)),E}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=K,this.getTextureUnits=re,this.setTextureUnits=Ee,this.setTexture2D=ie,this.setTexture2DArray=fe,this.setTexture3D=he,this.setTextureCube=ce,this.rebindTextures=An,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Me,this.dispose=X}function VC(t,e){function n(i,a=Ta){let s;const r=it.getTransfer(a);if(i===ai)return t.UNSIGNED_BYTE;if(i===Gp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Vp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===sS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===rS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===iS)return t.BYTE;if(i===aS)return t.SHORT;if(i===Xl)return t.UNSIGNED_SHORT;if(i===Hp)return t.INT;if(i===Ni)return t.UNSIGNED_INT;if(i===Ai)return t.FLOAT;if(i===Di)return t.HALF_FLOAT;if(i===lS)return t.ALPHA;if(i===oS)return t.RGB;if(i===Ri)return t.RGBA;if(i===qa)return t.DEPTH_COMPONENT;if(i===La)return t.DEPTH_STENCIL;if(i===cS)return t.RED;if(i===kp)return t.RED_INTEGER;if(i===Ss)return t.RG;if(i===jp)return t.RG_INTEGER;if(i===Xp)return t.RGBA_INTEGER;if(i===_c||i===vc||i===xc||i===Sc)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_c)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_c)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===ah)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===th)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===lh||i===oh||i===ch||i===$c||i===uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sh||i===rh)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===oh)return s.COMPRESSED_R11_EAC;if(i===ch)return s.COMPRESSED_SIGNED_R11_EAC;if(i===$c)return s.COMPRESSED_RG11_EAC;if(i===uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===Sh||i===Mh||i===yh||i===Eh||i===bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Th)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===wh||i===eu||i===Nh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ch)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const kC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jC=`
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

}`;class XC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new MS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Es({vertexShader:kC,fragmentShader:jC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ys(new wu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WC extends ws{constructor(e,n){super();const i=this;let a=null,s=1,r=null,l="local-floor",o=1,c=null,h=null,m=null,u=null,p=null,x=null;const S=typeof XRWebGLBinding<"u",_=new XC,f={},g=n.getContextAttributes();let M=null,y=null;const C=[],A=[],v=new rt;let b=null,w=null;const N=new Mi;N.viewport=new Ut;const P=new Mi;P.viewport=new Ut;const G=[N,P],Z=new aT;let L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ie=C[B];return ie===void 0&&(ie=new wf,C[B]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(B){let ie=C[B];return ie===void 0&&(ie=new wf,C[B]=ie),ie.getGripSpace()},this.getHand=function(B){let ie=C[B];return ie===void 0&&(ie=new wf,C[B]=ie),ie.getHandSpace()};function U(B){const ie=A.indexOf(B.inputSource);if(ie===-1)return;const fe=C[ie];fe!==void 0&&(fe.update(B.inputSource,B.frame,c||r),fe.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){a.removeEventListener("select",U),a.removeEventListener("selectstart",U),a.removeEventListener("selectend",U),a.removeEventListener("squeeze",U),a.removeEventListener("squeezestart",U),a.removeEventListener("squeezeend",U),a.removeEventListener("end",O),a.removeEventListener("inputsourceschange",W);for(let B=0;B<C.length;B++){const ie=A[B];ie!==null&&(A[B]=null,C[B].disconnect(ie))}L=null,X=null,_.reset();for(const B in f)delete f[B];if(e.setRenderTarget(M),p=null,u=null,m=null,a=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),w!==null){const B=w.camera;B.fov=w.fov,B.zoom=w.zoom,B.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){l=B,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(a,n)),m},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(B){if(a=B,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",U),a.addEventListener("selectstart",U),a.addEventListener("selectend",U),a.addEventListener("squeeze",U),a.addEventListener("squeezestart",U),a.addEventListener("squeezeend",U),a.addEventListener("end",O),a.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,he=null,ce=null;g.depth&&(ce=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=g.stencil?La:qa,he=g.stencil?Dr:Ni);const xe={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:s};m=this.getBinding(),u=m.createProjectionLayer(xe),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new wi(u.textureWidth,u.textureHeight,{format:Ri,type:ai,depthTexture:new Lr(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,n,fe),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new wi(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await a.requestReferenceSpace(l),se.setContext(a),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(B){for(let ie=0;ie<B.removed.length;ie++){const fe=B.removed[ie],he=A.indexOf(fe);he>=0&&(A[he]=null,C[he].disconnect(fe))}for(let ie=0;ie<B.added.length;ie++){const fe=B.added[ie];let he=A.indexOf(fe);if(he===-1){for(let xe=0;xe<C.length;xe++)if(xe>=A.length){A.push(fe),he=xe;break}else if(A[xe]===null){A[xe]=fe,he=xe;break}if(he===-1)break}const ce=C[he];ce&&ce.connect(fe)}}function H(B,ie){ie===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ie.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(a===null)return;let ie=B.near,fe=B.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),Z.near=P.near=N.near=ie,Z.far=P.far=N.far=fe,(L!==Z.near||X!==Z.far)&&(a.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,X=Z.far),Z.layers.mask=B.layers.mask|6,N.layers.mask=Z.layers.mask&-5,P.layers.mask=Z.layers.mask&-3;const he=B.parent,ce=Z.cameras;H(Z,he);for(let xe=0;xe<ce.length;xe++)H(ce[xe],he);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),w===null&&B.isPerspectiveCamera&&(w={camera:B,fov:B.fov,zoom:B.zoom}),K(B,Z,he)};function K(B,ie,fe){fe===null?B.matrix.copy(ie.matrixWorld):(B.matrix.copy(fe.matrixWorld),B.matrix.invert(),B.matrix.multiply(ie.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ie.projectionMatrix),B.projectionMatrixInverse.copy(ie.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Dh*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(B){o=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Z)},this.getCameraTexture=function(B){return f[B]};let re=null;function Ee(B,ie){if(h=ie.getViewerPose(c||r),x=ie,h!==null){const fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let he=!1;fe.length!==Z.cameras.length&&(Z.cameras.length=0,he=!0);for(let Ne=0;Ne<fe.length;Ne++){const Fe=fe[Ne];let Ae=null;if(p!==null)Ae=p.getViewport(Fe);else{const Ze=m.getViewSubImage(u,Fe);Ae=Ze.viewport,Ne===0&&(e.setRenderTargetTextures(y,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(y))}let Re=G[Ne];Re===void 0&&(Re=new Mi,Re.layers.enable(Ne),Re.viewport=new Ut,G[Ne]=Re),Re.matrix.fromArray(Fe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Fe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ne===0&&(Z.matrix.copy(Re.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),he===!0&&Z.cameras.push(Re)}const ce=a.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){m=i.getBinding();const Ne=m.getDepthInformation(fe[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(Ne,a.renderState)}if(ce&&ce.includes("camera-access")&&S){e.state.unbindTexture(),m=i.getBinding();for(let Ne=0;Ne<fe.length;Ne++){const Fe=fe[Ne].camera;if(Fe){let Ae=f[Fe];Ae||(Ae=new MS,f[Fe]=Ae);const Re=m.getCameraImage(Fe);Ae.sourceTexture=Re}}}}for(let fe=0;fe<C.length;fe++){const he=A[fe],ce=C[fe];he!==null&&ce!==void 0&&ce.update(he,ie,c||r)}re&&re(B,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}const se=new bS;se.setAnimationLoop(Ee),this.setAnimationLoop=function(B){re=B},this.dispose=function(){}}}const qC=new Ot,OS=new Ve;OS.set(-1,0,0,0,1,0,0,0,1);function YC(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,yS(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function a(_,f,g,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),m(_,f)):f.isMeshPhongMaterial?(s(_,f),h(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),u(_,f),f.isMeshPhysicalMaterial&&p(_,f,y)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),S(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(r(_,f),f.isLineDashedMaterial&&l(_,f)):f.isPointsMaterial?o(_,f,g,M):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Un&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Un&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const g=e.get(f),M=g.envMap,y=g.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(qC.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(OS),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function r(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function l(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function o(_,f,g,M){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*g,_.scale.value=M*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function m(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,g){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Un&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function S(_,f){const g=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ZC(t,e,n,i){let a={},s={};function r(g,M){const y=M.program;i.uniformBlockBinding(g,y,a[g.id])}function l(g,M){let y=a[g.id];y===void 0&&(x(g),y=o(g),a[g.id]=y,g.addEventListener("dispose",_));const C=M.program;i.updateUBOMapping(g,C);const A=e.render.frame;s[g.id]!==A&&(c(g),s[g.id]=A)}function o(g){const M=t.createBuffer(),y=g.__size,C=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,C),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(g){const M=a[g.id],y=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let A=0,v=y.length;A<v;A++){const b=y[A];if(Array.isArray(b))for(let w=0,N=b.length;w<N;w++)h(b[w],A,w,C);else h(b,A,0,C)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,y,C){if(u(g,M,y,C)===!0){const A=g.__offset,v=g.value;if(Array.isArray(v)){let b=0;for(let w=0;w<v.length;w++){const N=v[w],P=S(N,!0);m(N,g.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,g.__data)}}function m(g,M,y){typeof g=="number"||typeof g=="boolean"?M[y]=g:g.isMatrix3?(M[y]=g.elements[0],M[y+1]=g.elements[1],M[y+2]=g.elements[2],M[y+3]=0,M[y+4]=g.elements[3],M[y+5]=g.elements[4],M[y+6]=g.elements[5],M[y+7]=0,M[y+8]=g.elements[6],M[y+9]=g.elements[7],M[y+10]=g.elements[8],M[y+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-y),y):g.toArray(M,y)}function u(g,M,y,C){const A=g.value,v=M+"_"+y;if(Array.isArray(A)){C[v]===void 0&&(C[v]=[]);const b=C[v];let w=!1;for(let N=0;N<A.length;N++)p(A[N],b,N)===!0&&(w=!0);return w}return p(A,C,v)}function p(g,M,y){if(M[y]===void 0)return typeof g=="number"||typeof g=="boolean"?M[y]=g:ArrayBuffer.isView(g)?M[y]=g.slice():M[y]=g.clone(),!0;{const C=M[y];if(typeof g=="number"||typeof g=="boolean"){if(C!==g)return M[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(C.equals(g)===!1)return C.copy(g),!0}}return!1}function x(g){const M=g.uniforms;let y=0;const C=16;for(let v=0,b=M.length;v<b;v++){const w=Array.isArray(M[v])?M[v]:[M[v]];for(let N=0,P=w.length;N<P;N++){const G=w[N],Z=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(M[v])||Array.isArray(G.value);let X=y;for(let O=0,W=Z.length;O<W;O++){const H=Z[O],K=S(H,L),re=y%C,Ee=re%K.boundary,se=re+Ee;y+=Ee,se!==0&&C-se<K.storage&&(y+=C-se),O===0&&(X=y),y+=K.storage}const U=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new U((y-X)/Float32Array.BYTES_PER_ELEMENT),G.__offset=X}}const A=y%C;return A>0&&(y+=C-A),g.__size=y,g.__cache={},this}function S(g,M){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):He("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){const M=g.target;M.removeEventListener("dispose",_),t.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function f(){for(const g in a)t.deleteBuffer(a[g]);a={},s={}}return{bind:r,update:l,dispose:f}}const KC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function QC(){return Si===null&&(Si=new Xb(KC,16,16,Ss,Di),Si.name="DFG_LUT",Si.minFilter=Dn,Si.magFilter=Dn,Si.wrapS=Qi,Si.wrapT=Qi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class JC{constructor(e={}){const{canvas:n=gb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ai}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const S=p,_=new Set([Xp,jp,kp]),f=new Set([ai,Ni,Xl,Dr,Gp,Vp]),g=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let C=null,A=null;const v=[],b=[];let w=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ta,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let P=!1,G=null,Z=null,L=null,X=null;this._outputColorSpace=Qn;let U=0,O=0,W=null,H=-1,K=null;const re=new Ut,Ee=new Ut;let se=null;const B=new ot(0);let ie=0,fe=n.width,he=n.height,ce=1,xe=null,We=null;const Ne=new Ut(0,0,fe,he),Fe=new Ut(0,0,fe,he);let Ae=!1;const Re=new su,Ze=new Zp;let ze=!1,Et=!1;const nt=new Ot,Kt=new q,Ft=new Ut,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let An=!1;function Qt(){return W===null?ce:1}let F=i;function _n(T,I){return n.getContext(T,I)}let xt,St,Me,ct,Ie,Be,R,E,V,oe,te,pe,ve,J,$,_e,D,ee,Q,me,le,ge,Oe;try{const T={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zp}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",ue,!1),F===null){const I="webgl2";if(F=_n(I,T),F===null)throw _n(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(T){throw n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),ft("WebGLRenderer: "+T.message),T}function qe(){xt=new tR(F),xt.init(),le=new VC(F,xt),St=new j1(F,xt,e,le),Me=new HC(F,xt),St.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),Z=F.createFramebuffer(),L=F.createFramebuffer(),X=F.createFramebuffer(),ct=new aR(F),Ie=new AC,Be=new GC(F,xt,Me,Ie,St,le,ct),R=new eR(N),E=new rT(F),ge=new V1(F,E),V=new nR(F,E,ct,ge),oe=new rR(F,V,E,ge,ct),ee=new sR(F,St,Be),$=new X1(Ie),te=new TC(N,R,xt,St,ge,$),pe=new YC(N,Ie),ve=new CC,J=new OC(xt),D=new G1(N,R,Me,oe,x,o),_e=new BC(N,oe,St),Oe=new ZC(F,ct,St,Me),Q=new k1(F,xt,ct),me=new iR(F,xt,ct),ct.programs=te.programs,N.capabilities=St,N.extensions=xt,N.properties=Ie,N.renderLists=ve,N.shadowMap=_e,N.state=Me,N.info=ct}S!==ai&&(w=new oR(S,n.width,n.height,l,a,s));const z=new WC(N,F);this.xr=z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T!==void 0&&(ce=T,this.setSize(fe,he,!1))},this.getSize=function(T){return T.set(fe,he)},this.setSize=function(T,I,Y=!0){if(z.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,he=I,n.width=Math.floor(T*ce),n.height=Math.floor(I*ce),Y===!0&&(n.style.width=T+"px",n.style.height=I+"px"),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(fe*ce,he*ce).floor()},this.setDrawingBufferSize=function(T,I,Y){fe=T,he=I,ce=Y,n.width=Math.floor(T*Y),n.height=Math.floor(I*Y),this.setViewport(0,0,T,I)},this.setEffects=function(T){if(S===ai){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let I=0;I<T.length;I++)if(T[I].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,I,Y,k){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,I,Y,k),Me.viewport(re.copy(Ne).multiplyScalar(Qt()).round())},this.getScissor=function(T){return T.copy(Fe)},this.setScissor=function(T,I,Y,k){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,I,Y,k),Me.scissor(Ee.copy(Fe).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(T){Me.setScissorTest(Ae=T)},this.setOpaqueSort=function(T){xe=T},this.setTransparentSort=function(T){We=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,Y=!0){let k=0;if(T){let j=!1;if(W!==null){const ye=W.texture.format;j=_.has(ye)}if(j){const ye=W.texture.type,we=f.has(ye),Se=D.getClearColor(),Te=D.getClearAlpha(),Pe=Se.r,ke=Se.g,$e=Se.b;we?(g[0]=Pe,g[1]=ke,g[2]=$e,g[3]=Te,F.clearBufferuiv(F.COLOR,0,g)):(M[0]=Pe,M[1]=ke,M[2]=$e,M[3]=Te,F.clearBufferiv(F.COLOR,0,M))}else k|=F.COLOR_BUFFER_BIT}I&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),D.dispose(),ve.dispose(),J.dispose(),Be.dispose(),Ie.dispose(),R.dispose(),oe.dispose(),V.dispose(),ge.dispose(),Oe.dispose(),te.dispose(),z.dispose(),z.removeEventListener("sessionstart",ua),z.removeEventListener("sessionend",nm),Ka.stop()};function de(T){T.preventDefault(),Wg("WebGLRenderer: Context Lost."),P=!0}function De(){Wg("WebGLRenderer: Context Restored."),P=!1;const T=ct.autoReset,I=_e.enabled,Y=_e.autoUpdate,k=_e.needsUpdate,j=_e.type;qe(),ct.autoReset=T,_e.enabled=I,_e.autoUpdate=Y,_e.needsUpdate=k,_e.type=j}function ue(T){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){const I=T.target;I.removeEventListener("dispose",je),Nt(I)}function Nt(T){vn(T),Ie.remove(T)}function vn(T){const I=Ie.get(T).programs;I!==void 0&&(I.forEach(function(Y){te.releaseProgram(Y)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,Y,k,j,ye){I===null&&(I=fn);const we=j.isMesh&&j.matrixWorld.determinantAffine()<0,Se=zS(T,I,Y,k,j);Me.setMaterial(k,we);let Te=Y.index,Pe=1;if(k.wireframe===!0){if(Te=V.getWireframeAttribute(Y),Te===void 0)return;Pe=2}const ke=Y.drawRange,$e=Y.attributes.position;let Le=ke.start*Pe,et=(ke.start+ke.count)*Pe;ye!==null&&(Le=Math.max(Le,ye.start*Pe),et=Math.min(et,(ye.start+ye.count)*Pe)),Te!==null?(Le=Math.max(Le,0),et=Math.min(et,Te.count)):$e!=null&&(Le=Math.max(Le,0),et=Math.min(et,$e.count));const Ht=et-Le;if(Ht<0||Ht===1/0)return;ge.setup(j,k,Se,Y,Te);let bt,Mt=Q;if(Te!==null&&(bt=E.get(Te),Mt=me,Mt.setIndex(bt)),j.isMesh)k.wireframe===!0?(Me.setLineWidth(k.wireframeLinewidth*Qt()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(j.isLine){let dn=k.linewidth;dn===void 0&&(dn=1),Me.setLineWidth(dn*Qt()),j.isLineSegments?Mt.setMode(F.LINES):j.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else j.isPoints?Mt.setMode(F.POINTS):j.isSprite&&Mt.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const dn=j._multiDrawStarts,Ue=j._multiDrawCounts,xn=j._multiDrawCount,ut=Te?E.get(Te).bytesPerElement:1,Qa=Ie.get(k).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)Qa.setValue(F,"_gl_DrawID",hn),Mt.render(dn[hn]/ut,Ue[hn])}else if(j.isInstancedMesh)Mt.renderInstances(Le,Ht,j.count);else if(Y.isInstancedBufferGeometry){const dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,dn);Mt.renderInstances(Le,Ht,Ue)}else Mt.render(Le,Ht)};function Yn(T,I,Y,k){G!==null&&T.isNodeMaterial&&G.setObject(k,T),ze===!0&&$.setState(T,Y,!1),T.transparent===!0&&T.side===qi&&T.forceSinglePass===!1?(T.side=Un,T.needsUpdate=!0,Xr(T,I,k),T.side=xs,T.needsUpdate=!0,Xr(T,I,k),T.side=qi):Xr(T,I,k)}this.compile=function(T,I,Y=null){Y===null&&(Y=T),G!==null&&G.renderStart(T,I,Y),A=J.get(Y),A.init(I),b.push(A),Y.traverseVisible(function(j){j.isLight&&j.layers.test(I.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),T!==Y&&T.traverseVisible(function(j){j.isLight&&j.layers.test(I.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Et=this.localClippingEnabled,ze=$.init(this.clippingPlanes,Et),ze===!0&&$.setGlobalState(this.clippingPlanes,I),G!==null&&_e.render(A.state.shadowsArray,Y,I);const k=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ye=j.material;if(ye)if(Array.isArray(ye))for(let we=0;we<ye.length;we++){const Se=ye[we];Yn(Se,Y,I,j),k.add(Se)}else Yn(ye,Y,I,j),k.add(ye)}),A=b.pop(),G!==null&&G.renderEnd(),k},this.compileAsync=function(T,I,Y=null){const k=this.compile(T,I,Y);return new Promise(j=>{function ye(){if(k.forEach(function(we){const Te=Ie.get(we).currentProgram;(Te===void 0||Te.isReady())&&k.delete(we)}),k.size===0){j(T);return}setTimeout(ye,10)}xt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ca=null;function Lu(T){ca&&ca(T)}function ua(){Ka.stop()}function nm(){Ka.start()}const Ka=new bS;Ka.setAnimationLoop(Lu),typeof self<"u"&&Ka.setContext(self),this.setAnimationLoop=function(T){ca=T,z.setAnimationLoop(T),T===null?Ka.stop():Ka.start()},z.addEventListener("sessionstart",ua),z.addEventListener("sessionend",nm),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;G!==null&&G.renderStart(T,I);const Y=z.enabled===!0&&z.isPresenting===!0,k=w!==null&&(W===null||Y)&&w.begin(N,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(I),I=z.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,I,W),A=J.get(T,b.length),A.init(I),A.state.textureUnits=Be.getTextureUnits(),b.push(A),nt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ze.setFromArrayCamera(I):Re.setFromProjectionMatrix(nt,mi,I.reversedDepth),Et=this.localClippingEnabled,ze=$.init(this.clippingPlanes,Et),C=ve.get(T,v.length),C.init(),v.push(C),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){const we=N.xr.getDepthSensingMesh();we!==null&&Uu(we,I,-1/0,N.sortObjects)}Uu(T,I,0,N.sortObjects),C.finish(),G!==null&&G.updateLights(A.state.lightsArray),N.sortObjects===!0&&C.sort(xe,We),An=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,An&&D.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),ze===!0&&$.beginShadows();const j=A.state.shadowsArray;if(_e.render(j,T,I),ze===!0&&$.endShadows(),(k&&w.hasRenderPass())===!1){const we=C.opaque,Se=C.transmissive;if(A.setupLights(),I.isArrayCamera){const Te=I.cameras;if(Se.length>0)for(let Pe=0,ke=Te.length;Pe<ke;Pe++){const $e=Te[Pe];am(we,Se,T,$e)}An&&D.render(T);for(let Pe=0,ke=Te.length;Pe<ke;Pe++){const $e=Te[Pe];im(C,T,$e,$e.viewport)}}else Se.length>0&&am(we,Se,T,I),An&&D.render(T),im(C,T,I)}W!==null&&O===0&&(Be.updateMultisampleRenderTarget(W),Be.updateRenderTargetMipmap(W)),k&&w.end(N),T.isScene===!0&&T.onAfterRender(N,T,I),ge.resetDefaultState(),H=-1,K=null,b.pop(),b.length>0?(A=b[b.length-1],Be.setTextureUnits(A.state.textureUnits),ze===!0&&$.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,G!==null&&G.renderEnd()};function Uu(T,I,Y,k){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const we=I.isArrayCamera?Ze:Re;if(!T.frustumCulled||T.intersectsFrustum(we)){k&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);const Se=oe.update(T),Te=T.material;Te.visible&&C.push(T,Se,Te,Y,Ft.z,null,I)}}else if(T.isMesh||T.isLine||T.isPoints){const we=I.isArrayCamera?Ze:Re;if(!T.frustumCulled||T.intersectsFrustum(we)){const Se=oe.update(T),Te=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ft.copy(Se.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(Te)){const Pe=Se.groups;for(let ke=0,$e=Pe.length;ke<$e;ke++){const Le=Pe[ke],et=Te[Le.materialIndex];et&&et.visible&&C.push(T,Se,et,Y,Ft.z,Le,I)}}else Te.visible&&C.push(T,Se,Te,Y,Ft.z,null,I)}}}const ye=T.children;for(let we=0,Se=ye.length;we<Se;we++)Uu(ye[we],I,Y,k)}function im(T,I,Y,k){const{opaque:j,transmissive:ye,transparent:we}=T;A.setupLightsView(Y),ze===!0&&$.setGlobalState(N.clippingPlanes,Y),k&&Me.viewport(re.copy(k)),j.length>0&&co(j,I,Y),ye.length>0&&co(ye,I,Y),we.length>0&&co(we,I,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function am(T,I,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){const Le=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new wi(1,1,{generateMipmaps:!0,type:Le?Di:ai,minFilter:Da,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ye=A.state.transmissionRenderTarget[k.id],we=k.viewport||re;ye.setSize(we.z*N.transmissionResolutionScale,we.w*N.transmissionResolutionScale);const Se=N.getRenderTarget(),Te=N.getActiveCubeFace(),Pe=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(B),ie=N.getClearAlpha(),ie<1&&N.setClearColor(16777215,.5),N.clear(),An&&D.render(Y);const ke=N.toneMapping;N.toneMapping=ta;const $e=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ze===!0&&$.setGlobalState(N.clippingPlanes,k),co(T,Y,k),Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,Ht=I.length;et<Ht;et++){const bt=I[et],{object:Mt,geometry:dn,material:Ue,group:xn}=bt;if(Ue.side===qi&&Mt.layers.test(k.layers)){const ut=Ue.side;Ue.side=Un,Ue.needsUpdate=!0,sm(Mt,Y,k,dn,Ue,xn),Ue.side=ut,Ue.needsUpdate=!0,Le=!0}}Le===!0&&(Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye))}N.setRenderTarget(Se,Te,Pe),N.setClearColor(B,ie),$e!==void 0&&(k.viewport=$e),N.toneMapping=ke}function co(T,I,Y){const k=I.isScene===!0?I.overrideMaterial:null;for(let j=0,ye=T.length;j<ye;j++){const we=T[j],{object:Se,geometry:Te,group:Pe}=we;let ke=we.material;ke.allowOverride===!0&&k!==null&&(ke=k),Se.layers.test(Y.layers)&&sm(Se,I,Y,Te,ke,Pe)}}function sm(T,I,Y,k,j,ye){G!==null&&j.isNodeMaterial&&G.setObject(T,j),T.onBeforeRender(N,I,Y,k,j,ye),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(N,I,Y,k,T,ye),j.transparent===!0&&j.side===qi&&j.forceSinglePass===!1?(j.side=Un,j.needsUpdate=!0,N.renderBufferDirect(Y,I,k,j,T,ye),j.side=xs,j.needsUpdate=!0,N.renderBufferDirect(Y,I,k,j,T,ye),j.side=qi):N.renderBufferDirect(Y,I,k,j,T,ye),T.onAfterRender(N,I,Y,k,j,ye)}function rm(T){let I=0;for(const Y of T)Y.texture!==null&&I++;return I}function Xr(T,I,Y){I.isScene!==!0&&(I=fn);const k=Ie.get(T),j=A.state.lights,ye=A.state.shadowsArray,we=j.state.version,Se=te.getParameters(T,j.state,ye,I,Y,A.state.lightProbeGridArray),Te=te.getProgramCacheKey(Se);let Pe=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;const ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,ke),k.envMapRotation=k.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",je),Pe=new Map,k.programs=Pe,k.programVariants=new Map);let $e=Pe.get(Te);if($e!==void 0){if(k.currentProgram===$e&&k.lightsStateVersion===we)return om(T,Se),$e}else Se.uniforms=te.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,Y,Se),T.onBeforeCompile(Se,N),$e=te.acquireProgram(Se,Te),Pe.set(Te,$e),k.uniforms=Se.uniforms;const Le=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=$.uniform),om(T,Se),k.needsLights=HS(T),k.lightsStateVersion=we,k.needsLights&&(Le.ambientLightColor.value=j.state.ambient,Le.lightProbe.value=j.state.probe,Le.sunLights.value=j.state.sun,Le.sunLightShadows.value=j.state.sunShadow,Le.directionalLights.value=j.state.directional,Le.directionalLightShadows.value=j.state.directionalShadow,Le.spotLights.value=j.state.spot,Le.spotLightShadows.value=j.state.spotShadow,Le.rectAreaLights.value=j.state.rectArea,Le.ltc_1.value=j.state.rectAreaLTC1,Le.ltc_2.value=j.state.rectAreaLTC2,Le.pointLights.value=j.state.point,Le.pointLightShadows.value=j.state.pointShadow,Le.hemisphereLights.value=j.state.hemi,Le.sunShadowMatrix.value=j.state.sunShadowMatrix,Le.sunShadowCascade.value=j.state.sunShadowCascade,Le.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Le.spotLightMatrix.value=j.state.spotLightMatrix,Le.spotLightMap.value=j.state.spotLightMap,Le.pointShadowMatrix.value=j.state.pointShadowMatrix),k.numLightProbeGrids=rm(A.state.lightProbeGridArray),k.currentProgram=$e,k.uniformsList=null,$e}function FS(T,I,Y,k,j){const ye=Ie.get(T),we=ye.currentProgram.id+","+k+","+j;let Se=ye.programVariants.get(we);return Se===void 0?(Se=Xr(T,I,Y),ye.programVariants.set(we,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=k,ye.toneMapping=j),Se}function lm(T){if(T.uniformsList===null){const I=T.currentProgram.getUniforms();T.uniformsList=yc.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function om(T,I){const Y=Ie.get(T);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function zS(T,I,Y,k,j){I.isScene!==!0&&(I=fn),Be.resetTextureUnits();const ye=I.fog,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,Se=W===null?N.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:it.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pe=R.get(k.envMap||we,Te),ke=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Le=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Ht=!!Y.morphAttributes.color;let bt=ta;k.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(bt=N.toneMapping);const Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=Mt!==void 0?Mt.length:0,Ue=Ie.get(k),xn=A.state.lights;if(ze===!0&&(Et===!0||T!==K)){const Lt=T===K&&k.id===H;$.setState(k,T,Lt)}let ut=!1,Qa=!1;k.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==xn.state.version||j.isBatchedMesh&&Ue.batching===!1||!j.isBatchedMesh&&Ue.batching===!0||j.isBatchedMesh&&Ue.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ue.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ue.instancing===!1||!j.isInstancedMesh&&Ue.instancing===!0||j.isSkinnedMesh&&Ue.skinning===!1||!j.isSkinnedMesh&&Ue.skinning===!0||j.isInstancedMesh&&Ue.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ue.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ue.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ue.instancingMorph===!1&&j.morphTexture!==null||Ue.envMap!==Pe||k.fog===!0&&Ue.fog!==ye||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==$.numPlanes||Ue.numIntersection!==$.numIntersection)||Ue.vertexAlphas!==ke||Ue.vertexTangents!==$e||Ue.morphTargets!==Le||Ue.morphNormals!==et||Ue.morphColors!==Ht||Ue.morphTargetsCount!==dn||Ue.numLightProbeGrids!==rm(A.state.lightProbeGridArray)?ut=!0:(Ue.outputColorSpace!==Se||Ue.toneMapping!==bt)&&(Qa=!0):(ut=!0,Ue.__version=k.version);let hn=Ue.currentProgram;(ut===!0||Qa===!0)&&(hn=Qa===!0?FS(k,I,j,Se,bt):Xr(k,I,j),G&&k.isNodeMaterial&&G.onUpdateProgram(k,hn,Ue));let uo=!1,fa=!1,Ja=!1;const lt=hn.getUniforms(),an=Ue.uniforms;if(Me.useProgram(hn.program)&&(uo=!0,fa=!0,Ja=!0),k.id!==H&&(H=k.id,fa=!0),uo||K!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",T.projectionMatrix),lt.setValue(F,"viewMatrix",T.matrixWorldInverse);const Jt=lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,Kt.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&lt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,fa=!0,Ja=!0)}if(Ue.needsLights&&(xn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",xn.state.sunShadowMap,Be),xn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,Be),xn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",xn.state.spotShadowMap,Be),xn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",xn.state.pointShadowMap,Be)),j.isSkinnedMesh){lt.setOptional(F,j,"bindMatrix"),lt.setOptional(F,j,"bindMatrixInverse");const Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),lt.setValue(F,"boneTexture",Lt.boneTexture,Be))}j.isBatchedMesh&&(lt.setOptional(F,j,"batchingTexture"),lt.setValue(F,"batchingTexture",j._matricesTexture,Be),lt.setOptional(F,j,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",j._indirectTexture,Be),lt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",j._colorsTexture,Be));const oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ee.update(j,Y,hn),(fa||Ue.receiveShadow!==j.receiveShadow)&&(Ue.receiveShadow=j.receiveShadow,lt.setValue(F,"receiveShadow",j.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(an.envMapIntensity.value=I.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=QC()),fa){if(lt.setValue(F,"toneMappingExposure",N.toneMappingExposure),Ue.needsLights&&BS(an,Ja),ye&&k.fog===!0&&pe.refreshFogUniforms(an,ye),pe.refreshMaterialUniforms(an,k,ce,he,A.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Lt=y;let Jt=0;for(const Oi of A.state.lightProbeGridArray)Oi.texture!==null&&(Lt.textures[Jt]=Oi.texture,Lt.min[Jt]=Oi.boundingBox.min,Lt.max[Jt]=Oi.boundingBox.max,Lt.resolution[Jt]=Oi.resolution,Jt++);for(const Oi in Lt)Lt[Oi].length=Jt;an.probesSH.value=Lt.textures,an.probesMin.value=Lt.min,an.probesMax.value=Lt.max,an.probesResolution.value=Lt.resolution}yc.upload(F,lm(Ue),an,Be)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(yc.upload(F,lm(Ue),an,Be),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&lt.setValue(F,"center",j.center),lt.setValue(F,"modelViewMatrix",j.modelViewMatrix),lt.setValue(F,"normalMatrix",j.normalMatrix),lt.setValue(F,"modelMatrix",j.matrixWorld),k.uniformsGroups!==void 0){const Lt=k.uniformsGroups;for(let Jt=0,Oi=Lt.length;Jt<Oi;Jt++){const um=Lt[Jt];Oe.update(um,hn),Oe.bind(um,hn)}}return hn}function BS(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.sunLights.needsUpdate=I,T.sunLightShadows.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function HS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,I,Y){const k=Ie.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=I,Ie.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){const Y=Ie.get(T);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(T,I=0,Y=0){W=T,U=I,O=Y;let k=null,j=!1,ye=!1;if(T){const Se=Ie.get(T);if(Se.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),re.copy(T.viewport),Ee.copy(T.scissor),se=T.scissorTest,Me.viewport(re),Me.scissor(Ee),Me.setScissorTest(se),H=-1;return}else if(Se.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(Se.__hasExternalTextures)Be.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ke=T.depthTexture;if(Se.__boundDepthTexture!==ke){if(ke!==null&&Ie.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}const Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);const Pe=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?k=Pe[I][Y]:k=Pe[I],j=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?k=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?k=Pe[Y]:k=Pe,re.copy(T.viewport),Ee.copy(T.scissor),se=T.scissorTest}else re.copy(Ne).multiplyScalar(ce).floor(),Ee.copy(Fe).multiplyScalar(ce).floor(),se=Ae;if(Y!==0&&(k=Z),Me.bindFramebuffer(F.FRAMEBUFFER,k)&&Me.drawBuffers(T,k),Me.viewport(re),Me.scissor(Ee),Me.setScissorTest(se),j){const Se=Ie.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,Y)}else if(ye){const Se=I;for(let Te=0;Te<T.textures.length;Te++){const Pe=Ie.get(T.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Pe.__webglTexture,Y,Se)}}else if(T!==null&&Y!==0){const Se=Ie.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,Y)}H=-1};function cm(T){const I=Ie.get(T);return(I.__readFormat!==T.format||I.__readType!==T.type)&&(I.__readFormat=T.format,I.__readType=T.type,I.__formatReadable=St.textureFormatReadable(T.format),I.__typeReadable=St.textureTypeReadable(T.type)),I}this.readRenderTargetPixels=function(T,I,Y,k,j,ye,we,Se=0){if(!(T&&T.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we],Array.isArray(Te)&&(Te=Te[0])),Te){Me.bindFramebuffer(F.FRAMEBUFFER,Te);try{const Pe=T.textures[Se],ke=Pe.format,$e=Pe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const Le=cm(Pe);if(Le.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-k&&Y>=0&&Y<=T.height-j&&F.readPixels(I,Y,k,j,le.convert(ke),le.convert($e),ye)}finally{const Pe=W!==null?Ie.get(W).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,I,Y,k,j,ye,we,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we],Array.isArray(Te)&&(Te=Te[0])),Te)if(I>=0&&I<=T.width-k&&Y>=0&&Y<=T.height-j){Me.bindFramebuffer(F.FRAMEBUFFER,Te);const Pe=T.textures[Se],ke=Pe.format,$e=Pe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const Le=cm(Pe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(I,Y,k,j,le.convert(ke),le.convert($e),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ht=W!==null?Ie.get(W).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Ht);const bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _b(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(et),F.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,Y=0){const k=Math.pow(2,-Y),j=Math.floor(T.image.width*k),ye=Math.floor(T.image.height*k),we=I!==null?I.x:0,Se=I!==null?I.y:0;Be.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,we,Se,j,ye),Me.unbindTexture()},this.copyTextureToTexture=function(T,I,Y=null,k=null,j=0,ye=0){let we,Se,Te,Pe,ke,$e,Le,et,Ht;const bt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Y!==null)we=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Pe=Y.min.x,ke=Y.min.y,$e=Y.isBox3?Y.min.z:0;else{const lt=Math.pow(2,-j);we=Math.floor(bt.width*lt),Se=Math.floor(bt.height*lt),T.isDataArrayTexture?Te=bt.depth:T.isData3DTexture?Te=Math.floor(bt.depth*lt):Te=1,Pe=0,ke=0,$e=0}k!==null?(Le=k.x,et=k.y,Ht=k.z):(Le=0,et=0,Ht=0);const Mt=le.convert(I.format),dn=le.convert(I.type);let Ue;I.isData3DTexture?(Be.setTexture3D(I,0),Ue=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Be.setTexture2DArray(I,0),Ue=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(I,0),Ue=F.TEXTURE_2D),Me.activeTexture(F.TEXTURE0),Me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),Me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Me.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const xn=Me.getParameter(F.UNPACK_ROW_LENGTH),ut=Me.getParameter(F.UNPACK_IMAGE_HEIGHT),Qa=Me.getParameter(F.UNPACK_SKIP_PIXELS),hn=Me.getParameter(F.UNPACK_SKIP_ROWS),uo=Me.getParameter(F.UNPACK_SKIP_IMAGES);Me.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),Me.pixelStorei(F.UNPACK_SKIP_ROWS,ke),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,$e);const fa=T.isDataArrayTexture||T.isData3DTexture,Ja=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){const lt=Ie.get(T),an=Ie.get(I),oi=Ie.get(lt.__renderTarget),Lt=Ie.get(an.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,oi.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Jt=0;Jt<Te;Jt++)fa&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,j,$e+Jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(I).__webglTexture,ye,Ht+Jt)),F.blitFramebuffer(Pe,ke,Pe+we,ke+Se,Le,et,Le+we,et+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Ie.has(T)){const lt=Ie.get(T),an=Ie.get(I);Me.bindFramebuffer(F.READ_FRAMEBUFFER,L),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let oi=0;oi<Te;oi++)fa?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,j,$e+oi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,j),Ja?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,ye,Ht+oi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,ye),j!==0?F.blitFramebuffer(Pe,ke,Pe+we,ke+Se,Le,et,Le+we,et+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Ja?F.copyTexSubImage3D(Ue,ye,Le,et,Ht+oi,Pe,ke,we,Se):F.copyTexSubImage2D(Ue,ye,Le,et,Pe,ke,we,Se);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ja?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ue,ye,Le,et,Ht,we,Se,Te,Mt,dn,bt.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,ye,Le,et,Ht,we,Se,Te,Mt,bt.data):F.texSubImage3D(Ue,ye,Le,et,Ht,we,Se,Te,Mt,dn,bt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Le,et,we,Se,Mt,dn,bt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Le,et,bt.width,bt.height,Mt,bt.data):F.texSubImage2D(F.TEXTURE_2D,ye,Le,et,we,Se,Mt,dn,bt);Me.pixelStorei(F.UNPACK_ROW_LENGTH,xn),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,Qa),Me.pixelStorei(F.UNPACK_SKIP_ROWS,hn),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,uo),ye===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){U=0,O=0,W=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}const $C=`
attribute vec4 particle;
uniform vec4 viewState;
uniform vec2 aspectPan;
uniform vec2 pan;
uniform float size;
uniform vec3 focusOffset;
varying float group;
varying float depthFade;
void main() {
  vec3 p = (particle.xyz - focusOffset) / 1000.;
  float co = cos(viewState.x), si = sin(viewState.x);
  float cp = cos(viewState.y), sp = sin(viewState.y);
  vec3 world = vec3(co * p.x - si * p.y, si * p.x + co * p.y, p.z);
  float up = cp * world.z - sp * world.y;
  float depth = max(.25, viewState.z + cp * world.y + sp * world.z);
  float scale = viewState.w / depth;
  gl_Position = vec4(world.x * scale * aspectPan.x + pan.x,
                     up * scale + pan.y, 0., 1.);
  gl_PointSize = clamp(size * 11. / depth, 1., 42.);
  depthFade = clamp(9.5 / depth, .45, 1.35);
  group = particle.w;
}`,e3=`
precision mediump float;
uniform float mode;
uniform vec2 visible;
varying float group;
varying float depthFade;
void main() {
  if (mode > 2.5) {
    gl_FragColor = vec4(.98, .85, .42, .95);
    return;
  }
  if (mode > 1.5) {
    gl_FragColor = vec4(.36, .68, .88, .28);
    return;
  }
  if ((group < .5 ? visible.x : visible.y) < .5) discard;
  vec3 haloA = vec3(.18, .77, 1.0);
  vec3 haloB = vec3(.82, .44, 1.0);
  vec3 tint = mix(haloA, haloB, step(.5, group));
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p, p);
  if (r >= 1.) discard;
  if (mode < .5) {
    float a = exp(-5.0 * r) * (1. - r) * .034 * depthFade;
    gl_FragColor = vec4(tint, a);
  } else {
    float alpha = exp(-2.8 * r) * (1. - r) * .58 * depthFade;
    gl_FragColor = vec4(mix(tint, vec3(.94, .98, 1.), .48 * (1. - r)), alpha);
  }
}`,Ys={iso:{yaw:.14,pitch:.29,zoom:1,x:0,y:0},front:{yaw:0,pitch:0,zoom:1,x:0,y:0},top:{yaw:0,pitch:1.52,zoom:1,x:0,y:0},side:{yaw:1.57,pitch:0,zoom:1,x:0,y:0}};function t3(t,e=Ys.iso){if(!t||t.particles.length<4)return{...e};let n=0;const i=t.particles;for(let s=0;s<i.length;s+=4){const r=Math.hypot(i[s],i[s+1],i[s+2]);r>n&&(n=r)}const a=n>100?Math.min(3.2,Math.max(.33,3600/n)):1;return{...e,zoom:a,x:0,y:0}}const n3=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];function PS(t){const e=new Float32Array(t.length/4*24*4);let n=0;for(let i=0;i<t.length;i+=4){const a=t[i+3];for(const s of n3)for(const r of s){for(let l=0;l<3;l++)e[n++]=t[i+l]+(r&1<<l?a:-a);e[n++]=0}}return e}function _r(t,e,n,i,a,s,r){const l=Math.cos(i.yaw),o=Math.sin(i.yaw),c=Math.cos(i.pitch),h=Math.sin(i.pitch),m=(t-r[0])/1e3,u=(e-r[1])/1e3,p=(n-r[2])/1e3,x=l*m-o*u,S=o*m+l*u,_=Math.max(.25,9/i.zoom+c*S+h*p);return[(a*(1+i.x)+x*2.55*s/_)/2,(s*(1-i.y)-(c*p-h*S)*2.55*s/_)/2,_]}function i3(t){const e=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(!e)return null;const n=new JC({canvas:t,context:e,alpha:!0,antialias:!0});n.setClearColor(0,0);const i=new Ib,a=new Kp,s=new _i,r=new _i,l={value:new Ut},o={value:new rt},c={value:new rt},h={value:new rt},m={value:[0,0,0]},u=v=>new ES({vertexShader:$C,fragmentShader:e3,uniforms:{viewState:l,aspectPan:o,pan:c,visible:h,focusOffset:m,size:{value:1},mode:{value:v}},transparent:!0,depthTest:!1,depthWrite:!1,blending:qx,blendEquation:os,blendSrc:Bp,blendDst:v===2?Jc:Xd,blendSrcAlpha:Xd,blendDstAlpha:Jc}),p=u(0),x=u(1),S=u(2),_=new h0(s,p),f=new h0(s,x),g=new Zb(r,S);[_,f,g].forEach((v,b)=>{v.frustumCulled=!1,v.renderOrder=b,i.add(v)});let M=null;function y(v,b){const w=v.getAttribute("particle");if(w&&w.count===b.length/4)w.array.set(b),w.needsUpdate=!0;else{w&&v.dispose();const N=new Va(new Float32Array(b),4);v.setAttribute("particle",N),v.setAttribute("position",N)}v.setDrawRange(0,b.length/4)}let C=0,A=0;return{draw(v,b,w,N,P,G){(C!==t.width||A!==t.height)&&(C=t.width,A=t.height,n.setSize(C,A,!1)),v&&(v!==M&&(y(s,v.particles),y(r,PS(v.boxes)),M=v),m.value=G,l.value.set(b.yaw,b.pitch,9/b.zoom,2.55),o.value.set(A/C,0),c.value.set(b.x,b.y),h.value.set(+w[0],+w[1]),p.uniforms.size.value=30*P,x.uniforms.size.value=2.75*P,g.visible=N&&v.boxes.length>0,n.render(i,a))},free(){s.dispose(),r.dispose(),p.dispose(),x.dispose(),S.dispose(),n.dispose()}}}function a3(t){const e=t.getContext("2d");if(!e)return null;const n=["46,196,255","209,112,255"].map(i=>{const a=document.createElement("canvas");a.width=a.height=48;const s=a.getContext("2d"),r=s.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"rgba("+i+",.92)"),r.addColorStop(.14,"rgba("+i+",.48)"),r.addColorStop(.24,"rgba("+i+",.09)"),r.addColorStop(.52,"rgba("+i+",.02)"),r.addColorStop(1,"rgba("+i+",0)"),s.fillStyle=r,s.fillRect(0,0,48,48),a});return{draw(i,a,s,r,l,o){const{width:c,height:h}=t;if(e.clearRect(0,0,c,h),!i)return;e.globalCompositeOperation="lighter";const m=i.particles;for(let u=0;u<m.length;u+=4){const p=m[u+3];if(!s[p])continue;const[x,S,_]=_r(m[u],m[u+1],m[u+2],a,c,h,o),f=Math.max(8,Math.min(44,235*l/_));x+f>=0&&S+f>=0&&x<c+f&&S<h+f&&e.drawImage(n[p],x-f/2,S-f/2,f,f)}if(r){e.globalCompositeOperation="source-over",e.strokeStyle="rgba(92,174,224,.28)",e.beginPath();const u=PS(i.boxes);for(let p=0;p<u.length;p+=8){const x=_r(u[p],u[p+1],u[p+2],a,c,h,o),S=_r(u[p+4],u[p+5],u[p+6],a,c,h,o);e.moveTo(x[0],x[1]),e.lineTo(S[0],S[1])}e.stroke()}},free(){}}}function Ph({frame:t,show:e,showBoxes:n,reset:i,cameraCommand:a,selectedId:s,onSelect:r,followSelected:l=!1,trails:o,onCameraChange:c,externalCamera:h}){const m=ne.useRef(null),u=ne.useRef(null),p=ne.useRef(null),x=ne.useRef({...Ys.iso}),S=ne.useRef({...Ys.iso}),_=ne.useRef(0),f=ne.useRef({frame:t,show:e,showBoxes:n,selectedId:s,followSelected:l,trails:o}),g=ne.useRef({onSelect:r,onCameraChange:c}),M=ne.useRef(()=>{}),[y,C]=ne.useState("");return ne.useEffect(()=>{g.current={onSelect:r,onCameraChange:c}},[r,c]),ne.useEffect(()=>{const A=m.current,v=u.current,b=p.current;let w=A,N;try{N=i3(A)}catch{N=null}N||(w=v,A.hidden=!0,v.hidden=!1,N=a3(v));const P=N;if(!P){C("This browser could not initialize the particle view.");return}function G(){const{frame:se,selectedId:B,followSelected:ie}=f.current;return ie&&B!=null&&se&&B*4+2<se.particles.length?[se.particles[B*4],se.particles[B*4+1],se.particles[B*4+2]]:[0,0,0]}function Z(se,B,ie,fe){const he=b.getContext("2d");if(!he)return;(b.width!==se||b.height!==B)&&(b.width=se,b.height=B),he.clearRect(0,0,se,B);const{frame:ce,selectedId:xe,trails:We,show:Ne}=f.current;if(ce&&(We&&We.size>0&&(he.lineWidth=Math.max(1,1.3*ie),We.forEach((Fe,Ae)=>{if(Fe.length<2)return;const Re=Fe[0].halo;if(!Ne[Re])return;const Ze=Ae===xe;he.strokeStyle=Ze?"rgba(255,216,102,0.92)":Re===0?"rgba(46,196,255,0.34)":"rgba(209,112,255,0.34)",he.lineWidth=Ze?2.2*ie:1.15*ie,he.beginPath();for(let ze=0;ze<Fe.length;ze++){const[Et,nt]=_r(Fe[ze].x,Fe[ze].y,Fe[ze].z,x.current,se,B,fe);ze===0?he.moveTo(Et,nt):he.lineTo(Et,nt)}he.stroke()})),xe!=null&&xe*4+3<ce.particles.length)){const Fe=xe*4;if(Ne[ce.particles[Fe+3]]){const[Ae,Re]=_r(ce.particles[Fe],ce.particles[Fe+1],ce.particles[Fe+2],x.current,se,B,fe),Ze=9*ie;he.strokeStyle="rgba(255,216,102,0.95)",he.lineWidth=1.8*ie,he.beginPath(),he.arc(Ae,Re,Ze,0,Math.PI*2),he.stroke(),he.beginPath(),he.arc(Ae,Re,2.5*ie,0,Math.PI*2),he.fillStyle="#fff5d6",he.fill()}}}M.current=()=>{const se=Math.min(2,window.devicePixelRatio||1),B=Math.round(w.clientWidth*se),ie=Math.round(w.clientHeight*se);if(!B||!ie)return;(B!==w.width||ie!==w.height)&&(w.width=B,w.height=ie);const{frame:fe,show:he,showBoxes:ce}=f.current,xe=G();P.draw(fe,x.current,he,ce,se,xe),Z(B,ie,se,xe)};function L(){cancelAnimationFrame(_.current);const se=()=>{const B=x.current,ie=S.current,fe=.18;let he=!1;["yaw","pitch","zoom","x","y"].forEach(ce=>{const xe=ie[ce]-B[ce];Math.abs(xe)>.001?(B[ce]+=xe*fe,he=!0):B[ce]=ie[ce]}),M.current(),he&&(_.current=requestAnimationFrame(se))};_.current=requestAnimationFrame(se)}const X=new ResizeObserver(M.current);X.observe(w),M.current();let U=null;const O=se=>{w.setPointerCapture(se.pointerId),U={id:se.pointerId,x:se.clientX,y:se.clientY,downX:se.clientX,downY:se.clientY,moved:!1}},W=se=>{var fe,he;if((U==null?void 0:U.id)!==se.pointerId)return;const B=se.clientX-U.x,ie=se.clientY-U.y;Math.hypot(se.clientX-U.downX,se.clientY-U.downY)>4&&(U.moved=!0),se.shiftKey||se.buttons===2?(x.current.x+=B/w.clientWidth*2,x.current.y-=ie/w.clientHeight*2):(x.current.yaw+=B*.007,x.current.pitch=Math.max(-1.55,Math.min(1.55,x.current.pitch+ie*.007))),S.current={...x.current},U.x=se.clientX,U.y=se.clientY,(he=(fe=g.current).onCameraChange)==null||he.call(fe,{...x.current}),M.current()},H=se=>{if((U==null?void 0:U.id)!==se.pointerId)return;const B=!U.moved&&se.button===0;if(U=null,B&&g.current.onSelect&&f.current.frame){const ie=w.getBoundingClientRect(),fe=Math.min(2,window.devicePixelRatio||1),he=(se.clientX-ie.left)*fe,ce=(se.clientY-ie.top)*fe,xe=w.width,We=w.height,Ne=f.current.frame.particles,Fe=f.current.show,Ae=G();let Re=null,Ze=16*fe;for(let ze=0;ze<Ne.length;ze+=4){if(!Fe[Ne[ze+3]])continue;const[Et,nt]=_r(Ne[ze],Ne[ze+1],Ne[ze+2],x.current,xe,We,Ae),Kt=Math.hypot(Et-he,nt-ce);Kt<Ze&&(Ze=Kt,Re=ze/4)}g.current.onSelect(Re)}},K=se=>{var B,ie;se.preventDefault(),x.current.zoom=Math.min(3.5,Math.max(.33,x.current.zoom*Math.exp(-se.deltaY*.001))),S.current={...x.current},(ie=(B=g.current).onCameraChange)==null||ie.call(B,{...x.current}),M.current()},re=se=>se.preventDefault(),Ee=se=>{var ie,fe;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","0"].includes(se.key))return;se.preventDefault();const B=S.current;se.key==="0"&&(S.current={...Ys.iso}),se.key==="ArrowLeft"&&(B.yaw-=.14),se.key==="ArrowRight"&&(B.yaw+=.14),se.key==="ArrowUp"&&(B.pitch=Math.max(-1.55,B.pitch-.14)),se.key==="ArrowDown"&&(B.pitch=Math.min(1.55,B.pitch+.14)),(se.key==="+"||se.key==="-")&&(B.zoom=Math.min(3.5,Math.max(.33,B.zoom*(se.key==="+"?1.15:.87)))),(fe=(ie=g.current).onCameraChange)==null||fe.call(ie,{...S.current}),L()};return w.addEventListener("pointerdown",O),w.addEventListener("pointermove",W),w.addEventListener("pointerup",H),w.addEventListener("pointercancel",H),w.addEventListener("wheel",K,{passive:!1}),w.addEventListener("contextmenu",re),w.addEventListener("keydown",Ee),w._animate=L,()=>{cancelAnimationFrame(_.current),X.disconnect(),P.free(),w.removeEventListener("pointerdown",O),w.removeEventListener("pointermove",W),w.removeEventListener("pointerup",H),w.removeEventListener("pointercancel",H),w.removeEventListener("wheel",K),w.removeEventListener("contextmenu",re),w.removeEventListener("keydown",Ee)}},[]),ne.useEffect(()=>{f.current={frame:t,show:e,showBoxes:n,selectedId:s,followSelected:l,trails:o},M.current()},[t,e,n,s,l,o]),ne.useEffect(()=>{var A,v,b,w;S.current={...Ys.iso},(v=(A=m.current)==null?void 0:A._animate)==null||v.call(A),(w=(b=u.current)==null?void 0:b._animate)==null||w.call(b)},[i]),ne.useEffect(()=>{var A,v,b,w,N,P;a&&(S.current=a.preset==="fit"?t3(f.current.frame,x.current):{...Ys[a.preset]},(v=(A=g.current).onCameraChange)==null||v.call(A,{...S.current}),(w=(b=m.current)==null?void 0:b._animate)==null||w.call(b),(P=(N=u.current)==null?void 0:N._animate)==null||P.call(N))},[a==null?void 0:a.id]),ne.useEffect(()=>{h&&(x.current={...h.view},S.current={...h.view},M.current())},[h==null?void 0:h.version]),d.jsxs(d.Fragment,{children:[d.jsx("canvas",{ref:m,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0}),d.jsx("canvas",{ref:u,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0,hidden:!0}),d.jsx("canvas",{ref:p,className:"scene-overlay","aria-hidden":"true"}),y&&d.jsx("span",{role:"status",className:"scene-message",children:y})]})}const dl={count:3200,preset:"collision",solver:"tree",seed:42,primary:1e3,ratio:1,scale:420,separation:4e3,speed:1e3,impact:0,dt:4,softening:35,theta:.5,sigma:0,smoothing:120,link:125,leaf:8,depth:20,adaptive:!1,min_dt:.25,eta:.08},Ce=(t,e=0)=>t==null?"—":t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e});async function gn(t,e){const n=await fetch(t,e);if(!n.ok){const i=await n.json().catch(()=>null),a=i==null?void 0:i.detail;throw new Error(typeof a=="string"?a:Array.isArray(a)?a.map(s=>s.loc.at(-1)+" "+s.msg).join(". "):"The simulation server returned "+n.status+".")}return n}async function lr(t,e,n,i=3){const s=await(await gn("/api/runs/"+t+"/frame?steps="+e+"&show_boxes="+n+"&octree_depth="+i,{method:"POST"})).arrayBuffer(),r=new DataView(s).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r)));return{stats:l.stats,particles:new Float32Array(s,4+r,4*l.count),boxes:new Float32Array(s,4+r+16*l.count,4*l.boxes)}}function qf({history:t,field:e,label:n,unit:i,color:a,scale:s=1}){var o;const r=ne.useRef(null);ne.useEffect(()=>{const c=r.current;function h(){const u=Math.min(window.devicePixelRatio||1,2),p=c.clientWidth,x=c.clientHeight;if(!p||!x)return;c.width=p*u,c.height=x*u;const S=c.getContext("2d");S.scale(u,u);const _=5,f=p-57,g=9,M=x-22,y=t.map(O=>O[e]*s);if(!y.length)return;const C=Math.min(...y),A=Math.max(...y),v=Math.max(A-C,Math.abs(A)*.01,1e-5),b=C-v*.15,w=b+v*1.3,N=t[0].time,P=t.at(-1).time,G=N,Z=Math.max(N+4,P),L=O=>_+(t[O].time-G)/(Z-G)*(f-_),X=O=>M-(O-b)/(w-b)*(M-g);S.font="10px ui-monospace, monospace",S.fillStyle="#96adbf",S.lineWidth=1,S.strokeStyle="#263949";for(let O=0;O<3;O++){const W=g+(M-g)*O/2;S.beginPath(),S.moveTo(_,W),S.lineTo(f,W),S.stroke();const H=w-(w-b)*O/2;S.fillText(Math.abs(H)<.05&&H!==0?H.toExponential(1):Ce(H,Math.abs(H)>10?0:2),f+6,W+3)}S.fillText(Ce(N)+" Myr",_,x-4),S.textAlign="right",S.fillText(Ce(Z)+" Myr",f,x-4),S.textAlign="left";const U=S.createLinearGradient(0,g,0,M);U.addColorStop(0,a+"4a"),U.addColorStop(1,a+"03"),S.beginPath(),y.forEach((O,W)=>W?S.lineTo(L(W),X(O)):S.moveTo(L(W),X(O))),S.lineTo(L(y.length-1),M),S.lineTo(_,M),S.closePath(),S.fillStyle=U,S.fill(),S.beginPath(),y.forEach((O,W)=>W?S.lineTo(L(W),X(O)):S.moveTo(L(W),X(O))),S.strokeStyle=a,S.lineWidth=1.7,S.stroke(),S.beginPath(),S.arc(L(y.length-1),X(y.at(-1)),3,0,Math.PI*2),S.fillStyle=a,S.fill()}const m=new ResizeObserver(h);return m.observe(c),h(),()=>m.disconnect()},[t,e,a,s]);const l=(o=t.at(-1))==null?void 0:o[e];return d.jsxs("section",{className:"panel trend",children:[d.jsxs("div",{className:"trend-top",children:[d.jsxs("h3",{children:[d.jsx("span",{className:"dot",style:{background:a}}),n]}),d.jsx("span",{children:i})]}),d.jsx("p",{className:"trend-value",children:l==null?"—":s===100&&l!==0&&Math.abs(l*100)<.001?(l*100).toExponential(2):Ce(l*s,e==="drift"?3:0)}),d.jsx("canvas",{ref:r,role:"img","aria-label":n+" over simulated time"})]})}const s3=[[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],r3=[[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];function Cl({data:t,maxValue:e,residual:n=!1}){const i=ne.useRef(null);return ne.useEffect(()=>{if(!t)return;const a=t.bins,s=i.current.getContext("2d"),r=s.createImageData(a,a),l=e??t.values.reduce((c,h)=>Math.max(c,Math.abs(h)),0),o=n?r3:s3;for(let c=0;c<a;c++)for(let h=0;h<a;h++){const m=4*(c*a+h),u=t.values[(a-1-c)*a+h],p=n?2+(l?u/l*2:0):l?Math.log1p(u)/Math.log1p(l)*4:0,x=Math.min(3,Math.floor(p)),S=p-x;for(let _=0;_<3;_++)r.data[m+_]=o[x][_]*(1-S)+o[x+1][_]*S;r.data[m+3]=255}s.putImageData(r,0,0)},[t,e,n]),t?d.jsxs("div",{className:"heat-view",children:[d.jsx("canvas",{ref:i,width:t.bins,height:t.bins,role:"img","aria-label":"Projected mass density"}),d.jsxs("div",{className:"heat-meta",children:[d.jsxs("span",{children:["−",Ce(t.radius)," to +",Ce(t.radius)," kpc"]}),d.jsxs("span",{children:[Ce(t.time)," Myr · ",n?"linear ΔΣ":"log(1 + Σ)"]})]}),d.jsx("div",{className:"heat-scale "+(n?"residual":"")})]}):d.jsx("div",{className:"heat-empty",children:"Generate a projection from the active simulation."})}const l3="modulepreload",o3=function(t){return"/"+t},H0={},G0=function(e,n,i){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=o3(o),o in H0)return;H0[o]=!0;const c=o.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${h}`))return;const m=document.createElement("link");if(m.rel=c?"stylesheet":l3,c||(m.as="script"),m.crossOrigin="",m.href=o,l&&m.setAttribute("nonce",l),document.head.appendChild(m),c)return new Promise((u,p)=>{m.addEventListener("load",u),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${o}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return a.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function c3({report:t}){const e=ne.useRef(null),[n,i]=ne.useState(!1),[a,s]=ne.useState(!1);async function r(){const{default:l}=await G0(async()=>{const{default:o}=await import("./plotly-basic.min-BuKEIiMu.js").then(c=>c.p);return{default:o}},[]);e.current&&await l.downloadImage(e.current,{format:"png",filename:"gravity-benchmark",scale:3})}return ne.useEffect(()=>{const l=e.current,o=[...t.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];if(!o.length)return;const c=o.map(u=>Number(u[1]).toLocaleString());let h=!1,m=()=>{};return G0(async()=>{const{default:u}=await import("./plotly-basic.min-BuKEIiMu.js").then(p=>p.p);return{default:u}},[]).then(({default:u})=>{if(h)return;m=()=>u.purge(l);const p=[{type:"bar",name:"Barnes–Hut build + walk",x:c,y:o.map(S=>Number(S[3])+Number(S[4])),marker:{color:"#73cedf"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"},{type:"bar",name:"Direct gravity",x:c,y:o.map(S=>Number(S[5])),marker:{color:"#efbc75"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"}],x={gridcolor:"#293947",zerolinecolor:"#384c5d",automargin:!0};return u.newPlot(l,p,{paper_bgcolor:"#111b25",plot_bgcolor:"#111b25",font:{color:"#dceaf2",size:11},margin:{l:65,r:22,t:26,b:76},barmode:"group",bargap:.28,xaxis:{...x,title:{text:"Particles"},type:"category"},yaxis:{...x,title:{text:"Force computation (ms)"}},legend:{orientation:"h",x:0,y:1.12},hovermode:"closest"},{responsive:!0,displayModeBar:!1}).then(()=>{h||s(!0)})}).catch(()=>{h||i(!0)}),()=>{h=!0,m()}},[t]),d.jsxs(d.Fragment,{children:[n&&d.jsx("p",{role:"status",children:"Plot unavailable. The measured timings are listed below."}),d.jsx("div",{className:"benchmark",ref:e,"aria-label":"Measured gravity runtime comparison"}),a&&d.jsx("div",{children:d.jsx("button",{type:"button",className:"button",onClick:()=>void r(),children:"Download chart PNG"})})]})}const Ih=["#77dceb","#ffbf72","#c1a8ff","#8fdf96","#ff90aa"],IS=[["rmse","Map error (κ RMSE)"],["interval_scatter","Simulated scatter events per interval"],["separation","3D halo separation (kpc)"],["central_density","Central density (M☉/kpc³)"]];function u3({tracks:t,selected:e,onSelect:n,metric:i}){var h;const a=t[0].snapshots.map(m=>m.time),s=a[0],r=a.at(-1),l=Math.max(1e-12,...t.flatMap(m=>m.snapshots.map(u=>u[i]))),o=m=>63+550*(m-s)/Math.max(1,r-s),c=m=>150-116*m/l;return d.jsxs("svg",{className:"history-chart",viewBox:"0 0 635 184","aria-label":(h=IS.find(m=>m[0]===i))==null?void 0:h[1],children:[[0,.25,.5,.75,1].map(m=>d.jsxs("g",{children:[d.jsx("line",{x1:63,x2:613,y1:c(m*l),y2:c(m*l)}),d.jsx("text",{x:56,y:c(m*l)+3,textAnchor:"end",children:Number((m*l).toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:3})})]},m)),d.jsx("line",{className:"history-cursor",x1:o(e),x2:o(e),y1:29,y2:151}),d.jsxs("text",{x:63,y:170,children:[Ce(s)," Myr"]}),d.jsxs("text",{x:613,y:170,textAnchor:"end",children:[Ce(r)," Myr"]}),t.map((m,u)=>d.jsxs("g",{children:[d.jsx("polyline",{fill:"none",stroke:Ih[u],strokeWidth:"2",points:m.snapshots.map(p=>o(p.time)+","+c(p[i])).join(" ")}),m.snapshots.map(p=>d.jsx("circle",{cx:o(p.time),cy:c(p[i]),r:p.time===e?5:3,fill:Ih[u],onClick:()=>n(p.time),children:d.jsxs("title",{children:[Ce(p.time)," Myr · ",p[i]]})},p.time))]},m.sigma))]})}function f3({tracks:t,ranked:e,selected:n,onSelect:i,metric:a,coreRadius:s,download:r}){const[l,o]=ne.useState("rmse"),c=t[0].snapshots.map(h=>h.time);return d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Collision timeline"})}),d.jsxs("div",{className:"workspace-form",children:[d.jsxs("div",{className:"timeline-controls",children:[d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Snapshot viewed"}),d.jsx("select",{value:n,onChange:h=>i(Number(h.target.value)),children:c.map(h=>d.jsxs("option",{value:h,children:[Ce(h)," Myr"]},h))})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Plot"}),d.jsx("select",{value:l,onChange:h=>o(h.target.value),children:IS.map(([h,m])=>d.jsx("option",{value:h,children:m},h))})]}),d.jsx("button",{className:"button",onClick:r,children:"Download comparison report"})]}),d.jsx("div",{className:"history-key",children:t.map((h,m)=>d.jsx("span",{style:{color:Ih[m]},children:h.sigma===0?"CDM":"SIDM "+h.sigma+" cm²/g"},h.sigma))}),d.jsx(u3,{tracks:t,selected:n,onSelect:i,metric:l}),d.jsxs("p",{className:"muted",children:["Central density is averaged within ",s," kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation."]}),d.jsx("div",{className:"matcher-table",children:d.jsxs("table",{children:[d.jsxs("caption",{children:["Closest snapshots by ",a==="rmse"?"κ RMSE":"uncertainty-scaled RMSE"]}),d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Model"}),d.jsx("th",{children:"Time (Myr)"}),d.jsx("th",{children:"Stage"}),d.jsx("th",{children:"Error"})]})}),d.jsx("tbody",{children:e.slice(0,8).map(h=>{const m=t[h.track].snapshots[h.snapshot];return d.jsxs("tr",{children:[d.jsx("td",{children:m.sigma===0?"CDM":"SIDM "+m.sigma}),d.jsx("td",{children:d.jsx("button",{className:"candidate-button","aria-pressed":m.time===n,onClick:()=>i(m.time),children:Ce(m.time)})}),d.jsx("td",{children:m.stage}),d.jsx("td",{children:Ce(h.score,4)})]},h.track+"-"+h.snapshot)})})]})}),d.jsxs("details",{children:[d.jsx("summary",{children:"Initial conditions and numerical checks"}),d.jsx("ul",{children:t.map(h=>d.jsxs("li",{children:[h.sigma===0?"CDM":"SIDM "+h.sigma+" cm²/g"," · seed ",h.initial_conditions.seed," · ",Ce(h.initial_conditions.count)," particles · first passage ",h.first_passage===null?"unresolved":Ce(h.first_passage)+" Myr",h.validation?" · "+h.validation.status:""]},h.sigma))})]})]})]})}const d3="https://archive.stsci.edu/prepds/frontier/lensmodels/",h3="https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits";function Yf({title:t,values:e,bins:n,radius:i,low:a,high:s,residual:r=!1}){const l=ne.useRef(null);return ne.useEffect(()=>{const o=l.current.getContext("2d"),c=o.createImageData(n,n),h=r?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];for(let m=0;m<n;m++)for(let u=0;u<n;u++){const p=e[(n-1-m)*n+u];if(p===null)continue;const x=s>a?Math.max(0,Math.min(1,(p-a)/(s-a))):.5,S=(r?x:Math.asinh(8*x)/Math.asinh(8))*2,_=Math.min(1,Math.floor(S)),f=S-_,g=(m*n+u)*4;for(let M=0;M<3;M++)c.data[g+M]=h[_][M]*(1-f)+h[_+1][M]*f;c.data[g+3]=255}o.putImageData(c,0,0)},[e,n,a,s,r]),d.jsxs("section",{className:"panel lens-map",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:t})}),d.jsxs("div",{className:"heat-view",children:[d.jsx("canvas",{ref:l,width:n,height:n,role:"img","aria-label":t}),d.jsx("div",{className:"heat-scale "+(r?"residual":"")}),d.jsxs("div",{className:"heat-meta",children:[d.jsx("span",{children:Ce(a,2)}),d.jsx("span",{children:r?"Δκ":"κ"}),d.jsx("span",{children:Ce(s,2)})]}),d.jsxs("p",{className:"muted",children:["±",Ce(i)," kpc per axis"]})]})]})}function js({label:t,name:e,min:n,max:i,value:a,step:s="any",required:r=!0}){return d.jsxs("label",{className:"field",children:[d.jsx("span",{children:t}),d.jsx("input",{name:e,type:"number",min:n,max:i,step:s,defaultValue:a,required:r})]})}function p3({onRecord:t}){const[e,n]=ne.useState("normalized"),[i,a]=ne.useState(!1),[s,r]=ne.useState(0),[l,o]=ne.useState(""),[c,h]=ne.useState(null);async function m(g){g.preventDefault();const M=new FormData(g.currentTarget);M.get("ra")===""&&M.delete("ra"),M.get("dec")===""&&M.delete("dec");for(const A of["uncertainty","footprint"]){const v=M.get(A);v instanceof File&&!v.name&&v.size===0&&M.delete(A)}const y=M.get("primary");if(y instanceof File&&y.size>128*1024**2){o("Choose a FITS file under 128 MiB.");return}const C=M.get("simulation");if(C instanceof File&&C.size>16*1024**2){o("Choose a simulation JSON under 16 MiB.");return}a(!0),o(""),h(null);try{const A=await(await gn("/api/public-data/compare-convergence",{method:"POST",body:M})).json(),v=A.ranked[0];r(v?A.tracks[v.track].snapshots[v.snapshot].time:A.time),h(A),A.record_id&&(t==null||t(A.record_id))}catch(A){o(A.message)}finally{a(!1)}}function u(){const g=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),M=document.createElement("a");M.href=g,M.download="lensing-comparison-report.json",M.click(),setTimeout(()=>URL.revokeObjectURL(g),1e3)}const p=(c==null?void 0:c.tracks.map(g=>g.snapshots.find(M=>M.time===s)??g.snapshots.at(-1)))??[],x=c?[...c.observed,...p.flatMap(g=>g.map)].filter(g=>g!==null):[],S=Math.min(0,...x),_=Math.max(0,...x),f=c?Math.max(...p.flatMap(g=>g.residual.map(M=>Math.abs(M??0)))):0;return d.jsxs("div",{className:"matcher-grid",children:[d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Comparison inputs"})}),d.jsxs("form",{className:"workspace-form lens-form",onSubmit:m,children:[d.jsxs("div",{className:"lens-links",children:[d.jsx("a",{href:h3,target:"_blank",rel:"noreferrer",children:"Abell 2744 κ FITS"}),d.jsx("a",{href:d3,target:"_blank",rel:"noreferrer",children:"Hubble Frontier Fields archive"})]}),d.jsx("p",{className:"muted",children:"Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1."}),d.jsxs("fieldset",{disabled:i,className:"lens-fields",children:[d.jsxs("label",{className:"field file-field",children:[d.jsx("span",{children:"Downloaded simulation (.json)"}),d.jsx("input",{name:"simulation",type:"file",accept:".json,application/json","aria-describedby":"simulation-file-help",required:!0}),d.jsx("small",{id:"simulation-file-help",children:"From Simulation → Download simulation JSON."})]}),d.jsxs("label",{className:"field file-field",children:[d.jsx("span",{children:"Public convergence map (.fits or .fits.gz)"}),d.jsx("input",{name:"primary",type:"file",accept:".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits",required:!0})]}),d.jsx(js,{label:"Lens redshift",name:"lens_z",min:.001,max:5,value:.308}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Map calibration"}),d.jsxs("select",{value:e,onChange:g=>n(g.target.value),children:[d.jsx("option",{value:"normalized",children:"Geometry normalized to Dls / Ds = 1"}),d.jsx("option",{value:"source",children:"Specified source redshift"})]})]}),e==="source"?d.jsx(js,{label:"Map source redshift",name:"source_z",min:.001,max:20,value:3}):d.jsx("input",{type:"hidden",name:"source_z",value:"0"}),d.jsxs("details",{children:[d.jsx("summary",{children:"Map alignment and optional FITS files"}),d.jsxs("div",{className:"lens-advanced",children:[d.jsx(js,{label:"Smoothing σ (kpc)",name:"smoothing",min:10,max:300,value:75}),d.jsxs("label",{className:"field file-field",children:[d.jsx("span",{children:"κ uncertainty FITS (optional)"}),d.jsx("input",{name:"uncertainty",type:"file",accept:".fits,.fits.gz"})]}),d.jsxs("label",{className:"field file-field",children:[d.jsx("span",{children:"Valid-pixel mask FITS (optional)"}),d.jsx("input",{name:"footprint",type:"file",accept:".fits,.fits.gz"})]}),d.jsx("p",{className:"muted",children:"Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere."}),d.jsx(js,{label:"Merger-axis angle, east toward north (°)",name:"angle",min:-180,max:180,value:0}),d.jsx(js,{label:"Centre RA, ICRS (°)",name:"ra",min:0,max:359.999999,required:!1}),d.jsx(js,{label:"Centre Dec, ICRS (°)",name:"dec",min:-89.999999,max:89.999999,required:!1}),d.jsx("p",{className:"muted",children:"Leave both coordinates blank to use the FITS image centre."})]})]})]}),d.jsx("button",{className:"button primary",type:"submit",disabled:i,children:"Compare files"}),i&&d.jsx("p",{role:"status",children:"Aligning the public map and scoring your saved snapshots…"}),l&&d.jsx("p",{className:"matcher-error",role:"alert",children:l})]})]}),d.jsx("div",{className:"projection-results",children:c?d.jsxs(d.Fragment,{children:[d.jsx(f3,{tracks:c.tracks,ranked:c.ranked,metric:c.ranking_metric,selected:s,onSelect:r,coreRadius:c.core_radius,download:u}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Comparison results"})}),d.jsxs("div",{className:"workspace-form",children:[d.jsxs("p",{className:"lens-filename",children:["Simulation file · ",c.simulation_file]}),d.jsxs("p",{className:"lens-filename",children:["Public FITS · ",c.name]}),c.record_id&&d.jsxs("p",{className:"muted",children:["Research record ",c.record_id]}),c.near_matches&&d.jsxs("p",{className:"muted",children:[Ce(c.near_matches.count)," snapshots within 5% of the lowest error, from ",Ce(c.near_matches.min_time)," to ",Ce(c.near_matches.max_time)," Myr, at σ/m ",c.near_matches.sigmas.join(", ")," cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model."]}),c.ranked.length===0&&d.jsx("p",{className:"matcher-error",children:"The simulation file reports failed numerical checks for every track. You can still inspect their snapshots."}),c.ranking_stability&&d.jsxs("p",{className:"muted",children:["Under resampling of ",c.ranking_stability.blocks," spatial blocks, the middle 90% of top-ranked times was ",c.ranking_stability.time_quantiles_myr.map(g=>Ce(g)).join("–")," Myr. Selection frequencies ",c.ranking_stability.model_selection_frequency.map(g=>(g.sigma===0?"CDM":"SIDM "+g.sigma)+" "+Ce(g.fraction*100)+"%").join(" · "),". These describe ranking stability under the resampling assumptions."]}),d.jsxs("p",{className:"muted",children:["Common sky coverage ",Ce(100*c.coverage,1),"% · Snapshot ",Ce(s)," Myr · Smoothing ",Ce(c.smoothing)," kpc"]}),d.jsxs("p",{className:"muted",children:["Lens z ",c.lens_z," · ",c.source_z?"Source z "+c.source_z:"Dls / Ds = 1"," · Centre ",Ce(c.ra,5),"°, ",Ce(c.dec,5),"°"]}),d.jsx("div",{className:"matcher-table",children:d.jsxs("table",{children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Simulation"}),d.jsx("th",{children:"κ RMSE"}),d.jsx("th",{children:"Scatter events"}),d.jsx("th",{children:"Halo separation (kpc)"}),d.jsx("th",{children:"Central density (M☉/kpc³)"}),d.jsx("th",{children:"Mass in field (M☉)"})]})}),d.jsx("tbody",{children:p.map(g=>d.jsxs("tr",{children:[d.jsx("td",{children:g.sigma===0?"CDM":"SIDM · "+g.sigma+" cm²/g"}),d.jsx("td",{children:Ce(g.rmse,4)}),d.jsx("td",{children:Ce(g.scatter)}),d.jsx("td",{children:Ce(g.separation,1)}),d.jsx("td",{children:g.central_density.toExponential(2)}),d.jsx("td",{children:g.projected_mass.toExponential(2)})]},g.sigma))})]})}),d.jsx("p",{className:"muted",children:"Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory."})]})]}),d.jsxs("div",{className:"matcher-maps",children:[d.jsx(Yf,{title:"Published κ reconstruction",values:c.observed,bins:c.bins,radius:c.radius,low:S,high:_}),p.map(g=>d.jsx(Yf,{title:g.sigma===0?"CDM convergence":"SIDM "+g.sigma+" convergence",values:g.map,bins:c.bins,radius:c.radius,low:S,high:_},g.sigma))]}),d.jsx("div",{className:"projection-pair",children:p.map(g=>d.jsx(Yf,{title:g.sigma===0?"CDM − published":"SIDM "+g.sigma+" − published",values:g.residual,bins:c.bins,radius:c.radius,low:-f,high:f,residual:!0},g.sigma))})]}):d.jsx("section",{className:"panel workspace-form matcher-empty",children:d.jsx("p",{children:"Upload both files to see side-by-side maps, match scores, and the collision timeline."})})})]})}function V0({item:t}){return d.jsxs("article",{className:"source-entry",children:[d.jsx("h3",{children:d.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",children:t.title})}),d.jsxs("p",{className:"muted",children:[t.authors," · ",t.date," · ",t.version]}),d.jsx("p",{children:t.summary}),d.jsxs("details",{children:[d.jsx("summary",{children:"Source details"}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Quantities and units"}),d.jsxs("dd",{children:[t.quantities.join(", ")," · ",t.units]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Assumptions"}),d.jsx("dd",{children:t.assumptions})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Scope"}),d.jsx("dd",{children:t.range})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Uncertainty"}),d.jsx("dd",{children:t.uncertainty})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Validation status"}),d.jsx("dd",{children:t.validation})]})]})]})]})}function m3({recordId:t}){const[e,n]=ne.useState([]),[i,a]=ne.useState(null),[s,r]=ne.useState(""),[l,o]=ne.useState(t),[c,h]=ne.useState(null),[m,u]=ne.useState(""),[p,x]=ne.useState(!1);ne.useEffect(()=>{const _=new AbortController;return gn("/api/research/evidence",{signal:_.signal}).then(f=>f.json()).then(n).catch(f=>{_.signal.aborted||u(f.message)}),gn("/api/research/benchmark",{signal:_.signal}).then(f=>f.json()).then(a).catch(f=>{_.signal.aborted||u(f.message)}),()=>_.abort()},[]);async function S(_){_.preventDefault(),x(!0),u(""),h(null);try{const f=await gn("/api/research/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s,record_id:l.trim()||null})});h(await f.json())}catch(f){u(f.message)}finally{x(!1)}}return d.jsxs("div",{className:"projection-results",children:[d.jsxs("div",{className:"secondary-grid research-layout",children:[d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Research assistant"})}),d.jsxs("form",{className:"workspace-form",onSubmit:S,children:[d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Question"}),d.jsx("textarea",{value:s,onChange:_=>r(_.target.value),required:!0,minLength:3,maxLength:1500,placeholder:"What does this map tell me about the merger?"})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Research record ID (optional)"}),d.jsx("input",{value:l,onChange:_=>o(_.target.value),maxLength:64})]}),d.jsx("button",{className:"button primary",disabled:p,children:p?"Finding evidence…":"Find evidence"}),m&&d.jsx("p",{role:"alert",className:"matcher-error",children:m})]}),c&&d.jsxs("div",{className:"workspace-form",children:[d.jsx("p",{className:"muted",children:c.method}),c.unsupported&&d.jsx("p",{children:c.unsupported}),c.verified_facts&&d.jsxs("details",{open:!0,children:[d.jsx("summary",{children:"Recorded calculation results"}),d.jsx("pre",{className:"validation-report",children:JSON.stringify(c.verified_facts,null,2)})]}),c.evidence.map(_=>d.jsx(V0,{item:_},_.id))]})]}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Numerical AI benchmark"})}),i&&d.jsxs("div",{className:"workspace-form",children:[d.jsxs("p",{children:[i.simulation_runs_used," of ",i.simulation_runs_screened," runs passed numerical screening. Training and testing used separate seed groups."]}),d.jsx("div",{className:"matcher-table",children:d.jsxs("table",{children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Method"}),d.jsx("th",{children:"Correct"}),d.jsx("th",{children:"Accuracy range*"}),d.jsx("th",{children:"Batch inference (ms)"})]})}),d.jsx("tbody",{children:Object.entries(i.results).map(([_,f])=>d.jsxs("tr",{children:[d.jsx("td",{children:_}),d.jsxs("td",{children:[f.correct,"/",f.examples]}),d.jsxs("td",{children:[Ce(100*f.group_bootstrap_95[0]),"–",Ce(100*f.group_bootstrap_95[1]),"%"]}),d.jsx("td",{children:Ce(f.inference_ms,2)})]},_))})]})}),d.jsxs("p",{className:"muted",children:["*95% bootstrap intervals resampling ",i.test_seeds," held-out seed groups. ",i.scope,". Batch timing comes from one CPU run."]})]})]})]}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Scientific evidence"})}),d.jsx("div",{className:"workspace-form evidence-list",children:e.map(_=>d.jsx(V0,{item:_},_.id))})]})]})}function g3({cdm:t,sidm:e}){if(!t.length||!e.length)return null;const n=640,i=150,a=52,s=18,r=16,l=26,o=t.map(f=>f.time),c=o[0],h=Math.max(c+4,o.at(-1)),m=[...t.map(f=>f.separation),...e.map(f=>f.separation)],u=Math.min(...m),p=Math.max(u+10,...m),x=f=>a+(f-c)/(h-c)*(n-a-s),S=f=>i-l-(f-u)/(p-u)*(i-r-l),_=f=>f.map(g=>`${x(g.time)},${S(g.separation)}`).join(" ");return d.jsxs("svg",{className:"compare-chart",viewBox:`0 0 ${n} ${i}`,"aria-label":"CDM vs SIDM halo separation",children:[[0,.5,1].map(f=>{const g=r+(i-r-l)*f,M=p-(p-u)*f;return d.jsxs("g",{children:[d.jsx("line",{x1:a,x2:n-s,y1:g,y2:g,stroke:"rgba(148,179,214,.14)"}),d.jsx("text",{x:a-6,y:g+3,textAnchor:"end",fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:Ce(M)})]},f)}),d.jsxs("text",{x:a,y:i-6,fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:[Ce(c)," Myr"]}),d.jsxs("text",{x:n-s,y:i-6,textAnchor:"end",fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:[Ce(h)," Myr"]}),d.jsx("polyline",{fill:"none",stroke:"#2ec4ff",strokeWidth:"2",points:_(t)}),d.jsx("polyline",{fill:"none",stroke:"#d170ff",strokeWidth:"2",strokeDasharray:"5 3",points:_(e)})]})}function _3(){const[t,e]=ne.useState(1.5),[n,i]=ne.useState(2e3),[a,s]=ne.useState(1e3),[r,l]=ne.useState(0),[o,c]=ne.useState(""),[h,m]=ne.useState(""),[u,p]=ne.useState(null),[x,S]=ne.useState(null),[_,f]=ne.useState([]),[g,M]=ne.useState([]),[y,C]=ne.useState(null),[A,v]=ne.useState(null),[b,w]=ne.useState(!1),[N,P]=ne.useState(!1),[G,Z]=ne.useState(""),[L,X]=ne.useState(!0),[U,O]=ne.useState(null),[W,H]=ne.useState(null),[K,re]=ne.useState(0),Ee=ne.useRef(!1),se=ne.useRef(0),B=ne.useRef(["",""]),ie=(Ae,Re)=>{Ae&&fetch("/api/runs/"+Ae,{method:"DELETE"}).catch(()=>{}),Re&&fetch("/api/runs/"+Re,{method:"DELETE"}).catch(()=>{})};async function fe(){if(Ee.current)return;Ee.current=!0,P(!0),w(!1),Z("");const Ae={...dl,count:n,speed:a,impact:r,preset:"collision"};let Re="",Ze="";try{const[ze,Et]=await Promise.all([gn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Ae,sigma:0})}),gn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Ae,sigma:t})})]);Re=(await ze.json()).id,Ze=(await Et.json()).id;const[nt,Kt]=await Promise.all([lr(Re,0,!1),lr(Ze,0,!1)]);ie(B.current[0],B.current[1]),B.current=[Re,Ze],c(Re),m(Ze),p(nt),S(Kt),f([nt.stats]),M([Kt.stats]),C(null),v(null)}catch(ze){ie(Re,Ze),Z(ze.message)}finally{Ee.current=!1,P(!1)}}ne.useEffect(()=>(fe(),()=>ie(B.current[0],B.current[1])),[]);async function he(Ae){if(!(Ee.current||!o||!h)){Ee.current=!0,P(!0);try{const[Re,Ze]=await Promise.all([lr(o,Ae,!1),lr(h,Ae,!1)]);p(Re),S(Ze),Ae&&(f(ze=>[...ze.slice(-599),Re.stats]),M(ze=>[...ze.slice(-599),Ze.stats]))}catch(Re){Z(Re.message),w(!1)}finally{Ee.current=!1,P(!1)}}}ne.useEffect(()=>{if(!b||N||!o||!h)return;const Ae=window.setTimeout(()=>void he(4),90);return()=>clearTimeout(Ae)},[b,N,o,h]);async function ce(){if(!(!o||!h))try{const[Ae,Re]=await Promise.all([gn(`/api/runs/${o}/density?axis=2&bins=96&radius=4500`).then(Ze=>Ze.json()),gn(`/api/runs/${h}/density?axis=2&bins=96&radius=4500`).then(Ze=>Ze.json())]);C(Ae),v(Re)}catch(Ae){Z(Ae.message)}}const xe=u==null?void 0:u.stats,We=x==null?void 0:x.stats,Ne=y&&A?Math.max(...y.values,...A.values):void 0,Fe=xe&&We?We.separation-xe.separation:void 0;return d.jsxs("div",{className:"compare-lab",children:[d.jsxs("section",{className:"panel compare-controls",children:[d.jsxs("div",{className:"compare-bar",children:[d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"SIDM σ/m (cm²/g)"}),d.jsx("input",{type:"number",min:.1,max:5,step:.1,value:t,onChange:Ae=>e(Number(Ae.target.value))})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Particles"}),d.jsx("input",{type:"number",min:256,max:8e3,step:256,value:n,onChange:Ae=>i(Number(Ae.target.value))})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Velocity (km/s)"}),d.jsx("input",{type:"number",min:0,max:5e3,step:100,value:a,onChange:Ae=>s(Number(Ae.target.value))})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Impact (kpc)"}),d.jsx("input",{type:"number",min:0,max:5e3,step:50,value:r,onChange:Ae=>l(Number(Ae.target.value))})]}),d.jsx("button",{className:"button primary",disabled:N,onClick:()=>void fe(),children:"Apply & reset"})]}),d.jsxs("div",{className:"transport",children:[d.jsx("button",{className:"button playback",disabled:!o||!h,onClick:()=>w(!b),children:b?"Pause":xe!=null&&xe.step?"Resume":"Play"}),d.jsx("button",{className:"button transport-control",disabled:b||N||!o,onClick:()=>void he(1),children:"Single step"}),d.jsx("button",{className:"button transport-control",onClick:()=>X(Ae=>!Ae),"aria-pressed":L,children:L?"Shared camera":"Independent camera"}),d.jsx("button",{className:"button transport-control",onClick:()=>re(Ae=>Ae+1),children:"Reset views"}),d.jsx("button",{className:"button transport-control",disabled:!o||N,onClick:()=>void ce(),children:"Compare density"}),d.jsxs("div",{className:"clock",children:[d.jsx("span",{children:"T"})," ",Ce(xe==null?void 0:xe.time)," ",d.jsx("small",{children:"Myr"}),d.jsx("b",{})," ",d.jsx("span",{children:"STEP"})," ",Ce(xe==null?void 0:xe.step)]})]})]}),G&&d.jsxs("div",{className:"error",role:"alert",children:[d.jsx("span",{children:G}),d.jsx("button",{onClick:()=>Z(""),children:"×"})]}),d.jsxs("div",{className:"compare-grid",children:[d.jsxs("section",{className:"panel view-panel",children:[d.jsxs("div",{className:"panel-heading",children:[d.jsx("h2",{children:"CDM"}),d.jsx("span",{className:"viewport-tag",children:"σ/m = 0"}),d.jsx("span",{className:"compare-metric",children:xe?Ce(xe.separation/1e3,2)+" Mpc":"—"})]}),d.jsxs("div",{className:"scene-wrap compare-scene",children:[d.jsx(Ph,{frame:u,show:[!0,!0],showBoxes:!1,reset:K,externalCamera:L?U:null,onCameraChange:L?Ae=>{se.current+=1,H({view:Ae,version:se.current})}:void 0}),d.jsx("div",{className:"viewport-top",children:d.jsx("span",{className:"status-chip",children:"INDEPENDENT RUN"})})]}),d.jsxs("dl",{className:"compare-stats",children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Energy drift"}),d.jsx("dd",{children:xe?Ce(xe.drift*100,3)+"%":"—"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Scatter events"}),d.jsx("dd",{children:Ce(xe==null?void 0:xe.scatter)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"FoF groups"}),d.jsx("dd",{children:Ce(xe==null?void 0:xe.groups)})]})]})]}),d.jsxs("section",{className:"panel view-panel",children:[d.jsxs("div",{className:"panel-heading",children:[d.jsx("h2",{children:"SIDM"}),d.jsxs("span",{className:"viewport-tag",children:["σ/m = ",t," cm²/g"]}),d.jsx("span",{className:"compare-metric",children:We?Ce(We.separation/1e3,2)+" Mpc":"—"})]}),d.jsxs("div",{className:"scene-wrap compare-scene",children:[d.jsx(Ph,{frame:x,show:[!0,!0],showBoxes:!1,reset:K,externalCamera:L?W:null,onCameraChange:L?Ae=>{se.current+=1,O({view:Ae,version:se.current})}:void 0}),d.jsx("div",{className:"viewport-top",children:d.jsx("span",{className:"status-chip",children:"INDEPENDENT RUN"})})]}),d.jsxs("dl",{className:"compare-stats",children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Energy drift"}),d.jsx("dd",{children:We?Ce(We.drift*100,3)+"%":"—"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Scatter events"}),d.jsx("dd",{children:Ce(We==null?void 0:We.scatter)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Optical depth"}),d.jsx("dd",{children:We?Ce(We.max_particle_optical_depth,3):"—"})]})]})]})]}),d.jsxs("section",{className:"panel",children:[d.jsxs("div",{className:"panel-heading",children:[d.jsx("h2",{children:"Halo separation comparison"}),d.jsxs("span",{className:"muted",style:{marginLeft:"auto",font:"11px var(--mono)"},children:["Δ(SIDM − CDM): ",Fe==null?"—":Ce(Fe,1)+" kpc"]})]}),d.jsxs("div",{className:"workspace-form",children:[d.jsxs("div",{className:"history-key",children:[d.jsx("span",{style:{color:"#2ec4ff"},children:"— CDM (σ/m = 0)"}),d.jsxs("span",{style:{color:"#d170ff"},children:["--- SIDM (σ/m = ",t," cm²/g)"]})]}),d.jsx(g3,{cdm:_,sidm:g})]})]}),y&&A&&d.jsxs("div",{className:"projection-pair",children:[d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"CDM XY density (M☉/kpc²)"})}),d.jsx(Cl,{data:y,maxValue:Ne})]}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"SIDM XY density (M☉/kpc²)"})}),d.jsx(Cl,{data:A,maxValue:Ne})]})]})]})}const v3=[["simulation","Simulation"],["comparison","Comparison Lab"],["projection","Public data"],["calculator","Calculator"],["validation","Validation"],["research","Research"]],k0={head:"Head-on merger",offset:"Off-centre merger",unequal:"Unequal-mass merger",isolated:"Isolated halo"},x3={head:{},offset:{impact:850},unequal:{ratio:.33,impact:400},isolated:{preset:"isolated"}};function S3(t){if(!t.length)return;const e=Object.keys(t[0]),n=[e.join(","),...t.map(s=>e.map(r=>s[r]).join(","))].join(`
`),i=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a=document.createElement("a");a.href=i,a.download="dark-matter-telemetry.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function M3(){const[t,e]=ne.useState("simulation"),[n,i]=ne.useState(""),[a,s]=ne.useState(""),[r,l]=ne.useState(null),[o,c]=ne.useState(dl),[h,m]=ne.useState(dl),[u,p]=ne.useState("head"),[x,S]=ne.useState("head"),[_,f]=ne.useState(""),[g,M]=ne.useState(null),[y,C]=ne.useState([]),[A,v]=ne.useState(!1),[b,w]=ne.useState(!1),[N,P]=ne.useState(""),[G,Z]=ne.useState(4),[L,X]=ne.useState([!0,!0]),[U,O]=ne.useState(!1),[W,H]=ne.useState(3),[K,re]=ne.useState(0),[Ee,se]=ne.useState(void 0),[B,ie]=ne.useState(null),[fe,he]=ne.useState(null),[ce,xe]=ne.useState(!1),[We,Ne]=ne.useState(!1),[Fe,Ae]=ne.useState(20),[Re,Ze]=ne.useState([]),[ze,Et]=ne.useState(null),nt=ne.useRef(new Map),[Kt,Ft]=ne.useState(0),[fn,An]=ne.useState(!1),[Qt,F]=ne.useState(!1),[_n,xt]=ne.useState(null),[St,Me]=ne.useState(""),ct=ne.useRef(!1),Ie=ne.useRef(!1),Be=ne.useRef(null),R=g==null?void 0:g.stats,E=JSON.stringify(o)!==JSON.stringify(h)||u!==x;async function V(z,de){if(ct.current)return;ct.current=!0,w(!0),v(!1),P("");let De="";try{De=(await(await gn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)})).json()).id;const je=await lr(De,0,U);f(De),m(z),S(de),M(je),C([je.stats]),Ze([je]),Et(null),ie(null),he(null),xe(!1),nt.current=new Map,Ft(Nt=>Nt+1),i(""),xt(null),X([!0,!0]),_&&fetch("/api/runs/"+_,{method:"DELETE"}).catch(()=>{})}catch(ue){De&&fetch("/api/runs/"+De,{method:"DELETE"}).catch(()=>{}),P(String(ue.message))}finally{ct.current=!1,w(!1)}}ne.useEffect(()=>{Ie.current||(Ie.current=!0,V(dl,"head"))},[]);async function oe(z,de=U,De=W){if(!(ct.current||!_)){ct.current=!0,w(!0);try{const ue=await lr(_,z,de,De);M(ue),Et(null),z&&(C(je=>[...je.slice(-1499),ue.stats]),Ze(je=>[...je.slice(-39),ue]),pe(ue,Fe,B),B!=null&&ve(_,B))}catch(ue){P(ue.message),v(!1)}finally{ct.current=!1,w(!1)}}}ne.useEffect(()=>{if(!A||!_||b)return;const z=window.setTimeout(()=>{oe(G)},70);return()=>clearTimeout(z)},[A,_,b,G,U,W]);async function te(){if(!(ct.current||A||!_||!(R!=null&&R.step))){ct.current=!0,w(!0),P("");try{const z=await gn("/api/runs/"+_+"/simulation.json"),de=h.sigma?"simulation-sidm.json":"simulation-cdm.json",De=URL.createObjectURL(await z.blob()),ue=document.createElement("a");ue.href=De,ue.download=de,ue.click(),setTimeout(()=>URL.revokeObjectURL(De),1e3),i(de)}catch(z){P(z.message)}finally{ct.current=!1,w(!1)}}}function pe(z,de,De){const ue=nt.current,je=z.particles.length/4,Nt=Math.max(1,Math.floor(je/48)),vn=new Set;for(let Yn=0;Yn<je;Yn+=Nt)vn.add(Yn);De!=null&&De<je&&vn.add(De),vn.forEach(Yn=>{const ca=Yn*4,Lu={x:z.particles[ca],y:z.particles[ca+1],z:z.particles[ca+2],halo:z.particles[ca+3]},ua=ue.get(Yn)??[];ua.push(Lu),ua.length>de&&ua.splice(0,ua.length-de),ue.set(Yn,ua)}),Ft(Yn=>Yn+1)}async function ve(z,de){try{const De=await(await gn("/api/runs/"+z+"/particle/"+de)).json();he(De)}catch{he(null)}}function J(z){if(ie(z),z==null){he(null),xe(!1);return}_&&ve(_,z),g&&pe(g,Fe,z)}const $=ze!==null&&Re[ze]?Re[ze]:g,_e=We||B!=null?nt.current:void 0;function D(){const z=!U;O(z),!A&&!ct.current&&oe(0,z,W)}function ee(z){H(z),U&&!A&&!ct.current&&oe(0,!0,z)}const Q=z=>se(de=>({id:((de==null?void 0:de.id)??0)+1,preset:z}));async function me(){try{Me(""),xt(await(await gn("/api/runs/"+_+"/groups")).json())}catch(z){Me(z.message)}}const le=(z,de,De,ue,je,Nt)=>d.jsxs("label",{className:"field",children:[d.jsx("span",{children:de}),d.jsxs("div",{className:"input-wrap",children:[d.jsx("input",{required:!0,type:"number",value:typeof o[z]=="number"?o[z]:0,step:ue,min:je,max:Nt,onChange:vn=>c({...o,[z]:vn.target.value===""?"":vn.target.valueAsNumber})}),De&&d.jsx("small",{children:De})]})]}),ge=z=>{p(z),c({...dl,...x3[z],count:o.count,sigma:o.sigma,seed:o.seed})},Oe=z=>{e(z),z!=="simulation"&&v(!1)},qe=h.sigma?"SIDM":"CDM";return d.jsxs("div",{className:"app-shell",children:[d.jsxs("header",{className:"topbar",children:[d.jsxs("div",{className:"brand",children:[d.jsx("strong",{children:"myctophidae"}),d.jsx("small",{children:"GALAXY CLUSTER SIMULATOR"})]}),d.jsx("nav",{"aria-label":"Workspaces",children:v3.map(([z,de])=>d.jsx("button",{onClick:()=>Oe(z),className:t===z?"active":"","aria-current":t===z?"page":void 0,children:de},z))}),d.jsx("span",{className:"engine-status",children:d.jsx("span",{children:"C17 ENGINE"})})]}),t==="simulation"?d.jsxs("main",{className:"workspace",children:[d.jsxs("div",{className:"page-heading",children:[d.jsxs("div",{children:[d.jsxs("p",{className:"crumb",children:["WORKBENCH ",d.jsx("span",{children:"/"})," SIMULATION"]}),d.jsx("h1",{children:"Galaxy cluster collision"}),d.jsx("p",{className:"subtitle",children:"Play the simulation, then pause and download your results to compare with a public lensing map."})]}),d.jsxs("div",{className:"simulation-export",children:[d.jsx("button",{className:"button primary",onClick:()=>void te(),disabled:!(R!=null&&R.step)||A||b,children:"Download simulation JSON"}),n&&d.jsx("button",{className:"button",onClick:()=>Oe("projection"),children:"Go to comparison"})]})]}),n&&d.jsxs("p",{className:"export-status muted",role:"status",children:["Download started for ",n,". Select it on the comparison page."]}),N&&d.jsxs("div",{className:"error",role:"alert",children:[d.jsx("span",{children:N}),!_&&d.jsx("button",{className:"retry",type:"button",disabled:b,onClick:()=>void V(h,x),children:"Retry connection"}),d.jsx("button",{onClick:()=>P(""),children:"Dismiss"})]}),d.jsxs("div",{className:"simulation-grid",children:[d.jsxs("form",{className:"panel setup",onSubmit:z=>{z.preventDefault(),E&&V(o,u)},children:[d.jsxs("div",{className:"panel-heading",children:[d.jsx("h2",{children:"Run configuration"}),E&&d.jsx("button",{className:"button primary apply-settings",type:"submit",disabled:b,"aria-label":"Apply settings and reset simulation",title:"Apply settings and restart at step zero",children:"Apply"})]}),d.jsxs("div",{className:"setup-body",children:[d.jsxs("label",{className:"field field-full",children:[d.jsx("span",{children:"Scenario"}),d.jsx("div",{className:"select-wrap",children:d.jsx("select",{value:u,onChange:z=>ge(z.target.value),children:Object.entries(k0).map(([z,de])=>d.jsx("option",{value:z,children:de},z))})})]}),d.jsxs("fieldset",{children:[d.jsx("legend",{children:"Dark matter model"}),d.jsxs("div",{className:"segments",children:[d.jsx("button",{type:"button","aria-pressed":!o.sigma,onClick:()=>c({...o,sigma:0}),children:"CDM"}),d.jsx("button",{type:"button","aria-pressed":!!o.sigma,onClick:()=>c({...o,sigma:o.sigma||1,adaptive:!1}),children:"SIDM"})]})]}),!!o.sigma&&le("sigma","Cross-section","cm²/g",.1,.1,5),d.jsxs("div",{className:"parameter-grid",children:[le("count","Particles","",1,128,16e3),le("dt",o.adaptive?"Maximum Δt":"Time step","Myr",.001,.001,40),o.preset==="collision"&&le("speed","Relative velocity","km/s",1,0,5e4),o.preset==="collision"&&le("impact","Impact parameter","kpc",1,0,1e6)]}),d.jsx("button",{className:"disclosure",type:"button",onClick:()=>An(!fn),"aria-expanded":fn,children:d.jsx("span",{children:"Advanced settings"})}),fn&&d.jsxs("div",{className:"parameter-grid advanced",children:[d.jsxs("label",{className:"field field-full",children:[d.jsx("span",{children:"Gravity solver"}),d.jsxs("select",{value:o.solver,onChange:z=>c({...o,solver:z.target.value}),children:[d.jsx("option",{value:"tree",children:"Barnes–Hut"}),d.jsx("option",{value:"direct",children:"Direct sum"})]})]}),d.jsxs("label",{className:"field field-full",children:[d.jsx("span",{children:"Integration schedule"}),d.jsxs("select",{value:o.adaptive?"adaptive":"fixed",onChange:z=>c({...o,adaptive:z.target.value==="adaptive"}),children:[d.jsx("option",{value:"fixed",children:"Fixed steps"}),d.jsx("option",{value:"adaptive",disabled:!!o.sigma,children:"Synchronized adaptive · experimental"})]})]}),o.adaptive&&le("min_dt","Minimum Δt","Myr",.001,.001,o.dt),o.adaptive&&le("eta","Step tolerance η","",.001,.001,1),le("primary","Halo mass","10¹² M☉",.001,.001,1e6),le("scale","Scale radius","kpc",1,1,1e5),o.preset==="collision"&&le("ratio","Mass ratio","",.01,.1,1),o.preset==="collision"&&le("separation","Separation","kpc",1,0,1e6),le("softening","Softening","kpc",.001,.001,1e4),o.solver==="tree"&&le("theta","Opening angle θ","",.01,0,1.5),o.solver==="tree"&&le("leaf","Leaf capacity","",1,1,128),o.solver==="tree"&&le("depth","Tree depth limit","",1,1,24),!!o.sigma&&le("smoothing","SIDM radius","kpc",.01,.01,1e5),le("link","FoF link length","kpc",.01,.01,1e5),le("seed","Random seed","",1,0,2**32-1)]}),d.jsx("p",{className:"setup-note",children:"Isotropic Plummer initial conditions"})]})]}),d.jsxs("section",{className:"panel view-panel",children:[d.jsxs("div",{className:"panel-heading view-heading",children:[d.jsx("h2",{children:"Particle viewport"}),d.jsx("span",{className:"viewport-tag",children:"3D"}),d.jsxs("div",{className:"view-actions",children:[d.jsx("button",{className:"button viewport-control",onClick:D,"aria-label":"Toggle octree boundaries",title:"Octree boundaries","aria-pressed":U,disabled:h.solver==="direct"||b&&!A,children:"Octree"}),U&&h.solver==="tree"&&d.jsxs("select",{className:"octree-depth","aria-label":"Octree depth",value:W,onChange:z=>ee(Number(z.target.value)),children:[d.jsx("option",{value:1,children:"L1"}),d.jsx("option",{value:2,children:"L2"}),d.jsx("option",{value:3,children:"L3"}),d.jsx("option",{value:4,children:"L4"})]}),d.jsx("button",{className:"button viewport-control",onClick:()=>Ne(z=>!z),"aria-pressed":We,title:"Toggle recorded particle trails",children:"Trails"}),We&&d.jsxs("select",{className:"octree-depth","aria-label":"Trail length",value:Fe,onChange:z=>Ae(Number(z.target.value)),children:[d.jsx("option",{value:8,children:"8"}),d.jsx("option",{value:20,children:"20"}),d.jsx("option",{value:40,children:"40"})]}),["iso","front","top","side"].map(z=>d.jsx("button",{className:"button viewport-control",onClick:()=>Q(z),title:z+" view",children:z[0].toUpperCase()+z.slice(1)},z)),d.jsx("button",{className:"button viewport-control",onClick:()=>Q("fit"),title:"Fit simulation to view",children:"Fit"}),d.jsx("button",{className:"button viewport-control",onClick:()=>re(K+1),"aria-label":"Reset camera",title:"Reset camera",children:"Reset"}),d.jsx("button",{className:"button viewport-control",onClick:()=>{var z,de;document.fullscreenElement?document.exitFullscreen():(de=(z=Be.current)==null?void 0:z.requestFullscreen())==null||de.catch(()=>{})},"aria-label":"Toggle fullscreen",title:"Fullscreen",children:"Full"})]})]}),d.jsxs("div",{ref:Be,className:"scene-wrap",children:[d.jsx(Ph,{frame:$,show:L,showBoxes:U,reset:K,cameraCommand:Ee,selectedId:B,onSelect:J,followSelected:ce,trails:Kt>=0?_e:void 0}),d.jsxs("div",{className:"viewport-top",children:[d.jsx("span",{className:"status-chip",children:ze!==null?"RECORDED":A?"RUNNING":g?"PAUSED":N?"OFFLINE":"INITIALIZING"}),d.jsxs("span",{children:[h.solver==="tree"?"Barnes–Hut":"Direct gravity"," ",d.jsx("span",{className:"muted",children:"/"})," ",qe]})]}),d.jsxs("div",{className:"view-legend",children:[d.jsx("button",{"aria-pressed":L[0],onClick:()=>X([!L[0],L[1]]),className:"halo-a",children:"Halo A"}),h.preset!=="isolated"&&d.jsx("button",{"aria-pressed":L[1],onClick:()=>X([L[0],!L[1]]),className:"halo-b",children:"Halo B"})]}),d.jsx("div",{className:"view-guide",children:"Drag to orbit · Scroll to zoom · Click particle to inspect"})]}),Re.length>1&&d.jsxs("div",{className:"history-bar",children:[d.jsx("span",{className:"history-label",children:ze!==null?"Recorded snapshot":"Live"}),d.jsx("input",{type:"range",min:0,max:Re.length-1,value:ze??Re.length-1,"aria-label":"Recorded snapshot timeline",onChange:z=>{v(!1);const de=Number(z.target.value);Et(de===Re.length-1?null:de)}}),d.jsxs("span",{className:"history-time",children:[Ce($==null?void 0:$.stats.time)," Myr"]}),ze!==null&&d.jsx("button",{className:"button viewport-control",onClick:()=>Et(null),children:"Latest"})]}),d.jsxs("div",{className:"transport",children:[d.jsx("button",{className:"button playback",disabled:!_,onClick:()=>v(!A),children:A?"Pause":R!=null&&R.step?"Resume":"Play"}),d.jsx("button",{className:"button transport-control",title:"Advance one step","aria-label":"Advance one step",disabled:!_||A||b,onClick:()=>void oe(1),children:"Single step"}),d.jsx("button",{className:"button transport-control",title:"Reset run","aria-label":"Reset run",disabled:!_||b,onClick:()=>void V(h,x),children:"Reset run"}),d.jsx("span",{className:"transport-divider"}),d.jsxs("label",{className:"rate",children:[d.jsx("span",{className:"sr-only",children:"Playback speed"}),d.jsxs("select",{value:G,onChange:z=>Z(Number(z.target.value)),children:[d.jsx("option",{value:"1",children:"¼×"}),d.jsx("option",{value:"2",children:"½×"}),d.jsx("option",{value:"4",children:"1×"}),d.jsx("option",{value:"8",children:"2×"}),d.jsx("option",{value:"12",children:"3×"})]})]}),d.jsxs("div",{className:"clock",children:[d.jsx("span",{children:"T"})," ",Ce(R==null?void 0:R.time)," ",d.jsx("small",{children:"Myr"}),d.jsx("b",{})," ",d.jsx("span",{children:"STEP"})," ",Ce(R==null?void 0:R.step)]})]})]}),d.jsxs("aside",{className:"diagnostic-stack",children:[d.jsxs("section",{className:"panel telemetry",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Run telemetry"})}),d.jsxs("div",{className:"telemetry-main",children:[d.jsx("span",{children:"HALO SEPARATION"}),d.jsxs("strong",{children:[h.preset==="isolated"?"—":Ce((R==null?void 0:R.separation)===void 0?void 0:R.separation/1e3,2)," ",d.jsx("small",{children:"Mpc"})]})]}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Total particles"}),d.jsx("dd",{children:g?Ce(h.count):"—"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Energy drift"}),d.jsx("dd",{className:"value-accent",children:R?Ce(R.drift*100,3)+"%":"—"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"FoF groups"}),d.jsx("dd",{children:Ce(R==null?void 0:R.groups)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Scattering events"}),d.jsx("dd",{children:Ce(R==null?void 0:R.scatter)})]})]}),R&&R.max_particle_optical_depth>.1&&d.jsxs("p",{className:"caution",title:"A smaller time step reduces accumulated scattering probability.",children:["High SIDM optical depth (",Ce(R.max_particle_optical_depth,2),"). Reduce Δt."]})]}),fe&&d.jsxs("section",{className:"panel particle-inspector",children:[d.jsxs("div",{className:"panel-heading",children:[d.jsxs("h2",{children:["Particle #",fe.id]}),d.jsx("button",{className:"button viewport-control",style:{marginLeft:"auto"},onClick:()=>J(null),children:"Clear"})]}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Origin halo"}),d.jsx("dd",{children:fe.halo_id===0?"Halo A":"Halo B"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Mass"}),d.jsxs("dd",{children:[fe.mass_msun.toExponential(2)," M☉"]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Position (kpc)"}),d.jsx("dd",{children:fe.position_kpc.map(z=>Ce(z,1)).join(", ")})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Velocity (km/s)"}),d.jsx("dd",{children:fe.velocity_km_s.map(z=>Ce(z,0)).join(", ")})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Accel (kpc/Myr²)"}),d.jsx("dd",{children:fe.acceleration_kpc_myr2.map(z=>z.toExponential(1)).join(", ")})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Timestamp"}),d.jsxs("dd",{children:[Ce(fe.time_myr)," Myr"]})]})]}),d.jsx("div",{className:"inspector-actions",children:d.jsx("button",{className:"button viewport-control","aria-pressed":ce,onClick:()=>xe(z=>!z),children:ce?"Following":"Follow particle"})})]}),d.jsxs("section",{className:"panel structures",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"C data structures"})}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Octree nodes"}),d.jsx("dd",{children:Ce(R==null?void 0:R.nodes)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Hash cells"}),d.jsx("dd",{children:Ce(R==null?void 0:R.cells)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Largest FoF group"}),d.jsx("dd",{children:Ce(R==null?void 0:R.largest)})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Min-heap"}),d.jsx("dd",{title:h.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active",children:h.adaptive?"Active":"Idle"})]})]}),d.jsx("button",{className:"disclosure inspect",onClick:()=>{F(!Qt),!Qt&&_&&me()},"aria-expanded":Qt,children:d.jsx("span",{children:Qt?"Hide diagnostics":"Inspect diagnostics"})})]})]})]}),Qt&&d.jsxs("section",{className:"panel deep-diagnostics",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Engine diagnostics"})}),d.jsx("div",{className:"deep-grid",children:[["Depth","depth"],["Aggregates accepted","accepted"],["Nodes opened","opened"],["Stack pushes","pushes"],["Stack pops","pops"],["Force evaluations","interactions"],["Hash collisions","collisions"],["Candidates examined","candidates"],["Tree build (ms)","tree_ms"],["Force walk (ms)","force_ms"],["Last Δt (Myr)","last_dt"],["Heap builds","heap_builds"],["Heap peeks","heap_peeks"]].map(([z,de])=>d.jsxs("div",{children:[d.jsx("span",{children:z}),d.jsx("strong",{children:Ce(R==null?void 0:R[de],de.endsWith("_ms")||de==="last_dt"?2:0)})]},de))}),d.jsxs("div",{className:"groups",children:[d.jsx("button",{className:"button",disabled:!_,onClick:()=>void me(),children:"Refresh FoF groups"}),St&&d.jsx("p",{role:"alert",children:St}),_n&&d.jsx("div",{className:"group-table",children:d.jsxs("table",{children:[d.jsx("caption",{children:"Largest geometric components at last refresh"}),d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Particles"}),d.jsx("th",{children:"Mass (M☉)"}),d.jsx("th",{children:"Centre (kpc)"})]})}),d.jsx("tbody",{children:_n.slice(0,8).map((z,de)=>d.jsxs("tr",{children:[d.jsx("td",{children:Ce(z.count)}),d.jsx("td",{children:z.mass.toExponential(3)}),d.jsx("td",{children:z.center.map(De=>Ce(De,1)).join(" / ")})]},de))})]})})]})]}),d.jsxs("div",{className:"chart-heading",children:[d.jsx("div",{children:d.jsx("h2",{children:"Evolution"})}),d.jsxs("span",{children:[k0[x]," ",d.jsx("b",{children:"·"})," Seed ",h.seed]})]}),d.jsxs("div",{className:"chart-grid",children:[d.jsx(qf,{history:y,field:"separation",label:"Halo separation",unit:"kpc",color:"#efbc75"}),d.jsx(qf,{history:y,field:"drift",label:"Energy conservation",unit:"% drift",color:"#b6adfa",scale:100}),d.jsx(qf,{history:y,field:"scatter",label:"Scattering events",unit:"cumulative",color:"#61cadd"})]}),d.jsxs("details",{children:[d.jsx("summary",{children:"Inspect simulation snapshots"}),d.jsx(y3,{id:_,reference:r,setReference:l})]}),d.jsxs("footer",{children:[d.jsxs("span",{children:["Plummer halos · ",h.adaptive?"Experimental synchronized steps":"Fixed-step leapfrog"," · Physical units"]}),_&&d.jsxs("div",{className:"footer-downloads",children:[d.jsx("button",{className:"button",onClick:()=>S3(y),disabled:!y.length,children:"Export telemetry CSV"}),d.jsx("a",{href:"/api/runs/"+_+"/snapshot.h5",children:"Download HDF5 snapshot"})]})]})]}):d.jsxs("main",{className:"workspace secondary",children:[t==="comparison"&&d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"COMPARISON LAB",title:"CDM vs SIDM",text:"Two independent C17 simulation engines with identical initial conditions and synchronized playback."}),d.jsx(_3,{})]}),t==="projection"&&d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"COMPARISON",title:"Compare simulation with public data",text:"Match your saved C simulation snapshots against a published lensing map."}),d.jsx(p3,{onRecord:s})]}),t==="calculator"&&d.jsx(b3,{}),t==="validation"&&d.jsx(T3,{}),t==="research"&&d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"RESEARCH",title:"Research evidence",text:"Trace model comparisons back to measured results and original research."}),d.jsx(m3,{recordId:a})]})]})]})}function vr({section:t,title:e,text:n}){return d.jsx("div",{className:"page-heading",children:d.jsxs("div",{children:[d.jsxs("p",{className:"crumb",children:["WORKBENCH ",d.jsx("span",{children:"/"})," ",t]}),d.jsx("h1",{children:e}),d.jsx("p",{className:"subtitle",children:n})]})})}function y3({id:t,reference:e,setReference:n}){const[i,a]=ne.useState((e==null?void 0:e.axis)??2),[s,r]=ne.useState((e==null?void 0:e.radius)??4500),[l,o]=ne.useState(null),[c,h]=ne.useState(!1),[m,u]=ne.useState("");async function p(C){C.preventDefault(),h(!0),u("");try{o(await(await gn("/api/runs/"+t+"/density?axis="+i+"&radius="+s)).json())}catch(A){u(A.message)}finally{h(!1)}}const x=e&&l&&e!==l&&e.axis===l.axis&&e.radius===l.radius&&e.bins===l.bins&&e.unit===l.unit&&Math.abs(e.time-l.time)<1e-8,S=x?{...l,values:l.values.map((C,A)=>C-e.values[A])}:null,_=x?Math.max(...e.values,...l.values):void 0,f=S?S.values.reduce((C,A)=>Math.max(C,Math.abs(A)),0):void 0,g=S&&S.values.reduce((C,A)=>C+Math.abs(A),0)/S.values.length,M=S&&Math.sqrt(S.values.reduce((C,A)=>C+A*A,0)/S.values.length),y=C=>(C.settings.sigma?"SIDM σ/m = "+C.settings.sigma+" cm²/g":"CDM")+" · seed "+C.settings.seed;return d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"MASS PROJECTION",title:"Projected mass density",text:"Inspect a snapshot or compare two simulations at the same physical time."}),d.jsxs("div",{className:"secondary-grid",children:[d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Projection settings"})}),d.jsxs("form",{className:"workspace-form",onSubmit:p,children:[d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Integrate along"}),d.jsxs("select",{value:i,onChange:C=>a(Number(C.target.value)),children:[d.jsx("option",{value:"2",children:"z axis (x–y plane)"}),d.jsx("option",{value:"1",children:"y axis (z–x plane)"}),d.jsx("option",{value:"0",children:"x axis (y–z plane)"})]})]}),d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Half-width (kpc)"}),d.jsx("input",{type:"number",min:"1",max:"1000000",required:!0,value:s,onChange:C=>r(Number(C.target.value))})]}),d.jsx("button",{className:"button primary",disabled:!t||c,children:"Generate map"}),d.jsx("button",{type:"button",className:"button",disabled:!l,onClick:()=>n(l),children:"Pin as reference"}),e&&d.jsxs(d.Fragment,{children:[d.jsxs("p",{className:"muted",children:["Pinned at ",Ce(e.time)," Myr · ",y(e)]}),d.jsx("button",{type:"button",className:"button",onClick:()=>n(null),children:"Clear reference"})]}),m&&d.jsx("p",{role:"alert",children:m})]})]}),d.jsxs("div",{className:"projection-results",children:[e&&l&&e!==l&&!x&&d.jsx("p",{className:"error",children:"Match the pinned map’s time, axis and extent before computing residuals."}),d.jsxs("div",{className:e?"projection-pair":"",children:[e&&d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Pinned reference"})}),d.jsx(Cl,{data:e,maxValue:_}),d.jsx("p",{className:"projection-caption",children:y(e)})]}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Surface mass density (M☉/kpc²)"})}),d.jsx(Cl,{data:l,maxValue:_}),l&&d.jsx("p",{className:"projection-caption",children:y(l)})]})]}),S&&d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Residual (current − reference)"})}),d.jsxs("div",{className:"residual-layout",children:[d.jsx(Cl,{data:S,maxValue:f,residual:!0}),d.jsxs("div",{className:"workspace-form",children:[d.jsxs("div",{className:"result-grid",children:[d.jsxs("div",{children:[d.jsx("span",{children:"MAE"}),d.jsx("strong",{children:g==null?void 0:g.toExponential(3)}),d.jsx("small",{children:"M☉/kpc²"})]}),d.jsxs("div",{children:[d.jsx("span",{children:"RMSE"}),d.jsx("strong",{children:M==null?void 0:M.toExponential(3)}),d.jsx("small",{children:"M☉/kpc²"})]})]}),d.jsx("p",{className:"muted",children:"Pixel-wise surface-density differences. The two source maps share a color scale."})]})]})]})]})]})]})}const j0=["NFW","Plummer","Hernquist","Burkert","Einasto"],E3=["ρₛ / [x(1 + x)²]","ρₛ(1 + x²)⁻⁵ᐟ²","ρₛ / [x(1 + x)³]","ρₛ / [(1 + x)(1 + x²)]","ρₛ exp[(2/α)(1 − xᵅ)]"];function b3(){const[t,e]=ne.useState(1),[n,i]=ne.useState([420,420,32e5,.18]),[a,s]=ne.useState(null),[r,l]=ne.useState(!1),[o,c]=ne.useState("");async function h(m){m.preventDefault(),c(""),l(!0);const[u,p,x,S]=n;try{const _=await(await gn("/api/profile?"+new URLSearchParams({profile:String(t),radius:String(u),scale:String(p),rho:String(x),alpha:String(S)}))).json();s({..._,profile:t,input:[...n]})}catch(_){c(_.message)}finally{l(!1)}}return d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"CALCULATOR",title:"Halo profile calculator",text:"Evaluate spherical density and enclosed mass using the C engine."}),d.jsxs("div",{className:"secondary-grid",children:[d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Profile inputs"})}),d.jsxs("form",{className:"workspace-form",onSubmit:h,children:[d.jsxs("label",{className:"field",children:[d.jsx("span",{children:"Density profile"}),d.jsx("select",{value:t,onChange:m=>e(Number(m.target.value)),children:j0.map((m,u)=>d.jsx("option",{value:u,children:m},m))})]}),["Radius (kpc)","Scale radius (kpc)","Scale density (M☉/kpc³)","Einasto α"].slice(0,t===4?4:3).map((m,u)=>d.jsxs("label",{className:"field",children:[d.jsx("span",{children:m}),d.jsx("input",{type:"number",min:u===2?0:u===3?.05:1e-6,max:u===3?1:u===2?1e20:1e6,step:"any",required:!0,value:n[u],onChange:p=>i(n.map((x,S)=>S===u?Number(p.target.value):x))})]},m)),d.jsx("button",{className:"button primary",disabled:r,children:"Calculate"}),o&&d.jsx("p",{role:"alert",children:o})]})]}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"Profile results"})}),d.jsxs("div",{className:"workspace-form math",children:[d.jsxs("p",{children:["ρ(r) = ",E3[(a==null?void 0:a.profile)??t]]}),d.jsx("p",{children:"M(<r) = 4π ∫₀ʳ ρ(s) s² ds"}),d.jsx("p",{className:"muted",children:"x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified."}),a&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"result-grid",children:[d.jsxs("div",{children:[d.jsx("span",{children:"Local density"}),d.jsx("strong",{children:a.density.toExponential(4)}),d.jsx("small",{children:"M☉/kpc³"})]}),d.jsxs("div",{children:[d.jsx("span",{children:"Enclosed mass"}),d.jsx("strong",{children:a.mass.toExponential(4)}),d.jsx("small",{children:"M☉"})]})]}),d.jsxs("p",{className:"muted",children:[j0[a.profile]," at r = ",a.input[0]," kpc, rₛ = ",a.input[1]," kpc, ρₛ = ",a.input[2]," M☉/kpc³",a.profile===4?", α = "+a.input[3]:"","."]})]})]})]})]})]})}function T3(){const[t,e]=ne.useState(""),[n,i]=ne.useState("");return ne.useEffect(()=>{gn("/api/validation").then(a=>a.json()).then(a=>e(a.report)).catch(a=>i(a.message))},[]),d.jsxs(d.Fragment,{children:[d.jsx(vr,{section:"VALIDATION",title:"Numerical validation",text:"Measured results from the most recent local C test build."}),d.jsxs("section",{className:"panel",children:[d.jsx("div",{className:"panel-heading",children:d.jsx("h2",{children:"C17 test suite"})}),d.jsxs("div",{className:"workspace-form",children:[t&&d.jsx(c3,{report:t}),d.jsx("pre",{className:"validation-report",children:n||t||"Loading local results…"}),d.jsx("p",{className:"muted",children:"Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr."})]})]})]})}FE.createRoot(document.getElementById("root")).render(d.jsx(M3,{}));
