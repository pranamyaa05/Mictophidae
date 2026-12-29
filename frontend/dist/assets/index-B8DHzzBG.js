(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var X0={exports:{}},ou={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var HS=Symbol.for("react.transitional.element"),GS=Symbol.for("react.fragment");function j0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:HS,type:t,key:i,ref:e!==void 0?e:null,props:n}}ou.Fragment=GS;ou.jsx=j0;ou.jsxs=j0;X0.exports=ou;var m=X0.exports,W0={exports:{}},ke={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ph=Symbol.for("react.transitional.element"),VS=Symbol.for("react.portal"),kS=Symbol.for("react.fragment"),XS=Symbol.for("react.strict_mode"),jS=Symbol.for("react.profiler"),WS=Symbol.for("react.consumer"),qS=Symbol.for("react.context"),YS=Symbol.for("react.forward_ref"),ZS=Symbol.for("react.suspense"),KS=Symbol.for("react.memo"),q0=Symbol.for("react.lazy"),QS=Symbol.for("react.activity"),cm=Symbol.iterator;function JS(t){return t===null||typeof t!="object"?null:(t=cm&&t[cm]||t["@@iterator"],typeof t=="function"?t:null)}var Y0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z0=Object.assign,K0={};function Lr(t,e,n){this.props=t,this.context=e,this.refs=K0,this.updater=n||Y0}Lr.prototype.isReactComponent={};Lr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Lr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Q0(){}Q0.prototype=Lr.prototype;function Ih(t,e,n){this.props=t,this.context=e,this.refs=K0,this.updater=n||Y0}var Fh=Ih.prototype=new Q0;Fh.constructor=Ih;Z0(Fh,Lr.prototype);Fh.isPureReactComponent=!0;var um=Array.isArray;function Yf(){}var Rt={H:null,A:null,T:null,S:null},J0=Object.prototype.hasOwnProperty;function zh(t,e,n){var i=n.ref;return{$$typeof:Ph,type:t,key:e,ref:i!==void 0?i:null,props:n}}function $S(t,e){return zh(t.type,e,t.props)}function Bh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ph}function eM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var fm=/\/+/g;function Lu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?eM(""+t.key):e.toString(36)}function tM(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Yf,Yf):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function js(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Ph:case VS:r=!0;break;case q0:return r=t._init,js(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+Lu(t,0):i,um(a)?(n="",r!=null&&(n=r.replace(fm,"$&/")+"/"),js(a,e,n,"",function(c){return c})):a!=null&&(Bh(a)&&(a=$S(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(fm,"$&/")+"/")+r)),e.push(a)),1;r=0;var l=i===""?".":i+":";if(um(t))for(var o=0;o<t.length;o++)i=t[o],s=l+Lu(i,o),r+=js(i,e,n,s,a);else if(o=JS(t),typeof o=="function")for(t=o.call(t),o=0;!(i=t.next()).done;)i=i.value,s=l+Lu(i,o++),r+=js(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return js(tM(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function oo(t,e,n){if(t==null)return t;var i=[],a=0;return js(t,i,"","",function(s){return e.call(n,s,a++)}),i}function nM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var dm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},iM={map:oo,forEach:function(t,e,n){oo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return oo(t,function(){e++}),e},toArray:function(t){return oo(t,function(e){return e})||[]},only:function(t){if(!Bh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ke.Activity=QS;ke.Children=iM;ke.Component=Lr;ke.Fragment=kS;ke.Profiler=jS;ke.PureComponent=Ih;ke.StrictMode=XS;ke.Suspense=ZS;ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rt;ke.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Rt.H.useMemoCache(t)}};ke.cache=function(t){return function(){return t.apply(null,arguments)}};ke.cacheSignal=function(){return null};ke.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=Z0({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!J0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),l=0;l<s;l++)r[l]=arguments[l+2];i.children=r}return zh(t.type,a,i)};ke.createContext=function(t){return t={$$typeof:qS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:WS,_context:t},t};ke.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)J0.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return zh(t,s,a)};ke.createRef=function(){return{current:null}};ke.forwardRef=function(t){return{$$typeof:YS,render:t}};ke.isValidElement=Bh;ke.lazy=function(t){return{$$typeof:q0,_payload:{_status:-1,_result:t},_init:nM}};ke.memo=function(t,e){return{$$typeof:KS,type:t,compare:e===void 0?null:e}};ke.startTransition=function(t){var e=Rt.T,n={};Rt.T=n;try{var i=t(),a=Rt.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Yf,dm)}catch(s){dm(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),Rt.T=e}};ke.unstable_useCacheRefresh=function(){return Rt.H.useCacheRefresh()};ke.use=function(t){return Rt.H.use(t)};ke.useActionState=function(t,e,n){return Rt.H.useActionState(t,e,n)};ke.useCallback=function(t,e){return Rt.H.useCallback(t,e)};ke.useContext=function(t){return Rt.H.useContext(t)};ke.useDebugValue=function(){};ke.useDeferredValue=function(t,e){return Rt.H.useDeferredValue(t,e)};ke.useEffect=function(t,e){return Rt.H.useEffect(t,e)};ke.useEffectEvent=function(t){return Rt.H.useEffectEvent(t)};ke.useId=function(){return Rt.H.useId()};ke.useImperativeHandle=function(t,e,n){return Rt.H.useImperativeHandle(t,e,n)};ke.useInsertionEffect=function(t,e){return Rt.H.useInsertionEffect(t,e)};ke.useLayoutEffect=function(t,e){return Rt.H.useLayoutEffect(t,e)};ke.useMemo=function(t,e){return Rt.H.useMemo(t,e)};ke.useOptimistic=function(t,e){return Rt.H.useOptimistic(t,e)};ke.useReducer=function(t,e,n){return Rt.H.useReducer(t,e,n)};ke.useRef=function(t){return Rt.H.useRef(t)};ke.useState=function(t){return Rt.H.useState(t)};ke.useSyncExternalStore=function(t,e,n){return Rt.H.useSyncExternalStore(t,e,n)};ke.useTransition=function(){return Rt.H.useTransition()};ke.version="19.2.7";W0.exports=ke;var ue=W0.exports,$0={exports:{}},cu={},e_={exports:{}},t_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,U){var W=L.length;L.push(U);e:for(;0<W;){var H=W-1>>>1,K=L[H];if(0<a(K,U))L[H]=U,L[W]=K,W=H;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var U=L[0],W=L.pop();if(W!==U){L[0]=W;e:for(var H=0,K=L.length,ae=K>>>1;H<ae;){var be=2*(H+1)-1,se=L[be],B=be+1,ie=L[B];if(0>a(se,W))B<K&&0>a(ie,se)?(L[H]=ie,L[B]=W,H=B):(L[H]=se,L[be]=W,H=be);else if(B<K&&0>a(ie,W))L[H]=ie,L[B]=W,H=B;else break e}}return U}function a(L,U){var W=L.sortIndex-U.sortIndex;return W!==0?W:L.id-U.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,l=r.now();t.unstable_now=function(){return r.now()-l}}var o=[],c=[],d=1,p=null,u=3,h=!1,x=!1,S=!1,_=!1,f=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function y(L){for(var U=n(c);U!==null;){if(U.callback===null)i(c);else if(U.startTime<=L)i(c),U.sortIndex=U.expirationTime,e(o,U);else break;U=n(c)}}function C(L){if(S=!1,y(L),!x)if(n(o)!==null)x=!0,R||(R=!0,V());else{var U=n(c);U!==null&&j(C,U.startTime-L)}}var R=!1,v=-1,b=5,w=-1;function D(){return _?!0:!(t.unstable_now()-w<b)}function I(){if(_=!1,R){var L=t.unstable_now();w=L;var U=!0;try{e:{x=!1,S&&(S=!1,g(v),v=-1),h=!0;var W=u;try{t:{for(y(L),p=n(o);p!==null&&!(p.expirationTime>L&&D());){var H=p.callback;if(typeof H=="function"){p.callback=null,u=p.priorityLevel;var K=H(p.expirationTime<=L);if(L=t.unstable_now(),typeof K=="function"){p.callback=K,y(L),U=!0;break t}p===n(o)&&i(o),y(L)}else i(o);p=n(o)}if(p!==null)U=!0;else{var ae=n(c);ae!==null&&j(C,ae.startTime-L),U=!1}}break e}finally{p=null,u=W,h=!1}U=void 0}}finally{U?V():R=!1}}}var V;if(typeof M=="function")V=function(){M(I)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,O=Q.port2;Q.port1.onmessage=I,V=function(){O.postMessage(null)}}else V=function(){f(I,0)};function j(L,U){v=f(function(){L(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_next=function(L){switch(u){case 1:case 2:case 3:var U=3;break;default:U=u}var W=u;u=U;try{return L()}finally{u=W}},t.unstable_requestPaint=function(){_=!0},t.unstable_runWithPriority=function(L,U){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var W=u;u=L;try{return U()}finally{u=W}},t.unstable_scheduleCallback=function(L,U,W){var H=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?H+W:H):W=H,L){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=W+K,L={id:d++,callback:U,priorityLevel:L,startTime:W,expirationTime:K,sortIndex:-1},W>H?(L.sortIndex=W,e(c,L),n(o)===null&&L===n(c)&&(S?(g(v),v=-1):S=!0,j(C,W-H))):(L.sortIndex=K,e(o,L),x||h||(x=!0,R||(R=!0,V()))),L},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(L){var U=u;return function(){var W=u;u=U;try{return L.apply(this,arguments)}finally{u=W}}}})(t_);e_.exports=t_;var aM=e_.exports,n_={exports:{}},bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sM=ue;function i_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function da(){}var Mn={d:{f:da,r:function(){throw Error(i_(522))},D:da,C:da,L:da,m:da,X:da,S:da,M:da},p:0,findDOMNode:null},rM=Symbol.for("react.portal");function lM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:rM,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var ul=sM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function uu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mn;bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i_(299));return lM(t,e,null,n)};bn.flushSync=function(t){var e=ul.T,n=Mn.p;try{if(ul.T=null,Mn.p=2,t)return t()}finally{ul.T=e,Mn.p=n,Mn.d.f()}};bn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Mn.d.C(t,e))};bn.prefetchDNS=function(t){typeof t=="string"&&Mn.d.D(t)};bn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=uu(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Mn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Mn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};bn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=uu(e.as,e.crossOrigin);Mn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Mn.d.M(t)};bn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=uu(n,e.crossOrigin);Mn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};bn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=uu(e.as,e.crossOrigin);Mn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Mn.d.m(t)};bn.requestFormReset=function(t){Mn.d.r(t)};bn.unstable_batchedUpdates=function(t,e){return t(e)};bn.useFormState=function(t,e,n){return ul.H.useFormState(t,e,n)};bn.useFormStatus=function(){return ul.H.useHostTransitionStatus()};bn.version="19.2.7";function a_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a_)}catch(t){console.error(t)}}a_(),n_.exports=bn;var oM=n_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qt=aM,s_=ue,cM=oM;function ne(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function kl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function l_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function o_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function hm(t){if(kl(t)!==t)throw Error(ne(188))}function uM(t){var e=t.alternate;if(!e){if(e=kl(t),e===null)throw Error(ne(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return hm(a),t;if(s===i)return hm(a),e;s=s.sibling}throw Error(ne(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,l=a.child;l;){if(l===n){r=!0,n=a,i=s;break}if(l===i){r=!0,i=a,n=s;break}l=l.sibling}if(!r){for(l=s.child;l;){if(l===n){r=!0,n=s,i=a;break}if(l===i){r=!0,i=s,n=a;break}l=l.sibling}if(!r)throw Error(ne(189))}}if(n.alternate!==i)throw Error(ne(190))}if(n.tag!==3)throw Error(ne(188));return n.stateNode.current===n?t:e}function c_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=c_(t),e!==null)return e;t=t.sibling}return null}var Ct=Object.assign,fM=Symbol.for("react.element"),co=Symbol.for("react.transitional.element"),il=Symbol.for("react.portal"),Zs=Symbol.for("react.fragment"),u_=Symbol.for("react.strict_mode"),Zf=Symbol.for("react.profiler"),f_=Symbol.for("react.consumer"),Yi=Symbol.for("react.context"),Hh=Symbol.for("react.forward_ref"),Kf=Symbol.for("react.suspense"),Qf=Symbol.for("react.suspense_list"),Gh=Symbol.for("react.memo"),va=Symbol.for("react.lazy"),Jf=Symbol.for("react.activity"),dM=Symbol.for("react.memo_cache_sentinel"),pm=Symbol.iterator;function Xr(t){return t===null||typeof t!="object"?null:(t=pm&&t[pm]||t["@@iterator"],typeof t=="function"?t:null)}var hM=Symbol.for("react.client.reference");function $f(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===hM?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Zs:return"Fragment";case Zf:return"Profiler";case u_:return"StrictMode";case Kf:return"Suspense";case Qf:return"SuspenseList";case Jf:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case il:return"Portal";case Yi:return t.displayName||"Context";case f_:return(t._context.displayName||"Context")+".Consumer";case Hh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Gh:return e=t.displayName||null,e!==null?e:$f(t.type)||"Memo";case va:e=t._payload,t=t._init;try{return $f(t(e))}catch{}}return null}var al=Array.isArray,ze=s_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ft=cM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cs={pending:!1,data:null,method:null,action:null},ed=[],Ks=-1;function Li(t){return{current:t}}function tn(t){0>Ks||(t.current=ed[Ks],ed[Ks]=null,Ks--)}function bt(t,e){Ks++,ed[Ks]=t.current,t.current=e}var Ci=Li(null),Tl=Li(null),Ua=Li(null),Mc=Li(null);function yc(t,e){switch(bt(Ua,e),bt(Tl,t),bt(Ci,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Sg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Sg(e),t=Nx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}tn(Ci),bt(Ci,t)}function _r(){tn(Ci),tn(Tl),tn(Ua)}function td(t){t.memoizedState!==null&&bt(Mc,t);var e=Ci.current,n=Nx(e,t.type);e!==n&&(bt(Tl,t),bt(Ci,n))}function Ec(t){Tl.current===t&&(tn(Ci),tn(Tl)),Mc.current===t&&(tn(Mc),Il._currentValue=cs)}var Uu,mm;function as(t){if(Uu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Uu=e&&e[1]||"",mm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Uu+t+mm}var Ou=!1;function Pu(t,e){if(!t||Ou)return"";Ou=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var u=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){u=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){u=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&u&&typeof h.stack=="string")return[h.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],l=s[1];if(r&&l){var o=r.split(`
`),c=l.split(`
`);for(a=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===o.length||a===c.length)for(i=o.length-1,a=c.length-1;1<=i&&0<=a&&o[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==c[a]){var d=`
`+o[i].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=i&&0<=a);break}}}finally{Ou=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?as(n):""}function pM(t,e){switch(t.tag){case 26:case 27:case 5:return as(t.type);case 16:return as("Lazy");case 13:return t.child!==e&&e!==null?as("Suspense Fallback"):as("Suspense");case 19:return as("SuspenseList");case 0:case 15:return Pu(t.type,!1);case 11:return Pu(t.type.render,!1);case 1:return Pu(t.type,!0);case 31:return as("Activity");default:return""}}function gm(t){try{var e="",n=null;do e+=pM(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var nd=Object.prototype.hasOwnProperty,Vh=qt.unstable_scheduleCallback,Iu=qt.unstable_cancelCallback,mM=qt.unstable_shouldYield,gM=qt.unstable_requestPaint,Gn=qt.unstable_now,_M=qt.unstable_getCurrentPriorityLevel,d_=qt.unstable_ImmediatePriority,h_=qt.unstable_UserBlockingPriority,bc=qt.unstable_NormalPriority,vM=qt.unstable_LowPriority,p_=qt.unstable_IdlePriority,xM=qt.log,SM=qt.unstable_setDisableYieldValue,Xl=null,Vn=null;function Aa(t){if(typeof xM=="function"&&SM(t),Vn&&typeof Vn.setStrictMode=="function")try{Vn.setStrictMode(Xl,t)}catch{}}var kn=Math.clz32?Math.clz32:EM,MM=Math.log,yM=Math.LN2;function EM(t){return t>>>=0,t===0?32:31-(MM(t)/yM|0)|0}var uo=256,fo=262144,ho=4194304;function ss(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function fu(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var l=i&134217727;return l!==0?(i=l&~s,i!==0?a=ss(i):(r&=l,r!==0?a=ss(r):n||(n=l&~t,n!==0&&(a=ss(n))))):(l=i&~s,l!==0?a=ss(l):r!==0?a=ss(r):n||(n=i&~t,n!==0&&(a=ss(n)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function jl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function bM(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function m_(){var t=ho;return ho<<=1,!(ho&62914560)&&(ho=4194304),t}function Fu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Wl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function TM(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var l=t.entanglements,o=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var d=31-kn(n),p=1<<d;l[d]=0,o[d]=-1;var u=c[d];if(u!==null)for(c[d]=null,d=0;d<u.length;d++){var h=u[d];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&g_(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function g_(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-kn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function __(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-kn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function v_(t,e){var n=e&-e;return n=n&42?1:kh(n),n&(t.suspendedLanes|e)?0:n}function kh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Xh(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function x_(){var t=ft.p;return t!==0?t:(t=window.event,t===void 0?32:Vx(t.type))}function _m(t,e){var n=ft.p;try{return ft.p=t,e()}finally{ft.p=n}}var Ya=Math.random().toString(36).slice(2),sn="__reactFiber$"+Ya,Un="__reactProps$"+Ya,Ur="__reactContainer$"+Ya,id="__reactEvents$"+Ya,AM="__reactListeners$"+Ya,RM="__reactHandles$"+Ya,vm="__reactResources$"+Ya,ql="__reactMarker$"+Ya;function jh(t){delete t[sn],delete t[Un],delete t[id],delete t[AM],delete t[RM]}function Qs(t){var e=t[sn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ur]||n[sn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Tg(t);t!==null;){if(n=t[sn])return n;t=Tg(t)}return e}t=n,n=t.parentNode}return null}function Or(t){if(t=t[sn]||t[Ur]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function sl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ne(33))}function lr(t){var e=t[vm];return e||(e=t[vm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function en(t){t[ql]=!0}var S_=new Set,M_={};function bs(t,e){vr(t,e),vr(t+"Capture",e)}function vr(t,e){for(M_[t]=e,t=0;t<e.length;t++)S_.add(e[t])}var CM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xm={},Sm={};function wM(t){return nd.call(Sm,t)?!0:nd.call(xm,t)?!1:CM.test(t)?Sm[t]=!0:(xm[t]=!0,!1)}function $o(t,e,n){if(wM(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function po(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Pi(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function y_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DM(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ad(t){if(!t._valueTracker){var e=y_(t)?"checked":"value";t._valueTracker=DM(t,e,""+t[e])}}function E_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=y_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Tc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var NM=/[\n"\\]/g;function ei(t){return t.replace(NM,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function sd(t,e,n,i,a,s,r,l){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Qn(e)):t.value!==""+Qn(e)&&(t.value=""+Qn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?rd(t,r,Qn(e)):n!=null?rd(t,r,Qn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+Qn(l):t.removeAttribute("name")}function b_(t,e,n,i,a,s,r,l){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){ad(t);return}n=n!=null?""+Qn(n):"",e=e!=null?""+Qn(e):n,l||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=l?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),ad(t)}function rd(t,e,n){e==="number"&&Tc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function or(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Qn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function T_(t,e,n){if(e!=null&&(e=""+Qn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Qn(n):""}function A_(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(ne(92));if(al(i)){if(1<i.length)throw Error(ne(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Qn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),ad(t)}function xr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var LM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Mm(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||LM.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function R_(t,e,n){if(e!=null&&typeof e!="object")throw Error(ne(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&Mm(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&Mm(t,s,e[s])}function Wh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var UM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ec(t){return OM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var ld=null;function qh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Js=null,cr=null;function ym(t){var e=Or(t);if(e&&(t=e.stateNode)){var n=t[Un]||null;e:switch(t=e.stateNode,e.type){case"input":if(sd(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ei(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[Un]||null;if(!a)throw Error(ne(90));sd(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&E_(i)}break e;case"textarea":T_(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&or(t,!!n.multiple,e,!1)}}}var zu=!1;function C_(t,e,n){if(zu)return t(e,n);zu=!0;try{var i=t(e);return i}finally{if(zu=!1,(Js!==null||cr!==null)&&(Eu(),Js&&(e=Js,t=cr,cr=Js=null,ym(e),t)))for(e=0;e<t.length;e++)ym(t[e])}}function Al(t,e){var n=t.stateNode;if(n===null)return null;var i=n[Un]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ne(231,e,typeof n));return n}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),od=!1;if(ia)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){od=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{od=!1}var Ra=null,Yh=null,tc=null;function w_(){if(tc)return tc;var t,e=Yh,n=e.length,i,a="value"in Ra?Ra.value:Ra.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return tc=a.slice(t,1<i?1-i:void 0)}function nc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function mo(){return!0}function Em(){return!1}function On(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?mo:Em,this.isPropagationStopped=Em,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=mo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=mo)},persist:function(){},isPersistent:mo}),e}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},du=On(Ts),Yl=Ct({},Ts,{view:0,detail:0}),PM=On(Yl),Bu,Hu,Wr,hu=Ct({},Yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wr&&(Wr&&t.type==="mousemove"?(Bu=t.screenX-Wr.screenX,Hu=t.screenY-Wr.screenY):Hu=Bu=0,Wr=t),Bu)},movementY:function(t){return"movementY"in t?t.movementY:Hu}}),bm=On(hu),IM=Ct({},hu,{dataTransfer:0}),FM=On(IM),zM=Ct({},Yl,{relatedTarget:0}),Gu=On(zM),BM=Ct({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),HM=On(BM),GM=Ct({},Ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),VM=On(GM),kM=Ct({},Ts,{data:0}),Tm=On(kM),XM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=WM[t])?!!e[t]:!1}function Zh(){return qM}var YM=Ct({},Yl,{key:function(t){if(t.key){var e=XM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=nc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zh,charCode:function(t){return t.type==="keypress"?nc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?nc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ZM=On(YM),KM=Ct({},hu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=On(KM),QM=Ct({},Yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zh}),JM=On(QM),$M=Ct({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),ey=On($M),ty=Ct({},hu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=On(ty),iy=Ct({},Ts,{newState:0,oldState:0}),ay=On(iy),sy=[9,13,27,32],Kh=ia&&"CompositionEvent"in window,fl=null;ia&&"documentMode"in document&&(fl=document.documentMode);var ry=ia&&"TextEvent"in window&&!fl,D_=ia&&(!Kh||fl&&8<fl&&11>=fl),Rm=" ",Cm=!1;function N_(t,e){switch(t){case"keyup":return sy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function L_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $s=!1;function ly(t,e){switch(t){case"compositionend":return L_(e);case"keypress":return e.which!==32?null:(Cm=!0,Rm);case"textInput":return t=e.data,t===Rm&&Cm?null:t;default:return null}}function oy(t,e){if($s)return t==="compositionend"||!Kh&&N_(t,e)?(t=w_(),tc=Yh=Ra=null,$s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return D_&&e.locale!=="ko"?null:e.data;default:return null}}var cy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!cy[t.type]:e==="textarea"}function U_(t,e,n,i){Js?cr?cr.push(i):cr=[i]:Js=i,e=kc(e,"onChange"),0<e.length&&(n=new du("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var dl=null,Rl=null;function uy(t){Cx(t,0)}function pu(t){var e=sl(t);if(E_(e))return t}function Dm(t,e){if(t==="change")return e}var O_=!1;if(ia){var Vu;if(ia){var ku="oninput"in document;if(!ku){var Nm=document.createElement("div");Nm.setAttribute("oninput","return;"),ku=typeof Nm.oninput=="function"}Vu=ku}else Vu=!1;O_=Vu&&(!document.documentMode||9<document.documentMode)}function Lm(){dl&&(dl.detachEvent("onpropertychange",P_),Rl=dl=null)}function P_(t){if(t.propertyName==="value"&&pu(Rl)){var e=[];U_(e,Rl,t,qh(t)),C_(uy,e)}}function fy(t,e,n){t==="focusin"?(Lm(),dl=e,Rl=n,dl.attachEvent("onpropertychange",P_)):t==="focusout"&&Lm()}function dy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return pu(Rl)}function hy(t,e){if(t==="click")return pu(e)}function py(t,e){if(t==="input"||t==="change")return pu(e)}function my(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var jn=typeof Object.is=="function"?Object.is:my;function Cl(t,e){if(jn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!nd.call(e,a)||!jn(t[a],e[a]))return!1}return!0}function Um(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Om(t,e){var n=Um(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Um(n)}}function I_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?I_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function F_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Tc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Tc(t.document)}return e}function Qh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var gy=ia&&"documentMode"in document&&11>=document.documentMode,er=null,cd=null,hl=null,ud=!1;function Pm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ud||er==null||er!==Tc(i)||(i=er,"selectionStart"in i&&Qh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hl&&Cl(hl,i)||(hl=i,i=kc(cd,"onSelect"),0<i.length&&(e=new du("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=er)))}function $a(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var tr={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},Xu={},z_={};ia&&(z_=document.createElement("div").style,"AnimationEvent"in window||(delete tr.animationend.animation,delete tr.animationiteration.animation,delete tr.animationstart.animation),"TransitionEvent"in window||delete tr.transitionend.transition);function As(t){if(Xu[t])return Xu[t];if(!tr[t])return t;var e=tr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in z_)return Xu[t]=e[n];return t}var B_=As("animationend"),H_=As("animationiteration"),G_=As("animationstart"),_y=As("transitionrun"),vy=As("transitionstart"),xy=As("transitioncancel"),V_=As("transitionend"),k_=new Map,fd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");fd.push("scrollEnd");function vi(t,e){k_.set(t,e),bs(e,[t])}var Ac=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Zn=[],nr=0,Jh=0;function mu(){for(var t=nr,e=Jh=nr=0;e<t;){var n=Zn[e];Zn[e++]=null;var i=Zn[e];Zn[e++]=null;var a=Zn[e];Zn[e++]=null;var s=Zn[e];if(Zn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&X_(n,a,s)}}function gu(t,e,n,i){Zn[nr++]=t,Zn[nr++]=e,Zn[nr++]=n,Zn[nr++]=i,Jh|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function $h(t,e,n,i){return gu(t,e,n,i),Rc(t)}function Rs(t,e){return gu(t,null,null,e),Rc(t)}function X_(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-kn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function Rc(t){if(50<yl)throw yl=0,Ld=null,Error(ne(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ir={};function Sy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bn(t,e,n,i){return new Sy(t,e,n,i)}function ep(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ji(t,e){var n=t.alternate;return n===null?(n=Bn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function j_(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ic(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")ep(t)&&(r=1);else if(typeof t=="string")r=TE(t,n,Ci.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Jf:return t=Bn(31,n,e,a),t.elementType=Jf,t.lanes=s,t;case Zs:return us(n.children,a,s,e);case u_:r=8,a|=24;break;case Zf:return t=Bn(12,n,e,a|2),t.elementType=Zf,t.lanes=s,t;case Kf:return t=Bn(13,n,e,a),t.elementType=Kf,t.lanes=s,t;case Qf:return t=Bn(19,n,e,a),t.elementType=Qf,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Yi:r=10;break e;case f_:r=9;break e;case Hh:r=11;break e;case Gh:r=14;break e;case va:r=16,i=null;break e}r=29,n=Error(ne(130,t===null?"null":typeof t,"")),i=null}return e=Bn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function us(t,e,n,i){return t=Bn(7,t,i,e),t.lanes=n,t}function ju(t,e,n){return t=Bn(6,t,null,e),t.lanes=n,t}function W_(t){var e=Bn(18,null,null,0);return e.stateNode=t,e}function Wu(t,e,n){return e=Bn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Im=new WeakMap;function ti(t,e){if(typeof t=="object"&&t!==null){var n=Im.get(t);return n!==void 0?n:(e={value:t,source:e,stack:gm(e)},Im.set(t,e),e)}return{value:t,source:e,stack:gm(e)}}var ar=[],sr=0,Cc=null,wl=0,Jn=[],$n=0,ka=null,Ei=1,bi="";function ji(t,e){ar[sr++]=wl,ar[sr++]=Cc,Cc=t,wl=e}function q_(t,e,n){Jn[$n++]=Ei,Jn[$n++]=bi,Jn[$n++]=ka,ka=t;var i=Ei;t=bi;var a=32-kn(i)-1;i&=~(1<<a),n+=1;var s=32-kn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Ei=1<<32-kn(e)+a|n<<a|i,bi=s+t}else Ei=1<<s|n<<a|i,bi=t}function tp(t){t.return!==null&&(ji(t,1),q_(t,1,0))}function np(t){for(;t===Cc;)Cc=ar[--sr],ar[sr]=null,wl=ar[--sr],ar[sr]=null;for(;t===ka;)ka=Jn[--$n],Jn[$n]=null,bi=Jn[--$n],Jn[$n]=null,Ei=Jn[--$n],Jn[$n]=null}function Y_(t,e){Jn[$n++]=Ei,Jn[$n++]=bi,Jn[$n++]=ka,Ei=e.id,bi=e.overflow,ka=t}var rn=null,At=null,nt=!1,Oa=null,ni=!1,dd=Error(ne(519));function Xa(t){var e=Error(ne(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Dl(ti(e,t)),dd}function Fm(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[sn]=t,e[Un]=i,n){case"dialog":Ye("cancel",e),Ye("close",e);break;case"iframe":case"object":case"embed":Ye("load",e);break;case"video":case"audio":for(n=0;n<Ol.length;n++)Ye(Ol[n],e);break;case"source":Ye("error",e);break;case"img":case"image":case"link":Ye("error",e),Ye("load",e);break;case"details":Ye("toggle",e);break;case"input":Ye("invalid",e),b_(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Ye("invalid",e);break;case"textarea":Ye("invalid",e),A_(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Dx(e.textContent,n)?(i.popover!=null&&(Ye("beforetoggle",e),Ye("toggle",e)),i.onScroll!=null&&Ye("scroll",e),i.onScrollEnd!=null&&Ye("scrollend",e),i.onClick!=null&&(e.onclick=Zi),e=!0):e=!1,e||Xa(t,!0)}function zm(t){for(rn=t.return;rn;)switch(rn.tag){case 5:case 31:case 13:ni=!1;return;case 27:case 3:ni=!0;return;default:rn=rn.return}}function Ds(t){if(t!==rn)return!1;if(!nt)return zm(t),nt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Fd(t.type,t.memoizedProps)),n=!n),n&&At&&Xa(t),zm(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));At=bg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));At=bg(t)}else e===27?(e=At,Za(t.type)?(t=Gd,Gd=null,At=t):At=e):At=rn?ri(t.stateNode.nextSibling):null;return!0}function ps(){At=rn=null,nt=!1}function qu(){var t=Oa;return t!==null&&(wn===null?wn=t:wn.push.apply(wn,t),Oa=null),t}function Dl(t){Oa===null?Oa=[t]:Oa.push(t)}var hd=Li(null),Cs=null,Ki=null;function Ma(t,e,n){bt(hd,e._currentValue),e._currentValue=n}function $i(t){t._currentValue=hd.current,tn(hd)}function pd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function md(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var l=s;s=a;for(var o=0;o<e.length;o++)if(l.context===e[o]){s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),pd(s.return,n,t),i||(r=null);break e}s=l.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(ne(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),pd(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Pr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(ne(387));if(r=r.memoizedProps,r!==null){var l=a.type;jn(a.pendingProps.value,r.value)||(t!==null?t.push(l):t=[l])}}else if(a===Mc.current){if(r=a.alternate,r===null)throw Error(ne(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Il):t=[Il])}a=a.return}t!==null&&md(e,t,n,i),e.flags|=262144}function wc(t){for(t=t.firstContext;t!==null;){if(!jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ms(t){Cs=t,Ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ln(t){return Z_(Cs,t)}function go(t,e){return Cs===null&&ms(t),Z_(t,e)}function Z_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Ki===null){if(t===null)throw Error(ne(308));Ki=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ki=Ki.next=e;return n}var My=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},yy=qt.unstable_scheduleCallback,Ey=qt.unstable_NormalPriority,Xt={$$typeof:Yi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ip(){return{controller:new My,data:new Map,refCount:0}}function Zl(t){t.refCount--,t.refCount===0&&yy(Ey,function(){t.controller.abort()})}var pl=null,gd=0,Sr=0,ur=null;function by(t,e){if(pl===null){var n=pl=[];gd=0,Sr=Cp(),ur={status:"pending",value:void 0,then:function(i){n.push(i)}}}return gd++,e.then(Bm,Bm),e}function Bm(){if(--gd===0&&pl!==null){ur!==null&&(ur.status="fulfilled");var t=pl;pl=null,Sr=0,ur=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ty(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var Hm=ze.S;ze.S=function(t,e){cx=Gn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&by(t,e),Hm!==null&&Hm(t,e)};var fs=Li(null);function ap(){var t=fs.current;return t!==null?t:yt.pooledCache}function ac(t,e){e===null?bt(fs,fs.current):bt(fs,e.pool)}function K_(){var t=ap();return t===null?null:{parent:Xt._currentValue,pool:t}}var Ir=Error(ne(460)),sp=Error(ne(474)),_u=Error(ne(542)),Dc={then:function(){}};function Gm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Q_(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Zi,Zi),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,km(t),t;default:if(typeof e.status=="string")e.then(Zi,Zi);else{if(t=yt,t!==null&&100<t.shellSuspendCounter)throw Error(ne(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,km(t),t}throw ds=e,Ir}}function rs(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ds=n,Ir):n}}var ds=null;function Vm(){if(ds===null)throw Error(ne(459));var t=ds;return ds=null,t}function km(t){if(t===Ir||t===_u)throw Error(ne(483))}var fr=null,Nl=0;function _o(t){var e=Nl;return Nl+=1,fr===null&&(fr=[]),Q_(fr,t,e)}function qr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function vo(t,e){throw e.$$typeof===fM?Error(ne(525)):(t=Object.prototype.toString.call(e),Error(ne(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function J_(t){function e(f,g){if(t){var M=f.deletions;M===null?(f.deletions=[g],f.flags|=16):M.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f){for(var g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function a(f,g){return f=Ji(f,g),f.index=0,f.sibling=null,f}function s(f,g,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<g?(f.flags|=67108866,g):M):(f.flags|=67108866,g)):(f.flags|=1048576,g)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function l(f,g,M,y){return g===null||g.tag!==6?(g=ju(M,f.mode,y),g.return=f,g):(g=a(g,M),g.return=f,g)}function o(f,g,M,y){var C=M.type;return C===Zs?d(f,g,M.props.children,y,M.key):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===va&&rs(C)===g.type)?(g=a(g,M.props),qr(g,M),g.return=f,g):(g=ic(M.type,M.key,M.props,null,f.mode,y),qr(g,M),g.return=f,g)}function c(f,g,M,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=Wu(M,f.mode,y),g.return=f,g):(g=a(g,M.children||[]),g.return=f,g)}function d(f,g,M,y,C){return g===null||g.tag!==7?(g=us(M,f.mode,y,C),g.return=f,g):(g=a(g,M),g.return=f,g)}function p(f,g,M){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=ju(""+g,f.mode,M),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case co:return M=ic(g.type,g.key,g.props,null,f.mode,M),qr(M,g),M.return=f,M;case il:return g=Wu(g,f.mode,M),g.return=f,g;case va:return g=rs(g),p(f,g,M)}if(al(g)||Xr(g))return g=us(g,f.mode,M,null),g.return=f,g;if(typeof g.then=="function")return p(f,_o(g),M);if(g.$$typeof===Yi)return p(f,go(f,g),M);vo(f,g)}return null}function u(f,g,M,y){var C=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return C!==null?null:l(f,g,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case co:return M.key===C?o(f,g,M,y):null;case il:return M.key===C?c(f,g,M,y):null;case va:return M=rs(M),u(f,g,M,y)}if(al(M)||Xr(M))return C!==null?null:d(f,g,M,y,null);if(typeof M.then=="function")return u(f,g,_o(M),y);if(M.$$typeof===Yi)return u(f,g,go(f,M),y);vo(f,M)}return null}function h(f,g,M,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(M)||null,l(g,f,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case co:return f=f.get(y.key===null?M:y.key)||null,o(g,f,y,C);case il:return f=f.get(y.key===null?M:y.key)||null,c(g,f,y,C);case va:return y=rs(y),h(f,g,M,y,C)}if(al(y)||Xr(y))return f=f.get(M)||null,d(g,f,y,C,null);if(typeof y.then=="function")return h(f,g,M,_o(y),C);if(y.$$typeof===Yi)return h(f,g,M,go(g,y),C);vo(g,y)}return null}function x(f,g,M,y){for(var C=null,R=null,v=g,b=g=0,w=null;v!==null&&b<M.length;b++){v.index>b?(w=v,v=null):w=v.sibling;var D=u(f,v,M[b],y);if(D===null){v===null&&(v=w);break}t&&v&&D.alternate===null&&e(f,v),g=s(D,g,b),R===null?C=D:R.sibling=D,R=D,v=w}if(b===M.length)return n(f,v),nt&&ji(f,b),C;if(v===null){for(;b<M.length;b++)v=p(f,M[b],y),v!==null&&(g=s(v,g,b),R===null?C=v:R.sibling=v,R=v);return nt&&ji(f,b),C}for(v=i(v);b<M.length;b++)w=h(v,f,b,M[b],y),w!==null&&(t&&w.alternate!==null&&v.delete(w.key===null?b:w.key),g=s(w,g,b),R===null?C=w:R.sibling=w,R=w);return t&&v.forEach(function(I){return e(f,I)}),nt&&ji(f,b),C}function S(f,g,M,y){if(M==null)throw Error(ne(151));for(var C=null,R=null,v=g,b=g=0,w=null,D=M.next();v!==null&&!D.done;b++,D=M.next()){v.index>b?(w=v,v=null):w=v.sibling;var I=u(f,v,D.value,y);if(I===null){v===null&&(v=w);break}t&&v&&I.alternate===null&&e(f,v),g=s(I,g,b),R===null?C=I:R.sibling=I,R=I,v=w}if(D.done)return n(f,v),nt&&ji(f,b),C;if(v===null){for(;!D.done;b++,D=M.next())D=p(f,D.value,y),D!==null&&(g=s(D,g,b),R===null?C=D:R.sibling=D,R=D);return nt&&ji(f,b),C}for(v=i(v);!D.done;b++,D=M.next())D=h(v,f,b,D.value,y),D!==null&&(t&&D.alternate!==null&&v.delete(D.key===null?b:D.key),g=s(D,g,b),R===null?C=D:R.sibling=D,R=D);return t&&v.forEach(function(V){return e(f,V)}),nt&&ji(f,b),C}function _(f,g,M,y){if(typeof M=="object"&&M!==null&&M.type===Zs&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case co:e:{for(var C=M.key;g!==null;){if(g.key===C){if(C=M.type,C===Zs){if(g.tag===7){n(f,g.sibling),y=a(g,M.props.children),y.return=f,f=y;break e}}else if(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===va&&rs(C)===g.type){n(f,g.sibling),y=a(g,M.props),qr(y,M),y.return=f,f=y;break e}n(f,g);break}else e(f,g);g=g.sibling}M.type===Zs?(y=us(M.props.children,f.mode,y,M.key),y.return=f,f=y):(y=ic(M.type,M.key,M.props,null,f.mode,y),qr(y,M),y.return=f,f=y)}return r(f);case il:e:{for(C=M.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(f,g.sibling),y=a(g,M.children||[]),y.return=f,f=y;break e}else{n(f,g);break}else e(f,g);g=g.sibling}y=Wu(M,f.mode,y),y.return=f,f=y}return r(f);case va:return M=rs(M),_(f,g,M,y)}if(al(M))return x(f,g,M,y);if(Xr(M)){if(C=Xr(M),typeof C!="function")throw Error(ne(150));return M=C.call(M),S(f,g,M,y)}if(typeof M.then=="function")return _(f,g,_o(M),y);if(M.$$typeof===Yi)return _(f,g,go(f,M),y);vo(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,g!==null&&g.tag===6?(n(f,g.sibling),y=a(g,M),y.return=f,f=y):(n(f,g),y=ju(M,f.mode,y),y.return=f,f=y),r(f)):n(f,g)}return function(f,g,M,y){try{Nl=0;var C=_(f,g,M,y);return fr=null,C}catch(v){if(v===Ir||v===_u)throw v;var R=Bn(29,v,null,f.mode);return R.lanes=y,R.return=f,R}finally{}}}var gs=J_(!0),$_=J_(!1),xa=!1;function rp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _d(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Pa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ia(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=Rc(t),X_(t,null,n),e}return gu(t,i,e,n),Rc(t)}function ml(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,__(t,n)}}function Yu(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var vd=!1;function gl(){if(vd){var t=ur;if(t!==null)throw t}}function _l(t,e,n,i){vd=!1;var a=t.updateQueue;xa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,c=o.next;o.next=null,r===null?s=c:r.next=c,r=o;var d=t.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==r&&(l===null?d.firstBaseUpdate=c:l.next=c,d.lastBaseUpdate=o))}if(s!==null){var p=a.baseState;r=0,d=c=o=null,l=s;do{var u=l.lane&-536870913,h=u!==l.lane;if(h?($e&u)===u:(i&u)===u){u!==0&&u===Sr&&(vd=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=t,S=l;u=e;var _=n;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){p=x.call(_,p,u);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,u=typeof x=="function"?x.call(_,p,u):x,u==null)break e;p=Ct({},p,u);break e;case 2:xa=!0}}u=l.callback,u!==null&&(t.flags|=64,h&&(t.flags|=8192),h=a.callbacks,h===null?a.callbacks=[u]:h.push(u))}else h={lane:u,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(c=d=h,o=p):d=d.next=h,r|=u;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;h=l,l=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);d===null&&(o=p),a.baseState=o,a.firstBaseUpdate=c,a.lastBaseUpdate=d,s===null&&(a.shared.lanes=0),Wa|=r,t.lanes=r,t.memoizedState=p}}function ev(t,e){if(typeof t!="function")throw Error(ne(191,t));t.call(e)}function tv(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)ev(n[t],e)}var Mr=Li(null),Nc=Li(0);function Xm(t,e){t=la,bt(Nc,t),bt(Mr,e),la=t|e.baseLanes}function xd(){bt(Nc,la),bt(Mr,Mr.current)}function lp(){la=Nc.current,tn(Mr),tn(Nc)}var Wn=Li(null),si=null;function ya(t){var e=t.alternate;bt(zt,zt.current&1),bt(Wn,t),si===null&&(e===null||Mr.current!==null||e.memoizedState!==null)&&(si=t)}function Sd(t){bt(zt,zt.current),bt(Wn,t),si===null&&(si=t)}function nv(t){t.tag===22?(bt(zt,zt.current),bt(Wn,t),si===null&&(si=t)):Ea()}function Ea(){bt(zt,zt.current),bt(Wn,Wn.current)}function zn(t){tn(Wn),si===t&&(si=null),tn(zt)}var zt=Li(0);function Lc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Bd(n)||Hd(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var aa=0,We=null,vt=null,Vt=null,Uc=!1,dr=!1,_s=!1,Oc=0,Ll=0,hr=null,Ay=0;function Pt(){throw Error(ne(321))}function op(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!jn(t[n],e[n]))return!1;return!0}function cp(t,e,n,i,a,s){return aa=s,We=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ze.H=t===null||t.memoizedState===null?Uv:Sp,_s=!1,s=n(i,a),_s=!1,dr&&(s=av(e,n,i,a)),iv(t),s}function iv(t){ze.H=Ul;var e=vt!==null&&vt.next!==null;if(aa=0,Vt=vt=We=null,Uc=!1,Ll=0,hr=null,e)throw Error(ne(300));t===null||jt||(t=t.dependencies,t!==null&&wc(t)&&(jt=!0))}function av(t,e,n,i){We=t;var a=0;do{if(dr&&(hr=null),Ll=0,dr=!1,25<=a)throw Error(ne(301));if(a+=1,Vt=vt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}ze.H=Ov,s=e(n,i)}while(dr);return s}function Ry(){var t=ze.H,e=t.useState()[0];return e=typeof e.then=="function"?Kl(e):e,t=t.useState()[0],(vt!==null?vt.memoizedState:null)!==t&&(We.flags|=1024),e}function up(){var t=Oc!==0;return Oc=0,t}function fp(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function dp(t){if(Uc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Uc=!1}aa=0,Vt=vt=We=null,dr=!1,Ll=Oc=0,hr=null}function Sn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?We.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function Bt(){if(vt===null){var t=We.alternate;t=t!==null?t.memoizedState:null}else t=vt.next;var e=Vt===null?We.memoizedState:Vt.next;if(e!==null)Vt=e,vt=t;else{if(t===null)throw We.alternate===null?Error(ne(467)):Error(ne(310));vt=t,t={memoizedState:vt.memoizedState,baseState:vt.baseState,baseQueue:vt.baseQueue,queue:vt.queue,next:null},Vt===null?We.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Kl(t){var e=Ll;return Ll+=1,hr===null&&(hr=[]),t=Q_(hr,t,e),e=We,(Vt===null?e.memoizedState:Vt.next)===null&&(e=e.alternate,ze.H=e===null||e.memoizedState===null?Uv:Sp),t}function xu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Kl(t);if(t.$$typeof===Yi)return ln(t)}throw Error(ne(438,String(t)))}function hp(t){var e=null,n=We.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=We.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=vu(),We.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=dM;return e.index++,n}function sa(t,e){return typeof e=="function"?e(t):e}function sc(t){var e=Bt();return pp(e,vt,t)}function pp(t,e,n){var i=t.queue;if(i===null)throw Error(ne(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var l=r=null,o=null,c=e,d=!1;do{var p=c.lane&-536870913;if(p!==c.lane?($e&p)===p:(aa&p)===p){var u=c.revertLane;if(u===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Sr&&(d=!0);else if((aa&u)===u){c=c.next,u===Sr&&(d=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=p,r=s):o=o.next=p,We.lanes|=u,Wa|=u;p=c.action,_s&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=u,r=s):o=o.next=u,We.lanes|=p,Wa|=p;c=c.next}while(c!==null&&c!==e);if(o===null?r=s:o.next=l,!jn(s,t.memoizedState)&&(jt=!0,d&&(n=ur,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=o,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Zu(t){var e=Bt(),n=e.queue;if(n===null)throw Error(ne(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);jn(s,e.memoizedState)||(jt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function sv(t,e,n){var i=We,a=Bt(),s=nt;if(s){if(n===void 0)throw Error(ne(407));n=n()}else n=e();var r=!jn((vt||a).memoizedState,n);if(r&&(a.memoizedState=n,jt=!0),a=a.queue,mp(ov.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Vt!==null&&Vt.memoizedState.tag&1){if(i.flags|=2048,yr(9,{destroy:void 0},lv.bind(null,i,a,n,e),null),yt===null)throw Error(ne(349));s||aa&127||rv(i,e,n)}return n}function rv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=We.updateQueue,e===null?(e=vu(),We.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function lv(t,e,n,i){e.value=n,e.getSnapshot=i,cv(e)&&uv(t)}function ov(t,e,n){return n(function(){cv(e)&&uv(t)})}function cv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!jn(t,n)}catch{return!0}}function uv(t){var e=Rs(t,2);e!==null&&Nn(e,t,2)}function Md(t){var e=Sn();if(typeof t=="function"){var n=t;if(t=n(),_s){Aa(!0);try{n()}finally{Aa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e}function fv(t,e,n,i){return t.baseState=n,pp(t,vt,typeof i=="function"?i:sa)}function Cy(t,e,n,i,a){if(Mu(t))throw Error(ne(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};ze.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,dv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function dv(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=ze.T,r={};ze.T=r;try{var l=n(a,i),o=ze.S;o!==null&&o(r,l),jm(t,e,l)}catch(c){yd(t,e,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),ze.T=s}}else try{s=n(a,i),jm(t,e,s)}catch(c){yd(t,e,c)}}function jm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Wm(t,e,i)},function(i){return yd(t,e,i)}):Wm(t,e,n)}function Wm(t,e,n){e.status="fulfilled",e.value=n,hv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,dv(t,n)))}function yd(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,hv(e),e=e.next;while(e!==i)}t.action=null}function hv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function pv(t,e){return e}function qm(t,e){if(nt){var n=yt.formState;if(n!==null){e:{var i=We;if(nt){if(At){t:{for(var a=At,s=ni;a.nodeType!==8;){if(!s){a=null;break t}if(a=ri(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){At=ri(a.nextSibling),i=a.data==="F!";break e}}Xa(i)}i=!1}i&&(e=n[0])}}return n=Sn(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pv,lastRenderedState:e},n.queue=i,n=Dv.bind(null,We,i),i.dispatch=n,i=Md(!1),s=xp.bind(null,We,!1,i.queue),i=Sn(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=Cy.bind(null,We,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function Ym(t){var e=Bt();return mv(e,vt,t)}function mv(t,e,n){if(e=pp(t,e,pv)[0],t=sc(sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Kl(e)}catch(r){throw r===Ir?_u:r}else i=e;e=Bt();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(We.flags|=2048,yr(9,{destroy:void 0},wy.bind(null,a,n),null)),[i,s,t]}function wy(t,e){t.action=e}function Zm(t){var e=Bt(),n=vt;if(n!==null)return mv(e,n,t);Bt(),e=e.memoizedState,n=Bt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function yr(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=We.updateQueue,e===null&&(e=vu(),We.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function gv(){return Bt().memoizedState}function rc(t,e,n,i){var a=Sn();We.flags|=t,a.memoizedState=yr(1|e,{destroy:void 0},n,i===void 0?null:i)}function Su(t,e,n,i){var a=Bt();i=i===void 0?null:i;var s=a.memoizedState.inst;vt!==null&&i!==null&&op(i,vt.memoizedState.deps)?a.memoizedState=yr(e,s,n,i):(We.flags|=t,a.memoizedState=yr(1|e,s,n,i))}function Km(t,e){rc(8390656,8,t,e)}function mp(t,e){Su(2048,8,t,e)}function Dy(t){We.flags|=4;var e=We.updateQueue;if(e===null)e=vu(),We.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function _v(t){var e=Bt().memoizedState;return Dy({ref:e,nextImpl:t}),function(){if(ut&2)throw Error(ne(440));return e.impl.apply(void 0,arguments)}}function vv(t,e){return Su(4,2,t,e)}function xv(t,e){return Su(4,4,t,e)}function Sv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Mv(t,e,n){n=n!=null?n.concat([t]):null,Su(4,4,Sv.bind(null,e,t),n)}function gp(){}function yv(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&op(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Ev(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&op(e,i[1]))return i[0];if(i=t(),_s){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i}function _p(t,e,n){return n===void 0||aa&1073741824&&!($e&261930)?t.memoizedState=e:(t.memoizedState=n,t=fx(),We.lanes|=t,Wa|=t,n)}function bv(t,e,n,i){return jn(n,e)?n:Mr.current!==null?(t=_p(t,n,i),jn(t,e)||(jt=!0),t):!(aa&42)||aa&1073741824&&!($e&261930)?(jt=!0,t.memoizedState=n):(t=fx(),We.lanes|=t,Wa|=t,e)}function Tv(t,e,n,i,a){var s=ft.p;ft.p=s!==0&&8>s?s:8;var r=ze.T,l={};ze.T=l,xp(t,!1,e,n);try{var o=a(),c=ze.S;if(c!==null&&c(l,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var d=Ty(o,i);vl(t,e,d,Xn(t))}else vl(t,e,i,Xn(t))}catch(p){vl(t,e,{then:function(){},status:"rejected",reason:p},Xn())}finally{ft.p=s,r!==null&&l.types!==null&&(r.types=l.types),ze.T=r}}function Ny(){}function Ed(t,e,n,i){if(t.tag!==5)throw Error(ne(476));var a=Av(t).queue;Tv(t,a,e,cs,n===null?Ny:function(){return Rv(t),n(i)})}function Av(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:cs,baseState:cs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:cs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Rv(t){var e=Av(t);e.next===null&&(e=t.alternate.memoizedState),vl(t,e.next.queue,{},Xn())}function vp(){return ln(Il)}function Cv(){return Bt().memoizedState}function wv(){return Bt().memoizedState}function Ly(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Xn();t=Pa(n);var i=Ia(e,t,n);i!==null&&(Nn(i,e,n),ml(i,e,n)),e={cache:ip()},t.payload=e;return}e=e.return}}function Uy(t,e,n){var i=Xn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Mu(t)?Nv(e,n):(n=$h(t,e,n,i),n!==null&&(Nn(n,t,i),Lv(n,e,i)))}function Dv(t,e,n){var i=Xn();vl(t,e,n,i)}function vl(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mu(t))Nv(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,l=s(r,n);if(a.hasEagerState=!0,a.eagerState=l,jn(l,r))return gu(t,e,a,0),yt===null&&mu(),!1}catch{}finally{}if(n=$h(t,e,a,i),n!==null)return Nn(n,t,i),Lv(n,e,i),!0}return!1}function xp(t,e,n,i){if(i={lane:2,revertLane:Cp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Mu(t)){if(e)throw Error(ne(479))}else e=$h(t,n,i,2),e!==null&&Nn(e,t,2)}function Mu(t){var e=t.alternate;return t===We||e!==null&&e===We}function Nv(t,e){dr=Uc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Lv(t,e,n){if(n&4194048){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,__(t,n)}}var Ul={readContext:ln,use:xu,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useLayoutEffect:Pt,useInsertionEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useSyncExternalStore:Pt,useId:Pt,useHostTransitionStatus:Pt,useFormState:Pt,useActionState:Pt,useOptimistic:Pt,useMemoCache:Pt,useCacheRefresh:Pt};Ul.useEffectEvent=Pt;var Uv={readContext:ln,use:xu,useCallback:function(t,e){return Sn().memoizedState=[t,e===void 0?null:e],t},useContext:ln,useEffect:Km,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,rc(4194308,4,Sv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return rc(4194308,4,t,e)},useInsertionEffect:function(t,e){rc(4,2,t,e)},useMemo:function(t,e){var n=Sn();e=e===void 0?null:e;var i=t();if(_s){Aa(!0);try{t()}finally{Aa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=Sn();if(n!==void 0){var a=n(e);if(_s){Aa(!0);try{n(e)}finally{Aa(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=Uy.bind(null,We,t),[i.memoizedState,t]},useRef:function(t){var e=Sn();return t={current:t},e.memoizedState=t},useState:function(t){t=Md(t);var e=t.queue,n=Dv.bind(null,We,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:gp,useDeferredValue:function(t,e){var n=Sn();return _p(n,t,e)},useTransition:function(){var t=Md(!1);return t=Tv.bind(null,We,t.queue,!0,!1),Sn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=We,a=Sn();if(nt){if(n===void 0)throw Error(ne(407));n=n()}else{if(n=e(),yt===null)throw Error(ne(349));$e&127||rv(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,Km(ov.bind(null,i,s,t),[t]),i.flags|=2048,yr(9,{destroy:void 0},lv.bind(null,i,s,n,e),null),n},useId:function(){var t=Sn(),e=yt.identifierPrefix;if(nt){var n=bi,i=Ei;n=(i&~(1<<32-kn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Oc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Ay++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:vp,useFormState:qm,useActionState:qm,useOptimistic:function(t){var e=Sn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=xp.bind(null,We,!0,n),n.dispatch=e,[t,e]},useMemoCache:hp,useCacheRefresh:function(){return Sn().memoizedState=Ly.bind(null,We)},useEffectEvent:function(t){var e=Sn(),n={impl:t};return e.memoizedState=n,function(){if(ut&2)throw Error(ne(440));return n.impl.apply(void 0,arguments)}}},Sp={readContext:ln,use:xu,useCallback:yv,useContext:ln,useEffect:mp,useImperativeHandle:Mv,useInsertionEffect:vv,useLayoutEffect:xv,useMemo:Ev,useReducer:sc,useRef:gv,useState:function(){return sc(sa)},useDebugValue:gp,useDeferredValue:function(t,e){var n=Bt();return bv(n,vt.memoizedState,t,e)},useTransition:function(){var t=sc(sa)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Kl(t),e]},useSyncExternalStore:sv,useId:Cv,useHostTransitionStatus:vp,useFormState:Ym,useActionState:Ym,useOptimistic:function(t,e){var n=Bt();return fv(n,vt,t,e)},useMemoCache:hp,useCacheRefresh:wv};Sp.useEffectEvent=_v;var Ov={readContext:ln,use:xu,useCallback:yv,useContext:ln,useEffect:mp,useImperativeHandle:Mv,useInsertionEffect:vv,useLayoutEffect:xv,useMemo:Ev,useReducer:Zu,useRef:gv,useState:function(){return Zu(sa)},useDebugValue:gp,useDeferredValue:function(t,e){var n=Bt();return vt===null?_p(n,t,e):bv(n,vt.memoizedState,t,e)},useTransition:function(){var t=Zu(sa)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Kl(t),e]},useSyncExternalStore:sv,useId:Cv,useHostTransitionStatus:vp,useFormState:Zm,useActionState:Zm,useOptimistic:function(t,e){var n=Bt();return vt!==null?fv(n,vt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:hp,useCacheRefresh:wv};Ov.useEffectEvent=_v;function Ku(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var bd={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Xn(),a=Pa(i);a.payload=e,n!=null&&(a.callback=n),e=Ia(t,a,i),e!==null&&(Nn(e,t,i),ml(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Xn(),a=Pa(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Ia(t,a,i),e!==null&&(Nn(e,t,i),ml(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Xn(),i=Pa(n);i.tag=2,e!=null&&(i.callback=e),e=Ia(t,i,n),e!==null&&(Nn(e,t,n),ml(e,t,n))}};function Qm(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!Cl(n,i)||!Cl(a,s):!0}function Jm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&bd.enqueueReplaceState(e,e.state,null)}function vs(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ct({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function Pv(t){Ac(t)}function Iv(t){console.error(t)}function Fv(t){Ac(t)}function Pc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function $m(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Td(t,e,n){return n=Pa(n),n.tag=3,n.payload={element:null},n.callback=function(){Pc(t,e)},n}function zv(t){return t=Pa(t),t.tag=3,t}function Bv(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){$m(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){$m(e,n,i),typeof a!="function"&&(Fa===null?Fa=new Set([this]):Fa.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Oy(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Pr(e,n,a,!0),n=Wn.current,n!==null){switch(n.tag){case 31:case 13:return si===null?Hc():n.alternate===null&&It===0&&(It=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Dc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),of(t,i,a)),!1;case 22:return n.flags|=65536,i===Dc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),of(t,i,a)),!1}throw Error(ne(435,n.tag))}return of(t,i,a),Hc(),!1}if(nt)return e=Wn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==dd&&(t=Error(ne(422),{cause:i}),Dl(ti(t,n)))):(i!==dd&&(e=Error(ne(423),{cause:i}),Dl(ti(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=ti(i,n),a=Td(t.stateNode,i,a),Yu(t,a),It!==4&&(It=2)),!1;var s=Error(ne(520),{cause:i});if(s=ti(s,n),Ml===null?Ml=[s]:Ml.push(s),It!==4&&(It=2),e===null)return!0;i=ti(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Td(n.stateNode,i,t),Yu(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Fa===null||!Fa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=zv(a),Bv(a,t,n,i),Yu(n,a),!1}n=n.return}while(n!==null);return!1}var Mp=Error(ne(461)),jt=!1;function an(t,e,n,i){e.child=t===null?$_(e,null,n,i):gs(e,t.child,n,i)}function eg(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}else r=i;return ms(e),i=cp(t,e,n,r,s,a),l=up(),t!==null&&!jt?(fp(t,e,a),ra(t,e,a)):(nt&&l&&tp(e),e.flags|=1,an(t,e,i,a),e.child)}function tg(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!ep(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,Hv(t,e,s,i,a)):(t=ic(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!yp(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Cl,n(r,i)&&t.ref===e.ref)return ra(t,e,a)}return e.flags|=1,t=Ji(s,i),t.ref=e.ref,t.return=e,e.child=t}function Hv(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(Cl(s,i)&&t.ref===e.ref)if(jt=!1,e.pendingProps=i=s,yp(t,a))t.flags&131072&&(jt=!0);else return e.lanes=t.lanes,ra(t,e,a)}return Ad(t,e,n,i,a)}function Gv(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return ng(t,e,s,n,i)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ac(e,s!==null?s.cachePool:null),s!==null?Xm(e,s):xd(),nv(e);else return i=e.lanes=536870912,ng(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(ac(e,s.cachePool),Xm(e,s),Ea(),e.memoizedState=null):(t!==null&&ac(e,null),xd(),Ea());return an(t,e,a,n),e.child}function rl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function ng(t,e,n,i,a){var s=ap();return s=s===null?null:{parent:Xt._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&ac(e,null),xd(),nv(e),t!==null&&Pr(t,e,i,!0),e.childLanes=a,null}function lc(t,e){return e=Ic({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function ig(t,e,n){return gs(e,t.child,null,n),t=lc(e,e.pendingProps),t.flags|=2,zn(e),e.memoizedState=null,t}function Py(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(nt){if(i.mode==="hidden")return t=lc(e,i),e.lanes=536870912,rl(null,t);if(Sd(e),(t=At)?(t=Ux(t,ni),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},n=W_(t),n.return=e,e.child=n,rn=e,At=null)):t=null,t===null)throw Xa(e);return e.lanes=536870912,null}return lc(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Sd(e),a)if(e.flags&256)e.flags&=-257,e=ig(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ne(558));else if(jt||Pr(t,e,n,!1),a=(n&t.childLanes)!==0,jt||a){if(i=yt,i!==null&&(r=v_(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,Rs(t,r),Nn(i,t,r),Mp;Hc(),e=ig(t,e,n)}else t=s.treeContext,At=ri(r.nextSibling),rn=e,nt=!0,Oa=null,ni=!1,t!==null&&Y_(e,t),e=lc(e,i),e.flags|=4096;return e}return t=Ji(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function oc(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ne(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Ad(t,e,n,i,a){return ms(e),n=cp(t,e,n,i,void 0,a),i=up(),t!==null&&!jt?(fp(t,e,a),ra(t,e,a)):(nt&&i&&tp(e),e.flags|=1,an(t,e,n,a),e.child)}function ag(t,e,n,i,a,s){return ms(e),e.updateQueue=null,n=av(e,i,n,a),iv(t),i=up(),t!==null&&!jt?(fp(t,e,s),ra(t,e,s)):(nt&&i&&tp(e),e.flags|=1,an(t,e,n,s),e.child)}function sg(t,e,n,i,a){if(ms(e),e.stateNode===null){var s=ir,r=n.contextType;typeof r=="object"&&r!==null&&(s=ln(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=bd,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},rp(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?ln(r):ir,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Ku(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&bd.enqueueReplaceState(s,s.state,null),_l(e,i,s,a),gl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var l=e.memoizedProps,o=vs(n,l);s.props=o;var c=s.context,d=n.contextType;r=ir,typeof d=="object"&&d!==null&&(r=ln(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l||c!==r)&&Jm(e,s,i,r),xa=!1;var u=e.memoizedState;s.state=u,_l(e,i,s,a),gl(),c=e.memoizedState,l||u!==c||xa?(typeof p=="function"&&(Ku(e,n,p,i),c=e.memoizedState),(o=xa||Qm(e,n,o,i,u,c,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,_d(t,e),r=e.memoizedProps,d=vs(n,r),s.props=d,p=e.pendingProps,u=s.context,c=n.contextType,o=ir,typeof c=="object"&&c!==null&&(o=ln(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||u!==o)&&Jm(e,s,i,o),xa=!1,u=e.memoizedState,s.state=u,_l(e,i,s,a),gl();var h=e.memoizedState;r!==p||u!==h||xa||t!==null&&t.dependencies!==null&&wc(t.dependencies)?(typeof l=="function"&&(Ku(e,n,l,i),h=e.memoizedState),(d=xa||Qm(e,n,d,i,u,h,o)||t!==null&&t.dependencies!==null&&wc(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,h,o),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,h,o)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),s.props=i,s.state=h,s.context=o,i=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,oc(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=gs(e,t.child,null,a),e.child=gs(e,null,n,a)):an(t,e,n,a),e.memoizedState=s.state,t=e.child):t=ra(t,e,a),t}function rg(t,e,n,i){return ps(),e.flags|=256,an(t,e,n,i),e.child}var Qu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ju(t){return{baseLanes:t,cachePool:K_()}}function $u(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Hn),t}function Vv(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(zt.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(nt){if(a?ya(e):Ea(),(t=At)?(t=Ux(t,ni),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},n=W_(t),n.return=e,e.child=n,rn=e,At=null)):t=null,t===null)throw Xa(e);return Hd(t)?e.lanes=32:e.lanes=536870912,null}var l=i.children;return i=i.fallback,a?(Ea(),a=e.mode,l=Ic({mode:"hidden",children:l},a),i=us(i,a,n,null),l.return=e,i.return=e,l.sibling=i,e.child=l,i=e.child,i.memoizedState=Ju(n),i.childLanes=$u(t,r,n),e.memoizedState=Qu,rl(null,i)):(ya(e),Rd(e,l))}var o=t.memoizedState;if(o!==null&&(l=o.dehydrated,l!==null)){if(s)e.flags&256?(ya(e),e.flags&=-257,e=ef(t,e,n)):e.memoizedState!==null?(Ea(),e.child=t.child,e.flags|=128,e=null):(Ea(),l=i.fallback,a=e.mode,i=Ic({mode:"visible",children:i.children},a),l=us(l,a,n,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,gs(e,t.child,null,n),i=e.child,i.memoizedState=Ju(n),i.childLanes=$u(t,r,n),e.memoizedState=Qu,e=rl(null,i));else if(ya(e),Hd(l)){if(r=l.nextSibling&&l.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ne(419)),i.stack="",i.digest=r,Dl({value:i,source:null,stack:null}),e=ef(t,e,n)}else if(jt||Pr(t,e,n,!1),r=(n&t.childLanes)!==0,jt||r){if(r=yt,r!==null&&(i=v_(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Rs(t,i),Nn(r,t,i),Mp;Bd(l)||Hc(),e=ef(t,e,n)}else Bd(l)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,At=ri(l.nextSibling),rn=e,nt=!0,Oa=null,ni=!1,t!==null&&Y_(e,t),e=Rd(e,i.children),e.flags|=4096);return e}return a?(Ea(),l=i.fallback,a=e.mode,o=t.child,c=o.sibling,i=Ji(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&65011712,c!==null?l=Ji(c,l):(l=us(l,a,n,null),l.flags|=2),l.return=e,i.return=e,i.sibling=l,e.child=i,rl(null,i),i=e.child,l=t.child.memoizedState,l===null?l=Ju(n):(a=l.cachePool,a!==null?(o=Xt._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=K_(),l={baseLanes:l.baseLanes|n,cachePool:a}),i.memoizedState=l,i.childLanes=$u(t,r,n),e.memoizedState=Qu,rl(t.child,i)):(ya(e),n=t.child,t=n.sibling,n=Ji(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function Rd(t,e){return e=Ic({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ic(t,e){return t=Bn(22,t,null,e),t.lanes=0,t}function ef(t,e,n){return gs(e,t.child,null,n),t=Rd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function lg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),pd(t.return,e,n)}function tf(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function kv(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=zt.current,l=(r&2)!==0;if(l?(r=r&1|2,e.flags|=128):r&=1,bt(zt,r),an(t,e,i,n),i=nt?wl:0,!l&&t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&lg(t,n,e);else if(t.tag===19)lg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&Lc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),tf(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&Lc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}tf(e,!0,n,null,s,i);break;case"together":tf(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function ra(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Wa|=e.lanes,!(n&e.childLanes))if(t!==null){if(Pr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ne(153));if(e.child!==null){for(t=e.child,n=Ji(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ji(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function yp(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&wc(t)))}function Iy(t,e,n){switch(e.tag){case 3:yc(e,e.stateNode.containerInfo),Ma(e,Xt,t.memoizedState.cache),ps();break;case 27:case 5:td(e);break;case 4:yc(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Sd(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(ya(e),e.flags|=128,null):n&e.child.childLanes?Vv(t,e,n):(ya(e),t=ra(t,e,n),t!==null?t.sibling:null);ya(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Pr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return kv(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),bt(zt,zt.current),i)break;return null;case 22:return e.lanes=0,Gv(t,e,n,e.pendingProps);case 24:Ma(e,Xt,t.memoizedState.cache)}return ra(t,e,n)}function Xv(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)jt=!0;else{if(!yp(t,n)&&!(e.flags&128))return jt=!1,Iy(t,e,n);jt=!!(t.flags&131072)}else jt=!1,nt&&e.flags&1048576&&q_(e,wl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=rs(e.elementType),e.type=t,typeof t=="function")ep(t)?(i=vs(t,i),e.tag=1,e=sg(null,e,t,i,n)):(e.tag=0,e=Ad(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Hh){e.tag=11,e=eg(null,e,t,i,n);break e}else if(a===Gh){e.tag=14,e=tg(null,e,t,i,n);break e}}throw e=$f(t)||t,Error(ne(306,e,""))}}return e;case 0:return Ad(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=vs(i,e.pendingProps),sg(t,e,i,a,n);case 3:e:{if(yc(e,e.stateNode.containerInfo),t===null)throw Error(ne(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,_d(t,e),_l(e,i,null,n);var r=e.memoizedState;if(i=r.cache,Ma(e,Xt,i),i!==s.cache&&md(e,[Xt],n,!0),gl(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=rg(t,e,i,n);break e}else if(i!==a){a=ti(Error(ne(424)),e),Dl(a),e=rg(t,e,i,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(At=ri(t.firstChild),rn=e,nt=!0,Oa=null,ni=!0,n=$_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ps(),i===a){e=ra(t,e,n);break e}an(t,e,i,n)}e=e.child}return e;case 26:return oc(t,e),t===null?(n=Rg(e.type,null,e.pendingProps,null))?e.memoizedState=n:nt||(n=e.type,t=e.pendingProps,i=Xc(Ua.current).createElement(n),i[sn]=e,i[Un]=t,cn(i,n,t),en(i),e.stateNode=i):e.memoizedState=Rg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return td(e),t===null&&nt&&(i=e.stateNode=Ox(e.type,e.pendingProps,Ua.current),rn=e,ni=!0,a=At,Za(e.type)?(Gd=a,At=ri(i.firstChild)):At=a),an(t,e,e.pendingProps.children,n),oc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&nt&&((a=i=At)&&(i=dE(i,e.type,e.pendingProps,ni),i!==null?(e.stateNode=i,rn=e,At=ri(i.firstChild),ni=!1,a=!0):a=!1),a||Xa(e)),td(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,Fd(a,s)?i=null:r!==null&&Fd(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=cp(t,e,Ry,null,null,n),Il._currentValue=a),oc(t,e),an(t,e,i,n),e.child;case 6:return t===null&&nt&&((t=n=At)&&(n=hE(n,e.pendingProps,ni),n!==null?(e.stateNode=n,rn=e,At=null,t=!0):t=!1),t||Xa(e)),null;case 13:return Vv(t,e,n);case 4:return yc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=gs(e,null,i,n):an(t,e,i,n),e.child;case 11:return eg(t,e,e.type,e.pendingProps,n);case 7:return an(t,e,e.pendingProps,n),e.child;case 8:return an(t,e,e.pendingProps.children,n),e.child;case 12:return an(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,Ma(e,e.type,i.value),an(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,ms(e),a=ln(a),i=i(a),e.flags|=1,an(t,e,i,n),e.child;case 14:return tg(t,e,e.type,e.pendingProps,n);case 15:return Hv(t,e,e.type,e.pendingProps,n);case 19:return kv(t,e,n);case 31:return Py(t,e,n);case 22:return Gv(t,e,n,e.pendingProps);case 24:return ms(e),i=ln(Xt),t===null?(a=ap(),a===null&&(a=yt,s=ip(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},rp(e),Ma(e,Xt,a)):(t.lanes&n&&(_d(t,e),_l(e,null,null,n),gl()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),Ma(e,Xt,i)):(i=s.cache,Ma(e,Xt,i),i!==a.cache&&md(e,[Xt],n,!0))),an(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(ne(156,e.tag))}function Ii(t){t.flags|=4}function nf(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(px())t.flags|=8192;else throw ds=Dc,sp}else t.flags&=-16777217}function og(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!Fx(e))if(px())t.flags|=8192;else throw ds=Dc,sp}function xo(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?m_():536870912,t.lanes|=e,Er|=e)}function Yr(t,e){if(!nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Tt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Fy(t,e,n){var i=e.pendingProps;switch(np(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(e),null;case 1:return Tt(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),$i(Xt),_r(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ds(e)?Ii(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,qu())),Tt(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Ii(e),s!==null?(Tt(e),og(e,s)):(Tt(e),nf(e,a,null,i,n))):s?s!==t.memoizedState?(Ii(e),Tt(e),og(e,s)):(Tt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Ii(e),Tt(e),nf(e,a,t,i,n)),null;case 27:if(Ec(e),n=Ua.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return Tt(e),null}t=Ci.current,Ds(e)?Fm(e):(t=Ox(a,i,n),e.stateNode=t,Ii(e))}return Tt(e),null;case 5:if(Ec(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return Tt(e),null}if(s=Ci.current,Ds(e))Fm(e);else{var r=Xc(Ua.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[sn]=e,s[Un]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(cn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ii(e)}}return Tt(e),nf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ii(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ne(166));if(t=Ua.current,Ds(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=rn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[sn]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Dx(t.nodeValue,n)),t||Xa(e,!0)}else t=Xc(t).createTextNode(i),t[sn]=e,e.stateNode=t}return Tt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Ds(e),n!==null){if(t===null){if(!i)throw Error(ne(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(557));t[sn]=e}else ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tt(e),t=!1}else n=qu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(zn(e),e):(zn(e),null);if(e.flags&128)throw Error(ne(558))}return Tt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Ds(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(ne(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ne(317));a[sn]=e}else ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tt(e),a=!1}else a=qu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(zn(e),e):(zn(e),null)}return zn(e),e.flags&128?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),xo(e,e.updateQueue),Tt(e),null);case 4:return _r(),t===null&&wp(e.stateNode.containerInfo),Tt(e),null;case 10:return $i(e.type),Tt(e),null;case 19:if(tn(zt),i=e.memoizedState,i===null)return Tt(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)Yr(i,!1);else{if(It!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Lc(t),s!==null){for(e.flags|=128,Yr(i,!1),t=s.updateQueue,e.updateQueue=t,xo(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)j_(n,t),n=n.sibling;return bt(zt,zt.current&1|2),nt&&ji(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Gn()>zc&&(e.flags|=128,a=!0,Yr(i,!1),e.lanes=4194304)}else{if(!a)if(t=Lc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,xo(e,t),Yr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!nt)return Tt(e),null}else 2*Gn()-i.renderingStartTime>zc&&n!==536870912&&(e.flags|=128,a=!0,Yr(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Gn(),t.sibling=null,n=zt.current,bt(zt,a?n&1|2:n&1),nt&&ji(e,i.treeForkCount),t):(Tt(e),null);case 22:case 23:return zn(e),lp(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(Tt(e),e.subtreeFlags&6&&(e.flags|=8192)):Tt(e),n=e.updateQueue,n!==null&&xo(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&tn(fs),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),$i(Xt),Tt(e),null;case 25:return null;case 30:return null}throw Error(ne(156,e.tag))}function zy(t,e){switch(np(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return $i(Xt),_r(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ec(e),null;case 31:if(e.memoizedState!==null){if(zn(e),e.alternate===null)throw Error(ne(340));ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(zn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ne(340));ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return tn(zt),null;case 4:return _r(),null;case 10:return $i(e.type),null;case 22:case 23:return zn(e),lp(),t!==null&&tn(fs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return $i(Xt),null;case 25:return null;default:return null}}function jv(t,e){switch(np(e),e.tag){case 3:$i(Xt),_r();break;case 26:case 27:case 5:Ec(e);break;case 4:_r();break;case 31:e.memoizedState!==null&&zn(e);break;case 13:zn(e);break;case 19:tn(zt);break;case 10:$i(e.type);break;case 22:case 23:zn(e),lp(),t!==null&&tn(fs);break;case 24:$i(Xt)}}function Ql(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(l){mt(e,e.return,l)}}function ja(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,l=r.destroy;if(l!==void 0){r.destroy=void 0,a=e;var o=n,c=l;try{c()}catch(d){mt(a,o,d)}}}i=i.next}while(i!==s)}}catch(d){mt(e,e.return,d)}}function Wv(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{tv(e,n)}catch(i){mt(t,t.return,i)}}}function qv(t,e,n){n.props=vs(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){mt(t,e,i)}}function xl(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){mt(t,e,a)}}function Ti(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){mt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){mt(t,e,a)}else n.current=null}function Yv(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){mt(t,t.return,a)}}function af(t,e,n){try{var i=t.stateNode;rE(i,t.type,n,e),i[Un]=e}catch(a){mt(t,t.return,a)}}function Zv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function sf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Zv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Cd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Zi));else if(i!==4&&(i===27&&Za(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Cd(t,e,n),t=t.sibling;t!==null;)Cd(t,e,n),t=t.sibling}function Fc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&Za(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Fc(t,e,n),t=t.sibling;t!==null;)Fc(t,e,n),t=t.sibling}function Kv(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);cn(e,i,n),e[sn]=t,e[Un]=n}catch(s){mt(t,t.return,s)}}var Wi=!1,kt=!1,rf=!1,cg=typeof WeakSet=="function"?WeakSet:Set,$t=null;function By(t,e){if(t=t.containerInfo,Pd=Yc,t=F_(t),Qh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,l=-1,o=-1,c=0,d=0,p=t,u=null;t:for(;;){for(var h;p!==n||a!==0&&p.nodeType!==3||(l=r+a),p!==s||i!==0&&p.nodeType!==3||(o=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)u=p,p=h;for(;;){if(p===t)break t;if(u===n&&++c===a&&(l=r),u===s&&++d===i&&(o=r),(h=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=h}n=l===-1||o===-1?null:{start:l,end:o}}else n=null}n=n||{start:0,end:0}}else n=null;for(Id={focusedElem:t,selectionRange:n},Yc=!1,$t=e;$t!==null;)if(e=$t,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,$t=t;else for(;$t!==null;){switch(e=$t,s=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=vs(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){mt(n,n.return,S)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)zd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":zd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(ne(163))}if(t=e.sibling,t!==null){t.return=e.return,$t=t;break}$t=e.return}}function Qv(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:zi(t,n),i&4&&Ql(5,n);break;case 1:if(zi(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){mt(n,n.return,r)}else{var a=vs(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){mt(n,n.return,r)}}i&64&&Wv(n),i&512&&xl(n,n.return);break;case 3:if(zi(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{tv(t,e)}catch(r){mt(n,n.return,r)}}break;case 27:e===null&&i&4&&Kv(n);case 26:case 5:zi(t,n),e===null&&i&4&&Yv(n),i&512&&xl(n,n.return);break;case 12:zi(t,n);break;case 31:zi(t,n),i&4&&ex(t,n);break;case 13:zi(t,n),i&4&&tx(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=Yy.bind(null,n),pE(t,n))));break;case 22:if(i=n.memoizedState!==null||Wi,!i){e=e!==null&&e.memoizedState!==null||kt,a=Wi;var s=kt;Wi=i,(kt=e)&&!s?Xi(t,n,(n.subtreeFlags&8772)!==0):zi(t,n),Wi=a,kt=s}break;case 30:break;default:zi(t,n)}}function Jv(t){var e=t.alternate;e!==null&&(t.alternate=null,Jv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&jh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Nt=null,Cn=!1;function Fi(t,e,n){for(n=n.child;n!==null;)$v(t,e,n),n=n.sibling}function $v(t,e,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Xl,n)}catch{}switch(n.tag){case 26:kt||Ti(n,e),Fi(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:kt||Ti(n,e);var i=Nt,a=Cn;Za(n.type)&&(Nt=n.stateNode,Cn=!1),Fi(t,e,n),El(n.stateNode),Nt=i,Cn=a;break;case 5:kt||Ti(n,e);case 6:if(i=Nt,a=Cn,Nt=null,Fi(t,e,n),Nt=i,Cn=a,Nt!==null)if(Cn)try{(Nt.nodeType===9?Nt.body:Nt.nodeName==="HTML"?Nt.ownerDocument.body:Nt).removeChild(n.stateNode)}catch(s){mt(n,e,s)}else try{Nt.removeChild(n.stateNode)}catch(s){mt(n,e,s)}break;case 18:Nt!==null&&(Cn?(t=Nt,yg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Rr(t)):yg(Nt,n.stateNode));break;case 4:i=Nt,a=Cn,Nt=n.stateNode.containerInfo,Cn=!0,Fi(t,e,n),Nt=i,Cn=a;break;case 0:case 11:case 14:case 15:ja(2,n,e),kt||ja(4,n,e),Fi(t,e,n);break;case 1:kt||(Ti(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&qv(n,e,i)),Fi(t,e,n);break;case 21:Fi(t,e,n);break;case 22:kt=(i=kt)||n.memoizedState!==null,Fi(t,e,n),kt=i;break;default:Fi(t,e,n)}}function ex(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Rr(t)}catch(n){mt(e,e.return,n)}}}function tx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Rr(t)}catch(n){mt(e,e.return,n)}}function Hy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new cg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new cg),e;default:throw Error(ne(435,t.tag))}}function So(t,e){var n=Hy(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=Zy.bind(null,t,i);i.then(a,a)}})}function An(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,l=r;e:for(;l!==null;){switch(l.tag){case 27:if(Za(l.type)){Nt=l.stateNode,Cn=!1;break e}break;case 5:Nt=l.stateNode,Cn=!1;break e;case 3:case 4:Nt=l.stateNode.containerInfo,Cn=!0;break e}l=l.return}if(Nt===null)throw Error(ne(160));$v(s,r,a),Nt=null,Cn=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)nx(e,t),e=e.sibling}var hi=null;function nx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:An(e,t),Rn(t),i&4&&(ja(3,t,t.return),Ql(3,t),ja(5,t,t.return));break;case 1:An(e,t),Rn(t),i&512&&(kt||n===null||Ti(n,n.return)),i&64&&Wi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=hi;if(An(e,t),Rn(t),i&512&&(kt||n===null||Ti(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[ql]||s[sn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),cn(s,i,n),s[sn]=t,en(s),i=s;break e;case"link":var r=wg("link","href",a).get(i+(n.href||""));if(r){for(var l=0;l<r.length;l++)if(s=r[l],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}s=a.createElement(i),cn(s,i,n),a.head.appendChild(s);break;case"meta":if(r=wg("meta","content",a).get(i+(n.content||""))){for(l=0;l<r.length;l++)if(s=r[l],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}s=a.createElement(i),cn(s,i,n),a.head.appendChild(s);break;default:throw Error(ne(468,i))}s[sn]=t,en(s),i=s}t.stateNode=i}else Dg(a,t.type,t.stateNode);else t.stateNode=Cg(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Dg(a,t.type,t.stateNode):Cg(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&af(t,t.memoizedProps,n.memoizedProps)}break;case 27:An(e,t),Rn(t),i&512&&(kt||n===null||Ti(n,n.return)),n!==null&&i&4&&af(t,t.memoizedProps,n.memoizedProps);break;case 5:if(An(e,t),Rn(t),i&512&&(kt||n===null||Ti(n,n.return)),t.flags&32){a=t.stateNode;try{xr(a,"")}catch(x){mt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,af(t,a,n!==null?n.memoizedProps:a)),i&1024&&(rf=!0);break;case 6:if(An(e,t),Rn(t),i&4){if(t.stateNode===null)throw Error(ne(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){mt(t,t.return,x)}}break;case 3:if(fc=null,a=hi,hi=jc(e.containerInfo),An(e,t),hi=a,Rn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Rr(e.containerInfo)}catch(x){mt(t,t.return,x)}rf&&(rf=!1,ix(t));break;case 4:i=hi,hi=jc(t.stateNode.containerInfo),An(e,t),Rn(t),hi=i;break;case 12:An(e,t),Rn(t);break;case 31:An(e,t),Rn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,So(t,i)));break;case 13:An(e,t),Rn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(yu=Gn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,So(t,i)));break;case 22:a=t.memoizedState!==null;var o=n!==null&&n.memoizedState!==null,c=Wi,d=kt;if(Wi=c||a,kt=d||o,An(e,t),kt=d,Wi=c,Rn(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||o||Wi||kt||ls(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){o=n=e;try{if(s=o.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{l=o.stateNode;var p=o.memoizedProps.style,u=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(x){mt(o,o.return,x)}}}else if(e.tag===6){if(n===null){o=e;try{o.stateNode.nodeValue=a?"":o.memoizedProps}catch(x){mt(o,o.return,x)}}}else if(e.tag===18){if(n===null){o=e;try{var h=o.stateNode;a?Eg(h,!0):Eg(o.stateNode,!1)}catch(x){mt(o,o.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,So(t,n))));break;case 19:An(e,t),Rn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,So(t,i)));break;case 30:break;case 21:break;default:An(e,t),Rn(t)}}function Rn(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(Zv(i)){n=i;break}i=i.return}if(n==null)throw Error(ne(160));switch(n.tag){case 27:var a=n.stateNode,s=sf(t);Fc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(xr(r,""),n.flags&=-33);var l=sf(t);Fc(t,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,c=sf(t);Cd(t,c,o);break;default:throw Error(ne(161))}}catch(d){mt(t,t.return,d)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ix(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;ix(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function zi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Qv(t,e.alternate,e),e=e.sibling}function ls(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ja(4,e,e.return),ls(e);break;case 1:Ti(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&qv(e,e.return,n),ls(e);break;case 27:El(e.stateNode);case 26:case 5:Ti(e,e.return),ls(e);break;case 22:e.memoizedState===null&&ls(e);break;case 30:ls(e);break;default:ls(e)}t=t.sibling}}function Xi(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Xi(a,s,n),Ql(4,s);break;case 1:if(Xi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){mt(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var o=a.shared.hiddenCallbacks;if(o!==null)for(a.shared.hiddenCallbacks=null,a=0;a<o.length;a++)ev(o[a],l)}catch(c){mt(i,i.return,c)}}n&&r&64&&Wv(s),xl(s,s.return);break;case 27:Kv(s);case 26:case 5:Xi(a,s,n),n&&i===null&&r&4&&Yv(s),xl(s,s.return);break;case 12:Xi(a,s,n);break;case 31:Xi(a,s,n),n&&r&4&&ex(a,s);break;case 13:Xi(a,s,n),n&&r&4&&tx(a,s);break;case 22:s.memoizedState===null&&Xi(a,s,n),xl(s,s.return);break;case 30:break;default:Xi(a,s,n)}e=e.sibling}}function Ep(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Zl(n))}function bp(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Zl(t))}function ci(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ax(t,e,n,i),e=e.sibling}function ax(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:ci(t,e,n,i),a&2048&&Ql(9,e);break;case 1:ci(t,e,n,i);break;case 3:ci(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Zl(t)));break;case 12:if(a&2048){ci(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,l=s.onPostCommit;typeof l=="function"&&l(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){mt(e,e.return,o)}}else ci(t,e,n,i);break;case 31:ci(t,e,n,i);break;case 13:ci(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?ci(t,e,n,i):Sl(t,e):s._visibility&2?ci(t,e,n,i):(s._visibility|=2,Ws(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&Ep(r,e);break;case 24:ci(t,e,n,i),a&2048&&bp(e.alternate,e);break;default:ci(t,e,n,i)}}function Ws(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,l=n,o=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ws(s,r,l,o,a),Ql(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?Ws(s,r,l,o,a):Sl(s,r):(d._visibility|=2,Ws(s,r,l,o,a)),a&&c&2048&&Ep(r.alternate,r);break;case 24:Ws(s,r,l,o,a),a&&c&2048&&bp(r.alternate,r);break;default:Ws(s,r,l,o,a)}e=e.sibling}}function Sl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:Sl(n,i),a&2048&&Ep(i.alternate,i);break;case 24:Sl(n,i),a&2048&&bp(i.alternate,i);break;default:Sl(n,i)}e=e.sibling}}var ll=8192;function Ns(t,e,n){if(t.subtreeFlags&ll)for(t=t.child;t!==null;)sx(t,e,n),t=t.sibling}function sx(t,e,n){switch(t.tag){case 26:Ns(t,e,n),t.flags&ll&&t.memoizedState!==null&&AE(n,hi,t.memoizedState,t.memoizedProps);break;case 5:Ns(t,e,n);break;case 3:case 4:var i=hi;hi=jc(t.stateNode.containerInfo),Ns(t,e,n),hi=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=ll,ll=16777216,Ns(t,e,n),ll=i):Ns(t,e,n));break;default:Ns(t,e,n)}}function rx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Zr(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];$t=i,ox(i,t)}rx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lx(t),t=t.sibling}function lx(t){switch(t.tag){case 0:case 11:case 15:Zr(t),t.flags&2048&&ja(9,t,t.return);break;case 3:Zr(t);break;case 12:Zr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,cc(t)):Zr(t);break;default:Zr(t)}}function cc(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];$t=i,ox(i,t)}rx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ja(8,e,e.return),cc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,cc(e));break;default:cc(e)}t=t.sibling}}function ox(t,e){for(;$t!==null;){var n=$t;switch(n.tag){case 0:case 11:case 15:ja(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Zl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,$t=i;else e:for(n=t;$t!==null;){i=$t;var a=i.sibling,s=i.return;if(Jv(i),i===n){$t=null;break e}if(a!==null){a.return=s,$t=a;break e}$t=s}}}var Gy={getCacheForType:function(t){var e=ln(Xt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ln(Xt).controller.signal}},Vy=typeof WeakMap=="function"?WeakMap:Map,ut=0,yt=null,Ze=null,$e=0,pt=0,Fn=null,Ca=!1,Fr=!1,Tp=!1,la=0,It=0,Wa=0,hs=0,Ap=0,Hn=0,Er=0,Ml=null,wn=null,wd=!1,yu=0,cx=0,zc=1/0,Bc=null,Fa=null,Wt=0,za=null,br=null,ea=0,Dd=0,Nd=null,ux=null,yl=0,Ld=null;function Xn(){return ut&2&&$e!==0?$e&-$e:ze.T!==null?Cp():x_()}function fx(){if(Hn===0)if(!($e&536870912)||nt){var t=fo;fo<<=1,!(fo&3932160)&&(fo=262144),Hn=t}else Hn=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Hn}function Nn(t,e,n){(t===yt&&(pt===2||pt===9)||t.cancelPendingCommit!==null)&&(Tr(t,0),wa(t,$e,Hn,!1)),Wl(t,n),(!(ut&2)||t!==yt)&&(t===yt&&(!(ut&2)&&(hs|=n),It===4&&wa(t,$e,Hn,!1)),Ui(t))}function dx(t,e,n){if(ut&6)throw Error(ne(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||jl(t,e),a=i?jy(t,e):lf(t,e,!0),s=i;do{if(a===0){Fr&&!i&&wa(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!ky(n)){a=lf(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var l=t;a=Ml;var o=l.current.memoizedState.isDehydrated;if(o&&(Tr(l,r).flags|=256),r=lf(l,r,!1),r!==2){if(Tp&&!o){l.errorRecoveryDisabledLanes|=s,hs|=s,a=4;break e}s=wn,wn=a,s!==null&&(wn===null?wn=s:wn.push.apply(wn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Tr(t,0),wa(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(ne(345));case 4:if((e&4194048)!==e)break;case 6:wa(i,e,Hn,!Ca);break e;case 2:wn=null;break;case 3:case 5:break;default:throw Error(ne(329))}if((e&62914560)===e&&(a=yu+300-Gn(),10<a)){if(wa(i,e,Hn,!Ca),fu(i,0,!0)!==0)break e;ea=e,i.timeoutHandle=Lx(ug.bind(null,i,n,wn,Bc,wd,e,Hn,hs,Er,Ca,s,"Throttled",-0,0),a);break e}ug(i,n,wn,Bc,wd,e,Hn,hs,Er,Ca,s,null,-0,0)}}break}while(!0);Ui(t)}function ug(t,e,n,i,a,s,r,l,o,c,d,p,u,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},sx(e,s,p);var x=(s&62914560)===s?yu-Gn():(s&4194048)===s?cx-Gn():0;if(x=RE(p,x),x!==null){ea=s,t.cancelPendingCommit=x(dg.bind(null,t,e,s,n,i,a,r,l,o,d,p,null,u,h)),wa(t,s,r,!c);return}}dg(t,e,s,n,i,a,r,l,o)}function ky(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!jn(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function wa(t,e,n,i){e&=~Ap,e&=~hs,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-kn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&g_(t,n,e)}function Eu(){return ut&6?!0:(Jl(0),!1)}function Rp(){if(Ze!==null){if(pt===0)var t=Ze.return;else t=Ze,Ki=Cs=null,dp(t),fr=null,Nl=0,t=Ze;for(;t!==null;)jv(t.alternate,t),t=t.return;Ze=null}}function Tr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,cE(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ea=0,Rp(),yt=t,Ze=n=Ji(t.current,null),$e=e,pt=0,Fn=null,Ca=!1,Fr=jl(t,e),Tp=!1,Er=Hn=Ap=hs=Wa=It=0,wn=Ml=null,wd=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-kn(i),s=1<<a;e|=t[a],i&=~s}return la=e,mu(),n}function hx(t,e){We=null,ze.H=Ul,e===Ir||e===_u?(e=Vm(),pt=3):e===sp?(e=Vm(),pt=4):pt=e===Mp?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Fn=e,Ze===null&&(It=1,Pc(t,ti(e,t.current)))}function px(){var t=Wn.current;return t===null?!0:($e&4194048)===$e?si===null:($e&62914560)===$e||$e&536870912?t===si:!1}function mx(){var t=ze.H;return ze.H=Ul,t===null?Ul:t}function gx(){var t=ze.A;return ze.A=Gy,t}function Hc(){It=4,Ca||($e&4194048)!==$e&&Wn.current!==null||(Fr=!0),!(Wa&134217727)&&!(hs&134217727)||yt===null||wa(yt,$e,Hn,!1)}function lf(t,e,n){var i=ut;ut|=2;var a=mx(),s=gx();(yt!==t||$e!==e)&&(Bc=null,Tr(t,e)),e=!1;var r=It;e:do try{if(pt!==0&&Ze!==null){var l=Ze,o=Fn;switch(pt){case 8:Rp(),r=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(e=!0);var c=pt;if(pt=0,Fn=null,rr(t,l,o,c),n&&Fr){r=0;break e}break;default:c=pt,pt=0,Fn=null,rr(t,l,o,c)}}Xy(),r=It;break}catch(d){hx(t,d)}while(!0);return e&&t.shellSuspendCounter++,Ki=Cs=null,ut=i,ze.H=a,ze.A=s,Ze===null&&(yt=null,$e=0,mu()),r}function Xy(){for(;Ze!==null;)_x(Ze)}function jy(t,e){var n=ut;ut|=2;var i=mx(),a=gx();yt!==t||$e!==e?(Bc=null,zc=Gn()+500,Tr(t,e)):Fr=jl(t,e);e:do try{if(pt!==0&&Ze!==null){e=Ze;var s=Fn;t:switch(pt){case 1:pt=0,Fn=null,rr(t,e,s,1);break;case 2:case 9:if(Gm(s)){pt=0,Fn=null,fg(e);break}e=function(){pt!==2&&pt!==9||yt!==t||(pt=7),Ui(t)},s.then(e,e);break e;case 3:pt=7;break e;case 4:pt=5;break e;case 7:Gm(s)?(pt=0,Fn=null,fg(e)):(pt=0,Fn=null,rr(t,e,s,7));break;case 5:var r=null;switch(Ze.tag){case 26:r=Ze.memoizedState;case 5:case 27:var l=Ze;if(r?Fx(r):l.stateNode.complete){pt=0,Fn=null;var o=l.sibling;if(o!==null)Ze=o;else{var c=l.return;c!==null?(Ze=c,bu(c)):Ze=null}break t}}pt=0,Fn=null,rr(t,e,s,5);break;case 6:pt=0,Fn=null,rr(t,e,s,6);break;case 8:Rp(),It=6;break e;default:throw Error(ne(462))}}Wy();break}catch(d){hx(t,d)}while(!0);return Ki=Cs=null,ze.H=i,ze.A=a,ut=n,Ze!==null?0:(yt=null,$e=0,mu(),It)}function Wy(){for(;Ze!==null&&!mM();)_x(Ze)}function _x(t){var e=Xv(t.alternate,t,la);t.memoizedProps=t.pendingProps,e===null?bu(t):Ze=e}function fg(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=ag(n,e,e.pendingProps,e.type,void 0,$e);break;case 11:e=ag(n,e,e.pendingProps,e.type.render,e.ref,$e);break;case 5:dp(e);default:jv(n,e),e=Ze=j_(e,la),e=Xv(n,e,la)}t.memoizedProps=t.pendingProps,e===null?bu(t):Ze=e}function rr(t,e,n,i){Ki=Cs=null,dp(e),fr=null,Nl=0;var a=e.return;try{if(Oy(t,a,e,n,$e)){It=1,Pc(t,ti(n,t.current)),Ze=null;return}}catch(s){if(a!==null)throw Ze=a,s;It=1,Pc(t,ti(n,t.current)),Ze=null;return}e.flags&32768?(nt||i===1?t=!0:Fr||$e&536870912?t=!1:(Ca=t=!0,(i===2||i===9||i===3||i===6)&&(i=Wn.current,i!==null&&i.tag===13&&(i.flags|=16384))),vx(e,t)):bu(e)}function bu(t){var e=t;do{if(e.flags&32768){vx(e,Ca);return}t=e.return;var n=Fy(e.alternate,e,la);if(n!==null){Ze=n;return}if(e=e.sibling,e!==null){Ze=e;return}Ze=e=t}while(e!==null);It===0&&(It=5)}function vx(t,e){do{var n=zy(t.alternate,t);if(n!==null){n.flags&=32767,Ze=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Ze=t;return}Ze=t=n}while(t!==null);It=6,Ze=null}function dg(t,e,n,i,a,s,r,l,o){t.cancelPendingCommit=null;do Tu();while(Wt!==0);if(ut&6)throw Error(ne(327));if(e!==null){if(e===t.current)throw Error(ne(177));if(s=e.lanes|e.childLanes,s|=Jh,TM(t,n,s,r,l,o),t===yt&&(Ze=yt=null,$e=0),br=e,za=t,ea=n,Dd=s,Nd=a,ux=i,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Ky(bc,function(){return Ex(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=ze.T,ze.T=null,a=ft.p,ft.p=2,r=ut,ut|=4;try{By(t,e,n)}finally{ut=r,ft.p=a,ze.T=i}}Wt=1,xx(),Sx(),Mx()}}function xx(){if(Wt===1){Wt=0;var t=za,e=br,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=ze.T,ze.T=null;var i=ft.p;ft.p=2;var a=ut;ut|=4;try{nx(e,t);var s=Id,r=F_(t.containerInfo),l=s.focusedElem,o=s.selectionRange;if(r!==l&&l&&l.ownerDocument&&I_(l.ownerDocument.documentElement,l)){if(o!==null&&Qh(l)){var c=o.start,d=o.end;if(d===void 0&&(d=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(d,l.value.length);else{var p=l.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var h=u.getSelection(),x=l.textContent.length,S=Math.min(o.start,x),_=o.end===void 0?S:Math.min(o.end,x);!h.extend&&S>_&&(r=_,_=S,S=r);var f=Om(l,S),g=Om(l,_);if(f&&g&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var M=p.createRange();M.setStart(f.node,f.offset),h.removeAllRanges(),S>_?(h.addRange(M),h.extend(g.node,g.offset)):(M.setEnd(g.node,g.offset),h.addRange(M))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Yc=!!Pd,Id=Pd=null}finally{ut=a,ft.p=i,ze.T=n}}t.current=e,Wt=2}}function Sx(){if(Wt===2){Wt=0;var t=za,e=br,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=ze.T,ze.T=null;var i=ft.p;ft.p=2;var a=ut;ut|=4;try{Qv(t,e.alternate,e)}finally{ut=a,ft.p=i,ze.T=n}}Wt=3}}function Mx(){if(Wt===4||Wt===3){Wt=0,gM();var t=za,e=br,n=ea,i=ux;e.subtreeFlags&10256||e.flags&10256?Wt=5:(Wt=0,br=za=null,yx(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(Fa=null),Xh(n),e=e.stateNode,Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Xl,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=ze.T,a=ft.p,ft.p=2,ze.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var l=i[r];s(l.value,{componentStack:l.stack})}}finally{ze.T=e,ft.p=a}}ea&3&&Tu(),Ui(t),a=t.pendingLanes,n&261930&&a&42?t===Ld?yl++:(yl=0,Ld=t):yl=0,Jl(0)}}function yx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Zl(e)))}function Tu(){return xx(),Sx(),Mx(),Ex()}function Ex(){if(Wt!==5)return!1;var t=za,e=Dd;Dd=0;var n=Xh(ea),i=ze.T,a=ft.p;try{ft.p=32>n?32:n,ze.T=null,n=Nd,Nd=null;var s=za,r=ea;if(Wt=0,br=za=null,ea=0,ut&6)throw Error(ne(331));var l=ut;if(ut|=4,lx(s.current),ax(s,s.current,r,n),ut=l,Jl(0,!1),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Xl,s)}catch{}return!0}finally{ft.p=a,ze.T=i,yx(t,e)}}function hg(t,e,n){e=ti(n,e),e=Td(t.stateNode,e,2),t=Ia(t,e,2),t!==null&&(Wl(t,2),Ui(t))}function mt(t,e,n){if(t.tag===3)hg(t,t,n);else for(;e!==null;){if(e.tag===3){hg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fa===null||!Fa.has(i))){t=ti(n,t),n=zv(2),i=Ia(e,n,2),i!==null&&(Bv(n,i,e,t),Wl(i,2),Ui(i));break}}e=e.return}}function of(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Vy;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(Tp=!0,a.add(n),t=qy.bind(null,t,e,n),e.then(t,t))}function qy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,yt===t&&($e&n)===n&&(It===4||It===3&&($e&62914560)===$e&&300>Gn()-yu?!(ut&2)&&Tr(t,0):Ap|=n,Er===$e&&(Er=0)),Ui(t)}function bx(t,e){e===0&&(e=m_()),t=Rs(t,e),t!==null&&(Wl(t,e),Ui(t))}function Yy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),bx(t,n)}function Zy(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(ne(314))}i!==null&&i.delete(e),bx(t,n)}function Ky(t,e){return Vh(t,e)}var Gc=null,qs=null,Ud=!1,Vc=!1,cf=!1,Da=0;function Ui(t){t!==qs&&t.next===null&&(qs===null?Gc=qs=t:qs=qs.next=t),Vc=!0,Ud||(Ud=!0,Jy())}function Jl(t,e){if(!cf&&Vc){cf=!0;do for(var n=!1,i=Gc;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,l=i.pingedLanes;s=(1<<31-kn(42|t)+1)-1,s&=a&~(r&~l),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,pg(i,s))}else s=$e,s=fu(i,i===yt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||jl(i,s)||(n=!0,pg(i,s));i=i.next}while(n);cf=!1}}function Qy(){Tx()}function Tx(){Vc=Ud=!1;var t=0;Da!==0&&oE()&&(t=Da);for(var e=Gn(),n=null,i=Gc;i!==null;){var a=i.next,s=Ax(i,e);s===0?(i.next=null,n===null?Gc=a:n.next=a,a===null&&(qs=n)):(n=i,(t!==0||s&3)&&(Vc=!0)),i=a}Wt!==0&&Wt!==5||Jl(t),Da!==0&&(Da=0)}function Ax(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-kn(s),l=1<<r,o=a[r];o===-1?(!(l&n)||l&i)&&(a[r]=bM(l,e)):o<=e&&(t.expiredLanes|=l),s&=~l}if(e=yt,n=$e,n=fu(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(pt===2||pt===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Iu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||jl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Iu(i),Xh(n)){case 2:case 8:n=h_;break;case 32:n=bc;break;case 268435456:n=p_;break;default:n=bc}return i=Rx.bind(null,t),n=Vh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Iu(i),t.callbackPriority=2,t.callbackNode=null,2}function Rx(t,e){if(Wt!==0&&Wt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Tu()&&t.callbackNode!==n)return null;var i=$e;return i=fu(t,t===yt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(dx(t,i,e),Ax(t,Gn()),t.callbackNode!=null&&t.callbackNode===n?Rx.bind(null,t):null)}function pg(t,e){if(Tu())return null;dx(t,e,!0)}function Jy(){uE(function(){ut&6?Vh(d_,Qy):Tx()})}function Cp(){if(Da===0){var t=Sr;t===0&&(t=uo,uo<<=1,!(uo&261888)&&(uo=256)),Da=t}return Da}function mg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ec(""+t)}function gg(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function $y(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=mg((a[Un]||null).action),r=i.submitter;r&&(e=(e=r[Un]||null)?mg(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var l=new du("action","action",null,i,a);t.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Da!==0){var o=r?gg(a,r):new FormData(a);Ed(n,{pending:!0,data:o,method:a.method,action:s},null,o)}}else typeof s=="function"&&(l.preventDefault(),o=r?gg(a,r):new FormData(a),Ed(n,{pending:!0,data:o,method:a.method,action:s},s,o))},currentTarget:a}]})}}for(var uf=0;uf<fd.length;uf++){var ff=fd[uf],eE=ff.toLowerCase(),tE=ff[0].toUpperCase()+ff.slice(1);vi(eE,"on"+tE)}vi(B_,"onAnimationEnd");vi(H_,"onAnimationIteration");vi(G_,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(_y,"onTransitionRun");vi(vy,"onTransitionStart");vi(xy,"onTransitionCancel");vi(V_,"onTransitionEnd");vr("onMouseEnter",["mouseout","mouseover"]);vr("onMouseLeave",["mouseout","mouseover"]);vr("onPointerEnter",["pointerout","pointerover"]);vr("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ol));function Cx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var l=i[r],o=l.instance,c=l.currentTarget;if(l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(d){Ac(d)}a.currentTarget=null,s=o}else for(r=0;r<i.length;r++){if(l=i[r],o=l.instance,c=l.currentTarget,l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(d){Ac(d)}a.currentTarget=null,s=o}}}}function Ye(t,e){var n=e[id];n===void 0&&(n=e[id]=new Set);var i=t+"__bubble";n.has(i)||(wx(e,t,2,!1),n.add(i))}function df(t,e,n){var i=0;e&&(i|=4),wx(n,t,i,e)}var Mo="_reactListening"+Math.random().toString(36).slice(2);function wp(t){if(!t[Mo]){t[Mo]=!0,S_.forEach(function(n){n!=="selectionchange"&&(nE.has(n)||df(n,!1,t),df(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Mo]||(e[Mo]=!0,df("selectionchange",!1,e))}}function wx(t,e,n,i){switch(Vx(e)){case 2:var a=DE;break;case 8:a=NE;break;default:a=Up}n=a.bind(null,e,n,t),a=void 0,!od||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function hf(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var l=i.stateNode.containerInfo;if(l===a)break;if(r===4)for(r=i.return;r!==null;){var o=r.tag;if((o===3||o===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;l!==null;){if(r=Qs(l),r===null)return;if(o=r.tag,o===5||o===6||o===26||o===27){i=s=r;continue e}l=l.parentNode}}i=i.return}C_(function(){var c=s,d=qh(n),p=[];e:{var u=k_.get(t);if(u!==void 0){var h=du,x=t;switch(t){case"keypress":if(nc(n)===0)break e;case"keydown":case"keyup":h=ZM;break;case"focusin":x="focus",h=Gu;break;case"focusout":x="blur",h=Gu;break;case"beforeblur":case"afterblur":h=Gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=FM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=JM;break;case B_:case H_:case G_:h=HM;break;case V_:h=ey;break;case"scroll":case"scrollend":h=PM;break;case"wheel":h=ny;break;case"copy":case"cut":case"paste":h=VM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Am;break;case"toggle":case"beforetoggle":h=ay}var S=(e&4)!==0,_=!S&&(t==="scroll"||t==="scrollend"),f=S?u!==null?u+"Capture":null:u;S=[];for(var g=c,M;g!==null;){var y=g;if(M=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||M===null||f===null||(y=Al(g,f),y!=null&&S.push(Pl(g,y,M))),_)break;g=g.return}0<S.length&&(u=new h(u,x,null,n,d),p.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",u&&n!==ld&&(x=n.relatedTarget||n.fromElement)&&(Qs(x)||x[Ur]))break e;if((h||u)&&(u=d.window===d?d:(u=d.ownerDocument)?u.defaultView||u.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?Qs(x):null,x!==null&&(_=kl(x),S=x.tag,x!==_||S!==5&&S!==27&&S!==6)&&(x=null)):(h=null,x=c),h!==x)){if(S=bm,y="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(S=Am,y="onPointerLeave",f="onPointerEnter",g="pointer"),_=h==null?u:sl(h),M=x==null?u:sl(x),u=new S(y,g+"leave",h,n,d),u.target=_,u.relatedTarget=M,y=null,Qs(d)===c&&(S=new S(f,g+"enter",x,n,d),S.target=M,S.relatedTarget=_,y=S),_=y,h&&x)t:{for(S=iE,f=h,g=x,M=0,y=f;y;y=S(y))M++;y=0;for(var C=g;C;C=S(C))y++;for(;0<M-y;)f=S(f),M--;for(;0<y-M;)g=S(g),y--;for(;M--;){if(f===g||g!==null&&f===g.alternate){S=f;break t}f=S(f),g=S(g)}S=null}else S=null;h!==null&&_g(p,u,h,S,!1),x!==null&&_!==null&&_g(p,_,x,S,!0)}}e:{if(u=c?sl(c):window,h=u.nodeName&&u.nodeName.toLowerCase(),h==="select"||h==="input"&&u.type==="file")var R=Dm;else if(wm(u))if(O_)R=py;else{R=dy;var v=fy}else h=u.nodeName,!h||h.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Wh(c.elementType)&&(R=Dm):R=hy;if(R&&(R=R(t,c))){U_(p,R,n,d);break e}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&rd(u,"number",u.value)}switch(v=c?sl(c):window,t){case"focusin":(wm(v)||v.contentEditable==="true")&&(er=v,cd=c,hl=null);break;case"focusout":hl=cd=er=null;break;case"mousedown":ud=!0;break;case"contextmenu":case"mouseup":case"dragend":ud=!1,Pm(p,n,d);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":Pm(p,n,d)}var b;if(Kh)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else $s?N_(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(D_&&n.locale!=="ko"&&($s||w!=="onCompositionStart"?w==="onCompositionEnd"&&$s&&(b=w_()):(Ra=d,Yh="value"in Ra?Ra.value:Ra.textContent,$s=!0)),v=kc(c,w),0<v.length&&(w=new Tm(w,t,null,n,d),p.push({event:w,listeners:v}),b?w.data=b:(b=L_(n),b!==null&&(w.data=b)))),(b=ry?ly(t,n):oy(t,n))&&(w=kc(c,"onBeforeInput"),0<w.length&&(v=new Tm("onBeforeInput","beforeinput",null,n,d),p.push({event:v,listeners:w}),v.data=b)),$y(p,t,c,n,d)}Cx(p,e)})}function Pl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function kc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Al(t,n),a!=null&&i.unshift(Pl(t,a,s)),a=Al(t,e),a!=null&&i.push(Pl(t,a,s))),t.tag===3)return i;t=t.return}return[]}function iE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _g(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var l=n,o=l.alternate,c=l.stateNode;if(l=l.tag,o!==null&&o===i)break;l!==5&&l!==26&&l!==27||c===null||(o=c,a?(c=Al(n,s),c!=null&&r.unshift(Pl(n,c,o))):a||(c=Al(n,s),c!=null&&r.push(Pl(n,c,o)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var aE=/\r\n?/g,sE=/\u0000|\uFFFD/g;function vg(t){return(typeof t=="string"?t:""+t).replace(aE,`
`).replace(sE,"")}function Dx(t,e){return e=vg(e),vg(t)===e}function _t(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||xr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&xr(t,""+i);break;case"className":po(t,"class",i);break;case"tabIndex":po(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":po(t,n,i);break;case"style":R_(t,i,s);break;case"data":if(e!=="object"){po(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=ec(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&_t(t,e,"name",a.name,a,null),_t(t,e,"formEncType",a.formEncType,a,null),_t(t,e,"formMethod",a.formMethod,a,null),_t(t,e,"formTarget",a.formTarget,a,null)):(_t(t,e,"encType",a.encType,a,null),_t(t,e,"method",a.method,a,null),_t(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=ec(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Zi);break;case"onScroll":i!=null&&Ye("scroll",t);break;case"onScrollEnd":i!=null&&Ye("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=ec(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":Ye("beforetoggle",t),Ye("toggle",t),$o(t,"popover",i);break;case"xlinkActuate":Pi(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Pi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Pi(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Pi(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Pi(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Pi(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":$o(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=UM.get(n)||n,$o(t,n,i))}}function Od(t,e,n,i,a,s){switch(n){case"style":R_(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"children":typeof i=="string"?xr(t,i):(typeof i=="number"||typeof i=="bigint")&&xr(t,""+i);break;case"onScroll":i!=null&&Ye("scroll",t);break;case"onScrollEnd":i!=null&&Ye("scrollend",t);break;case"onClick":i!=null&&(t.onclick=Zi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!M_.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[Un]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):$o(t,n,i)}}}function cn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ye("error",t),Ye("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:_t(t,e,s,r,n,null)}}a&&_t(t,e,"srcSet",n.srcSet,n,null),i&&_t(t,e,"src",n.src,n,null);return;case"input":Ye("invalid",t);var l=s=r=a=null,o=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var d=n[i];if(d!=null)switch(i){case"name":a=d;break;case"type":r=d;break;case"checked":o=d;break;case"defaultChecked":c=d;break;case"value":s=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(ne(137,e));break;default:_t(t,e,i,d,n,null)}}b_(t,s,l,o,c,r,a,!1);return;case"select":Ye("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":s=l;break;case"defaultValue":r=l;break;case"multiple":i=l;default:_t(t,e,a,l,n,null)}e=s,n=r,t.multiple=!!i,e!=null?or(t,!!i,e,!1):n!=null&&or(t,!!i,n,!0);return;case"textarea":Ye("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":a=l;break;case"children":s=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(ne(91));break;default:_t(t,e,r,l,n,null)}A_(t,i,a,s);return;case"option":for(o in n)if(n.hasOwnProperty(o)&&(i=n[o],i!=null))switch(o){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_t(t,e,o,i,n,null)}return;case"dialog":Ye("beforetoggle",t),Ye("toggle",t),Ye("cancel",t),Ye("close",t);break;case"iframe":case"object":Ye("load",t);break;case"video":case"audio":for(i=0;i<Ol.length;i++)Ye(Ol[i],t);break;case"image":Ye("error",t),Ye("load",t);break;case"details":Ye("toggle",t);break;case"embed":case"source":case"link":Ye("error",t),Ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:_t(t,e,c,i,n,null)}return;default:if(Wh(e)){for(d in n)n.hasOwnProperty(d)&&(i=n[d],i!==void 0&&Od(t,e,d,i,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null&&_t(t,e,l,i,n,null))}function rE(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,l=null,o=null,c=null,d=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":o=p;default:i.hasOwnProperty(h)||_t(t,e,h,null,i,p)}}for(var u in i){var h=i[u];if(p=n[u],i.hasOwnProperty(u)&&(h!=null||p!=null))switch(u){case"type":s=h;break;case"name":a=h;break;case"checked":c=h;break;case"defaultChecked":d=h;break;case"value":r=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ne(137,e));break;default:h!==p&&_t(t,e,u,h,i,p)}}sd(t,r,l,o,c,d,s,a);return;case"select":h=r=l=u=null;for(s in n)if(o=n[s],n.hasOwnProperty(s)&&o!=null)switch(s){case"value":break;case"multiple":h=o;default:i.hasOwnProperty(s)||_t(t,e,s,null,i,o)}for(a in i)if(s=i[a],o=n[a],i.hasOwnProperty(a)&&(s!=null||o!=null))switch(a){case"value":u=s;break;case"defaultValue":l=s;break;case"multiple":r=s;default:s!==o&&_t(t,e,a,s,i,o)}e=l,n=r,i=h,u!=null?or(t,!!n,u,!1):!!i!=!!n&&(e!=null?or(t,!!n,e,!0):or(t,!!n,n?[]:"",!1));return;case"textarea":h=u=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:_t(t,e,l,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":u=a;break;case"defaultValue":h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(ne(91));break;default:a!==s&&_t(t,e,r,a,i,s)}T_(t,u,h);return;case"option":for(var x in n)if(u=n[x],n.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:_t(t,e,x,null,i,u)}for(o in i)if(u=i[o],h=n[o],i.hasOwnProperty(o)&&u!==h&&(u!=null||h!=null))switch(o){case"selected":t.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:_t(t,e,o,u,i,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&_t(t,e,S,null,i,u);for(c in i)if(u=i[c],h=n[c],i.hasOwnProperty(c)&&u!==h&&(u!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ne(137,e));break;default:_t(t,e,c,u,i,h)}return;default:if(Wh(e)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&Od(t,e,_,void 0,i,u);for(d in i)u=i[d],h=n[d],!i.hasOwnProperty(d)||u===h||u===void 0&&h===void 0||Od(t,e,d,u,i,h);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&_t(t,e,f,null,i,u);for(p in i)u=i[p],h=n[p],!i.hasOwnProperty(p)||u===h||u==null&&h==null||_t(t,e,p,u,i,h)}function xg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function lE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,l=a.duration;if(s&&l&&xg(r)){for(r=0,l=a.responseEnd,i+=1;i<n.length;i++){var o=n[i],c=o.startTime;if(c>l)break;var d=o.transferSize,p=o.initiatorType;d&&xg(p)&&(o=o.responseEnd,r+=d*(o<l?1:(l-c)/(o-c)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Pd=null,Id=null;function Xc(t){return t.nodeType===9?t:t.ownerDocument}function Sg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Nx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Fd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pf=null;function oE(){var t=window.event;return t&&t.type==="popstate"?t===pf?!1:(pf=t,!0):(pf=null,!1)}var Lx=typeof setTimeout=="function"?setTimeout:void 0,cE=typeof clearTimeout=="function"?clearTimeout:void 0,Mg=typeof Promise=="function"?Promise:void 0,uE=typeof queueMicrotask=="function"?queueMicrotask:typeof Mg<"u"?function(t){return Mg.resolve(null).then(t).catch(fE)}:Lx;function fE(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function yg(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),Rr(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")El(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,El(n);for(var s=n.firstChild;s;){var r=s.nextSibling,l=s.nodeName;s[ql]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&El(t.ownerDocument.body);n=a}while(n);Rr(e)}function Eg(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function zd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":zd(n),jh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function dE(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[ql])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=ri(t.nextSibling),t===null)break}return null}function hE(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ri(t.nextSibling),t===null))return null;return t}function Ux(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ri(t.nextSibling),t===null))return null;return t}function Bd(t){return t.data==="$?"||t.data==="$~"}function Hd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pE(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function ri(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Gd=null;function bg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return ri(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Tg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Ox(t,e,n){switch(e=Xc(n),t){case"html":if(t=e.documentElement,!t)throw Error(ne(452));return t;case"head":if(t=e.head,!t)throw Error(ne(453));return t;case"body":if(t=e.body,!t)throw Error(ne(454));return t;default:throw Error(ne(451))}}function El(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);jh(t)}var li=new Map,Ag=new Set;function jc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var oa=ft.d;ft.d={f:mE,r:gE,D:_E,C:vE,L:xE,m:SE,X:yE,S:ME,M:EE};function mE(){var t=oa.f(),e=Eu();return t||e}function gE(t){var e=Or(t);e!==null&&e.tag===5&&e.type==="form"?Rv(e):oa.r(t)}var zr=typeof document>"u"?null:document;function Px(t,e,n){var i=zr;if(i&&typeof e=="string"&&e){var a=ei(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Ag.has(a)||(Ag.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),cn(e,"link",t),en(e),i.head.appendChild(e)))}}function _E(t){oa.D(t),Px("dns-prefetch",t,null)}function vE(t,e){oa.C(t,e),Px("preconnect",t,e)}function xE(t,e,n){oa.L(t,e,n);var i=zr;if(i&&t&&e){var a='link[rel="preload"][as="'+ei(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+ei(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+ei(n.imageSizes)+'"]')):a+='[href="'+ei(t)+'"]';var s=a;switch(e){case"style":s=Ar(t);break;case"script":s=Br(t)}li.has(s)||(t=Ct({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),li.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector($l(s))||e==="script"&&i.querySelector(eo(s))||(e=i.createElement("link"),cn(e,"link",t),en(e),i.head.appendChild(e)))}}function SE(t,e){oa.m(t,e);var n=zr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+ei(i)+'"][href="'+ei(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Br(t)}if(!li.has(s)&&(t=Ct({rel:"modulepreload",href:t},e),li.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(eo(s)))return}i=n.createElement("link"),cn(i,"link",t),en(i),n.head.appendChild(i)}}}function ME(t,e,n){oa.S(t,e,n);var i=zr;if(i&&t){var a=lr(i).hoistableStyles,s=Ar(t);e=e||"default";var r=a.get(s);if(!r){var l={loading:0,preload:null};if(r=i.querySelector($l(s)))l.loading=5;else{t=Ct({rel:"stylesheet",href:t,"data-precedence":e},n),(n=li.get(s))&&Dp(t,n);var o=r=i.createElement("link");en(o),cn(o,"link",t),o._p=new Promise(function(c,d){o.onload=c,o.onerror=d}),o.addEventListener("load",function(){l.loading|=1}),o.addEventListener("error",function(){l.loading|=2}),l.loading|=4,uc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:l},a.set(s,r)}}}function yE(t,e){oa.X(t,e);var n=zr;if(n&&t){var i=lr(n).hoistableScripts,a=Br(t),s=i.get(a);s||(s=n.querySelector(eo(a)),s||(t=Ct({src:t,async:!0},e),(e=li.get(a))&&Np(t,e),s=n.createElement("script"),en(s),cn(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function EE(t,e){oa.M(t,e);var n=zr;if(n&&t){var i=lr(n).hoistableScripts,a=Br(t),s=i.get(a);s||(s=n.querySelector(eo(a)),s||(t=Ct({src:t,async:!0,type:"module"},e),(e=li.get(a))&&Np(t,e),s=n.createElement("script"),en(s),cn(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function Rg(t,e,n,i){var a=(a=Ua.current)?jc(a):null;if(!a)throw Error(ne(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Ar(n.href),n=lr(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Ar(n.href);var s=lr(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector($l(t)))&&!s._p&&(r.instance=s,r.state.loading=5),li.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},li.set(t,n),s||bE(a,t,n,r.state))),e&&i===null)throw Error(ne(528,""));return r}if(e&&i!==null)throw Error(ne(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Br(n),n=lr(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ne(444,t))}}function Ar(t){return'href="'+ei(t)+'"'}function $l(t){return'link[rel="stylesheet"]['+t+"]"}function Ix(t){return Ct({},t,{"data-precedence":t.precedence,precedence:null})}function bE(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),cn(e,"link",n),en(e),t.head.appendChild(e))}function Br(t){return'[src="'+ei(t)+'"]'}function eo(t){return"script[async]"+t}function Cg(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+ei(n.href)+'"]');if(i)return e.instance=i,en(i),i;var a=Ct({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),en(i),cn(i,"style",a),uc(i,n.precedence,t),e.instance=i;case"stylesheet":a=Ar(n.href);var s=t.querySelector($l(a));if(s)return e.state.loading|=4,e.instance=s,en(s),s;i=Ix(n),(a=li.get(a))&&Dp(i,a),s=(t.ownerDocument||t).createElement("link"),en(s);var r=s;return r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),cn(s,"link",i),e.state.loading|=4,uc(s,n.precedence,t),e.instance=s;case"script":return s=Br(n.src),(a=t.querySelector(eo(s)))?(e.instance=a,en(a),a):(i=n,(a=li.get(s))&&(i=Ct({},n),Np(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),en(a),cn(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(ne(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,uc(i,n.precedence,t));return e.instance}function uc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var l=i[r];if(l.dataset.precedence===e)s=l;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Dp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Np(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var fc=null;function wg(t,e,n){if(fc===null){var i=new Map,a=fc=new Map;a.set(n,i)}else a=fc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[ql]||s[sn]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var l=i.get(r);l?l.push(s):i.set(r,[s])}}return i}function Dg(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function TE(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Fx(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function AE(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Ar(i.href),s=e.querySelector($l(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Wc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,en(s);return}s=e.ownerDocument||e,i=Ix(i),(a=li.get(a))&&Dp(i,a),s=s.createElement("link"),en(s);var r=s;r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),cn(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&!(n.state.loading&3)&&(t.count++,n=Wc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var mf=0;function RE(t,e){return t.stylesheets&&t.count===0&&dc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&mf===0&&(mf=62500*lE());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>mf?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Wc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)dc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var qc=null;function dc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,qc=new Map,e.forEach(CE,t),qc=null,Wc.call(t))}function CE(t,e){if(!(e.state.loading&4)){var n=qc.get(t);if(n)var i=n.get(null);else{n=new Map,qc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Wc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Il={$$typeof:Yi,Provider:null,Consumer:null,_currentValue:cs,_currentValue2:cs,_threadCount:0};function wE(t,e,n,i,a,s,r,l,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fu(0),this.hiddenUpdates=Fu(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function zx(t,e,n,i,a,s,r,l,o,c,d,p){return t=new wE(t,e,n,r,o,c,d,p,l),e=1,s===!0&&(e|=24),s=Bn(3,null,null,e),t.current=s,s.stateNode=t,e=ip(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},rp(s),t}function Bx(t){return t?(t=ir,t):ir}function Hx(t,e,n,i,a,s){a=Bx(a),i.context===null?i.context=a:i.pendingContext=a,i=Pa(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Ia(t,i,e),n!==null&&(Nn(n,t,e),ml(n,t,e))}function Ng(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Lp(t,e){Ng(t,e),(t=t.alternate)&&Ng(t,e)}function Gx(t){if(t.tag===13||t.tag===31){var e=Rs(t,67108864);e!==null&&Nn(e,t,67108864),Lp(t,67108864)}}function Lg(t){if(t.tag===13||t.tag===31){var e=Xn();e=kh(e);var n=Rs(t,e);n!==null&&Nn(n,t,e),Lp(t,e)}}var Yc=!0;function DE(t,e,n,i){var a=ze.T;ze.T=null;var s=ft.p;try{ft.p=2,Up(t,e,n,i)}finally{ft.p=s,ze.T=a}}function NE(t,e,n,i){var a=ze.T;ze.T=null;var s=ft.p;try{ft.p=8,Up(t,e,n,i)}finally{ft.p=s,ze.T=a}}function Up(t,e,n,i){if(Yc){var a=Vd(i);if(a===null)hf(t,e,i,Zc,n),Ug(t,i);else if(UE(a,t,e,n,i))i.stopPropagation();else if(Ug(t,i),e&4&&-1<LE.indexOf(t)){for(;a!==null;){var s=Or(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ss(s.pendingLanes);if(r!==0){var l=s;for(l.pendingLanes|=2,l.entangledLanes|=2;r;){var o=1<<31-kn(r);l.entanglements[1]|=o,r&=~o}Ui(s),!(ut&6)&&(zc=Gn()+500,Jl(0))}}break;case 31:case 13:l=Rs(s,2),l!==null&&Nn(l,s,2),Eu(),Lp(s,2)}if(s=Vd(i),s===null&&hf(t,e,i,Zc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else hf(t,e,i,null,n)}}function Vd(t){return t=qh(t),Op(t)}var Zc=null;function Op(t){if(Zc=null,t=Qs(t),t!==null){var e=kl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=l_(e),t!==null)return t;t=null}else if(n===31){if(t=o_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Zc=t,null}function Vx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_M()){case d_:return 2;case h_:return 8;case bc:case vM:return 32;case p_:return 268435456;default:return 32}default:return 32}}var kd=!1,Ba=null,Ha=null,Ga=null,Fl=new Map,zl=new Map,ba=[],LE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ug(t,e){switch(t){case"focusin":case"focusout":Ba=null;break;case"dragenter":case"dragleave":Ha=null;break;case"mouseover":case"mouseout":Ga=null;break;case"pointerover":case"pointerout":Fl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zl.delete(e.pointerId)}}function Kr(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=Or(e),e!==null&&Gx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function UE(t,e,n,i,a){switch(e){case"focusin":return Ba=Kr(Ba,t,e,n,i,a),!0;case"dragenter":return Ha=Kr(Ha,t,e,n,i,a),!0;case"mouseover":return Ga=Kr(Ga,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Fl.set(s,Kr(Fl.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,zl.set(s,Kr(zl.get(s)||null,t,e,n,i,a)),!0}return!1}function kx(t){var e=Qs(t.target);if(e!==null){var n=kl(e);if(n!==null){if(e=n.tag,e===13){if(e=l_(n),e!==null){t.blockedOn=e,_m(t.priority,function(){Lg(n)});return}}else if(e===31){if(e=o_(n),e!==null){t.blockedOn=e,_m(t.priority,function(){Lg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function hc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Vd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ld=i,n.target.dispatchEvent(i),ld=null}else return e=Or(n),e!==null&&Gx(e),t.blockedOn=n,!1;e.shift()}return!0}function Og(t,e,n){hc(t)&&n.delete(e)}function OE(){kd=!1,Ba!==null&&hc(Ba)&&(Ba=null),Ha!==null&&hc(Ha)&&(Ha=null),Ga!==null&&hc(Ga)&&(Ga=null),Fl.forEach(Og),zl.forEach(Og)}function yo(t,e){t.blockedOn===e&&(t.blockedOn=null,kd||(kd=!0,qt.unstable_scheduleCallback(qt.unstable_NormalPriority,OE)))}var Eo=null;function Pg(t){Eo!==t&&(Eo=t,qt.unstable_scheduleCallback(qt.unstable_NormalPriority,function(){Eo===t&&(Eo=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(Op(i||n)===null)continue;break}var s=Or(n);s!==null&&(t.splice(e,3),e-=3,Ed(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Rr(t){function e(o){return yo(o,t)}Ba!==null&&yo(Ba,t),Ha!==null&&yo(Ha,t),Ga!==null&&yo(Ga,t),Fl.forEach(e),zl.forEach(e);for(var n=0;n<ba.length;n++){var i=ba[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<ba.length&&(n=ba[0],n.blockedOn===null);)kx(n),n.blockedOn===null&&ba.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Un]||null;if(typeof s=="function")r||Pg(n);else if(r){var l=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Un]||null)l=r.formAction;else if(Op(a)!==null)continue}else l=r.action;typeof l=="function"?n[i+1]=l:(n.splice(i,3),i-=3),Pg(n)}}}function Xx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Pp(t){this._internalRoot=t}Au.prototype.render=Pp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ne(409));var n=e.current,i=Xn();Hx(n,i,t,e,null,null)};Au.prototype.unmount=Pp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Hx(t.current,2,null,t,null,null),Eu(),e[Ur]=null}};function Au(t){this._internalRoot=t}Au.prototype.unstable_scheduleHydration=function(t){if(t){var e=x_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ba.length&&e!==0&&e<ba[n].priority;n++);ba.splice(n,0,t),n===0&&kx(t)}};var Ig=s_.version;if(Ig!=="19.2.7")throw Error(ne(527,Ig,"19.2.7"));ft.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ne(188)):(t=Object.keys(t).join(","),Error(ne(268,t)));return t=uM(e),t=t!==null?c_(t):null,t=t===null?null:t.stateNode,t};var PE={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:ze,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bo.isDisabled&&bo.supportsFiber)try{Xl=bo.inject(PE),Vn=bo}catch{}}cu.createRoot=function(t,e){if(!r_(t))throw Error(ne(299));var n=!1,i="",a=Pv,s=Iv,r=Fv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zx(t,1,!1,null,null,n,i,null,a,s,r,Xx),t[Ur]=e.current,wp(t),new Pp(e)};cu.hydrateRoot=function(t,e,n){if(!r_(t))throw Error(ne(299));var i=!1,a="",s=Pv,r=Iv,l=Fv,o=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(o=n.formState)),e=zx(t,1,!0,e,n??null,i,a,o,s,r,l,Xx),e.context=Bx(null),n=e.current,i=Xn(),i=kh(i),a=Pa(i),a.callback=null,Ia(n,a,i),n=i,e.current.lanes=n,Wl(e,n),Ui(e),t[Ur]=e.current,wp(t),new Au(e)};cu.version="19.2.7";function jx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jx)}catch(t){console.error(t)}}jx(),$0.exports=cu;var IE=$0.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ip="187",FE=0,Fg=1,zE=2,pc=1,BE=2,ol=3,xs=0,Ln=1,qi=2,pr=0,bl=1,zg=2,Bg=3,Hg=4,Wx=5,os=100,HE=101,GE=102,VE=103,kE=104,XE=200,Xd=201,jE=202,WE=203,Fp=204,Kc=205,qE=206,YE=207,ZE=208,KE=209,QE=210,JE=211,$E=212,eb=213,tb=214,jd=0,Wd=1,qd=2,Bl=3,Yd=4,Zd=5,Kd=6,Qd=7,qx=0,nb=1,ib=2,ta=0,Yx=1,Zx=2,Kx=3,Qx=4,Jx=5,$x=6,eS=7,tS=300,Cr=301,Hl=302,gf=303,_f=304,Jd=1e3,Qi=1001,$d=1002,on=1003,ab=1004,To=1005,Dn=1006,vf=1007,Na=1008,ii=1009,nS=1010,iS=1011,Gl=1012,zp=1013,Di=1014,Ai=1015,Ni=1016,Bp=1017,Hp=1018,wr=1020,aS=35902,sS=35899,rS=1021,lS=1022,Ri=1023,qa=1026,La=1027,oS=1028,Gp=1029,Ss=1030,Vp=1031,kp=1033,mc=33776,gc=33777,_c=33778,vc=33779,eh=35840,th=35841,nh=35842,ih=35843,ah=36196,sh=37492,rh=37496,lh=37488,oh=37489,Qc=37490,ch=37491,uh=37808,fh=37809,dh=37810,hh=37811,ph=37812,mh=37813,gh=37814,_h=37815,vh=37816,xh=37817,Sh=37818,Mh=37819,yh=37820,Eh=37821,bh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,Jc=36285,wh=36286,sb=3200,Gg=0,rb=1,Ta="",Kn="srgb",$c="srgb-linear",eu="linear",ht="srgb",xf=7680,lb=519,ob=512,cb=513,ub=514,cS=515,fb=516,db=517,uS=518,fS=519,hb=35044,Vg="300 es",mi=2e3,tu=2001;function pb(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mb(){const t=nu("canvas");return t.style.display="block",t}const kg={};function Xg(...t){const e="THREE."+t.shift();console.log(e,...t)}function dS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Fe(...t){t=dS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ct(...t){t=dS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function xc(...t){const e=t.join(" ");e in kg||(kg[e]=!0,Fe(...t))}function gb(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const _b={[jd]:jd,[qd]:Kd,[Yd]:Yd,[Bl]:Zd,[Wd]:Wd,[Kd]:qd,[Qd]:Qd,[Zd]:Bl};class ws{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=Math.PI/180,Dh=180/Math.PI;function to(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[t&255]+hn[t>>8&255]+hn[t>>16&255]+hn[t>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function tt(t,e,n){return Math.max(e,Math.min(n,t))}function vb(t,e){return(t%e+e)%e}function Mf(t,e,n){return(1-n)*t+n*e}function xb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Xp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sb(t,e){if(e.constructor===Float32Array)return t;const n=Xp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Mb(t,e){if(e.constructor===Float32Array)return t;const n=Xp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Kp=class Kp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kp.prototype.isVector2=!0;let it=Kp;class Hr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,l){let o=i[a+0],c=i[a+1],d=i[a+2],p=i[a+3],u=s[r+0],h=s[r+1],x=s[r+2],S=s[r+3];if(p!==S||o!==u||c!==h||d!==x){let _=o*u+c*h+d*x+p*S;_<0&&(u=-u,h=-h,x=-x,S=-S,_=-_);let f=1-l;if(_<.9995){const g=Math.acos(_),M=Math.sin(g);f=Math.sin(f*g)/M,l=Math.sin(l*g)/M,o=o*f+u*l,c=c*f+h*l,d=d*f+x*l,p=p*f+S*l}else{o=o*f+u*l,c=c*f+h*l,d=d*f+x*l,p=p*f+S*l;const g=1/Math.sqrt(o*o+c*c+d*d+p*p);o*=g,c*=g,d*=g,p*=g}}e[n]=o,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,a,s,r){const l=i[a],o=i[a+1],c=i[a+2],d=i[a+3],p=s[r],u=s[r+1],h=s[r+2],x=s[r+3];return e[n]=l*x+d*p+o*h-c*u,e[n+1]=o*x+d*u+c*p-l*h,e[n+2]=c*x+d*h+l*u-o*p,e[n+3]=d*x-l*p-o*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(i/2),d=l(a/2),p=l(s/2),u=o(i/2),h=o(a/2),x=o(s/2);switch(r){case"XYZ":this._x=u*d*p+c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p-u*h*x;break;case"YXZ":this._x=u*d*p+c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p+u*h*x;break;case"ZXY":this._x=u*d*p-c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p-u*h*x;break;case"ZYX":this._x=u*d*p-c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p+u*h*x;break;case"YZX":this._x=u*d*p+c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p-u*h*x;break;case"XZY":this._x=u*d*p-c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p+u*h*x;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],l=n[5],o=n[9],c=n[2],d=n[6],p=n[10],u=i+l+p;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-o)*h,this._y=(s-c)*h,this._z=(r-a)*h}else if(i>l&&i>p){const h=2*Math.sqrt(1+i-l-p);this._w=(d-o)/h,this._x=.25*h,this._y=(a+r)/h,this._z=(s+c)/h}else if(l>p){const h=2*Math.sqrt(1+l-i-p);this._w=(s-c)/h,this._x=(a+r)/h,this._y=.25*h,this._z=(o+d)/h}else{const h=2*Math.sqrt(1+p-i-l);this._w=(r-a)/h,this._x=(s+c)/h,this._y=(o+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,l=n._x,o=n._y,c=n._z,d=n._w;return this._x=i*d+r*l+a*c-s*o,this._y=a*d+r*o+s*l-i*c,this._z=s*d+r*c+i*o-a*l,this._w=r*d-i*l-a*o-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,s=-s,r=-r,l=-l);let o=1-n;if(l<.9995){const c=Math.acos(l),d=Math.sin(c);o=Math.sin(o*c)/d,n=Math.sin(n*c)/d,this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qp=class Qp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(jg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(jg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*a-l*i),d=2*(l*n-s*a),p=2*(s*i-r*n);return this.x=n+o*c+r*p-l*d,this.y=i+o*d+l*c-s*p,this.z=a+o*p+s*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,l=n.y,o=n.z;return this.x=a*o-s*l,this.y=s*r-i*o,this.z=i*l-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qp.prototype.isVector3=!0;let q=Qp;const yf=new q,jg=new Hr,Jp=class Jp{constructor(e,n,i,a,s,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c)}set(e,n,i,a,s,r,l,o,c){const d=this.elements;return d[0]=e,d[1]=a,d[2]=l,d[3]=n,d[4]=s,d[5]=o,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[3],o=i[6],c=i[1],d=i[4],p=i[7],u=i[2],h=i[5],x=i[8],S=a[0],_=a[3],f=a[6],g=a[1],M=a[4],y=a[7],C=a[2],R=a[5],v=a[8];return s[0]=r*S+l*g+o*C,s[3]=r*_+l*M+o*R,s[6]=r*f+l*y+o*v,s[1]=c*S+d*g+p*C,s[4]=c*_+d*M+p*R,s[7]=c*f+d*y+p*v,s[2]=u*S+h*g+x*C,s[5]=u*_+h*M+x*R,s[8]=u*f+h*y+x*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8];return n*r*d-n*l*c-i*s*d+i*l*o+a*s*c-a*r*o}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],p=d*r-l*c,u=l*o-d*s,h=c*s-r*o,x=n*p+i*u+a*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=p*S,e[1]=(a*c-d*i)*S,e[2]=(l*i-a*r)*S,e[3]=u*S,e[4]=(d*n-a*o)*S,e[5]=(a*s-l*n)*S,e[6]=h*S,e[7]=(i*o-c*n)*S,e[8]=(r*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,l){const o=Math.cos(s),c=Math.sin(s);return this.set(i*o,i*c,-i*(o*r+c*l)+r+e,-a*c,a*o,-a*(-c*r+o*l)+l+n,0,0,1),this}scale(e,n){return xc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ef.makeScale(e,n)),this}rotate(e){return xc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ef.makeRotation(-e)),this}translate(e,n){return xc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ef.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jp.prototype.isMatrix3=!0;let He=Jp;const Ef=new He,Wg=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qg=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yb(){const t={enabled:!0,workingColorSpace:$c,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ht&&(a.r=na(a.r),a.g=na(a.g),a.b=na(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ht&&(a.r=mr(a.r),a.g=mr(a.g),a.b=mr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ta?eu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[$c]:{primaries:e,whitePoint:i,transfer:eu,toXYZ:Wg,fromXYZ:qg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Wg,fromXYZ:qg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),t}const et=yb();function na(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function mr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ls;class Eb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=nu("canvas")),Ls.width=e.width,Ls.height=e.height;const a=Ls.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=nu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=na(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(na(n[i]/255)*255):n[i]=na(n[i]);return{data:n,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bb=0;class jp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,l=a.length;r<l;r++)a[r].isDataTexture?s.push(bf(a[r].image)):s.push(bf(a[r]))}else s=bf(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function bf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Eb.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Tb=0;const Tf=new q;class yn extends ws{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=Qi,a=Qi,s=Dn,r=Na,l=Ri,o=ii,c=yn.DEFAULT_ANISOTROPY,d=Ta){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=to(),this.name="",this.source=new jp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Fe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Fe(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jd:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case $d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jd:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case $d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=tS;yn.DEFAULT_ANISOTROPY=1;const $p=class $p{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const o=e.elements,c=o[0],d=o[4],p=o[8],u=o[1],h=o[5],x=o[9],S=o[2],_=o[6],f=o[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,y=(h+1)/2,C=(f+1)/2,R=(d+u)/4,v=(p+S)/4,b=(x+_)/4;return M>y&&M>C?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=R/i,s=v/i):y>C?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=R/a,s=b/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=v/s,a=b/s),this.set(i,a,s,n),this}let g=Math.sqrt((_-x)*(_-x)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(g)<.001&&(g=1),this.x=(_-x)/g,this.y=(p-S)/g,this.z=(u-d)/g,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this.w=tt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this.w=tt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;let Ut=$p;class Ab extends ws{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new yn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new jp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Ab{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class hS extends yn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=on,this.minFilter=on,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rb extends yn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=on,this.minFilter=on,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const lu=class lu{constructor(e,n,i,a,s,r,l,o,c,d,p,u,h,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c,d,p,u,h,x,S,_)}set(e,n,i,a,s,r,l,o,c,d,p,u,h,x,S,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=l,f[13]=o,f[2]=c,f[6]=d,f[10]=p,f[14]=u,f[3]=h,f[7]=x,f[11]=S,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),r=1/Us.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(a),c=Math.sin(a),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=r*d,h=r*p,x=l*d,S=l*p;n[0]=o*d,n[4]=-o*p,n[8]=c,n[1]=h+x*c,n[5]=u-S*c,n[9]=-l*o,n[2]=S-u*c,n[6]=x+h*c,n[10]=r*o}else if(e.order==="YXZ"){const u=o*d,h=o*p,x=c*d,S=c*p;n[0]=u+S*l,n[4]=x*l-h,n[8]=r*c,n[1]=r*p,n[5]=r*d,n[9]=-l,n[2]=h*l-x,n[6]=S+u*l,n[10]=r*o}else if(e.order==="ZXY"){const u=o*d,h=o*p,x=c*d,S=c*p;n[0]=u-S*l,n[4]=-r*p,n[8]=x+h*l,n[1]=h+x*l,n[5]=r*d,n[9]=S-u*l,n[2]=-r*c,n[6]=l,n[10]=r*o}else if(e.order==="ZYX"){const u=r*d,h=r*p,x=l*d,S=l*p;n[0]=o*d,n[4]=x*c-h,n[8]=u*c+S,n[1]=o*p,n[5]=S*c+u,n[9]=h*c-x,n[2]=-c,n[6]=l*o,n[10]=r*o}else if(e.order==="YZX"){const u=r*o,h=r*c,x=l*o,S=l*c;n[0]=o*d,n[4]=S-u*p,n[8]=x*p+h,n[1]=p,n[5]=r*d,n[9]=-l*d,n[2]=-c*d,n[6]=h*p+x,n[10]=u-S*p}else if(e.order==="XZY"){const u=r*o,h=r*c,x=l*o,S=l*c;n[0]=o*d,n[4]=-p,n[8]=c*d,n[1]=u*p+S,n[5]=r*d,n[9]=h*p-x,n[2]=x*p-h,n[6]=l*d,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,wb)}lookAt(e,n,i){const a=this.elements;return Pn.subVectors(e,n),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ha.crossVectors(i,Pn),ha.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ha.crossVectors(i,Pn)),ha.normalize(),Ao.crossVectors(Pn,ha),a[0]=ha.x,a[4]=Ao.x,a[8]=Pn.x,a[1]=ha.y,a[5]=Ao.y,a[9]=Pn.y,a[2]=ha.z,a[6]=Ao.z,a[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[4],o=i[8],c=i[12],d=i[1],p=i[5],u=i[9],h=i[13],x=i[2],S=i[6],_=i[10],f=i[14],g=i[3],M=i[7],y=i[11],C=i[15],R=a[0],v=a[4],b=a[8],w=a[12],D=a[1],I=a[5],V=a[9],Q=a[13],O=a[2],j=a[6],L=a[10],U=a[14],W=a[3],H=a[7],K=a[11],ae=a[15];return s[0]=r*R+l*D+o*O+c*W,s[4]=r*v+l*I+o*j+c*H,s[8]=r*b+l*V+o*L+c*K,s[12]=r*w+l*Q+o*U+c*ae,s[1]=d*R+p*D+u*O+h*W,s[5]=d*v+p*I+u*j+h*H,s[9]=d*b+p*V+u*L+h*K,s[13]=d*w+p*Q+u*U+h*ae,s[2]=x*R+S*D+_*O+f*W,s[6]=x*v+S*I+_*j+f*H,s[10]=x*b+S*V+_*L+f*K,s[14]=x*w+S*Q+_*U+f*ae,s[3]=g*R+M*D+y*O+C*W,s[7]=g*v+M*I+y*j+C*H,s[11]=g*b+M*V+y*L+C*K,s[15]=g*w+M*Q+y*U+C*ae,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],l=e[5],o=e[9],c=e[13],d=e[2],p=e[6],u=e[10],h=e[14],x=e[3],S=e[7],_=e[11],f=e[15],g=o*h-c*u,M=l*h-c*p,y=l*u-o*p,C=r*h-c*d,R=r*u-o*d,v=r*p-l*d;return n*(S*g-_*M+f*y)-i*(x*g-_*C+f*R)+a*(x*M-S*C+f*v)-s*(x*y-S*R+_*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],l=e[9],o=e[2],c=e[6],d=e[10];return n*(r*d-l*c)-i*(s*d-l*o)+a*(s*c-r*o)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],p=e[9],u=e[10],h=e[11],x=e[12],S=e[13],_=e[14],f=e[15],g=n*l-i*r,M=n*o-a*r,y=n*c-s*r,C=i*o-a*l,R=i*c-s*l,v=a*c-s*o,b=d*S-p*x,w=d*_-u*x,D=d*f-h*x,I=p*_-u*S,V=p*f-h*S,Q=u*f-h*_,O=g*Q-M*V+y*I+C*D-R*w+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/O;return e[0]=(l*Q-o*V+c*I)*j,e[1]=(a*V-i*Q-s*I)*j,e[2]=(S*v-_*R+f*C)*j,e[3]=(u*R-p*v-h*C)*j,e[4]=(o*D-r*Q-c*w)*j,e[5]=(n*Q-a*D+s*w)*j,e[6]=(_*y-x*v-f*M)*j,e[7]=(d*v-u*y+h*M)*j,e[8]=(r*V-l*D+c*b)*j,e[9]=(i*D-n*V-s*b)*j,e[10]=(x*R-S*y+f*g)*j,e[11]=(p*y-d*R-h*g)*j,e[12]=(l*w-r*I-o*b)*j,e[13]=(n*I-i*w+a*b)*j,e[14]=(S*M-x*C-_*g)*j,e[15]=(d*C-p*M+u*g)*j,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,l=e.y,o=e.z,c=s*r,d=s*l;return this.set(c*r+i,c*l-a*o,c*o+a*l,0,c*l+a*o,d*l+i,d*o-a*r,0,c*o-a*l,d*o+a*r,s*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,l=n._z,o=n._w,c=s+s,d=r+r,p=l+l,u=s*c,h=s*d,x=s*p,S=r*d,_=r*p,f=l*p,g=o*c,M=o*d,y=o*p,C=i.x,R=i.y,v=i.z;return a[0]=(1-(S+f))*C,a[1]=(h+y)*C,a[2]=(x-M)*C,a[3]=0,a[4]=(h-y)*R,a[5]=(1-(u+f))*R,a[6]=(_+g)*R,a[7]=0,a[8]=(x+M)*v,a[9]=(_-g)*v,a[10]=(1-(u+S))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=Us.set(a[0],a[1],a[2]).length();const l=Us.set(a[4],a[5],a[6]).length(),o=Us.set(a[8],a[9],a[10]).length();s<0&&(r=-r),ui.copy(this);const c=1/r,d=1/l,p=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,n.setFromRotationMatrix(ui),i.x=r,i.y=l,i.z=o,this}makePerspective(e,n,i,a,s,r,l=mi,o=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-a),u=(n+e)/(n-e),h=(i+a)/(i-a);let x,S;if(o)x=s/(r-s),S=r*s/(r-s);else if(l===mi)x=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(l===tu)x=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,a,s,r,l=mi,o=!1){const c=this.elements,d=2/(n-e),p=2/(i-a),u=-(n+e)/(n-e),h=-(i+a)/(i-a);let x,S;if(o)x=1/(r-s),S=r/(r-s);else if(l===mi)x=-2/(r-s),S=-(r+s)/(r-s);else if(l===tu)x=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};lu.prototype.isMatrix4=!0;let Ot=lu;const Us=new q,ui=new Ot,Cb=new q(0,0,0),wb=new q(1,1,1),ha=new q,Ao=new q,Pn=new q,Yg=new Ot,Zg=new Hr;class Ms{constructor(e=0,n=0,i=0,a=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],l=a[8],o=a[1],c=a[5],d=a[9],p=a[2],u=a[6],h=a[10];switch(n){case"XYZ":this._y=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Yg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Zg.setFromEuler(this),this.setFromQuaternion(Zg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class pS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Db=0;const Kg=new q,Os=new Hr,Bi=new Ot,Ro=new q,Qr=new q,Nb=new q,Lb=new Hr,Qg=new q(1,0,0),Jg=new q(0,1,0),$g=new q(0,0,1),e0={type:"added"},Ub={type:"removed"},Ps={type:"childadded",child:null},Af={type:"childremoved",child:null};class En extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new q,n=new Ms,i=new Hr,a=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new He}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Qg,e)}rotateY(e){return this.rotateOnAxis(Jg,e)}rotateZ(e){return this.rotateOnAxis($g,e)}translateOnAxis(e,n){return Kg.copy(e).applyQuaternion(this.quaternion),this.position.add(Kg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Qg,e)}translateY(e){return this.translateOnAxis(Jg,e)}translateZ(e){return this.translateOnAxis($g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ro.copy(e):Ro.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Qr,Ro,this.up):Bi.lookAt(Ro,Qr,this.up),this.quaternion.setFromRotationMatrix(Bi),a&&(Bi.extractRotation(a.matrixWorld),Os.setFromRotationMatrix(Bi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ub),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Nb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,d=o.length;c<d;c++){const p=o[c];s(e.shapes,p)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(e.materials,this.material[o]));a.material=l}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];a.animations.push(s(e.animations,o))}}if(n){const l=r(e.geometries),o=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),u=r(e.skeletons),h=r(e.animations),x=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(l){const o=[];for(const c in l){const d=l[c];delete d.metadata,o.push(d)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}En.DEFAULT_UP=new q(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Co extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ob={type:"move"};class Rf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const l=this._targetRay,o=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const S of e.hand.values()){const _=n.getJointPose(S,i),f=this._getHandJoint(c,S);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&u>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ob)))}return l!==null&&(l.visible=a!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Co;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const mS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pa={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Cf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class rt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=et.workingColorSpace){return this.r=e,this.g=n,this.b=i,et.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=et.workingColorSpace){if(e=vb(e,1),n=tt(n,0,1),i=tt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Cf(r,s,e+1/3),this.g=Cf(r,s,e),this.b=Cf(r,s,e-1/3)}return et.colorSpaceToWorking(this,a),this}setStyle(e,n=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],l=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Fe("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kn){const i=mS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return et.workingToColorSpace(pn.copy(this),e),Math.round(tt(pn.r*255,0,255))*65536+Math.round(tt(pn.g*255,0,255))*256+Math.round(tt(pn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=et.workingColorSpace){et.workingToColorSpace(pn.copy(this),n);const i=pn.r,a=pn.g,s=pn.b,r=Math.max(i,a,s),l=Math.min(i,a,s);let o,c;const d=(l+r)/2;if(l===r)o=0,c=0;else{const p=r-l;switch(c=d<=.5?p/(r+l):p/(2-r-l),r){case i:o=(a-s)/p+(a<s?6:0);break;case a:o=(s-i)/p+2;break;case s:o=(i-a)/p+4;break}o/=6}return e.h=o,e.s=c,e.l=d,e}getRGB(e,n=et.workingColorSpace){return et.workingToColorSpace(pn.copy(this),n),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Kn){et.workingToColorSpace(pn.copy(this),e);const n=pn.r,i=pn.g,a=pn.b;return e!==Kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(pa),this.setHSL(pa.h+e,pa.s+n,pa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pa),e.getHSL(wo);const i=Mf(pa.h,wo.h,n),a=Mf(pa.s,wo.s,n),s=Mf(pa.l,wo.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new rt;rt.NAMES=mS;let Pb=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const fi=new q,Hi=new q,wf=new q,Gi=new q,Is=new q,Fs=new q,t0=new q,Df=new q,Nf=new q,Lf=new q,Uf=new Ut,Of=new Ut,Pf=new Ut;class pi{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),fi.subVectors(e,n),a.cross(fi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){fi.subVectors(a,n),Hi.subVectors(i,n),wf.subVectors(e,n);const r=fi.dot(fi),l=fi.dot(Hi),o=fi.dot(wf),c=Hi.dot(Hi),d=Hi.dot(wf),p=r*c-l*l;if(p===0)return s.set(0,0,0),null;const u=1/p,h=(c*o-l*d)*u,x=(r*d-l*o)*u;return s.set(1-h-x,x,h)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,n,i,a,s,r,l,o){return this.getBarycoord(e,n,i,a,Gi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Gi.x),o.addScaledVector(r,Gi.y),o.addScaledVector(l,Gi.z),o)}static getInterpolatedAttribute(e,n,i,a,s,r){return Uf.setScalar(0),Of.setScalar(0),Pf.setScalar(0),Uf.fromBufferAttribute(e,n),Of.fromBufferAttribute(e,i),Pf.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Uf,s.x),r.addScaledVector(Of,s.y),r.addScaledVector(Pf,s.z),r}static isFrontFacing(e,n,i,a){return fi.subVectors(i,n),Hi.subVectors(e,n),fi.cross(Hi).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),fi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,l;Is.subVectors(a,i),Fs.subVectors(s,i),Df.subVectors(e,i);const o=Is.dot(Df),c=Fs.dot(Df);if(o<=0&&c<=0)return n.copy(i);Nf.subVectors(e,a);const d=Is.dot(Nf),p=Fs.dot(Nf);if(d>=0&&p<=d)return n.copy(a);const u=o*p-d*c;if(u<=0&&o>=0&&d<=0&&o-d>0)return r=o/(o-d),n.copy(i).addScaledVector(Is,r);Lf.subVectors(e,s);const h=Is.dot(Lf),x=Fs.dot(Lf);if(x>=0&&h<=x)return n.copy(s);const S=h*c-o*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),n.copy(i).addScaledVector(Fs,l);const _=d*x-h*p;if(_<=0&&p-d>=0&&h-x>=0)return t0.subVectors(s,a),l=(p-d)/(p-d+(h-x)),n.copy(a).addScaledVector(t0,l);const f=1/(_+S+u);return r=S*f,l=u*f,n.copy(i).addScaledVector(Is,r).addScaledVector(Fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class no{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=s.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,di):di.fromBufferAttribute(s,r),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),No.subVectors(this.max,Jr),zs.subVectors(e.a,Jr),Bs.subVectors(e.b,Jr),Hs.subVectors(e.c,Jr),ma.subVectors(Bs,zs),ga.subVectors(Hs,Bs),es.subVectors(zs,Hs);let n=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-es.z,es.y,ma.z,0,-ma.x,ga.z,0,-ga.x,es.z,0,-es.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-es.y,es.x,0];return!If(n,zs,Bs,Hs,No)||(n=[1,0,0,0,1,0,0,0,1],!If(n,zs,Bs,Hs,No))?!1:(Lo.crossVectors(ma,ga),n=[Lo.x,Lo.y,Lo.z],If(n,zs,Bs,Hs,No))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new q,new q,new q,new q,new q,new q,new q,new q],di=new q,Do=new no,zs=new q,Bs=new q,Hs=new q,ma=new q,ga=new q,es=new q,Jr=new q,No=new q,Lo=new q,ts=new q;function If(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){ts.fromArray(t,s);const l=a.x*Math.abs(ts.x)+a.y*Math.abs(ts.y)+a.z*Math.abs(ts.z),o=e.dot(ts),c=n.dot(ts),d=i.dot(ts);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>l)return!1}return!0}const Gt=new q,Uo=new it;let Ib=0;class Va extends ws{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ib++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=hb,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Uo.fromBufferAttribute(this,n),Uo.applyMatrix3(e),this.setXY(n,Uo.x,Uo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix3(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix4(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyNormalMatrix(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.transformDirection(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Sb(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Mb(e,this.array)}}class gS extends Va{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class _S extends Va{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class gi extends Va{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Fb=new no,$r=new q,Ff=new q;class io{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Fb.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);const n=$r.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector($r,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Ff)),this.expandByPoint($r.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zb=0;const Yn=new Ot,zf=new En,Gs=new q,In=new no,el=new no,Jt=new q;class _i extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pb(e)?_S:gS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,n,i){return Yn.makeTranslation(e,n,i),this.applyMatrix4(Yn),this}scale(e,n,i){return Yn.makeScale(e,n,i),this.applyMatrix4(Yn),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gi(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const l=n[s];el.setFromBufferAttribute(l),this.morphTargetsRelative?(Jt.addVectors(In.min,el.min),In.expandByPoint(Jt),Jt.addVectors(In.max,el.max),In.expandByPoint(Jt)):(In.expandByPoint(el.min),In.expandByPoint(el.max))}In.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Jt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Jt));if(n)for(let s=0,r=n.length;s<r;s++){const l=n[s],o=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)Jt.fromBufferAttribute(l,c),o&&(Gs.fromBufferAttribute(e,c),Jt.add(Gs)),a=Math.max(a,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Va(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const l=[],o=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)l[w]=new q,o[w]=new q;const d=new q,p=new q,u=new q,h=new it,x=new it,S=new it,_=new q,f=new q;function g(w,D,I){c[w]=c[D]=c[I]=1,d.fromBufferAttribute(i,w),p.fromBufferAttribute(i,D),u.fromBufferAttribute(i,I),h.fromBufferAttribute(s,w),x.fromBufferAttribute(s,D),S.fromBufferAttribute(s,I),p.sub(d),u.sub(d),x.sub(h),S.sub(h);const V=1/(x.x*S.y-S.x*x.y);isFinite(V)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(V),f.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(V),l[w].add(_),l[D].add(_),l[I].add(_),o[w].add(f),o[D].add(f),o[I].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,D=M.length;w<D;++w){const I=M[w],V=I.start,Q=I.count;for(let O=V,j=V+Q;O<j;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new q,C=new q,R=new q,v=new q;function b(w){R.fromBufferAttribute(a,w),v.copy(R);const D=l[w];y.copy(D),y.sub(R.multiplyScalar(R.dot(D))).normalize(),C.crossVectors(v,D);const V=C.dot(o[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,V)}for(let w=0,D=i.count;w<D;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Va(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const a=new q,s=new q,r=new q,l=new q,o=new q,c=new q,d=new q,p=new q;if(e)for(let u=0,h=e.count;u<h;u+=3){const x=e.getX(u+0),S=e.getX(u+1),_=e.getX(u+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,S),r.fromBufferAttribute(n,_),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),l.add(d),o.add(d),c.add(d),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,h=n.count;u<h;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Jt.fromBufferAttribute(e,n),Jt.normalize(),e.setXYZ(n,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(l,o){const c=l.array,d=l.itemSize,p=l.normalized,u=new c.constructor(o.length*d);let h=0,x=0;for(let S=0,_=o.length;S<_;S++){l.isInterleavedBufferAttribute?h=o[S]*l.data.stride+l.offset:h=o[S]*d;for(let f=0;f<d;f++)u[x++]=c[h++]}return new Va(u,d,p)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new _i,i=this.index.array,a=this.attributes;for(const l in a){const o=a[l],c=e(o,i);n.setAttribute(l,c)}const s=this.morphAttributes;for(const l in s){const o=[],c=s[l];for(let d=0,p=c.length;d<p;d++){const u=c[d],h=e(u,i);o.push(h)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const c=r[l];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const a={};let s=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],d=[];for(let p=0,u=c.length;p<u;p++){const h=c[p];d.push(h.toJSON(e.data))}d.length>0&&(a[o]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let u=0,h=p.length;u<h;u++)d.push(p[u].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bf=new q,Bb=new q,Hb=new He;class Sa{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Bf.subVectors(i,n).cross(Bb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(Bf),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Hb.getNormalMatrix(e),a=this.coplanarPoint(Bf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Gb=0;class Gr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=to(),this.name="",this.type="Material",this.blending=bl,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fp,this.blendDst=Kc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Fe(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Fe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const l in s){const o=s[l];delete o.metadata,r.push(o)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sa().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new q,Hf=new q,Oo=new q,Po=new q;class Wp{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,n),ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){Hf.copy(e).add(n).multiplyScalar(.5),Oo.copy(n).sub(e).normalize(),Po.copy(this.origin).sub(Hf);const s=e.distanceTo(n)*.5,r=-this.direction.dot(Oo),l=Po.dot(this.direction),o=-Po.dot(Oo),c=Po.lengthSq(),d=Math.abs(1-r*r);let p,u,h,x;if(d>0)if(p=r*o-l,u=r*l-o,x=s*d,p>=0)if(u>=-x)if(u<=x){const S=1/d;p*=S,u*=S,h=p*(p+r*u+2*l)+u*(r*p+u+2*o)+c}else u=s,p=Math.max(0,-(r*u+l)),h=-p*p+u*(u+2*o)+c;else u=-s,p=Math.max(0,-(r*u+l)),h=-p*p+u*(u+2*o)+c;else u<=-x?(p=Math.max(0,-(-r*s+l)),u=p>0?-s:Math.min(Math.max(-s,-o),s),h=-p*p+u*(u+2*o)+c):u<=x?(p=0,u=Math.min(Math.max(-s,-o),s),h=u*(u+2*o)+c):(p=Math.max(0,-(r*s+l)),u=p>0?s:Math.min(Math.max(-s,-o),s),h=-p*p+u*(u+2*o)+c);else u=r>0?-s:s,p=Math.max(0,-(r*u+l)),h=-p*p+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Hf).addScaledVector(Oo,u),h}intersectSphere(e,n){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const i=ki.dot(this.direction),a=ki.dot(ki)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,l,o;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(l=(e.min.z-u.z)*p,o=(e.max.z-u.z)*p):(l=(e.max.z-u.z)*p,o=(e.min.z-u.z)*p),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,l=this.direction,o=l.x,c=l.y,d=l.z,p=e.x-r.x,u=e.y-r.y,h=e.z-r.z,x=n.x-r.x,S=n.y-r.y,_=n.z-r.z,f=i.x-r.x,g=i.y-r.y,M=i.z-r.z,y=Math.abs(o),C=Math.abs(c),R=Math.abs(d);let v,b,w,D,I,V,Q,O,j,L,U,W;if(y>=C&&y>=R?(w=o,V=p,j=x,W=f,o>=0?(v=c,b=d,D=u,I=h,Q=S,O=_,L=g,U=M):(v=d,b=c,D=h,I=u,Q=_,O=S,L=M,U=g)):C>=R?(w=c,V=u,j=S,W=g,c>=0?(v=d,b=o,D=h,I=p,Q=_,O=x,L=M,U=f):(v=o,b=d,D=p,I=h,Q=x,O=_,L=f,U=M)):(w=d,V=h,j=_,W=M,d>=0?(v=o,b=c,D=p,I=u,Q=x,O=S,L=f,U=g):(v=c,b=o,D=u,I=p,Q=S,O=x,L=g,U=f)),w===0)return null;const H=v/w,K=b/w,ae=1/w,be=D-H*V,se=I-K*V,B=Q-H*j,ie=O-K*j,fe=L-H*W,ge=U-K*W,oe=fe*ie-ge*B,we=be*ge-se*fe,dt=B*se-ie*be;if(a){if(oe<0||we<0||dt<0)return null}else if((oe<0||we<0||dt<0)&&(oe>0||we>0||dt>0))return null;const De=oe+we+dt;if(De===0)return null;const Be=ae*(oe*V+we*j+dt*W);return(De>0?Be<0:Be>0)?null:this.at(Be/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vb extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=qx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const n0=new Ot,ns=new Wp,Io=new io,i0=new q,Fo=new q,zo=new q,Bo=new q,Gf=new q,Ho=new q,a0=new q,Go=new q;class ys extends En{constructor(e=new _i,n=new Vb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(s&&l){Ho.set(0,0,0);for(let o=0,c=s.length;o<c;o++){const d=l[o],p=s[o];d!==0&&(Gf.fromBufferAttribute(p,e),r?Ho.addScaledVector(Gf,d):Ho.addScaledVector(Gf.sub(n),d))}n.add(Ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Io.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Io,i0)===null||ns.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(s).invert(),ns.copy(e.ray).applyMatrix4(n0),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ns)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,u=s.groups,h=s.drawRange;if(l!==null)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],g=Math.max(_.start,h.start),M=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let y=g,C=M;y<C;y+=3){const R=l.getX(y),v=l.getX(y+1),b=l.getX(y+2);a=Vo(this,f,e,i,c,d,p,R,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),S=Math.min(l.count,h.start+h.count);for(let _=x,f=S;_<f;_+=3){const g=l.getX(_),M=l.getX(_+1),y=l.getX(_+2);a=Vo(this,r,e,i,c,d,p,g,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}else if(o!==void 0)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],g=Math.max(_.start,h.start),M=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let y=g,C=M;y<C;y+=3){const R=y,v=y+1,b=y+2;a=Vo(this,f,e,i,c,d,p,R,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let _=x,f=S;_<f;_+=3){const g=_,M=_+1,y=_+2;a=Vo(this,r,e,i,c,d,p,g,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}}}function kb(t,e,n,i,a,s,r,l){let o;if(e.side===Ln?o=i.intersectTriangle(r,s,a,!0,l):o=i.intersectTriangle(a,s,r,e.side===xs,l),o===null)return null;Go.copy(l),Go.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Go);return c<n.near||c>n.far?null:{distance:c,point:Go.clone(),object:t}}function Vo(t,e,n,i,a,s,r,l,o,c){t.getVertexPosition(l,Fo),t.getVertexPosition(o,zo),t.getVertexPosition(c,Bo);const d=kb(t,e,n,i,Fo,zo,Bo,a0);if(d){const p=new q;pi.getBarycoord(a0,Fo,zo,Bo,p),a&&(d.uv=pi.getInterpolatedAttribute(a,l,o,c,p,new it)),s&&(d.uv1=pi.getInterpolatedAttribute(s,l,o,c,p,new it)),r&&(d.normal=pi.getInterpolatedAttribute(r,l,o,c,p,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:l,b:o,c,normal:new q,materialIndex:0};pi.getNormal(Fo,zo,Bo,u.normal),d.face=u,d.barycoord=p}return d}class Xb extends yn{constructor(e=null,n=1,i=1,a,s,r,l,o,c=on,d=on,p,u){super(null,r,l,o,c,d,a,s,p,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const is=new io,jb=new it(.5,.5),ko=new q;class iu{constructor(e=new Sa,n=new Sa,i=new Sa,a=new Sa,s=new Sa,r=new Sa){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(a),l[4].copy(s),l[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const a=this.planes,s=e.elements,r=s[0],l=s[1],o=s[2],c=s[3],d=s[4],p=s[5],u=s[6],h=s[7],x=s[8],S=s[9],_=s[10],f=s[11],g=s[12],M=s[13],y=s[14],C=s[15];if(a[0].setComponents(c-r,h-d,f-x,C-g).normalize(),a[1].setComponents(c+r,h+d,f+x,C+g).normalize(),a[2].setComponents(c+l,h+p,f+S,C+M).normalize(),a[3].setComponents(c-l,h-p,f-S,C-M).normalize(),i)a[4].setComponents(o,u,_,y).normalize(),a[5].setComponents(c-o,h-u,f-_,C-y).normalize();else if(a[4].setComponents(c-o,h-u,f-_,C-y).normalize(),n===mi)a[5].setComponents(c+o,h+u,f+_,C+y).normalize();else if(n===tu)a[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const n=jb.distanceTo(e.center);return is.radius=.7071067811865476+n,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(ko.x=a.normal.x>0?e.max.x:e.min.x,ko.y=a.normal.y>0?e.max.y:e.min.y,ko.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const s0=new Ot;class qp{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];s0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new iu),i[a].setFromProjectionMatrix(s0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new iu),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new qp().copy(this)}}class Wb extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const au=new q,su=new q,r0=new Ot,tl=new Wp,Xo=new io,Vf=new q,l0=new q;class qb extends En{constructor(e=new _i,n=new Wb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)au.fromBufferAttribute(n,a-1),su.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=au.distanceTo(su);e.setAttribute("lineDistance",new gi(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(a),Xo.radius+=s,e.ray.intersectsSphere(Xo)===!1)return;r0.copy(a).invert(),tl.copy(e.ray).applyMatrix4(r0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let S=h,_=x-1;S<_;S+=c){const f=d.getX(S),g=d.getX(S+1),M=jo(this,e,tl,o,f,g,S);M&&n.push(M)}if(this.isLineLoop){const S=d.getX(x-1),_=d.getX(h),f=jo(this,e,tl,o,S,_,x-1);f&&n.push(f)}}else{const h=Math.max(0,r.start),x=Math.min(u.count,r.start+r.count);for(let S=h,_=x-1;S<_;S+=c){const f=jo(this,e,tl,o,S,S+1,S);f&&n.push(f)}if(this.isLineLoop){const S=jo(this,e,tl,o,x-1,h,x-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function jo(t,e,n,i,a,s,r){const l=t.geometry.attributes.position;if(au.fromBufferAttribute(l,a),su.fromBufferAttribute(l,s),n.distanceSqToSegment(au,su,Vf,l0)>i)return;Vf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Vf);if(!(c<e.near||c>e.far))return{distance:c,point:l0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const o0=new q,c0=new q;class Yb extends qb{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)o0.fromBufferAttribute(n,a),c0.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+o0.distanceTo(c0);e.setAttribute("lineDistance",new gi(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zb extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u0=new Ot,Nh=new Wp,Wo=new io,qo=new q;class f0 extends En{constructor(e=new _i,n=new Zb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(a),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;u0.copy(a).invert(),Nh.copy(e.ray).applyMatrix4(u0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,p=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let x=u,S=h;x<S;x++){const _=c.getX(x);qo.fromBufferAttribute(p,_),d0(qo,_,o,a,e,n,this)}}else{const u=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=u,S=h;x<S;x++)qo.fromBufferAttribute(p,x),d0(qo,x,o,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function d0(t,e,n,i,a,s,r){const l=Nh.distanceSqToPoint(t);if(l<n){const o=new q;Nh.closestPointToPoint(t,o),o.applyMatrix4(i);const c=a.ray.origin.distanceTo(o);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class vS extends yn{constructor(e=[],n=Cr,i,a,s,r,l,o,c,d){super(e,n,i,a,s,r,l,o,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dr extends yn{constructor(e,n,i=Di,a,s,r,l=on,o=on,c,d=qa,p=1){if(d!==qa&&d!==La)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:p};super(u,a,s,r,l,o,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class xS extends Dr{constructor(e,n=Di,i=Cr,a,s,r=on,l=on,o,c=qa){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,a,s,r,l,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class SS extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ao extends _i{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const l=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const o=[],c=[],d=[],p=[];let u=0,h=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(o),this.setAttribute("position",new gi(c,3)),this.setAttribute("normal",new gi(d,3)),this.setAttribute("uv",new gi(p,2));function x(S,_,f,g,M,y,C,R,v,b,w){const D=y/v,I=C/b,V=y/2,Q=C/2,O=R/2,j=v+1,L=b+1;let U=0,W=0;const H=new q;for(let K=0;K<L;K++){const ae=K*I-Q;for(let be=0;be<j;be++){const se=be*D-V;H[S]=se*g,H[_]=ae*M,H[f]=O,c.push(H.x,H.y,H.z),H[S]=0,H[_]=0,H[f]=R>0?1:-1,d.push(H.x,H.y,H.z),p.push(be/v),p.push(1-K/b),U+=1}}for(let K=0;K<b;K++)for(let ae=0;ae<v;ae++){const be=u+ae+j*K,se=u+ae+j*(K+1),B=u+(ae+1)+j*(K+1),ie=u+(ae+1)+j*K;o.push(be,se,ie),o.push(se,B,ie),W+=6}l.addGroup(h,W,w),h+=W,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ru extends _i{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,l=Math.floor(i),o=Math.floor(a),c=l+1,d=o+1,p=e/l,u=n/o,h=[],x=[],S=[],_=[];for(let f=0;f<d;f++){const g=f*u-r;for(let M=0;M<c;M++){const y=M*p-s;x.push(y,-g,0),S.push(0,0,1),_.push(M/l),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let g=0;g<l;g++){const M=g+c*f,y=g+c*(f+1),C=g+1+c*(f+1),R=g+1+c*f;h.push(M,y,R),h.push(y,C,R)}this.setIndex(h),this.setAttribute("position",new gi(x,3)),this.setAttribute("normal",new gi(S,3)),this.setAttribute("uv",new gi(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ru(e.width,e.height,e.widthSegments,e.heightSegments)}}function Nr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(h0(a))a.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(h0(a[0])){const s=[];for(let r=0,l=a.length;r<l;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function xn(t){const e={};for(let n=0;n<t.length;n++){const i=Nr(t[n]);for(const a in i)e[a]=i[a]}return e}function h0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Kb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function MS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Qb={clone:Nr,merge:xn};var Jb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Es extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Kb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(a.value);break;case"v2":this.uniforms[i].value=new it().fromArray(a.value);break;case"v3":this.uniforms[i].value=new q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(a.value);break;case"m3":this.uniforms[i].value=new He().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yS extends Es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class eT extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tT extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yo=new q,Zo=new Hr,xi=new q;class Yp extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yo,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Yo,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _a=new q,p0=new it,m0=new it;class Mi extends Yp{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Dh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){_a.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_a.x,_a.y).multiplyScalar(-e/_a.z),_a.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_a.x,_a.y).multiplyScalar(-e/_a.z)}getViewSize(e,n){return this.getViewBounds(e,p0,m0),n.subVectors(m0,p0)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Sf*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/o,n-=r.offsetY*i/c,a*=r.width/o,i*=r.height/c}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class nT extends Yp{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,l=a+n,o=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,l-=d*this.view.offsetY,o=l-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Vs=-90,ks=1;class Lh extends En{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Mi(Vs,ks,e,n);a.layers=this.layers,this.add(a);const s=new Mi(Vs,ks,e,n);s.layers=this.layers,this.add(s);const r=new Mi(Vs,ks,e,n);r.layers=this.layers,this.add(r);const l=new Mi(Vs,ks,e,n);l.layers=this.layers,this.add(l);const o=new Mi(Vs,ks,e,n);o.layers=this.layers,this.add(o);const c=new Mi(Vs,ks,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,l,o]=n;for(const c of n)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===tu)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,l,o,c,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,u,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class iT extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function g0(t,e,n,i){const a=aT(i);switch(n){case rS:return t*e;case oS:return t*e/a.components*a.byteLength;case Gp:return t*e/a.components*a.byteLength;case Ss:return t*e*2/a.components*a.byteLength;case Vp:return t*e*2/a.components*a.byteLength;case lS:return t*e*3/a.components*a.byteLength;case Ri:return t*e*4/a.components*a.byteLength;case kp:return t*e*4/a.components*a.byteLength;case mc:case gc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _c:case vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(t,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(t,8)*Math.max(e,8)/2;case ah:case sh:case lh:case oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case rh:case Qc:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case yh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bh:case Th:case Ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Jc:case wh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function aT(t){switch(t){case ii:case nS:return{byteLength:1,components:1};case Gl:case iS:case Ni:return{byteLength:2,components:1};case Bp:case Hp:return{byteLength:2,components:4};case Di:case zp:case Ai:return{byteLength:4,components:1};case aS:case sS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ip}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ip);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ES(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function sT(t){const e=new WeakMap;function n(l,o){const c=l.array,d=l.usage,p=c.byteLength,u=t.createBuffer();t.bindBuffer(o,u),t.bufferData(o,c,d),l.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,o,c){const d=o.array,p=o.updateRanges;if(t.bindBuffer(c,l),p.length===0)t.bufferSubData(c,0,d);else{p.sort((h,x)=>h.start-x.start);let u=0;for(let h=1;h<p.length;h++){const x=p[u],S=p[h];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,p[u]=S)}p.length=u+1;for(let h=0,x=p.length;h<x;h++){const S=p[h];t.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}o.clearUpdateRanges()}o.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=e.get(l);o&&(t.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,n(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:a,remove:s,update:r}}var rT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lT=`#ifdef USE_ALPHAHASH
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
#endif`,oT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dT=`#ifdef USE_AOMAP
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
#endif`,hT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pT=`#ifdef USE_BATCHING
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
#endif`,mT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_T=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xT=`#ifdef USE_IRIDESCENCE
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
#endif`,ST=`#ifdef USE_BUMPMAP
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
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wT=`#define PI 3.141592653589793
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
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PT="gl_FragColor = linearToOutputTexel( gl_FragColor );",IT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WT=`#ifdef USE_GRADIENTMAP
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
}`,qT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,QT=`#ifdef USE_ENVMAP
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
#endif`,JT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nA=`PhysicalMaterial material;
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
#endif`,iA=`uniform sampler2D dfgLUT;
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
}`,aA=`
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
#endif`,sA=`#if defined( RE_IndirectDiffuse )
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
#endif`,rA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mA=`#if defined( USE_POINTS_UV )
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
#endif`,gA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_A=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xA=`#if defined( USE_MORPHCOLORS )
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
#endif`,SA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MA=`#ifdef USE_MORPHTARGETS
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
#endif`,yA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,EA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CA=`#ifdef USE_NORMALMAP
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
#endif`,wA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,jA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WA=`#ifdef USE_SKINNING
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
#endif`,qA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YA=`#ifdef USE_SKINNING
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
#endif`,ZA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$A=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform float backgroundBlurriness;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,L1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:rT,alphahash_pars_fragment:lT,alphamap_fragment:oT,alphamap_pars_fragment:cT,alphatest_fragment:uT,alphatest_pars_fragment:fT,aomap_fragment:dT,aomap_pars_fragment:hT,batching_pars_vertex:pT,batching_vertex:mT,begin_vertex:gT,beginnormal_vertex:_T,bsdfs:vT,iridescence_fragment:xT,bumpmap_pars_fragment:ST,clipping_planes_fragment:MT,clipping_planes_pars_fragment:yT,clipping_planes_pars_vertex:ET,clipping_planes_vertex:bT,color_fragment:TT,color_pars_fragment:AT,color_pars_vertex:RT,color_vertex:CT,common:wT,defaultnormal_vertex:DT,displacementmap_pars_vertex:NT,displacementmap_vertex:LT,emissivemap_fragment:UT,emissivemap_pars_fragment:OT,colorspace_fragment:PT,colorspace_pars_fragment:IT,envmap_fragment:FT,envmap_common_pars_fragment:zT,envmap_pars_fragment:BT,envmap_pars_vertex:HT,envmap_physical_pars_fragment:QT,envmap_vertex:GT,fog_vertex:VT,fog_pars_vertex:kT,fog_fragment:XT,fog_pars_fragment:jT,gradientmap_pars_fragment:WT,lightmap_pars_fragment:qT,lights_lambert_fragment:YT,lights_lambert_pars_fragment:ZT,lights_pars_begin:KT,lights_toon_fragment:JT,lights_toon_pars_fragment:$T,lights_phong_fragment:eA,lights_phong_pars_fragment:tA,lights_physical_fragment:nA,lights_physical_pars_fragment:iA,lights_fragment_begin:aA,lights_fragment_maps:sA,lights_fragment_end:rA,lightprobes_pars_fragment:lA,logdepthbuf_fragment:oA,logdepthbuf_pars_fragment:cA,logdepthbuf_pars_vertex:uA,logdepthbuf_vertex:fA,map_fragment:dA,map_pars_fragment:hA,map_particle_fragment:pA,map_particle_pars_fragment:mA,metalnessmap_fragment:gA,metalnessmap_pars_fragment:_A,morphinstance_vertex:vA,morphcolor_vertex:xA,morphnormal_vertex:SA,morphtarget_pars_vertex:MA,morphtarget_vertex:yA,normal_fragment_begin:EA,normal_fragment_maps:bA,normal_pars_fragment:TA,normal_pars_vertex:AA,normal_vertex:RA,normalmap_pars_fragment:CA,clearcoat_normal_fragment_begin:wA,clearcoat_normal_fragment_maps:DA,clearcoat_pars_fragment:NA,iridescence_pars_fragment:LA,opaque_fragment:UA,packing:OA,premultiplied_alpha_fragment:PA,project_vertex:IA,dithering_fragment:FA,dithering_pars_fragment:zA,roughnessmap_fragment:BA,roughnessmap_pars_fragment:HA,shadowmap_pars_fragment:GA,shadowmap_pars_vertex:VA,shadowmap_vertex:kA,shadowmask_pars_fragment:XA,skinbase_vertex:jA,skinning_pars_vertex:WA,skinning_vertex:qA,skinnormal_vertex:YA,specularmap_fragment:ZA,specularmap_pars_fragment:KA,tonemapping_fragment:QA,tonemapping_pars_fragment:JA,transmission_fragment:$A,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:a1,background_vert:s1,background_frag:r1,backgroundCube_vert:l1,backgroundCube_frag:o1,cube_vert:c1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:h1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:_1,linedashed_frag:v1,meshbasic_vert:x1,meshbasic_frag:S1,meshlambert_vert:M1,meshlambert_frag:y1,meshmatcap_vert:E1,meshmatcap_frag:b1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:w1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:L1,points_vert:U1,points_frag:O1,shadow_vert:P1,shadow_frag:I1,sprite_vert:F1,sprite_frag:z1},ye={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},yi={basic:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:xn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:xn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new rt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:xn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:xn([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:xn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:xn([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:xn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:xn([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:xn([ye.common,ye.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:xn([ye.lights,ye.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};yi.physical={uniforms:xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ko={r:0,b:0,g:0},B1=new Ot,bS=new He;bS.set(-1,0,0,0,1,0,0,0,1);function H1(t,e,n,i,a,s){const r=new rt(0);let l=a===!0?0:1,o,c,d=null,p=0,u=null;function h(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const y=g.backgroundBlurriness>0;M=e.get(M,y)}return M}function x(g){let M=!1;const y=h(g);y===null?_(r,l):y&&y.isColor&&(_(y,1),M=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(g,M){const y=h(M);y&&y.isCubeTexture?(c===void 0&&(c=new ys(new ao(1,1,1),new Es({name:"BackgroundCubeMaterial",uniforms:Nr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bS),c.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,(d!==y||p!==y.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,u=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new ys(new Ru(2,2),new Es({name:"BackgroundMaterial",uniforms:Nr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||u!==t.toneMapping)&&(o.material.needsUpdate=!0,d=y,p=y.version,u=t.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))}function _(g,M){g.getRGB(Ko,MS(t)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,M,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,M=1){r.set(g),l=M,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(r,l)},render:x,addToRenderList:S,dispose:f}}function G1(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function l(I,V,Q,O,j){let L=!1;const U=p(I,O,Q,V);s!==U&&(s=U,c(s.object)),L=h(I,O,Q,j),L&&x(I,O,Q,j),j!==null&&e.update(j,t.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,y(I,V,Q,O),j!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function o(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function d(I){return t.deleteVertexArray(I)}function p(I,V,Q,O){const j=O.wireframe===!0;let L=i[V.id];L===void 0&&(L={},i[V.id]=L);const U=I.isInstancedMesh===!0?I.id:0;let W=L[U];W===void 0&&(W={},L[U]=W);let H=W[Q.id];H===void 0&&(H={},W[Q.id]=H);let K=H[j];return K===void 0&&(K=u(o()),H[j]=K),K}function u(I){const V=[],Q=[],O=[];for(let j=0;j<n;j++)V[j]=0,Q[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Q,attributeDivisors:O,object:I,attributes:{},index:null}}function h(I,V,Q,O){const j=s.attributes,L=V.attributes;let U=0;const W=Q.getAttributes();for(const H in W)if(W[H].location>=0){const ae=j[H];let be=L[H];if(be===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(be=I.instanceColor)),ae===void 0||ae.attribute!==be||be&&ae.data!==be.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function x(I,V,Q,O){const j={},L=V.attributes;let U=0;const W=Q.getAttributes();for(const H in W)if(W[H].location>=0){let ae=L[H];ae===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));const be={};be.attribute=ae,ae&&ae.data&&(be.data=ae.data),j[H]=be,U++}s.attributes=j,s.attributesNum=U,s.index=O}function S(){const I=s.newAttributes;for(let V=0,Q=I.length;V<Q;V++)I[V]=0}function _(I){f(I,0)}function f(I,V){const Q=s.newAttributes,O=s.enabledAttributes,j=s.attributeDivisors;Q[I]=1,O[I]===0&&(t.enableVertexAttribArray(I),O[I]=1),j[I]!==V&&(t.vertexAttribDivisor(I,V),j[I]=V)}function g(){const I=s.newAttributes,V=s.enabledAttributes;for(let Q=0,O=V.length;Q<O;Q++)V[Q]!==I[Q]&&(t.disableVertexAttribArray(Q),V[Q]=0)}function M(I,V,Q,O,j,L,U){U===!0?t.vertexAttribIPointer(I,V,Q,j,L):t.vertexAttribPointer(I,V,Q,O,j,L)}function y(I,V,Q,O){S();const j=O.attributes,L=Q.getAttributes(),U=V.defaultAttributeValues;for(const W in L){const H=L[W];if(H.location>=0){let K=j[W];if(K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const ae=K.normalized,be=K.itemSize,se=e.get(K);if(se===void 0)continue;const B=se.buffer,ie=se.type,fe=se.bytesPerElement,ge=ie===t.INT||ie===t.UNSIGNED_INT||K.gpuType===zp;if(K.isInterleavedBufferAttribute){const oe=K.data,we=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,dt=K.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let De=0;De<H.locationSize;De++)f(H.location+De,oe.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<H.locationSize;De++)_(H.location+De);t.bindBuffer(t.ARRAY_BUFFER,B);for(let De=0;De<H.locationSize;De++)M(H.location+De,be/H.locationSize,ie,ae,we*fe,(dt+be/H.locationSize*De)*fe,ge)}else{if(K.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)f(H.location+oe,K.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let oe=0;oe<H.locationSize;oe++)_(H.location+oe);t.bindBuffer(t.ARRAY_BUFFER,B);for(let oe=0;oe<H.locationSize;oe++)M(H.location+oe,be/H.locationSize,ie,ae,be*fe,be/H.locationSize*oe*fe,ge)}}else if(U!==void 0){const ae=U[W];if(ae!==void 0)switch(ae.length){case 2:t.vertexAttrib2fv(H.location,ae);break;case 3:t.vertexAttrib3fv(H.location,ae);break;case 4:t.vertexAttrib4fv(H.location,ae);break;default:t.vertexAttrib1fv(H.location,ae)}}}}g()}function C(){w();for(const I in i){const V=i[I];for(const Q in V){const O=V[Q];for(const j in O){const L=O[j];for(const U in L)d(L[U].object),delete L[U];delete O[j]}}delete i[I]}}function R(I){if(i[I.id]===void 0)return;const V=i[I.id];for(const Q in V){const O=V[Q];for(const j in O){const L=O[j];for(const U in L)d(L[U].object),delete L[U];delete O[j]}}delete i[I.id]}function v(I){for(const V in i){const Q=i[V];for(const O in Q){const j=Q[O];if(j[I.id]===void 0)continue;const L=j[I.id];for(const U in L)d(L[U].object),delete L[U];delete j[I.id]}}}function b(I){for(const V in i){const Q=i[V],O=I.isInstancedMesh===!0?I.id:0,j=Q[O];if(j!==void 0){for(const L in j){const U=j[L];for(const W in U)d(U[W].object),delete U[W];delete j[L]}delete Q[O],Object.keys(Q).length===0&&delete i[V]}}}function w(){D(),r=!0,s!==a&&(s=a,c(s.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:w,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:g}}function V1(t,e,n){let i;function a(o){i=o}function s(o,c){t.drawArrays(i,o,c),n.update(c,i,1)}function r(o,c,d){d!==0&&(t.drawArraysInstanced(i,o,c,d),n.update(c,i,d))}function l(o,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];n.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=l}function k1(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==Ri&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const b=v===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Ai&&!b&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=o(c);d!==c&&(Fe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),R=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,maxSamples:C,samples:R}}function X1(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new Sa,l=new He,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const h=p.length!==0||u||i!==0||a;return a=u,i=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){n=d(p,u,0)},this.setState=function(p,u,h){const x=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,f=t.get(p);if(!a||x===null||x.length===0||s&&!_)s?d(null):c();else{const g=s?0:i,M=g*4;let y=f.clippingState||null;o.value=y,y=d(x,u,M,h);for(let C=0;C!==M;++C)y[C]=n[C];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,u,h,x){const S=p!==null?p.length:0;let _=null;if(S!==0){if(_=o.value,x!==!0||_===null){const f=h+S*4,g=u.matrixWorldInverse;l.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let M=0,y=h;M!==S;++M,y+=4)r.copy(p[M]).applyMatrix4(g,l),r.normal.toArray(_,y),_[y+3]=r.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class Zp extends wi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new vS(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ao(5,5,5),s=new Es({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:pr});s.uniforms.tEquirect.value=n;const r=new ys(a,s),l=n.minFilter;return n.minFilter===Na&&(n.minFilter=Dn),new Lh(1,10,this).update(e,r),n.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const _0=256,j1=3,W1=20,TS=256,AS=16,q1=3,Y1=new q,Z1=new rt;class ru{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lh(1,10,null),this._boxMesh=new ys(new ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:l=Y1}=s,o=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const p=o.autoClear,u=o.autoClearColor,h=o.autoClearDepth,x=o.autoClearStencil,S=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(e.background=o.getClearColor(Z1));const _=new Lh(i,a,d);return _.position.copy(l),_.update(o,e),o.autoClear=p,o.autoClearColor=u,o.autoClearDepth=h,o.autoClearStencil=x,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(_0,xb(e))}_fromTexture(e,n){e.mapping===Cr||e.mapping===Hl?this._setSize(e.image.length===0?_0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=v0(e,!1,!1),i=Math.log2(e)-j1;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=v0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Cr||e.mapping===Hl?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K1(),this._integrationMaterial=Q1());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/AS);for(let r=0;r<=i;r++){const l=ru.lodToRoughness(r,i);if(r>i-q1)s.roughness.value=l,this._renderCube(e,r,this._integrationMaterial);else{const o=l>0?Math.log2(n)+.5*Math.log2(6/(TS*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=J1());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function v0(t,e,n){return new Zp(t,{minFilter:Na,generateMipmaps:e,type:Ni,colorSpace:$c,depthBuffer:n})}function so(t,e,n){return new Es({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:Ln,blending:pr,depthTest:!1,depthWrite:!1})}function K1(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${TS}u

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
	`)}function Q1(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:AS}},`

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
	`)}function J1(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W1}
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
	`)}function x0(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $1(t){let e=new WeakMap,n=new WeakMap,i=null;function a(u,h=!1){return u==null?null:h?r(u):s(u)}function s(u){if(u&&u.isTexture){const h=u.mapping;if(h===gf||h===_f)if(e.has(u)){const x=e.get(u).texture;return l(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const S=new Zp(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),l(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,x=h===gf||h===_f,S=h===Cr||h===Hl;if(x||S){let _=n.get(u);const f=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new ru(t)),_=x?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const g=u.image;return x&&g&&g.height>0||S&&g&&o(g)?(i===null&&(i=new ru(t)),_=x?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",d),_.texture):null}}}return u}function l(u,h){return h===gf?u.mapping=Cr:h===_f&&(u.mapping=Hl),u}function o(u){let h=0;const x=6;for(let S=0;S<x;S++)u[S]!==void 0&&h++;return h===x}function c(u){const h=u.target;h.removeEventListener("dispose",c);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function d(u){const h=u.target;h.removeEventListener("dispose",d);const x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function eR(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&xc("WebGLRenderer: "+i+" extension not supported."),a}}}function tR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",l),delete a[x.id],r.unregister(x);const S=s.get(x);S&&(e.remove(S),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,S){return a[S.id]!==void 0||(S.addEventListener("dispose",l),a[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function d(x){const S=x.attributes;for(const _ in S)e.update(S[_],t.ARRAY_BUFFER)}function p(x){const S=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const g=S!==null?S.array.length:_.array.length/3-1,M=_.count>=65535?_S:gS,y=new M(Math.ceil(g/3)*6,1),C=y.array;if(S!==null){const v=S.array;f=S.version;for(let b=0,w=0;b<g;b+=3){const D=v[b+0],I=v[b+1],V=v[b+2];C[w++]=D,C[w++]=I,C[w++]=I,C[w++]=V,C[w++]=V,C[w++]=D}}else{f=_.version;for(let v=0,b=0;v<g;v+=3){const w=v+0,D=v+1,I=v+2;C[b++]=w,C[b++]=D,C[b++]=D,C[b++]=I,C[b++]=I,C[b++]=w}}y.version=f;const R=s.get(x);R&&e.remove(R),s.set(x,y)}function u(x){const S=s.get(x);if(S){const _=x.index;_!==null&&S.version<_.version&&p(x)}else p(x);return s.get(x)}function h(){for(const x in a){const S=a[x].deref();S!==void 0&&o(S)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function nR(t,e,n){let i;function a(p){i=p}let s,r;function l(p){s=p.type,r=p.bytesPerElement}function o(p,u){t.drawElements(i,u,s,p*r),n.update(u,i,1)}function c(p,u,h){h!==0&&(t.drawElementsInstanced(i,u,s,p*r,h),n.update(u,i,h))}function d(p,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,h);let S=0;for(let _=0;_<h;_++)S+=u[_];n.update(S,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=d}function iR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,l){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:ct("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function aR(t,e,n){const i=new WeakMap,a=new Ut;function s(r,l,o){const c=r.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0;let u=i.get(l);if(u===void 0||u.count!==p){let D=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",D)};var h=D;u!==void 0&&u.texture.dispose();const x=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let y=0;x===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let C=l.attributes.position.count*y,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const v=new Float32Array(C*R*4*p),b=new hS(v,C,R,p);b.type=Ai,b.needsUpdate=!0;const w=y*4;for(let I=0;I<p;I++){const V=f[I],Q=g[I],O=M[I],j=C*R*4*I;for(let L=0;L<V.count;L++){const U=L*w;x===!0&&(a.fromBufferAttribute(V,L),v[j+U+0]=a.x,v[j+U+1]=a.y,v[j+U+2]=a.z,v[j+U+3]=0),S===!0&&(a.fromBufferAttribute(Q,L),v[j+U+4]=a.x,v[j+U+5]=a.y,v[j+U+6]=a.z,v[j+U+7]=0),_===!0&&(a.fromBufferAttribute(O,L),v[j+U+8]=a.x,v[j+U+9]=a.y,v[j+U+10]=a.z,v[j+U+11]=O.itemSize===4?a.w:1)}}u={count:p,texture:b,size:new it(C,R)},i.set(l,u),l.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const S=l.morphTargetsRelative?1:1-x;o.getUniforms().setValue(t,"morphTargetBaseInfluence",S),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function sR(t,e,n,i,a){let s=new WeakMap;function r(c){const d=a.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return u}function l(){s=new WeakMap}function o(c){const d=c.target;d.removeEventListener("dispose",o),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:r,dispose:l}}const rR={[Yx]:"LINEAR_TONE_MAPPING",[Zx]:"REINHARD_TONE_MAPPING",[Kx]:"CINEON_TONE_MAPPING",[Qx]:"ACES_FILMIC_TONE_MAPPING",[$x]:"AGX_TONE_MAPPING",[eS]:"NEUTRAL_TONE_MAPPING",[Jx]:"CUSTOM_TONE_MAPPING"};function lR(t,e,n,i,a,s){const r=new wi(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const d=new _i;d.setAttribute("position",new gi([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new gi([0,2,0,0,2,0],2));const p=new yS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ys(d,p),h=new nT(-1,1,1,-1,0,1);let x=null,S=null,_=!1,f,g=null,M=[],y=!1;this.setSize=function(C,R){r.setSize(C,R),l!==null&&l.setSize(C,R),o!==null&&o.setSize(C,R);for(let v=0;v<M.length;v++){const b=M[v];b.setSize&&b.setSize(C,R)}},this.setEffects=function(C){M=C,y=M.length>0&&M[0].isRenderPass===!0;const R=r.width,v=r.height;M.length>0&&l===null&&(l=new wi(R,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),o=new wi(R,v,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&M.some(w=>w.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new Dr(R,v),s===!0&&(c.format=La,c.type=wr)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let w=0;w<M.length;w++){const D=M[w];D.setSize&&D.setSize(R,v),b&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(C,R){if(_||C.toneMapping===ta&&M.length===0)return!1;if(g=R,R!==null){const v=R.width,b=R.height;(r.width!==v||r.height!==b)&&this.setSize(v,b)}return y===!1&&C.setRenderTarget(r),f=C.toneMapping,C.toneMapping=ta,!0},this.hasRenderPass=function(){return y},this.end=function(C,R){C.toneMapping=f,_=!0;let v=r,b=l;for(let w=0;w<M.length;w++){const D=M[w];D.enabled!==!1&&(D.render(C,b,v,R),D.needsSwap!==!1&&(v=b,b=b===l?o:l))}if(x!==C.outputColorSpace||S!==C.toneMapping){x=C.outputColorSpace,S=C.toneMapping,p.defines={},et.getTransfer(x)===ht&&(p.defines.SRGB_TRANSFER="");const w=rR[S];w&&(p.defines[w]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(g),C.render(u,h),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),d.dispose(),p.dispose()}}const RS=new yn,CS=new Dr(1,1),wS=new xS(1),DS=new hS,NS=new Rb,LS=new vS,M0=[],y0=[],E0=new Float32Array(16),b0=new Float32Array(9),T0=new Float32Array(4);function Vr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=M0[a];if(s===void 0&&(s=new Float32Array(a),M0[a]=s),e!==0){i.toArray(s,0);for(let r=1,l=0;r!==e;++r)l+=n,t[r].toArray(s,l)}return s}function Yt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Cu(t,e){let n=y0[e];n===void 0&&(n=new Int32Array(e),y0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function oR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function cR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function uR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function fR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function dR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;T0.set(i),t.uniformMatrix2fv(this.addr,!1,T0),Zt(n,i)}}function hR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;b0.set(i),t.uniformMatrix3fv(this.addr,!1,b0),Zt(n,i)}}function pR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Yt(n,i))return;E0.set(i),t.uniformMatrix4fv(this.addr,!1,E0),Zt(n,i)}}function mR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function gR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function _R(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function vR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function xR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function SR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function MR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function yR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function wu(t){return t.version===0&&(t.compareFunction=fS,t.needsUpdate=!0),t}function ER(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=wu(CS):s=RS,n.setTexture2D(e||s,a)}function bR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||NS,a)}function TR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=wu(wS):s=LS,n.setTextureCube(e||s,a)}function AR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||DS,a)}function RR(t){switch(t){case 5126:return oR;case 35664:return cR;case 35665:return uR;case 35666:return fR;case 35674:return dR;case 35675:return hR;case 35676:return pR;case 5124:case 35670:return mR;case 35667:case 35671:return gR;case 35668:case 35672:return _R;case 35669:case 35673:return vR;case 5125:return xR;case 36294:return SR;case 36295:return MR;case 36296:return yR;case 35678:case 36198:case 36298:case 36306:case 35682:return ER;case 35679:case 36299:case 36307:return bR;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return AR}}function CR(t,e){t.uniform1fv(this.addr,e)}function wR(t,e){const n=Vr(e,this.size,2);t.uniform2fv(this.addr,n)}function DR(t,e){const n=Vr(e,this.size,3);t.uniform3fv(this.addr,n)}function NR(t,e){const n=Vr(e,this.size,4);t.uniform4fv(this.addr,n)}function LR(t,e){const n=Vr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function UR(t,e){const n=Vr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function OR(t,e){const n=Vr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PR(t,e){t.uniform1iv(this.addr,e)}function IR(t,e){t.uniform2iv(this.addr,e)}function FR(t,e){t.uniform3iv(this.addr,e)}function zR(t,e){t.uniform4iv(this.addr,e)}function BR(t,e){t.uniform1uiv(this.addr,e)}function HR(t,e){t.uniform2uiv(this.addr,e)}function GR(t,e){t.uniform3uiv(this.addr,e)}function VR(t,e){t.uniform4uiv(this.addr,e)}function kR(t,e,n){const i=this.cache,a=e.length,s=Cu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=wu(CS):r=RS;for(let l=0;l!==a;++l)n.setTexture2D(e[l]||r,s[l])}function XR(t,e,n){const i=this.cache,a=e.length,s=Cu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||NS,s[r])}function jR(t,e,n){const i=this.cache,a=e.length,s=Cu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=wu(wS):r=LS;for(let l=0;l!==a;++l)n.setTextureCube(e[l]||r,s[l])}function WR(t,e,n){const i=this.cache,a=e.length,s=Cu(n,a);Yt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||DS,s[r])}function qR(t){switch(t){case 5126:return CR;case 35664:return wR;case 35665:return DR;case 35666:return NR;case 35674:return LR;case 35675:return UR;case 35676:return OR;case 5124:case 35670:return PR;case 35667:case 35671:return IR;case 35668:case 35672:return FR;case 35669:case 35673:return zR;case 5125:return BR;case 36294:return HR;case 36295:return GR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return kR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return jR;case 36289:case 36303:case 36311:case 36292:return WR}}class YR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=RR(n.type)}}class ZR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qR(n.type)}}class KR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const l=a[s];l.setValue(e,n[l.id],i)}}}const kf=/(\w+)(\])?(\[|\.)?/g;function A0(t,e){t.seq.push(e),t.map[e.id]=e}function QR(t,e,n){const i=t.name,a=i.length;for(kf.lastIndex=0;;){const s=kf.exec(i),r=kf.lastIndex;let l=s[1];const o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===a){A0(n,c===void 0?new YR(l,t,e):new ZR(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new KR(l),A0(n,p)),n=p}}}class Sc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const l=e.getActiveUniform(n,r),o=e.getUniformLocation(n,l.name);QR(l,o,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const l=n[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function R0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const JR=37297;let $R=0;function eC(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${n[r]}`)}return i.join(`
`)}const C0=new He;function tC(t){et._getMatrix(C0,et.workingColorSpace,t);const e=`mat3( ${C0.elements.map(n=>n.toFixed(4))} )`;switch(et.getTransfer(t)){case eu:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function w0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const l=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+eC(t.getShaderSource(e),l)}else return s}function nC(t,e){const n=tC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iC={[Yx]:"Linear",[Zx]:"Reinhard",[Kx]:"Cineon",[Qx]:"ACESFilmic",[$x]:"AgX",[eS]:"Neutral",[Jx]:"Custom"};function aC(t,e){const n=iC[e];return n===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Qo=new q;function sC(){et.getLuminanceCoefficients(Qo);const t=Qo.x.toFixed(4),e=Qo.y.toFixed(4),n=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rC(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function lC(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function oC(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:l}}return n}function cl(t){return t!==""}function D0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function N0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(t){return t.replace(cC,uC)}function uC(t,e){const n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(n)}const fC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(t){return t.replace(fC,dC)}function dC(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function U0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const hC={[pc]:"SHADOWMAP_TYPE_PCF",[ol]:"SHADOWMAP_TYPE_VSM"};function pC(t){return hC[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mC={[Hl]:"ENVMAP_MODE_REFRACTION"};function gC(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":mC[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _C={[qx]:"ENVMAP_BLENDING_MULTIPLY",[nb]:"ENVMAP_BLENDING_MIX",[ib]:"ENVMAP_BLENDING_ADD"};function vC(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":_C[t.combine]||"ENVMAP_BLENDING_NONE"}function xC(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,l=n.fragmentShader;const o=pC(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=gC(n),p=vC(n),u=rC(n),h=lC(s),x=a.createProgram();let S,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(cl).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(cl).join(`
`),_.length>0&&(_+=`
`)):(S=[U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),_=[U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ta?"#define TONE_MAPPING":"",n.toneMapping!==ta?qe.tonemapping_pars_fragment:"",n.toneMapping!==ta?aC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,nC("linearToOutputTexel",n.outputColorSpace),sC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cl).join(`
`)),r=Uh(r),r=D0(r,n),r=N0(r,n),l=Uh(l),l=D0(l,n),l=N0(l,n),r=L0(r),l=L0(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===Vg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=f+S+r,M=f+_+l,y=R0(a,a.VERTEX_SHADER,g),C=R0(a,a.FRAGMENT_SHADER,M);a.attachShader(x,y),a.attachShader(x,C),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function R(D){if(t.debug.checkShaderErrors){const I=a.getProgramInfoLog(x)||"",V=a.getShaderInfoLog(y)||"",Q=a.getShaderInfoLog(C)||"",O=I.trim(),j=V.trim(),L=Q.trim();let U=!0,W=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,C);else{const H=w0(a,y,"vertex"),K=w0(a,C,"fragment");ct("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+H+`
`+K)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(j===""||L==="")&&(W=!1);W&&(D.diagnostics={runnable:U,programLog:O,vertexShader:{log:j,prefix:S},fragmentShader:{log:L,prefix:_}})}a.deleteShader(y),a.deleteShader(C),v=new Sc(a,x),b=oC(a,x)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(x,JR)),w},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$R++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}let SC=0;class MC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new yC(e),n.set(e,i)),i}}class yC{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}}function EC(t){return t===Ss||t===Qc||t===Jc}function bC(t,e,n,i,a,s){const r=new pS,l=new MC,o=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return o.add(v),v===0?"uv":`uv${v}`}function x(v,b,w,D,I,V){const Q=D.fog,O=I.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||j,L),W=u[v.type];let H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=K!==void 0?K.length:0;let be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let se,B,ie,fe;if(W){const ce=yi[W];se=ce.vertexShader,B=ce.fragmentShader}else{se=v.vertexShader,B=v.fragmentShader;const ce=l.getVertexShaderStage(v),Ve=l.getFragmentShaderStage(v);l.update(v,ce,Ve),ie=ce.id,fe=Ve.id}const ge=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,De=!!v.map,Be=!!v.matcap,Ke=!!U,Pe=Ke&&U.isPMREMTexture===!0,gt=!!v.aoMap,Xe=!!v.lightMap,wt=!!v.bumpMap&&v.wireframe===!1,st=!!v.normalMap,mn=!!v.displacementMap,Ft=!!v.emissiveMap,un=!!v.metalnessMap,Tn=!!v.roughnessMap,Kt=v.anisotropy>0,F=v.clearcoat>0,gn=v.diffuseRoughness>0,xt=v.dispersion>0,St=v.retroreflectivity>0,Se=v.iridescence>0,lt=v.sheen>0,Ue=v.transmission>0,Ie=Kt&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,le=gn&&!!v.diffuseRoughnessMap,te=Se&&!!v.iridescenceMap,he=Se&&!!v.iridescenceThicknessMap,ve=lt&&!!v.sheenColorMap,J=lt&&!!v.sheenRoughnessMap,$=!!v.specularMap,_e=!!v.specularColorMap,N=!!v.specularIntensityMap,ee=Ue&&!!v.transmissionMap,Z=Ue&&!!v.thicknessMap,pe=!!v.gradientMap,re=!!v.alphaMap,me=v.alphaTest>0,Ne=!!v.alphaHash,je=!!v.extensions;let z=ta;v.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(z=t.toneMapping);const de=Pe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ae={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:B,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:ge===null?t.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:Be,envMap:Ke,envMapMode:Ke&&U.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?de.length-1:null,envMapSize:Pe?de[0].width:null,aoMap:gt,lightMap:Xe,bumpMap:wt,normalMap:st,displacementMap:mn,emissiveMap:Ft,normalMapObjectSpace:st&&v.normalMapType===rb,normalMapTangentSpace:st&&v.normalMapType===Gg,packedNormalMap:st&&v.normalMapType===Gg&&EC(v.normalMap.format),metalnessMap:un,roughnessMap:Tn,anisotropy:Kt,anisotropyMap:Ie,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:gn,diffuseRoughnessMap:le,dispersion:xt,retroreflection:St,iridescence:Se,iridescenceMap:te,iridescenceThicknessMap:he,sheen:lt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:$,specularColorMap:_e,specularIntensityMap:N,transmission:Ue,transmissionMap:ee,thicknessMap:Z,gradientMap:pe,opaque:v.transparent===!1&&v.blending===bl&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:Ne,combine:v.combine,mapUv:De&&h(v.map.channel),aoMapUv:gt&&h(v.aoMap.channel),lightMapUv:Xe&&h(v.lightMap.channel),bumpMapUv:wt&&h(v.bumpMap.channel),normalMapUv:st&&h(v.normalMap.channel),displacementMapUv:mn&&h(v.displacementMap.channel),emissiveMapUv:Ft&&h(v.emissiveMap.channel),metalnessMapUv:un&&h(v.metalnessMap.channel),roughnessMapUv:Tn&&h(v.roughnessMap.channel),anisotropyMapUv:Ie&&h(v.anisotropyMap.channel),clearcoatMapUv:A&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(v.sheenRoughnessMap.channel),specularMapUv:$&&h(v.specularMap.channel),specularColorMapUv:_e&&h(v.specularColorMap.channel),specularIntensityMapUv:N&&h(v.specularIntensityMap.channel),transmissionMapUv:ee&&h(v.transmissionMap.channel),thicknessMapUv:Z&&h(v.thicknessMap.channel),alphaMapUv:re&&h(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(st||Kt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(De||re),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:z,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qi,flipSided:v.side===Ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=o.has(1),Ae.vertexUv2s=o.has(2),Ae.vertexUv3s=o.has(3),o.clear(),Ae}function S(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)b.push(w),b.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(_(b,v),f(b,v),b.push(t.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function g(v){const b=u[v.type];let w;if(b){const D=yi[b];w=Qb.clone(D.uniforms)}else w=v.uniforms;return w}function M(v,b){let w=d.get(b);return w!==void 0?++w.usedTimes:(w=new xC(t,b,v,a),c.push(w),d.set(b,w)),w}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function C(v){l.remove(v)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:g,acquireProgram:M,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:R}}function TC(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let l=t.get(r);return l===void 0&&(l={},t.set(r,l)),l}function i(r){t.delete(r)}function a(r,l,o){t.get(r)[l]=o}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function AC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function O0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function P0(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function l(u,h,x,S,_,f){let g=t[e];return g===void 0?(g={id:u.id,object:u,geometry:h,material:x,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:f},t[e]=g):(g.id=u.id,g.object=u,g.geometry=h,g.material=x,g.materialVariant=r(u),g.groupOrder=S,g.renderOrder=u.renderOrder,g.z=_,g.group=f),e++,g}function o(u,h,x,S,_,f,g){g.reversedDepth===!0&&(_=-_);const M=l(u,h,x,S,_,f);x.transmission>0?i.push(M):x.transparent===!0?a.push(M):n.push(M)}function c(u,h,x,S,_,f){const g=l(u,h,x,S,_,f);x.transmission>0?i.unshift(g):x.transparent===!0?a.unshift(g):n.unshift(g)}function d(u,h){n.length>1&&n.sort(u||AC),i.length>1&&i.sort(h||O0),a.length>1&&a.sort(h||O0)}function p(){for(let u=e,h=t.length;u<h;u++){const x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:o,unshift:c,finish:p,sort:d}}function RC(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new P0,t.set(i,[r])):a>=s.length?(r=new P0,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function CC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new rt};break;case"SpotLight":n={position:new q,direction:new q,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":n={color:new rt,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function wC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let DC=0;function NC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function LC(t){const e=new CC,n=wC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const a=new q,s=new Ot,r=new Ot;function l(c){let d=0,p=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let h=0,x=0,S=0,_=0,f=0,g=0,M=0,y=0,C=0,R=0,v=0,b=0,w=0,D=0;c.sort(NC);for(let V=0,Q=c.length;V<Q;V++){const O=c[V],j=O.color,L=O.intensity,U=O.distance;let W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ss?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=j.r*L,p+=j.g*L,u+=j.b*L;else if(O.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(O.sh.coefficients[H],L);D++}else if(O.isSunLight){const H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const K=O.shadow,ae=n.get(O);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=ae,i.sunShadowMap[x]=W;const be=K.getViewportCount();for(let se=0;se<be;se++)i.sunShadowMatrix[S+se]=K.getMatrix(se),i.sunShadowCascade[S+se]=K._cascadeData[se];S+=be,x++}i.sun[h]=H,h++}else if(O.isDirectionalLight){const H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const K=O.shadow,ae=n.get(O);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,i.directionalShadow[_]=ae,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=O.shadow.matrix,C++}i.directional[_]=H,_++}else if(O.isSpotLight){const H=e.get(O);H.position.setFromMatrixPosition(O.matrixWorld),H.color.copy(j).multiplyScalar(L),H.distance=U,H.coneCos=Math.cos(O.angle),H.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),H.decay=O.decay,i.spot[g]=H;const K=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,K.updateMatrices(O),O.castShadow&&w++),i.spotLightMatrix[g]=K.matrix,O.castShadow){const ae=n.get(O);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,i.spotShadow[g]=ae,i.spotShadowMap[g]=W,v++}g++}else if(O.isRectAreaLight){const H=e.get(O);H.color.copy(j).multiplyScalar(L),H.halfWidth.set(O.width*.5,0,0),H.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=H,M++}else if(O.isPointLight){const H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),H.distance=O.distance,H.decay=O.decay,O.castShadow){const K=O.shadow,ae=n.get(O);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,ae.shadowCameraNear=K.camera.near,ae.shadowCameraFar=K.camera.far,i.pointShadow[f]=ae,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=O.shadow.matrix,R++}i.point[f]=H,f++}else if(O.isHemisphereLight){const H=e.get(O);H.skyColor.copy(O.color).multiplyScalar(L),H.groundColor.copy(O.groundColor).multiplyScalar(L),i.hemi[y]=H,y++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;const I=i.hash;(I.sunLength!==h||I.directionalLength!==_||I.pointLength!==f||I.spotLength!==g||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==R||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==D)&&(i.sun.length=h,i.directional.length=_,i.spot.length=g,i.rectArea.length=M,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=D,I.sunLength=h,I.directionalLength=_,I.pointLength=f,I.spotLength=g,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=R,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=D,i.version=DC++)}function o(c,d){let p=0,u=0,h=0,x=0,S=0,_=0;const f=d.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const y=c[g];if(y.isSunLight){const C=i.sun[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),p++}else if(y.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),u++}else if(y.isSpotLight){const C=i.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),x++}else if(y.isRectAreaLight){const C=i.rectArea[S];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){const C=i.point[h];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){const C=i.hemi[_];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),_++}}}return{setup:l,setupView:o,state:i}}function I0(t){const e=new LC(t),n=[],i=[],a=[];function s(p){d.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function l(p){i.push(p)}function o(){e.setup(n),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(n,p)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function UC(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let l;return r===void 0?(l=new I0(t),e.set(a,[l])):s>=r.length?(l=new I0(t),r.push(l)):l=r[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const OC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PC=`uniform sampler2D shadow_pass;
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
}`,IC=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],FC=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],F0=new Ot,nl=new q,Xf=new q;function zC(t,e,n){let i=new iu;const a=new it,s=new it,r=new Ut,l=new eT,o=new tT,c={},d=n.maxTextureSize,p={[xs]:Ln,[Ln]:xs,[qi]:qi},u=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:OC,fragmentShader:PC}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const x=new _i;x.setAttribute("position",new Va(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ys(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let f=this.type;this.render=function(R,v,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===BE&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pc);const w=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;V.setBlending(pr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Q=f!==this.type;Q&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(j=>j.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,j=R.length;O<j;O++){const L=R[O],U=L.shadow;if(U===void 0){Fe("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);const W=U.getFrameExtents();a.multiply(W),s.copy(U.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/W.x),a.x=s.x*W.x,U.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/W.y),a.y=s.y*W.y,U.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||Q===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ol){if(L.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new wi(a.x,a.y,{format:Ss,type:Ni,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Dr(a.x,a.y,Ai),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=qa,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else L.isPointLight?(U.map=new Zp(a.x),U.map.depthTexture=new xS(a.x,Di)):(U.map=new wi(a.x,a.y),U.map.depthTexture=new Dr(a.x,a.y,Di)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=qa,this.type===pc?(U.map.depthTexture.compareFunction=H?uS:cS,U.map.depthTexture.minFilter=Dn,U.map.depthTexture.magFilter=Dn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);const K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,b);const ae=U.camera.layers.mask&4294967294?U.camera.layers:b.layers;for(let be=0;be<K;be++){const se=U.getCamera(be);if(L.isPointLight){const B=U.camera,ie=U.matrix,fe=L.distance||B.far;fe!==B.far&&(B.far=fe,B.updateProjectionMatrix()),nl.setFromMatrixPosition(L.matrixWorld),B.position.copy(nl),Xf.copy(B.position),Xf.add(IC[be]),B.up.copy(FC[be]),B.lookAt(Xf),B.updateMatrixWorld(),ie.makeTranslation(-nl.x,-nl.y,-nl.z),F0.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),U._frustum.setFromProjectionMatrix(F0,B.coordinateSystem,B.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,be),t.clear();else{be===0&&(t.setRenderTarget(U.map),t.clear());const B=U.getViewport(be);r.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),V.viewport(r)}i=U.getFrustum(be),y(v,b,se,L,ae,this.type)}U.isPointLightShadow!==!0&&this.type===ol&&g(U,b),U.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(w,D,I)};function g(R,v){const b=e.update(S);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new wi(a.x,a.y,{format:Ss,type:Ni}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(v,null,b,u,S,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(v,null,b,h,S,null)}function M(R,v,b,w){let D=null;const I=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)D=I;else if(D=b.isPointLight===!0?o:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const V=D.uuid,Q=v.uuid;let O=c[V];O===void 0&&(O={},c[V]=O);let j=O[Q];j===void 0&&(j=D.clone(),O[Q]=j,v.addEventListener("dispose",C)),D=j}if(D.visible=v.visible,D.wireframe=v.wireframe,w===ol?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:p[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const V=t.properties.get(D);V.light=b}return D}function y(R,v,b,w,D,I){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===ol)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const O=e.update(R),j=R.material;if(Array.isArray(j)){const L=O.groups;for(let U=0,W=L.length;U<W;U++){const H=L[U],K=j[H.materialIndex];if(K&&K.visible){const ae=M(R,K,w,I);R.onBeforeShadow(t,R,v,b,O,ae,H),t.renderBufferDirect(b,null,O,ae,R,H),R.onAfterShadow(t,R,v,b,O,ae,H)}}}else if(j.visible){const L=M(R,j,w,I);R.onBeforeShadow(t,R,v,b,O,L,null),t.renderBufferDirect(b,null,O,L,R,null),R.onAfterShadow(t,R,v,b,O,L,null)}}const Q=R.children;for(let O=0,j=Q.length;O<j;O++)y(Q[O],v,b,w,D,I)}function C(R){R.target.removeEventListener("dispose",C);for(const b in c){const w=c[b],D=R.target.uuid;D in w&&(w[D].dispose(),delete w[D])}}}function BC(t,e){function n(){let N=!1;const ee=new Ut;let Z=null;const pe=new Ut(0,0,0,0);return{setMask:function(re){Z!==re&&!N&&(t.colorMask(re,re,re,re),Z=re)},setLocked:function(re){N=re},setClear:function(re,me,Ne,je,z){z===!0&&(re*=je,me*=je,Ne*=je),ee.set(re,me,Ne,je),pe.equals(ee)===!1&&(t.clearColor(re,me,Ne,je),pe.copy(ee))},reset:function(){N=!1,Z=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,Z=null,pe=null,re=null;return{setReversed:function(me){if(ee!==me){const Ne=e.get("EXT_clip_control");me?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ee=me;const je=re;re=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(me){me?oe(t.DEPTH_TEST):we(t.DEPTH_TEST)},setMask:function(me){Z!==me&&!N&&(t.depthMask(me),Z=me)},setFunc:function(me){if(ee&&(me=_b[me]),pe!==me){switch(me){case jd:t.depthFunc(t.NEVER);break;case Wd:t.depthFunc(t.ALWAYS);break;case qd:t.depthFunc(t.LESS);break;case Bl:t.depthFunc(t.LEQUAL);break;case Yd:t.depthFunc(t.EQUAL);break;case Zd:t.depthFunc(t.GEQUAL);break;case Kd:t.depthFunc(t.GREATER);break;case Qd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pe=me}},setLocked:function(me){N=me},setClear:function(me){re!==me&&(re=me,ee&&(me=1-me),t.clearDepth(me))},reset:function(){N=!1,Z=null,pe=null,re=null,ee=!1}}}function a(){let N=!1,ee=null,Z=null,pe=null,re=null,me=null,Ne=null,je=null,z=null;return{setTest:function(de){N||(de?oe(t.STENCIL_TEST):we(t.STENCIL_TEST))},setMask:function(de){ee!==de&&!N&&(t.stencilMask(de),ee=de)},setFunc:function(de,Ae,ce){(Z!==de||pe!==Ae||re!==ce)&&(t.stencilFunc(de,Ae,ce),Z=de,pe=Ae,re=ce)},setOp:function(de,Ae,ce){(me!==de||Ne!==Ae||je!==ce)&&(t.stencilOp(de,Ae,ce),me=de,Ne=Ae,je=ce)},setLocked:function(de){N=de},setClear:function(de){z!==de&&(t.clearStencil(de),z=de)},reset:function(){N=!1,ee=null,Z=null,pe=null,re=null,me=null,Ne=null,je=null,z=null}}}const s=new n,r=new i,l=new a;let o={};const c=new WeakMap;let d={},p={},u={},h=new WeakMap,x=[],S=null,_=!1,f=null,g=null,M=null,y=null,C=null,R=null,v=null,b=new rt(0,0,0),w=0,D=!1,I=null,V=null,Q=null,O=null,j=null;const L=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=W>=2);let K=null,ae={};const be=t.getParameter(t.SCISSOR_BOX),se=t.getParameter(t.VIEWPORT),B=new Ut().fromArray(be),ie=new Ut().fromArray(se);function fe(N,ee,Z,pe){const re=new Uint8Array(4),me=t.createTexture();t.bindTexture(N,me),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<Z;Ne++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,pe,0,t.RGBA,t.UNSIGNED_BYTE,re):t.texImage2D(ee+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,re);return me}const ge={};ge[t.TEXTURE_2D]=fe(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=fe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[t.TEXTURE_2D_ARRAY]=fe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=fe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),l.setClear(0),oe(t.DEPTH_TEST),r.setFunc(Bl),wt(!1),st(Fg),oe(t.CULL_FACE),gt(pr);function oe(N){d[N]!==!0&&(t.enable(N),d[N]=!0)}function we(N){d[N]!==!1&&(t.disable(N),d[N]=!1)}function dt(N,ee){return u[N]!==ee?(t.bindFramebuffer(N,ee),u[N]=ee,N===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ee),N===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ee),!0):!1}function De(N,ee){let Z=x,pe=!1;if(N){Z=h.get(ee),Z===void 0&&(Z=[],h.set(ee,Z));const re=N.textures;if(Z.length!==re.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let me=0,Ne=re.length;me<Ne;me++)Z[me]=t.COLOR_ATTACHMENT0+me;Z.length=re.length,pe=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,pe=!0);pe&&t.drawBuffers(Z)}function Be(N){return S!==N?(t.useProgram(N),S=N,!0):!1}const Ke={[os]:t.FUNC_ADD,[HE]:t.FUNC_SUBTRACT,[GE]:t.FUNC_REVERSE_SUBTRACT};Ke[VE]=t.MIN,Ke[kE]=t.MAX;const Pe={[XE]:t.ZERO,[Xd]:t.ONE,[jE]:t.SRC_COLOR,[Fp]:t.SRC_ALPHA,[QE]:t.SRC_ALPHA_SATURATE,[ZE]:t.DST_COLOR,[qE]:t.DST_ALPHA,[WE]:t.ONE_MINUS_SRC_COLOR,[Kc]:t.ONE_MINUS_SRC_ALPHA,[KE]:t.ONE_MINUS_DST_COLOR,[YE]:t.ONE_MINUS_DST_ALPHA,[JE]:t.CONSTANT_COLOR,[$E]:t.ONE_MINUS_CONSTANT_COLOR,[eb]:t.CONSTANT_ALPHA,[tb]:t.ONE_MINUS_CONSTANT_ALPHA};function gt(N,ee,Z,pe,re,me,Ne,je,z,de){if(N===pr){_===!0&&(we(t.BLEND),_=!1);return}if(_===!1&&(oe(t.BLEND),_=!0),N!==Wx){if(N!==f||de!==D){if((g!==os||C!==os)&&(t.blendEquation(t.FUNC_ADD),g=os,C=os),de)switch(N){case bl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zg:t.blendFunc(t.ONE,t.ONE);break;case Bg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",N);break}else switch(N){case bl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Bg:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hg:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",N);break}M=null,y=null,R=null,v=null,b.set(0,0,0),w=0,f=N,D=de}return}re=re||ee,me=me||Z,Ne=Ne||pe,(ee!==g||re!==C)&&(t.blendEquationSeparate(Ke[ee],Ke[re]),g=ee,C=re),(Z!==M||pe!==y||me!==R||Ne!==v)&&(t.blendFuncSeparate(Pe[Z],Pe[pe],Pe[me],Pe[Ne]),M=Z,y=pe,R=me,v=Ne),(je.equals(b)===!1||z!==w)&&(t.blendColor(je.r,je.g,je.b,z),b.copy(je),w=z),f=N,D=!1}function Xe(N,ee){N.side===qi?we(t.CULL_FACE):oe(t.CULL_FACE);let Z=N.side===Ln;ee&&(Z=!Z),wt(Z),N.blending===bl&&N.transparent===!1?gt(pr):gt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const pe=N.stencilWrite;l.setTest(pe),pe&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):we(t.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){I!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),I=N)}function st(N){N!==FE?(oe(t.CULL_FACE),N!==V&&(N===Fg?t.cullFace(t.BACK):N===zE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):we(t.CULL_FACE),V=N}function mn(N){N!==Q&&(U&&t.lineWidth(N),Q=N)}function Ft(N,ee,Z){N?(oe(t.POLYGON_OFFSET_FILL),(O!==ee||j!==Z)&&(O=ee,j=Z,r.getReversed()&&(ee=-ee,Z=-Z),t.polygonOffset(ee,Z))):we(t.POLYGON_OFFSET_FILL)}function un(N){N?oe(t.SCISSOR_TEST):we(t.SCISSOR_TEST)}function Tn(N){N===void 0&&(N=t.TEXTURE0+L-1),K!==N&&(t.activeTexture(N),K=N)}function Kt(N,ee,Z){Z===void 0&&(K===null?Z=t.TEXTURE0+L-1:Z=K);let pe=ae[Z];pe===void 0&&(pe={type:void 0,texture:void 0},ae[Z]=pe),(pe.type!==N||pe.texture!==ee)&&(K!==Z&&(t.activeTexture(Z),K=Z),t.bindTexture(N,ee||ge[N]),pe.type=N,pe.texture=ee)}function F(){const N=ae[K];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function gn(){try{t.compressedTexImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function xt(){try{t.compressedTexImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function St(){try{t.texSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Se(){try{t.texSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function lt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Ie(){try{t.texStorage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function A(){try{t.texStorage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function E(){try{t.texImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function G(){try{t.texImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function le(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function te(N,ee){p[N]!==ee&&(t.pixelStorei(N,ee),p[N]=ee)}function he(N){B.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),B.copy(N))}function ve(N){ie.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ie.copy(N))}function J(N,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let pe=Z.get(N);pe===void 0&&(pe=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,pe,pe),Z.set(N,pe))}function $(N,ee,Z){const re=c.get(ee).get(N);o[re]!==Z&&(t.bindBufferBase(t.UNIFORM_BUFFER,re,Z),o[re]=Z)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},K=null,ae={},u={},o={},h=new WeakMap,x=[],S=null,_=!1,f=null,g=null,M=null,y=null,C=null,R=null,v=null,b=new rt(0,0,0),w=0,D=!1,I=null,V=null,Q=null,O=null,j=null,B.set(0,0,t.canvas.width,t.canvas.height),ie.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),l.reset()}return{buffers:{color:s,depth:r,stencil:l},enable:oe,disable:we,bindFramebuffer:dt,drawBuffers:De,useProgram:Be,setBlending:gt,setMaterial:Xe,setFlipSided:wt,setCullFace:st,setLineWidth:mn,setPolygonOffset:Ft,setScissorTest:un,activeTexture:Tn,bindTexture:Kt,unbindTexture:F,compressedTexImage2D:gn,compressedTexImage3D:xt,texImage2D:E,texImage3D:G,pixelStorei:te,getParameter:le,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Ie,texStorage3D:A,texSubImage2D:St,texSubImage3D:Se,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ue,scissor:he,viewport:ve,reset:_e}}function HC(t,e,n,i,a,s,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,d=new WeakMap,p=new Set;let u;const h=new WeakMap,x=new Set,S=new FinalizationRegistry(A=>x.delete(A));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,E){return _?new OffscreenCanvas(A,E):nu("canvas")}function g(A,E,G){let le=1;const te=Ie(A);if((te.width>G||te.height>G)&&(le=G/Math.max(te.width,te.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(le*te.width),ve=Math.floor(le*te.height);u===void 0&&(u=f(he,ve));const J=E?f(he,ve):u;return J.width=he,J.height=ve,J.getContext("2d").drawImage(A,0,0,he,ve),Fe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ve+")."),J}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){t.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(A,E,G,le,te,he=!1){if(A!==null){if(t[A]!==void 0)return t[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(G===t.FLOAT&&(J=t.R32F),G===t.HALF_FLOAT&&(J=t.R16F),G===t.UNSIGNED_BYTE&&(J=t.R8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),G===t.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),E===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.R8UI),G===t.UNSIGNED_SHORT&&(J=t.R16UI),G===t.UNSIGNED_INT&&(J=t.R32UI),G===t.BYTE&&(J=t.R8I),G===t.SHORT&&(J=t.R16I),G===t.INT&&(J=t.R32I)),E===t.RG&&(G===t.FLOAT&&(J=t.RG32F),G===t.HALF_FLOAT&&(J=t.RG16F),G===t.UNSIGNED_BYTE&&(J=t.RG8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),G===t.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RG8UI),G===t.UNSIGNED_SHORT&&(J=t.RG16UI),G===t.UNSIGNED_INT&&(J=t.RG32UI),G===t.BYTE&&(J=t.RG8I),G===t.SHORT&&(J=t.RG16I),G===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RGB8UI),G===t.UNSIGNED_SHORT&&(J=t.RGB16UI),G===t.UNSIGNED_INT&&(J=t.RGB32UI),G===t.BYTE&&(J=t.RGB8I),G===t.SHORT&&(J=t.RGB16I),G===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),G===t.UNSIGNED_INT&&(J=t.RGBA32UI),G===t.BYTE&&(J=t.RGBA8I),G===t.SHORT&&(J=t.RGBA16I),G===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(G===t.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),G===t.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),G===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){const $=he?eu:et.getTransfer(te);G===t.FLOAT&&(J=t.RGBA32F),G===t.HALF_FLOAT&&(J=t.RGBA16F),G===t.UNSIGNED_BYTE&&(J=$===ht?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),G===t.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),G===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(A,E){let G;return A?E===null||E===Di||E===wr?G=t.DEPTH24_STENCIL8:E===Ai?G=t.DEPTH32F_STENCIL8:E===Gl&&(G=t.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Di||E===wr?G=t.DEPTH_COMPONENT24:E===Ai?G=t.DEPTH_COMPONENT32F:E===Gl&&(G=t.DEPTH_COMPONENT16),G}function b(A,E){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function w(A){const E=new WeakRef(A);i.get(A).__ref=E,x.add(E),S.register(A,E,E)}function D(A){const E=i.get(A).__ref;E!==void 0&&(x.delete(E),S.unregister(E))}function I(A){Q(A.target)}function V(A){O(A.target)}function Q(A){A.removeEventListener("dispose",I),D(A),L(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&p.delete(A)}function O(A){A.removeEventListener("dispose",V),D(A),W(A)}function j(){for(const A of x){const E=A.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):Q(E))}x.clear(),p.clear()}function L(A){const E=i.get(A);if(E.__webglInit===void 0)return;const G=A.source,le=h.get(G);if(le){const te=le[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(A),Object.keys(le).length===0&&h.delete(G)}i.remove(A)}function U(A){const E=i.get(A);t.deleteTexture(E.__webglTexture);const G=A.source,le=h.get(G);delete le[E.__cacheKey],r.memory.textures--}function W(A){const E=i.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&Q(G),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let he=0;he<E.__webglFramebuffer[te].length;he++)t.deleteFramebuffer(E.__webglFramebuffer[te][he]);else t.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)t.deleteFramebuffer(E.__webglFramebuffer[te]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const le=A.textures;for(let te=0,he=le.length;te<he;te++){const ve=i.get(le[te]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(le[te])}i.remove(A)}let H=0;function K(){H=0}function ae(){return H}function be(A){H=A}function se(){const A=H;return A>=a.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),H+=1,A}function B(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function ie(A,E){const G=i.get(A);if(A.isVideoTexture&&lt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const le=A.image;if(le===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(G,A,E);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+E)}function fe(A,E){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Xe(G,A,E);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+E)}function ge(A,E){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Xe(G,A,E);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+E)}function oe(A,E){const G=i.get(A);if(A.version>0&&G.__version!==A.version){wt(G,A,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+E)}const we={[Jd]:t.REPEAT,[Qi]:t.CLAMP_TO_EDGE,[$d]:t.MIRRORED_REPEAT},dt={[on]:t.NEAREST,[ab]:t.NEAREST_MIPMAP_NEAREST,[To]:t.NEAREST_MIPMAP_LINEAR,[Dn]:t.LINEAR,[vf]:t.LINEAR_MIPMAP_NEAREST,[Na]:t.LINEAR_MIPMAP_LINEAR},De={[ob]:t.NEVER,[fS]:t.ALWAYS,[cb]:t.LESS,[cS]:t.LEQUAL,[ub]:t.EQUAL,[uS]:t.GEQUAL,[fb]:t.GREATER,[db]:t.NOTEQUAL};function Be(A,E){if(E.type===Ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Dn||E.magFilter===vf||E.magFilter===To||E.magFilter===Na||E.minFilter===Dn||E.minFilter===vf||E.minFilter===To||E.minFilter===Na)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,we[E.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,we[E.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,we[E.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,dt[E.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==To&&E.minFilter!==Na||E.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ke(A,E){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",I),w(E));const le=E.source;let te=h.get(le);te===void 0&&(te={},h.set(le,te));const he=B(E);if(he!==A.__cacheKey){te[he]===void 0&&(te[he]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,G=!0),te[he].usedTimes++;const ve=te[A.__cacheKey];ve!==void 0&&(te[A.__cacheKey].usedTimes--,ve.usedTimes===0&&U(E)),A.__cacheKey=he,A.__webglTexture=te[he].texture}return G}function Pe(A,E,G){return Math.floor(Math.floor(A/G)/E)}function gt(A,E,G,le){const he=A.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,G,le,E.data);else{he.sort((N,ee)=>N.start-ee.start);let ve=0;for(let N=1;N<he.length;N++){const ee=he[ve],Z=he[N],pe=ee.start+ee.count,re=Pe(Z.start,E.width,4),me=Pe(ee.start,E.width,4);Z.start<=pe+1&&re===me&&Pe(Z.start+Z.count-1,E.width,4)===re?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ve,he[ve]=Z)}he.length=ve+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),$=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let N=0,ee=he.length;N<ee;N++){const Z=he[N],pe=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),me=pe%E.width,Ne=Math.floor(pe/E.width),je=re,z=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,me),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ne),n.texSubImage2D(t.TEXTURE_2D,0,me,Ne,je,z,G,le,E.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,$),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function Xe(A,E,G){let le=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=t.TEXTURE_3D);const te=Ke(A,E),he=E.source;n.bindTexture(le,A.__webglTexture,t.TEXTURE0+G);const ve=i.get(he);if(he.version!==ve.__version||te===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const z=et.getPrimaries(et.workingColorSpace),de=E.colorSpace===Ta?null:et.getPrimaries(E.colorSpace),Ae=E.colorSpace===Ta||z===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let $=g(E.image,!1,a.maxTextureSize);$=Ue(E,$);const _e=s.convert(E.format,E.colorSpace),N=s.convert(E.type);let ee=R(E.internalFormat,_e,N,E.normalized,E.colorSpace,E.isVideoTexture);Be(le,E);let Z;const pe=E.mipmaps,re=E.isVideoTexture!==!0,me=ve.__version===void 0||te===!0,Ne=he.dataReady,je=b(E,$);if(E.isDepthTexture)ee=v(E.format===La,E.type),me&&(re?n.texStorage2D(t.TEXTURE_2D,1,ee,$.width,$.height):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,_e,N,null));else if(E.isDataTexture)if(pe.length>0){re&&me&&n.texStorage2D(t.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let z=0,de=pe.length;z<de;z++)Z=pe[z],re?Ne&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,Z.width,Z.height,_e,N,Z.data):n.texImage2D(t.TEXTURE_2D,z,ee,Z.width,Z.height,0,_e,N,Z.data);E.generateMipmaps=!1}else re?(me&&n.texStorage2D(t.TEXTURE_2D,je,ee,$.width,$.height),Ne&&gt(E,$,_e,N)):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,_e,N,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,ee,pe[0].width,pe[0].height,$.depth);for(let z=0,de=pe.length;z<de;z++)if(Z=pe[z],E.format!==Ri)if(_e!==null)if(re){if(Ne)if(E.layerUpdates.size>0){const Ae=g0(Z.width,Z.height,E.format,E.type);for(const ce of E.layerUpdates){const Ve=Z.data.subarray(ce*Ae/Z.data.BYTES_PER_ELEMENT,(ce+1)*Ae/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,ce,Z.width,Z.height,1,_e,Ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,0,Z.width,Z.height,$.depth,_e,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,z,ee,Z.width,Z.height,$.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ne&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,z,0,0,0,Z.width,Z.height,$.depth,_e,N,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,z,ee,Z.width,Z.height,$.depth,0,_e,N,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&me&&n.texStorage2D(t.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let z=0,de=pe.length;z<de;z++)Z=pe[z],E.format!==Ri?_e!==null?re?Ne&&n.compressedTexSubImage2D(t.TEXTURE_2D,z,0,0,Z.width,Z.height,_e,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,z,ee,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ne&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,Z.width,Z.height,_e,N,Z.data):n.texImage2D(t.TEXTURE_2D,z,ee,Z.width,Z.height,0,_e,N,Z.data)}else if(E.isDataArrayTexture)if(re){if(me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,ee,$.width,$.height,$.depth),Ne)if(E.layerUpdates.size>0){const z=g0($.width,$.height,E.format,E.type);for(const de of E.layerUpdates){const Ae=$.data.subarray(de*z/$.data.BYTES_PER_ELEMENT,(de+1)*z/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,$.width,$.height,1,_e,N,Ae)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,_e,N,$.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,_e,N,$.data);else if(E.isData3DTexture)re?(me&&n.texStorage3D(t.TEXTURE_3D,je,ee,$.width,$.height,$.depth),Ne&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,_e,N,$.data)):n.texImage3D(t.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,_e,N,$.data);else if(E.isFramebufferTexture){if(me)if(re)n.texStorage2D(t.TEXTURE_2D,je,ee,$.width,$.height);else{let z=$.width,de=$.height;for(let Ae=0;Ae<je;Ae++)n.texImage2D(t.TEXTURE_2D,Ae,ee,z,de,0,_e,N,null),z>>=1,de>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const z=t.canvas;if(z.hasAttribute("layoutsubtree")||z.setAttribute("layoutsubtree","true"),$.parentNode!==z){z.appendChild($),p.add(E),z.onpaint=de=>{const Ae=de.changedElements;for(const ce of p)Ae.includes(ce.image)&&(ce.needsUpdate=!0)},z.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,$);else{const Ae=t.RGBA,ce=t.RGBA,Ve=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ae,ce,Ve,$)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(pe.length>0){if(re&&me){const z=Ie(pe[0]);n.texStorage2D(t.TEXTURE_2D,je,ee,z.width,z.height)}for(let z=0,de=pe.length;z<de;z++)Z=pe[z],re?Ne&&n.texSubImage2D(t.TEXTURE_2D,z,0,0,_e,N,Z):n.texImage2D(t.TEXTURE_2D,z,ee,_e,N,Z);E.generateMipmaps=!1}else if(re){if(me){const z=Ie($);n.texStorage2D(t.TEXTURE_2D,je,ee,z.width,z.height)}Ne&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,N,$)}else n.texImage2D(t.TEXTURE_2D,0,ee,_e,N,$);M(E)&&E.mipmapsAutoUpdate===!0&&y(le),ve.__version=he.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function wt(A,E,G){if(E.image.length!==6)return;const le=Ke(A,E),te=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+G);const he=i.get(te);if(te.version!==he.__version||le===!0){n.activeTexture(t.TEXTURE0+G);const ve=et.getPrimaries(et.workingColorSpace),J=E.colorSpace===Ta?null:et.getPrimaries(E.colorSpace),$=E.colorSpace===Ta||ve===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let ce=0;ce<6;ce++)!_e&&!N?ee[ce]=g(E.image[ce],!0,a.maxCubemapSize):ee[ce]=N?E.image[ce].image:E.image[ce],ee[ce]=Ue(E,ee[ce]);const Z=ee[0],pe=s.convert(E.format,E.colorSpace),re=s.convert(E.type);let me=R(E.internalFormat,pe,re,E.normalized,E.colorSpace);const Ne=E.isVideoTexture!==!0,je=he.__version===void 0||le===!0,z=te.dataReady;let de=b(E,Z);Be(t.TEXTURE_CUBE_MAP,E);let Ae;if(E.isDepthTexture){if(me=v(E.format===La,E.type),je)if(Ne)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let ce=0;ce<6;ce++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,me,Z.width,Z.height,0,pe,re,null)}else if(_e){Ne&&je&&n.texStorage2D(t.TEXTURE_CUBE_MAP,de,me,Z.width,Z.height);for(let ce=0;ce<6;ce++){Ae=ee[ce].mipmaps;for(let Ve=0;Ve<Ae.length;Ve++){const Dt=Ae[Ve];E.format!==Ri?pe!==null?Ne?z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve,0,0,Dt.width,Dt.height,pe,Dt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve,me,Dt.width,Dt.height,0,Dt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve,0,0,Dt.width,Dt.height,pe,re,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve,me,Dt.width,Dt.height,0,pe,re,Dt.data)}}}else{if(Ae=E.mipmaps,Ne&&je){Ae.length>0&&de++;const ce=Ie(ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,me,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(N){Ne?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ee[ce].width,ee[ce].height,pe,re,ee[ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,me,ee[ce].width,ee[ce].height,0,pe,re,ee[ce].data);for(let Ve=0;Ve<Ae.length;Ve++){const _n=Ae[Ve].image[ce].image;Ne?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve+1,0,0,_n.width,_n.height,pe,re,_n.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve+1,me,_n.width,_n.height,0,pe,re,_n.data)}}else{Ne?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,pe,re,ee[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,me,pe,re,ee[ce]);for(let Ve=0;Ve<Ae.length;Ve++){const Dt=Ae[Ve];Ne?z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve+1,0,0,pe,re,Dt.image[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ve+1,me,pe,re,Dt.image[ce])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),he.__version=te.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function st(A,E,G,le,te,he){const ve=s.convert(G.format,G.colorSpace),J=s.convert(G.type),$=R(G.internalFormat,ve,J,G.normalized,G.colorSpace),_e=i.get(E),N=i.get(G);if(N.__renderTarget=E,!_e.__hasExternalTextures){const ee=Math.max(1,E.width>>he),Z=Math.max(1,E.height>>he);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,he,$,ee,Z,E.depth,0,ve,J,null):n.texImage2D(te,he,$,ee,Z,0,ve,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),Se(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,te,N.__webglTexture,0,St(E)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,te,N.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function mn(A,E,G){if(t.bindRenderbuffer(t.RENDERBUFFER,A),E.depthBuffer){const le=E.depthTexture,te=le&&le.isDepthTexture?le.type:null,he=v(E.stencilBuffer,te),ve=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Se(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(E),he,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(E),he,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,he,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,A)}else{const le=E.textures;for(let te=0;te<le.length;te++){const he=le[te],ve=s.convert(he.format,he.colorSpace),J=s.convert(he.type),$=R(he.internalFormat,ve,J,he.normalized,he.colorSpace);Se(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(E),$,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(E),$,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,$,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ft(A,E,G){const le=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(E.depthTexture);te.__renderTarget=E;const he=le?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),le?oe(E.depthTexture,0):ie(E.depthTexture,0);const ve=te.__webglTexture,J=St(E),$=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,_e=E.depthTexture.format===La?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===qa)Se(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,_e,$,ve,0);else if(E.depthTexture.format===La)Se(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,_e,$,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(A){const E=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const le=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",te)};le.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=le}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)Ft(E.__webglFramebuffer[le],A,le);else A.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],A,0):Ft(E.__webglFramebuffer,A,0);else if(G){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=t.createRenderbuffer(),mn(E.__webglDepthbuffer[le],A,!1);else{const te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),mn(E.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Tn(A,E,G){const le=i.get(A);E!==void 0&&st(le.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&un(A)}function Kt(A){const E=A.texture,G=i.get(A),le=i.get(E);A.addEventListener("dispose",V),w(A);const te=A.textures,he=A.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=E.version,r.memory.textures++),he){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[J][$]=t.createFramebuffer()}else G.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[J]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(ve)for(let J=0,$=te.length;J<$;J++){const _e=i.get(te[J]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&Se(A)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const $=te[J];G.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const _e=s.convert($.format,$.colorSpace),N=s.convert($.type),ee=R($.internalFormat,_e,N,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),Z=St(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,ee,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,G.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),mn(G.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),Be(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)st(G.__webglFramebuffer[J][$],A,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else st(G.__webglFramebuffer[J],A,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(E)?y(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ve){for(let J=0,$=te.length;J<$;J++){const _e=te[J],N=i.get(_e);let ee=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,N.__webglTexture),Be(ee,_e),st(G.__webglFramebuffer,A,_e,t.COLOR_ATTACHMENT0+J,ee,0),M(_e)&&y(ee)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,le.__webglTexture),Be(J,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)st(G.__webglFramebuffer[$],A,E,t.COLOR_ATTACHMENT0,J,$);else st(G.__webglFramebuffer,A,E,t.COLOR_ATTACHMENT0,J,0);M(E)?y(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&un(A)}function F(A){const E=A.textures;for(let G=0,le=E.length;G<le;G++){const te=E[G];if(M(te)&&te.mipmapsAutoUpdate===!0){const he=C(A),ve=i.get(te).__webglTexture;n.bindTexture(he,ve),y(he),n.unbindTexture()}}}const gn=[];function xt(A){if(A.samples>0){if(Se(A)===!1){const E=A.textures,G=A.width,le=A.height;let te=t.COLOR_BUFFER_BIT;const he=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=i.get(A),J=E.length>1;if(J)for(let _e=0;_e<E.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const N=i.get(E[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,G,le,0,0,G,le,te,t.NEAREST),o===!0&&(gn.length=0,gn.push(t.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&gn.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,gn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let _e=0;_e<E.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const N=i.get(E[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){const E=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function St(A){return Math.min(a.maxSamples,A.samples)}function Se(A){const E=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function lt(A){const E=r.render.frame;d.get(A)!==E&&(d.set(A,E),A.update())}function Ue(A,E){const G=A.colorSpace,le=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==$c&&G!==Ta&&(et.getTransfer(G)===ht?(le!==Ri||te!==ii)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),E}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=K,this.getTextureUnits=ae,this.setTextureUnits=be,this.setTexture2D=ie,this.setTexture2DArray=fe,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=Tn,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Se,this.dispose=j}function GC(t,e){function n(i,a=Ta){let s;const r=et.getTransfer(a);if(i===ii)return t.UNSIGNED_BYTE;if(i===Bp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Hp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===aS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===sS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===nS)return t.BYTE;if(i===iS)return t.SHORT;if(i===Gl)return t.UNSIGNED_SHORT;if(i===zp)return t.INT;if(i===Di)return t.UNSIGNED_INT;if(i===Ai)return t.FLOAT;if(i===Ni)return t.HALF_FLOAT;if(i===rS)return t.ALPHA;if(i===lS)return t.RGB;if(i===Ri)return t.RGBA;if(i===qa)return t.DEPTH_COMPONENT;if(i===La)return t.DEPTH_STENCIL;if(i===oS)return t.RED;if(i===Gp)return t.RED_INTEGER;if(i===Ss)return t.RG;if(i===Vp)return t.RG_INTEGER;if(i===kp)return t.RGBA_INTEGER;if(i===mc||i===gc||i===_c||i===vc)if(r===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===sh||i===rh||i===lh||i===oh||i===Qc||i===ch)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ah||i===sh)return r===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return s.COMPRESSED_R11_EAC;if(i===oh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qc)return s.COMPRESSED_RG11_EAC;if(i===ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===Sh||i===Mh||i===yh||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===uh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===Th||i===Ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bh)return r===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Jc||i===wh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const VC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kC=`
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

}`;class XC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new SS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Es({vertexShader:VC,fragmentShader:kC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ys(new Ru(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jC extends ws{constructor(e,n){super();const i=this;let a=null,s=1,r=null,l="local-floor",o=1,c=null,d=null,p=null,u=null,h=null,x=null;const S=typeof XRWebGLBinding<"u",_=new XC,f={},g=n.getContextAttributes();let M=null,y=null;const C=[],R=[],v=new it;let b=null,w=null;const D=new Mi;D.viewport=new Ut;const I=new Mi;I.viewport=new Ut;const V=[D,I],Q=new iT;let O=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ie=C[B];return ie===void 0&&(ie=new Rf,C[B]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(B){let ie=C[B];return ie===void 0&&(ie=new Rf,C[B]=ie),ie.getGripSpace()},this.getHand=function(B){let ie=C[B];return ie===void 0&&(ie=new Rf,C[B]=ie),ie.getHandSpace()};function L(B){const ie=R.indexOf(B.inputSource);if(ie===-1)return;const fe=C[ie];fe!==void 0&&(fe.update(B.inputSource,B.frame,c||r),fe.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",W);for(let B=0;B<C.length;B++){const ie=R[B];ie!==null&&(R[B]=null,C[B].disconnect(ie))}O=null,j=null,_.reset();for(const B in f)delete f[B];if(e.setRenderTarget(M),h=null,u=null,p=null,a=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),w!==null){const B=w.camera;B.fov=w.fov,B.zoom=w.zoom,B.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){l=B,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(B){if(a=B,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",U),a.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ge=null,oe=null;g.depth&&(oe=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=g.stencil?La:qa,ge=g.stencil?wr:Di);const we={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(we),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new wi(u.textureWidth,u.textureHeight,{format:Ri,type:ii,depthTexture:new Dr(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,n,fe),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new wi(h.framebufferWidth,h.framebufferHeight,{format:Ri,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await a.requestReferenceSpace(l),se.setContext(a),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(B){for(let ie=0;ie<B.removed.length;ie++){const fe=B.removed[ie],ge=R.indexOf(fe);ge>=0&&(R[ge]=null,C[ge].disconnect(fe))}for(let ie=0;ie<B.added.length;ie++){const fe=B.added[ie];let ge=R.indexOf(fe);if(ge===-1){for(let we=0;we<C.length;we++)if(we>=R.length){R.push(fe),ge=we;break}else if(R[we]===null){R[we]=fe,ge=we;break}if(ge===-1)break}const oe=C[ge];oe&&oe.connect(fe)}}function H(B,ie){ie===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ie.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(a===null)return;let ie=B.near,fe=B.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),Q.near=I.near=D.near=ie,Q.far=I.far=D.far=fe,(O!==Q.near||j!==Q.far)&&(a.updateRenderState({depthNear:Q.near,depthFar:Q.far}),O=Q.near,j=Q.far),Q.layers.mask=B.layers.mask|6,D.layers.mask=Q.layers.mask&-5,I.layers.mask=Q.layers.mask&-3;const ge=B.parent,oe=Q.cameras;H(Q,ge);for(let we=0;we<oe.length;we++)H(oe[we],ge);Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse),w===null&&B.isPerspectiveCamera&&(w={camera:B,fov:B.fov,zoom:B.zoom}),K(B,Q,ge)};function K(B,ie,fe){fe===null?B.matrix.copy(ie.matrixWorld):(B.matrix.copy(fe.matrixWorld),B.matrix.invert(),B.matrix.multiply(ie.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ie.projectionMatrix),B.projectionMatrixInverse.copy(ie.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Dh*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&h===null))return o},this.setFoveation=function(B){o=B,u!==null&&(u.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Q)},this.getCameraTexture=function(B){return f[B]};let ae=null;function be(B,ie){if(d=ie.getViewerPose(c||r),x=ie,d!==null){const fe=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ge=!1;fe.length!==Q.cameras.length&&(Q.cameras.length=0,ge=!0);for(let De=0;De<fe.length;De++){const Be=fe[De];let Ke=null;if(h!==null)Ke=h.getViewport(Be);else{const gt=p.getViewSubImage(u,Be);Ke=gt.viewport,De===0&&(e.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(y))}let Pe=V[De];Pe===void 0&&(Pe=new Mi,Pe.layers.enable(De),Pe.viewport=new Ut,V[De]=Pe),Pe.matrix.fromArray(Be.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Be.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),De===0&&(Q.matrix.copy(Pe.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ge===!0&&Q.cameras.push(Pe)}const oe=a.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){p=i.getBinding();const De=p.getDepthInformation(fe[0]);De&&De.isValid&&De.texture&&_.init(De,a.renderState)}if(oe&&oe.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let De=0;De<fe.length;De++){const Be=fe[De].camera;if(Be){let Ke=f[Be];Ke||(Ke=new SS,f[Be]=Ke);const Pe=p.getCameraImage(Be);Ke.sourceTexture=Pe}}}}for(let fe=0;fe<C.length;fe++){const ge=R[fe],oe=C[fe];ge!==null&&oe!==void 0&&oe.update(ge,ie,c||r)}ae&&ae(B,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}const se=new ES;se.setAnimationLoop(be),this.setAnimationLoop=function(B){ae=B},this.dispose=function(){}}}const WC=new Ot,US=new He;US.set(-1,0,0,0,1,0,0,0,1);function qC(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,MS(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function a(_,f,g,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),p(_,f)):f.isMeshPhongMaterial?(s(_,f),d(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),u(_,f),f.isMeshPhysicalMaterial&&h(_,f,y)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),S(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(r(_,f),f.isLineDashedMaterial&&l(_,f)):f.isPointsMaterial?o(_,f,g,M):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Ln&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Ln&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const g=e.get(f),M=g.envMap,y=g.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(WC.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(US),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function r(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function l(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function o(_,f,g,M){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*g,_.scale.value=M*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function h(_,f,g){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ln&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function S(_,f){const g=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function YC(t,e,n,i){let a={},s={};function r(g,M){const y=M.program;i.uniformBlockBinding(g,y,a[g.id])}function l(g,M){let y=a[g.id];y===void 0&&(x(g),y=o(g),a[g.id]=y,g.addEventListener("dispose",_));const C=M.program;i.updateUBOMapping(g,C);const R=e.render.frame;s[g.id]!==R&&(c(g),s[g.id]=R)}function o(g){const M=t.createBuffer(),y=g.__size,C=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,C),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(g){const M=a[g.id],y=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let R=0,v=y.length;R<v;R++){const b=y[R];if(Array.isArray(b))for(let w=0,D=b.length;w<D;w++)d(b[w],R,w,C);else d(b,R,0,C)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(g,M,y,C){if(u(g,M,y,C)===!0){const R=g.__offset,v=g.value;if(Array.isArray(v)){let b=0;for(let w=0;w<v.length;w++){const D=v[w],I=S(D,!0);p(D,g.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,R,g.__data)}}function p(g,M,y){typeof g=="number"||typeof g=="boolean"?M[y]=g:g.isMatrix3?(M[y]=g.elements[0],M[y+1]=g.elements[1],M[y+2]=g.elements[2],M[y+3]=0,M[y+4]=g.elements[3],M[y+5]=g.elements[4],M[y+6]=g.elements[5],M[y+7]=0,M[y+8]=g.elements[6],M[y+9]=g.elements[7],M[y+10]=g.elements[8],M[y+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-y),y):g.toArray(M,y)}function u(g,M,y,C){const R=g.value,v=M+"_"+y;if(Array.isArray(R)){C[v]===void 0&&(C[v]=[]);const b=C[v];let w=!1;for(let D=0;D<R.length;D++)h(R[D],b,D)===!0&&(w=!0);return w}return h(R,C,v)}function h(g,M,y){if(M[y]===void 0)return typeof g=="number"||typeof g=="boolean"?M[y]=g:ArrayBuffer.isView(g)?M[y]=g.slice():M[y]=g.clone(),!0;{const C=M[y];if(typeof g=="number"||typeof g=="boolean"){if(C!==g)return M[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(C.equals(g)===!1)return C.copy(g),!0}}return!1}function x(g){const M=g.uniforms;let y=0;const C=16;for(let v=0,b=M.length;v<b;v++){const w=Array.isArray(M[v])?M[v]:[M[v]];for(let D=0,I=w.length;D<I;D++){const V=w[D],Q=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(M[v])||Array.isArray(V.value);let j=y;for(let U=0,W=Q.length;U<W;U++){const H=Q[U],K=S(H,O),ae=y%C,be=ae%K.boundary,se=ae+be;y+=be,se!==0&&C-se<K.storage&&(y+=C-se),U===0&&(j=y),y+=K.storage}const L=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new L((y-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}const R=y%C;return R>0&&(y+=C-R),g.__size=y,g.__cache={},this}function S(g,M){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){const M=g.target;M.removeEventListener("dispose",_),t.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function f(){for(const g in a)t.deleteBuffer(a[g]);a={},s={}}return{bind:r,update:l,dispose:f}}const ZC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function KC(){return Si===null&&(Si=new Xb(ZC,16,16,Ss,Ni),Si.name="DFG_LUT",Si.minFilter=Dn,Si.magFilter=Dn,Si.wrapS=Qi,Si.wrapT=Qi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class QC{constructor(e={}){const{canvas:n=mb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:h=ii}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const S=h,_=new Set([kp,Vp,Gp]),f=new Set([ii,Di,Gl,wr,Bp,Hp]),g=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let C=null,R=null;const v=[],b=[];let w=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ta,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1,V=null,Q=null,O=null,j=null;this._outputColorSpace=Kn;let L=0,U=0,W=null,H=-1,K=null;const ae=new Ut,be=new Ut;let se=null;const B=new rt(0);let ie=0,fe=n.width,ge=n.height,oe=1,we=null,dt=null;const De=new Ut(0,0,fe,ge),Be=new Ut(0,0,fe,ge);let Ke=!1;const Pe=new iu,gt=new qp;let Xe=!1,wt=!1;const st=new Ot,mn=new q,Ft=new Ut,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function Kt(){return W===null?oe:1}let F=i;function gn(T,P){return n.getContext(T,P)}let xt,St,Se,lt,Ue,Ie,A,E,G,le,te,he,ve,J,$,_e,N,ee,Z,pe,re,me,Ne;try{const T={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ip}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",ce,!1),F===null){const P="webgl2";if(F=gn(P,T),F===null)throw gn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),ct("WebGLRenderer: "+T.message),T}function je(){xt=new eR(F),xt.init(),re=new GC(F,xt),St=new k1(F,xt,e,re),Se=new BC(F,xt),St.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),Q=F.createFramebuffer(),O=F.createFramebuffer(),j=F.createFramebuffer(),lt=new iR(F),Ue=new TC,Ie=new HC(F,xt,Se,Ue,St,re,lt),A=new $1(D),E=new sT(F),me=new G1(F,E),G=new tR(F,E,lt,me),le=new sR(F,G,E,me,lt),ee=new aR(F,St,Ie),$=new X1(Ue),te=new bC(D,A,xt,St,me,$),he=new qC(D,Ue),ve=new RC,J=new UC(xt),N=new H1(D,A,Se,le,x,o),_e=new zC(D,le,St),Ne=new YC(F,lt,St,Se),Z=new V1(F,xt,lt),pe=new nR(F,xt,lt),lt.programs=te.programs,D.capabilities=St,D.extensions=xt,D.properties=Ue,D.renderLists=ve,D.shadowMap=_e,D.state=Se,D.info=lt}S!==ii&&(w=new lR(S,n.width,n.height,l,a,s));const z=new jC(D,F);this.xr=z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(fe,ge,!1))},this.getSize=function(T){return T.set(fe,ge)},this.setSize=function(T,P,Y=!0){if(z.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,ge=P,n.width=Math.floor(T*oe),n.height=Math.floor(P*oe),Y===!0&&(n.style.width=T+"px",n.style.height=P+"px"),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,T,P)},this.getDrawingBufferSize=function(T){return T.set(fe*oe,ge*oe).floor()},this.setDrawingBufferSize=function(T,P,Y){fe=T,ge=P,oe=Y,n.width=Math.floor(T*Y),n.height=Math.floor(P*Y),this.setViewport(0,0,T,P)},this.setEffects=function(T){if(S===ii){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let P=0;P<T.length;P++)if(T[P].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ae)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,P,Y,k){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,P,Y,k),Se.viewport(ae.copy(De).multiplyScalar(Kt()).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,P,Y,k){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,P,Y,k),Se.scissor(be.copy(Be).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(T){Se.setScissorTest(Ke=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,P=!0,Y=!0){let k=0;if(T){let X=!1;if(W!==null){const Me=W.texture.format;X=_.has(Me)}if(X){const Me=W.texture.type,Te=f.has(Me),xe=N.getClearColor(),Ee=N.getClearAlpha(),Le=xe.r,Ge=xe.g,Qe=xe.b;Te?(g[0]=Le,g[1]=Ge,g[2]=Qe,g[3]=Ee,F.clearBufferuiv(F.COLOR,0,g)):(M[0]=Le,M[1]=Ge,M[2]=Qe,M[3]=Ee,F.clearBufferiv(F.COLOR,0,M))}else k|=F.COLOR_BUFFER_BIT}P&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),N.dispose(),ve.dispose(),J.dispose(),Ie.dispose(),Ue.dispose(),A.dispose(),le.dispose(),G.dispose(),me.dispose(),Ne.dispose(),te.dispose(),z.dispose(),z.removeEventListener("sessionstart",ua),z.removeEventListener("sessionend",em),Ka.stop()};function de(T){T.preventDefault(),Xg("WebGLRenderer: Context Lost."),I=!0}function Ae(){Xg("WebGLRenderer: Context Restored."),I=!1;const T=lt.autoReset,P=_e.enabled,Y=_e.autoUpdate,k=_e.needsUpdate,X=_e.type;je(),lt.autoReset=T,_e.enabled=P,_e.autoUpdate=Y,_e.needsUpdate=k,_e.type=X}function ce(T){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){const P=T.target;P.removeEventListener("dispose",Ve),Dt(P)}function Dt(T){_n(T),Ue.remove(T)}function _n(T){const P=Ue.get(T).programs;P!==void 0&&(P.forEach(function(Y){te.releaseProgram(Y)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,P,Y,k,X,Me){P===null&&(P=un);const Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=FS(T,P,Y,k,X);Se.setMaterial(k,Te);let Ee=Y.index,Le=1;if(k.wireframe===!0){if(Ee=G.getWireframeAttribute(Y),Ee===void 0)return;Le=2}const Ge=Y.drawRange,Qe=Y.attributes.position;let Re=Ge.start*Le,Je=(Ge.start+Ge.count)*Le;Me!==null&&(Re=Math.max(Re,Me.start*Le),Je=Math.min(Je,(Me.start+Me.count)*Le)),Ee!==null?(Re=Math.max(Re,0),Je=Math.min(Je,Ee.count)):Qe!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,Qe.count));const Ht=Je-Re;if(Ht<0||Ht===1/0)return;me.setup(X,k,xe,Y,Ee);let Et,Mt=Z;if(Ee!==null&&(Et=E.get(Ee),Mt=pe,Mt.setIndex(Et)),X.isMesh)k.wireframe===!0?(Se.setLineWidth(k.wireframeLinewidth*Kt()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(X.isLine){let fn=k.linewidth;fn===void 0&&(fn=1),Se.setLineWidth(fn*Kt()),X.isLineSegments?Mt.setMode(F.LINES):X.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else X.isPoints?Mt.setMode(F.POINTS):X.isSprite&&Mt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const fn=X._multiDrawStarts,Ce=X._multiDrawCounts,vn=X._multiDrawCount,ot=Ee?E.get(Ee).bytesPerElement:1,Qa=Ue.get(k).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)Qa.setValue(F,"_gl_DrawID",dn),Mt.render(fn[dn]/ot,Ce[dn])}else if(X.isInstancedMesh)Mt.renderInstances(Re,Ht,X.count);else if(Y.isInstancedBufferGeometry){const fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,fn);Mt.renderInstances(Re,Ht,Ce)}else Mt.render(Re,Ht)};function qn(T,P,Y,k){V!==null&&T.isNodeMaterial&&V.setObject(k,T),Xe===!0&&$.setState(T,Y,!1),T.transparent===!0&&T.side===qi&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,kr(T,P,k),T.side=xs,T.needsUpdate=!0,kr(T,P,k),T.side=qi):kr(T,P,k)}this.compile=function(T,P,Y=null){Y===null&&(Y=T),V!==null&&V.renderStart(T,P,Y),R=J.get(Y),R.init(P),b.push(R),Y.traverseVisible(function(X){X.isLight&&X.layers.test(P.layers)&&(R.pushLight(X),X.castShadow&&R.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(P.layers)&&(R.pushLight(X),X.castShadow&&R.pushShadow(X))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),wt=this.localClippingEnabled,Xe=$.init(this.clippingPlanes,wt),Xe===!0&&$.setGlobalState(this.clippingPlanes,P),V!==null&&_e.render(R.state.shadowsArray,Y,P);const k=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Me=X.material;if(Me)if(Array.isArray(Me))for(let Te=0;Te<Me.length;Te++){const xe=Me[Te];qn(xe,Y,P,X),k.add(xe)}else qn(Me,Y,P,X),k.add(Me)}),R=b.pop(),V!==null&&V.renderEnd(),k},this.compileAsync=function(T,P,Y=null){const k=this.compile(T,P,Y);return new Promise(X=>{function Me(){if(k.forEach(function(Te){const Ee=Ue.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(Te)}),k.size===0){X(T);return}setTimeout(Me,10)}xt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ca=null;function Du(T){ca&&ca(T)}function ua(){Ka.stop()}function em(){Ka.start()}const Ka=new ES;Ka.setAnimationLoop(Du),typeof self<"u"&&Ka.setContext(self),this.setAnimationLoop=function(T){ca=T,z.setAnimationLoop(T),T===null?Ka.stop():Ka.start()},z.addEventListener("sessionstart",ua),z.addEventListener("sessionend",em),this.render=function(T,P){if(P!==void 0&&P.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;V!==null&&V.renderStart(T,P);const Y=z.enabled===!0&&z.isPresenting===!0,k=w!==null&&(W===null||Y)&&w.begin(D,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(P),P=z.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,P,W),R=J.get(T,b.length),R.init(P),R.state.textureUnits=Ie.getTextureUnits(),b.push(R),st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?gt.setFromArrayCamera(P):Pe.setFromProjectionMatrix(st,mi,P.reversedDepth),wt=this.localClippingEnabled,Xe=$.init(this.clippingPlanes,wt),C=ve.get(T,v.length),C.init(),v.push(C),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){const Te=D.xr.getDepthSensingMesh();Te!==null&&Nu(Te,P,-1/0,D.sortObjects)}Nu(T,P,0,D.sortObjects),C.finish(),V!==null&&V.updateLights(R.state.lightsArray),D.sortObjects===!0&&C.sort(we,dt),Tn=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Tn&&N.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&$.beginShadows();const X=R.state.shadowsArray;if(_e.render(X,T,P),Xe===!0&&$.endShadows(),(k&&w.hasRenderPass())===!1){const Te=C.opaque,xe=C.transmissive;if(R.setupLights(),P.isArrayCamera){const Ee=P.cameras;if(xe.length>0)for(let Le=0,Ge=Ee.length;Le<Ge;Le++){const Qe=Ee[Le];nm(Te,xe,T,Qe)}Tn&&N.render(T);for(let Le=0,Ge=Ee.length;Le<Ge;Le++){const Qe=Ee[Le];tm(C,T,Qe,Qe.viewport)}}else xe.length>0&&nm(Te,xe,T,P),Tn&&N.render(T),tm(C,T,P)}W!==null&&U===0&&(Ie.updateMultisampleRenderTarget(W),Ie.updateRenderTargetMipmap(W)),k&&w.end(D),T.isScene===!0&&T.onAfterRender(D,T,P),me.resetDefaultState(),H=-1,K=null,b.pop(),b.length>0?(R=b[b.length-1],Ie.setTextureUnits(R.state.textureUnits),Xe===!0&&$.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,V!==null&&V.renderEnd()};function Nu(T,P,Y,k){if(T.visible===!1)return;if(T.layers.test(P.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(P);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){const Te=P.isArrayCamera?gt:Pe;if(!T.frustumCulled||T.intersectsFrustum(Te)){k&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);const xe=le.update(T),Ee=T.material;Ee.visible&&C.push(T,xe,Ee,Y,Ft.z,null,P)}}else if(T.isMesh||T.isLine||T.isPoints){const Te=P.isArrayCamera?gt:Pe;if(!T.frustumCulled||T.intersectsFrustum(Te)){const xe=le.update(T),Ee=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ft.copy(xe.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Ee)){const Le=xe.groups;for(let Ge=0,Qe=Le.length;Ge<Qe;Ge++){const Re=Le[Ge],Je=Ee[Re.materialIndex];Je&&Je.visible&&C.push(T,xe,Je,Y,Ft.z,Re,P)}}else Ee.visible&&C.push(T,xe,Ee,Y,Ft.z,null,P)}}}const Me=T.children;for(let Te=0,xe=Me.length;Te<xe;Te++)Nu(Me[Te],P,Y,k)}function tm(T,P,Y,k){const{opaque:X,transmissive:Me,transparent:Te}=T;R.setupLightsView(Y),Xe===!0&&$.setGlobalState(D.clippingPlanes,Y),k&&Se.viewport(ae.copy(k)),X.length>0&&ro(X,P,Y),Me.length>0&&ro(Me,P,Y),Te.length>0&&ro(Te,P,Y),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function nm(T,P,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[k.id]===void 0){const Re=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[k.id]=new wi(1,1,{generateMipmaps:!0,type:Re?Ni:ii,minFilter:Na,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const Me=R.state.transmissionRenderTarget[k.id],Te=k.viewport||ae;Me.setSize(Te.z*D.transmissionResolutionScale,Te.w*D.transmissionResolutionScale);const xe=D.getRenderTarget(),Ee=D.getActiveCubeFace(),Le=D.getActiveMipmapLevel();D.setRenderTarget(Me),D.getClearColor(B),ie=D.getClearAlpha(),ie<1&&D.setClearColor(16777215,.5),D.clear(),Tn&&N.render(Y);const Ge=D.toneMapping;D.toneMapping=ta;const Qe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),R.setupLightsView(k),Xe===!0&&$.setGlobalState(D.clippingPlanes,k),ro(T,Y,k),Ie.updateMultisampleRenderTarget(Me),Ie.updateRenderTargetMipmap(Me),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,Ht=P.length;Je<Ht;Je++){const Et=P[Je],{object:Mt,geometry:fn,material:Ce,group:vn}=Et;if(Ce.side===qi&&Mt.layers.test(k.layers)){const ot=Ce.side;Ce.side=Ln,Ce.needsUpdate=!0,im(Mt,Y,k,fn,Ce,vn),Ce.side=ot,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Ie.updateMultisampleRenderTarget(Me),Ie.updateRenderTargetMipmap(Me))}D.setRenderTarget(xe,Ee,Le),D.setClearColor(B,ie),Qe!==void 0&&(k.viewport=Qe),D.toneMapping=Ge}function ro(T,P,Y){const k=P.isScene===!0?P.overrideMaterial:null;for(let X=0,Me=T.length;X<Me;X++){const Te=T[X],{object:xe,geometry:Ee,group:Le}=Te;let Ge=Te.material;Ge.allowOverride===!0&&k!==null&&(Ge=k),xe.layers.test(Y.layers)&&im(xe,P,Y,Ee,Ge,Le)}}function im(T,P,Y,k,X,Me){V!==null&&X.isNodeMaterial&&V.setObject(T,X),T.onBeforeRender(D,P,Y,k,X,Me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(D,P,Y,k,T,Me),X.transparent===!0&&X.side===qi&&X.forceSinglePass===!1?(X.side=Ln,X.needsUpdate=!0,D.renderBufferDirect(Y,P,k,X,T,Me),X.side=xs,X.needsUpdate=!0,D.renderBufferDirect(Y,P,k,X,T,Me),X.side=qi):D.renderBufferDirect(Y,P,k,X,T,Me),T.onAfterRender(D,P,Y,k,X,Me)}function am(T){let P=0;for(const Y of T)Y.texture!==null&&P++;return P}function kr(T,P,Y){P.isScene!==!0&&(P=un);const k=Ue.get(T),X=R.state.lights,Me=R.state.shadowsArray,Te=X.state.version,xe=te.getParameters(T,X.state,Me,P,Y,R.state.lightProbeGridArray),Ee=te.getProgramCacheKey(xe);let Le=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;const Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=A.get(T.envMap||k.environment,Ge),k.envMapRotation=k.environment!==null&&T.envMap===null?P.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",Ve),Le=new Map,k.programs=Le,k.programVariants=new Map);let Qe=Le.get(Ee);if(Qe!==void 0){if(k.currentProgram===Qe&&k.lightsStateVersion===Te)return rm(T,xe),Qe}else xe.uniforms=te.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,Y,xe),T.onBeforeCompile(xe,D),Qe=te.acquireProgram(xe,Ee),Le.set(Ee,Qe),k.uniforms=xe.uniforms;const Re=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=$.uniform),rm(T,xe),k.needsLights=BS(T),k.lightsStateVersion=Te,k.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.sunLights.value=X.state.sun,Re.sunLightShadows.value=X.state.sunShadow,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.sunShadowMatrix.value=X.state.sunShadowMatrix,Re.sunShadowCascade.value=X.state.sunShadowCascade,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),k.numLightProbeGrids=am(R.state.lightProbeGridArray),k.currentProgram=Qe,k.uniformsList=null,Qe}function IS(T,P,Y,k,X){const Me=Ue.get(T),Te=Me.currentProgram.id+","+k+","+X;let xe=Me.programVariants.get(Te);return xe===void 0?(xe=kr(T,P,Y),Me.programVariants.set(Te,xe)):(Me.currentProgram=xe,Me.uniformsList=null,Me.outputColorSpace=k,Me.toneMapping=X),xe}function sm(T){if(T.uniformsList===null){const P=T.currentProgram.getUniforms();T.uniformsList=Sc.seqWithValue(P.seq,T.uniforms)}return T.uniformsList}function rm(T,P){const Y=Ue.get(T);Y.outputColorSpace=P.outputColorSpace,Y.batching=P.batching,Y.batchingColor=P.batchingColor,Y.instancing=P.instancing,Y.instancingColor=P.instancingColor,Y.instancingMorph=P.instancingMorph,Y.skinning=P.skinning,Y.morphTargets=P.morphTargets,Y.morphNormals=P.morphNormals,Y.morphColors=P.morphColors,Y.morphTargetsCount=P.morphTargetsCount,Y.numClippingPlanes=P.numClippingPlanes,Y.numIntersection=P.numClipIntersection,Y.vertexAlphas=P.vertexAlphas,Y.vertexTangents=P.vertexTangents,Y.toneMapping=P.toneMapping}function FS(T,P,Y,k,X){P.isScene!==!0&&(P=un),Ie.resetTextureUnits();const Me=P.fog,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,xe=W===null?D.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:et.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Le=A.get(k.envMap||Te,Ee),Ge=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Re=!!Y.morphAttributes.position,Je=!!Y.morphAttributes.normal,Ht=!!Y.morphAttributes.color;let Et=ta;k.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Et=D.toneMapping);const Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fn=Mt!==void 0?Mt.length:0,Ce=Ue.get(k),vn=R.state.lights;if(Xe===!0&&(wt===!0||T!==K)){const Lt=T===K&&k.id===H;$.setState(k,T,Lt)}let ot=!1,Qa=!1;k.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Le||k.fog===!0&&Ce.fog!==Me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==$.numPlanes||Ce.numIntersection!==$.numIntersection)||Ce.vertexAlphas!==Ge||Ce.vertexTangents!==Qe||Ce.morphTargets!==Re||Ce.morphNormals!==Je||Ce.morphColors!==Ht||Ce.morphTargetsCount!==fn||Ce.numLightProbeGrids!==am(R.state.lightProbeGridArray)?ot=!0:(Ce.outputColorSpace!==xe||Ce.toneMapping!==Et)&&(Qa=!0):(ot=!0,Ce.__version=k.version);let dn=Ce.currentProgram;(ot===!0||Qa===!0)&&(dn=Qa===!0?IS(k,P,X,xe,Et):kr(k,P,X),V&&k.isNodeMaterial&&V.onUpdateProgram(k,dn,Ce));let lo=!1,fa=!1,Ja=!1;const at=dn.getUniforms(),nn=Ce.uniforms;if(Se.useProgram(dn.program)&&(lo=!0,fa=!0,Ja=!0),k.id!==H&&(H=k.id,fa=!0),lo||K!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",T.projectionMatrix),at.setValue(F,"viewMatrix",T.matrixWorldInverse);const Qt=at.map.cameraPosition;Qt!==void 0&&Qt.setValue(F,mn.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&at.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,fa=!0,Ja=!0)}if(Ce.needsLights&&(vn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",vn.state.sunShadowMap,Ie),vn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,Ie),vn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",vn.state.spotShadowMap,Ie),vn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",vn.state.pointShadowMap,Ie)),X.isSkinnedMesh){at.setOptional(F,X,"bindMatrix"),at.setOptional(F,X,"bindMatrixInverse");const Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),at.setValue(F,"boneTexture",Lt.boneTexture,Ie))}X.isBatchedMesh&&(at.setOptional(F,X,"batchingTexture"),at.setValue(F,"batchingTexture",X._matricesTexture,Ie),at.setOptional(F,X,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",X._indirectTexture,Ie),at.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",X._colorsTexture,Ie));const oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ee.update(X,Y,dn),(fa||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,at.setValue(F,"receiveShadow",X.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(nn.envMapIntensity.value=P.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=KC()),fa){if(at.setValue(F,"toneMappingExposure",D.toneMappingExposure),Ce.needsLights&&zS(nn,Ja),Me&&k.fog===!0&&he.refreshFogUniforms(nn,Me),he.refreshMaterialUniforms(nn,k,oe,ge,R.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Lt=y;let Qt=0;for(const Oi of R.state.lightProbeGridArray)Oi.texture!==null&&(Lt.textures[Qt]=Oi.texture,Lt.min[Qt]=Oi.boundingBox.min,Lt.max[Qt]=Oi.boundingBox.max,Lt.resolution[Qt]=Oi.resolution,Qt++);for(const Oi in Lt)Lt[Oi].length=Qt;nn.probesSH.value=Lt.textures,nn.probesMin.value=Lt.min,nn.probesMax.value=Lt.max,nn.probesResolution.value=Lt.resolution}Sc.upload(F,sm(Ce),nn,Ie)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Sc.upload(F,sm(Ce),nn,Ie),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&at.setValue(F,"center",X.center),at.setValue(F,"modelViewMatrix",X.modelViewMatrix),at.setValue(F,"normalMatrix",X.normalMatrix),at.setValue(F,"modelMatrix",X.matrixWorld),k.uniformsGroups!==void 0){const Lt=k.uniformsGroups;for(let Qt=0,Oi=Lt.length;Qt<Oi;Qt++){const om=Lt[Qt];Ne.update(om,dn),Ne.bind(om,dn)}}return dn}function zS(T,P){T.ambientLightColor.needsUpdate=P,T.lightProbe.needsUpdate=P,T.sunLights.needsUpdate=P,T.sunLightShadows.needsUpdate=P,T.directionalLights.needsUpdate=P,T.directionalLightShadows.needsUpdate=P,T.pointLights.needsUpdate=P,T.pointLightShadows.needsUpdate=P,T.spotLights.needsUpdate=P,T.spotLightShadows.needsUpdate=P,T.rectAreaLights.needsUpdate=P,T.hemisphereLights.needsUpdate=P}function BS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,P,Y){const k=Ue.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=P,Ue.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,P){const Y=Ue.get(T);Y.__webglFramebuffer=P,Y.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(T,P=0,Y=0){W=T,L=P,U=Y;let k=null,X=!1,Me=!1;if(T){const xe=Ue.get(T);if(xe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(T.viewport),be.copy(T.scissor),se=T.scissorTest,Se.viewport(ae),Se.scissor(be),Se.setScissorTest(se),H=-1;return}else if(xe.__webglFramebuffer===void 0)Ie.setupRenderTarget(T);else if(xe.__hasExternalTextures)Ie.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ge=T.depthTexture;if(xe.__boundDepthTexture!==Ge){if(Ge!==null&&Ue.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Me=!0);const Le=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?k=Le[P][Y]:k=Le[P],X=!0):T.samples>0&&Ie.useMultisampledRTT(T)===!1?k=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Le)?k=Le[Y]:k=Le,ae.copy(T.viewport),be.copy(T.scissor),se=T.scissorTest}else ae.copy(De).multiplyScalar(oe).floor(),be.copy(Be).multiplyScalar(oe).floor(),se=Ke;if(Y!==0&&(k=Q),Se.bindFramebuffer(F.FRAMEBUFFER,k)&&Se.drawBuffers(T,k),Se.viewport(ae),Se.scissor(be),Se.setScissorTest(se),X){const xe=Ue.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,Y)}else if(Me){const xe=P;for(let Ee=0;Ee<T.textures.length;Ee++){const Le=Ue.get(T.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,Y,xe)}}else if(T!==null&&Y!==0){const xe=Ue.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,Y)}H=-1};function lm(T){const P=Ue.get(T);return(P.__readFormat!==T.format||P.__readType!==T.type)&&(P.__readFormat=T.format,P.__readType=T.type,P.__formatReadable=St.textureFormatReadable(T.format),P.__typeReadable=St.textureTypeReadable(T.type)),P}this.readRenderTargetPixels=function(T,P,Y,k,X,Me,Te,xe=0){if(!(T&&T.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Se.bindFramebuffer(F.FRAMEBUFFER,Ee);try{const Le=T.textures[xe],Ge=Le.format,Qe=Le.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Re=lm(Le);if(Re.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=T.width-k&&Y>=0&&Y<=T.height-X&&F.readPixels(P,Y,k,X,re.convert(Ge),re.convert(Qe),Me)}finally{const Le=W!==null?Ue.get(W).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,P,Y,k,X,Me,Te,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(P>=0&&P<=T.width-k&&Y>=0&&Y<=T.height-X){Se.bindFramebuffer(F.FRAMEBUFFER,Ee);const Le=T.textures[xe],Ge=Le.format,Qe=Le.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Re=lm(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(P,Y,k,X,re.convert(Ge),re.convert(Qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ht=W!==null?Ue.get(W).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,Ht);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gb(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(Et),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,P=null,Y=0){const k=Math.pow(2,-Y),X=Math.floor(T.image.width*k),Me=Math.floor(T.image.height*k),Te=P!==null?P.x:0,xe=P!==null?P.y:0;Ie.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Te,xe,X,Me),Se.unbindTexture()},this.copyTextureToTexture=function(T,P,Y=null,k=null,X=0,Me=0){let Te,xe,Ee,Le,Ge,Qe,Re,Je,Ht;const Et=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Ge=Y.min.y,Qe=Y.isBox3?Y.min.z:0;else{const at=Math.pow(2,-X);Te=Math.floor(Et.width*at),xe=Math.floor(Et.height*at),T.isDataArrayTexture?Ee=Et.depth:T.isData3DTexture?Ee=Math.floor(Et.depth*at):Ee=1,Le=0,Ge=0,Qe=0}k!==null?(Re=k.x,Je=k.y,Ht=k.z):(Re=0,Je=0,Ht=0);const Mt=re.convert(P.format),fn=re.convert(P.type);let Ce;P.isData3DTexture?(Ie.setTexture3D(P,0),Ce=F.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ie.setTexture2DArray(P,0),Ce=F.TEXTURE_2D_ARRAY):(Ie.setTexture2D(P,0),Ce=F.TEXTURE_2D),Se.activeTexture(F.TEXTURE0),Se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,P.flipY),Se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Se.pixelStorei(F.UNPACK_ALIGNMENT,P.unpackAlignment);const vn=Se.getParameter(F.UNPACK_ROW_LENGTH),ot=Se.getParameter(F.UNPACK_IMAGE_HEIGHT),Qa=Se.getParameter(F.UNPACK_SKIP_PIXELS),dn=Se.getParameter(F.UNPACK_SKIP_ROWS),lo=Se.getParameter(F.UNPACK_SKIP_IMAGES);Se.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);const fa=T.isDataArrayTexture||T.isData3DTexture,Ja=P.isDataArrayTexture||P.isData3DTexture;if(T.isDepthTexture){const at=Ue.get(T),nn=Ue.get(P),oi=Ue.get(at.__renderTarget),Lt=Ue.get(nn.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,oi.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<Ee;Qt++)fa&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,X,Qe+Qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,Me,Ht+Qt)),F.blitFramebuffer(Le,Ge,Le+Te,Ge+xe,Re,Je,Re+Te,Je+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ue.has(T)){const at=Ue.get(T),nn=Ue.get(P);Se.bindFramebuffer(F.READ_FRAMEBUFFER,O),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,j);for(let oi=0;oi<Ee;oi++)fa?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,X,Qe+oi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,X),Ja?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nn.__webglTexture,Me,Ht+oi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nn.__webglTexture,Me),X!==0?F.blitFramebuffer(Le,Ge,Le+Te,Ge+xe,Re,Je,Re+Te,Je+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Ja?F.copyTexSubImage3D(Ce,Me,Re,Je,Ht+oi,Le,Ge,Te,xe):F.copyTexSubImage2D(Ce,Me,Re,Je,Le,Ge,Te,xe);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ja?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ce,Me,Re,Je,Ht,Te,xe,Ee,Mt,fn,Et.data):P.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,Me,Re,Je,Ht,Te,xe,Ee,Mt,Et.data):F.texSubImage3D(Ce,Me,Re,Je,Ht,Te,xe,Ee,Mt,fn,Et):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,Re,Je,Te,xe,Mt,fn,Et.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,Re,Je,Et.width,Et.height,Mt,Et.data):F.texSubImage2D(F.TEXTURE_2D,Me,Re,Je,Te,xe,Mt,fn,Et);Se.pixelStorei(F.UNPACK_ROW_LENGTH,vn),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,Qa),Se.pixelStorei(F.UNPACK_SKIP_ROWS,dn),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,lo),Me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),Se.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ie.setTextureCube(T,0):T.isData3DTexture?Ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ie.setTexture2DArray(T,0):Ie.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){L=0,U=0,W=null,Se.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),n.unpackColorSpace=et._getUnpackColorSpace()}}const JC=`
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
}`,$C=`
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
}`,Ys={iso:{yaw:.14,pitch:.29,zoom:1,x:0,y:0},front:{yaw:0,pitch:0,zoom:1,x:0,y:0},top:{yaw:0,pitch:1.52,zoom:1,x:0,y:0},side:{yaw:1.57,pitch:0,zoom:1,x:0,y:0}};function e3(t,e=Ys.iso){if(!t||t.particles.length<4)return{...e};let n=0;const i=t.particles;for(let s=0;s<i.length;s+=4){const r=Math.hypot(i[s],i[s+1],i[s+2]);r>n&&(n=r)}const a=n>100?Math.min(3.2,Math.max(.33,3600/n)):1;return{...e,zoom:a,x:0,y:0}}const t3=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];function OS(t){const e=new Float32Array(t.length/4*24*4);let n=0;for(let i=0;i<t.length;i+=4){const a=t[i+3];for(const s of t3)for(const r of s){for(let l=0;l<3;l++)e[n++]=t[i+l]+(r&1<<l?a:-a);e[n++]=0}}return e}function gr(t,e,n,i,a,s,r){const l=Math.cos(i.yaw),o=Math.sin(i.yaw),c=Math.cos(i.pitch),d=Math.sin(i.pitch),p=(t-r[0])/1e3,u=(e-r[1])/1e3,h=(n-r[2])/1e3,x=l*p-o*u,S=o*p+l*u,_=Math.max(.25,9/i.zoom+c*S+d*h);return[(a*(1+i.x)+x*2.55*s/_)/2,(s*(1-i.y)-(c*h-d*S)*2.55*s/_)/2,_]}function n3(t){const e=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(!e)return null;const n=new QC({canvas:t,context:e,alpha:!0,antialias:!0});n.setClearColor(0,0);const i=new Pb,a=new Yp,s=new _i,r=new _i,l={value:new Ut},o={value:new it},c={value:new it},d={value:new it},p={value:[0,0,0]},u=v=>new yS({vertexShader:JC,fragmentShader:$C,uniforms:{viewState:l,aspectPan:o,pan:c,visible:d,focusOffset:p,size:{value:1},mode:{value:v}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wx,blendEquation:os,blendSrc:Fp,blendDst:v===2?Kc:Xd,blendSrcAlpha:Xd,blendDstAlpha:Kc}),h=u(0),x=u(1),S=u(2),_=new f0(s,h),f=new f0(s,x),g=new Yb(r,S);[_,f,g].forEach((v,b)=>{v.frustumCulled=!1,v.renderOrder=b,i.add(v)});let M=null;function y(v,b){const w=v.getAttribute("particle");if(w&&w.count===b.length/4)w.array.set(b),w.needsUpdate=!0;else{w&&v.dispose();const D=new Va(new Float32Array(b),4);v.setAttribute("particle",D),v.setAttribute("position",D)}v.setDrawRange(0,b.length/4)}let C=0,R=0;return{draw(v,b,w,D,I,V){(C!==t.width||R!==t.height)&&(C=t.width,R=t.height,n.setSize(C,R,!1)),v&&(v!==M&&(y(s,v.particles),y(r,OS(v.boxes)),M=v),p.value=V,l.value.set(b.yaw,b.pitch,9/b.zoom,2.55),o.value.set(R/C,0),c.value.set(b.x,b.y),d.value.set(+w[0],+w[1]),h.uniforms.size.value=30*I,x.uniforms.size.value=2.75*I,g.visible=D&&v.boxes.length>0,n.render(i,a))},free(){s.dispose(),r.dispose(),h.dispose(),x.dispose(),S.dispose(),n.dispose()}}}function i3(t){const e=t.getContext("2d");if(!e)return null;const n=["46,196,255","209,112,255"].map(i=>{const a=document.createElement("canvas");a.width=a.height=48;const s=a.getContext("2d"),r=s.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"rgba("+i+",.92)"),r.addColorStop(.14,"rgba("+i+",.48)"),r.addColorStop(.24,"rgba("+i+",.09)"),r.addColorStop(.52,"rgba("+i+",.02)"),r.addColorStop(1,"rgba("+i+",0)"),s.fillStyle=r,s.fillRect(0,0,48,48),a});return{draw(i,a,s,r,l,o){const{width:c,height:d}=t;if(e.clearRect(0,0,c,d),!i)return;e.globalCompositeOperation="lighter";const p=i.particles;for(let u=0;u<p.length;u+=4){const h=p[u+3];if(!s[h])continue;const[x,S,_]=gr(p[u],p[u+1],p[u+2],a,c,d,o),f=Math.max(8,Math.min(44,235*l/_));x+f>=0&&S+f>=0&&x<c+f&&S<d+f&&e.drawImage(n[h],x-f/2,S-f/2,f,f)}if(r){e.globalCompositeOperation="source-over",e.strokeStyle="rgba(92,174,224,.28)",e.beginPath();const u=OS(i.boxes);for(let h=0;h<u.length;h+=8){const x=gr(u[h],u[h+1],u[h+2],a,c,d,o),S=gr(u[h+4],u[h+5],u[h+6],a,c,d,o);e.moveTo(x[0],x[1]),e.lineTo(S[0],S[1])}e.stroke()}},free(){}}}function a3({frame:t,show:e,showBoxes:n,reset:i,cameraCommand:a,selectedId:s,onSelect:r,followSelected:l=!1,trails:o,onCameraChange:c,externalCamera:d}){const p=ue.useRef(null),u=ue.useRef(null),h=ue.useRef(null),x=ue.useRef({...Ys.iso}),S=ue.useRef({...Ys.iso}),_=ue.useRef(0),f=ue.useRef({frame:t,show:e,showBoxes:n,selectedId:s,followSelected:l,trails:o}),g=ue.useRef({onSelect:r,onCameraChange:c}),M=ue.useRef(()=>{}),[y,C]=ue.useState("");return ue.useEffect(()=>{g.current={onSelect:r,onCameraChange:c}},[r,c]),ue.useEffect(()=>{const R=p.current,v=u.current,b=h.current;let w=R,D;try{D=n3(R)}catch{D=null}D||(w=v,R.hidden=!0,v.hidden=!1,D=i3(v));const I=D;if(!I){C("This browser could not initialize the particle view.");return}function V(){const{frame:se,selectedId:B,followSelected:ie}=f.current;return ie&&B!=null&&se&&B*4+2<se.particles.length?[se.particles[B*4],se.particles[B*4+1],se.particles[B*4+2]]:[0,0,0]}function Q(se,B,ie,fe){const ge=b.getContext("2d");if(!ge)return;(b.width!==se||b.height!==B)&&(b.width=se,b.height=B),ge.clearRect(0,0,se,B);const{frame:oe,selectedId:we,trails:dt,show:De}=f.current;if(oe&&(dt&&dt.size>0&&(ge.lineWidth=Math.max(1,1.3*ie),dt.forEach((Be,Ke)=>{if(Be.length<2)return;const Pe=Be[0].halo;if(!De[Pe])return;const gt=Ke===we;ge.strokeStyle=gt?"rgba(255,216,102,0.92)":Pe===0?"rgba(46,196,255,0.34)":"rgba(209,112,255,0.34)",ge.lineWidth=gt?2.2*ie:1.15*ie,ge.beginPath();for(let Xe=0;Xe<Be.length;Xe++){const[wt,st]=gr(Be[Xe].x,Be[Xe].y,Be[Xe].z,x.current,se,B,fe);Xe===0?ge.moveTo(wt,st):ge.lineTo(wt,st)}ge.stroke()})),we!=null&&we*4+3<oe.particles.length)){const Be=we*4;if(De[oe.particles[Be+3]]){const[Ke,Pe]=gr(oe.particles[Be],oe.particles[Be+1],oe.particles[Be+2],x.current,se,B,fe),gt=9*ie;ge.strokeStyle="rgba(255,216,102,0.95)",ge.lineWidth=1.8*ie,ge.beginPath(),ge.arc(Ke,Pe,gt,0,Math.PI*2),ge.stroke(),ge.beginPath(),ge.arc(Ke,Pe,2.5*ie,0,Math.PI*2),ge.fillStyle="#fff5d6",ge.fill()}}}M.current=()=>{const se=Math.min(2,window.devicePixelRatio||1),B=Math.round(w.clientWidth*se),ie=Math.round(w.clientHeight*se);if(!B||!ie)return;(B!==w.width||ie!==w.height)&&(w.width=B,w.height=ie);const{frame:fe,show:ge,showBoxes:oe}=f.current,we=V();I.draw(fe,x.current,ge,oe,se,we),Q(B,ie,se,we)};function O(){cancelAnimationFrame(_.current);const se=()=>{const B=x.current,ie=S.current,fe=.18;let ge=!1;["yaw","pitch","zoom","x","y"].forEach(oe=>{const we=ie[oe]-B[oe];Math.abs(we)>.001?(B[oe]+=we*fe,ge=!0):B[oe]=ie[oe]}),M.current(),ge&&(_.current=requestAnimationFrame(se))};_.current=requestAnimationFrame(se)}const j=new ResizeObserver(M.current);j.observe(w),M.current();let L=null;const U=se=>{w.setPointerCapture(se.pointerId),L={id:se.pointerId,x:se.clientX,y:se.clientY,downX:se.clientX,downY:se.clientY,moved:!1}},W=se=>{var fe,ge;if((L==null?void 0:L.id)!==se.pointerId)return;const B=se.clientX-L.x,ie=se.clientY-L.y;Math.hypot(se.clientX-L.downX,se.clientY-L.downY)>4&&(L.moved=!0),se.shiftKey||se.buttons===2?(x.current.x+=B/w.clientWidth*2,x.current.y-=ie/w.clientHeight*2):(x.current.yaw+=B*.007,x.current.pitch=Math.max(-1.55,Math.min(1.55,x.current.pitch+ie*.007))),S.current={...x.current},L.x=se.clientX,L.y=se.clientY,(ge=(fe=g.current).onCameraChange)==null||ge.call(fe,{...x.current}),M.current()},H=se=>{if((L==null?void 0:L.id)!==se.pointerId)return;const B=!L.moved&&se.button===0;if(L=null,B&&g.current.onSelect&&f.current.frame){const ie=w.getBoundingClientRect(),fe=Math.min(2,window.devicePixelRatio||1),ge=(se.clientX-ie.left)*fe,oe=(se.clientY-ie.top)*fe,we=w.width,dt=w.height,De=f.current.frame.particles,Be=f.current.show,Ke=V();let Pe=null,gt=16*fe;for(let Xe=0;Xe<De.length;Xe+=4){if(!Be[De[Xe+3]])continue;const[wt,st]=gr(De[Xe],De[Xe+1],De[Xe+2],x.current,we,dt,Ke),mn=Math.hypot(wt-ge,st-oe);mn<gt&&(gt=mn,Pe=Xe/4)}g.current.onSelect(Pe)}},K=se=>{var B,ie;se.preventDefault(),x.current.zoom=Math.min(3.5,Math.max(.33,x.current.zoom*Math.exp(-se.deltaY*.001))),S.current={...x.current},(ie=(B=g.current).onCameraChange)==null||ie.call(B,{...x.current}),M.current()},ae=se=>se.preventDefault(),be=se=>{var ie,fe;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","0"].includes(se.key))return;se.preventDefault();const B=S.current;se.key==="0"&&(S.current={...Ys.iso}),se.key==="ArrowLeft"&&(B.yaw-=.14),se.key==="ArrowRight"&&(B.yaw+=.14),se.key==="ArrowUp"&&(B.pitch=Math.max(-1.55,B.pitch-.14)),se.key==="ArrowDown"&&(B.pitch=Math.min(1.55,B.pitch+.14)),(se.key==="+"||se.key==="-")&&(B.zoom=Math.min(3.5,Math.max(.33,B.zoom*(se.key==="+"?1.15:.87)))),(fe=(ie=g.current).onCameraChange)==null||fe.call(ie,{...S.current}),O()};return w.addEventListener("pointerdown",U),w.addEventListener("pointermove",W),w.addEventListener("pointerup",H),w.addEventListener("pointercancel",H),w.addEventListener("wheel",K,{passive:!1}),w.addEventListener("contextmenu",ae),w.addEventListener("keydown",be),w._animate=O,()=>{cancelAnimationFrame(_.current),j.disconnect(),I.free(),w.removeEventListener("pointerdown",U),w.removeEventListener("pointermove",W),w.removeEventListener("pointerup",H),w.removeEventListener("pointercancel",H),w.removeEventListener("wheel",K),w.removeEventListener("contextmenu",ae),w.removeEventListener("keydown",be)}},[]),ue.useEffect(()=>{f.current={frame:t,show:e,showBoxes:n,selectedId:s,followSelected:l,trails:o},M.current()},[t,e,n,s,l,o]),ue.useEffect(()=>{var R,v,b,w;S.current={...Ys.iso},(v=(R=p.current)==null?void 0:R._animate)==null||v.call(R),(w=(b=u.current)==null?void 0:b._animate)==null||w.call(b)},[i]),ue.useEffect(()=>{var R,v,b,w,D,I;a&&(S.current=a.preset==="fit"?e3(f.current.frame,x.current):{...Ys[a.preset]},(v=(R=g.current).onCameraChange)==null||v.call(R,{...S.current}),(w=(b=p.current)==null?void 0:b._animate)==null||w.call(b),(I=(D=u.current)==null?void 0:D._animate)==null||I.call(D))},[a==null?void 0:a.id]),ue.useEffect(()=>{d&&(x.current={...d.view},S.current={...d.view},M.current())},[d==null?void 0:d.version]),m.jsxs(m.Fragment,{children:[m.jsx("canvas",{ref:p,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0}),m.jsx("canvas",{ref:u,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0,hidden:!0}),m.jsx("canvas",{ref:h,className:"scene-overlay","aria-hidden":"true"}),y&&m.jsx("span",{role:"status",className:"scene-message",children:y})]})}const Jo={count:3200,preset:"collision",solver:"tree",seed:42,primary:1e3,ratio:1,scale:420,separation:4e3,speed:1e3,impact:0,dt:4,softening:35,theta:.5,sigma:0,smoothing:120,link:125,leaf:8,depth:20,adaptive:!1,min_dt:.25,eta:.08},Oe=(t,e=0)=>t==null?"—":t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e});async function ai(t,e){const n=await fetch(t,e);if(!n.ok){const i=await n.json().catch(()=>null),a=i==null?void 0:i.detail;throw new Error(typeof a=="string"?a:Array.isArray(a)?a.map(s=>s.loc.at(-1)+" "+s.msg).join(". "):"The simulation server returned "+n.status+".")}return n}async function z0(t,e,n,i=3){const s=await(await ai("/api/runs/"+t+"/frame?steps="+e+"&show_boxes="+n+"&octree_depth="+i,{method:"POST"})).arrayBuffer(),r=new DataView(s).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r)));return{stats:l.stats,particles:new Float32Array(s,4+r,4*l.count),boxes:new Float32Array(s,4+r+16*l.count,4*l.boxes)}}function jf({history:t,field:e,label:n,unit:i,color:a,scale:s=1}){var o;const r=ue.useRef(null);ue.useEffect(()=>{const c=r.current;function d(){const u=Math.min(window.devicePixelRatio||1,2),h=c.clientWidth,x=c.clientHeight;if(!h||!x)return;c.width=h*u,c.height=x*u;const S=c.getContext("2d");S.scale(u,u);const _=5,f=h-57,g=9,M=x-22,y=t.map(U=>U[e]*s);if(!y.length)return;const C=Math.min(...y),R=Math.max(...y),v=Math.max(R-C,Math.abs(R)*.01,1e-5),b=C-v*.15,w=b+v*1.3,D=t[0].time,I=t.at(-1).time,V=D,Q=Math.max(D+4,I),O=U=>_+(t[U].time-V)/(Q-V)*(f-_),j=U=>M-(U-b)/(w-b)*(M-g);S.font="10px ui-monospace, monospace",S.fillStyle="#96adbf",S.lineWidth=1,S.strokeStyle="#263949";for(let U=0;U<3;U++){const W=g+(M-g)*U/2;S.beginPath(),S.moveTo(_,W),S.lineTo(f,W),S.stroke();const H=w-(w-b)*U/2;S.fillText(Math.abs(H)<.05&&H!==0?H.toExponential(1):Oe(H,Math.abs(H)>10?0:2),f+6,W+3)}S.fillText(Oe(D)+" Myr",_,x-4),S.textAlign="right",S.fillText(Oe(Q)+" Myr",f,x-4),S.textAlign="left";const L=S.createLinearGradient(0,g,0,M);L.addColorStop(0,a+"4a"),L.addColorStop(1,a+"03"),S.beginPath(),y.forEach((U,W)=>W?S.lineTo(O(W),j(U)):S.moveTo(O(W),j(U))),S.lineTo(O(y.length-1),M),S.lineTo(_,M),S.closePath(),S.fillStyle=L,S.fill(),S.beginPath(),y.forEach((U,W)=>W?S.lineTo(O(W),j(U)):S.moveTo(O(W),j(U))),S.strokeStyle=a,S.lineWidth=1.7,S.stroke(),S.beginPath(),S.arc(O(y.length-1),j(y.at(-1)),3,0,Math.PI*2),S.fillStyle=a,S.fill()}const p=new ResizeObserver(d);return p.observe(c),d(),()=>p.disconnect()},[t,e,a,s]);const l=(o=t.at(-1))==null?void 0:o[e];return m.jsxs("section",{className:"panel trend",children:[m.jsxs("div",{className:"trend-top",children:[m.jsxs("h3",{children:[m.jsx("span",{className:"dot",style:{background:a}}),n]}),m.jsx("span",{children:i})]}),m.jsx("p",{className:"trend-value",children:l==null?"—":s===100&&l!==0&&Math.abs(l*100)<.001?(l*100).toExponential(2):Oe(l*s,e==="drift"?3:0)}),m.jsx("canvas",{ref:r,role:"img","aria-label":n+" over simulated time"})]})}const s3=[[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],r3=[[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];function Wf({data:t,maxValue:e,residual:n=!1}){const i=ue.useRef(null);return ue.useEffect(()=>{if(!t)return;const a=t.bins,s=i.current.getContext("2d"),r=s.createImageData(a,a),l=e??t.values.reduce((c,d)=>Math.max(c,Math.abs(d)),0),o=n?r3:s3;for(let c=0;c<a;c++)for(let d=0;d<a;d++){const p=4*(c*a+d),u=t.values[(a-1-c)*a+d],h=n?2+(l?u/l*2:0):l?Math.log1p(u)/Math.log1p(l)*4:0,x=Math.min(3,Math.floor(h)),S=h-x;for(let _=0;_<3;_++)r.data[p+_]=o[x][_]*(1-S)+o[x+1][_]*S;r.data[p+3]=255}s.putImageData(r,0,0)},[t,e,n]),t?m.jsxs("div",{className:"heat-view",children:[m.jsx("canvas",{ref:i,width:t.bins,height:t.bins,role:"img","aria-label":"Projected mass density"}),m.jsxs("div",{className:"heat-meta",children:[m.jsxs("span",{children:["−",Oe(t.radius)," to +",Oe(t.radius)," kpc"]}),m.jsxs("span",{children:[Oe(t.time)," Myr · ",n?"linear ΔΣ":"log(1 + Σ)"]})]}),m.jsx("div",{className:"heat-scale "+(n?"residual":"")})]}):m.jsx("div",{className:"heat-empty",children:"Generate a projection from the active simulation."})}const l3="modulepreload",o3=function(t){return"/"+t},B0={},H0=function(e,n,i){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=o3(o),o in B0)return;B0[o]=!0;const c=o.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${d}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":l3,c||(p.as="script"),p.crossOrigin="",p.href=o,l&&p.setAttribute("nonce",l),document.head.appendChild(p),c)return new Promise((u,h)=>{p.addEventListener("load",u),p.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${o}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return a.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function c3({report:t}){const e=ue.useRef(null),[n,i]=ue.useState(!1),[a,s]=ue.useState(!1);async function r(){const{default:l}=await H0(async()=>{const{default:o}=await import("./plotly-basic.min-BuKEIiMu.js").then(c=>c.p);return{default:o}},[]);e.current&&await l.downloadImage(e.current,{format:"png",filename:"gravity-benchmark",scale:3})}return ue.useEffect(()=>{const l=e.current,o=[...t.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];if(!o.length)return;const c=o.map(u=>Number(u[1]).toLocaleString());let d=!1,p=()=>{};return H0(async()=>{const{default:u}=await import("./plotly-basic.min-BuKEIiMu.js").then(h=>h.p);return{default:u}},[]).then(({default:u})=>{if(d)return;p=()=>u.purge(l);const h=[{type:"bar",name:"Barnes–Hut build + walk",x:c,y:o.map(S=>Number(S[3])+Number(S[4])),marker:{color:"#73cedf"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"},{type:"bar",name:"Direct gravity",x:c,y:o.map(S=>Number(S[5])),marker:{color:"#efbc75"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"}],x={gridcolor:"#293947",zerolinecolor:"#384c5d",automargin:!0};return u.newPlot(l,h,{paper_bgcolor:"#111b25",plot_bgcolor:"#111b25",font:{color:"#dceaf2",size:11},margin:{l:65,r:22,t:26,b:76},barmode:"group",bargap:.28,xaxis:{...x,title:{text:"Particles"},type:"category"},yaxis:{...x,title:{text:"Force computation (ms)"}},legend:{orientation:"h",x:0,y:1.12},hovermode:"closest"},{responsive:!0,displayModeBar:!1}).then(()=>{d||s(!0)})}).catch(()=>{d||i(!0)}),()=>{d=!0,p()}},[t]),m.jsxs(m.Fragment,{children:[n&&m.jsx("p",{role:"status",children:"Plot unavailable. The measured timings are listed below."}),m.jsx("div",{className:"benchmark",ref:e,"aria-label":"Measured gravity runtime comparison"}),a&&m.jsx("div",{children:m.jsx("button",{type:"button",className:"button",onClick:()=>void r(),children:"Download chart PNG"})})]})}const Oh=["#77dceb","#ffbf72","#c1a8ff","#8fdf96","#ff90aa"],PS=[["rmse","Map error (κ RMSE)"],["interval_scatter","Simulated scatter events per interval"],["separation","3D halo separation (kpc)"],["central_density","Central density (M☉/kpc³)"]];function u3({tracks:t,selected:e,onSelect:n,metric:i}){var d;const a=t[0].snapshots.map(p=>p.time),s=a[0],r=a.at(-1),l=Math.max(1e-12,...t.flatMap(p=>p.snapshots.map(u=>u[i]))),o=p=>63+550*(p-s)/Math.max(1,r-s),c=p=>150-116*p/l;return m.jsxs("svg",{className:"history-chart",viewBox:"0 0 635 184","aria-label":(d=PS.find(p=>p[0]===i))==null?void 0:d[1],children:[[0,.25,.5,.75,1].map(p=>m.jsxs("g",{children:[m.jsx("line",{x1:63,x2:613,y1:c(p*l),y2:c(p*l)}),m.jsx("text",{x:56,y:c(p*l)+3,textAnchor:"end",children:Number((p*l).toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:3})})]},p)),m.jsx("line",{className:"history-cursor",x1:o(e),x2:o(e),y1:29,y2:151}),m.jsxs("text",{x:63,y:170,children:[Oe(s)," Myr"]}),m.jsxs("text",{x:613,y:170,textAnchor:"end",children:[Oe(r)," Myr"]}),t.map((p,u)=>m.jsxs("g",{children:[m.jsx("polyline",{fill:"none",stroke:Oh[u],strokeWidth:"2",points:p.snapshots.map(h=>o(h.time)+","+c(h[i])).join(" ")}),p.snapshots.map(h=>m.jsx("circle",{cx:o(h.time),cy:c(h[i]),r:h.time===e?5:3,fill:Oh[u],onClick:()=>n(h.time),children:m.jsxs("title",{children:[Oe(h.time)," Myr · ",h[i]]})},h.time))]},p.sigma))]})}function f3({tracks:t,ranked:e,selected:n,onSelect:i,metric:a,coreRadius:s,download:r}){const[l,o]=ue.useState("rmse"),c=t[0].snapshots.map(d=>d.time);return m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Collision timeline"})}),m.jsxs("div",{className:"workspace-form",children:[m.jsxs("div",{className:"timeline-controls",children:[m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Snapshot viewed"}),m.jsx("select",{value:n,onChange:d=>i(Number(d.target.value)),children:c.map(d=>m.jsxs("option",{value:d,children:[Oe(d)," Myr"]},d))})]}),m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Plot"}),m.jsx("select",{value:l,onChange:d=>o(d.target.value),children:PS.map(([d,p])=>m.jsx("option",{value:d,children:p},d))})]}),m.jsx("button",{className:"button",onClick:r,children:"Download comparison report"})]}),m.jsx("div",{className:"history-key",children:t.map((d,p)=>m.jsx("span",{style:{color:Oh[p]},children:d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"},d.sigma))}),m.jsx(u3,{tracks:t,selected:n,onSelect:i,metric:l}),m.jsxs("p",{className:"muted",children:["Central density is averaged within ",s," kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation."]}),m.jsx("div",{className:"matcher-table",children:m.jsxs("table",{children:[m.jsxs("caption",{children:["Closest snapshots by ",a==="rmse"?"κ RMSE":"uncertainty-scaled RMSE"]}),m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Model"}),m.jsx("th",{children:"Time (Myr)"}),m.jsx("th",{children:"Stage"}),m.jsx("th",{children:"Error"})]})}),m.jsx("tbody",{children:e.slice(0,8).map(d=>{const p=t[d.track].snapshots[d.snapshot];return m.jsxs("tr",{children:[m.jsx("td",{children:p.sigma===0?"CDM":"SIDM "+p.sigma}),m.jsx("td",{children:m.jsx("button",{className:"candidate-button","aria-pressed":p.time===n,onClick:()=>i(p.time),children:Oe(p.time)})}),m.jsx("td",{children:p.stage}),m.jsx("td",{children:Oe(d.score,4)})]},d.track+"-"+d.snapshot)})})]})}),m.jsxs("details",{children:[m.jsx("summary",{children:"Initial conditions and numerical checks"}),m.jsx("ul",{children:t.map(d=>m.jsxs("li",{children:[d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"," · seed ",d.initial_conditions.seed," · ",Oe(d.initial_conditions.count)," particles · first passage ",d.first_passage===null?"unresolved":Oe(d.first_passage)+" Myr",d.validation?" · "+d.validation.status:""]},d.sigma))})]})]})]})}const d3="https://archive.stsci.edu/prepds/frontier/lensmodels/",h3="https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits";function qf({title:t,values:e,bins:n,radius:i,low:a,high:s,residual:r=!1}){const l=ue.useRef(null);return ue.useEffect(()=>{const o=l.current.getContext("2d"),c=o.createImageData(n,n),d=r?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];for(let p=0;p<n;p++)for(let u=0;u<n;u++){const h=e[(n-1-p)*n+u];if(h===null)continue;const x=s>a?Math.max(0,Math.min(1,(h-a)/(s-a))):.5,S=(r?x:Math.asinh(8*x)/Math.asinh(8))*2,_=Math.min(1,Math.floor(S)),f=S-_,g=(p*n+u)*4;for(let M=0;M<3;M++)c.data[g+M]=d[_][M]*(1-f)+d[_+1][M]*f;c.data[g+3]=255}o.putImageData(c,0,0)},[e,n,a,s,r]),m.jsxs("section",{className:"panel lens-map",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:t})}),m.jsxs("div",{className:"heat-view",children:[m.jsx("canvas",{ref:l,width:n,height:n,role:"img","aria-label":t}),m.jsx("div",{className:"heat-scale "+(r?"residual":"")}),m.jsxs("div",{className:"heat-meta",children:[m.jsx("span",{children:Oe(a,2)}),m.jsx("span",{children:r?"Δκ":"κ"}),m.jsx("span",{children:Oe(s,2)})]}),m.jsxs("p",{className:"muted",children:["±",Oe(i)," kpc per axis"]})]})]})}function Xs({label:t,name:e,min:n,max:i,value:a,step:s="any",required:r=!0}){return m.jsxs("label",{className:"field",children:[m.jsx("span",{children:t}),m.jsx("input",{name:e,type:"number",min:n,max:i,step:s,defaultValue:a,required:r})]})}function p3({onRecord:t}){const[e,n]=ue.useState("normalized"),[i,a]=ue.useState(!1),[s,r]=ue.useState(0),[l,o]=ue.useState(""),[c,d]=ue.useState(null);async function p(g){g.preventDefault();const M=new FormData(g.currentTarget);M.get("ra")===""&&M.delete("ra"),M.get("dec")===""&&M.delete("dec");for(const R of["uncertainty","footprint"]){const v=M.get(R);v instanceof File&&!v.name&&v.size===0&&M.delete(R)}const y=M.get("primary");if(y instanceof File&&y.size>128*1024**2){o("Choose a FITS file under 128 MiB.");return}const C=M.get("simulation");if(C instanceof File&&C.size>16*1024**2){o("Choose a simulation JSON under 16 MiB.");return}a(!0),o(""),d(null);try{const R=await(await ai("/api/public-data/compare-convergence",{method:"POST",body:M})).json(),v=R.ranked[0];r(v?R.tracks[v.track].snapshots[v.snapshot].time:R.time),d(R),R.record_id&&(t==null||t(R.record_id))}catch(R){o(R.message)}finally{a(!1)}}function u(){const g=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),M=document.createElement("a");M.href=g,M.download="lensing-comparison-report.json",M.click(),setTimeout(()=>URL.revokeObjectURL(g),1e3)}const h=(c==null?void 0:c.tracks.map(g=>g.snapshots.find(M=>M.time===s)??g.snapshots.at(-1)))??[],x=c?[...c.observed,...h.flatMap(g=>g.map)].filter(g=>g!==null):[],S=Math.min(0,...x),_=Math.max(0,...x),f=c?Math.max(...h.flatMap(g=>g.residual.map(M=>Math.abs(M??0)))):0;return m.jsxs("div",{className:"matcher-grid",children:[m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Comparison inputs"})}),m.jsxs("form",{className:"workspace-form lens-form",onSubmit:p,children:[m.jsxs("div",{className:"lens-links",children:[m.jsx("a",{href:h3,target:"_blank",rel:"noreferrer",children:"Abell 2744 κ FITS"}),m.jsx("a",{href:d3,target:"_blank",rel:"noreferrer",children:"Hubble Frontier Fields archive"})]}),m.jsx("p",{className:"muted",children:"Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1."}),m.jsxs("fieldset",{disabled:i,className:"lens-fields",children:[m.jsxs("label",{className:"field file-field",children:[m.jsx("span",{children:"Downloaded simulation (.json)"}),m.jsx("input",{name:"simulation",type:"file",accept:".json,application/json","aria-describedby":"simulation-file-help",required:!0}),m.jsx("small",{id:"simulation-file-help",children:"From Simulation → Download simulation JSON."})]}),m.jsxs("label",{className:"field file-field",children:[m.jsx("span",{children:"Public convergence map (.fits or .fits.gz)"}),m.jsx("input",{name:"primary",type:"file",accept:".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits",required:!0})]}),m.jsx(Xs,{label:"Lens redshift",name:"lens_z",min:.001,max:5,value:.308}),m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Map calibration"}),m.jsxs("select",{value:e,onChange:g=>n(g.target.value),children:[m.jsx("option",{value:"normalized",children:"Geometry normalized to Dls / Ds = 1"}),m.jsx("option",{value:"source",children:"Specified source redshift"})]})]}),e==="source"?m.jsx(Xs,{label:"Map source redshift",name:"source_z",min:.001,max:20,value:3}):m.jsx("input",{type:"hidden",name:"source_z",value:"0"}),m.jsxs("details",{children:[m.jsx("summary",{children:"Map alignment and optional FITS files"}),m.jsxs("div",{className:"lens-advanced",children:[m.jsx(Xs,{label:"Smoothing σ (kpc)",name:"smoothing",min:10,max:300,value:75}),m.jsxs("label",{className:"field file-field",children:[m.jsx("span",{children:"κ uncertainty FITS (optional)"}),m.jsx("input",{name:"uncertainty",type:"file",accept:".fits,.fits.gz"})]}),m.jsxs("label",{className:"field file-field",children:[m.jsx("span",{children:"Valid-pixel mask FITS (optional)"}),m.jsx("input",{name:"footprint",type:"file",accept:".fits,.fits.gz"})]}),m.jsx("p",{className:"muted",children:"Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere."}),m.jsx(Xs,{label:"Merger-axis angle, east toward north (°)",name:"angle",min:-180,max:180,value:0}),m.jsx(Xs,{label:"Centre RA, ICRS (°)",name:"ra",min:0,max:359.999999,required:!1}),m.jsx(Xs,{label:"Centre Dec, ICRS (°)",name:"dec",min:-89.999999,max:89.999999,required:!1}),m.jsx("p",{className:"muted",children:"Leave both coordinates blank to use the FITS image centre."})]})]})]}),m.jsx("button",{className:"button primary",type:"submit",disabled:i,children:"Compare files"}),i&&m.jsx("p",{role:"status",children:"Aligning the public map and scoring your saved snapshots…"}),l&&m.jsx("p",{className:"matcher-error",role:"alert",children:l})]})]}),m.jsx("div",{className:"projection-results",children:c?m.jsxs(m.Fragment,{children:[m.jsx(f3,{tracks:c.tracks,ranked:c.ranked,metric:c.ranking_metric,selected:s,onSelect:r,coreRadius:c.core_radius,download:u}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Comparison results"})}),m.jsxs("div",{className:"workspace-form",children:[m.jsxs("p",{className:"lens-filename",children:["Simulation file · ",c.simulation_file]}),m.jsxs("p",{className:"lens-filename",children:["Public FITS · ",c.name]}),c.record_id&&m.jsxs("p",{className:"muted",children:["Research record ",c.record_id]}),c.near_matches&&m.jsxs("p",{className:"muted",children:[Oe(c.near_matches.count)," snapshots within 5% of the lowest error, from ",Oe(c.near_matches.min_time)," to ",Oe(c.near_matches.max_time)," Myr, at σ/m ",c.near_matches.sigmas.join(", ")," cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model."]}),c.ranked.length===0&&m.jsx("p",{className:"matcher-error",children:"The simulation file reports failed numerical checks for every track. You can still inspect their snapshots."}),c.ranking_stability&&m.jsxs("p",{className:"muted",children:["Under resampling of ",c.ranking_stability.blocks," spatial blocks, the middle 90% of top-ranked times was ",c.ranking_stability.time_quantiles_myr.map(g=>Oe(g)).join("–")," Myr. Selection frequencies ",c.ranking_stability.model_selection_frequency.map(g=>(g.sigma===0?"CDM":"SIDM "+g.sigma)+" "+Oe(g.fraction*100)+"%").join(" · "),". These describe ranking stability under the resampling assumptions."]}),m.jsxs("p",{className:"muted",children:["Common sky coverage ",Oe(100*c.coverage,1),"% · Snapshot ",Oe(s)," Myr · Smoothing ",Oe(c.smoothing)," kpc"]}),m.jsxs("p",{className:"muted",children:["Lens z ",c.lens_z," · ",c.source_z?"Source z "+c.source_z:"Dls / Ds = 1"," · Centre ",Oe(c.ra,5),"°, ",Oe(c.dec,5),"°"]}),m.jsx("div",{className:"matcher-table",children:m.jsxs("table",{children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Simulation"}),m.jsx("th",{children:"κ RMSE"}),m.jsx("th",{children:"Scatter events"}),m.jsx("th",{children:"Halo separation (kpc)"}),m.jsx("th",{children:"Central density (M☉/kpc³)"}),m.jsx("th",{children:"Mass in field (M☉)"})]})}),m.jsx("tbody",{children:h.map(g=>m.jsxs("tr",{children:[m.jsx("td",{children:g.sigma===0?"CDM":"SIDM · "+g.sigma+" cm²/g"}),m.jsx("td",{children:Oe(g.rmse,4)}),m.jsx("td",{children:Oe(g.scatter)}),m.jsx("td",{children:Oe(g.separation,1)}),m.jsx("td",{children:g.central_density.toExponential(2)}),m.jsx("td",{children:g.projected_mass.toExponential(2)})]},g.sigma))})]})}),m.jsx("p",{className:"muted",children:"Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory."})]})]}),m.jsxs("div",{className:"matcher-maps",children:[m.jsx(qf,{title:"Published κ reconstruction",values:c.observed,bins:c.bins,radius:c.radius,low:S,high:_}),h.map(g=>m.jsx(qf,{title:g.sigma===0?"CDM convergence":"SIDM "+g.sigma+" convergence",values:g.map,bins:c.bins,radius:c.radius,low:S,high:_},g.sigma))]}),m.jsx("div",{className:"projection-pair",children:h.map(g=>m.jsx(qf,{title:g.sigma===0?"CDM − published":"SIDM "+g.sigma+" − published",values:g.residual,bins:c.bins,radius:c.radius,low:-f,high:f,residual:!0},g.sigma))})]}):m.jsx("section",{className:"panel workspace-form matcher-empty",children:m.jsx("p",{children:"Upload both files to see side-by-side maps, match scores, and the collision timeline."})})})]})}function G0({item:t}){return m.jsxs("article",{className:"source-entry",children:[m.jsx("h3",{children:m.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",children:t.title})}),m.jsxs("p",{className:"muted",children:[t.authors," · ",t.date," · ",t.version]}),m.jsx("p",{children:t.summary}),m.jsxs("details",{children:[m.jsx("summary",{children:"Source details"}),m.jsxs("dl",{children:[m.jsxs("div",{children:[m.jsx("dt",{children:"Quantities and units"}),m.jsxs("dd",{children:[t.quantities.join(", ")," · ",t.units]})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Assumptions"}),m.jsx("dd",{children:t.assumptions})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Scope"}),m.jsx("dd",{children:t.range})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Uncertainty"}),m.jsx("dd",{children:t.uncertainty})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Validation status"}),m.jsx("dd",{children:t.validation})]})]})]})]})}function m3({recordId:t}){const[e,n]=ue.useState([]),[i,a]=ue.useState(null),[s,r]=ue.useState(""),[l,o]=ue.useState(t),[c,d]=ue.useState(null),[p,u]=ue.useState(""),[h,x]=ue.useState(!1);ue.useEffect(()=>{const _=new AbortController;return ai("/api/research/evidence",{signal:_.signal}).then(f=>f.json()).then(n).catch(f=>{_.signal.aborted||u(f.message)}),ai("/api/research/benchmark",{signal:_.signal}).then(f=>f.json()).then(a).catch(f=>{_.signal.aborted||u(f.message)}),()=>_.abort()},[]);async function S(_){_.preventDefault(),x(!0),u(""),d(null);try{const f=await ai("/api/research/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s,record_id:l.trim()||null})});d(await f.json())}catch(f){u(f.message)}finally{x(!1)}}return m.jsxs("div",{className:"projection-results",children:[m.jsxs("div",{className:"secondary-grid research-layout",children:[m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Research assistant"})}),m.jsxs("form",{className:"workspace-form",onSubmit:S,children:[m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Question"}),m.jsx("textarea",{value:s,onChange:_=>r(_.target.value),required:!0,minLength:3,maxLength:1500,placeholder:"What does this map tell me about the merger?"})]}),m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Research record ID (optional)"}),m.jsx("input",{value:l,onChange:_=>o(_.target.value),maxLength:64})]}),m.jsx("button",{className:"button primary",disabled:h,children:h?"Finding evidence…":"Find evidence"}),p&&m.jsx("p",{role:"alert",className:"matcher-error",children:p})]}),c&&m.jsxs("div",{className:"workspace-form",children:[m.jsx("p",{className:"muted",children:c.method}),c.unsupported&&m.jsx("p",{children:c.unsupported}),c.verified_facts&&m.jsxs("details",{open:!0,children:[m.jsx("summary",{children:"Recorded calculation results"}),m.jsx("pre",{className:"validation-report",children:JSON.stringify(c.verified_facts,null,2)})]}),c.evidence.map(_=>m.jsx(G0,{item:_},_.id))]})]}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Numerical AI benchmark"})}),i&&m.jsxs("div",{className:"workspace-form",children:[m.jsxs("p",{children:[i.simulation_runs_used," of ",i.simulation_runs_screened," runs passed numerical screening. Training and testing used separate seed groups."]}),m.jsx("div",{className:"matcher-table",children:m.jsxs("table",{children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Method"}),m.jsx("th",{children:"Correct"}),m.jsx("th",{children:"Accuracy range*"}),m.jsx("th",{children:"Batch inference (ms)"})]})}),m.jsx("tbody",{children:Object.entries(i.results).map(([_,f])=>m.jsxs("tr",{children:[m.jsx("td",{children:_}),m.jsxs("td",{children:[f.correct,"/",f.examples]}),m.jsxs("td",{children:[Oe(100*f.group_bootstrap_95[0]),"–",Oe(100*f.group_bootstrap_95[1]),"%"]}),m.jsx("td",{children:Oe(f.inference_ms,2)})]},_))})]})}),m.jsxs("p",{className:"muted",children:["*95% bootstrap intervals resampling ",i.test_seeds," held-out seed groups. ",i.scope,". Batch timing comes from one CPU run."]})]})]})]}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Scientific evidence"})}),m.jsx("div",{className:"workspace-form evidence-list",children:e.map(_=>m.jsx(G0,{item:_},_.id))})]})]})}const g3=[["simulation","Simulation"],["projection","Compare with public data"],["calculator","Calculator"],["validation","Validation"],["research","Research"]],V0={head:"Head-on merger",offset:"Off-centre merger",unequal:"Unequal-mass merger",isolated:"Isolated halo"},_3={head:{},offset:{impact:850},unequal:{ratio:.33,impact:400},isolated:{preset:"isolated"}};function v3(t){if(!t.length)return;const e=Object.keys(t[0]),n=[e.join(","),...t.map(s=>e.map(r=>s[r]).join(","))].join(`
`),i=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a=document.createElement("a");a.href=i,a.download="dark-matter-telemetry.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function x3(){const[t,e]=ue.useState("simulation"),[n,i]=ue.useState(""),[a,s]=ue.useState(""),[r,l]=ue.useState(null),[o,c]=ue.useState(Jo),[d,p]=ue.useState(Jo),[u,h]=ue.useState("head"),[x,S]=ue.useState("head"),[_,f]=ue.useState(""),[g,M]=ue.useState(null),[y,C]=ue.useState([]),[R,v]=ue.useState(!1),[b,w]=ue.useState(!1),[D,I]=ue.useState(""),[V,Q]=ue.useState(4),[O,j]=ue.useState([!0,!0]),[L,U]=ue.useState(!1),[W,H]=ue.useState(3),[K,ae]=ue.useState(0),[be,se]=ue.useState(void 0),[B,ie]=ue.useState(null),[fe,ge]=ue.useState(null),[oe,we]=ue.useState(!1),[dt,De]=ue.useState(!1),[Be,Ke]=ue.useState(20),[Pe,gt]=ue.useState([]),[Xe,wt]=ue.useState(null),st=ue.useRef(new Map),[mn,Ft]=ue.useState(0),[un,Tn]=ue.useState(!1),[Kt,F]=ue.useState(!1),[gn,xt]=ue.useState(null),[St,Se]=ue.useState(""),lt=ue.useRef(!1),Ue=ue.useRef(!1),Ie=ue.useRef(null),A=g==null?void 0:g.stats,E=JSON.stringify(o)!==JSON.stringify(d)||u!==x;async function G(z,de){if(lt.current)return;lt.current=!0,w(!0),v(!1),I("");let Ae="";try{Ae=(await(await ai("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)})).json()).id;const Ve=await z0(Ae,0,L);f(Ae),p(z),S(de),M(Ve),C([Ve.stats]),gt([Ve]),wt(null),ie(null),ge(null),we(!1),st.current=new Map,Ft(Dt=>Dt+1),i(""),xt(null),j([!0,!0]),_&&fetch("/api/runs/"+_,{method:"DELETE"}).catch(()=>{})}catch(ce){Ae&&fetch("/api/runs/"+Ae,{method:"DELETE"}).catch(()=>{}),I(String(ce.message))}finally{lt.current=!1,w(!1)}}ue.useEffect(()=>{Ue.current||(Ue.current=!0,G(Jo,"head"))},[]);async function le(z,de=L,Ae=W){if(!(lt.current||!_)){lt.current=!0,w(!0);try{const ce=await z0(_,z,de,Ae);M(ce),wt(null),z&&(C(Ve=>[...Ve.slice(-1499),ce.stats]),gt(Ve=>[...Ve.slice(-39),ce]),he(ce,Be,B),B!=null&&ve(_,B))}catch(ce){I(ce.message),v(!1)}finally{lt.current=!1,w(!1)}}}ue.useEffect(()=>{if(!R||!_||b)return;const z=window.setTimeout(()=>{le(V)},70);return()=>clearTimeout(z)},[R,_,b,V,L,W]);async function te(){if(!(lt.current||R||!_||!(A!=null&&A.step))){lt.current=!0,w(!0),I("");try{const z=await ai("/api/runs/"+_+"/simulation.json"),de=d.sigma?"simulation-sidm.json":"simulation-cdm.json",Ae=URL.createObjectURL(await z.blob()),ce=document.createElement("a");ce.href=Ae,ce.download=de,ce.click(),setTimeout(()=>URL.revokeObjectURL(Ae),1e3),i(de)}catch(z){I(z.message)}finally{lt.current=!1,w(!1)}}}function he(z,de,Ae){const ce=st.current,Ve=z.particles.length/4,Dt=Math.max(1,Math.floor(Ve/48)),_n=new Set;for(let qn=0;qn<Ve;qn+=Dt)_n.add(qn);Ae!=null&&Ae<Ve&&_n.add(Ae),_n.forEach(qn=>{const ca=qn*4,Du={x:z.particles[ca],y:z.particles[ca+1],z:z.particles[ca+2],halo:z.particles[ca+3]},ua=ce.get(qn)??[];ua.push(Du),ua.length>de&&ua.splice(0,ua.length-de),ce.set(qn,ua)}),Ft(qn=>qn+1)}async function ve(z,de){try{const Ae=await(await ai("/api/runs/"+z+"/particle/"+de)).json();ge(Ae)}catch{ge(null)}}function J(z){if(ie(z),z==null){ge(null),we(!1);return}_&&ve(_,z),g&&he(g,Be,z)}const $=Xe!==null&&Pe[Xe]?Pe[Xe]:g,_e=dt||B!=null?st.current:void 0;function N(){const z=!L;U(z),!R&&!lt.current&&le(0,z,W)}function ee(z){H(z),L&&!R&&!lt.current&&le(0,!0,z)}const Z=z=>se(de=>({id:((de==null?void 0:de.id)??0)+1,preset:z}));async function pe(){try{Se(""),xt(await(await ai("/api/runs/"+_+"/groups")).json())}catch(z){Se(z.message)}}const re=(z,de,Ae,ce,Ve,Dt)=>m.jsxs("label",{className:"field",children:[m.jsx("span",{children:de}),m.jsxs("div",{className:"input-wrap",children:[m.jsx("input",{required:!0,type:"number",value:typeof o[z]=="number"?o[z]:0,step:ce,min:Ve,max:Dt,onChange:_n=>c({...o,[z]:_n.target.value===""?"":_n.target.valueAsNumber})}),Ae&&m.jsx("small",{children:Ae})]})]}),me=z=>{h(z),c({...Jo,..._3[z],count:o.count,sigma:o.sigma,seed:o.seed})},Ne=z=>{e(z),z!=="simulation"&&v(!1)},je=d.sigma?"SIDM":"CDM";return m.jsxs("div",{className:"app-shell",children:[m.jsxs("header",{className:"topbar",children:[m.jsxs("div",{className:"brand",children:[m.jsx("strong",{children:"myctophidae"}),m.jsx("small",{children:"GALAXY CLUSTER SIMULATOR"})]}),m.jsx("nav",{"aria-label":"Workspaces",children:g3.map(([z,de])=>m.jsx("button",{onClick:()=>Ne(z),className:t===z?"active":"","aria-current":t===z?"page":void 0,children:de},z))}),m.jsx("span",{className:"engine-status",children:m.jsx("span",{children:"C17 ENGINE"})})]}),t==="simulation"?m.jsxs("main",{className:"workspace",children:[m.jsxs("div",{className:"page-heading",children:[m.jsxs("div",{children:[m.jsxs("p",{className:"crumb",children:["WORKBENCH ",m.jsx("span",{children:"/"})," SIMULATION"]}),m.jsx("h1",{children:"Galaxy cluster collision"}),m.jsx("p",{className:"subtitle",children:"Play the simulation, then pause and download your results to compare with a public lensing map."})]}),m.jsxs("div",{className:"simulation-export",children:[m.jsx("button",{className:"button primary",onClick:()=>void te(),disabled:!(A!=null&&A.step)||R||b,children:"Download simulation JSON"}),n&&m.jsx("button",{className:"button",onClick:()=>Ne("projection"),children:"Go to comparison"})]})]}),n&&m.jsxs("p",{className:"export-status muted",role:"status",children:["Download started for ",n,". Select it on the comparison page."]}),D&&m.jsxs("div",{className:"error",role:"alert",children:[m.jsx("span",{children:D}),!_&&m.jsx("button",{className:"retry",type:"button",disabled:b,onClick:()=>void G(d,x),children:"Retry connection"}),m.jsx("button",{onClick:()=>I(""),children:"Dismiss"})]}),m.jsxs("div",{className:"simulation-grid",children:[m.jsxs("form",{className:"panel setup",onSubmit:z=>{z.preventDefault(),E&&G(o,u)},children:[m.jsxs("div",{className:"panel-heading",children:[m.jsx("h2",{children:"Run configuration"}),E&&m.jsx("button",{className:"button primary apply-settings",type:"submit",disabled:b,"aria-label":"Apply settings and reset simulation",title:"Apply settings and restart at step zero",children:"Apply"})]}),m.jsxs("div",{className:"setup-body",children:[m.jsxs("label",{className:"field field-full",children:[m.jsx("span",{children:"Scenario"}),m.jsx("div",{className:"select-wrap",children:m.jsx("select",{value:u,onChange:z=>me(z.target.value),children:Object.entries(V0).map(([z,de])=>m.jsx("option",{value:z,children:de},z))})})]}),m.jsxs("fieldset",{children:[m.jsx("legend",{children:"Dark matter model"}),m.jsxs("div",{className:"segments",children:[m.jsx("button",{type:"button","aria-pressed":!o.sigma,onClick:()=>c({...o,sigma:0}),children:"CDM"}),m.jsx("button",{type:"button","aria-pressed":!!o.sigma,onClick:()=>c({...o,sigma:o.sigma||1,adaptive:!1}),children:"SIDM"})]})]}),!!o.sigma&&re("sigma","Cross-section","cm²/g",.1,.1,5),m.jsxs("div",{className:"parameter-grid",children:[re("count","Particles","",1,128,16e3),re("dt",o.adaptive?"Maximum Δt":"Time step","Myr",.001,.001,40),o.preset==="collision"&&re("speed","Relative velocity","km/s",1,0,5e4),o.preset==="collision"&&re("impact","Impact parameter","kpc",1,0,1e6)]}),m.jsx("button",{className:"disclosure",type:"button",onClick:()=>Tn(!un),"aria-expanded":un,children:m.jsx("span",{children:"Advanced settings"})}),un&&m.jsxs("div",{className:"parameter-grid advanced",children:[m.jsxs("label",{className:"field field-full",children:[m.jsx("span",{children:"Gravity solver"}),m.jsxs("select",{value:o.solver,onChange:z=>c({...o,solver:z.target.value}),children:[m.jsx("option",{value:"tree",children:"Barnes–Hut"}),m.jsx("option",{value:"direct",children:"Direct sum"})]})]}),m.jsxs("label",{className:"field field-full",children:[m.jsx("span",{children:"Integration schedule"}),m.jsxs("select",{value:o.adaptive?"adaptive":"fixed",onChange:z=>c({...o,adaptive:z.target.value==="adaptive"}),children:[m.jsx("option",{value:"fixed",children:"Fixed steps"}),m.jsx("option",{value:"adaptive",disabled:!!o.sigma,children:"Synchronized adaptive · experimental"})]})]}),o.adaptive&&re("min_dt","Minimum Δt","Myr",.001,.001,o.dt),o.adaptive&&re("eta","Step tolerance η","",.001,.001,1),re("primary","Halo mass","10¹² M☉",.001,.001,1e6),re("scale","Scale radius","kpc",1,1,1e5),o.preset==="collision"&&re("ratio","Mass ratio","",.01,.1,1),o.preset==="collision"&&re("separation","Separation","kpc",1,0,1e6),re("softening","Softening","kpc",.001,.001,1e4),o.solver==="tree"&&re("theta","Opening angle θ","",.01,0,1.5),o.solver==="tree"&&re("leaf","Leaf capacity","",1,1,128),o.solver==="tree"&&re("depth","Tree depth limit","",1,1,24),!!o.sigma&&re("smoothing","SIDM radius","kpc",.01,.01,1e5),re("link","FoF link length","kpc",.01,.01,1e5),re("seed","Random seed","",1,0,2**32-1)]}),m.jsx("p",{className:"setup-note",children:"Isotropic Plummer initial conditions"})]})]}),m.jsxs("section",{className:"panel view-panel",children:[m.jsxs("div",{className:"panel-heading view-heading",children:[m.jsx("h2",{children:"Particle viewport"}),m.jsx("span",{className:"viewport-tag",children:"3D"}),m.jsxs("div",{className:"view-actions",children:[m.jsx("button",{className:"button viewport-control",onClick:N,"aria-label":"Toggle octree boundaries",title:"Octree boundaries","aria-pressed":L,disabled:d.solver==="direct"||b&&!R,children:"Octree"}),L&&d.solver==="tree"&&m.jsxs("select",{className:"octree-depth","aria-label":"Octree depth",value:W,onChange:z=>ee(Number(z.target.value)),children:[m.jsx("option",{value:1,children:"L1"}),m.jsx("option",{value:2,children:"L2"}),m.jsx("option",{value:3,children:"L3"}),m.jsx("option",{value:4,children:"L4"})]}),m.jsx("button",{className:"button viewport-control",onClick:()=>De(z=>!z),"aria-pressed":dt,title:"Toggle recorded particle trails",children:"Trails"}),dt&&m.jsxs("select",{className:"octree-depth","aria-label":"Trail length",value:Be,onChange:z=>Ke(Number(z.target.value)),children:[m.jsx("option",{value:8,children:"8"}),m.jsx("option",{value:20,children:"20"}),m.jsx("option",{value:40,children:"40"})]}),["iso","front","top","side"].map(z=>m.jsx("button",{className:"button viewport-control",onClick:()=>Z(z),title:z+" view",children:z[0].toUpperCase()+z.slice(1)},z)),m.jsx("button",{className:"button viewport-control",onClick:()=>Z("fit"),title:"Fit simulation to view",children:"Fit"}),m.jsx("button",{className:"button viewport-control",onClick:()=>ae(K+1),"aria-label":"Reset camera",title:"Reset camera",children:"Reset"}),m.jsx("button",{className:"button viewport-control",onClick:()=>{var z,de;document.fullscreenElement?document.exitFullscreen():(de=(z=Ie.current)==null?void 0:z.requestFullscreen())==null||de.catch(()=>{})},"aria-label":"Toggle fullscreen",title:"Fullscreen",children:"Full"})]})]}),m.jsxs("div",{ref:Ie,className:"scene-wrap",children:[m.jsx(a3,{frame:$,show:O,showBoxes:L,reset:K,cameraCommand:be,selectedId:B,onSelect:J,followSelected:oe,trails:mn>=0?_e:void 0}),m.jsxs("div",{className:"viewport-top",children:[m.jsx("span",{className:"status-chip",children:Xe!==null?"RECORDED":R?"RUNNING":g?"PAUSED":D?"OFFLINE":"INITIALIZING"}),m.jsxs("span",{children:[d.solver==="tree"?"Barnes–Hut":"Direct gravity"," ",m.jsx("span",{className:"muted",children:"/"})," ",je]})]}),m.jsxs("div",{className:"view-legend",children:[m.jsx("button",{"aria-pressed":O[0],onClick:()=>j([!O[0],O[1]]),className:"halo-a",children:"Halo A"}),d.preset!=="isolated"&&m.jsx("button",{"aria-pressed":O[1],onClick:()=>j([O[0],!O[1]]),className:"halo-b",children:"Halo B"})]}),m.jsx("div",{className:"view-guide",children:"Drag to orbit · Scroll to zoom · Click particle to inspect"})]}),Pe.length>1&&m.jsxs("div",{className:"history-bar",children:[m.jsx("span",{className:"history-label",children:Xe!==null?"Recorded snapshot":"Live"}),m.jsx("input",{type:"range",min:0,max:Pe.length-1,value:Xe??Pe.length-1,"aria-label":"Recorded snapshot timeline",onChange:z=>{v(!1);const de=Number(z.target.value);wt(de===Pe.length-1?null:de)}}),m.jsxs("span",{className:"history-time",children:[Oe($==null?void 0:$.stats.time)," Myr"]}),Xe!==null&&m.jsx("button",{className:"button viewport-control",onClick:()=>wt(null),children:"Latest"})]}),m.jsxs("div",{className:"transport",children:[m.jsx("button",{className:"button playback",disabled:!_,onClick:()=>v(!R),children:R?"Pause":A!=null&&A.step?"Resume":"Play"}),m.jsx("button",{className:"button transport-control",title:"Advance one step","aria-label":"Advance one step",disabled:!_||R||b,onClick:()=>void le(1),children:"Single step"}),m.jsx("button",{className:"button transport-control",title:"Reset run","aria-label":"Reset run",disabled:!_||b,onClick:()=>void G(d,x),children:"Reset run"}),m.jsx("span",{className:"transport-divider"}),m.jsxs("label",{className:"rate",children:[m.jsx("span",{className:"sr-only",children:"Playback speed"}),m.jsxs("select",{value:V,onChange:z=>Q(Number(z.target.value)),children:[m.jsx("option",{value:"1",children:"¼×"}),m.jsx("option",{value:"2",children:"½×"}),m.jsx("option",{value:"4",children:"1×"}),m.jsx("option",{value:"8",children:"2×"}),m.jsx("option",{value:"12",children:"3×"})]})]}),m.jsxs("div",{className:"clock",children:[m.jsx("span",{children:"T"})," ",Oe(A==null?void 0:A.time)," ",m.jsx("small",{children:"Myr"}),m.jsx("b",{})," ",m.jsx("span",{children:"STEP"})," ",Oe(A==null?void 0:A.step)]})]})]}),m.jsxs("aside",{className:"diagnostic-stack",children:[m.jsxs("section",{className:"panel telemetry",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Run telemetry"})}),m.jsxs("div",{className:"telemetry-main",children:[m.jsx("span",{children:"HALO SEPARATION"}),m.jsxs("strong",{children:[d.preset==="isolated"?"—":Oe((A==null?void 0:A.separation)===void 0?void 0:A.separation/1e3,2)," ",m.jsx("small",{children:"Mpc"})]})]}),m.jsxs("dl",{children:[m.jsxs("div",{children:[m.jsx("dt",{children:"Total particles"}),m.jsx("dd",{children:g?Oe(d.count):"—"})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Energy drift"}),m.jsx("dd",{className:"value-accent",children:A?Oe(A.drift*100,3)+"%":"—"})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"FoF groups"}),m.jsx("dd",{children:Oe(A==null?void 0:A.groups)})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Scattering events"}),m.jsx("dd",{children:Oe(A==null?void 0:A.scatter)})]})]}),A&&A.max_particle_optical_depth>.1&&m.jsxs("p",{className:"caution",title:"A smaller time step reduces accumulated scattering probability.",children:["High SIDM optical depth (",Oe(A.max_particle_optical_depth,2),"). Reduce Δt."]})]}),fe&&m.jsxs("section",{className:"panel particle-inspector",children:[m.jsxs("div",{className:"panel-heading",children:[m.jsxs("h2",{children:["Particle #",fe.id]}),m.jsx("button",{className:"button viewport-control",style:{marginLeft:"auto"},onClick:()=>J(null),children:"Clear"})]}),m.jsxs("dl",{children:[m.jsxs("div",{children:[m.jsx("dt",{children:"Origin halo"}),m.jsx("dd",{children:fe.halo_id===0?"Halo A":"Halo B"})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Mass"}),m.jsxs("dd",{children:[fe.mass_msun.toExponential(2)," M☉"]})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Position (kpc)"}),m.jsx("dd",{children:fe.position_kpc.map(z=>Oe(z,1)).join(", ")})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Velocity (km/s)"}),m.jsx("dd",{children:fe.velocity_km_s.map(z=>Oe(z,0)).join(", ")})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Accel (kpc/Myr²)"}),m.jsx("dd",{children:fe.acceleration_kpc_myr2.map(z=>z.toExponential(1)).join(", ")})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Timestamp"}),m.jsxs("dd",{children:[Oe(fe.time_myr)," Myr"]})]})]}),m.jsx("div",{className:"inspector-actions",children:m.jsx("button",{className:"button viewport-control","aria-pressed":oe,onClick:()=>we(z=>!z),children:oe?"Following":"Follow particle"})})]}),m.jsxs("section",{className:"panel structures",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"C data structures"})}),m.jsxs("dl",{children:[m.jsxs("div",{children:[m.jsx("dt",{children:"Octree nodes"}),m.jsx("dd",{children:Oe(A==null?void 0:A.nodes)})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Hash cells"}),m.jsx("dd",{children:Oe(A==null?void 0:A.cells)})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Largest FoF group"}),m.jsx("dd",{children:Oe(A==null?void 0:A.largest)})]}),m.jsxs("div",{children:[m.jsx("dt",{children:"Min-heap"}),m.jsx("dd",{title:d.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active",children:d.adaptive?"Active":"Idle"})]})]}),m.jsx("button",{className:"disclosure inspect",onClick:()=>{F(!Kt),!Kt&&_&&pe()},"aria-expanded":Kt,children:m.jsx("span",{children:Kt?"Hide diagnostics":"Inspect diagnostics"})})]})]})]}),Kt&&m.jsxs("section",{className:"panel deep-diagnostics",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Engine diagnostics"})}),m.jsx("div",{className:"deep-grid",children:[["Depth","depth"],["Aggregates accepted","accepted"],["Nodes opened","opened"],["Stack pushes","pushes"],["Stack pops","pops"],["Force evaluations","interactions"],["Hash collisions","collisions"],["Candidates examined","candidates"],["Tree build (ms)","tree_ms"],["Force walk (ms)","force_ms"],["Last Δt (Myr)","last_dt"],["Heap builds","heap_builds"],["Heap peeks","heap_peeks"]].map(([z,de])=>m.jsxs("div",{children:[m.jsx("span",{children:z}),m.jsx("strong",{children:Oe(A==null?void 0:A[de],de.endsWith("_ms")||de==="last_dt"?2:0)})]},de))}),m.jsxs("div",{className:"groups",children:[m.jsx("button",{className:"button",disabled:!_,onClick:()=>void pe(),children:"Refresh FoF groups"}),St&&m.jsx("p",{role:"alert",children:St}),gn&&m.jsx("div",{className:"group-table",children:m.jsxs("table",{children:[m.jsx("caption",{children:"Largest geometric components at last refresh"}),m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"Particles"}),m.jsx("th",{children:"Mass (M☉)"}),m.jsx("th",{children:"Centre (kpc)"})]})}),m.jsx("tbody",{children:gn.slice(0,8).map((z,de)=>m.jsxs("tr",{children:[m.jsx("td",{children:Oe(z.count)}),m.jsx("td",{children:z.mass.toExponential(3)}),m.jsx("td",{children:z.center.map(Ae=>Oe(Ae,1)).join(" / ")})]},de))})]})})]})]}),m.jsxs("div",{className:"chart-heading",children:[m.jsx("div",{children:m.jsx("h2",{children:"Evolution"})}),m.jsxs("span",{children:[V0[x]," ",m.jsx("b",{children:"·"})," Seed ",d.seed]})]}),m.jsxs("div",{className:"chart-grid",children:[m.jsx(jf,{history:y,field:"separation",label:"Halo separation",unit:"kpc",color:"#efbc75"}),m.jsx(jf,{history:y,field:"drift",label:"Energy conservation",unit:"% drift",color:"#b6adfa",scale:100}),m.jsx(jf,{history:y,field:"scatter",label:"Scattering events",unit:"cumulative",color:"#61cadd"})]}),m.jsxs("details",{children:[m.jsx("summary",{children:"Inspect simulation snapshots"}),m.jsx(S3,{id:_,reference:r,setReference:l})]}),m.jsxs("footer",{children:[m.jsxs("span",{children:["Plummer halos · ",d.adaptive?"Experimental synchronized steps":"Fixed-step leapfrog"," · Physical units"]}),_&&m.jsxs("div",{className:"footer-downloads",children:[m.jsx("button",{className:"button",onClick:()=>v3(y),disabled:!y.length,children:"Export telemetry CSV"}),m.jsx("a",{href:"/api/runs/"+_+"/snapshot.h5",children:"Download HDF5 snapshot"})]})]})]}):m.jsxs("main",{className:"workspace secondary",children:[t==="projection"&&m.jsxs(m.Fragment,{children:[m.jsx(Vl,{section:"COMPARISON",title:"Compare simulation with public data",text:"Match your saved C simulation snapshots against a published lensing map."}),m.jsx(p3,{onRecord:s})]}),t==="calculator"&&m.jsx(y3,{}),t==="validation"&&m.jsx(E3,{}),t==="research"&&m.jsxs(m.Fragment,{children:[m.jsx(Vl,{section:"RESEARCH",title:"Research evidence",text:"Trace model comparisons back to measured results and original research."}),m.jsx(m3,{recordId:a})]})]})]})}function Vl({section:t,title:e,text:n}){return m.jsx("div",{className:"page-heading",children:m.jsxs("div",{children:[m.jsxs("p",{className:"crumb",children:["WORKBENCH ",m.jsx("span",{children:"/"})," ",t]}),m.jsx("h1",{children:e}),m.jsx("p",{className:"subtitle",children:n})]})})}function S3({id:t,reference:e,setReference:n}){const[i,a]=ue.useState((e==null?void 0:e.axis)??2),[s,r]=ue.useState((e==null?void 0:e.radius)??4500),[l,o]=ue.useState(null),[c,d]=ue.useState(!1),[p,u]=ue.useState("");async function h(C){C.preventDefault(),d(!0),u("");try{o(await(await ai("/api/runs/"+t+"/density?axis="+i+"&radius="+s)).json())}catch(R){u(R.message)}finally{d(!1)}}const x=e&&l&&e!==l&&e.axis===l.axis&&e.radius===l.radius&&e.bins===l.bins&&e.unit===l.unit&&Math.abs(e.time-l.time)<1e-8,S=x?{...l,values:l.values.map((C,R)=>C-e.values[R])}:null,_=x?Math.max(...e.values,...l.values):void 0,f=S?S.values.reduce((C,R)=>Math.max(C,Math.abs(R)),0):void 0,g=S&&S.values.reduce((C,R)=>C+Math.abs(R),0)/S.values.length,M=S&&Math.sqrt(S.values.reduce((C,R)=>C+R*R,0)/S.values.length),y=C=>(C.settings.sigma?"SIDM σ/m = "+C.settings.sigma+" cm²/g":"CDM")+" · seed "+C.settings.seed;return m.jsxs(m.Fragment,{children:[m.jsx(Vl,{section:"MASS PROJECTION",title:"Projected mass density",text:"Inspect a snapshot or compare two simulations at the same physical time."}),m.jsxs("div",{className:"secondary-grid",children:[m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Projection settings"})}),m.jsxs("form",{className:"workspace-form",onSubmit:h,children:[m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Integrate along"}),m.jsxs("select",{value:i,onChange:C=>a(Number(C.target.value)),children:[m.jsx("option",{value:"2",children:"z axis (x–y plane)"}),m.jsx("option",{value:"1",children:"y axis (z–x plane)"}),m.jsx("option",{value:"0",children:"x axis (y–z plane)"})]})]}),m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Half-width (kpc)"}),m.jsx("input",{type:"number",min:"1",max:"1000000",required:!0,value:s,onChange:C=>r(Number(C.target.value))})]}),m.jsx("button",{className:"button primary",disabled:!t||c,children:"Generate map"}),m.jsx("button",{type:"button",className:"button",disabled:!l,onClick:()=>n(l),children:"Pin as reference"}),e&&m.jsxs(m.Fragment,{children:[m.jsxs("p",{className:"muted",children:["Pinned at ",Oe(e.time)," Myr · ",y(e)]}),m.jsx("button",{type:"button",className:"button",onClick:()=>n(null),children:"Clear reference"})]}),p&&m.jsx("p",{role:"alert",children:p})]})]}),m.jsxs("div",{className:"projection-results",children:[e&&l&&e!==l&&!x&&m.jsx("p",{className:"error",children:"Match the pinned map’s time, axis and extent before computing residuals."}),m.jsxs("div",{className:e?"projection-pair":"",children:[e&&m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Pinned reference"})}),m.jsx(Wf,{data:e,maxValue:_}),m.jsx("p",{className:"projection-caption",children:y(e)})]}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Surface mass density (M☉/kpc²)"})}),m.jsx(Wf,{data:l,maxValue:_}),l&&m.jsx("p",{className:"projection-caption",children:y(l)})]})]}),S&&m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Residual (current − reference)"})}),m.jsxs("div",{className:"residual-layout",children:[m.jsx(Wf,{data:S,maxValue:f,residual:!0}),m.jsxs("div",{className:"workspace-form",children:[m.jsxs("div",{className:"result-grid",children:[m.jsxs("div",{children:[m.jsx("span",{children:"MAE"}),m.jsx("strong",{children:g==null?void 0:g.toExponential(3)}),m.jsx("small",{children:"M☉/kpc²"})]}),m.jsxs("div",{children:[m.jsx("span",{children:"RMSE"}),m.jsx("strong",{children:M==null?void 0:M.toExponential(3)}),m.jsx("small",{children:"M☉/kpc²"})]})]}),m.jsx("p",{className:"muted",children:"Pixel-wise surface-density differences. The two source maps share a color scale."})]})]})]})]})]})]})}const k0=["NFW","Plummer","Hernquist","Burkert","Einasto"],M3=["ρₛ / [x(1 + x)²]","ρₛ(1 + x²)⁻⁵ᐟ²","ρₛ / [x(1 + x)³]","ρₛ / [(1 + x)(1 + x²)]","ρₛ exp[(2/α)(1 − xᵅ)]"];function y3(){const[t,e]=ue.useState(1),[n,i]=ue.useState([420,420,32e5,.18]),[a,s]=ue.useState(null),[r,l]=ue.useState(!1),[o,c]=ue.useState("");async function d(p){p.preventDefault(),c(""),l(!0);const[u,h,x,S]=n;try{const _=await(await ai("/api/profile?"+new URLSearchParams({profile:String(t),radius:String(u),scale:String(h),rho:String(x),alpha:String(S)}))).json();s({..._,profile:t,input:[...n]})}catch(_){c(_.message)}finally{l(!1)}}return m.jsxs(m.Fragment,{children:[m.jsx(Vl,{section:"CALCULATOR",title:"Halo profile calculator",text:"Evaluate spherical density and enclosed mass using the C engine."}),m.jsxs("div",{className:"secondary-grid",children:[m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Profile inputs"})}),m.jsxs("form",{className:"workspace-form",onSubmit:d,children:[m.jsxs("label",{className:"field",children:[m.jsx("span",{children:"Density profile"}),m.jsx("select",{value:t,onChange:p=>e(Number(p.target.value)),children:k0.map((p,u)=>m.jsx("option",{value:u,children:p},p))})]}),["Radius (kpc)","Scale radius (kpc)","Scale density (M☉/kpc³)","Einasto α"].slice(0,t===4?4:3).map((p,u)=>m.jsxs("label",{className:"field",children:[m.jsx("span",{children:p}),m.jsx("input",{type:"number",min:u===2?0:u===3?.05:1e-6,max:u===3?1:u===2?1e20:1e6,step:"any",required:!0,value:n[u],onChange:h=>i(n.map((x,S)=>S===u?Number(h.target.value):x))})]},p)),m.jsx("button",{className:"button primary",disabled:r,children:"Calculate"}),o&&m.jsx("p",{role:"alert",children:o})]})]}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"Profile results"})}),m.jsxs("div",{className:"workspace-form math",children:[m.jsxs("p",{children:["ρ(r) = ",M3[(a==null?void 0:a.profile)??t]]}),m.jsx("p",{children:"M(<r) = 4π ∫₀ʳ ρ(s) s² ds"}),m.jsx("p",{className:"muted",children:"x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified."}),a&&m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"result-grid",children:[m.jsxs("div",{children:[m.jsx("span",{children:"Local density"}),m.jsx("strong",{children:a.density.toExponential(4)}),m.jsx("small",{children:"M☉/kpc³"})]}),m.jsxs("div",{children:[m.jsx("span",{children:"Enclosed mass"}),m.jsx("strong",{children:a.mass.toExponential(4)}),m.jsx("small",{children:"M☉"})]})]}),m.jsxs("p",{className:"muted",children:[k0[a.profile]," at r = ",a.input[0]," kpc, rₛ = ",a.input[1]," kpc, ρₛ = ",a.input[2]," M☉/kpc³",a.profile===4?", α = "+a.input[3]:"","."]})]})]})]})]})]})}function E3(){const[t,e]=ue.useState(""),[n,i]=ue.useState("");return ue.useEffect(()=>{ai("/api/validation").then(a=>a.json()).then(a=>e(a.report)).catch(a=>i(a.message))},[]),m.jsxs(m.Fragment,{children:[m.jsx(Vl,{section:"VALIDATION",title:"Numerical validation",text:"Measured results from the most recent local C test build."}),m.jsxs("section",{className:"panel",children:[m.jsx("div",{className:"panel-heading",children:m.jsx("h2",{children:"C17 test suite"})}),m.jsxs("div",{className:"workspace-form",children:[t&&m.jsx(c3,{report:t}),m.jsx("pre",{className:"validation-report",children:n||t||"Loading local results…"}),m.jsx("p",{className:"muted",children:"Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr."})]})]})]})}IE.createRoot(document.getElementById("root")).render(m.jsx(x3,{}));
