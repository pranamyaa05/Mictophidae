(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var k0={exports:{}},su={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var HS=Symbol.for("react.transitional.element"),GS=Symbol.for("react.fragment");function X0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:HS,type:t,key:i,ref:e!==void 0?e:null,props:n}}su.Fragment=GS;su.jsx=X0;su.jsxs=X0;k0.exports=su;var g=k0.exports,W0={exports:{}},ke={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lh=Symbol.for("react.transitional.element"),VS=Symbol.for("react.portal"),kS=Symbol.for("react.fragment"),XS=Symbol.for("react.strict_mode"),WS=Symbol.for("react.profiler"),jS=Symbol.for("react.consumer"),qS=Symbol.for("react.context"),YS=Symbol.for("react.forward_ref"),ZS=Symbol.for("react.suspense"),KS=Symbol.for("react.memo"),j0=Symbol.for("react.lazy"),QS=Symbol.for("react.activity"),lm=Symbol.iterator;function JS(t){return t===null||typeof t!="object"?null:(t=lm&&t[lm]||t["@@iterator"],typeof t=="function"?t:null)}var q0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Y0=Object.assign,Z0={};function wr(t,e,n){this.props=t,this.context=e,this.refs=Z0,this.updater=n||q0}wr.prototype.isReactComponent={};wr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};wr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function K0(){}K0.prototype=wr.prototype;function Uh(t,e,n){this.props=t,this.context=e,this.refs=Z0,this.updater=n||q0}var Oh=Uh.prototype=new K0;Oh.constructor=Uh;Y0(Oh,wr.prototype);Oh.isPureReactComponent=!0;var cm=Array.isArray;function Wf(){}var Rt={H:null,A:null,T:null,S:null},Q0=Object.prototype.hasOwnProperty;function Ph(t,e,n){var i=n.ref;return{$$typeof:Lh,type:t,key:e,ref:i!==void 0?i:null,props:n}}function $S(t,e){return Ph(t.type,e,t.props)}function Ih(t){return typeof t=="object"&&t!==null&&t.$$typeof===Lh}function eM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var um=/\/+/g;function wu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?eM(""+t.key):e.toString(36)}function tM(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Wf,Wf):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Vs(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Lh:case VS:r=!0;break;case j0:return r=t._init,Vs(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+wu(t,0):i,cm(a)?(n="",r!=null&&(n=r.replace(um,"$&/")+"/"),Vs(a,e,n,"",function(c){return c})):a!=null&&(Ih(a)&&(a=$S(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(um,"$&/")+"/")+r)),e.push(a)),1;r=0;var o=i===""?".":i+":";if(cm(t))for(var l=0;l<t.length;l++)i=t[l],s=o+wu(i,l),r+=Vs(i,e,n,s,a);else if(l=JS(t),typeof l=="function")for(t=l.call(t),l=0;!(i=t.next()).done;)i=i.value,s=o+wu(i,l++),r+=Vs(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return Vs(tM(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function rl(t,e,n){if(t==null)return t;var i=[],a=0;return Vs(t,i,"","",function(s){return e.call(n,s,a++)}),i}function nM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var fm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},iM={map:rl,forEach:function(t,e,n){rl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return rl(t,function(){e++}),e},toArray:function(t){return rl(t,function(e){return e})||[]},only:function(t){if(!Ih(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ke.Activity=QS;ke.Children=iM;ke.Component=wr;ke.Fragment=kS;ke.Profiler=WS;ke.PureComponent=Uh;ke.StrictMode=XS;ke.Suspense=ZS;ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rt;ke.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Rt.H.useMemoCache(t)}};ke.cache=function(t){return function(){return t.apply(null,arguments)}};ke.cacheSignal=function(){return null};ke.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=Y0({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!Q0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return Ph(t.type,a,i)};ke.createContext=function(t){return t={$$typeof:qS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:jS,_context:t},t};ke.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)Q0.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Ph(t,s,a)};ke.createRef=function(){return{current:null}};ke.forwardRef=function(t){return{$$typeof:YS,render:t}};ke.isValidElement=Ih;ke.lazy=function(t){return{$$typeof:j0,_payload:{_status:-1,_result:t},_init:nM}};ke.memo=function(t,e){return{$$typeof:KS,type:t,compare:e===void 0?null:e}};ke.startTransition=function(t){var e=Rt.T,n={};Rt.T=n;try{var i=t(),a=Rt.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Wf,fm)}catch(s){fm(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),Rt.T=e}};ke.unstable_useCacheRefresh=function(){return Rt.H.useCacheRefresh()};ke.use=function(t){return Rt.H.use(t)};ke.useActionState=function(t,e,n){return Rt.H.useActionState(t,e,n)};ke.useCallback=function(t,e){return Rt.H.useCallback(t,e)};ke.useContext=function(t){return Rt.H.useContext(t)};ke.useDebugValue=function(){};ke.useDeferredValue=function(t,e){return Rt.H.useDeferredValue(t,e)};ke.useEffect=function(t,e){return Rt.H.useEffect(t,e)};ke.useEffectEvent=function(t){return Rt.H.useEffectEvent(t)};ke.useId=function(){return Rt.H.useId()};ke.useImperativeHandle=function(t,e,n){return Rt.H.useImperativeHandle(t,e,n)};ke.useInsertionEffect=function(t,e){return Rt.H.useInsertionEffect(t,e)};ke.useLayoutEffect=function(t,e){return Rt.H.useLayoutEffect(t,e)};ke.useMemo=function(t,e){return Rt.H.useMemo(t,e)};ke.useOptimistic=function(t,e){return Rt.H.useOptimistic(t,e)};ke.useReducer=function(t,e,n){return Rt.H.useReducer(t,e,n)};ke.useRef=function(t){return Rt.H.useRef(t)};ke.useState=function(t){return Rt.H.useState(t)};ke.useSyncExternalStore=function(t,e,n){return Rt.H.useSyncExternalStore(t,e,n)};ke.useTransition=function(){return Rt.H.useTransition()};ke.version="19.2.7";W0.exports=ke;var he=W0.exports,J0={exports:{}},ru={},$0={exports:{}},e_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,U){var W=L.length;L.push(U);e:for(;0<W;){var B=W-1>>>1,Z=L[B];if(0<a(Z,U))L[B]=U,L[W]=Z,W=B;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var U=L[0],W=L.pop();if(W!==U){L[0]=W;e:for(var B=0,Z=L.length,ae=Z>>>1;B<ae;){var Ee=2*(B+1)-1,se=L[Ee],z=Ee+1,ie=L[z];if(0>a(se,W))z<Z&&0>a(ie,se)?(L[B]=ie,L[z]=W,B=z):(L[B]=se,L[Ee]=W,B=Ee);else if(z<Z&&0>a(ie,W))L[B]=ie,L[z]=W,B=z;else break e}}return U}function a(L,U){var W=L.sortIndex-U.sortIndex;return W!==0?W:L.id-U.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();t.unstable_now=function(){return r.now()-o}}var l=[],c=[],d=1,p=null,u=3,h=!1,x=!1,S=!1,_=!1,f=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function y(L){for(var U=n(c);U!==null;){if(U.callback===null)i(c);else if(U.startTime<=L)i(c),U.sortIndex=U.expirationTime,e(l,U);else break;U=n(c)}}function R(L){if(S=!1,y(L),!x)if(n(l)!==null)x=!0,A||(A=!0,H());else{var U=n(c);U!==null&&X(R,U.startTime-L)}}var A=!1,v=-1,b=5,w=-1;function D(){return _?!0:!(t.unstable_now()-w<b)}function I(){if(_=!1,A){var L=t.unstable_now();w=L;var U=!0;try{e:{x=!1,S&&(S=!1,m(v),v=-1),h=!0;var W=u;try{t:{for(y(L),p=n(l);p!==null&&!(p.expirationTime>L&&D());){var B=p.callback;if(typeof B=="function"){p.callback=null,u=p.priorityLevel;var Z=B(p.expirationTime<=L);if(L=t.unstable_now(),typeof Z=="function"){p.callback=Z,y(L),U=!0;break t}p===n(l)&&i(l),y(L)}else i(l);p=n(l)}if(p!==null)U=!0;else{var ae=n(c);ae!==null&&X(R,ae.startTime-L),U=!1}}break e}finally{p=null,u=W,h=!1}U=void 0}}finally{U?H():A=!1}}}var H;if(typeof M=="function")H=function(){M(I)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,O=K.port2;K.port1.onmessage=I,H=function(){O.postMessage(null)}}else H=function(){f(I,0)};function X(L,U){v=f(function(){L(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_next=function(L){switch(u){case 1:case 2:case 3:var U=3;break;default:U=u}var W=u;u=U;try{return L()}finally{u=W}},t.unstable_requestPaint=function(){_=!0},t.unstable_runWithPriority=function(L,U){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var W=u;u=L;try{return U()}finally{u=W}},t.unstable_scheduleCallback=function(L,U,W){var B=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?B+W:B):W=B,L){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=W+Z,L={id:d++,callback:U,priorityLevel:L,startTime:W,expirationTime:Z,sortIndex:-1},W>B?(L.sortIndex=W,e(c,L),n(l)===null&&L===n(c)&&(S?(m(v),v=-1):S=!0,X(R,W-B))):(L.sortIndex=Z,e(l,L),x||h||(x=!0,A||(A=!0,H()))),L},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(L){var U=u;return function(){var W=u;u=U;try{return L.apply(this,arguments)}finally{u=W}}}})(e_);$0.exports=e_;var aM=$0.exports,t_={exports:{}},yn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sM=he;function n_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ca(){}var xn={d:{f:ca,r:function(){throw Error(n_(522))},D:ca,C:ca,L:ca,m:ca,X:ca,S:ca,M:ca},p:0,findDOMNode:null},rM=Symbol.for("react.portal");function oM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:rM,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var oo=sM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ou(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}yn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xn;yn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(n_(299));return oM(t,e,null,n)};yn.flushSync=function(t){var e=oo.T,n=xn.p;try{if(oo.T=null,xn.p=2,t)return t()}finally{oo.T=e,xn.p=n,xn.d.f()}};yn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,xn.d.C(t,e))};yn.prefetchDNS=function(t){typeof t=="string"&&xn.d.D(t)};yn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=ou(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?xn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&xn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};yn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=ou(e.as,e.crossOrigin);xn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&xn.d.M(t)};yn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=ou(n,e.crossOrigin);xn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};yn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=ou(e.as,e.crossOrigin);xn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else xn.d.m(t)};yn.requestFormReset=function(t){xn.d.r(t)};yn.unstable_batchedUpdates=function(t,e){return t(e)};yn.useFormState=function(t,e,n){return oo.H.useFormState(t,e,n)};yn.useFormStatus=function(){return oo.H.useHostTransitionStatus()};yn.version="19.2.7";function i_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i_)}catch(t){console.error(t)}}i_(),t_.exports=yn;var lM=t_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jt=aM,a_=he,cM=lM;function ne(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Go(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function r_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function o_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dm(t){if(Go(t)!==t)throw Error(ne(188))}function uM(t){var e=t.alternate;if(!e){if(e=Go(t),e===null)throw Error(ne(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return dm(a),t;if(s===i)return dm(a),e;s=s.sibling}throw Error(ne(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(ne(189))}}if(n.alternate!==i)throw Error(ne(190))}if(n.tag!==3)throw Error(ne(188));return n.stateNode.current===n?t:e}function l_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=l_(t),e!==null)return e;t=t.sibling}return null}var Ct=Object.assign,fM=Symbol.for("react.element"),ol=Symbol.for("react.transitional.element"),eo=Symbol.for("react.portal"),js=Symbol.for("react.fragment"),c_=Symbol.for("react.strict_mode"),jf=Symbol.for("react.profiler"),u_=Symbol.for("react.consumer"),ji=Symbol.for("react.context"),Fh=Symbol.for("react.forward_ref"),qf=Symbol.for("react.suspense"),Yf=Symbol.for("react.suspense_list"),zh=Symbol.for("react.memo"),ma=Symbol.for("react.lazy"),Zf=Symbol.for("react.activity"),dM=Symbol.for("react.memo_cache_sentinel"),hm=Symbol.iterator;function Gr(t){return t===null||typeof t!="object"?null:(t=hm&&t[hm]||t["@@iterator"],typeof t=="function"?t:null)}var hM=Symbol.for("react.client.reference");function Kf(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===hM?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case js:return"Fragment";case jf:return"Profiler";case c_:return"StrictMode";case qf:return"Suspense";case Yf:return"SuspenseList";case Zf:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case eo:return"Portal";case ji:return t.displayName||"Context";case u_:return(t._context.displayName||"Context")+".Consumer";case Fh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zh:return e=t.displayName||null,e!==null?e:Kf(t.type)||"Memo";case ma:e=t._payload,t=t._init;try{return Kf(t(e))}catch{}}return null}var to=Array.isArray,Be=a_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ft=cM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rs={pending:!1,data:null,method:null,action:null},Qf=[],qs=-1;function Di(t){return{current:t}}function en(t){0>qs||(t.current=Qf[qs],Qf[qs]=null,qs--)}function bt(t,e){qs++,Qf[qs]=t.current,t.current=e}var Ai=Di(null),Eo=Di(null),Da=Di(null),vc=Di(null);function xc(t,e){switch(bt(Da,e),bt(Eo,t),bt(Ai,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?xg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=xg(e),t=Dx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}en(Ai),bt(Ai,t)}function pr(){en(Ai),en(Eo),en(Da)}function Jf(t){t.memoizedState!==null&&bt(vc,t);var e=Ai.current,n=Dx(e,t.type);e!==n&&(bt(Eo,t),bt(Ai,n))}function Sc(t){Eo.current===t&&(en(Ai),en(Eo)),vc.current===t&&(en(vc),Oo._currentValue=rs)}var Du,pm;function ts(t){if(Du===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Du=e&&e[1]||"",pm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Du+t+pm}var Nu=!1;function Lu(t,e){if(!t||Nu)return"";Nu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var u=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){u=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){u=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&u&&typeof h.stack=="string")return[h.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var d=`
`+l[i].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=i&&0<=a);break}}}finally{Nu=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?ts(n):""}function pM(t,e){switch(t.tag){case 26:case 27:case 5:return ts(t.type);case 16:return ts("Lazy");case 13:return t.child!==e&&e!==null?ts("Suspense Fallback"):ts("Suspense");case 19:return ts("SuspenseList");case 0:case 15:return Lu(t.type,!1);case 11:return Lu(t.type.render,!1);case 1:return Lu(t.type,!0);case 31:return ts("Activity");default:return""}}function mm(t){try{var e="",n=null;do e+=pM(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var $f=Object.prototype.hasOwnProperty,Bh=jt.unstable_scheduleCallback,Uu=jt.unstable_cancelCallback,mM=jt.unstable_shouldYield,gM=jt.unstable_requestPaint,Hn=jt.unstable_now,_M=jt.unstable_getCurrentPriorityLevel,f_=jt.unstable_ImmediatePriority,d_=jt.unstable_UserBlockingPriority,Mc=jt.unstable_NormalPriority,vM=jt.unstable_LowPriority,h_=jt.unstable_IdlePriority,xM=jt.log,SM=jt.unstable_setDisableYieldValue,Vo=null,Gn=null;function Ea(t){if(typeof xM=="function"&&SM(t),Gn&&typeof Gn.setStrictMode=="function")try{Gn.setStrictMode(Vo,t)}catch{}}var Vn=Math.clz32?Math.clz32:EM,MM=Math.log,yM=Math.LN2;function EM(t){return t>>>=0,t===0?32:31-(MM(t)/yM|0)|0}var ll=256,cl=262144,ul=4194304;function ns(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function lu(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=ns(i):(r&=o,r!==0?a=ns(r):n||(n=o&~t,n!==0&&(a=ns(n))))):(o=i&~s,o!==0?a=ns(o):r!==0?a=ns(r):n||(n=i&~t,n!==0&&(a=ns(n)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function ko(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function bM(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function p_(){var t=ul;return ul<<=1,!(ul&62914560)&&(ul=4194304),t}function Ou(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Xo(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function TM(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var d=31-Vn(n),p=1<<d;o[d]=0,l[d]=-1;var u=c[d];if(u!==null)for(c[d]=null,d=0;d<u.length;d++){var h=u[d];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&m_(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function m_(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Vn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function g_(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Vn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function __(t,e){var n=e&-e;return n=n&42?1:Hh(n),n&(t.suspendedLanes|e)?0:n}function Hh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Gh(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function v_(){var t=ft.p;return t!==0?t:(t=window.event,t===void 0?32:Gx(t.type))}function gm(t,e){var n=ft.p;try{return ft.p=t,e()}finally{ft.p=n}}var Wa=Math.random().toString(36).slice(2),an="__reactFiber$"+Wa,Ln="__reactProps$"+Wa,Dr="__reactContainer$"+Wa,ed="__reactEvents$"+Wa,AM="__reactListeners$"+Wa,RM="__reactHandles$"+Wa,_m="__reactResources$"+Wa,Wo="__reactMarker$"+Wa;function Vh(t){delete t[an],delete t[Ln],delete t[ed],delete t[AM],delete t[RM]}function Ys(t){var e=t[an];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Dr]||n[an]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=bg(t);t!==null;){if(n=t[an])return n;t=bg(t)}return e}t=n,n=t.parentNode}return null}function Nr(t){if(t=t[an]||t[Dr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function no(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(ne(33))}function ar(t){var e=t[_m];return e||(e=t[_m]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function $t(t){t[Wo]=!0}var x_=new Set,S_={};function Ms(t,e){mr(t,e),mr(t+"Capture",e)}function mr(t,e){for(S_[t]=e,t=0;t<e.length;t++)x_.add(e[t])}var CM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vm={},xm={};function wM(t){return $f.call(xm,t)?!0:$f.call(vm,t)?!1:CM.test(t)?xm[t]=!0:(vm[t]=!0,!1)}function Kl(t,e,n){if(wM(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function fl(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Ui(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Zn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function M_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DM(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function td(t){if(!t._valueTracker){var e=M_(t)?"checked":"value";t._valueTracker=DM(t,e,""+t[e])}}function y_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=M_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function yc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var NM=/[\n"\\]/g;function Jn(t){return t.replace(NM,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function nd(t,e,n,i,a,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Zn(e)):t.value!==""+Zn(e)&&(t.value=""+Zn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?id(t,r,Zn(e)):n!=null?id(t,r,Zn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Zn(o):t.removeAttribute("name")}function E_(t,e,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){td(t);return}n=n!=null?""+Zn(n):"",e=e!=null?""+Zn(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),td(t)}function id(t,e,n){e==="number"&&yc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function sr(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Zn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function b_(t,e,n){if(e!=null&&(e=""+Zn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Zn(n):""}function T_(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(ne(92));if(to(i)){if(1<i.length)throw Error(ne(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Zn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),td(t)}function gr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var LM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sm(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||LM.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function A_(t,e,n){if(e!=null&&typeof e!="object")throw Error(ne(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&Sm(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&Sm(t,s,e[s])}function kh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var UM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ql(t){return OM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var ad=null;function Xh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zs=null,rr=null;function Mm(t){var e=Nr(t);if(e&&(t=e.stateNode)){var n=t[Ln]||null;e:switch(t=e.stateNode,e.type){case"input":if(nd(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Jn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[Ln]||null;if(!a)throw Error(ne(90));nd(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&y_(i)}break e;case"textarea":b_(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&sr(t,!!n.multiple,e,!1)}}}var Pu=!1;function R_(t,e,n){if(Pu)return t(e,n);Pu=!0;try{var i=t(e);return i}finally{if(Pu=!1,(Zs!==null||rr!==null)&&(Su(),Zs&&(e=Zs,t=rr,rr=Zs=null,Mm(e),t)))for(e=0;e<t.length;e++)Mm(t[e])}}function bo(t,e){var n=t.stateNode;if(n===null)return null;var i=n[Ln]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ne(231,e,typeof n));return n}var ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sd=!1;if(ta)try{var Vr={};Object.defineProperty(Vr,"passive",{get:function(){sd=!0}}),window.addEventListener("test",Vr,Vr),window.removeEventListener("test",Vr,Vr)}catch{sd=!1}var ba=null,Wh=null,Jl=null;function C_(){if(Jl)return Jl;var t,e=Wh,n=e.length,i,a="value"in ba?ba.value:ba.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return Jl=a.slice(t,1<i?1-i:void 0)}function $l(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function dl(){return!0}function ym(){return!1}function Un(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?dl:ym,this.isPropagationStopped=ym,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dl)},persist:function(){},isPersistent:dl}),e}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cu=Un(ys),jo=Ct({},ys,{view:0,detail:0}),PM=Un(jo),Iu,Fu,kr,uu=Ct({},jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==kr&&(kr&&t.type==="mousemove"?(Iu=t.screenX-kr.screenX,Fu=t.screenY-kr.screenY):Fu=Iu=0,kr=t),Iu)},movementY:function(t){return"movementY"in t?t.movementY:Fu}}),Em=Un(uu),IM=Ct({},uu,{dataTransfer:0}),FM=Un(IM),zM=Ct({},jo,{relatedTarget:0}),zu=Un(zM),BM=Ct({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),HM=Un(BM),GM=Ct({},ys,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),VM=Un(GM),kM=Ct({},ys,{data:0}),bm=Un(kM),XM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=jM[t])?!!e[t]:!1}function jh(){return qM}var YM=Ct({},jo,{key:function(t){if(t.key){var e=XM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=$l(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?WM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jh,charCode:function(t){return t.type==="keypress"?$l(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$l(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ZM=Un(YM),KM=Ct({},uu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=Un(KM),QM=Ct({},jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jh}),JM=Un(QM),$M=Ct({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),ey=Un($M),ty=Ct({},uu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=Un(ty),iy=Ct({},ys,{newState:0,oldState:0}),ay=Un(iy),sy=[9,13,27,32],qh=ta&&"CompositionEvent"in window,lo=null;ta&&"documentMode"in document&&(lo=document.documentMode);var ry=ta&&"TextEvent"in window&&!lo,w_=ta&&(!qh||lo&&8<lo&&11>=lo),Am=" ",Rm=!1;function D_(t,e){switch(t){case"keyup":return sy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function N_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ks=!1;function oy(t,e){switch(t){case"compositionend":return N_(e);case"keypress":return e.which!==32?null:(Rm=!0,Am);case"textInput":return t=e.data,t===Am&&Rm?null:t;default:return null}}function ly(t,e){if(Ks)return t==="compositionend"||!qh&&D_(t,e)?(t=C_(),Jl=Wh=ba=null,Ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return w_&&e.locale!=="ko"?null:e.data;default:return null}}var cy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!cy[t.type]:e==="textarea"}function L_(t,e,n,i){Zs?rr?rr.push(i):rr=[i]:Zs=i,e=Hc(e,"onChange"),0<e.length&&(n=new cu("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var co=null,To=null;function uy(t){Rx(t,0)}function fu(t){var e=no(t);if(y_(e))return t}function wm(t,e){if(t==="change")return e}var U_=!1;if(ta){var Bu;if(ta){var Hu="oninput"in document;if(!Hu){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),Hu=typeof Dm.oninput=="function"}Bu=Hu}else Bu=!1;U_=Bu&&(!document.documentMode||9<document.documentMode)}function Nm(){co&&(co.detachEvent("onpropertychange",O_),To=co=null)}function O_(t){if(t.propertyName==="value"&&fu(To)){var e=[];L_(e,To,t,Xh(t)),R_(uy,e)}}function fy(t,e,n){t==="focusin"?(Nm(),co=e,To=n,co.attachEvent("onpropertychange",O_)):t==="focusout"&&Nm()}function dy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return fu(To)}function hy(t,e){if(t==="click")return fu(e)}function py(t,e){if(t==="input"||t==="change")return fu(e)}function my(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Xn=typeof Object.is=="function"?Object.is:my;function Ao(t,e){if(Xn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!$f.call(e,a)||!Xn(t[a],e[a]))return!1}return!0}function Lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Um(t,e){var n=Lm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lm(n)}}function P_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?P_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function I_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=yc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=yc(t.document)}return e}function Yh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var gy=ta&&"documentMode"in document&&11>=document.documentMode,Qs=null,rd=null,uo=null,od=!1;function Om(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;od||Qs==null||Qs!==yc(i)||(i=Qs,"selectionStart"in i&&Yh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),uo&&Ao(uo,i)||(uo=i,i=Hc(rd,"onSelect"),0<i.length&&(e=new cu("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Qs)))}function Ka(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Js={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionrun:Ka("Transition","TransitionRun"),transitionstart:Ka("Transition","TransitionStart"),transitioncancel:Ka("Transition","TransitionCancel"),transitionend:Ka("Transition","TransitionEnd")},Gu={},F_={};ta&&(F_=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function Es(t){if(Gu[t])return Gu[t];if(!Js[t])return t;var e=Js[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in F_)return Gu[t]=e[n];return t}var z_=Es("animationend"),B_=Es("animationiteration"),H_=Es("animationstart"),_y=Es("transitionrun"),vy=Es("transitionstart"),xy=Es("transitioncancel"),G_=Es("transitionend"),V_=new Map,ld="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ld.push("scrollEnd");function gi(t,e){V_.set(t,e),Ms(e,[t])}var Ec=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},qn=[],$s=0,Zh=0;function du(){for(var t=$s,e=Zh=$s=0;e<t;){var n=qn[e];qn[e++]=null;var i=qn[e];qn[e++]=null;var a=qn[e];qn[e++]=null;var s=qn[e];if(qn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&k_(n,a,s)}}function hu(t,e,n,i){qn[$s++]=t,qn[$s++]=e,qn[$s++]=n,qn[$s++]=i,Zh|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function Kh(t,e,n,i){return hu(t,e,n,i),bc(t)}function bs(t,e){return hu(t,null,null,e),bc(t)}function k_(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-Vn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function bc(t){if(50<So)throw So=0,wd=null,Error(ne(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var er={};function Sy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zn(t,e,n,i){return new Sy(t,e,n,i)}function Qh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ki(t,e){var n=t.alternate;return n===null?(n=zn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function X_(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ec(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")Qh(t)&&(r=1);else if(typeof t=="string")r=TE(t,n,Ai.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Zf:return t=zn(31,n,e,a),t.elementType=Zf,t.lanes=s,t;case js:return os(n.children,a,s,e);case c_:r=8,a|=24;break;case jf:return t=zn(12,n,e,a|2),t.elementType=jf,t.lanes=s,t;case qf:return t=zn(13,n,e,a),t.elementType=qf,t.lanes=s,t;case Yf:return t=zn(19,n,e,a),t.elementType=Yf,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ji:r=10;break e;case u_:r=9;break e;case Fh:r=11;break e;case zh:r=14;break e;case ma:r=16,i=null;break e}r=29,n=Error(ne(130,t===null?"null":typeof t,"")),i=null}return e=zn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function os(t,e,n,i){return t=zn(7,t,i,e),t.lanes=n,t}function Vu(t,e,n){return t=zn(6,t,null,e),t.lanes=n,t}function W_(t){var e=zn(18,null,null,0);return e.stateNode=t,e}function ku(t,e,n){return e=zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Pm=new WeakMap;function $n(t,e){if(typeof t=="object"&&t!==null){var n=Pm.get(t);return n!==void 0?n:(e={value:t,source:e,stack:mm(e)},Pm.set(t,e),e)}return{value:t,source:e,stack:mm(e)}}var tr=[],nr=0,Tc=null,Ro=0,Kn=[],Qn=0,Ha=null,Mi=1,yi="";function ki(t,e){tr[nr++]=Ro,tr[nr++]=Tc,Tc=t,Ro=e}function j_(t,e,n){Kn[Qn++]=Mi,Kn[Qn++]=yi,Kn[Qn++]=Ha,Ha=t;var i=Mi;t=yi;var a=32-Vn(i)-1;i&=~(1<<a),n+=1;var s=32-Vn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Mi=1<<32-Vn(e)+a|n<<a|i,yi=s+t}else Mi=1<<s|n<<a|i,yi=t}function Jh(t){t.return!==null&&(ki(t,1),j_(t,1,0))}function $h(t){for(;t===Tc;)Tc=tr[--nr],tr[nr]=null,Ro=tr[--nr],tr[nr]=null;for(;t===Ha;)Ha=Kn[--Qn],Kn[Qn]=null,yi=Kn[--Qn],Kn[Qn]=null,Mi=Kn[--Qn],Kn[Qn]=null}function q_(t,e){Kn[Qn++]=Mi,Kn[Qn++]=yi,Kn[Qn++]=Ha,Mi=e.id,yi=e.overflow,Ha=t}var sn=null,At=null,it=!1,Na=null,ei=!1,cd=Error(ne(519));function Ga(t){var e=Error(ne(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Co($n(e,t)),cd}function Im(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[an]=t,e[Ln]=i,n){case"dialog":Ke("cancel",e),Ke("close",e);break;case"iframe":case"object":case"embed":Ke("load",e);break;case"video":case"audio":for(n=0;n<Lo.length;n++)Ke(Lo[n],e);break;case"source":Ke("error",e);break;case"img":case"image":case"link":Ke("error",e),Ke("load",e);break;case"details":Ke("toggle",e);break;case"input":Ke("invalid",e),E_(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Ke("invalid",e);break;case"textarea":Ke("invalid",e),T_(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||wx(e.textContent,n)?(i.popover!=null&&(Ke("beforetoggle",e),Ke("toggle",e)),i.onScroll!=null&&Ke("scroll",e),i.onScrollEnd!=null&&Ke("scrollend",e),i.onClick!=null&&(e.onclick=qi),e=!0):e=!1,e||Ga(t,!0)}function Fm(t){for(sn=t.return;sn;)switch(sn.tag){case 5:case 31:case 13:ei=!1;return;case 27:case 3:ei=!0;return;default:sn=sn.return}}function Rs(t){if(t!==sn)return!1;if(!it)return Fm(t),it=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Od(t.type,t.memoizedProps)),n=!n),n&&At&&Ga(t),Fm(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));At=Eg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(317));At=Eg(t)}else e===27?(e=At,ja(t.type)?(t=zd,zd=null,At=t):At=e):At=sn?ii(t.stateNode.nextSibling):null;return!0}function fs(){At=sn=null,it=!1}function Xu(){var t=Na;return t!==null&&(Cn===null?Cn=t:Cn.push.apply(Cn,t),Na=null),t}function Co(t){Na===null?Na=[t]:Na.push(t)}var ud=Di(null),Ts=null,Yi=null;function va(t,e,n){bt(ud,e._currentValue),e._currentValue=n}function Qi(t){t._currentValue=ud.current,en(ud)}function fd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function dd(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=a;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),fd(s.return,n,t),i||(r=null);break e}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(ne(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),fd(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Lr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(ne(387));if(r=r.memoizedProps,r!==null){var o=a.type;Xn(a.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(a===vc.current){if(r=a.alternate,r===null)throw Error(ne(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Oo):t=[Oo])}a=a.return}t!==null&&dd(e,t,n,i),e.flags|=262144}function Ac(t){for(t=t.firstContext;t!==null;){if(!Xn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ds(t){Ts=t,Yi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function rn(t){return Y_(Ts,t)}function hl(t,e){return Ts===null&&ds(t),Y_(t,e)}function Y_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Yi===null){if(t===null)throw Error(ne(308));Yi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Yi=Yi.next=e;return n}var My=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},yy=jt.unstable_scheduleCallback,Ey=jt.unstable_NormalPriority,kt={$$typeof:ji,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ep(){return{controller:new My,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&yy(Ey,function(){t.controller.abort()})}var fo=null,hd=0,_r=0,or=null;function by(t,e){if(fo===null){var n=fo=[];hd=0,_r=Tp(),or={status:"pending",value:void 0,then:function(i){n.push(i)}}}return hd++,e.then(zm,zm),e}function zm(){if(--hd===0&&fo!==null){or!==null&&(or.status="fulfilled");var t=fo;fo=null,_r=0,or=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ty(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var Bm=Be.S;Be.S=function(t,e){lx=Hn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&by(t,e),Bm!==null&&Bm(t,e)};var ls=Di(null);function tp(){var t=ls.current;return t!==null?t:Mt.pooledCache}function tc(t,e){e===null?bt(ls,ls.current):bt(ls,e.pool)}function Z_(){var t=tp();return t===null?null:{parent:kt._currentValue,pool:t}}var Ur=Error(ne(460)),np=Error(ne(474)),pu=Error(ne(542)),Rc={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function K_(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(qi,qi),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Vm(t),t;default:if(typeof e.status=="string")e.then(qi,qi);else{if(t=Mt,t!==null&&100<t.shellSuspendCounter)throw Error(ne(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Vm(t),t}throw cs=e,Ur}}function is(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(cs=n,Ur):n}}var cs=null;function Gm(){if(cs===null)throw Error(ne(459));var t=cs;return cs=null,t}function Vm(t){if(t===Ur||t===pu)throw Error(ne(483))}var lr=null,wo=0;function pl(t){var e=wo;return wo+=1,lr===null&&(lr=[]),K_(lr,t,e)}function Xr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ml(t,e){throw e.$$typeof===fM?Error(ne(525)):(t=Object.prototype.toString.call(e),Error(ne(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Q_(t){function e(f,m){if(t){var M=f.deletions;M===null?(f.deletions=[m],f.flags|=16):M.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function a(f,m){return f=Ki(f,m),f.index=0,f.sibling=null,f}function s(f,m,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<m?(f.flags|=67108866,m):M):(f.flags|=67108866,m)):(f.flags|=1048576,m)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,m,M,y){return m===null||m.tag!==6?(m=Vu(M,f.mode,y),m.return=f,m):(m=a(m,M),m.return=f,m)}function l(f,m,M,y){var R=M.type;return R===js?d(f,m,M.props.children,y,M.key):m!==null&&(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ma&&is(R)===m.type)?(m=a(m,M.props),Xr(m,M),m.return=f,m):(m=ec(M.type,M.key,M.props,null,f.mode,y),Xr(m,M),m.return=f,m)}function c(f,m,M,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==M.containerInfo||m.stateNode.implementation!==M.implementation?(m=ku(M,f.mode,y),m.return=f,m):(m=a(m,M.children||[]),m.return=f,m)}function d(f,m,M,y,R){return m===null||m.tag!==7?(m=os(M,f.mode,y,R),m.return=f,m):(m=a(m,M),m.return=f,m)}function p(f,m,M){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Vu(""+m,f.mode,M),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ol:return M=ec(m.type,m.key,m.props,null,f.mode,M),Xr(M,m),M.return=f,M;case eo:return m=ku(m,f.mode,M),m.return=f,m;case ma:return m=is(m),p(f,m,M)}if(to(m)||Gr(m))return m=os(m,f.mode,M,null),m.return=f,m;if(typeof m.then=="function")return p(f,pl(m),M);if(m.$$typeof===ji)return p(f,hl(f,m),M);ml(f,m)}return null}function u(f,m,M,y){var R=m!==null?m.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return R!==null?null:o(f,m,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ol:return M.key===R?l(f,m,M,y):null;case eo:return M.key===R?c(f,m,M,y):null;case ma:return M=is(M),u(f,m,M,y)}if(to(M)||Gr(M))return R!==null?null:d(f,m,M,y,null);if(typeof M.then=="function")return u(f,m,pl(M),y);if(M.$$typeof===ji)return u(f,m,hl(f,M),y);ml(f,M)}return null}function h(f,m,M,y,R){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(M)||null,o(m,f,""+y,R);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ol:return f=f.get(y.key===null?M:y.key)||null,l(m,f,y,R);case eo:return f=f.get(y.key===null?M:y.key)||null,c(m,f,y,R);case ma:return y=is(y),h(f,m,M,y,R)}if(to(y)||Gr(y))return f=f.get(M)||null,d(m,f,y,R,null);if(typeof y.then=="function")return h(f,m,M,pl(y),R);if(y.$$typeof===ji)return h(f,m,M,hl(m,y),R);ml(m,y)}return null}function x(f,m,M,y){for(var R=null,A=null,v=m,b=m=0,w=null;v!==null&&b<M.length;b++){v.index>b?(w=v,v=null):w=v.sibling;var D=u(f,v,M[b],y);if(D===null){v===null&&(v=w);break}t&&v&&D.alternate===null&&e(f,v),m=s(D,m,b),A===null?R=D:A.sibling=D,A=D,v=w}if(b===M.length)return n(f,v),it&&ki(f,b),R;if(v===null){for(;b<M.length;b++)v=p(f,M[b],y),v!==null&&(m=s(v,m,b),A===null?R=v:A.sibling=v,A=v);return it&&ki(f,b),R}for(v=i(v);b<M.length;b++)w=h(v,f,b,M[b],y),w!==null&&(t&&w.alternate!==null&&v.delete(w.key===null?b:w.key),m=s(w,m,b),A===null?R=w:A.sibling=w,A=w);return t&&v.forEach(function(I){return e(f,I)}),it&&ki(f,b),R}function S(f,m,M,y){if(M==null)throw Error(ne(151));for(var R=null,A=null,v=m,b=m=0,w=null,D=M.next();v!==null&&!D.done;b++,D=M.next()){v.index>b?(w=v,v=null):w=v.sibling;var I=u(f,v,D.value,y);if(I===null){v===null&&(v=w);break}t&&v&&I.alternate===null&&e(f,v),m=s(I,m,b),A===null?R=I:A.sibling=I,A=I,v=w}if(D.done)return n(f,v),it&&ki(f,b),R;if(v===null){for(;!D.done;b++,D=M.next())D=p(f,D.value,y),D!==null&&(m=s(D,m,b),A===null?R=D:A.sibling=D,A=D);return it&&ki(f,b),R}for(v=i(v);!D.done;b++,D=M.next())D=h(v,f,b,D.value,y),D!==null&&(t&&D.alternate!==null&&v.delete(D.key===null?b:D.key),m=s(D,m,b),A===null?R=D:A.sibling=D,A=D);return t&&v.forEach(function(H){return e(f,H)}),it&&ki(f,b),R}function _(f,m,M,y){if(typeof M=="object"&&M!==null&&M.type===js&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case ol:e:{for(var R=M.key;m!==null;){if(m.key===R){if(R=M.type,R===js){if(m.tag===7){n(f,m.sibling),y=a(m,M.props.children),y.return=f,f=y;break e}}else if(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ma&&is(R)===m.type){n(f,m.sibling),y=a(m,M.props),Xr(y,M),y.return=f,f=y;break e}n(f,m);break}else e(f,m);m=m.sibling}M.type===js?(y=os(M.props.children,f.mode,y,M.key),y.return=f,f=y):(y=ec(M.type,M.key,M.props,null,f.mode,y),Xr(y,M),y.return=f,f=y)}return r(f);case eo:e:{for(R=M.key;m!==null;){if(m.key===R)if(m.tag===4&&m.stateNode.containerInfo===M.containerInfo&&m.stateNode.implementation===M.implementation){n(f,m.sibling),y=a(m,M.children||[]),y.return=f,f=y;break e}else{n(f,m);break}else e(f,m);m=m.sibling}y=ku(M,f.mode,y),y.return=f,f=y}return r(f);case ma:return M=is(M),_(f,m,M,y)}if(to(M))return x(f,m,M,y);if(Gr(M)){if(R=Gr(M),typeof R!="function")throw Error(ne(150));return M=R.call(M),S(f,m,M,y)}if(typeof M.then=="function")return _(f,m,pl(M),y);if(M.$$typeof===ji)return _(f,m,hl(f,M),y);ml(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,m!==null&&m.tag===6?(n(f,m.sibling),y=a(m,M),y.return=f,f=y):(n(f,m),y=Vu(M,f.mode,y),y.return=f,f=y),r(f)):n(f,m)}return function(f,m,M,y){try{wo=0;var R=_(f,m,M,y);return lr=null,R}catch(v){if(v===Ur||v===pu)throw v;var A=zn(29,v,null,f.mode);return A.lanes=y,A.return=f,A}finally{}}}var hs=Q_(!0),J_=Q_(!1),ga=!1;function ip(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pd(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ua(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=bc(t),k_(t,null,n),e}return hu(t,i,e,n),bc(t)}function ho(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,g_(t,n)}}function Wu(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var md=!1;function po(){if(md){var t=or;if(t!==null)throw t}}function mo(t,e,n,i){md=!1;var a=t.updateQueue;ga=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var p=a.baseState;r=0,d=c=l=null,o=s;do{var u=o.lane&-536870913,h=u!==o.lane;if(h?(et&u)===u:(i&u)===u){u!==0&&u===_r&&(md=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,S=o;u=e;var _=n;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){p=x.call(_,p,u);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,u=typeof x=="function"?x.call(_,p,u):x,u==null)break e;p=Ct({},p,u);break e;case 2:ga=!0}}u=o.callback,u!==null&&(t.flags|=64,h&&(t.flags|=8192),h=a.callbacks,h===null?a.callbacks=[u]:h.push(u))}else h={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=h,l=p):d=d.next=h,r|=u;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;h=o,o=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);d===null&&(l=p),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=d,s===null&&(a.shared.lanes=0),ka|=r,t.lanes=r,t.memoizedState=p}}function $_(t,e){if(typeof t!="function")throw Error(ne(191,t));t.call(e)}function ev(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)$_(n[t],e)}var vr=Di(null),Cc=Di(0);function km(t,e){t=sa,bt(Cc,t),bt(vr,e),sa=t|e.baseLanes}function gd(){bt(Cc,sa),bt(vr,vr.current)}function ap(){sa=Cc.current,en(vr),en(Cc)}var Wn=Di(null),ni=null;function xa(t){var e=t.alternate;bt(It,It.current&1),bt(Wn,t),ni===null&&(e===null||vr.current!==null||e.memoizedState!==null)&&(ni=t)}function _d(t){bt(It,It.current),bt(Wn,t),ni===null&&(ni=t)}function tv(t){t.tag===22?(bt(It,It.current),bt(Wn,t),ni===null&&(ni=t)):Sa()}function Sa(){bt(It,It.current),bt(Wn,Wn.current)}function Fn(t){en(Wn),ni===t&&(ni=null),en(It)}var It=Di(0);function wc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Id(n)||Fd(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var na=0,Xe=null,vt=null,Gt=null,Dc=!1,cr=!1,ps=!1,Nc=0,Do=0,ur=null,Ay=0;function Ot(){throw Error(ne(321))}function sp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Xn(t[n],e[n]))return!1;return!0}function rp(t,e,n,i,a,s){return na=s,Xe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Be.H=t===null||t.memoizedState===null?Lv:_p,ps=!1,s=n(i,a),ps=!1,cr&&(s=iv(e,n,i,a)),nv(t),s}function nv(t){Be.H=No;var e=vt!==null&&vt.next!==null;if(na=0,Gt=vt=Xe=null,Dc=!1,Do=0,ur=null,e)throw Error(ne(300));t===null||Xt||(t=t.dependencies,t!==null&&Ac(t)&&(Xt=!0))}function iv(t,e,n,i){Xe=t;var a=0;do{if(cr&&(ur=null),Do=0,cr=!1,25<=a)throw Error(ne(301));if(a+=1,Gt=vt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Be.H=Uv,s=e(n,i)}while(cr);return s}function Ry(){var t=Be.H,e=t.useState()[0];return e=typeof e.then=="function"?Yo(e):e,t=t.useState()[0],(vt!==null?vt.memoizedState:null)!==t&&(Xe.flags|=1024),e}function op(){var t=Nc!==0;return Nc=0,t}function lp(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function cp(t){if(Dc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Dc=!1}na=0,Gt=vt=Xe=null,cr=!1,Do=Nc=0,ur=null}function vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Xe.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function Ft(){if(vt===null){var t=Xe.alternate;t=t!==null?t.memoizedState:null}else t=vt.next;var e=Gt===null?Xe.memoizedState:Gt.next;if(e!==null)Gt=e,vt=t;else{if(t===null)throw Xe.alternate===null?Error(ne(467)):Error(ne(310));vt=t,t={memoizedState:vt.memoizedState,baseState:vt.baseState,baseQueue:vt.baseQueue,queue:vt.queue,next:null},Gt===null?Xe.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yo(t){var e=Do;return Do+=1,ur===null&&(ur=[]),t=K_(ur,t,e),e=Xe,(Gt===null?e.memoizedState:Gt.next)===null&&(e=e.alternate,Be.H=e===null||e.memoizedState===null?Lv:_p),t}function gu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yo(t);if(t.$$typeof===ji)return rn(t)}throw Error(ne(438,String(t)))}function up(t){var e=null,n=Xe.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Xe.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=mu(),Xe.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=dM;return e.index++,n}function ia(t,e){return typeof e=="function"?e(t):e}function nc(t){var e=Ft();return fp(e,vt,t)}function fp(t,e,n){var i=t.queue;if(i===null)throw Error(ne(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var o=r=null,l=null,c=e,d=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(et&p)===p:(na&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===_r&&(d=!0);else if((na&u)===u){c=c.next,u===_r&&(d=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,Xe.lanes|=u,ka|=u;p=c.action,ps&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=s):l=l.next=u,Xe.lanes|=p,ka|=p;c=c.next}while(c!==null&&c!==e);if(l===null?r=s:l.next=o,!Xn(s,t.memoizedState)&&(Xt=!0,d&&(n=or,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function ju(t){var e=Ft(),n=e.queue;if(n===null)throw Error(ne(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);Xn(s,e.memoizedState)||(Xt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function av(t,e,n){var i=Xe,a=Ft(),s=it;if(s){if(n===void 0)throw Error(ne(407));n=n()}else n=e();var r=!Xn((vt||a).memoizedState,n);if(r&&(a.memoizedState=n,Xt=!0),a=a.queue,dp(ov.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Gt!==null&&Gt.memoizedState.tag&1){if(i.flags|=2048,xr(9,{destroy:void 0},rv.bind(null,i,a,n,e),null),Mt===null)throw Error(ne(349));s||na&127||sv(i,e,n)}return n}function sv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Xe.updateQueue,e===null?(e=mu(),Xe.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function rv(t,e,n,i){e.value=n,e.getSnapshot=i,lv(e)&&cv(t)}function ov(t,e,n){return n(function(){lv(e)&&cv(t)})}function lv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Xn(t,n)}catch{return!0}}function cv(t){var e=bs(t,2);e!==null&&Dn(e,t,2)}function vd(t){var e=vn();if(typeof t=="function"){var n=t;if(t=n(),ps){Ea(!0);try{n()}finally{Ea(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},e}function uv(t,e,n,i){return t.baseState=n,fp(t,vt,typeof i=="function"?i:ia)}function Cy(t,e,n,i,a){if(vu(t))throw Error(ne(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Be.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,fv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function fv(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=Be.T,r={};Be.T=r;try{var o=n(a,i),l=Be.S;l!==null&&l(r,o),Xm(t,e,o)}catch(c){xd(t,e,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Be.T=s}}else try{s=n(a,i),Xm(t,e,s)}catch(c){xd(t,e,c)}}function Xm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Wm(t,e,i)},function(i){return xd(t,e,i)}):Wm(t,e,n)}function Wm(t,e,n){e.status="fulfilled",e.value=n,dv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,fv(t,n)))}function xd(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,dv(e),e=e.next;while(e!==i)}t.action=null}function dv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function hv(t,e){return e}function jm(t,e){if(it){var n=Mt.formState;if(n!==null){e:{var i=Xe;if(it){if(At){t:{for(var a=At,s=ei;a.nodeType!==8;){if(!s){a=null;break t}if(a=ii(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){At=ii(a.nextSibling),i=a.data==="F!";break e}}Ga(i)}i=!1}i&&(e=n[0])}}return n=vn(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hv,lastRenderedState:e},n.queue=i,n=wv.bind(null,Xe,i),i.dispatch=n,i=vd(!1),s=gp.bind(null,Xe,!1,i.queue),i=vn(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=Cy.bind(null,Xe,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function qm(t){var e=Ft();return pv(e,vt,t)}function pv(t,e,n){if(e=fp(t,e,hv)[0],t=nc(ia)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Yo(e)}catch(r){throw r===Ur?pu:r}else i=e;e=Ft();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(Xe.flags|=2048,xr(9,{destroy:void 0},wy.bind(null,a,n),null)),[i,s,t]}function wy(t,e){t.action=e}function Ym(t){var e=Ft(),n=vt;if(n!==null)return pv(e,n,t);Ft(),e=e.memoizedState,n=Ft();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function xr(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Xe.updateQueue,e===null&&(e=mu(),Xe.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function mv(){return Ft().memoizedState}function ic(t,e,n,i){var a=vn();Xe.flags|=t,a.memoizedState=xr(1|e,{destroy:void 0},n,i===void 0?null:i)}function _u(t,e,n,i){var a=Ft();i=i===void 0?null:i;var s=a.memoizedState.inst;vt!==null&&i!==null&&sp(i,vt.memoizedState.deps)?a.memoizedState=xr(e,s,n,i):(Xe.flags|=t,a.memoizedState=xr(1|e,s,n,i))}function Zm(t,e){ic(8390656,8,t,e)}function dp(t,e){_u(2048,8,t,e)}function Dy(t){Xe.flags|=4;var e=Xe.updateQueue;if(e===null)e=mu(),Xe.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function gv(t){var e=Ft().memoizedState;return Dy({ref:e,nextImpl:t}),function(){if(ut&2)throw Error(ne(440));return e.impl.apply(void 0,arguments)}}function _v(t,e){return _u(4,2,t,e)}function vv(t,e){return _u(4,4,t,e)}function xv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Sv(t,e,n){n=n!=null?n.concat([t]):null,_u(4,4,xv.bind(null,e,t),n)}function hp(){}function Mv(t,e){var n=Ft();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&sp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function yv(t,e){var n=Ft();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&sp(e,i[1]))return i[0];if(i=t(),ps){Ea(!0);try{t()}finally{Ea(!1)}}return n.memoizedState=[i,e],i}function pp(t,e,n){return n===void 0||na&1073741824&&!(et&261930)?t.memoizedState=e:(t.memoizedState=n,t=ux(),Xe.lanes|=t,ka|=t,n)}function Ev(t,e,n,i){return Xn(n,e)?n:vr.current!==null?(t=pp(t,n,i),Xn(t,e)||(Xt=!0),t):!(na&42)||na&1073741824&&!(et&261930)?(Xt=!0,t.memoizedState=n):(t=ux(),Xe.lanes|=t,ka|=t,e)}function bv(t,e,n,i,a){var s=ft.p;ft.p=s!==0&&8>s?s:8;var r=Be.T,o={};Be.T=o,gp(t,!1,e,n);try{var l=a(),c=Be.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=Ty(l,i);go(t,e,d,kn(t))}else go(t,e,i,kn(t))}catch(p){go(t,e,{then:function(){},status:"rejected",reason:p},kn())}finally{ft.p=s,r!==null&&o.types!==null&&(r.types=o.types),Be.T=r}}function Ny(){}function Sd(t,e,n,i){if(t.tag!==5)throw Error(ne(476));var a=Tv(t).queue;bv(t,a,e,rs,n===null?Ny:function(){return Av(t),n(i)})}function Tv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:rs,baseState:rs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:rs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Av(t){var e=Tv(t);e.next===null&&(e=t.alternate.memoizedState),go(t,e.next.queue,{},kn())}function mp(){return rn(Oo)}function Rv(){return Ft().memoizedState}function Cv(){return Ft().memoizedState}function Ly(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=kn();t=La(n);var i=Ua(e,t,n);i!==null&&(Dn(i,e,n),ho(i,e,n)),e={cache:ep()},t.payload=e;return}e=e.return}}function Uy(t,e,n){var i=kn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},vu(t)?Dv(e,n):(n=Kh(t,e,n,i),n!==null&&(Dn(n,t,i),Nv(n,e,i)))}function wv(t,e,n){var i=kn();go(t,e,n,i)}function go(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(vu(t))Dv(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,Xn(o,r))return hu(t,e,a,0),Mt===null&&du(),!1}catch{}finally{}if(n=Kh(t,e,a,i),n!==null)return Dn(n,t,i),Nv(n,e,i),!0}return!1}function gp(t,e,n,i){if(i={lane:2,revertLane:Tp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},vu(t)){if(e)throw Error(ne(479))}else e=Kh(t,n,i,2),e!==null&&Dn(e,t,2)}function vu(t){var e=t.alternate;return t===Xe||e!==null&&e===Xe}function Dv(t,e){cr=Dc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Nv(t,e,n){if(n&4194048){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,g_(t,n)}}var No={readContext:rn,use:gu,useCallback:Ot,useContext:Ot,useEffect:Ot,useImperativeHandle:Ot,useLayoutEffect:Ot,useInsertionEffect:Ot,useMemo:Ot,useReducer:Ot,useRef:Ot,useState:Ot,useDebugValue:Ot,useDeferredValue:Ot,useTransition:Ot,useSyncExternalStore:Ot,useId:Ot,useHostTransitionStatus:Ot,useFormState:Ot,useActionState:Ot,useOptimistic:Ot,useMemoCache:Ot,useCacheRefresh:Ot};No.useEffectEvent=Ot;var Lv={readContext:rn,use:gu,useCallback:function(t,e){return vn().memoizedState=[t,e===void 0?null:e],t},useContext:rn,useEffect:Zm,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,ic(4194308,4,xv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ic(4194308,4,t,e)},useInsertionEffect:function(t,e){ic(4,2,t,e)},useMemo:function(t,e){var n=vn();e=e===void 0?null:e;var i=t();if(ps){Ea(!0);try{t()}finally{Ea(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=vn();if(n!==void 0){var a=n(e);if(ps){Ea(!0);try{n(e)}finally{Ea(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=Uy.bind(null,Xe,t),[i.memoizedState,t]},useRef:function(t){var e=vn();return t={current:t},e.memoizedState=t},useState:function(t){t=vd(t);var e=t.queue,n=wv.bind(null,Xe,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:hp,useDeferredValue:function(t,e){var n=vn();return pp(n,t,e)},useTransition:function(){var t=vd(!1);return t=bv.bind(null,Xe,t.queue,!0,!1),vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Xe,a=vn();if(it){if(n===void 0)throw Error(ne(407));n=n()}else{if(n=e(),Mt===null)throw Error(ne(349));et&127||sv(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,Zm(ov.bind(null,i,s,t),[t]),i.flags|=2048,xr(9,{destroy:void 0},rv.bind(null,i,s,n,e),null),n},useId:function(){var t=vn(),e=Mt.identifierPrefix;if(it){var n=yi,i=Mi;n=(i&~(1<<32-Vn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Nc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Ay++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:mp,useFormState:jm,useActionState:jm,useOptimistic:function(t){var e=vn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=gp.bind(null,Xe,!0,n),n.dispatch=e,[t,e]},useMemoCache:up,useCacheRefresh:function(){return vn().memoizedState=Ly.bind(null,Xe)},useEffectEvent:function(t){var e=vn(),n={impl:t};return e.memoizedState=n,function(){if(ut&2)throw Error(ne(440));return n.impl.apply(void 0,arguments)}}},_p={readContext:rn,use:gu,useCallback:Mv,useContext:rn,useEffect:dp,useImperativeHandle:Sv,useInsertionEffect:_v,useLayoutEffect:vv,useMemo:yv,useReducer:nc,useRef:mv,useState:function(){return nc(ia)},useDebugValue:hp,useDeferredValue:function(t,e){var n=Ft();return Ev(n,vt.memoizedState,t,e)},useTransition:function(){var t=nc(ia)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:Yo(t),e]},useSyncExternalStore:av,useId:Rv,useHostTransitionStatus:mp,useFormState:qm,useActionState:qm,useOptimistic:function(t,e){var n=Ft();return uv(n,vt,t,e)},useMemoCache:up,useCacheRefresh:Cv};_p.useEffectEvent=gv;var Uv={readContext:rn,use:gu,useCallback:Mv,useContext:rn,useEffect:dp,useImperativeHandle:Sv,useInsertionEffect:_v,useLayoutEffect:vv,useMemo:yv,useReducer:ju,useRef:mv,useState:function(){return ju(ia)},useDebugValue:hp,useDeferredValue:function(t,e){var n=Ft();return vt===null?pp(n,t,e):Ev(n,vt.memoizedState,t,e)},useTransition:function(){var t=ju(ia)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:Yo(t),e]},useSyncExternalStore:av,useId:Rv,useHostTransitionStatus:mp,useFormState:Ym,useActionState:Ym,useOptimistic:function(t,e){var n=Ft();return vt!==null?uv(n,vt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:up,useCacheRefresh:Cv};Uv.useEffectEvent=gv;function qu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Md={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=kn(),a=La(i);a.payload=e,n!=null&&(a.callback=n),e=Ua(t,a,i),e!==null&&(Dn(e,t,i),ho(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=kn(),a=La(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Ua(t,a,i),e!==null&&(Dn(e,t,i),ho(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=kn(),i=La(n);i.tag=2,e!=null&&(i.callback=e),e=Ua(t,i,n),e!==null&&(Dn(e,t,n),ho(e,t,n))}};function Km(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!Ao(n,i)||!Ao(a,s):!0}function Qm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Md.enqueueReplaceState(e,e.state,null)}function ms(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ct({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function Ov(t){Ec(t)}function Pv(t){console.error(t)}function Iv(t){Ec(t)}function Lc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Jm(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function yd(t,e,n){return n=La(n),n.tag=3,n.payload={element:null},n.callback=function(){Lc(t,e)},n}function Fv(t){return t=La(t),t.tag=3,t}function zv(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){Jm(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Jm(e,n,i),typeof a!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Oy(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Lr(e,n,a,!0),n=Wn.current,n!==null){switch(n.tag){case 31:case 13:return ni===null?Fc():n.alternate===null&&Pt===0&&(Pt=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Rc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),sf(t,i,a)),!1;case 22:return n.flags|=65536,i===Rc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),sf(t,i,a)),!1}throw Error(ne(435,n.tag))}return sf(t,i,a),Fc(),!1}if(it)return e=Wn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==cd&&(t=Error(ne(422),{cause:i}),Co($n(t,n)))):(i!==cd&&(e=Error(ne(423),{cause:i}),Co($n(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=$n(i,n),a=yd(t.stateNode,i,a),Wu(t,a),Pt!==4&&(Pt=2)),!1;var s=Error(ne(520),{cause:i});if(s=$n(s,n),xo===null?xo=[s]:xo.push(s),Pt!==4&&(Pt=2),e===null)return!0;i=$n(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=yd(n.stateNode,i,t),Wu(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Oa===null||!Oa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Fv(a),zv(a,t,n,i),Wu(n,a),!1}n=n.return}while(n!==null);return!1}var vp=Error(ne(461)),Xt=!1;function nn(t,e,n,i){e.child=t===null?J_(e,null,n,i):hs(e,t.child,n,i)}function $m(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return ds(e),i=rp(t,e,n,r,s,a),o=op(),t!==null&&!Xt?(lp(t,e,a),aa(t,e,a)):(it&&o&&Jh(e),e.flags|=1,nn(t,e,i,a),e.child)}function eg(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!Qh(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,Bv(t,e,s,i,a)):(t=ec(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!xp(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ao,n(r,i)&&t.ref===e.ref)return aa(t,e,a)}return e.flags|=1,t=Ki(s,i),t.ref=e.ref,t.return=e,e.child=t}function Bv(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(Ao(s,i)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=i=s,xp(t,a))t.flags&131072&&(Xt=!0);else return e.lanes=t.lanes,aa(t,e,a)}return Ed(t,e,n,i,a)}function Hv(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return tg(t,e,s,n,i)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(e,s!==null?s.cachePool:null),s!==null?km(e,s):gd(),tv(e);else return i=e.lanes=536870912,tg(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(tc(e,s.cachePool),km(e,s),Sa(),e.memoizedState=null):(t!==null&&tc(e,null),gd(),Sa());return nn(t,e,a,n),e.child}function io(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function tg(t,e,n,i,a){var s=tp();return s=s===null?null:{parent:kt._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&tc(e,null),gd(),tv(e),t!==null&&Lr(t,e,i,!0),e.childLanes=a,null}function ac(t,e){return e=Uc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function ng(t,e,n){return hs(e,t.child,null,n),t=ac(e,e.pendingProps),t.flags|=2,Fn(e),e.memoizedState=null,t}function Py(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(it){if(i.mode==="hidden")return t=ac(e,i),e.lanes=536870912,io(null,t);if(_d(e),(t=At)?(t=Lx(t,ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Mi,overflow:yi}:null,retryLane:536870912,hydrationErrors:null},n=W_(t),n.return=e,e.child=n,sn=e,At=null)):t=null,t===null)throw Ga(e);return e.lanes=536870912,null}return ac(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(_d(e),a)if(e.flags&256)e.flags&=-257,e=ng(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(ne(558));else if(Xt||Lr(t,e,n,!1),a=(n&t.childLanes)!==0,Xt||a){if(i=Mt,i!==null&&(r=__(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,bs(t,r),Dn(i,t,r),vp;Fc(),e=ng(t,e,n)}else t=s.treeContext,At=ii(r.nextSibling),sn=e,it=!0,Na=null,ei=!1,t!==null&&q_(e,t),e=ac(e,i),e.flags|=4096;return e}return t=Ki(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function sc(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ne(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Ed(t,e,n,i,a){return ds(e),n=rp(t,e,n,i,void 0,a),i=op(),t!==null&&!Xt?(lp(t,e,a),aa(t,e,a)):(it&&i&&Jh(e),e.flags|=1,nn(t,e,n,a),e.child)}function ig(t,e,n,i,a,s){return ds(e),e.updateQueue=null,n=iv(e,i,n,a),nv(t),i=op(),t!==null&&!Xt?(lp(t,e,s),aa(t,e,s)):(it&&i&&Jh(e),e.flags|=1,nn(t,e,n,s),e.child)}function ag(t,e,n,i,a){if(ds(e),e.stateNode===null){var s=er,r=n.contextType;typeof r=="object"&&r!==null&&(s=rn(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Md,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},ip(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?rn(r):er,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(qu(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Md.enqueueReplaceState(s,s.state,null),mo(e,i,s,a),po(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=ms(n,o);s.props=l;var c=s.context,d=n.contextType;r=er,typeof d=="object"&&d!==null&&(r=rn(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&Qm(e,s,i,r),ga=!1;var u=e.memoizedState;s.state=u,mo(e,i,s,a),po(),c=e.memoizedState,o||u!==c||ga?(typeof p=="function"&&(qu(e,n,p,i),c=e.memoizedState),(l=ga||Km(e,n,l,i,u,c,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,pd(t,e),r=e.memoizedProps,d=ms(n,r),s.props=d,p=e.pendingProps,u=s.context,c=n.contextType,l=er,typeof c=="object"&&c!==null&&(l=rn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||u!==l)&&Qm(e,s,i,l),ga=!1,u=e.memoizedState,s.state=u,mo(e,i,s,a),po();var h=e.memoizedState;r!==p||u!==h||ga||t!==null&&t.dependencies!==null&&Ac(t.dependencies)?(typeof o=="function"&&(qu(e,n,o,i),h=e.memoizedState),(d=ga||Km(e,n,d,i,u,h,l)||t!==null&&t.dependencies!==null&&Ac(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),s.props=i,s.state=h,s.context=l,i=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,sc(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=hs(e,t.child,null,a),e.child=hs(e,null,n,a)):nn(t,e,n,a),e.memoizedState=s.state,t=e.child):t=aa(t,e,a),t}function sg(t,e,n,i){return fs(),e.flags|=256,nn(t,e,n,i),e.child}var Yu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zu(t){return{baseLanes:t,cachePool:Z_()}}function Ku(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Bn),t}function Gv(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(It.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(it){if(a?xa(e):Sa(),(t=At)?(t=Lx(t,ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Mi,overflow:yi}:null,retryLane:536870912,hydrationErrors:null},n=W_(t),n.return=e,e.child=n,sn=e,At=null)):t=null,t===null)throw Ga(e);return Fd(t)?e.lanes=32:e.lanes=536870912,null}var o=i.children;return i=i.fallback,a?(Sa(),a=e.mode,o=Uc({mode:"hidden",children:o},a),i=os(i,a,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,i=e.child,i.memoizedState=Zu(n),i.childLanes=Ku(t,r,n),e.memoizedState=Yu,io(null,i)):(xa(e),bd(e,o))}var l=t.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(xa(e),e.flags&=-257,e=Qu(t,e,n)):e.memoizedState!==null?(Sa(),e.child=t.child,e.flags|=128,e=null):(Sa(),o=i.fallback,a=e.mode,i=Uc({mode:"visible",children:i.children},a),o=os(o,a,n,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,hs(e,t.child,null,n),i=e.child,i.memoizedState=Zu(n),i.childLanes=Ku(t,r,n),e.memoizedState=Yu,e=io(null,i));else if(xa(e),Fd(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ne(419)),i.stack="",i.digest=r,Co({value:i,source:null,stack:null}),e=Qu(t,e,n)}else if(Xt||Lr(t,e,n,!1),r=(n&t.childLanes)!==0,Xt||r){if(r=Mt,r!==null&&(i=__(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,bs(t,i),Dn(r,t,i),vp;Id(o)||Fc(),e=Qu(t,e,n)}else Id(o)?(e.flags|=192,e.child=t.child,e=null):(t=l.treeContext,At=ii(o.nextSibling),sn=e,it=!0,Na=null,ei=!1,t!==null&&q_(e,t),e=bd(e,i.children),e.flags|=4096);return e}return a?(Sa(),o=i.fallback,a=e.mode,l=t.child,c=l.sibling,i=Ki(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Ki(c,o):(o=os(o,a,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,io(null,i),i=e.child,o=t.child.memoizedState,o===null?o=Zu(n):(a=o.cachePool,a!==null?(l=kt._currentValue,a=a.parent!==l?{parent:l,pool:l}:a):a=Z_(),o={baseLanes:o.baseLanes|n,cachePool:a}),i.memoizedState=o,i.childLanes=Ku(t,r,n),e.memoizedState=Yu,io(t.child,i)):(xa(e),n=t.child,t=n.sibling,n=Ki(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function bd(t,e){return e=Uc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Uc(t,e){return t=zn(22,t,null,e),t.lanes=0,t}function Qu(t,e,n){return hs(e,t.child,null,n),t=bd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function rg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),fd(t.return,e,n)}function Ju(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Vv(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=It.current,o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,bt(It,r),nn(t,e,i,n),i=it?Ro:0,!o&&t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rg(t,n,e);else if(t.tag===19)rg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&wc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),Ju(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&wc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}Ju(e,!0,n,null,s,i);break;case"together":Ju(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function aa(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ka|=e.lanes,!(n&e.childLanes))if(t!==null){if(Lr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(ne(153));if(e.child!==null){for(t=e.child,n=Ki(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ki(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function xp(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&Ac(t)))}function Iy(t,e,n){switch(e.tag){case 3:xc(e,e.stateNode.containerInfo),va(e,kt,t.memoizedState.cache),fs();break;case 27:case 5:Jf(e);break;case 4:xc(e,e.stateNode.containerInfo);break;case 10:va(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,_d(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(xa(e),e.flags|=128,null):n&e.child.childLanes?Gv(t,e,n):(xa(e),t=aa(t,e,n),t!==null?t.sibling:null);xa(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Lr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return Vv(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),bt(It,It.current),i)break;return null;case 22:return e.lanes=0,Hv(t,e,n,e.pendingProps);case 24:va(e,kt,t.memoizedState.cache)}return aa(t,e,n)}function kv(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!xp(t,n)&&!(e.flags&128))return Xt=!1,Iy(t,e,n);Xt=!!(t.flags&131072)}else Xt=!1,it&&e.flags&1048576&&j_(e,Ro,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=is(e.elementType),e.type=t,typeof t=="function")Qh(t)?(i=ms(t,i),e.tag=1,e=ag(null,e,t,i,n)):(e.tag=0,e=Ed(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Fh){e.tag=11,e=$m(null,e,t,i,n);break e}else if(a===zh){e.tag=14,e=eg(null,e,t,i,n);break e}}throw e=Kf(t)||t,Error(ne(306,e,""))}}return e;case 0:return Ed(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=ms(i,e.pendingProps),ag(t,e,i,a,n);case 3:e:{if(xc(e,e.stateNode.containerInfo),t===null)throw Error(ne(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,pd(t,e),mo(e,i,null,n);var r=e.memoizedState;if(i=r.cache,va(e,kt,i),i!==s.cache&&dd(e,[kt],n,!0),po(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=sg(t,e,i,n);break e}else if(i!==a){a=$n(Error(ne(424)),e),Co(a),e=sg(t,e,i,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(At=ii(t.firstChild),sn=e,it=!0,Na=null,ei=!0,n=J_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(fs(),i===a){e=aa(t,e,n);break e}nn(t,e,i,n)}e=e.child}return e;case 26:return sc(t,e),t===null?(n=Ag(e.type,null,e.pendingProps,null))?e.memoizedState=n:it||(n=e.type,t=e.pendingProps,i=Gc(Da.current).createElement(n),i[an]=e,i[Ln]=t,ln(i,n,t),$t(i),e.stateNode=i):e.memoizedState=Ag(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Jf(e),t===null&&it&&(i=e.stateNode=Ux(e.type,e.pendingProps,Da.current),sn=e,ei=!0,a=At,ja(e.type)?(zd=a,At=ii(i.firstChild)):At=a),nn(t,e,e.pendingProps.children,n),sc(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&it&&((a=i=At)&&(i=dE(i,e.type,e.pendingProps,ei),i!==null?(e.stateNode=i,sn=e,At=ii(i.firstChild),ei=!1,a=!0):a=!1),a||Ga(e)),Jf(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,Od(a,s)?i=null:r!==null&&Od(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=rp(t,e,Ry,null,null,n),Oo._currentValue=a),sc(t,e),nn(t,e,i,n),e.child;case 6:return t===null&&it&&((t=n=At)&&(n=hE(n,e.pendingProps,ei),n!==null?(e.stateNode=n,sn=e,At=null,t=!0):t=!1),t||Ga(e)),null;case 13:return Gv(t,e,n);case 4:return xc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=hs(e,null,i,n):nn(t,e,i,n),e.child;case 11:return $m(t,e,e.type,e.pendingProps,n);case 7:return nn(t,e,e.pendingProps,n),e.child;case 8:return nn(t,e,e.pendingProps.children,n),e.child;case 12:return nn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,va(e,e.type,i.value),nn(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,ds(e),a=rn(a),i=i(a),e.flags|=1,nn(t,e,i,n),e.child;case 14:return eg(t,e,e.type,e.pendingProps,n);case 15:return Bv(t,e,e.type,e.pendingProps,n);case 19:return Vv(t,e,n);case 31:return Py(t,e,n);case 22:return Hv(t,e,n,e.pendingProps);case 24:return ds(e),i=rn(kt),t===null?(a=tp(),a===null&&(a=Mt,s=ep(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},ip(e),va(e,kt,a)):(t.lanes&n&&(pd(t,e),mo(e,null,null,n),po()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),va(e,kt,i)):(i=s.cache,va(e,kt,i),i!==a.cache&&dd(e,[kt],n,!0))),nn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(ne(156,e.tag))}function Oi(t){t.flags|=4}function $u(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(hx())t.flags|=8192;else throw cs=Rc,np}else t.flags&=-16777217}function og(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!Ix(e))if(hx())t.flags|=8192;else throw cs=Rc,np}function gl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?p_():536870912,t.lanes|=e,Sr|=e)}function Wr(t,e){if(!it)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Tt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Fy(t,e,n){var i=e.pendingProps;switch($h(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(e),null;case 1:return Tt(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Qi(kt),pr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Rs(e)?Oi(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Xu())),Tt(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Oi(e),s!==null?(Tt(e),og(e,s)):(Tt(e),$u(e,a,null,i,n))):s?s!==t.memoizedState?(Oi(e),Tt(e),og(e,s)):(Tt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Oi(e),Tt(e),$u(e,a,t,i,n)),null;case 27:if(Sc(e),n=Da.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return Tt(e),null}t=Ai.current,Rs(e)?Im(e):(t=Ux(a,i,n),e.stateNode=t,Oi(e))}return Tt(e),null;case 5:if(Sc(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(!i){if(e.stateNode===null)throw Error(ne(166));return Tt(e),null}if(s=Ai.current,Rs(e))Im(e);else{var r=Gc(Da.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[an]=e,s[Ln]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(ln(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Oi(e)}}return Tt(e),$u(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ne(166));if(t=Da.current,Rs(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=sn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[an]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||wx(t.nodeValue,n)),t||Ga(e,!0)}else t=Gc(t).createTextNode(i),t[an]=e,e.stateNode=t}return Tt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Rs(e),n!==null){if(t===null){if(!i)throw Error(ne(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ne(557));t[an]=e}else fs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tt(e),t=!1}else n=Xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Fn(e),e):(Fn(e),null);if(e.flags&128)throw Error(ne(558))}return Tt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Rs(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(ne(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ne(317));a[an]=e}else fs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tt(e),a=!1}else a=Xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(Fn(e),e):(Fn(e),null)}return Fn(e),e.flags&128?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),gl(e,e.updateQueue),Tt(e),null);case 4:return pr(),t===null&&Ap(e.stateNode.containerInfo),Tt(e),null;case 10:return Qi(e.type),Tt(e),null;case 19:if(en(It),i=e.memoizedState,i===null)return Tt(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)Wr(i,!1);else{if(Pt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=wc(t),s!==null){for(e.flags|=128,Wr(i,!1),t=s.updateQueue,e.updateQueue=t,gl(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)X_(n,t),n=n.sibling;return bt(It,It.current&1|2),it&&ki(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&Hn()>Pc&&(e.flags|=128,a=!0,Wr(i,!1),e.lanes=4194304)}else{if(!a)if(t=wc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,gl(e,t),Wr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!it)return Tt(e),null}else 2*Hn()-i.renderingStartTime>Pc&&n!==536870912&&(e.flags|=128,a=!0,Wr(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Hn(),t.sibling=null,n=It.current,bt(It,a?n&1|2:n&1),it&&ki(e,i.treeForkCount),t):(Tt(e),null);case 22:case 23:return Fn(e),ap(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(Tt(e),e.subtreeFlags&6&&(e.flags|=8192)):Tt(e),n=e.updateQueue,n!==null&&gl(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&en(ls),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Qi(kt),Tt(e),null;case 25:return null;case 30:return null}throw Error(ne(156,e.tag))}function zy(t,e){switch($h(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Qi(kt),pr(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Sc(e),null;case 31:if(e.memoizedState!==null){if(Fn(e),e.alternate===null)throw Error(ne(340));fs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Fn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ne(340));fs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return en(It),null;case 4:return pr(),null;case 10:return Qi(e.type),null;case 22:case 23:return Fn(e),ap(),t!==null&&en(ls),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Qi(kt),null;case 25:return null;default:return null}}function Xv(t,e){switch($h(e),e.tag){case 3:Qi(kt),pr();break;case 26:case 27:case 5:Sc(e);break;case 4:pr();break;case 31:e.memoizedState!==null&&Fn(e);break;case 13:Fn(e);break;case 19:en(It);break;case 10:Qi(e.type);break;case 22:case 23:Fn(e),ap(),t!==null&&en(ls);break;case 24:Qi(kt)}}function Zo(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){gt(e,e.return,o)}}function Va(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=e;var l=n,c=o;try{c()}catch(d){gt(a,l,d)}}}i=i.next}while(i!==s)}}catch(d){gt(e,e.return,d)}}function Wv(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{ev(e,n)}catch(i){gt(t,t.return,i)}}}function jv(t,e,n){n.props=ms(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){gt(t,e,i)}}function _o(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){gt(t,e,a)}}function Ei(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){gt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){gt(t,e,a)}else n.current=null}function qv(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){gt(t,t.return,a)}}function ef(t,e,n){try{var i=t.stateNode;rE(i,t.type,n,e),i[Ln]=e}catch(a){gt(t,t.return,a)}}function Yv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Yv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Td(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=qi));else if(i!==4&&(i===27&&ja(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Td(t,e,n),t=t.sibling;t!==null;)Td(t,e,n),t=t.sibling}function Oc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&ja(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Oc(t,e,n),t=t.sibling;t!==null;)Oc(t,e,n),t=t.sibling}function Zv(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);ln(e,i,n),e[an]=t,e[Ln]=n}catch(s){gt(t,t.return,s)}}var Xi=!1,Vt=!1,nf=!1,lg=typeof WeakSet=="function"?WeakSet:Set,Jt=null;function By(t,e){if(t=t.containerInfo,Ld=Wc,t=I_(t),Yh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,o=-1,l=-1,c=0,d=0,p=t,u=null;t:for(;;){for(var h;p!==n||a!==0&&p.nodeType!==3||(o=r+a),p!==s||i!==0&&p.nodeType!==3||(l=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)u=p,p=h;for(;;){if(p===t)break t;if(u===n&&++c===a&&(o=r),u===s&&++d===i&&(l=r),(h=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ud={focusedElem:t,selectionRange:n},Wc=!1,Jt=e;Jt!==null;)if(e=Jt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Jt=t;else for(;Jt!==null;){switch(e=Jt,s=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=ms(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(S){gt(n,n.return,S)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Pd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Pd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(ne(163))}if(t=e.sibling,t!==null){t.return=e.return,Jt=t;break}Jt=e.return}}function Kv(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ii(t,n),i&4&&Zo(5,n);break;case 1:if(Ii(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){gt(n,n.return,r)}else{var a=ms(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){gt(n,n.return,r)}}i&64&&Wv(n),i&512&&_o(n,n.return);break;case 3:if(Ii(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{ev(t,e)}catch(r){gt(n,n.return,r)}}break;case 27:e===null&&i&4&&Zv(n);case 26:case 5:Ii(t,n),e===null&&i&4&&qv(n),i&512&&_o(n,n.return);break;case 12:Ii(t,n);break;case 31:Ii(t,n),i&4&&$v(t,n);break;case 13:Ii(t,n),i&4&&ex(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=Yy.bind(null,n),pE(t,n))));break;case 22:if(i=n.memoizedState!==null||Xi,!i){e=e!==null&&e.memoizedState!==null||Vt,a=Xi;var s=Vt;Xi=i,(Vt=e)&&!s?Vi(t,n,(n.subtreeFlags&8772)!==0):Ii(t,n),Xi=a,Vt=s}break;case 30:break;default:Ii(t,n)}}function Qv(t){var e=t.alternate;e!==null&&(t.alternate=null,Qv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Vh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Dt=null,Rn=!1;function Pi(t,e,n){for(n=n.child;n!==null;)Jv(t,e,n),n=n.sibling}function Jv(t,e,n){if(Gn&&typeof Gn.onCommitFiberUnmount=="function")try{Gn.onCommitFiberUnmount(Vo,n)}catch{}switch(n.tag){case 26:Vt||Ei(n,e),Pi(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Vt||Ei(n,e);var i=Dt,a=Rn;ja(n.type)&&(Dt=n.stateNode,Rn=!1),Pi(t,e,n),Mo(n.stateNode),Dt=i,Rn=a;break;case 5:Vt||Ei(n,e);case 6:if(i=Dt,a=Rn,Dt=null,Pi(t,e,n),Dt=i,Rn=a,Dt!==null)if(Rn)try{(Dt.nodeType===9?Dt.body:Dt.nodeName==="HTML"?Dt.ownerDocument.body:Dt).removeChild(n.stateNode)}catch(s){gt(n,e,s)}else try{Dt.removeChild(n.stateNode)}catch(s){gt(n,e,s)}break;case 18:Dt!==null&&(Rn?(t=Dt,Mg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),br(t)):Mg(Dt,n.stateNode));break;case 4:i=Dt,a=Rn,Dt=n.stateNode.containerInfo,Rn=!0,Pi(t,e,n),Dt=i,Rn=a;break;case 0:case 11:case 14:case 15:Va(2,n,e),Vt||Va(4,n,e),Pi(t,e,n);break;case 1:Vt||(Ei(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&jv(n,e,i)),Pi(t,e,n);break;case 21:Pi(t,e,n);break;case 22:Vt=(i=Vt)||n.memoizedState!==null,Pi(t,e,n),Vt=i;break;default:Pi(t,e,n)}}function $v(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{br(t)}catch(n){gt(e,e.return,n)}}}function ex(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{br(t)}catch(n){gt(e,e.return,n)}}function Hy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new lg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new lg),e;default:throw Error(ne(435,t.tag))}}function _l(t,e){var n=Hy(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=Zy.bind(null,t,i);i.then(a,a)}})}function Tn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(ja(o.type)){Dt=o.stateNode,Rn=!1;break e}break;case 5:Dt=o.stateNode,Rn=!1;break e;case 3:case 4:Dt=o.stateNode.containerInfo,Rn=!0;break e}o=o.return}if(Dt===null)throw Error(ne(160));Jv(s,r,a),Dt=null,Rn=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)tx(e,t),e=e.sibling}var ui=null;function tx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Tn(e,t),An(t),i&4&&(Va(3,t,t.return),Zo(3,t),Va(5,t,t.return));break;case 1:Tn(e,t),An(t),i&512&&(Vt||n===null||Ei(n,n.return)),i&64&&Xi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=ui;if(Tn(e,t),An(t),i&512&&(Vt||n===null||Ei(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[Wo]||s[an]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),ln(s,i,n),s[an]=t,$t(s),i=s;break e;case"link":var r=Cg("link","href",a).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}s=a.createElement(i),ln(s,i,n),a.head.appendChild(s);break;case"meta":if(r=Cg("meta","content",a).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}s=a.createElement(i),ln(s,i,n),a.head.appendChild(s);break;default:throw Error(ne(468,i))}s[an]=t,$t(s),i=s}t.stateNode=i}else wg(a,t.type,t.stateNode);else t.stateNode=Rg(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?wg(a,t.type,t.stateNode):Rg(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&ef(t,t.memoizedProps,n.memoizedProps)}break;case 27:Tn(e,t),An(t),i&512&&(Vt||n===null||Ei(n,n.return)),n!==null&&i&4&&ef(t,t.memoizedProps,n.memoizedProps);break;case 5:if(Tn(e,t),An(t),i&512&&(Vt||n===null||Ei(n,n.return)),t.flags&32){a=t.stateNode;try{gr(a,"")}catch(x){gt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,ef(t,a,n!==null?n.memoizedProps:a)),i&1024&&(nf=!0);break;case 6:if(Tn(e,t),An(t),i&4){if(t.stateNode===null)throw Error(ne(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){gt(t,t.return,x)}}break;case 3:if(lc=null,a=ui,ui=Vc(e.containerInfo),Tn(e,t),ui=a,An(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{br(e.containerInfo)}catch(x){gt(t,t.return,x)}nf&&(nf=!1,nx(t));break;case 4:i=ui,ui=Vc(t.stateNode.containerInfo),Tn(e,t),An(t),ui=i;break;case 12:Tn(e,t),An(t);break;case 31:Tn(e,t),An(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_l(t,i)));break;case 13:Tn(e,t),An(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(xu=Hn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_l(t,i)));break;case 22:a=t.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Xi,d=Vt;if(Xi=c||a,Vt=d||l,Tn(e,t),Vt=d,Xi=c,An(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||l||Xi||Vt||as(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){l=n=e;try{if(s=l.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,u=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(x){gt(l,l.return,x)}}}else if(e.tag===6){if(n===null){l=e;try{l.stateNode.nodeValue=a?"":l.memoizedProps}catch(x){gt(l,l.return,x)}}}else if(e.tag===18){if(n===null){l=e;try{var h=l.stateNode;a?yg(h,!0):yg(l.stateNode,!1)}catch(x){gt(l,l.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,_l(t,n))));break;case 19:Tn(e,t),An(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,_l(t,i)));break;case 30:break;case 21:break;default:Tn(e,t),An(t)}}function An(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(Yv(i)){n=i;break}i=i.return}if(n==null)throw Error(ne(160));switch(n.tag){case 27:var a=n.stateNode,s=tf(t);Oc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(gr(r,""),n.flags&=-33);var o=tf(t);Oc(t,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=tf(t);Td(t,c,l);break;default:throw Error(ne(161))}}catch(d){gt(t,t.return,d)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function nx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;nx(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ii(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Kv(t,e.alternate,e),e=e.sibling}function as(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Va(4,e,e.return),as(e);break;case 1:Ei(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&jv(e,e.return,n),as(e);break;case 27:Mo(e.stateNode);case 26:case 5:Ei(e,e.return),as(e);break;case 22:e.memoizedState===null&&as(e);break;case 30:as(e);break;default:as(e)}t=t.sibling}}function Vi(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Vi(a,s,n),Zo(4,s);break;case 1:if(Vi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){gt(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var o=i.stateNode;try{var l=a.shared.hiddenCallbacks;if(l!==null)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)$_(l[a],o)}catch(c){gt(i,i.return,c)}}n&&r&64&&Wv(s),_o(s,s.return);break;case 27:Zv(s);case 26:case 5:Vi(a,s,n),n&&i===null&&r&4&&qv(s),_o(s,s.return);break;case 12:Vi(a,s,n);break;case 31:Vi(a,s,n),n&&r&4&&$v(a,s);break;case 13:Vi(a,s,n),n&&r&4&&ex(a,s);break;case 22:s.memoizedState===null&&Vi(a,s,n),_o(s,s.return);break;case 30:break;default:Vi(a,s,n)}e=e.sibling}}function Sp(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&qo(n))}function Mp(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&qo(t))}function ri(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ix(t,e,n,i),e=e.sibling}function ix(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:ri(t,e,n,i),a&2048&&Zo(9,e);break;case 1:ri(t,e,n,i);break;case 3:ri(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&qo(t)));break;case 12:if(a&2048){ri(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){gt(e,e.return,l)}}else ri(t,e,n,i);break;case 31:ri(t,e,n,i);break;case 13:ri(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?ri(t,e,n,i):vo(t,e):s._visibility&2?ri(t,e,n,i):(s._visibility|=2,ks(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&Sp(r,e);break;case 24:ri(t,e,n,i),a&2048&&Mp(e.alternate,e);break;default:ri(t,e,n,i)}}function ks(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ks(s,r,o,l,a),Zo(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?ks(s,r,o,l,a):vo(s,r):(d._visibility|=2,ks(s,r,o,l,a)),a&&c&2048&&Sp(r.alternate,r);break;case 24:ks(s,r,o,l,a),a&&c&2048&&Mp(r.alternate,r);break;default:ks(s,r,o,l,a)}e=e.sibling}}function vo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:vo(n,i),a&2048&&Sp(i.alternate,i);break;case 24:vo(n,i),a&2048&&Mp(i.alternate,i);break;default:vo(n,i)}e=e.sibling}}var ao=8192;function Cs(t,e,n){if(t.subtreeFlags&ao)for(t=t.child;t!==null;)ax(t,e,n),t=t.sibling}function ax(t,e,n){switch(t.tag){case 26:Cs(t,e,n),t.flags&ao&&t.memoizedState!==null&&AE(n,ui,t.memoizedState,t.memoizedProps);break;case 5:Cs(t,e,n);break;case 3:case 4:var i=ui;ui=Vc(t.stateNode.containerInfo),Cs(t,e,n),ui=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=ao,ao=16777216,Cs(t,e,n),ao=i):Cs(t,e,n));break;default:Cs(t,e,n)}}function sx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function jr(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Jt=i,ox(i,t)}sx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rx(t),t=t.sibling}function rx(t){switch(t.tag){case 0:case 11:case 15:jr(t),t.flags&2048&&Va(9,t,t.return);break;case 3:jr(t);break;case 12:jr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,rc(t)):jr(t);break;default:jr(t)}}function rc(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Jt=i,ox(i,t)}sx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Va(8,e,e.return),rc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,rc(e));break;default:rc(e)}t=t.sibling}}function ox(t,e){for(;Jt!==null;){var n=Jt;switch(n.tag){case 0:case 11:case 15:Va(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:qo(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Jt=i;else e:for(n=t;Jt!==null;){i=Jt;var a=i.sibling,s=i.return;if(Qv(i),i===n){Jt=null;break e}if(a!==null){a.return=s,Jt=a;break e}Jt=s}}}var Gy={getCacheForType:function(t){var e=rn(kt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return rn(kt).controller.signal}},Vy=typeof WeakMap=="function"?WeakMap:Map,ut=0,Mt=null,Qe=null,et=0,mt=0,In=null,Ta=!1,Or=!1,yp=!1,sa=0,Pt=0,ka=0,us=0,Ep=0,Bn=0,Sr=0,xo=null,Cn=null,Ad=!1,xu=0,lx=0,Pc=1/0,Ic=null,Oa=null,Wt=0,Pa=null,Mr=null,Ji=0,Rd=0,Cd=null,cx=null,So=0,wd=null;function kn(){return ut&2&&et!==0?et&-et:Be.T!==null?Tp():v_()}function ux(){if(Bn===0)if(!(et&536870912)||it){var t=cl;cl<<=1,!(cl&3932160)&&(cl=262144),Bn=t}else Bn=536870912;return t=Wn.current,t!==null&&(t.flags|=32),Bn}function Dn(t,e,n){(t===Mt&&(mt===2||mt===9)||t.cancelPendingCommit!==null)&&(yr(t,0),Aa(t,et,Bn,!1)),Xo(t,n),(!(ut&2)||t!==Mt)&&(t===Mt&&(!(ut&2)&&(us|=n),Pt===4&&Aa(t,et,Bn,!1)),Ni(t))}function fx(t,e,n){if(ut&6)throw Error(ne(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||ko(t,e),a=i?Wy(t,e):af(t,e,!0),s=i;do{if(a===0){Or&&!i&&Aa(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!ky(n)){a=af(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;a=xo;var l=o.current.memoizedState.isDehydrated;if(l&&(yr(o,r).flags|=256),r=af(o,r,!1),r!==2){if(yp&&!l){o.errorRecoveryDisabledLanes|=s,us|=s,a=4;break e}s=Cn,Cn=a,s!==null&&(Cn===null?Cn=s:Cn.push.apply(Cn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){yr(t,0),Aa(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(ne(345));case 4:if((e&4194048)!==e)break;case 6:Aa(i,e,Bn,!Ta);break e;case 2:Cn=null;break;case 3:case 5:break;default:throw Error(ne(329))}if((e&62914560)===e&&(a=xu+300-Hn(),10<a)){if(Aa(i,e,Bn,!Ta),lu(i,0,!0)!==0)break e;Ji=e,i.timeoutHandle=Nx(cg.bind(null,i,n,Cn,Ic,Ad,e,Bn,us,Sr,Ta,s,"Throttled",-0,0),a);break e}cg(i,n,Cn,Ic,Ad,e,Bn,us,Sr,Ta,s,null,-0,0)}}break}while(!0);Ni(t)}function cg(t,e,n,i,a,s,r,o,l,c,d,p,u,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ax(e,s,p);var x=(s&62914560)===s?xu-Hn():(s&4194048)===s?lx-Hn():0;if(x=RE(p,x),x!==null){Ji=s,t.cancelPendingCommit=x(fg.bind(null,t,e,s,n,i,a,r,o,l,d,p,null,u,h)),Aa(t,s,r,!c);return}}fg(t,e,s,n,i,a,r,o,l)}function ky(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!Xn(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Aa(t,e,n,i){e&=~Ep,e&=~us,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-Vn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&m_(t,n,e)}function Su(){return ut&6?!0:(Ko(0),!1)}function bp(){if(Qe!==null){if(mt===0)var t=Qe.return;else t=Qe,Yi=Ts=null,cp(t),lr=null,wo=0,t=Qe;for(;t!==null;)Xv(t.alternate,t),t=t.return;Qe=null}}function yr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,cE(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ji=0,bp(),Mt=t,Qe=n=Ki(t.current,null),et=e,mt=0,In=null,Ta=!1,Or=ko(t,e),yp=!1,Sr=Bn=Ep=us=ka=Pt=0,Cn=xo=null,Ad=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-Vn(i),s=1<<a;e|=t[a],i&=~s}return sa=e,du(),n}function dx(t,e){Xe=null,Be.H=No,e===Ur||e===pu?(e=Gm(),mt=3):e===np?(e=Gm(),mt=4):mt=e===vp?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,In=e,Qe===null&&(Pt=1,Lc(t,$n(e,t.current)))}function hx(){var t=Wn.current;return t===null?!0:(et&4194048)===et?ni===null:(et&62914560)===et||et&536870912?t===ni:!1}function px(){var t=Be.H;return Be.H=No,t===null?No:t}function mx(){var t=Be.A;return Be.A=Gy,t}function Fc(){Pt=4,Ta||(et&4194048)!==et&&Wn.current!==null||(Or=!0),!(ka&134217727)&&!(us&134217727)||Mt===null||Aa(Mt,et,Bn,!1)}function af(t,e,n){var i=ut;ut|=2;var a=px(),s=mx();(Mt!==t||et!==e)&&(Ic=null,yr(t,e)),e=!1;var r=Pt;e:do try{if(mt!==0&&Qe!==null){var o=Qe,l=In;switch(mt){case 8:bp(),r=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(e=!0);var c=mt;if(mt=0,In=null,ir(t,o,l,c),n&&Or){r=0;break e}break;default:c=mt,mt=0,In=null,ir(t,o,l,c)}}Xy(),r=Pt;break}catch(d){dx(t,d)}while(!0);return e&&t.shellSuspendCounter++,Yi=Ts=null,ut=i,Be.H=a,Be.A=s,Qe===null&&(Mt=null,et=0,du()),r}function Xy(){for(;Qe!==null;)gx(Qe)}function Wy(t,e){var n=ut;ut|=2;var i=px(),a=mx();Mt!==t||et!==e?(Ic=null,Pc=Hn()+500,yr(t,e)):Or=ko(t,e);e:do try{if(mt!==0&&Qe!==null){e=Qe;var s=In;t:switch(mt){case 1:mt=0,In=null,ir(t,e,s,1);break;case 2:case 9:if(Hm(s)){mt=0,In=null,ug(e);break}e=function(){mt!==2&&mt!==9||Mt!==t||(mt=7),Ni(t)},s.then(e,e);break e;case 3:mt=7;break e;case 4:mt=5;break e;case 7:Hm(s)?(mt=0,In=null,ug(e)):(mt=0,In=null,ir(t,e,s,7));break;case 5:var r=null;switch(Qe.tag){case 26:r=Qe.memoizedState;case 5:case 27:var o=Qe;if(r?Ix(r):o.stateNode.complete){mt=0,In=null;var l=o.sibling;if(l!==null)Qe=l;else{var c=o.return;c!==null?(Qe=c,Mu(c)):Qe=null}break t}}mt=0,In=null,ir(t,e,s,5);break;case 6:mt=0,In=null,ir(t,e,s,6);break;case 8:bp(),Pt=6;break e;default:throw Error(ne(462))}}jy();break}catch(d){dx(t,d)}while(!0);return Yi=Ts=null,Be.H=i,Be.A=a,ut=n,Qe!==null?0:(Mt=null,et=0,du(),Pt)}function jy(){for(;Qe!==null&&!mM();)gx(Qe)}function gx(t){var e=kv(t.alternate,t,sa);t.memoizedProps=t.pendingProps,e===null?Mu(t):Qe=e}function ug(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=ig(n,e,e.pendingProps,e.type,void 0,et);break;case 11:e=ig(n,e,e.pendingProps,e.type.render,e.ref,et);break;case 5:cp(e);default:Xv(n,e),e=Qe=X_(e,sa),e=kv(n,e,sa)}t.memoizedProps=t.pendingProps,e===null?Mu(t):Qe=e}function ir(t,e,n,i){Yi=Ts=null,cp(e),lr=null,wo=0;var a=e.return;try{if(Oy(t,a,e,n,et)){Pt=1,Lc(t,$n(n,t.current)),Qe=null;return}}catch(s){if(a!==null)throw Qe=a,s;Pt=1,Lc(t,$n(n,t.current)),Qe=null;return}e.flags&32768?(it||i===1?t=!0:Or||et&536870912?t=!1:(Ta=t=!0,(i===2||i===9||i===3||i===6)&&(i=Wn.current,i!==null&&i.tag===13&&(i.flags|=16384))),_x(e,t)):Mu(e)}function Mu(t){var e=t;do{if(e.flags&32768){_x(e,Ta);return}t=e.return;var n=Fy(e.alternate,e,sa);if(n!==null){Qe=n;return}if(e=e.sibling,e!==null){Qe=e;return}Qe=e=t}while(e!==null);Pt===0&&(Pt=5)}function _x(t,e){do{var n=zy(t.alternate,t);if(n!==null){n.flags&=32767,Qe=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Qe=t;return}Qe=t=n}while(t!==null);Pt=6,Qe=null}function fg(t,e,n,i,a,s,r,o,l){t.cancelPendingCommit=null;do yu();while(Wt!==0);if(ut&6)throw Error(ne(327));if(e!==null){if(e===t.current)throw Error(ne(177));if(s=e.lanes|e.childLanes,s|=Zh,TM(t,n,s,r,o,l),t===Mt&&(Qe=Mt=null,et=0),Mr=e,Pa=t,Ji=n,Rd=s,Cd=a,cx=i,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Ky(Mc,function(){return yx(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=Be.T,Be.T=null,a=ft.p,ft.p=2,r=ut,ut|=4;try{By(t,e,n)}finally{ut=r,ft.p=a,Be.T=i}}Wt=1,vx(),xx(),Sx()}}function vx(){if(Wt===1){Wt=0;var t=Pa,e=Mr,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=Be.T,Be.T=null;var i=ft.p;ft.p=2;var a=ut;ut|=4;try{tx(e,t);var s=Ud,r=I_(t.containerInfo),o=s.focusedElem,l=s.selectionRange;if(r!==o&&o&&o.ownerDocument&&P_(o.ownerDocument.documentElement,o)){if(l!==null&&Yh(o)){var c=l.start,d=l.end;if(d===void 0&&(d=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(d,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var h=u.getSelection(),x=o.textContent.length,S=Math.min(l.start,x),_=l.end===void 0?S:Math.min(l.end,x);!h.extend&&S>_&&(r=_,_=S,S=r);var f=Um(o,S),m=Um(o,_);if(f&&m&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var M=p.createRange();M.setStart(f.node,f.offset),h.removeAllRanges(),S>_?(h.addRange(M),h.extend(m.node,m.offset)):(M.setEnd(m.node,m.offset),h.addRange(M))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Wc=!!Ld,Ud=Ld=null}finally{ut=a,ft.p=i,Be.T=n}}t.current=e,Wt=2}}function xx(){if(Wt===2){Wt=0;var t=Pa,e=Mr,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=Be.T,Be.T=null;var i=ft.p;ft.p=2;var a=ut;ut|=4;try{Kv(t,e.alternate,e)}finally{ut=a,ft.p=i,Be.T=n}}Wt=3}}function Sx(){if(Wt===4||Wt===3){Wt=0,gM();var t=Pa,e=Mr,n=Ji,i=cx;e.subtreeFlags&10256||e.flags&10256?Wt=5:(Wt=0,Mr=Pa=null,Mx(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(Oa=null),Gh(n),e=e.stateNode,Gn&&typeof Gn.onCommitFiberRoot=="function")try{Gn.onCommitFiberRoot(Vo,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Be.T,a=ft.p,ft.p=2,Be.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var o=i[r];s(o.value,{componentStack:o.stack})}}finally{Be.T=e,ft.p=a}}Ji&3&&yu(),Ni(t),a=t.pendingLanes,n&261930&&a&42?t===wd?So++:(So=0,wd=t):So=0,Ko(0)}}function Mx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,qo(e)))}function yu(){return vx(),xx(),Sx(),yx()}function yx(){if(Wt!==5)return!1;var t=Pa,e=Rd;Rd=0;var n=Gh(Ji),i=Be.T,a=ft.p;try{ft.p=32>n?32:n,Be.T=null,n=Cd,Cd=null;var s=Pa,r=Ji;if(Wt=0,Mr=Pa=null,Ji=0,ut&6)throw Error(ne(331));var o=ut;if(ut|=4,rx(s.current),ix(s,s.current,r,n),ut=o,Ko(0,!1),Gn&&typeof Gn.onPostCommitFiberRoot=="function")try{Gn.onPostCommitFiberRoot(Vo,s)}catch{}return!0}finally{ft.p=a,Be.T=i,Mx(t,e)}}function dg(t,e,n){e=$n(n,e),e=yd(t.stateNode,e,2),t=Ua(t,e,2),t!==null&&(Xo(t,2),Ni(t))}function gt(t,e,n){if(t.tag===3)dg(t,t,n);else for(;e!==null;){if(e.tag===3){dg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Oa===null||!Oa.has(i))){t=$n(n,t),n=Fv(2),i=Ua(e,n,2),i!==null&&(zv(n,i,e,t),Xo(i,2),Ni(i));break}}e=e.return}}function sf(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Vy;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(yp=!0,a.add(n),t=qy.bind(null,t,e,n),e.then(t,t))}function qy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Mt===t&&(et&n)===n&&(Pt===4||Pt===3&&(et&62914560)===et&&300>Hn()-xu?!(ut&2)&&yr(t,0):Ep|=n,Sr===et&&(Sr=0)),Ni(t)}function Ex(t,e){e===0&&(e=p_()),t=bs(t,e),t!==null&&(Xo(t,e),Ni(t))}function Yy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Ex(t,n)}function Zy(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(ne(314))}i!==null&&i.delete(e),Ex(t,n)}function Ky(t,e){return Bh(t,e)}var zc=null,Xs=null,Dd=!1,Bc=!1,rf=!1,Ra=0;function Ni(t){t!==Xs&&t.next===null&&(Xs===null?zc=Xs=t:Xs=Xs.next=t),Bc=!0,Dd||(Dd=!0,Jy())}function Ko(t,e){if(!rf&&Bc){rf=!0;do for(var n=!1,i=zc;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-Vn(42|t)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,hg(i,s))}else s=et,s=lu(i,i===Mt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||ko(i,s)||(n=!0,hg(i,s));i=i.next}while(n);rf=!1}}function Qy(){bx()}function bx(){Bc=Dd=!1;var t=0;Ra!==0&&lE()&&(t=Ra);for(var e=Hn(),n=null,i=zc;i!==null;){var a=i.next,s=Tx(i,e);s===0?(i.next=null,n===null?zc=a:n.next=a,a===null&&(Xs=n)):(n=i,(t!==0||s&3)&&(Bc=!0)),i=a}Wt!==0&&Wt!==5||Ko(t),Ra!==0&&(Ra=0)}function Tx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Vn(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=bM(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Mt,n=et,n=lu(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(mt===2||mt===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Uu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||ko(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Uu(i),Gh(n)){case 2:case 8:n=d_;break;case 32:n=Mc;break;case 268435456:n=h_;break;default:n=Mc}return i=Ax.bind(null,t),n=Bh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Uu(i),t.callbackPriority=2,t.callbackNode=null,2}function Ax(t,e){if(Wt!==0&&Wt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(yu()&&t.callbackNode!==n)return null;var i=et;return i=lu(t,t===Mt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(fx(t,i,e),Tx(t,Hn()),t.callbackNode!=null&&t.callbackNode===n?Ax.bind(null,t):null)}function hg(t,e){if(yu())return null;fx(t,e,!0)}function Jy(){uE(function(){ut&6?Bh(f_,Qy):bx()})}function Tp(){if(Ra===0){var t=_r;t===0&&(t=ll,ll<<=1,!(ll&261888)&&(ll=256)),Ra=t}return Ra}function pg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ql(""+t)}function mg(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function $y(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=pg((a[Ln]||null).action),r=i.submitter;r&&(e=(e=r[Ln]||null)?pg(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new cu("action","action",null,i,a);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ra!==0){var l=r?mg(a,r):new FormData(a);Sd(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?mg(a,r):new FormData(a),Sd(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var of=0;of<ld.length;of++){var lf=ld[of],eE=lf.toLowerCase(),tE=lf[0].toUpperCase()+lf.slice(1);gi(eE,"on"+tE)}gi(z_,"onAnimationEnd");gi(B_,"onAnimationIteration");gi(H_,"onAnimationStart");gi("dblclick","onDoubleClick");gi("focusin","onFocus");gi("focusout","onBlur");gi(_y,"onTransitionRun");gi(vy,"onTransitionStart");gi(xy,"onTransitionCancel");gi(G_,"onTransitionEnd");mr("onMouseEnter",["mouseout","mouseover"]);mr("onMouseLeave",["mouseout","mouseover"]);mr("onPointerEnter",["pointerout","pointerover"]);mr("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lo));function Rx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(d){Ec(d)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(d){Ec(d)}a.currentTarget=null,s=l}}}}function Ke(t,e){var n=e[ed];n===void 0&&(n=e[ed]=new Set);var i=t+"__bubble";n.has(i)||(Cx(e,t,2,!1),n.add(i))}function cf(t,e,n){var i=0;e&&(i|=4),Cx(n,t,i,e)}var vl="_reactListening"+Math.random().toString(36).slice(2);function Ap(t){if(!t[vl]){t[vl]=!0,x_.forEach(function(n){n!=="selectionchange"&&(nE.has(n)||cf(n,!1,t),cf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[vl]||(e[vl]=!0,cf("selectionchange",!1,e))}}function Cx(t,e,n,i){switch(Gx(e)){case 2:var a=DE;break;case 8:a=NE;break;default:a=Dp}n=a.bind(null,e,n,t),a=void 0,!sd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function uf(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=Ys(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue e}o=o.parentNode}}i=i.return}R_(function(){var c=s,d=Xh(n),p=[];e:{var u=V_.get(t);if(u!==void 0){var h=cu,x=t;switch(t){case"keypress":if($l(n)===0)break e;case"keydown":case"keyup":h=ZM;break;case"focusin":x="focus",h=zu;break;case"focusout":x="blur",h=zu;break;case"beforeblur":case"afterblur":h=zu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=FM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=JM;break;case z_:case B_:case H_:h=HM;break;case G_:h=ey;break;case"scroll":case"scrollend":h=PM;break;case"wheel":h=ny;break;case"copy":case"cut":case"paste":h=VM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Tm;break;case"toggle":case"beforetoggle":h=ay}var S=(e&4)!==0,_=!S&&(t==="scroll"||t==="scrollend"),f=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,M;m!==null;){var y=m;if(M=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||M===null||f===null||(y=bo(m,f),y!=null&&S.push(Uo(m,y,M))),_)break;m=m.return}0<S.length&&(u=new h(u,x,null,n,d),p.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",u&&n!==ad&&(x=n.relatedTarget||n.fromElement)&&(Ys(x)||x[Dr]))break e;if((h||u)&&(u=d.window===d?d:(u=d.ownerDocument)?u.defaultView||u.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?Ys(x):null,x!==null&&(_=Go(x),S=x.tag,x!==_||S!==5&&S!==27&&S!==6)&&(x=null)):(h=null,x=c),h!==x)){if(S=Em,y="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=Tm,y="onPointerLeave",f="onPointerEnter",m="pointer"),_=h==null?u:no(h),M=x==null?u:no(x),u=new S(y,m+"leave",h,n,d),u.target=_,u.relatedTarget=M,y=null,Ys(d)===c&&(S=new S(f,m+"enter",x,n,d),S.target=M,S.relatedTarget=_,y=S),_=y,h&&x)t:{for(S=iE,f=h,m=x,M=0,y=f;y;y=S(y))M++;y=0;for(var R=m;R;R=S(R))y++;for(;0<M-y;)f=S(f),M--;for(;0<y-M;)m=S(m),y--;for(;M--;){if(f===m||m!==null&&f===m.alternate){S=f;break t}f=S(f),m=S(m)}S=null}else S=null;h!==null&&gg(p,u,h,S,!1),x!==null&&_!==null&&gg(p,_,x,S,!0)}}e:{if(u=c?no(c):window,h=u.nodeName&&u.nodeName.toLowerCase(),h==="select"||h==="input"&&u.type==="file")var A=wm;else if(Cm(u))if(U_)A=py;else{A=dy;var v=fy}else h=u.nodeName,!h||h.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&kh(c.elementType)&&(A=wm):A=hy;if(A&&(A=A(t,c))){L_(p,A,n,d);break e}v&&v(t,u,c),t==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&id(u,"number",u.value)}switch(v=c?no(c):window,t){case"focusin":(Cm(v)||v.contentEditable==="true")&&(Qs=v,rd=c,uo=null);break;case"focusout":uo=rd=Qs=null;break;case"mousedown":od=!0;break;case"contextmenu":case"mouseup":case"dragend":od=!1,Om(p,n,d);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":Om(p,n,d)}var b;if(qh)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Ks?D_(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(w_&&n.locale!=="ko"&&(Ks||w!=="onCompositionStart"?w==="onCompositionEnd"&&Ks&&(b=C_()):(ba=d,Wh="value"in ba?ba.value:ba.textContent,Ks=!0)),v=Hc(c,w),0<v.length&&(w=new bm(w,t,null,n,d),p.push({event:w,listeners:v}),b?w.data=b:(b=N_(n),b!==null&&(w.data=b)))),(b=ry?oy(t,n):ly(t,n))&&(w=Hc(c,"onBeforeInput"),0<w.length&&(v=new bm("onBeforeInput","beforeinput",null,n,d),p.push({event:v,listeners:w}),v.data=b)),$y(p,t,c,n,d)}Rx(p,e)})}function Uo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Hc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=bo(t,n),a!=null&&i.unshift(Uo(t,a,s)),a=bo(t,e),a!=null&&i.push(Uo(t,a,s))),t.tag===3)return i;t=t.return}return[]}function iE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function gg(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=bo(n,s),c!=null&&r.unshift(Uo(n,c,l))):a||(c=bo(n,s),c!=null&&r.push(Uo(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var aE=/\r\n?/g,sE=/\u0000|\uFFFD/g;function _g(t){return(typeof t=="string"?t:""+t).replace(aE,`
`).replace(sE,"")}function wx(t,e){return e=_g(e),_g(t)===e}function _t(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||gr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&gr(t,""+i);break;case"className":fl(t,"class",i);break;case"tabIndex":fl(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":fl(t,n,i);break;case"style":A_(t,i,s);break;case"data":if(e!=="object"){fl(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Ql(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&_t(t,e,"name",a.name,a,null),_t(t,e,"formEncType",a.formEncType,a,null),_t(t,e,"formMethod",a.formMethod,a,null),_t(t,e,"formTarget",a.formTarget,a,null)):(_t(t,e,"encType",a.encType,a,null),_t(t,e,"method",a.method,a,null),_t(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Ql(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=qi);break;case"onScroll":i!=null&&Ke("scroll",t);break;case"onScrollEnd":i!=null&&Ke("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=Ql(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":Ke("beforetoggle",t),Ke("toggle",t),Kl(t,"popover",i);break;case"xlinkActuate":Ui(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ui(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ui(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ui(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ui(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ui(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Kl(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=UM.get(n)||n,Kl(t,n,i))}}function Nd(t,e,n,i,a,s){switch(n){case"style":A_(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ne(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ne(60));t.innerHTML=n}}break;case"children":typeof i=="string"?gr(t,i):(typeof i=="number"||typeof i=="bigint")&&gr(t,""+i);break;case"onScroll":i!=null&&Ke("scroll",t);break;case"onScrollEnd":i!=null&&Ke("scrollend",t);break;case"onClick":i!=null&&(t.onclick=qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!S_.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[Ln]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):Kl(t,n,i)}}}function ln(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ke("error",t),Ke("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:_t(t,e,s,r,n,null)}}a&&_t(t,e,"srcSet",n.srcSet,n,null),i&&_t(t,e,"src",n.src,n,null);return;case"input":Ke("invalid",t);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var d=n[i];if(d!=null)switch(i){case"name":a=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":c=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(ne(137,e));break;default:_t(t,e,i,d,n,null)}}E_(t,s,o,l,c,r,a,!1);return;case"select":Ke("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:_t(t,e,a,o,n,null)}e=s,n=r,t.multiple=!!i,e!=null?sr(t,!!i,e,!1):n!=null&&sr(t,!!i,n,!0);return;case"textarea":Ke("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ne(91));break;default:_t(t,e,r,o,n,null)}T_(t,i,a,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_t(t,e,l,i,n,null)}return;case"dialog":Ke("beforetoggle",t),Ke("toggle",t),Ke("cancel",t),Ke("close",t);break;case"iframe":case"object":Ke("load",t);break;case"video":case"audio":for(i=0;i<Lo.length;i++)Ke(Lo[i],t);break;case"image":Ke("error",t),Ke("load",t);break;case"details":Ke("toggle",t);break;case"embed":case"source":case"link":Ke("error",t),Ke("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ne(137,e));default:_t(t,e,c,i,n,null)}return;default:if(kh(e)){for(d in n)n.hasOwnProperty(d)&&(i=n[d],i!==void 0&&Nd(t,e,d,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&_t(t,e,o,i,n,null))}function rE(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,d=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(h)||_t(t,e,h,null,i,p)}}for(var u in i){var h=i[u];if(p=n[u],i.hasOwnProperty(u)&&(h!=null||p!=null))switch(u){case"type":s=h;break;case"name":a=h;break;case"checked":c=h;break;case"defaultChecked":d=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ne(137,e));break;default:h!==p&&_t(t,e,u,h,i,p)}}nd(t,r,o,l,c,d,s,a);return;case"select":h=r=o=u=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:i.hasOwnProperty(s)||_t(t,e,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":u=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&_t(t,e,a,s,i,l)}e=o,n=r,i=h,u!=null?sr(t,!!n,u,!1):!!i!=!!n&&(e!=null?sr(t,!!n,e,!0):sr(t,!!n,n?[]:"",!1));return;case"textarea":h=u=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_t(t,e,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":u=a;break;case"defaultValue":h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(ne(91));break;default:a!==s&&_t(t,e,r,a,i,s)}b_(t,u,h);return;case"option":for(var x in n)if(u=n[x],n.hasOwnProperty(x)&&u!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:_t(t,e,x,null,i,u)}for(l in i)if(u=i[l],h=n[l],i.hasOwnProperty(l)&&u!==h&&(u!=null||h!=null))switch(l){case"selected":t.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:_t(t,e,l,u,i,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&_t(t,e,S,null,i,u);for(c in i)if(u=i[c],h=n[c],i.hasOwnProperty(c)&&u!==h&&(u!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ne(137,e));break;default:_t(t,e,c,u,i,h)}return;default:if(kh(e)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&Nd(t,e,_,void 0,i,u);for(d in i)u=i[d],h=n[d],!i.hasOwnProperty(d)||u===h||u===void 0&&h===void 0||Nd(t,e,d,u,i,h);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&_t(t,e,f,null,i,u);for(p in i)u=i[p],h=n[p],!i.hasOwnProperty(p)||u===h||u==null&&h==null||_t(t,e,p,u,i,h)}function vg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&vg(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var d=l.transferSize,p=l.initiatorType;d&&vg(p)&&(l=l.responseEnd,r+=d*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ld=null,Ud=null;function Gc(t){return t.nodeType===9?t:t.ownerDocument}function xg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Od(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ff=null;function lE(){var t=window.event;return t&&t.type==="popstate"?t===ff?!1:(ff=t,!0):(ff=null,!1)}var Nx=typeof setTimeout=="function"?setTimeout:void 0,cE=typeof clearTimeout=="function"?clearTimeout:void 0,Sg=typeof Promise=="function"?Promise:void 0,uE=typeof queueMicrotask=="function"?queueMicrotask:typeof Sg<"u"?function(t){return Sg.resolve(null).then(t).catch(fE)}:Nx;function fE(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function Mg(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),br(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Mo(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Mo(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Wo]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&Mo(t.ownerDocument.body);n=a}while(n);br(e)}function yg(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Pd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Pd(n),Vh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function dE(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Wo])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=ii(t.nextSibling),t===null)break}return null}function hE(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ii(t.nextSibling),t===null))return null;return t}function Lx(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ii(t.nextSibling),t===null))return null;return t}function Id(t){return t.data==="$?"||t.data==="$~"}function Fd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pE(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var zd=null;function Eg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return ii(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function bg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Ux(t,e,n){switch(e=Gc(n),t){case"html":if(t=e.documentElement,!t)throw Error(ne(452));return t;case"head":if(t=e.head,!t)throw Error(ne(453));return t;case"body":if(t=e.body,!t)throw Error(ne(454));return t;default:throw Error(ne(451))}}function Mo(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Vh(t)}var ai=new Map,Tg=new Set;function Vc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ra=ft.d;ft.d={f:mE,r:gE,D:_E,C:vE,L:xE,m:SE,X:yE,S:ME,M:EE};function mE(){var t=ra.f(),e=Su();return t||e}function gE(t){var e=Nr(t);e!==null&&e.tag===5&&e.type==="form"?Av(e):ra.r(t)}var Pr=typeof document>"u"?null:document;function Ox(t,e,n){var i=Pr;if(i&&typeof e=="string"&&e){var a=Jn(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Tg.has(a)||(Tg.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),ln(e,"link",t),$t(e),i.head.appendChild(e)))}}function _E(t){ra.D(t),Ox("dns-prefetch",t,null)}function vE(t,e){ra.C(t,e),Ox("preconnect",t,e)}function xE(t,e,n){ra.L(t,e,n);var i=Pr;if(i&&t&&e){var a='link[rel="preload"][as="'+Jn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Jn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Jn(n.imageSizes)+'"]')):a+='[href="'+Jn(t)+'"]';var s=a;switch(e){case"style":s=Er(t);break;case"script":s=Ir(t)}ai.has(s)||(t=Ct({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),ai.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector(Qo(s))||e==="script"&&i.querySelector(Jo(s))||(e=i.createElement("link"),ln(e,"link",t),$t(e),i.head.appendChild(e)))}}function SE(t,e){ra.m(t,e);var n=Pr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+Jn(i)+'"][href="'+Jn(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ir(t)}if(!ai.has(s)&&(t=Ct({rel:"modulepreload",href:t},e),ai.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Jo(s)))return}i=n.createElement("link"),ln(i,"link",t),$t(i),n.head.appendChild(i)}}}function ME(t,e,n){ra.S(t,e,n);var i=Pr;if(i&&t){var a=ar(i).hoistableStyles,s=Er(t);e=e||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Qo(s)))o.loading=5;else{t=Ct({rel:"stylesheet",href:t,"data-precedence":e},n),(n=ai.get(s))&&Rp(t,n);var l=r=i.createElement("link");$t(l),ln(l,"link",t),l._p=new Promise(function(c,d){l.onload=c,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,oc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function yE(t,e){ra.X(t,e);var n=Pr;if(n&&t){var i=ar(n).hoistableScripts,a=Ir(t),s=i.get(a);s||(s=n.querySelector(Jo(a)),s||(t=Ct({src:t,async:!0},e),(e=ai.get(a))&&Cp(t,e),s=n.createElement("script"),$t(s),ln(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function EE(t,e){ra.M(t,e);var n=Pr;if(n&&t){var i=ar(n).hoistableScripts,a=Ir(t),s=i.get(a);s||(s=n.querySelector(Jo(a)),s||(t=Ct({src:t,async:!0,type:"module"},e),(e=ai.get(a))&&Cp(t,e),s=n.createElement("script"),$t(s),ln(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function Ag(t,e,n,i){var a=(a=Da.current)?Vc(a):null;if(!a)throw Error(ne(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Er(n.href),n=ar(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Er(n.href);var s=ar(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector(Qo(t)))&&!s._p&&(r.instance=s,r.state.loading=5),ai.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ai.set(t,n),s||bE(a,t,n,r.state))),e&&i===null)throw Error(ne(528,""));return r}if(e&&i!==null)throw Error(ne(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ir(n),n=ar(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ne(444,t))}}function Er(t){return'href="'+Jn(t)+'"'}function Qo(t){return'link[rel="stylesheet"]['+t+"]"}function Px(t){return Ct({},t,{"data-precedence":t.precedence,precedence:null})}function bE(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),ln(e,"link",n),$t(e),t.head.appendChild(e))}function Ir(t){return'[src="'+Jn(t)+'"]'}function Jo(t){return"script[async]"+t}function Rg(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Jn(n.href)+'"]');if(i)return e.instance=i,$t(i),i;var a=Ct({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),$t(i),ln(i,"style",a),oc(i,n.precedence,t),e.instance=i;case"stylesheet":a=Er(n.href);var s=t.querySelector(Qo(a));if(s)return e.state.loading|=4,e.instance=s,$t(s),s;i=Px(n),(a=ai.get(a))&&Rp(i,a),s=(t.ownerDocument||t).createElement("link"),$t(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ln(s,"link",i),e.state.loading|=4,oc(s,n.precedence,t),e.instance=s;case"script":return s=Ir(n.src),(a=t.querySelector(Jo(s)))?(e.instance=a,$t(a),a):(i=n,(a=ai.get(s))&&(i=Ct({},n),Cp(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),$t(a),ln(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(ne(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,oc(i,n.precedence,t));return e.instance}function oc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Rp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Cp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var lc=null;function Cg(t,e,n){if(lc===null){var i=new Map,a=lc=new Map;a.set(n,i)}else a=lc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[Wo]||s[an]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function wg(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function TE(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Ix(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function AE(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Er(i.href),s=e.querySelector(Qo(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=kc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,$t(s);return}s=e.ownerDocument||e,i=Px(i),(a=ai.get(a))&&Rp(i,a),s=s.createElement("link"),$t(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ln(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&!(n.state.loading&3)&&(t.count++,n=kc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var df=0;function RE(t,e){return t.stylesheets&&t.count===0&&cc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&cc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&df===0&&(df=62500*oE());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&cc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>df?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function kc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)cc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Xc=null;function cc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xc=new Map,e.forEach(CE,t),Xc=null,kc.call(t))}function CE(t,e){if(!(e.state.loading&4)){var n=Xc.get(t);if(n)var i=n.get(null);else{n=new Map,Xc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=kc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Oo={$$typeof:ji,Provider:null,Consumer:null,_currentValue:rs,_currentValue2:rs,_threadCount:0};function wE(t,e,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ou(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ou(0),this.hiddenUpdates=Ou(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function Fx(t,e,n,i,a,s,r,o,l,c,d,p){return t=new wE(t,e,n,r,l,c,d,p,o),e=1,s===!0&&(e|=24),s=zn(3,null,null,e),t.current=s,s.stateNode=t,e=ep(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},ip(s),t}function zx(t){return t?(t=er,t):er}function Bx(t,e,n,i,a,s){a=zx(a),i.context===null?i.context=a:i.pendingContext=a,i=La(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Ua(t,i,e),n!==null&&(Dn(n,t,e),ho(n,t,e))}function Dg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function wp(t,e){Dg(t,e),(t=t.alternate)&&Dg(t,e)}function Hx(t){if(t.tag===13||t.tag===31){var e=bs(t,67108864);e!==null&&Dn(e,t,67108864),wp(t,67108864)}}function Ng(t){if(t.tag===13||t.tag===31){var e=kn();e=Hh(e);var n=bs(t,e);n!==null&&Dn(n,t,e),wp(t,e)}}var Wc=!0;function DE(t,e,n,i){var a=Be.T;Be.T=null;var s=ft.p;try{ft.p=2,Dp(t,e,n,i)}finally{ft.p=s,Be.T=a}}function NE(t,e,n,i){var a=Be.T;Be.T=null;var s=ft.p;try{ft.p=8,Dp(t,e,n,i)}finally{ft.p=s,Be.T=a}}function Dp(t,e,n,i){if(Wc){var a=Bd(i);if(a===null)uf(t,e,i,jc,n),Lg(t,i);else if(UE(a,t,e,n,i))i.stopPropagation();else if(Lg(t,i),e&4&&-1<LE.indexOf(t)){for(;a!==null;){var s=Nr(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ns(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Vn(r);o.entanglements[1]|=l,r&=~l}Ni(s),!(ut&6)&&(Pc=Hn()+500,Ko(0))}}break;case 31:case 13:o=bs(s,2),o!==null&&Dn(o,s,2),Su(),wp(s,2)}if(s=Bd(i),s===null&&uf(t,e,i,jc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else uf(t,e,i,null,n)}}function Bd(t){return t=Xh(t),Np(t)}var jc=null;function Np(t){if(jc=null,t=Ys(t),t!==null){var e=Go(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=r_(e),t!==null)return t;t=null}else if(n===31){if(t=o_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return jc=t,null}function Gx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_M()){case f_:return 2;case d_:return 8;case Mc:case vM:return 32;case h_:return 268435456;default:return 32}default:return 32}}var Hd=!1,Ia=null,Fa=null,za=null,Po=new Map,Io=new Map,Ma=[],LE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lg(t,e){switch(t){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Fa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Po.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(e.pointerId)}}function qr(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=Nr(e),e!==null&&Hx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function UE(t,e,n,i,a){switch(e){case"focusin":return Ia=qr(Ia,t,e,n,i,a),!0;case"dragenter":return Fa=qr(Fa,t,e,n,i,a),!0;case"mouseover":return za=qr(za,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Po.set(s,qr(Po.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Io.set(s,qr(Io.get(s)||null,t,e,n,i,a)),!0}return!1}function Vx(t){var e=Ys(t.target);if(e!==null){var n=Go(e);if(n!==null){if(e=n.tag,e===13){if(e=r_(n),e!==null){t.blockedOn=e,gm(t.priority,function(){Ng(n)});return}}else if(e===31){if(e=o_(n),e!==null){t.blockedOn=e,gm(t.priority,function(){Ng(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function uc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Bd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ad=i,n.target.dispatchEvent(i),ad=null}else return e=Nr(n),e!==null&&Hx(e),t.blockedOn=n,!1;e.shift()}return!0}function Ug(t,e,n){uc(t)&&n.delete(e)}function OE(){Hd=!1,Ia!==null&&uc(Ia)&&(Ia=null),Fa!==null&&uc(Fa)&&(Fa=null),za!==null&&uc(za)&&(za=null),Po.forEach(Ug),Io.forEach(Ug)}function xl(t,e){t.blockedOn===e&&(t.blockedOn=null,Hd||(Hd=!0,jt.unstable_scheduleCallback(jt.unstable_NormalPriority,OE)))}var Sl=null;function Og(t){Sl!==t&&(Sl=t,jt.unstable_scheduleCallback(jt.unstable_NormalPriority,function(){Sl===t&&(Sl=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(Np(i||n)===null)continue;break}var s=Nr(n);s!==null&&(t.splice(e,3),e-=3,Sd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function br(t){function e(l){return xl(l,t)}Ia!==null&&xl(Ia,t),Fa!==null&&xl(Fa,t),za!==null&&xl(za,t),Po.forEach(e),Io.forEach(e);for(var n=0;n<Ma.length;n++){var i=Ma[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Ma.length&&(n=Ma[0],n.blockedOn===null);)Vx(n),n.blockedOn===null&&Ma.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Ln]||null;if(typeof s=="function")r||Og(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Ln]||null)o=r.formAction;else if(Np(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Og(n)}}}function kx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Lp(t){this._internalRoot=t}Eu.prototype.render=Lp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ne(409));var n=e.current,i=kn();Bx(n,i,t,e,null,null)};Eu.prototype.unmount=Lp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Bx(t.current,2,null,t,null,null),Su(),e[Dr]=null}};function Eu(t){this._internalRoot=t}Eu.prototype.unstable_scheduleHydration=function(t){if(t){var e=v_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ma.length&&e!==0&&e<Ma[n].priority;n++);Ma.splice(n,0,t),n===0&&Vx(t)}};var Pg=a_.version;if(Pg!=="19.2.7")throw Error(ne(527,Pg,"19.2.7"));ft.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ne(188)):(t=Object.keys(t).join(","),Error(ne(268,t)));return t=uM(e),t=t!==null?l_(t):null,t=t===null?null:t.stateNode,t};var PE={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:Be,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ml.isDisabled&&Ml.supportsFiber)try{Vo=Ml.inject(PE),Gn=Ml}catch{}}ru.createRoot=function(t,e){if(!s_(t))throw Error(ne(299));var n=!1,i="",a=Ov,s=Pv,r=Iv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Fx(t,1,!1,null,null,n,i,null,a,s,r,kx),t[Dr]=e.current,Ap(t),new Lp(e)};ru.hydrateRoot=function(t,e,n){if(!s_(t))throw Error(ne(299));var i=!1,a="",s=Ov,r=Pv,o=Iv,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),e=Fx(t,1,!0,e,n??null,i,a,l,s,r,o,kx),e.context=zx(null),n=e.current,i=kn(),i=Hh(i),a=La(i),a.callback=null,Ua(n,a,i),n=i,e.current.lanes=n,Xo(e,n),Ni(e),t[Dr]=e.current,Ap(t),new Eu(e)};ru.version="19.2.7";function Xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xx)}catch(t){console.error(t)}}Xx(),J0.exports=ru;var IE=J0.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Up="187",FE=0,Ig=1,zE=2,fc=1,BE=2,so=3,gs=0,Nn=1,Wi=2,fr=0,yo=1,Fg=2,zg=3,Bg=4,Wx=5,ss=100,HE=101,GE=102,VE=103,kE=104,XE=200,Gd=201,WE=202,jE=203,Op=204,qc=205,qE=206,YE=207,ZE=208,KE=209,QE=210,JE=211,$E=212,eb=213,tb=214,Vd=0,kd=1,Xd=2,Fo=3,Wd=4,jd=5,qd=6,Yd=7,jx=0,nb=1,ib=2,$i=0,qx=1,Yx=2,Zx=3,Kx=4,Qx=5,Jx=6,$x=7,eS=300,Tr=301,zo=302,hf=303,pf=304,Zd=1e3,Zi=1001,Kd=1002,on=1003,ab=1004,yl=1005,wn=1006,mf=1007,Ca=1008,ti=1009,tS=1010,nS=1011,Bo=1012,Pp=1013,Ci=1014,bi=1015,wi=1016,Ip=1017,Fp=1018,Ar=1020,iS=35902,aS=35899,sS=1021,rS=1022,Ti=1023,Xa=1026,wa=1027,oS=1028,zp=1029,_s=1030,Bp=1031,Hp=1033,dc=33776,hc=33777,pc=33778,mc=33779,Qd=35840,Jd=35841,$d=35842,eh=35843,th=36196,nh=37492,ih=37496,ah=37488,sh=37489,Yc=37490,rh=37491,oh=37808,lh=37809,ch=37810,uh=37811,fh=37812,dh=37813,hh=37814,ph=37815,mh=37816,gh=37817,_h=37818,vh=37819,xh=37820,Sh=37821,Mh=36492,yh=36494,Eh=36495,bh=36283,Th=36284,Zc=36285,Ah=36286,sb=3200,Hg=0,rb=1,ya="",Yn="srgb",Kc="srgb-linear",Qc="linear",pt="srgb",gf=7680,ob=519,lb=512,cb=513,ub=514,lS=515,fb=516,db=517,cS=518,uS=519,hb=35044,Gg="300 es",di=2e3,Jc=2001;function pb(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function $c(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mb(){const t=$c("canvas");return t.style.display="block",t}const Vg={};function kg(...t){const e="THREE."+t.shift();console.log(e,...t)}function fS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=fS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ct(...t){t=fS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function gc(...t){const e=t.join(" ");e in Vg||(Vg[e]=!0,ze(...t))}function gb(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const _b={[Vd]:Vd,[Xd]:qd,[Wd]:Wd,[Fo]:jd,[kd]:kd,[qd]:Xd,[Yd]:Yd,[jd]:Fo};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=Math.PI/180,Rh=180/Math.PI;function $o(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[t&255]+fn[t>>8&255]+fn[t>>16&255]+fn[t>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function nt(t,e,n){return Math.max(e,Math.min(n,t))}function vb(t,e){return(t%e+e)%e}function vf(t,e,n){return(1-n)*t+n*e}function xb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Gp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sb(t,e){if(e.constructor===Float32Array)return t;const n=Gp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Mb(t,e){if(e.constructor===Float32Array)return t;const n=Gp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const qp=class qp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qp.prototype.isVector2=!0;let at=qp;class Fr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],d=i[a+2],p=i[a+3],u=s[r+0],h=s[r+1],x=s[r+2],S=s[r+3];if(p!==S||l!==u||c!==h||d!==x){let _=l*u+c*h+d*x+p*S;_<0&&(u=-u,h=-h,x=-x,S=-S,_=-_);let f=1-o;if(_<.9995){const m=Math.acos(_),M=Math.sin(m);f=Math.sin(f*m)/M,o=Math.sin(o*m)/M,l=l*f+u*o,c=c*f+h*o,d=d*f+x*o,p=p*f+S*o}else{l=l*f+u*o,c=c*f+h*o,d=d*f+x*o,p=p*f+S*o;const m=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=m,c*=m,d*=m,p*=m}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],d=i[a+3],p=s[r],u=s[r+1],h=s[r+2],x=s[r+3];return e[n]=o*x+d*p+l*h-c*u,e[n+1]=l*x+d*u+c*p-o*h,e[n+2]=c*x+d*h+o*u-l*p,e[n+3]=d*x-o*p-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(a/2),p=o(s/2),u=l(i/2),h=l(a/2),x=l(s/2);switch(r){case"XYZ":this._x=u*d*p+c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p-u*h*x;break;case"YXZ":this._x=u*d*p+c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p+u*h*x;break;case"ZXY":this._x=u*d*p-c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p-u*h*x;break;case"ZYX":this._x=u*d*p-c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p+u*h*x;break;case"YZX":this._x=u*d*p+c*h*x,this._y=c*h*p+u*d*x,this._z=c*d*x-u*h*p,this._w=c*d*p-u*h*x;break;case"XZY":this._x=u*d*p-c*h*x,this._y=c*h*p-u*d*x,this._z=c*d*x+u*h*p,this._w=c*d*p+u*h*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],d=n[6],p=n[10],u=i+o+p;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(r-a)*h}else if(i>o&&i>p){const h=2*Math.sqrt(1+i-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(a+r)/h,this._z=(s+c)/h}else if(o>p){const h=2*Math.sqrt(1+o-i-p);this._w=(s-c)/h,this._x=(a+r)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+p-i-o);this._w=(r-a)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+r*o+a*c-s*l,this._y=a*d+r*l+s*o-i*c,this._z=s*d+r*c+i*l-a*o,this._w=r*d-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yp=class Yp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),d=2*(o*n-s*a),p=2*(s*i-r*n);return this.x=n+l*c+r*p-o*d,this.y=i+l*d+o*c-s*p,this.z=a+l*p+s*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yp.prototype.isVector3=!0;let j=Yp;const xf=new j,Xg=new Fr,Zp=class Zp{constructor(e,n,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,o,l,c)}set(e,n,i,a,s,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=a,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],u=i[2],h=i[5],x=i[8],S=a[0],_=a[3],f=a[6],m=a[1],M=a[4],y=a[7],R=a[2],A=a[5],v=a[8];return s[0]=r*S+o*m+l*R,s[3]=r*_+o*M+l*A,s[6]=r*f+o*y+l*v,s[1]=c*S+d*m+p*R,s[4]=c*_+d*M+p*A,s[7]=c*f+d*y+p*v,s[2]=u*S+h*m+x*R,s[5]=u*_+h*M+x*A,s[8]=u*f+h*y+x*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*r*d-n*o*c-i*s*d+i*o*l+a*s*c-a*r*l}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*r-o*c,u=o*l-d*s,h=c*s-r*l,x=n*p+i*u+a*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=p*S,e[1]=(a*c-d*i)*S,e[2]=(o*i-a*r)*S,e[3]=u*S,e[4]=(d*n-a*l)*S,e[5]=(a*s-o*n)*S,e[6]=h*S,e[7]=(i*l-c*n)*S,e[8]=(r*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(e,n){return gc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,n)),this}rotate(e){return gc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,n){return gc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zp.prototype.isMatrix3=!0;let Ge=Zp;const Sf=new Ge,Wg=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jg=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yb(){const t={enabled:!0,workingColorSpace:Kc,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(a.r=ea(a.r),a.g=ea(a.g),a.b=ea(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(a.r=dr(a.r),a.g=dr(a.g),a.b=dr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ya?Qc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Kc]:{primaries:e,whitePoint:i,transfer:Qc,toXYZ:Wg,fromXYZ:jg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Wg,fromXYZ:jg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),t}const tt=yb();function ea(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function dr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ws;class Eb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=$c("canvas")),ws.width=e.width,ws.height=e.height;const a=ws.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=$c("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ea(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ea(n[i]/255)*255):n[i]=ea(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bb=0;class Vp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Mf(a[r].image)):s.push(Mf(a[r]))}else s=Mf(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function Mf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Eb.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let Tb=0;const yf=new j;class Sn extends As{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=Zi,a=Zi,s=wn,r=Ca,o=Ti,l=ti,c=Sn.DEFAULT_ANISOTROPY,d=ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=$o(),this.name="",this.source=new Vp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zd:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zd:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=eS;Sn.DEFAULT_ANISOTROPY=1;const Kp=class Kp{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const l=e.elements,c=l[0],d=l[4],p=l[8],u=l[1],h=l[5],x=l[9],S=l[2],_=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,y=(h+1)/2,R=(f+1)/2,A=(d+u)/4,v=(p+S)/4,b=(x+_)/4;return M>y&&M>R?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=A/i,s=v/i):y>R?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=A/a,s=b/a):R<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(R),i=v/s,a=b/s),this.set(i,a,s,n),this}let m=Math.sqrt((_-x)*(_-x)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(m)<.001&&(m=1),this.x=(_-x)/m,this.y=(p-S)/m,this.z=(u-d)/m,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this.w=nt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this.w=nt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kp.prototype.isVector4=!0;let Lt=Kp;class Ab extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Lt(0,0,e,n),this.scissorTest=!1,this.viewport=new Lt(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new Vp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Ab{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class dS extends Sn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=on,this.minFilter=on,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rb extends Sn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=on,this.minFilter=on,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const au=class au{constructor(e,n,i,a,s,r,o,l,c,d,p,u,h,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,o,l,c,d,p,u,h,x,S,_)}set(e,n,i,a,s,r,o,l,c,d,p,u,h,x,S,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=p,f[14]=u,f[3]=h,f[7]=x,f[11]=S,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),r=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=r*d,h=r*p,x=o*d,S=o*p;n[0]=l*d,n[4]=-l*p,n[8]=c,n[1]=h+x*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=x+h*c,n[10]=r*l}else if(e.order==="YXZ"){const u=l*d,h=l*p,x=c*d,S=c*p;n[0]=u+S*o,n[4]=x*o-h,n[8]=r*c,n[1]=r*p,n[5]=r*d,n[9]=-o,n[2]=h*o-x,n[6]=S+u*o,n[10]=r*l}else if(e.order==="ZXY"){const u=l*d,h=l*p,x=c*d,S=c*p;n[0]=u-S*o,n[4]=-r*p,n[8]=x+h*o,n[1]=h+x*o,n[5]=r*d,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){const u=r*d,h=r*p,x=o*d,S=o*p;n[0]=l*d,n[4]=x*c-h,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=h*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){const u=r*l,h=r*c,x=o*l,S=o*c;n[0]=l*d,n[4]=S-u*p,n[8]=x*p+h,n[1]=p,n[5]=r*d,n[9]=-o*d,n[2]=-c*d,n[6]=h*p+x,n[10]=u-S*p}else if(e.order==="XZY"){const u=r*l,h=r*c,x=o*l,S=o*c;n[0]=l*d,n[4]=-p,n[8]=c*d,n[1]=u*p+S,n[5]=r*d,n[9]=h*p-x,n[2]=x*p-h,n[6]=o*d,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,wb)}lookAt(e,n,i){const a=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),ua.crossVectors(i,On),ua.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ua.crossVectors(i,On)),ua.normalize(),El.crossVectors(On,ua),a[0]=ua.x,a[4]=El.x,a[8]=On.x,a[1]=ua.y,a[5]=El.y,a[9]=On.y,a[2]=ua.z,a[6]=El.z,a[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],u=i[9],h=i[13],x=i[2],S=i[6],_=i[10],f=i[14],m=i[3],M=i[7],y=i[11],R=i[15],A=a[0],v=a[4],b=a[8],w=a[12],D=a[1],I=a[5],H=a[9],K=a[13],O=a[2],X=a[6],L=a[10],U=a[14],W=a[3],B=a[7],Z=a[11],ae=a[15];return s[0]=r*A+o*D+l*O+c*W,s[4]=r*v+o*I+l*X+c*B,s[8]=r*b+o*H+l*L+c*Z,s[12]=r*w+o*K+l*U+c*ae,s[1]=d*A+p*D+u*O+h*W,s[5]=d*v+p*I+u*X+h*B,s[9]=d*b+p*H+u*L+h*Z,s[13]=d*w+p*K+u*U+h*ae,s[2]=x*A+S*D+_*O+f*W,s[6]=x*v+S*I+_*X+f*B,s[10]=x*b+S*H+_*L+f*Z,s[14]=x*w+S*K+_*U+f*ae,s[3]=m*A+M*D+y*O+R*W,s[7]=m*v+M*I+y*X+R*B,s[11]=m*b+M*H+y*L+R*Z,s[15]=m*w+M*K+y*U+R*ae,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],u=e[10],h=e[14],x=e[3],S=e[7],_=e[11],f=e[15],m=l*h-c*u,M=o*h-c*p,y=o*u-l*p,R=r*h-c*d,A=r*u-l*d,v=r*p-o*d;return n*(S*m-_*M+f*y)-i*(x*m-_*R+f*A)+a*(x*M-S*R+f*v)-s*(x*y-S*A+_*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(r*d-o*c)-i*(s*d-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],u=e[10],h=e[11],x=e[12],S=e[13],_=e[14],f=e[15],m=n*o-i*r,M=n*l-a*r,y=n*c-s*r,R=i*l-a*o,A=i*c-s*o,v=a*c-s*l,b=d*S-p*x,w=d*_-u*x,D=d*f-h*x,I=p*_-u*S,H=p*f-h*S,K=u*f-h*_,O=m*K-M*H+y*I+R*D-A*w+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/O;return e[0]=(o*K-l*H+c*I)*X,e[1]=(a*H-i*K-s*I)*X,e[2]=(S*v-_*A+f*R)*X,e[3]=(u*A-p*v-h*R)*X,e[4]=(l*D-r*K-c*w)*X,e[5]=(n*K-a*D+s*w)*X,e[6]=(_*y-x*v-f*M)*X,e[7]=(d*v-u*y+h*M)*X,e[8]=(r*H-o*D+c*b)*X,e[9]=(i*D-n*H-s*b)*X,e[10]=(x*A-S*y+f*m)*X,e[11]=(p*y-d*A-h*m)*X,e[12]=(o*w-r*I-l*b)*X,e[13]=(n*I-i*w+a*b)*X,e[14]=(S*M-x*R-_*m)*X,e[15]=(d*R-p*M+u*m)*X,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,d=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,d*o+i,d*l-a*r,0,c*l-a*o,d*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,d=r+r,p=o+o,u=s*c,h=s*d,x=s*p,S=r*d,_=r*p,f=o*p,m=l*c,M=l*d,y=l*p,R=i.x,A=i.y,v=i.z;return a[0]=(1-(S+f))*R,a[1]=(h+y)*R,a[2]=(x-M)*R,a[3]=0,a[4]=(h-y)*A,a[5]=(1-(u+f))*A,a[6]=(_+m)*A,a[7]=0,a[8]=(x+M)*v,a[9]=(_-m)*v,a[10]=(1-(u+S))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=Ds.set(a[0],a[1],a[2]).length();const o=Ds.set(a[4],a[5],a[6]).length(),l=Ds.set(a[8],a[9],a[10]).length();s<0&&(r=-r),oi.copy(this);const c=1/r,d=1/o,p=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=d,oi.elements[5]*=d,oi.elements[6]*=d,oi.elements[8]*=p,oi.elements[9]*=p,oi.elements[10]*=p,n.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,n,i,a,s,r,o=di,l=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-a),u=(n+e)/(n-e),h=(i+a)/(i-a);let x,S;if(l)x=s/(r-s),S=r*s/(r-s);else if(o===di)x=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===Jc)x=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,a,s,r,o=di,l=!1){const c=this.elements,d=2/(n-e),p=2/(i-a),u=-(n+e)/(n-e),h=-(i+a)/(i-a);let x,S;if(l)x=1/(r-s),S=r/(r-s);else if(o===di)x=-2/(r-s),S=-(r+s)/(r-s);else if(o===Jc)x=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};au.prototype.isMatrix4=!0;let Ut=au;const Ds=new j,oi=new Ut,Cb=new j(0,0,0),wb=new j(1,1,1),ua=new j,El=new j,On=new j,qg=new Ut,Yg=new Fr;class vs{constructor(e=0,n=0,i=0,a=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],d=a[9],p=a[2],u=a[6],h=a[10];switch(n){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return qg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Yg.setFromEuler(this),this.setFromQuaternion(Yg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";class hS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Db=0;const Zg=new j,Ns=new Fr,Fi=new Ut,bl=new j,Yr=new j,Nb=new j,Lb=new Fr,Kg=new j(1,0,0),Qg=new j(0,1,0),Jg=new j(0,0,1),$g={type:"added"},Ub={type:"removed"},Ls={type:"childadded",child:null},Ef={type:"childremoved",child:null};class Mn extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new j,n=new vs,i=new Fr,a=new j(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Ge}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis(Qg,e)}rotateZ(e){return this.rotateOnAxis(Jg,e)}translateOnAxis(e,n){return Zg.copy(e).applyQuaternion(this.quaternion),this.position.add(Zg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis(Qg,e)}translateZ(e){return this.translateOnAxis(Jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?bl.copy(e):bl.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Yr,bl,this.up):Fi.lookAt(bl,Yr,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),Ns.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($g),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ub),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($g),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Nb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(n){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),u=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Mn.DEFAULT_UP=new j(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tl extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ob={type:"move"};class bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const S of e.hand.values()){const _=n.getJointPose(S,i),f=this._getHandJoint(c,S);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&u>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ob)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Tl;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fa={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Tf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ot{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=tt.workingColorSpace){return this.r=e,this.g=n,this.b=i,tt.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=tt.workingColorSpace){if(e=vb(e,1),n=nt(n,0,1),i=nt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Tf(r,s,e+1/3),this.g=Tf(r,s,e),this.b=Tf(r,s,e-1/3)}return tt.colorSpaceToWorking(this,a),this}setStyle(e,n=Yn){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yn){const i=pS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return tt.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=tt.workingColorSpace){tt.workingToColorSpace(dn.copy(this),n);const i=dn.r,a=dn.g,s=dn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case i:l=(a-s)/p+(a<s?6:0);break;case a:l=(s-i)/p+2;break;case s:l=(i-a)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=tt.workingColorSpace){return tt.workingToColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Yn){tt.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,a=dn.b;return e!==Yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(fa),this.setHSL(fa.h+e,fa.s+n,fa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fa),e.getHSL(Al);const i=vf(fa.h,Al.h,n),a=vf(fa.s,Al.s,n),s=vf(fa.l,Al.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new ot;ot.NAMES=pS;let Pb=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const li=new j,zi=new j,Af=new j,Bi=new j,Us=new j,Os=new j,e0=new j,Rf=new j,Cf=new j,wf=new j,Df=new Lt,Nf=new Lt,Lf=new Lt;class fi{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),li.subVectors(e,n),a.cross(li);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){li.subVectors(a,n),zi.subVectors(i,n),Af.subVectors(e,n);const r=li.dot(li),o=li.dot(zi),l=li.dot(Af),c=zi.dot(zi),d=zi.dot(Af),p=r*c-o*o;if(p===0)return s.set(0,0,0),null;const u=1/p,h=(c*l-o*d)*u,x=(r*d-o*l)*u;return s.set(1-h-x,x,h)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,a,s,r,o,l){return this.getBarycoord(e,n,i,a,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(r,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,n,i,a,s,r){return Df.setScalar(0),Nf.setScalar(0),Lf.setScalar(0),Df.fromBufferAttribute(e,n),Nf.fromBufferAttribute(e,i),Lf.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Df,s.x),r.addScaledVector(Nf,s.y),r.addScaledVector(Lf,s.z),r}static isFrontFacing(e,n,i,a){return li.subVectors(i,n),zi.subVectors(e,n),li.cross(zi).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,o;Us.subVectors(a,i),Os.subVectors(s,i),Rf.subVectors(e,i);const l=Us.dot(Rf),c=Os.dot(Rf);if(l<=0&&c<=0)return n.copy(i);Cf.subVectors(e,a);const d=Us.dot(Cf),p=Os.dot(Cf);if(d>=0&&p<=d)return n.copy(a);const u=l*p-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),n.copy(i).addScaledVector(Us,r);wf.subVectors(e,s);const h=Us.dot(wf),x=Os.dot(wf);if(x>=0&&h<=x)return n.copy(s);const S=h*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Os,o);const _=d*x-h*p;if(_<=0&&p-d>=0&&h-x>=0)return e0.subVectors(s,a),o=(p-d)/(p-d+(h-x)),n.copy(a).addScaledVector(e0,o);const f=1/(_+S+u);return r=S*f,o=u*f,n.copy(i).addScaledVector(Us,r).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class el{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ci):ci.fromBufferAttribute(s,r),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Cl.subVectors(this.max,Zr),Ps.subVectors(e.a,Zr),Is.subVectors(e.b,Zr),Fs.subVectors(e.c,Zr),da.subVectors(Is,Ps),ha.subVectors(Fs,Is),Qa.subVectors(Ps,Fs);let n=[0,-da.z,da.y,0,-ha.z,ha.y,0,-Qa.z,Qa.y,da.z,0,-da.x,ha.z,0,-ha.x,Qa.z,0,-Qa.x,-da.y,da.x,0,-ha.y,ha.x,0,-Qa.y,Qa.x,0];return!Uf(n,Ps,Is,Fs,Cl)||(n=[1,0,0,0,1,0,0,0,1],!Uf(n,Ps,Is,Fs,Cl))?!1:(wl.crossVectors(da,ha),n=[wl.x,wl.y,wl.z],Uf(n,Ps,Is,Fs,Cl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new j,new j,new j,new j,new j,new j,new j,new j],ci=new j,Rl=new el,Ps=new j,Is=new j,Fs=new j,da=new j,ha=new j,Qa=new j,Zr=new j,Cl=new j,wl=new j,Ja=new j;function Uf(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){Ja.fromArray(t,s);const o=a.x*Math.abs(Ja.x)+a.y*Math.abs(Ja.y)+a.z*Math.abs(Ja.z),l=e.dot(Ja),c=n.dot(Ja),d=i.dot(Ja);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ht=new j,Dl=new at;let Ib=0;class Ba extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ib++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=hb,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Gp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Dl.fromBufferAttribute(this,n),Dl.applyMatrix3(e),this.setXY(n,Dl.x,Dl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix3(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix4(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyNormalMatrix(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.transformDirection(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Sb(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Mb(e,this.array)}}class mS extends Ba{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class gS extends Ba{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class hi extends Ba{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Fb=new el,Kr=new j,Of=new j;class tl{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Fb.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const n=Kr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Kr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Of)),this.expandByPoint(Kr.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zb=0;const jn=new Ut,Pf=new Mn,zs=new j,Pn=new el,Qr=new el,Qt=new j;class mi extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pb(e)?gS:mS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hi(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Pn.min,Qr.min),Pn.expandByPoint(Qt),Qt.addVectors(Pn.max,Qr.max),Pn.expandByPoint(Qt)):(Pn.expandByPoint(Qr.min),Pn.expandByPoint(Qr.max))}Pn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Qt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Qt));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Qt.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),Qt.add(zs)),a=Math.max(a,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ba(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new j,l[w]=new j;const d=new j,p=new j,u=new j,h=new at,x=new at,S=new at,_=new j,f=new j;function m(w,D,I){c[w]=c[D]=c[I]=1,d.fromBufferAttribute(i,w),p.fromBufferAttribute(i,D),u.fromBufferAttribute(i,I),h.fromBufferAttribute(s,w),x.fromBufferAttribute(s,D),S.fromBufferAttribute(s,I),p.sub(d),u.sub(d),x.sub(h),S.sub(h);const H=1/(x.x*S.y-S.x*x.y);isFinite(H)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(H),f.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(H),o[w].add(_),o[D].add(_),o[I].add(_),l[w].add(f),l[D].add(f),l[I].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,D=M.length;w<D;++w){const I=M[w],H=I.start,K=I.count;for(let O=H,X=H+K;O<X;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new j,R=new j,A=new j,v=new j;function b(w){A.fromBufferAttribute(a,w),v.copy(A);const D=o[w];y.copy(D),y.sub(A.multiplyScalar(A.dot(D))).normalize(),R.crossVectors(v,D);const H=R.dot(l[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,H)}for(let w=0,D=i.count;w<D;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ba(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const a=new j,s=new j,r=new j,o=new j,l=new j,c=new j,d=new j,p=new j;if(e)for(let u=0,h=e.count;u<h;u+=3){const x=e.getX(u+0),S=e.getX(u+1),_=e.getX(u+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,S),r.fromBufferAttribute(n,_),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,h=n.count;u<h;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(l.length*d);let h=0,x=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?h=l[S]*o.data.stride+o.offset:h=l[S]*d;for(let f=0;f<d;f++)u[x++]=c[h++]}return new Ba(u,d,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new mi,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,p=c.length;d<p;d++){const u=c[d],h=e(u,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let p=0,u=c.length;p<u;p++){const h=c[p];d.push(h.toJSON(e.data))}d.length>0&&(a[l]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let u=0,h=p.length;u<h;u++)d.push(p[u].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const If=new j,Bb=new j,Hb=new Ge;class _a{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=If.subVectors(i,n).cross(Bb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(If),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Hb.getNormalMatrix(e),a=this.coplanarPoint(If).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Gb=0;class zr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=yo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Op,this.blendDst=qc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ob,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gf,this.stencilZFail=gf,this.stencilZPass=gf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _a().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new j,Ff=new j,Nl=new j,Ll=new j;class kp{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){Ff.copy(e).add(n).multiplyScalar(.5),Nl.copy(n).sub(e).normalize(),Ll.copy(this.origin).sub(Ff);const s=e.distanceTo(n)*.5,r=-this.direction.dot(Nl),o=Ll.dot(this.direction),l=-Ll.dot(Nl),c=Ll.lengthSq(),d=Math.abs(1-r*r);let p,u,h,x;if(d>0)if(p=r*l-o,u=r*o-l,x=s*d,p>=0)if(u>=-x)if(u<=x){const S=1/d;p*=S,u*=S,h=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=s,p=Math.max(0,-(r*u+o)),h=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(r*u+o)),h=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-r*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-s,-l),s),h=u*(u+2*l)+c):(p=Math.max(0,-(r*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+u*(u+2*l)+c);else u=r>0?-s:s,p=Math.max(0,-(r*u+o)),h=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Ff).addScaledVector(Nl,u),h}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),a=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-r.x,u=e.y-r.y,h=e.z-r.z,x=n.x-r.x,S=n.y-r.y,_=n.z-r.z,f=i.x-r.x,m=i.y-r.y,M=i.z-r.z,y=Math.abs(l),R=Math.abs(c),A=Math.abs(d);let v,b,w,D,I,H,K,O,X,L,U,W;if(y>=R&&y>=A?(w=l,H=p,X=x,W=f,l>=0?(v=c,b=d,D=u,I=h,K=S,O=_,L=m,U=M):(v=d,b=c,D=h,I=u,K=_,O=S,L=M,U=m)):R>=A?(w=c,H=u,X=S,W=m,c>=0?(v=d,b=l,D=h,I=p,K=_,O=x,L=M,U=f):(v=l,b=d,D=p,I=h,K=x,O=_,L=f,U=M)):(w=d,H=h,X=_,W=M,d>=0?(v=l,b=c,D=p,I=u,K=x,O=S,L=f,U=m):(v=c,b=l,D=u,I=p,K=S,O=x,L=m,U=f)),w===0)return null;const B=v/w,Z=b/w,ae=1/w,Ee=D-B*H,se=I-Z*H,z=K-B*X,ie=O-Z*X,ue=L-B*W,ge=U-Z*W,oe=ue*ie-ge*z,Ne=Ee*ge-se*ue,dt=z*se-ie*Ee;if(a){if(oe<0||Ne<0||dt<0)return null}else if((oe<0||Ne<0||dt<0)&&(oe>0||Ne>0||dt>0))return null;const we=oe+Ne+dt;if(we===0)return null;const Oe=ae*(oe*H+Ne*X+dt*W);return(we>0?Oe<0:Oe>0)?null:this.at(Oe/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vb extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const t0=new Ut,$a=new kp,Ul=new tl,n0=new j,Ol=new j,Pl=new j,Il=new j,zf=new j,Fl=new j,i0=new j,zl=new j;class xs extends Mn{constructor(e=new mi,n=new Vb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){Fl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],p=s[l];d!==0&&(zf.fromBufferAttribute(p,e),r?Fl.addScaledVector(zf,d):Fl.addScaledVector(zf.sub(n),d))}n.add(Fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),$a.copy(e.ray).recast(e.near),!(Ul.containsPoint($a.origin)===!1&&($a.intersectSphere(Ul,n0)===null||$a.origin.distanceToSquared(n0)>(e.far-e.near)**2))&&(t0.copy(s).invert(),$a.copy(e.ray).applyMatrix4(t0),!(i.boundingBox!==null&&$a.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$a)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],m=Math.max(_.start,h.start),M=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,R=M;y<R;y+=3){const A=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);a=Bl(this,f,e,i,c,d,p,A,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let _=x,f=S;_<f;_+=3){const m=o.getX(_),M=o.getX(_+1),y=o.getX(_+2);a=Bl(this,r,e,i,c,d,p,m,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,S=u.length;x<S;x++){const _=u[x],f=r[_.materialIndex],m=Math.max(_.start,h.start),M=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,R=M;y<R;y+=3){const A=y,v=y+1,b=y+2;a=Bl(this,f,e,i,c,d,p,A,v,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),S=Math.min(l.count,h.start+h.count);for(let _=x,f=S;_<f;_+=3){const m=_,M=_+1,y=_+2;a=Bl(this,r,e,i,c,d,p,m,M,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}}}function kb(t,e,n,i,a,s,r,o){let l;if(e.side===Nn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===gs,o),l===null)return null;zl.copy(o),zl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(zl);return c<n.near||c>n.far?null:{distance:c,point:zl.clone(),object:t}}function Bl(t,e,n,i,a,s,r,o,l,c){t.getVertexPosition(o,Ol),t.getVertexPosition(l,Pl),t.getVertexPosition(c,Il);const d=kb(t,e,n,i,Ol,Pl,Il,i0);if(d){const p=new j;fi.getBarycoord(i0,Ol,Pl,Il,p),a&&(d.uv=fi.getInterpolatedAttribute(a,o,l,c,p,new at)),s&&(d.uv1=fi.getInterpolatedAttribute(s,o,l,c,p,new at)),r&&(d.normal=fi.getInterpolatedAttribute(r,o,l,c,p,new j),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new j,materialIndex:0};fi.getNormal(Ol,Pl,Il,u.normal),d.face=u,d.barycoord=p}return d}class Xb extends Sn{constructor(e=null,n=1,i=1,a,s,r,o,l,c=on,d=on,p,u){super(null,r,o,l,c,d,a,s,p,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new tl,Wb=new at(.5,.5),Hl=new j;class eu{constructor(e=new _a,n=new _a,i=new _a,a=new _a,s=new _a,r=new _a){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=di,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],d=s[4],p=s[5],u=s[6],h=s[7],x=s[8],S=s[9],_=s[10],f=s[11],m=s[12],M=s[13],y=s[14],R=s[15];if(a[0].setComponents(c-r,h-d,f-x,R-m).normalize(),a[1].setComponents(c+r,h+d,f+x,R+m).normalize(),a[2].setComponents(c+o,h+p,f+S,R+M).normalize(),a[3].setComponents(c-o,h-p,f-S,R-M).normalize(),i)a[4].setComponents(l,u,_,y).normalize(),a[5].setComponents(c-l,h-u,f-_,R-y).normalize();else if(a[4].setComponents(c-l,h-u,f-_,R-y).normalize(),n===di)a[5].setComponents(c+l,h+u,f+_,R+y).normalize();else if(n===Jc)a[5].setComponents(l,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const n=Wb.distanceTo(e.center);return es.radius=.7071067811865476+n,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Hl.x=a.normal.x>0?e.max.x:e.min.x,Hl.y=a.normal.y>0?e.max.y:e.min.y,Hl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const a0=new Ut;class Xp{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];a0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new eu),i[a].setFromProjectionMatrix(a0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new eu),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new Xp().copy(this)}}class jb extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const tu=new j,nu=new j,s0=new Ut,Jr=new kp,Gl=new tl,Bf=new j,r0=new j;class qb extends Mn{constructor(e=new mi,n=new jb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)tu.fromBufferAttribute(n,a-1),nu.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=tu.distanceTo(nu);e.setAttribute("lineDistance",new hi(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(a),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;s0.copy(a).invert(),Jr.copy(e.ray).applyMatrix4(s0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let S=h,_=x-1;S<_;S+=c){const f=d.getX(S),m=d.getX(S+1),M=Vl(this,e,Jr,l,f,m,S);M&&n.push(M)}if(this.isLineLoop){const S=d.getX(x-1),_=d.getX(h),f=Vl(this,e,Jr,l,S,_,x-1);f&&n.push(f)}}else{const h=Math.max(0,r.start),x=Math.min(u.count,r.start+r.count);for(let S=h,_=x-1;S<_;S+=c){const f=Vl(this,e,Jr,l,S,S+1,S);f&&n.push(f)}if(this.isLineLoop){const S=Vl(this,e,Jr,l,x-1,h,x-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Vl(t,e,n,i,a,s,r){const o=t.geometry.attributes.position;if(tu.fromBufferAttribute(o,a),nu.fromBufferAttribute(o,s),n.distanceSqToSegment(tu,nu,Bf,r0)>i)return;Bf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Bf);if(!(c<e.near||c>e.far))return{distance:c,point:r0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const o0=new j,l0=new j;class Yb extends qb{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)o0.fromBufferAttribute(n,a),l0.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+o0.distanceTo(l0);e.setAttribute("lineDistance",new hi(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zb extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const c0=new Ut,Ch=new kp,kl=new tl,Xl=new j;class u0 extends Mn{constructor(e=new mi,n=new Zb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(a),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;c0.copy(a).invert(),Ch.copy(e.ray).applyMatrix4(c0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let x=u,S=h;x<S;x++){const _=c.getX(x);Xl.fromBufferAttribute(p,_),f0(Xl,_,l,a,e,n,this)}}else{const u=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=u,S=h;x<S;x++)Xl.fromBufferAttribute(p,x),f0(Xl,x,l,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function f0(t,e,n,i,a,s,r){const o=Ch.distanceSqToPoint(t);if(o<n){const l=new j;Ch.closestPointToPoint(t,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class _S extends Sn{constructor(e=[],n=Tr,i,a,s,r,o,l,c,d){super(e,n,i,a,s,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rr extends Sn{constructor(e,n,i=Ci,a,s,r,o=on,l=on,c,d=Xa,p=1){if(d!==Xa&&d!==wa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:p};super(u,a,s,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class vS extends Rr{constructor(e,n=Ci,i=Tr,a,s,r=on,o=on,l,c=Xa){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,a,s,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xS extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nl extends mi{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],p=[];let u=0,h=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(d,3)),this.setAttribute("uv",new hi(p,2));function x(S,_,f,m,M,y,R,A,v,b,w){const D=y/v,I=R/b,H=y/2,K=R/2,O=A/2,X=v+1,L=b+1;let U=0,W=0;const B=new j;for(let Z=0;Z<L;Z++){const ae=Z*I-K;for(let Ee=0;Ee<X;Ee++){const se=Ee*D-H;B[S]=se*m,B[_]=ae*M,B[f]=O,c.push(B.x,B.y,B.z),B[S]=0,B[_]=0,B[f]=A>0?1:-1,d.push(B.x,B.y,B.z),p.push(Ee/v),p.push(1-Z/b),U+=1}}for(let Z=0;Z<b;Z++)for(let ae=0;ae<v;ae++){const Ee=u+ae+X*Z,se=u+ae+X*(Z+1),z=u+(ae+1)+X*(Z+1),ie=u+(ae+1)+X*Z;l.push(Ee,se,ie),l.push(se,z,ie),W+=6}o.addGroup(h,W,w),h+=W,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bu extends mi{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,d=l+1,p=e/o,u=n/l,h=[],x=[],S=[],_=[];for(let f=0;f<d;f++){const m=f*u-r;for(let M=0;M<c;M++){const y=M*p-s;x.push(y,-m,0),S.push(0,0,1),_.push(M/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){const M=m+c*f,y=m+c*(f+1),R=m+1+c*(f+1),A=m+1+c*f;h.push(M,y,A),h.push(y,R,A)}this.setIndex(h),this.setAttribute("position",new hi(x,3)),this.setAttribute("normal",new hi(S,3)),this.setAttribute("uv",new hi(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Cr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(d0(a))a.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(d0(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=Cr(t[n]);for(const a in i)e[a]=i[a]}return e}function d0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Kb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function SS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Qb={clone:Cr,merge:_n};var Jb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ss extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Kb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(a.value);break;case"v2":this.uniforms[i].value=new at().fromArray(a.value);break;case"v3":this.uniforms[i].value=new j().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class MS extends Ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class eT extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tT extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wl=new j,jl=new Fr,_i=new j;class Wp extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,jl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,jl,_i.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Wl,jl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,jl,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pa=new j,h0=new at,p0=new at;class xi extends Wp{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Rh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_f*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rh*2*Math.atan(Math.tan(_f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pa.x,pa.y).multiplyScalar(-e/pa.z),pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pa.x,pa.y).multiplyScalar(-e/pa.z)}getViewSize(e,n){return this.getViewBounds(e,h0,p0),n.subVectors(p0,h0)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(_f*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class nT extends Wp{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=-90,Hs=1;class wh extends Mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new xi(Bs,Hs,e,n);a.layers=this.layers,this.add(a);const s=new xi(Bs,Hs,e,n);s.layers=this.layers,this.add(s);const r=new xi(Bs,Hs,e,n);r.layers=this.layers,this.add(r);const o=new xi(Bs,Hs,e,n);o.layers=this.layers,this.add(o);const l=new xi(Bs,Hs,e,n);l.layers=this.layers,this.add(l);const c=new xi(Bs,Hs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const c of n)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,u,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class iT extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function m0(t,e,n,i){const a=aT(i);switch(n){case sS:return t*e;case oS:return t*e/a.components*a.byteLength;case zp:return t*e/a.components*a.byteLength;case _s:return t*e*2/a.components*a.byteLength;case Bp:return t*e*2/a.components*a.byteLength;case rS:return t*e*3/a.components*a.byteLength;case Ti:return t*e*4/a.components*a.byteLength;case Hp:return t*e*4/a.components*a.byteLength;case dc:case hc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Jd:case eh:return Math.max(t,16)*Math.max(e,8)/4;case Qd:case $d:return Math.max(t,8)*Math.max(e,8)/2;case th:case nh:case ah:case sh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ih:case Yc:case rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case xh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Mh:case yh:case Eh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case bh:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Zc:case Ah:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function aT(t){switch(t){case ti:case tS:return{byteLength:1,components:1};case Bo:case nS:case wi:return{byteLength:2,components:1};case Ip:case Fp:return{byteLength:2,components:4};case Ci:case Pp:case bi:return{byteLength:4,components:1};case iS:case aS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Up}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Up);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yS(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function sT(t){const e=new WeakMap;function n(o,l){const c=o.array,d=o.usage,p=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const d=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,d);else{p.sort((h,x)=>h.start-x.start);let u=0;for(let h=1;h<p.length;h++){const x=p[u],S=p[h];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,p[u]=S)}p.length=u+1;for(let h=0,x=p.length;h<x;h++){const S=p[h];t.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var rT=`#ifdef USE_ALPHAHASH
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
#endif`,lT=`#ifdef USE_ALPHAMAP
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
#endif`,WT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jT=`#ifdef USE_GRADIENTMAP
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
#endif`,lA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
}`,WA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jA=`#ifdef USE_SKINNING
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform float backgroundBlurriness;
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
}`,qe={alphahash_fragment:rT,alphahash_pars_fragment:oT,alphamap_fragment:lT,alphamap_pars_fragment:cT,alphatest_fragment:uT,alphatest_pars_fragment:fT,aomap_fragment:dT,aomap_pars_fragment:hT,batching_pars_vertex:pT,batching_vertex:mT,begin_vertex:gT,beginnormal_vertex:_T,bsdfs:vT,iridescence_fragment:xT,bumpmap_pars_fragment:ST,clipping_planes_fragment:MT,clipping_planes_pars_fragment:yT,clipping_planes_pars_vertex:ET,clipping_planes_vertex:bT,color_fragment:TT,color_pars_fragment:AT,color_pars_vertex:RT,color_vertex:CT,common:wT,defaultnormal_vertex:DT,displacementmap_pars_vertex:NT,displacementmap_vertex:LT,emissivemap_fragment:UT,emissivemap_pars_fragment:OT,colorspace_fragment:PT,colorspace_pars_fragment:IT,envmap_fragment:FT,envmap_common_pars_fragment:zT,envmap_pars_fragment:BT,envmap_pars_vertex:HT,envmap_physical_pars_fragment:QT,envmap_vertex:GT,fog_vertex:VT,fog_pars_vertex:kT,fog_fragment:XT,fog_pars_fragment:WT,gradientmap_pars_fragment:jT,lightmap_pars_fragment:qT,lights_lambert_fragment:YT,lights_lambert_pars_fragment:ZT,lights_pars_begin:KT,lights_toon_fragment:JT,lights_toon_pars_fragment:$T,lights_phong_fragment:eA,lights_phong_pars_fragment:tA,lights_physical_fragment:nA,lights_physical_pars_fragment:iA,lights_fragment_begin:aA,lights_fragment_maps:sA,lights_fragment_end:rA,lightprobes_pars_fragment:oA,logdepthbuf_fragment:lA,logdepthbuf_pars_fragment:cA,logdepthbuf_pars_vertex:uA,logdepthbuf_vertex:fA,map_fragment:dA,map_pars_fragment:hA,map_particle_fragment:pA,map_particle_pars_fragment:mA,metalnessmap_fragment:gA,metalnessmap_pars_fragment:_A,morphinstance_vertex:vA,morphcolor_vertex:xA,morphnormal_vertex:SA,morphtarget_pars_vertex:MA,morphtarget_vertex:yA,normal_fragment_begin:EA,normal_fragment_maps:bA,normal_pars_fragment:TA,normal_pars_vertex:AA,normal_vertex:RA,normalmap_pars_fragment:CA,clearcoat_normal_fragment_begin:wA,clearcoat_normal_fragment_maps:DA,clearcoat_pars_fragment:NA,iridescence_pars_fragment:LA,opaque_fragment:UA,packing:OA,premultiplied_alpha_fragment:PA,project_vertex:IA,dithering_fragment:FA,dithering_pars_fragment:zA,roughnessmap_fragment:BA,roughnessmap_pars_fragment:HA,shadowmap_pars_fragment:GA,shadowmap_pars_vertex:VA,shadowmap_vertex:kA,shadowmask_pars_fragment:XA,skinbase_vertex:WA,skinning_pars_vertex:jA,skinning_vertex:qA,skinnormal_vertex:YA,specularmap_fragment:ZA,specularmap_pars_fragment:KA,tonemapping_fragment:QA,tonemapping_pars_fragment:JA,transmission_fragment:$A,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:a1,background_vert:s1,background_frag:r1,backgroundCube_vert:o1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:h1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:_1,linedashed_frag:v1,meshbasic_vert:x1,meshbasic_frag:S1,meshlambert_vert:M1,meshlambert_frag:y1,meshmatcap_vert:E1,meshmatcap_frag:b1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:w1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:L1,points_vert:U1,points_frag:O1,shadow_vert:P1,shadow_frag:I1,sprite_vert:F1,sprite_frag:z1},Me={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Si={basic:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:_n([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:_n([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ot(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:_n([Me.points,Me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:_n([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:_n([Me.common,Me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:_n([Me.sprite,Me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:_n([Me.common,Me.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:_n([Me.lights,Me.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Si.physical={uniforms:_n([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ql={r:0,b:0,g:0},B1=new Ut,ES=new Ge;ES.set(-1,0,0,0,1,0,0,0,1);function H1(t,e,n,i,a,s){const r=new ot(0);let o=a===!0?0:1,l,c,d=null,p=0,u=null;function h(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const y=m.backgroundBlurriness>0;M=e.get(M,y)}return M}function x(m){let M=!1;const y=h(m);y===null?_(r,o):y&&y.isColor&&(_(y,1),M=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(m,M){const y=h(M);y&&y.isCubeTexture?(c===void 0&&(c=new xs(new nl(1,1,1),new Ss({name:"BackgroundCubeMaterial",uniforms:Cr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ES),c.material.toneMapped=tt.getTransfer(y.colorSpace)!==pt,(d!==y||p!==y.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,u=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new xs(new bu(2,2),new Ss({name:"BackgroundMaterial",uniforms:Cr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,u=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,M){m.getRGB(ql,SS(t)),n.buffers.color.setClear(ql.r,ql.g,ql.b,M,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,M=1){r.set(m),o=M,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(r,o)},render:x,addToRenderList:S,dispose:f}}function G1(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(I,H,K,O,X){let L=!1;const U=p(I,O,K,H);s!==U&&(s=U,c(s.object)),L=h(I,O,K,X),L&&x(I,O,K,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,y(I,H,K,O),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function d(I){return t.deleteVertexArray(I)}function p(I,H,K,O){const X=O.wireframe===!0;let L=i[H.id];L===void 0&&(L={},i[H.id]=L);const U=I.isInstancedMesh===!0?I.id:0;let W=L[U];W===void 0&&(W={},L[U]=W);let B=W[K.id];B===void 0&&(B={},W[K.id]=B);let Z=B[X];return Z===void 0&&(Z=u(l()),B[X]=Z),Z}function u(I){const H=[],K=[],O=[];for(let X=0;X<n;X++)H[X]=0,K[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:K,attributeDivisors:O,object:I,attributes:{},index:null}}function h(I,H,K,O){const X=s.attributes,L=H.attributes;let U=0;const W=K.getAttributes();for(const B in W)if(W[B].location>=0){const ae=X[B];let Ee=L[B];if(Ee===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(Ee=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(Ee=I.instanceColor)),ae===void 0||ae.attribute!==Ee||Ee&&ae.data!==Ee.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function x(I,H,K,O){const X={},L=H.attributes;let U=0;const W=K.getAttributes();for(const B in W)if(W[B].location>=0){let ae=L[B];ae===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));const Ee={};Ee.attribute=ae,ae&&ae.data&&(Ee.data=ae.data),X[B]=Ee,U++}s.attributes=X,s.attributesNum=U,s.index=O}function S(){const I=s.newAttributes;for(let H=0,K=I.length;H<K;H++)I[H]=0}function _(I){f(I,0)}function f(I,H){const K=s.newAttributes,O=s.enabledAttributes,X=s.attributeDivisors;K[I]=1,O[I]===0&&(t.enableVertexAttribArray(I),O[I]=1),X[I]!==H&&(t.vertexAttribDivisor(I,H),X[I]=H)}function m(){const I=s.newAttributes,H=s.enabledAttributes;for(let K=0,O=H.length;K<O;K++)H[K]!==I[K]&&(t.disableVertexAttribArray(K),H[K]=0)}function M(I,H,K,O,X,L,U){U===!0?t.vertexAttribIPointer(I,H,K,X,L):t.vertexAttribPointer(I,H,K,O,X,L)}function y(I,H,K,O){S();const X=O.attributes,L=K.getAttributes(),U=H.defaultAttributeValues;for(const W in L){const B=L[W];if(B.location>=0){let Z=X[W];if(Z===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const ae=Z.normalized,Ee=Z.itemSize,se=e.get(Z);if(se===void 0)continue;const z=se.buffer,ie=se.type,ue=se.bytesPerElement,ge=ie===t.INT||ie===t.UNSIGNED_INT||Z.gpuType===Pp;if(Z.isInterleavedBufferAttribute){const oe=Z.data,Ne=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,dt=Z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let we=0;we<B.locationSize;we++)f(B.location+we,oe.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<B.locationSize;we++)_(B.location+we);t.bindBuffer(t.ARRAY_BUFFER,z);for(let we=0;we<B.locationSize;we++)M(B.location+we,Ee/B.locationSize,ie,ae,Ne*ue,(dt+Ee/B.locationSize*we)*ue,ge)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)f(B.location+oe,Z.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<B.locationSize;oe++)_(B.location+oe);t.bindBuffer(t.ARRAY_BUFFER,z);for(let oe=0;oe<B.locationSize;oe++)M(B.location+oe,Ee/B.locationSize,ie,ae,Ee*ue,Ee/B.locationSize*oe*ue,ge)}}else if(U!==void 0){const ae=U[W];if(ae!==void 0)switch(ae.length){case 2:t.vertexAttrib2fv(B.location,ae);break;case 3:t.vertexAttrib3fv(B.location,ae);break;case 4:t.vertexAttrib4fv(B.location,ae);break;default:t.vertexAttrib1fv(B.location,ae)}}}}m()}function R(){w();for(const I in i){const H=i[I];for(const K in H){const O=H[K];for(const X in O){const L=O[X];for(const U in L)d(L[U].object),delete L[U];delete O[X]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const H=i[I.id];for(const K in H){const O=H[K];for(const X in O){const L=O[X];for(const U in L)d(L[U].object),delete L[U];delete O[X]}}delete i[I.id]}function v(I){for(const H in i){const K=i[H];for(const O in K){const X=K[O];if(X[I.id]===void 0)continue;const L=X[I.id];for(const U in L)d(L[U].object),delete L[U];delete X[I.id]}}}function b(I){for(const H in i){const K=i[H],O=I.isInstancedMesh===!0?I.id:0,X=K[O];if(X!==void 0){for(const L in X){const U=X[L];for(const W in U)d(U[W].object),delete U[W];delete X[L]}delete K[O],Object.keys(K).length===0&&delete i[H]}}}function w(){D(),r=!0,s!==a&&(s=a,c(s.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:w,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:m}}function V1(t,e,n){let i;function a(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];n.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function k1(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==Ti&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ti&&v!==bi&&!b&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:A}}function X1(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new _a,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const h=p.length!==0||u||i!==0||a;return a=u,i=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){n=d(p,u,0)},this.setState=function(p,u,h){const x=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,f=t.get(p);if(!a||x===null||x.length===0||s&&!_)s?d(null):c();else{const m=s?0:i,M=m*4;let y=f.clippingState||null;l.value=y,y=d(x,u,M,h);for(let R=0;R!==M;++R)y[R]=n[R];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,u,h,x){const S=p!==null?p.length:0;let _=null;if(S!==0){if(_=l.value,x!==!0||_===null){const f=h+S*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<f)&&(_=new Float32Array(f));for(let M=0,y=h;M!==S;++M,y+=4)r.copy(p[M]).applyMatrix4(m,o),r.normal.toArray(_,y),_[y+3]=r.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class jp extends Ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new _S(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new nl(5,5,5),s=new Ss({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:fr});s.uniforms.tEquirect.value=n;const r=new xs(a,s),o=n.minFilter;return n.minFilter===Ca&&(n.minFilter=wn),new wh(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const g0=256,W1=3,j1=20,bS=256,TS=16,q1=3,Y1=new j,Z1=new ot;class iu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wh(1,10,null),this._boxMesh=new xs(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=Y1}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Z1));const _=new wh(i,a,d);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=x,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(g0,xb(e))}_fromTexture(e,n){e.mapping===Tr||e.mapping===zo?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=_0(e,!1,!1),i=Math.log2(e)-W1;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Tr||e.mapping===zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K1(),this._integrationMaterial=Q1());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/TS);for(let r=0;r<=i;r++){const o=iu.lodToRoughness(r,i);if(r>i-q1)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(bS*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=J1());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function _0(t,e,n){return new jp(t,{minFilter:Ca,generateMipmaps:e,type:wi,colorSpace:Kc,depthBuffer:n})}function il(t,e,n){return new Ss({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:Nn,blending:fr,depthTest:!1,depthWrite:!1})}function K1(){return il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bS}u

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
	`)}function Q1(){return il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:TS}},`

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
	`)}function J1(){return il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j1}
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
	`)}function v0(){return il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(){return il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $1(t){let e=new WeakMap,n=new WeakMap,i=null;function a(u,h=!1){return u==null?null:h?r(u):s(u)}function s(u){if(u&&u.isTexture){const h=u.mapping;if(h===hf||h===pf)if(e.has(u)){const x=e.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const S=new jp(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,x=h===hf||h===pf,S=h===Tr||h===zo;if(x||S){let _=n.get(u);const f=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new iu(t)),_=x?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const m=u.image;return x&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new iu(t)),_=x?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",d),_.texture):null}}}return u}function o(u,h){return h===hf?u.mapping=Tr:h===pf&&(u.mapping=zo),u}function l(u){let h=0;const x=6;for(let S=0;S<x;S++)u[S]!==void 0&&h++;return h===x}function c(u){const h=u.target;h.removeEventListener("dispose",c);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function d(u){const h=u.target;h.removeEventListener("dispose",d);const x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function eR(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&gc("WebGLRenderer: "+i+" extension not supported."),a}}}function tR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete a[x.id],r.unregister(x);const S=s.get(x);S&&(e.remove(S),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,S){return a[S.id]!==void 0||(S.addEventListener("dispose",o),a[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function d(x){const S=x.attributes;for(const _ in S)e.update(S[_],t.ARRAY_BUFFER)}function p(x){const S=x.index,_=x.attributes.position;let f=0;if(_===void 0)return;const m=S!==null?S.array.length:_.array.length/3-1,M=_.count>=65535?gS:mS,y=new M(Math.ceil(m/3)*6,1),R=y.array;if(S!==null){const v=S.array;f=S.version;for(let b=0,w=0;b<m;b+=3){const D=v[b+0],I=v[b+1],H=v[b+2];R[w++]=D,R[w++]=I,R[w++]=I,R[w++]=H,R[w++]=H,R[w++]=D}}else{f=_.version;for(let v=0,b=0;v<m;v+=3){const w=v+0,D=v+1,I=v+2;R[b++]=w,R[b++]=D,R[b++]=D,R[b++]=I,R[b++]=I,R[b++]=w}}y.version=f;const A=s.get(x);A&&e.remove(A),s.set(x,y)}function u(x){const S=s.get(x);if(S){const _=x.index;_!==null&&S.version<_.version&&p(x)}else p(x);return s.get(x)}function h(){for(const x in a){const S=a[x].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function nR(t,e,n){let i;function a(p){i=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,u){t.drawElements(i,u,s,p*r),n.update(u,i,1)}function c(p,u,h){h!==0&&(t.drawElementsInstanced(i,u,s,p*r,h),n.update(u,i,h))}function d(p,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,h);let S=0;for(let _=0;_<h;_++)S+=u[_];n.update(S,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function iR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function aR(t,e,n){const i=new WeakMap,a=new Lt;function s(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==p){let D=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",D)};var h=D;u!==void 0&&u.texture.dispose();const x=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;x===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let R=o.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const v=new Float32Array(R*A*4*p),b=new dS(v,R,A,p);b.type=bi,b.needsUpdate=!0;const w=y*4;for(let I=0;I<p;I++){const H=f[I],K=m[I],O=M[I],X=R*A*4*I;for(let L=0;L<H.count;L++){const U=L*w;x===!0&&(a.fromBufferAttribute(H,L),v[X+U+0]=a.x,v[X+U+1]=a.y,v[X+U+2]=a.z,v[X+U+3]=0),S===!0&&(a.fromBufferAttribute(K,L),v[X+U+4]=a.x,v[X+U+5]=a.y,v[X+U+6]=a.z,v[X+U+7]=0),_===!0&&(a.fromBufferAttribute(O,L),v[X+U+8]=a.x,v[X+U+9]=a.y,v[X+U+10]=a.z,v[X+U+11]=O.itemSize===4?a.w:1)}}u={count:p,texture:b,size:new at(R,A)},i.set(o,u),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const S=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function sR(t,e,n,i,a){let s=new WeakMap;function r(c){const d=a.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return u}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:r,dispose:o}}const rR={[qx]:"LINEAR_TONE_MAPPING",[Yx]:"REINHARD_TONE_MAPPING",[Zx]:"CINEON_TONE_MAPPING",[Kx]:"ACES_FILMIC_TONE_MAPPING",[Jx]:"AGX_TONE_MAPPING",[$x]:"NEUTRAL_TONE_MAPPING",[Qx]:"CUSTOM_TONE_MAPPING"};function oR(t,e,n,i,a,s){const r=new Ri(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new mi;d.setAttribute("position",new hi([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new hi([0,2,0,0,2,0],2));const p=new MS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xs(d,p),h=new nT(-1,1,1,-1,0,1);let x=null,S=null,_=!1,f,m=null,M=[],y=!1;this.setSize=function(R,A){r.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let v=0;v<M.length;v++){const b=M[v];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;const A=r.width,v=r.height;M.length>0&&o===null&&(o=new Ri(A,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(A,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&M.some(w=>w.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new Rr(A,v),s===!0&&(c.format=wa,c.type=Ar)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let w=0;w<M.length;w++){const D=M[w];D.setSize&&D.setSize(A,v),b&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(R,A){if(_||R.toneMapping===$i&&M.length===0)return!1;if(m=A,A!==null){const v=A.width,b=A.height;(r.width!==v||r.height!==b)&&this.setSize(v,b)}return y===!1&&R.setRenderTarget(r),f=R.toneMapping,R.toneMapping=$i,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=f,_=!0;let v=r,b=o;for(let w=0;w<M.length;w++){const D=M[w];D.enabled!==!1&&(D.render(R,b,v,A),D.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(x!==R.outputColorSpace||S!==R.toneMapping){x=R.outputColorSpace,S=R.toneMapping,p.defines={},tt.getTransfer(x)===pt&&(p.defines.SRGB_TRANSFER="");const w=rR[S];w&&(p.defines[w]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(m),R.render(u,h),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}const AS=new Sn,RS=new Rr(1,1),CS=new vS(1),wS=new dS,DS=new Rb,NS=new _S,S0=[],M0=[],y0=new Float32Array(16),E0=new Float32Array(9),b0=new Float32Array(4);function Br(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=S0[a];if(s===void 0&&(s=new Float32Array(a),S0[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(s,o)}return s}function qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Tu(t,e){let n=M0[e];n===void 0&&(n=new Int32Array(e),M0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function lR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function cR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function uR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(qt(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function fR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function dR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;b0.set(i),t.uniformMatrix2fv(this.addr,!1,b0),Yt(n,i)}}function hR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;E0.set(i),t.uniformMatrix3fv(this.addr,!1,E0),Yt(n,i)}}function pR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;y0.set(i),t.uniformMatrix4fv(this.addr,!1,y0),Yt(n,i)}}function mR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function gR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function _R(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function vR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function xR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function SR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function MR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function yR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function Au(t){return t.version===0&&(t.compareFunction=uS,t.needsUpdate=!0),t}function ER(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=Au(RS):s=AS,n.setTexture2D(e||s,a)}function bR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||DS,a)}function TR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Au(CS):s=NS,n.setTextureCube(e||s,a)}function AR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||wS,a)}function RR(t){switch(t){case 5126:return lR;case 35664:return cR;case 35665:return uR;case 35666:return fR;case 35674:return dR;case 35675:return hR;case 35676:return pR;case 5124:case 35670:return mR;case 35667:case 35671:return gR;case 35668:case 35672:return _R;case 35669:case 35673:return vR;case 5125:return xR;case 36294:return SR;case 36295:return MR;case 36296:return yR;case 35678:case 36198:case 36298:case 36306:case 35682:return ER;case 35679:case 36299:case 36307:return bR;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return AR}}function CR(t,e){t.uniform1fv(this.addr,e)}function wR(t,e){const n=Br(e,this.size,2);t.uniform2fv(this.addr,n)}function DR(t,e){const n=Br(e,this.size,3);t.uniform3fv(this.addr,n)}function NR(t,e){const n=Br(e,this.size,4);t.uniform4fv(this.addr,n)}function LR(t,e){const n=Br(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function UR(t,e){const n=Br(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function OR(t,e){const n=Br(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PR(t,e){t.uniform1iv(this.addr,e)}function IR(t,e){t.uniform2iv(this.addr,e)}function FR(t,e){t.uniform3iv(this.addr,e)}function zR(t,e){t.uniform4iv(this.addr,e)}function BR(t,e){t.uniform1uiv(this.addr,e)}function HR(t,e){t.uniform2uiv(this.addr,e)}function GR(t,e){t.uniform3uiv(this.addr,e)}function VR(t,e){t.uniform4uiv(this.addr,e)}function kR(t,e,n){const i=this.cache,a=e.length,s=Tu(n,a);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Au(RS):r=AS;for(let o=0;o!==a;++o)n.setTexture2D(e[o]||r,s[o])}function XR(t,e,n){const i=this.cache,a=e.length,s=Tu(n,a);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||DS,s[r])}function WR(t,e,n){const i=this.cache,a=e.length,s=Tu(n,a);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Au(CS):r=NS;for(let o=0;o!==a;++o)n.setTextureCube(e[o]||r,s[o])}function jR(t,e,n){const i=this.cache,a=e.length,s=Tu(n,a);qt(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||wS,s[r])}function qR(t){switch(t){case 5126:return CR;case 35664:return wR;case 35665:return DR;case 35666:return NR;case 35674:return LR;case 35675:return UR;case 35676:return OR;case 5124:case 35670:return PR;case 35667:case 35671:return IR;case 35668:case 35672:return FR;case 35669:case 35673:return zR;case 5125:return BR;case 36294:return HR;case 36295:return GR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return kR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return jR}}class YR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=RR(n.type)}}class ZR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qR(n.type)}}class KR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,n[o.id],i)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function T0(t,e){t.seq.push(e),t.map[e.id]=e}function QR(t,e,n){const i=t.name,a=i.length;for(Hf.lastIndex=0;;){const s=Hf.exec(i),r=Hf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){T0(n,c===void 0?new YR(o,t,e):new ZR(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new KR(o),T0(n,p)),n=p}}}class _c{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(n,r),l=e.getUniformLocation(n,o.name);QR(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function A0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const JR=37297;let $R=0;function eC(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const R0=new Ge;function tC(t){tt._getMatrix(R0,tt.workingColorSpace,t);const e=`mat3( ${R0.elements.map(n=>n.toFixed(4))} )`;switch(tt.getTransfer(t)){case Qc:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function C0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+eC(t.getShaderSource(e),o)}else return s}function nC(t,e){const n=tC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iC={[qx]:"Linear",[Yx]:"Reinhard",[Zx]:"Cineon",[Kx]:"ACESFilmic",[Jx]:"AgX",[$x]:"Neutral",[Qx]:"Custom"};function aC(t,e){const n=iC[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Yl=new j;function sC(){tt.getLuminanceCoefficients(Yl);const t=Yl.x.toFixed(4),e=Yl.y.toFixed(4),n=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rC(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function oC(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function lC(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function ro(t){return t!==""}function w0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(t){return t.replace(cC,uC)}function uC(t,e){const n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(n)}const fC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(t){return t.replace(fC,dC)}function dC(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function L0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const hC={[fc]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function pC(t){return hC[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mC={[zo]:"ENVMAP_MODE_REFRACTION"};function gC(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":mC[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _C={[jx]:"ENVMAP_BLENDING_MULTIPLY",[nb]:"ENVMAP_BLENDING_MIX",[ib]:"ENVMAP_BLENDING_ADD"};function vC(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":_C[t.combine]||"ENVMAP_BLENDING_NONE"}function xC(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=pC(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=gC(n),p=vC(n),u=rC(n),h=oC(s),x=a.createProgram();let S,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(ro).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(ro).join(`
`),_.length>0&&(_+=`
`)):(S=[L0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),_=[L0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?qe.tonemapping_pars_fragment:"",n.toneMapping!==$i?aC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,nC("linearToOutputTexel",n.outputColorSpace),sC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ro).join(`
`)),r=Dh(r),r=w0(r,n),r=D0(r,n),o=Dh(o),o=w0(o,n),o=D0(o,n),r=N0(r),o=N0(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===Gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=f+S+r,M=f+_+o,y=A0(a,a.VERTEX_SHADER,m),R=A0(a,a.FRAGMENT_SHADER,M);a.attachShader(x,y),a.attachShader(x,R),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(D){if(t.debug.checkShaderErrors){const I=a.getProgramInfoLog(x)||"",H=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(R)||"",O=I.trim(),X=H.trim(),L=K.trim();let U=!0,W=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,R);else{const B=C0(a,y,"vertex"),Z=C0(a,R,"fragment");ct("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+B+`
`+Z)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(X===""||L==="")&&(W=!1);W&&(D.diagnostics={runnable:U,programLog:O,vertexShader:{log:X,prefix:S},fragmentShader:{log:L,prefix:_}})}a.deleteShader(y),a.deleteShader(R),v=new _c(a,x),b=lC(a,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(x,JR)),w},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$R++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=R,this}let SC=0;class MC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new yC(e),n.set(e,i)),i}}class yC{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}}function EC(t){return t===_s||t===Yc||t===Zc}function bC(t,e,n,i,a,s){const r=new hS,o=new MC,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,b,w,D,I,H){const K=D.fog,O=I.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||X,L),W=u[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=Z!==void 0?Z.length:0;let Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let se,z,ie,ue;if(W){const Se=Si[W];se=Se.vertexShader,z=Se.fragmentShader}else{se=v.vertexShader,z=v.fragmentShader;const Se=o.getVertexShaderStage(v),ht=o.getFragmentShaderStage(v);o.update(v,Se,ht),ie=Se.id,ue=ht.id}const ge=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,we=!!v.map,Oe=!!v.matcap,Ye=!!U,Fe=Ye&&U.isPMREMTexture===!0,be=!!v.aoMap,Ze=!!v.lightMap,wt=!!v.bumpMap&&v.wireframe===!1,st=!!v.normalMap,hn=!!v.displacementMap,zt=!!v.emissiveMap,En=!!v.metalnessMap,pn=!!v.roughnessMap,mn=v.anisotropy>0,F=v.clearcoat>0,bn=v.diffuseRoughness>0,xt=v.dispersion>0,yt=v.retroreflectivity>0,q=v.iridescence>0,He=v.sheen>0,Te=v.transmission>0,Le=mn&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,re=bn&&!!v.diffuseRoughnessMap,te=q&&!!v.iridescenceMap,fe=q&&!!v.iridescenceThicknessMap,ve=He&&!!v.sheenColorMap,J=He&&!!v.sheenRoughnessMap,$=!!v.specularMap,pe=!!v.specularColorMap,N=!!v.specularIntensityMap,ee=Te&&!!v.transmissionMap,Q=Te&&!!v.thicknessMap,me=!!v.gradientMap,ce=!!v.alphaMap,de=v.alphaTest>0,Ue=!!v.alphaHash,je=!!v.extensions;let le=$i;v.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(le=t.toneMapping);const Pe=Fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,We={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:z,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:ge===null?t.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:Oe,envMap:Ye,envMapMode:Ye&&U.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Pe.length-1:null,envMapSize:Fe?Pe[0].width:null,aoMap:be,lightMap:Ze,bumpMap:wt,normalMap:st,displacementMap:hn,emissiveMap:zt,normalMapObjectSpace:st&&v.normalMapType===rb,normalMapTangentSpace:st&&v.normalMapType===Hg,packedNormalMap:st&&v.normalMapType===Hg&&EC(v.normalMap.format),metalnessMap:En,roughnessMap:pn,anisotropy:mn,anisotropyMap:Le,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:bn,diffuseRoughnessMap:re,dispersion:xt,retroreflection:yt,iridescence:q,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:He,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:$,specularColorMap:pe,specularIntensityMap:N,transmission:Te,transmissionMap:ee,thicknessMap:Q,gradientMap:me,opaque:v.transparent===!1&&v.blending===yo&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:Ue,combine:v.combine,mapUv:we&&h(v.map.channel),aoMapUv:be&&h(v.aoMap.channel),lightMapUv:Ze&&h(v.lightMap.channel),bumpMapUv:wt&&h(v.bumpMap.channel),normalMapUv:st&&h(v.normalMap.channel),displacementMapUv:hn&&h(v.displacementMap.channel),emissiveMapUv:zt&&h(v.emissiveMap.channel),metalnessMapUv:En&&h(v.metalnessMap.channel),roughnessMapUv:pn&&h(v.roughnessMap.channel),anisotropyMapUv:Le&&h(v.anisotropyMap.channel),clearcoatMapUv:C&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(v.sheenRoughnessMap.channel),specularMapUv:$&&h(v.specularMap.channel),specularColorMapUv:pe&&h(v.specularColorMap.channel),specularIntensityMapUv:N&&h(v.specularIntensityMap.channel),transmissionMapUv:ee&&h(v.transmissionMap.channel),thicknessMapUv:Q&&h(v.thicknessMap.channel),alphaMapUv:ce&&h(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(st||mn),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(we||ce),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:le,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wi,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function S(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)b.push(w),b.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(_(b,v),f(b,v),b.push(t.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){const b=u[v.type];let w;if(b){const D=Si[b];w=Qb.clone(D.uniforms)}else w=v.uniforms;return w}function M(v,b){let w=d.get(b);return w!==void 0?++w.usedTimes:(w=new xC(t,b,v,a),c.push(w),d.set(b,w)),w}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:m,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:A}}function TC(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function i(r){t.delete(r)}function a(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function AC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function U0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function O0(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,x,S,_,f){let m=t[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:x,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:f},t[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=x,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=_,m.group=f),e++,m}function l(u,h,x,S,_,f,m){m.reversedDepth===!0&&(_=-_);const M=o(u,h,x,S,_,f);x.transmission>0?i.push(M):x.transparent===!0?a.push(M):n.push(M)}function c(u,h,x,S,_,f){const m=o(u,h,x,S,_,f);x.transmission>0?i.unshift(m):x.transparent===!0?a.unshift(m):n.unshift(m)}function d(u,h){n.length>1&&n.sort(u||AC),i.length>1&&i.sort(h||U0),a.length>1&&a.sort(h||U0)}function p(){for(let u=e,h=t.length;u<h;u++){const x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:p,sort:d}}function RC(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new O0,t.set(i,[r])):a>=s.length?(r=new O0,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function CC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new j,color:new ot};break;case"SpotLight":n={position:new j,direction:new j,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function wC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let DC=0;function NC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function LC(t){const e=new CC,n=wC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);const a=new j,s=new Ut,r=new Ut;function o(c){let d=0,p=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let h=0,x=0,S=0,_=0,f=0,m=0,M=0,y=0,R=0,A=0,v=0,b=0,w=0,D=0;c.sort(NC);for(let H=0,K=c.length;H<K;H++){const O=c[H],X=O.color,L=O.intensity,U=O.distance;let W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===_s?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=X.r*L,p+=X.g*L,u+=X.b*L;else if(O.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(O.sh.coefficients[B],L);D++}else if(O.isSunLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const Z=O.shadow,ae=n.get(O);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=ae,i.sunShadowMap[x]=W;const Ee=Z.getViewportCount();for(let se=0;se<Ee;se++)i.sunShadowMatrix[S+se]=Z.getMatrix(se),i.sunShadowCascade[S+se]=Z._cascadeData[se];S+=Ee,x++}i.sun[h]=B,h++}else if(O.isDirectionalLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const Z=O.shadow,ae=n.get(O);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,i.directionalShadow[_]=ae,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=O.shadow.matrix,R++}i.directional[_]=B,_++}else if(O.isSpotLight){const B=e.get(O);B.position.setFromMatrixPosition(O.matrixWorld),B.color.copy(X).multiplyScalar(L),B.distance=U,B.coneCos=Math.cos(O.angle),B.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),B.decay=O.decay,i.spot[m]=B;const Z=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,Z.updateMatrices(O),O.castShadow&&w++),i.spotLightMatrix[m]=Z.matrix,O.castShadow){const ae=n.get(O);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,i.spotShadow[m]=ae,i.spotShadowMap[m]=W,v++}m++}else if(O.isRectAreaLight){const B=e.get(O);B.color.copy(X).multiplyScalar(L),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=B,M++}else if(O.isPointLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),B.distance=O.distance,B.decay=O.decay,O.castShadow){const Z=O.shadow,ae=n.get(O);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,ae.shadowCameraNear=Z.camera.near,ae.shadowCameraFar=Z.camera.far,i.pointShadow[f]=ae,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=O.shadow.matrix,A++}i.point[f]=B,f++}else if(O.isHemisphereLight){const B=e.get(O);B.skyColor.copy(O.color).multiplyScalar(L),B.groundColor.copy(O.groundColor).multiplyScalar(L),i.hemi[y]=B,y++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;const I=i.hash;(I.sunLength!==h||I.directionalLength!==_||I.pointLength!==f||I.spotLength!==m||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==D)&&(i.sun.length=h,i.directional.length=_,i.spot.length=m,i.rectArea.length=M,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=D,I.sunLength=h,I.directionalLength=_,I.pointLength=f,I.spotLength=m,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=D,i.version=DC++)}function l(c,d){let p=0,u=0,h=0,x=0,S=0,_=0;const f=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const y=c[m];if(y.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),p++}else if(y.isDirectionalLight){const R=i.directional[u];R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),u++}else if(y.isSpotLight){const R=i.spot[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),x++}else if(y.isRectAreaLight){const R=i.rectArea[S];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){const R=i.point[h];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){const R=i.hemi[_];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function P0(t){const e=new LC(t),n=[],i=[],a=[];function s(p){d.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(n,p)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function UC(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new P0(t),e.set(a,[o])):s>=r.length?(o=new P0(t),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const OC=`void main() {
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
}`,IC=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],FC=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],I0=new Ut,$r=new j,Gf=new j;function zC(t,e,n){let i=new eu;const a=new at,s=new at,r=new Lt,o=new eT,l=new tT,c={},d=n.maxTextureSize,p={[gs]:Nn,[Nn]:gs,[Wi]:Wi},u=new Ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:OC,fragmentShader:PC}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const x=new mi;x.setAttribute("position",new Ba(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new xs(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let f=this.type;this.render=function(A,v,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===BE&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fc);const w=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),H=t.state;H.setBlending(fr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const K=f!==this.type;K&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(X=>X.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,X=A.length;O<X;O++){const L=A[O],U=L.shadow;if(U===void 0){ze("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);const W=U.getFrameExtents();a.multiply(W),s.copy(U.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/W.x),a.x=s.x*W.x,U.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/W.y),a.y=s.y*W.y,U.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||K===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===so){if(L.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ri(a.x,a.y,{format:_s,type:wi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Rr(a.x,a.y,bi),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=Xa,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else L.isPointLight?(U.map=new jp(a.x),U.map.depthTexture=new vS(a.x,Ci)):(U.map=new Ri(a.x,a.y),U.map.depthTexture=new Rr(a.x,a.y,Ci)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=Xa,this.type===fc?(U.map.depthTexture.compareFunction=B?cS:lS,U.map.depthTexture.minFilter=wn,U.map.depthTexture.magFilter=wn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);const Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,b);const ae=U.camera.layers.mask&4294967294?U.camera.layers:b.layers;for(let Ee=0;Ee<Z;Ee++){const se=U.getCamera(Ee);if(L.isPointLight){const z=U.camera,ie=U.matrix,ue=L.distance||z.far;ue!==z.far&&(z.far=ue,z.updateProjectionMatrix()),$r.setFromMatrixPosition(L.matrixWorld),z.position.copy($r),Gf.copy(z.position),Gf.add(IC[Ee]),z.up.copy(FC[Ee]),z.lookAt(Gf),z.updateMatrixWorld(),ie.makeTranslation(-$r.x,-$r.y,-$r.z),I0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(I0,z.coordinateSystem,z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,Ee),t.clear();else{Ee===0&&(t.setRenderTarget(U.map),t.clear());const z=U.getViewport(Ee);r.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),H.viewport(r)}i=U.getFrustum(Ee),y(v,b,se,L,ae,this.type)}U.isPointLightShadow!==!0&&this.type===so&&m(U,b),U.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(w,D,I)};function m(A,v){const b=e.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ri(a.x,a.y,{format:_s,type:wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,b,u,S,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,b,h,S,null)}function M(A,v,b,w){let D=null;const I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)D=I;else if(D=b.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const H=D.uuid,K=v.uuid;let O=c[H];O===void 0&&(O={},c[H]=O);let X=O[K];X===void 0&&(X=D.clone(),O[K]=X,v.addEventListener("dispose",R)),D=X}if(D.visible=v.visible,D.wireframe=v.wireframe,w===so?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:p[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const H=t.properties.get(D);H.light=b}return D}function y(A,v,b,w,D,I){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===so)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const O=e.update(A),X=A.material;if(Array.isArray(X)){const L=O.groups;for(let U=0,W=L.length;U<W;U++){const B=L[U],Z=X[B.materialIndex];if(Z&&Z.visible){const ae=M(A,Z,w,I);A.onBeforeShadow(t,A,v,b,O,ae,B),t.renderBufferDirect(b,null,O,ae,A,B),A.onAfterShadow(t,A,v,b,O,ae,B)}}}else if(X.visible){const L=M(A,X,w,I);A.onBeforeShadow(t,A,v,b,O,L,null),t.renderBufferDirect(b,null,O,L,A,null),A.onAfterShadow(t,A,v,b,O,L,null)}}const K=A.children;for(let O=0,X=K.length;O<X;O++)y(K[O],v,b,w,D,I)}function R(A){A.target.removeEventListener("dispose",R);for(const b in c){const w=c[b],D=A.target.uuid;D in w&&(w[D].dispose(),delete w[D])}}}function BC(t,e){function n(){let N=!1;const ee=new Lt;let Q=null;const me=new Lt(0,0,0,0);return{setMask:function(ce){Q!==ce&&!N&&(t.colorMask(ce,ce,ce,ce),Q=ce)},setLocked:function(ce){N=ce},setClear:function(ce,de,Ue,je,le){le===!0&&(ce*=je,de*=je,Ue*=je),ee.set(ce,de,Ue,je),me.equals(ee)===!1&&(t.clearColor(ce,de,Ue,je),me.copy(ee))},reset:function(){N=!1,Q=null,me.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,Q=null,me=null,ce=null;return{setReversed:function(de){if(ee!==de){const Ue=e.get("EXT_clip_control");de?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ee=de;const je=ce;ce=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(de){de?oe(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(de){Q!==de&&!N&&(t.depthMask(de),Q=de)},setFunc:function(de){if(ee&&(de=_b[de]),me!==de){switch(de){case Vd:t.depthFunc(t.NEVER);break;case kd:t.depthFunc(t.ALWAYS);break;case Xd:t.depthFunc(t.LESS);break;case Fo:t.depthFunc(t.LEQUAL);break;case Wd:t.depthFunc(t.EQUAL);break;case jd:t.depthFunc(t.GEQUAL);break;case qd:t.depthFunc(t.GREATER);break;case Yd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=de}},setLocked:function(de){N=de},setClear:function(de){ce!==de&&(ce=de,ee&&(de=1-de),t.clearDepth(de))},reset:function(){N=!1,Q=null,me=null,ce=null,ee=!1}}}function a(){let N=!1,ee=null,Q=null,me=null,ce=null,de=null,Ue=null,je=null,le=null;return{setTest:function(Pe){N||(Pe?oe(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(Pe){ee!==Pe&&!N&&(t.stencilMask(Pe),ee=Pe)},setFunc:function(Pe,We,Se){(Q!==Pe||me!==We||ce!==Se)&&(t.stencilFunc(Pe,We,Se),Q=Pe,me=We,ce=Se)},setOp:function(Pe,We,Se){(de!==Pe||Ue!==We||je!==Se)&&(t.stencilOp(Pe,We,Se),de=Pe,Ue=We,je=Se)},setLocked:function(Pe){N=Pe},setClear:function(Pe){le!==Pe&&(t.clearStencil(Pe),le=Pe)},reset:function(){N=!1,ee=null,Q=null,me=null,ce=null,de=null,Ue=null,je=null,le=null}}}const s=new n,r=new i,o=new a;let l={};const c=new WeakMap;let d={},p={},u={},h=new WeakMap,x=[],S=null,_=!1,f=null,m=null,M=null,y=null,R=null,A=null,v=null,b=new ot(0,0,0),w=0,D=!1,I=null,H=null,K=null,O=null,X=null;const L=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=W>=2);let Z=null,ae={};const Ee=t.getParameter(t.SCISSOR_BOX),se=t.getParameter(t.VIEWPORT),z=new Lt().fromArray(Ee),ie=new Lt().fromArray(se);function ue(N,ee,Q,me){const ce=new Uint8Array(4),de=t.createTexture();t.bindTexture(N,de),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<Q;Ue++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(ee+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return de}const ge={};ge[t.TEXTURE_2D]=ue(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=ue(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[t.TEXTURE_2D_ARRAY]=ue(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=ue(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(t.DEPTH_TEST),r.setFunc(Fo),wt(!1),st(Ig),oe(t.CULL_FACE),be(fr);function oe(N){d[N]!==!0&&(t.enable(N),d[N]=!0)}function Ne(N){d[N]!==!1&&(t.disable(N),d[N]=!1)}function dt(N,ee){return u[N]!==ee?(t.bindFramebuffer(N,ee),u[N]=ee,N===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ee),N===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ee),!0):!1}function we(N,ee){let Q=x,me=!1;if(N){Q=h.get(ee),Q===void 0&&(Q=[],h.set(ee,Q));const ce=N.textures;if(Q.length!==ce.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let de=0,Ue=ce.length;de<Ue;de++)Q[de]=t.COLOR_ATTACHMENT0+de;Q.length=ce.length,me=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,me=!0);me&&t.drawBuffers(Q)}function Oe(N){return S!==N?(t.useProgram(N),S=N,!0):!1}const Ye={[ss]:t.FUNC_ADD,[HE]:t.FUNC_SUBTRACT,[GE]:t.FUNC_REVERSE_SUBTRACT};Ye[VE]=t.MIN,Ye[kE]=t.MAX;const Fe={[XE]:t.ZERO,[Gd]:t.ONE,[WE]:t.SRC_COLOR,[Op]:t.SRC_ALPHA,[QE]:t.SRC_ALPHA_SATURATE,[ZE]:t.DST_COLOR,[qE]:t.DST_ALPHA,[jE]:t.ONE_MINUS_SRC_COLOR,[qc]:t.ONE_MINUS_SRC_ALPHA,[KE]:t.ONE_MINUS_DST_COLOR,[YE]:t.ONE_MINUS_DST_ALPHA,[JE]:t.CONSTANT_COLOR,[$E]:t.ONE_MINUS_CONSTANT_COLOR,[eb]:t.CONSTANT_ALPHA,[tb]:t.ONE_MINUS_CONSTANT_ALPHA};function be(N,ee,Q,me,ce,de,Ue,je,le,Pe){if(N===fr){_===!0&&(Ne(t.BLEND),_=!1);return}if(_===!1&&(oe(t.BLEND),_=!0),N!==Wx){if(N!==f||Pe!==D){if((m!==ss||R!==ss)&&(t.blendEquation(t.FUNC_ADD),m=ss,R=ss),Pe)switch(N){case yo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fg:t.blendFunc(t.ONE,t.ONE);break;case zg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",N);break}else switch(N){case yo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case zg:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",N);break}M=null,y=null,A=null,v=null,b.set(0,0,0),w=0,f=N,D=Pe}return}ce=ce||ee,de=de||Q,Ue=Ue||me,(ee!==m||ce!==R)&&(t.blendEquationSeparate(Ye[ee],Ye[ce]),m=ee,R=ce),(Q!==M||me!==y||de!==A||Ue!==v)&&(t.blendFuncSeparate(Fe[Q],Fe[me],Fe[de],Fe[Ue]),M=Q,y=me,A=de,v=Ue),(je.equals(b)===!1||le!==w)&&(t.blendColor(je.r,je.g,je.b,le),b.copy(je),w=le),f=N,D=!1}function Ze(N,ee){N.side===Wi?Ne(t.CULL_FACE):oe(t.CULL_FACE);let Q=N.side===Nn;ee&&(Q=!Q),wt(Q),N.blending===yo&&N.transparent===!1?be(fr):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){I!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),I=N)}function st(N){N!==FE?(oe(t.CULL_FACE),N!==H&&(N===Ig?t.cullFace(t.BACK):N===zE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),H=N}function hn(N){N!==K&&(U&&t.lineWidth(N),K=N)}function zt(N,ee,Q){N?(oe(t.POLYGON_OFFSET_FILL),(O!==ee||X!==Q)&&(O=ee,X=Q,r.getReversed()&&(ee=-ee,Q=-Q),t.polygonOffset(ee,Q))):Ne(t.POLYGON_OFFSET_FILL)}function En(N){N?oe(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function pn(N){N===void 0&&(N=t.TEXTURE0+L-1),Z!==N&&(t.activeTexture(N),Z=N)}function mn(N,ee,Q){Q===void 0&&(Z===null?Q=t.TEXTURE0+L-1:Q=Z);let me=ae[Q];me===void 0&&(me={type:void 0,texture:void 0},ae[Q]=me),(me.type!==N||me.texture!==ee)&&(Z!==Q&&(t.activeTexture(Q),Z=Q),t.bindTexture(N,ee||ge[N]),me.type=N,me.texture=ee)}function F(){const N=ae[Z];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function bn(){try{t.compressedTexImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function xt(){try{t.compressedTexImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function yt(){try{t.texSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function q(){try{t.texSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function He(){try{t.compressedTexSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Le(){try{t.texStorage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function C(){try{t.texStorage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function E(){try{t.texImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function G(){try{t.texImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function re(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function te(N,ee){p[N]!==ee&&(t.pixelStorei(N,ee),p[N]=ee)}function fe(N){z.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function ve(N){ie.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ie.copy(N))}function J(N,ee){let Q=c.get(ee);Q===void 0&&(Q=new WeakMap,c.set(ee,Q));let me=Q.get(N);me===void 0&&(me=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,me,me),Q.set(N,me))}function $(N,ee,Q){const ce=c.get(ee).get(N);l[ce]!==Q&&(t.bindBufferBase(t.UNIFORM_BUFFER,ce,Q),l[ce]=Q)}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},Z=null,ae={},u={},l={},h=new WeakMap,x=[],S=null,_=!1,f=null,m=null,M=null,y=null,R=null,A=null,v=null,b=new ot(0,0,0),w=0,D=!1,I=null,H=null,K=null,O=null,X=null,z.set(0,0,t.canvas.width,t.canvas.height),ie.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:oe,disable:Ne,bindFramebuffer:dt,drawBuffers:we,useProgram:Oe,setBlending:be,setMaterial:Ze,setFlipSided:wt,setCullFace:st,setLineWidth:hn,setPolygonOffset:zt,setScissorTest:En,activeTexture:pn,bindTexture:mn,unbindTexture:F,compressedTexImage2D:bn,compressedTexImage3D:xt,texImage2D:E,texImage3D:G,pixelStorei:te,getParameter:re,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Le,texStorage3D:C,texSubImage2D:yt,texSubImage3D:q,compressedTexSubImage2D:He,compressedTexSubImage3D:Te,scissor:fe,viewport:ve,reset:pe}}function HC(t,e,n,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,d=new WeakMap,p=new Set;let u;const h=new WeakMap,x=new Set,S=new FinalizationRegistry(C=>x.delete(C));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return _?new OffscreenCanvas(C,E):$c("canvas")}function m(C,E,G){let re=1;const te=Le(C);if((te.width>G||te.height>G)&&(re=G/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const fe=Math.floor(re*te.width),ve=Math.floor(re*te.height);u===void 0&&(u=f(fe,ve));const J=E?f(fe,ve):u;return J.width=fe,J.height=ve,J.getContext("2d").drawImage(C,0,0,fe,ve),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+ve+")."),J}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){t.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,E,G,re,te,fe=!1){if(C!==null){if(t[C]!==void 0)return t[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(G===t.FLOAT&&(J=t.R32F),G===t.HALF_FLOAT&&(J=t.R16F),G===t.UNSIGNED_BYTE&&(J=t.R8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),G===t.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),E===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.R8UI),G===t.UNSIGNED_SHORT&&(J=t.R16UI),G===t.UNSIGNED_INT&&(J=t.R32UI),G===t.BYTE&&(J=t.R8I),G===t.SHORT&&(J=t.R16I),G===t.INT&&(J=t.R32I)),E===t.RG&&(G===t.FLOAT&&(J=t.RG32F),G===t.HALF_FLOAT&&(J=t.RG16F),G===t.UNSIGNED_BYTE&&(J=t.RG8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),G===t.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RG8UI),G===t.UNSIGNED_SHORT&&(J=t.RG16UI),G===t.UNSIGNED_INT&&(J=t.RG32UI),G===t.BYTE&&(J=t.RG8I),G===t.SHORT&&(J=t.RG16I),G===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RGB8UI),G===t.UNSIGNED_SHORT&&(J=t.RGB16UI),G===t.UNSIGNED_INT&&(J=t.RGB32UI),G===t.BYTE&&(J=t.RGB8I),G===t.SHORT&&(J=t.RGB16I),G===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),G===t.UNSIGNED_INT&&(J=t.RGBA32UI),G===t.BYTE&&(J=t.RGBA8I),G===t.SHORT&&(J=t.RGBA16I),G===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(G===t.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),G===t.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),G===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){const $=fe?Qc:tt.getTransfer(te);G===t.FLOAT&&(J=t.RGBA32F),G===t.HALF_FLOAT&&(J=t.RGBA16F),G===t.UNSIGNED_BYTE&&(J=$===pt?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),G===t.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),G===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(C,E){let G;return C?E===null||E===Ci||E===Ar?G=t.DEPTH24_STENCIL8:E===bi?G=t.DEPTH32F_STENCIL8:E===Bo&&(G=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===Ar?G=t.DEPTH_COMPONENT24:E===bi?G=t.DEPTH_COMPONENT32F:E===Bo&&(G=t.DEPTH_COMPONENT16),G}function b(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=new WeakRef(C);i.get(C).__ref=E,x.add(E),S.register(C,E,E)}function D(C){const E=i.get(C).__ref;E!==void 0&&(x.delete(E),S.unregister(E))}function I(C){K(C.target)}function H(C){O(C.target)}function K(C){C.removeEventListener("dispose",I),D(C),L(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&p.delete(C)}function O(C){C.removeEventListener("dispose",H),D(C),W(C)}function X(){for(const C of x){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):K(E))}x.clear(),p.clear()}function L(C){const E=i.get(C);if(E.__webglInit===void 0)return;const G=C.source,re=h.get(G);if(re){const te=re[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(C),Object.keys(re).length===0&&h.delete(G)}i.remove(C)}function U(C){const E=i.get(C);t.deleteTexture(E.__webglTexture);const G=C.source,re=h.get(G);delete re[E.__cacheKey],r.memory.textures--}function W(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&K(G),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let fe=0;fe<E.__webglFramebuffer[te].length;fe++)t.deleteFramebuffer(E.__webglFramebuffer[te][fe]);else t.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)t.deleteFramebuffer(E.__webglFramebuffer[te]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const re=C.textures;for(let te=0,fe=re.length;te<fe;te++){const ve=i.get(re[te]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(re[te])}i.remove(C)}let B=0;function Z(){B=0}function ae(){return B}function Ee(C){B=C}function se(){const C=B;return C>=a.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),B+=1,C}function z(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ie(C,E){const G=i.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const re=C.image;if(re===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+E)}function ue(C,E){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ze(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+E)}function ge(C,E){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ze(G,C,E);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+E)}function oe(C,E){const G=i.get(C);if(C.version>0&&G.__version!==C.version){wt(G,C,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+E)}const Ne={[Zd]:t.REPEAT,[Zi]:t.CLAMP_TO_EDGE,[Kd]:t.MIRRORED_REPEAT},dt={[on]:t.NEAREST,[ab]:t.NEAREST_MIPMAP_NEAREST,[yl]:t.NEAREST_MIPMAP_LINEAR,[wn]:t.LINEAR,[mf]:t.LINEAR_MIPMAP_NEAREST,[Ca]:t.LINEAR_MIPMAP_LINEAR},we={[lb]:t.NEVER,[uS]:t.ALWAYS,[cb]:t.LESS,[lS]:t.LEQUAL,[ub]:t.EQUAL,[cS]:t.GEQUAL,[fb]:t.GREATER,[db]:t.NOTEQUAL};function Oe(C,E){if(E.type===bi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===mf||E.magFilter===yl||E.magFilter===Ca||E.minFilter===wn||E.minFilter===mf||E.minFilter===yl||E.minFilter===Ca)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Ne[E.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ne[E.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ne[E.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,dt[E.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==yl&&E.minFilter!==Ca||E.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ye(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),w(E));const re=E.source;let te=h.get(re);te===void 0&&(te={},h.set(re,te));const fe=z(E);if(fe!==C.__cacheKey){te[fe]===void 0&&(te[fe]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,G=!0),te[fe].usedTimes++;const ve=te[C.__cacheKey];ve!==void 0&&(te[C.__cacheKey].usedTimes--,ve.usedTimes===0&&U(E)),C.__cacheKey=fe,C.__webglTexture=te[fe].texture}return G}function Fe(C,E,G){return Math.floor(Math.floor(C/G)/E)}function be(C,E,G,re){const fe=C.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,G,re,E.data);else{fe.sort((N,ee)=>N.start-ee.start);let ve=0;for(let N=1;N<fe.length;N++){const ee=fe[ve],Q=fe[N],me=ee.start+ee.count,ce=Fe(Q.start,E.width,4),de=Fe(ee.start,E.width,4);Q.start<=me+1&&ce===de&&Fe(Q.start+Q.count-1,E.width,4)===ce?ee.count=Math.max(ee.count,Q.start+Q.count-ee.start):(++ve,fe[ve]=Q)}fe.length=ve+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),$=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let N=0,ee=fe.length;N<ee;N++){const Q=fe[N],me=Math.floor(Q.start/4),ce=Math.ceil(Q.count/4),de=me%E.width,Ue=Math.floor(me/E.width),je=ce,le=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ue),n.texSubImage2D(t.TEXTURE_2D,0,de,Ue,je,le,G,re,E.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,$),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function Ze(C,E,G){let re=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=t.TEXTURE_3D);const te=Ye(C,E),fe=E.source;n.bindTexture(re,C.__webglTexture,t.TEXTURE0+G);const ve=i.get(fe);if(fe.version!==ve.__version||te===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const le=tt.getPrimaries(tt.workingColorSpace),Pe=E.colorSpace===ya?null:tt.getPrimaries(E.colorSpace),We=E.colorSpace===ya||le===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let $=m(E.image,!1,a.maxTextureSize);$=Te(E,$);const pe=s.convert(E.format,E.colorSpace),N=s.convert(E.type);let ee=A(E.internalFormat,pe,N,E.normalized,E.colorSpace,E.isVideoTexture);Oe(re,E);let Q;const me=E.mipmaps,ce=E.isVideoTexture!==!0,de=ve.__version===void 0||te===!0,Ue=fe.dataReady,je=b(E,$);if(E.isDepthTexture)ee=v(E.format===wa,E.type),de&&(ce?n.texStorage2D(t.TEXTURE_2D,1,ee,$.width,$.height):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,pe,N,null));else if(E.isDataTexture)if(me.length>0){ce&&de&&n.texStorage2D(t.TEXTURE_2D,je,ee,me[0].width,me[0].height);for(let le=0,Pe=me.length;le<Pe;le++)Q=me[le],ce?Ue&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,Q.width,Q.height,pe,N,Q.data):n.texImage2D(t.TEXTURE_2D,le,ee,Q.width,Q.height,0,pe,N,Q.data);E.generateMipmaps=!1}else ce?(de&&n.texStorage2D(t.TEXTURE_2D,je,ee,$.width,$.height),Ue&&be(E,$,pe,N)):n.texImage2D(t.TEXTURE_2D,0,ee,$.width,$.height,0,pe,N,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ce&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,ee,me[0].width,me[0].height,$.depth);for(let le=0,Pe=me.length;le<Pe;le++)if(Q=me[le],E.format!==Ti)if(pe!==null)if(ce){if(Ue)if(E.layerUpdates.size>0){const We=m0(Q.width,Q.height,E.format,E.type);for(const Se of E.layerUpdates){const ht=Q.data.subarray(Se*We/Q.data.BYTES_PER_ELEMENT,(Se+1)*We/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Se,Q.width,Q.height,1,pe,ht)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,$.depth,pe,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,ee,Q.width,Q.height,$.depth,0,Q.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,$.depth,pe,N,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,ee,Q.width,Q.height,$.depth,0,pe,N,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ce&&de&&n.texStorage2D(t.TEXTURE_2D,je,ee,me[0].width,me[0].height);for(let le=0,Pe=me.length;le<Pe;le++)Q=me[le],E.format!==Ti?pe!==null?ce?Ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,Q.width,Q.height,pe,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,le,ee,Q.width,Q.height,0,Q.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ue&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,Q.width,Q.height,pe,N,Q.data):n.texImage2D(t.TEXTURE_2D,le,ee,Q.width,Q.height,0,pe,N,Q.data)}else if(E.isDataArrayTexture)if(ce){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,ee,$.width,$.height,$.depth),Ue)if(E.layerUpdates.size>0){const le=m0($.width,$.height,E.format,E.type);for(const Pe of E.layerUpdates){const We=$.data.subarray(Pe*le/$.data.BYTES_PER_ELEMENT,(Pe+1)*le/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Pe,$.width,$.height,1,pe,N,We)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,N,$.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,pe,N,$.data);else if(E.isData3DTexture)ce?(de&&n.texStorage3D(t.TEXTURE_3D,je,ee,$.width,$.height,$.depth),Ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,N,$.data)):n.texImage3D(t.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,pe,N,$.data);else if(E.isFramebufferTexture){if(de)if(ce)n.texStorage2D(t.TEXTURE_2D,je,ee,$.width,$.height);else{let le=$.width,Pe=$.height;for(let We=0;We<je;We++)n.texImage2D(t.TEXTURE_2D,We,ee,le,Pe,0,pe,N,null),le>>=1,Pe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const le=t.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),$.parentNode!==le){le.appendChild($),p.add(E),le.onpaint=Pe=>{const We=Pe.changedElements;for(const Se of p)We.includes(Se.image)&&(Se.needsUpdate=!0)},le.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,$);else{const We=t.RGBA,Se=t.RGBA,ht=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Se,ht,$)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(ce&&de){const le=Le(me[0]);n.texStorage2D(t.TEXTURE_2D,je,ee,le.width,le.height)}for(let le=0,Pe=me.length;le<Pe;le++)Q=me[le],ce?Ue&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,pe,N,Q):n.texImage2D(t.TEXTURE_2D,le,ee,pe,N,Q);E.generateMipmaps=!1}else if(ce){if(de){const le=Le($);n.texStorage2D(t.TEXTURE_2D,je,ee,le.width,le.height)}Ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,N,$)}else n.texImage2D(t.TEXTURE_2D,0,ee,pe,N,$);M(E)&&E.mipmapsAutoUpdate===!0&&y(re),ve.__version=fe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function wt(C,E,G){if(E.image.length!==6)return;const re=Ye(C,E),te=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+G);const fe=i.get(te);if(te.version!==fe.__version||re===!0){n.activeTexture(t.TEXTURE0+G);const ve=tt.getPrimaries(tt.workingColorSpace),J=E.colorSpace===ya?null:tt.getPrimaries(E.colorSpace),$=E.colorSpace===ya||ve===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const pe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!pe&&!N?ee[Se]=m(E.image[Se],!0,a.maxCubemapSize):ee[Se]=N?E.image[Se].image:E.image[Se],ee[Se]=Te(E,ee[Se]);const Q=ee[0],me=s.convert(E.format,E.colorSpace),ce=s.convert(E.type);let de=A(E.internalFormat,me,ce,E.normalized,E.colorSpace);const Ue=E.isVideoTexture!==!0,je=fe.__version===void 0||re===!0,le=te.dataReady;let Pe=b(E,Q);Oe(t.TEXTURE_CUBE_MAP,E);let We;if(E.isDepthTexture){if(de=v(E.format===wa,E.type),je)if(Ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,de,Q.width,Q.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,Q.width,Q.height,0,me,ce,null)}else if(pe){Ue&&je&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,de,Q.width,Q.height);for(let Se=0;Se<6;Se++){We=ee[Se].mipmaps;for(let ht=0;ht<We.length;ht++){const Zt=We[ht];E.format!==Ti?me!==null?Ue?le&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Zt.width,Zt.height,me,Zt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,de,Zt.width,Zt.height,0,Zt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Zt.width,Zt.height,me,ce,Zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,de,Zt.width,Zt.height,0,me,ce,Zt.data)}}}else{if(We=E.mipmaps,Ue&&je){We.length>0&&Pe++;const Se=Le(ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,de,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Ue?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,me,ce,ee[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,ee[Se].width,ee[Se].height,0,me,ce,ee[Se].data);for(let ht=0;ht<We.length;ht++){const oa=We[ht].image[Se].image;Ue?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,oa.width,oa.height,me,ce,oa.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,de,oa.width,oa.height,0,me,ce,oa.data)}}else{Ue?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,ce,ee[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,me,ce,ee[Se]);for(let ht=0;ht<We.length;ht++){const Zt=We[ht];Ue?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,me,ce,Zt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,de,me,ce,Zt.image[Se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),fe.__version=te.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function st(C,E,G,re,te,fe){const ve=s.convert(G.format,G.colorSpace),J=s.convert(G.type),$=A(G.internalFormat,ve,J,G.normalized,G.colorSpace),pe=i.get(E),N=i.get(G);if(N.__renderTarget=E,!pe.__hasExternalTextures){const ee=Math.max(1,E.width>>fe),Q=Math.max(1,E.height>>fe);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,fe,$,ee,Q,E.depth,0,ve,J,null):n.texImage2D(te,fe,$,ee,Q,0,ve,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),q(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,te,N.__webglTexture,0,yt(E)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,te,N.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function hn(C,E,G){if(t.bindRenderbuffer(t.RENDERBUFFER,C),E.depthBuffer){const re=E.depthTexture,te=re&&re.isDepthTexture?re.type:null,fe=v(E.stencilBuffer,te),ve=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;q(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(E),fe,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(E),fe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,fe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,C)}else{const re=E.textures;for(let te=0;te<re.length;te++){const fe=re[te],ve=s.convert(fe.format,fe.colorSpace),J=s.convert(fe.type),$=A(fe.internalFormat,ve,J,fe.normalized,fe.colorSpace);q(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(E),$,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(E),$,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,$,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function zt(C,E,G){const re=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(E.depthTexture);te.__renderTarget=E;const fe=re?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||fe.width!==E.width||fe.height!==E.height)&&(fe.width=E.width,fe.height=E.height,E.depthTexture.needsUpdate=!0),re?oe(E.depthTexture,0):ie(E.depthTexture,0);const ve=te.__webglTexture,J=yt(E),$=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,pe=E.depthTexture.format===wa?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xa)q(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,pe,$,ve,0);else if(E.depthTexture.format===wa)q(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,$,ve,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,pe,$,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(C){const E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const re=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=re}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)zt(E.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],C,0):zt(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=t.createRenderbuffer(),hn(E.__webglDepthbuffer[re],C,!1);else{const te=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,fe)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),hn(E.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function pn(C,E,G){const re=i.get(C);E!==void 0&&st(re.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&En(C)}function mn(C){const E=C.texture,G=i.get(C),re=i.get(E);C.addEventListener("dispose",H),w(C);const te=C.textures,fe=C.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=E.version,r.memory.textures++),fe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[J][$]=t.createFramebuffer()}else G.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[J]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(ve)for(let J=0,$=te.length;J<$;J++){const pe=i.get(te[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),r.memory.textures++)}if(C.samples>0&&q(C)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const $=te[J];G.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const pe=s.convert($.format,$.colorSpace),N=s.convert($.type),ee=A($.internalFormat,pe,N,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Q=yt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,ee,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,G.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),hn(G.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)st(G.__webglFramebuffer[J][$],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else st(G.__webglFramebuffer[J],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(E)?y(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ve){for(let J=0,$=te.length;J<$;J++){const pe=te[J],N=i.get(pe);let ee=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,N.__webglTexture),Oe(ee,pe),st(G.__webglFramebuffer,C,pe,t.COLOR_ATTACHMENT0+J,ee,0),M(pe)&&y(ee)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,re.__webglTexture),Oe(J,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)st(G.__webglFramebuffer[$],C,E,t.COLOR_ATTACHMENT0,J,$);else st(G.__webglFramebuffer,C,E,t.COLOR_ATTACHMENT0,J,0);M(E)?y(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&En(C)}function F(C){const E=C.textures;for(let G=0,re=E.length;G<re;G++){const te=E[G];if(M(te)&&te.mipmapsAutoUpdate===!0){const fe=R(C),ve=i.get(te).__webglTexture;n.bindTexture(fe,ve),y(fe),n.unbindTexture()}}}const bn=[];function xt(C){if(C.samples>0){if(q(C)===!1){const E=C.textures,G=C.width,re=C.height;let te=t.COLOR_BUFFER_BIT;const fe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=i.get(C),J=E.length>1;if(J)for(let pe=0;pe<E.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const N=i.get(E[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,G,re,0,0,G,re,te,t.NEAREST),l===!0&&(bn.length=0,bn.push(t.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&bn.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,bn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<E.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const N=i.get(E[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const E=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function yt(C){return Math.min(a.maxSamples,C.samples)}function q(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(C){const E=r.render.frame;d.get(C)!==E&&(d.set(C,E),C.update())}function Te(C,E){const G=C.colorSpace,re=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Kc&&G!==ya&&(tt.getTransfer(G)===pt?(re!==Ti||te!==ti)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),E}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=Z,this.getTextureUnits=ae,this.setTextureUnits=Ee,this.setTexture2D=ie,this.setTexture2DArray=ue,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=st,this.useMultisampledRTT=q,this.dispose=X}function GC(t,e){function n(i,a=ya){let s;const r=tt.getTransfer(a);if(i===ti)return t.UNSIGNED_BYTE;if(i===Ip)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Fp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===iS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===aS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===tS)return t.BYTE;if(i===nS)return t.SHORT;if(i===Bo)return t.UNSIGNED_SHORT;if(i===Pp)return t.INT;if(i===Ci)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===wi)return t.HALF_FLOAT;if(i===sS)return t.ALPHA;if(i===rS)return t.RGB;if(i===Ti)return t.RGBA;if(i===Xa)return t.DEPTH_COMPONENT;if(i===wa)return t.DEPTH_STENCIL;if(i===oS)return t.RED;if(i===zp)return t.RED_INTEGER;if(i===_s)return t.RG;if(i===Bp)return t.RG_INTEGER;if(i===Hp)return t.RGBA_INTEGER;if(i===dc||i===hc||i===pc||i===mc)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===dc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===dc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qd||i===Jd||i===$d||i===eh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$d)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===nh||i===ih||i===ah||i===sh||i===Yc||i===rh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===th||i===nh)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ih)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return s.COMPRESSED_R11_EAC;if(i===sh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Yc)return s.COMPRESSED_RG11_EAC;if(i===rh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===lh||i===ch||i===uh||i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===Sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===yh||i===Eh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mh)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bh||i===Th||i===Zc||i===Ah)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const VC=`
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

}`;class XC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new xS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ss({vertexShader:VC,fragmentShader:kC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xs(new bu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WC extends As{constructor(e,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,d=null,p=null,u=null,h=null,x=null;const S=typeof XRWebGLBinding<"u",_=new XC,f={},m=n.getContextAttributes();let M=null,y=null;const R=[],A=[],v=new at;let b=null,w=null;const D=new xi;D.viewport=new Lt;const I=new xi;I.viewport=new Lt;const H=[D,I],K=new iT;let O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ie=R[z];return ie===void 0&&(ie=new bf,R[z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(z){let ie=R[z];return ie===void 0&&(ie=new bf,R[z]=ie),ie.getGripSpace()},this.getHand=function(z){let ie=R[z];return ie===void 0&&(ie=new bf,R[z]=ie),ie.getHandSpace()};function L(z){const ie=A.indexOf(z.inputSource);if(ie===-1)return;const ue=R[ie];ue!==void 0&&(ue.update(z.inputSource,z.frame,c||r),ue.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",W);for(let z=0;z<R.length;z++){const ie=A[z];ie!==null&&(A[z]=null,R[z].disconnect(ie))}O=null,X=null,_.reset();for(const z in f)delete f[z];if(e.setRenderTarget(M),h=null,u=null,p=null,a=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),w!==null){const z=w.camera;z.fov=w.fov,z.zoom=w.zoom,z.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",U),a.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ge=null,oe=null;m.depth&&(oe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=m.stencil?wa:Xa,ge=m.stencil?Ar:Ci);const Ne={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(Ne),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ri(u.textureWidth,u.textureHeight,{format:Ti,type:ti,depthTexture:new Rr(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,n,ue),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ri(h.framebufferWidth,h.framebufferHeight,{format:Ti,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),se.setContext(a),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(z){for(let ie=0;ie<z.removed.length;ie++){const ue=z.removed[ie],ge=A.indexOf(ue);ge>=0&&(A[ge]=null,R[ge].disconnect(ue))}for(let ie=0;ie<z.added.length;ie++){const ue=z.added[ie];let ge=A.indexOf(ue);if(ge===-1){for(let Ne=0;Ne<R.length;Ne++)if(Ne>=A.length){A.push(ue),ge=Ne;break}else if(A[Ne]===null){A[Ne]=ue,ge=Ne;break}if(ge===-1)break}const oe=R[ge];oe&&oe.connect(ue)}}function B(z,ie){ie===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ie.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;let ie=z.near,ue=z.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),K.near=I.near=D.near=ie,K.far=I.far=D.far=ue,(O!==K.near||X!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),O=K.near,X=K.far),K.layers.mask=z.layers.mask|6,D.layers.mask=K.layers.mask&-5,I.layers.mask=K.layers.mask&-3;const ge=z.parent,oe=K.cameras;B(K,ge);for(let Ne=0;Ne<oe.length;Ne++)B(oe[Ne],ge);K.projectionMatrix.copy(D.projectionMatrix),K.projectionMatrixInverse.copy(D.projectionMatrixInverse),w===null&&z.isPerspectiveCamera&&(w={camera:z,fov:z.fov,zoom:z.zoom}),Z(z,K,ge)};function Z(z,ie,ue){ue===null?z.matrix.copy(ie.matrixWorld):(z.matrix.copy(ue.matrixWorld),z.matrix.invert(),z.matrix.multiply(ie.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ie.projectionMatrix),z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Rh*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(K)},this.getCameraTexture=function(z){return f[z]};let ae=null;function Ee(z,ie){if(d=ie.getViewerPose(c||r),x=ie,d!==null){const ue=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ge=!1;ue.length!==K.cameras.length&&(K.cameras.length=0,ge=!0);for(let we=0;we<ue.length;we++){const Oe=ue[we];let Ye=null;if(h!==null)Ye=h.getViewport(Oe);else{const be=p.getViewSubImage(u,Oe);Ye=be.viewport,we===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let Fe=H[we];Fe===void 0&&(Fe=new xi,Fe.layers.enable(we),Fe.viewport=new Lt,H[we]=Fe),Fe.matrix.fromArray(Oe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Oe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),we===0&&(K.matrix.copy(Fe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ge===!0&&K.cameras.push(Fe)}const oe=a.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){p=i.getBinding();const we=p.getDepthInformation(ue[0]);we&&we.isValid&&we.texture&&_.init(we,a.renderState)}if(oe&&oe.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let we=0;we<ue.length;we++){const Oe=ue[we].camera;if(Oe){let Ye=f[Oe];Ye||(Ye=new xS,f[Oe]=Ye);const Fe=p.getCameraImage(Oe);Ye.sourceTexture=Fe}}}}for(let ue=0;ue<R.length;ue++){const ge=A[ue],oe=R[ue];ge!==null&&oe!==void 0&&oe.update(ge,ie,c||r)}ae&&ae(z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}const se=new yS;se.setAnimationLoop(Ee),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}}const jC=new Ut,LS=new Ge;LS.set(-1,0,0,0,1,0,0,0,1);function qC(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,SS(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function a(_,f,m,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),p(_,f)):f.isMeshPhongMaterial?(s(_,f),d(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),u(_,f),f.isMeshPhysicalMaterial&&h(_,f,y)):f.isMeshMatcapMaterial?(s(_,f),x(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),S(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(r(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,m,M):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Nn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Nn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const m=e.get(f),M=m.envMap,y=m.envMapRotation;M&&(_.envMap.value=M,_.envMapRotation.value.setFromMatrix4(jC.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(LS),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function r(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,m,M){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*m,_.scale.value=M*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function h(_,f,m){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,f){f.matcap&&(_.matcap.value=f.matcap)}function S(_,f){const m=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function YC(t,e,n,i){let a={},s={};function r(m,M){const y=M.program;i.uniformBlockBinding(m,y,a[m.id])}function o(m,M){let y=a[m.id];y===void 0&&(x(m),y=l(m),a[m.id]=y,m.addEventListener("dispose",_));const R=M.program;i.updateUBOMapping(m,R);const A=e.render.frame;s[m.id]!==A&&(c(m),s[m.id]=A)}function l(m){const M=t.createBuffer(),y=m.__size,R=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,R),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(m){const M=a[m.id],y=m.uniforms,R=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let A=0,v=y.length;A<v;A++){const b=y[A];if(Array.isArray(b))for(let w=0,D=b.length;w<D;w++)d(b[w],A,w,R);else d(b,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,M,y,R){if(u(m,M,y,R)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let b=0;for(let w=0;w<v.length;w++){const D=v[w],I=S(D,!0);p(D,m.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,M,y){typeof m=="number"||typeof m=="boolean"?M[y]=m:m.isMatrix3?(M[y]=m.elements[0],M[y+1]=m.elements[1],M[y+2]=m.elements[2],M[y+3]=0,M[y+4]=m.elements[3],M[y+5]=m.elements[4],M[y+6]=m.elements[5],M[y+7]=0,M[y+8]=m.elements[6],M[y+9]=m.elements[7],M[y+10]=m.elements[8],M[y+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-y),y):m.toArray(M,y)}function u(m,M,y,R){const A=m.value,v=M+"_"+y;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);const b=R[v];let w=!1;for(let D=0;D<A.length;D++)h(A[D],b,D)===!0&&(w=!0);return w}return h(A,R,v)}function h(m,M,y){if(M[y]===void 0)return typeof m=="number"||typeof m=="boolean"?M[y]=m:ArrayBuffer.isView(m)?M[y]=m.slice():M[y]=m.clone(),!0;{const R=M[y];if(typeof m=="number"||typeof m=="boolean"){if(R!==m)return M[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(R.equals(m)===!1)return R.copy(m),!0}}return!1}function x(m){const M=m.uniforms;let y=0;const R=16;for(let v=0,b=M.length;v<b;v++){const w=Array.isArray(M[v])?M[v]:[M[v]];for(let D=0,I=w.length;D<I;D++){const H=w[D],K=Array.isArray(H.value)?H.value:[H.value],O=Array.isArray(M[v])||Array.isArray(H.value);let X=y;for(let U=0,W=K.length;U<W;U++){const B=K[U],Z=S(B,O),ae=y%R,Ee=ae%Z.boundary,se=ae+Ee;y+=Ee,se!==0&&R-se<Z.storage&&(y+=R-se),U===0&&(X=y),y+=Z.storage}const L=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new L((y-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}const A=y%R;return A>0&&(y+=R-A),m.__size=y,m.__cache={},this}function S(m,M){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){const M=m.target;M.removeEventListener("dispose",_),t.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function f(){for(const m in a)t.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:f}}const ZC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function KC(){return vi===null&&(vi=new Xb(ZC,16,16,_s,wi),vi.name="DFG_LUT",vi.minFilter=wn,vi.magFilter=wn,vi.wrapS=Zi,vi.wrapT=Zi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class QC{constructor(e={}){const{canvas:n=mb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:h=ti}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const S=h,_=new Set([Hp,Bp,zp]),f=new Set([ti,Ci,Bo,Ar,Ip,Fp]),m=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const v=[],b=[];let w=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1,H=null,K=null,O=null,X=null;this._outputColorSpace=Yn;let L=0,U=0,W=null,B=-1,Z=null;const ae=new Lt,Ee=new Lt;let se=null;const z=new ot(0);let ie=0,ue=n.width,ge=n.height,oe=1,Ne=null,dt=null;const we=new Lt(0,0,ue,ge),Oe=new Lt(0,0,ue,ge);let Ye=!1;const Fe=new eu,be=new Xp;let Ze=!1,wt=!1;const st=new Ut,hn=new j,zt=new Lt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function mn(){return W===null?oe:1}let F=i;function bn(T,P){return n.getContext(T,P)}let xt,yt,q,He,Te,Le,C,E,G,re,te,fe,ve,J,$,pe,N,ee,Q,me,ce,de,Ue;try{const T={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Up}`),n.addEventListener("webglcontextlost",Pe,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Se,!1),F===null){const P="webgl2";if(F=bn(P,T),F===null)throw bn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw n.removeEventListener("webglcontextlost",Pe,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),ct("WebGLRenderer: "+T.message),T}function je(){xt=new eR(F),xt.init(),ce=new GC(F,xt),yt=new k1(F,xt,e,ce),q=new BC(F,xt),yt.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),K=F.createFramebuffer(),O=F.createFramebuffer(),X=F.createFramebuffer(),He=new iR(F),Te=new TC,Le=new HC(F,xt,q,Te,yt,ce,He),C=new $1(D),E=new sT(F),de=new G1(F,E),G=new tR(F,E,He,de),re=new sR(F,G,E,de,He),ee=new aR(F,yt,Le),$=new X1(Te),te=new bC(D,C,xt,yt,de,$),fe=new qC(D,Te),ve=new RC,J=new UC(xt),N=new H1(D,C,q,re,x,l),pe=new zC(D,re,yt),Ue=new YC(F,He,yt,q),Q=new V1(F,xt,He),me=new nR(F,xt,He),He.programs=te.programs,D.capabilities=yt,D.extensions=xt,D.properties=Te,D.renderLists=ve,D.shadowMap=pe,D.state=q,D.info=He}S!==ti&&(w=new oR(S,n.width,n.height,o,a,s));const le=new WC(D,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ue,ge,!1))},this.getSize=function(T){return T.set(ue,ge)},this.setSize=function(T,P,Y=!0){if(le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=T,ge=P,n.width=Math.floor(T*oe),n.height=Math.floor(P*oe),Y===!0&&(n.style.width=T+"px",n.style.height=P+"px"),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,T,P)},this.getDrawingBufferSize=function(T){return T.set(ue*oe,ge*oe).floor()},this.setDrawingBufferSize=function(T,P,Y){ue=T,ge=P,oe=Y,n.width=Math.floor(T*Y),n.height=Math.floor(P*Y),this.setViewport(0,0,T,P)},this.setEffects=function(T){if(S===ti){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let P=0;P<T.length;P++)if(T[P].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ae)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,P,Y,V){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,P,Y,V),q.viewport(ae.copy(we).multiplyScalar(mn()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,P,Y,V){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,P,Y,V),q.scissor(Ee.copy(Oe).multiplyScalar(mn()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){q.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,P=!0,Y=!0){let V=0;if(T){let k=!1;if(W!==null){const xe=W.texture.format;k=_.has(xe)}if(k){const xe=W.texture.type,Ae=f.has(xe),_e=N.getClearColor(),ye=N.getClearAlpha(),De=_e.r,Ve=_e.g,Je=_e.b;Ae?(m[0]=De,m[1]=Ve,m[2]=Je,m[3]=ye,F.clearBufferuiv(F.COLOR,0,m)):(M[0]=De,M[1]=Ve,M[2]=Je,M[3]=ye,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}P&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Pe,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),ve.dispose(),J.dispose(),Le.dispose(),Te.dispose(),C.dispose(),re.dispose(),G.dispose(),de.dispose(),Ue.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Jp),le.removeEventListener("sessionend",$p),qa.stop()};function Pe(T){T.preventDefault(),kg("WebGLRenderer: Context Lost."),I=!0}function We(){kg("WebGLRenderer: Context Restored."),I=!1;const T=He.autoReset,P=pe.enabled,Y=pe.autoUpdate,V=pe.needsUpdate,k=pe.type;je(),He.autoReset=T,pe.enabled=P,pe.autoUpdate=Y,pe.needsUpdate=V,pe.type=k}function Se(T){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){const P=T.target;P.removeEventListener("dispose",ht),Zt(P)}function Zt(T){oa(T),Te.remove(T)}function oa(T){const P=Te.get(T).programs;P!==void 0&&(P.forEach(function(Y){te.releaseProgram(Y)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,P,Y,V,k,xe){P===null&&(P=En);const Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,_e=FS(T,P,Y,V,k);q.setMaterial(V,Ae);let ye=Y.index,De=1;if(V.wireframe===!0){if(ye=G.getWireframeAttribute(Y),ye===void 0)return;De=2}const Ve=Y.drawRange,Je=Y.attributes.position;let Re=Ve.start*De,$e=(Ve.start+Ve.count)*De;xe!==null&&(Re=Math.max(Re,xe.start*De),$e=Math.min($e,(xe.start+xe.count)*De)),ye!==null?(Re=Math.max(Re,0),$e=Math.min($e,ye.count)):Je!=null&&(Re=Math.max(Re,0),$e=Math.min($e,Je.count));const Bt=$e-Re;if(Bt<0||Bt===1/0)return;de.setup(k,V,_e,Y,ye);let Et,St=Q;if(ye!==null&&(Et=E.get(ye),St=me,St.setIndex(Et)),k.isMesh)V.wireframe===!0?(q.setLineWidth(V.wireframeLinewidth*mn()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(k.isLine){let cn=V.linewidth;cn===void 0&&(cn=1),q.setLineWidth(cn*mn()),k.isLineSegments?St.setMode(F.LINES):k.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else k.isPoints?St.setMode(F.POINTS):k.isSprite&&St.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const cn=k._multiDrawStarts,Ce=k._multiDrawCounts,gn=k._multiDrawCount,lt=ye?E.get(ye).bytesPerElement:1,Ya=Te.get(V).currentProgram.getUniforms();for(let un=0;un<gn;un++)Ya.setValue(F,"_gl_DrawID",un),St.render(cn[un]/lt,Ce[un])}else if(k.isInstancedMesh)St.renderInstances(Re,Bt,k.count);else if(Y.isInstancedBufferGeometry){const cn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,cn);St.renderInstances(Re,Bt,Ce)}else St.render(Re,Bt)};function Qp(T,P,Y,V){H!==null&&T.isNodeMaterial&&H.setObject(V,T),Ze===!0&&$.setState(T,Y,!1),T.transparent===!0&&T.side===Wi&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,Hr(T,P,V),T.side=gs,T.needsUpdate=!0,Hr(T,P,V),T.side=Wi):Hr(T,P,V)}this.compile=function(T,P,Y=null){Y===null&&(Y=T),H!==null&&H.renderStart(T,P,Y),A=J.get(Y),A.init(P),b.push(A),Y.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),T!==Y&&T.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),wt=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,wt),Ze===!0&&$.setGlobalState(this.clippingPlanes,P),H!==null&&pe.render(A.state.shadowsArray,Y,P);const V=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const xe=k.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const _e=xe[Ae];Qp(_e,Y,P,k),V.add(_e)}else Qp(xe,Y,P,k),V.add(xe)}),A=b.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(T,P,Y=null){const V=this.compile(T,P,Y);return new Promise(k=>{function xe(){if(V.forEach(function(Ae){const ye=Te.get(Ae).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Ae)}),V.size===0){k(T);return}setTimeout(xe,10)}xt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ru=null;function PS(T){Ru&&Ru(T)}function Jp(){qa.stop()}function $p(){qa.start()}const qa=new yS;qa.setAnimationLoop(PS),typeof self<"u"&&qa.setContext(self),this.setAnimationLoop=function(T){Ru=T,le.setAnimationLoop(T),T===null?qa.stop():qa.start()},le.addEventListener("sessionstart",Jp),le.addEventListener("sessionend",$p),this.render=function(T,P){if(P!==void 0&&P.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;H!==null&&H.renderStart(T,P);const Y=le.enabled===!0&&le.isPresenting===!0,V=w!==null&&(W===null||Y)&&w.begin(D,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(P),P=le.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,P,W),A=J.get(T,b.length),A.init(P),A.state.textureUnits=Le.getTextureUnits(),b.push(A),st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?be.setFromArrayCamera(P):Fe.setFromProjectionMatrix(st,di,P.reversedDepth),wt=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,wt),R=ve.get(T,v.length),R.init(),v.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ae=D.xr.getDepthSensingMesh();Ae!==null&&Cu(Ae,P,-1/0,D.sortObjects)}Cu(T,P,0,D.sortObjects),R.finish(),H!==null&&H.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Ne,dt),pn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pn&&N.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&$.beginShadows();const k=A.state.shadowsArray;if(pe.render(k,T,P),Ze===!0&&$.endShadows(),(V&&w.hasRenderPass())===!1){const Ae=R.opaque,_e=R.transmissive;if(A.setupLights(),P.isArrayCamera){const ye=P.cameras;if(_e.length>0)for(let De=0,Ve=ye.length;De<Ve;De++){const Je=ye[De];tm(Ae,_e,T,Je)}pn&&N.render(T);for(let De=0,Ve=ye.length;De<Ve;De++){const Je=ye[De];em(R,T,Je,Je.viewport)}}else _e.length>0&&tm(Ae,_e,T,P),pn&&N.render(T),em(R,T,P)}W!==null&&U===0&&(Le.updateMultisampleRenderTarget(W),Le.updateRenderTargetMipmap(W)),V&&w.end(D),T.isScene===!0&&T.onAfterRender(D,T,P),de.resetDefaultState(),B=-1,Z=null,b.pop(),b.length>0?(A=b[b.length-1],Le.setTextureUnits(A.state.textureUnits),Ze===!0&&$.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,H!==null&&H.renderEnd()};function Cu(T,P,Y,V){if(T.visible===!1)return;if(T.layers.test(P.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(P);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const Ae=P.isArrayCamera?be:Fe;if(!T.frustumCulled||T.intersectsFrustum(Ae)){V&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);const _e=re.update(T),ye=T.material;ye.visible&&R.push(T,_e,ye,Y,zt.z,null,P)}}else if(T.isMesh||T.isLine||T.isPoints){const Ae=P.isArrayCamera?be:Fe;if(!T.frustumCulled||T.intersectsFrustum(Ae)){const _e=re.update(T),ye=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),zt.copy(_e.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(ye)){const De=_e.groups;for(let Ve=0,Je=De.length;Ve<Je;Ve++){const Re=De[Ve],$e=ye[Re.materialIndex];$e&&$e.visible&&R.push(T,_e,$e,Y,zt.z,Re,P)}}else ye.visible&&R.push(T,_e,ye,Y,zt.z,null,P)}}}const xe=T.children;for(let Ae=0,_e=xe.length;Ae<_e;Ae++)Cu(xe[Ae],P,Y,V)}function em(T,P,Y,V){const{opaque:k,transmissive:xe,transparent:Ae}=T;A.setupLightsView(Y),Ze===!0&&$.setGlobalState(D.clippingPlanes,Y),V&&q.viewport(ae.copy(V)),k.length>0&&al(k,P,Y),xe.length>0&&al(xe,P,Y),Ae.length>0&&al(Ae,P,Y),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function tm(T,P,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Re=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new Ri(1,1,{generateMipmaps:!0,type:Re?wi:ti,minFilter:Ca,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const xe=A.state.transmissionRenderTarget[V.id],Ae=V.viewport||ae;xe.setSize(Ae.z*D.transmissionResolutionScale,Ae.w*D.transmissionResolutionScale);const _e=D.getRenderTarget(),ye=D.getActiveCubeFace(),De=D.getActiveMipmapLevel();D.setRenderTarget(xe),D.getClearColor(z),ie=D.getClearAlpha(),ie<1&&D.setClearColor(16777215,.5),D.clear(),pn&&N.render(Y);const Ve=D.toneMapping;D.toneMapping=$i;const Je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),Ze===!0&&$.setGlobalState(D.clippingPlanes,V),al(T,Y,V),Le.updateMultisampleRenderTarget(xe),Le.updateRenderTargetMipmap(xe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,Bt=P.length;$e<Bt;$e++){const Et=P[$e],{object:St,geometry:cn,material:Ce,group:gn}=Et;if(Ce.side===Wi&&St.layers.test(V.layers)){const lt=Ce.side;Ce.side=Nn,Ce.needsUpdate=!0,nm(St,Y,V,cn,Ce,gn),Ce.side=lt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Le.updateMultisampleRenderTarget(xe),Le.updateRenderTargetMipmap(xe))}D.setRenderTarget(_e,ye,De),D.setClearColor(z,ie),Je!==void 0&&(V.viewport=Je),D.toneMapping=Ve}function al(T,P,Y){const V=P.isScene===!0?P.overrideMaterial:null;for(let k=0,xe=T.length;k<xe;k++){const Ae=T[k],{object:_e,geometry:ye,group:De}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),_e.layers.test(Y.layers)&&nm(_e,P,Y,ye,Ve,De)}}function nm(T,P,Y,V,k,xe){H!==null&&k.isNodeMaterial&&H.setObject(T,k),T.onBeforeRender(D,P,Y,V,k,xe),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(D,P,Y,V,T,xe),k.transparent===!0&&k.side===Wi&&k.forceSinglePass===!1?(k.side=Nn,k.needsUpdate=!0,D.renderBufferDirect(Y,P,V,k,T,xe),k.side=gs,k.needsUpdate=!0,D.renderBufferDirect(Y,P,V,k,T,xe),k.side=Wi):D.renderBufferDirect(Y,P,V,k,T,xe),T.onAfterRender(D,P,Y,V,k,xe)}function im(T){let P=0;for(const Y of T)Y.texture!==null&&P++;return P}function Hr(T,P,Y){P.isScene!==!0&&(P=En);const V=Te.get(T),k=A.state.lights,xe=A.state.shadowsArray,Ae=k.state.version,_e=te.getParameters(T,k.state,xe,P,Y,A.state.lightProbeGridArray),ye=te.getProgramCacheKey(_e);let De=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;const Ve=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Ve),V.envMapRotation=V.environment!==null&&T.envMap===null?P.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",ht),De=new Map,V.programs=De,V.programVariants=new Map);let Je=De.get(ye);if(Je!==void 0){if(V.currentProgram===Je&&V.lightsStateVersion===Ae)return sm(T,_e),Je}else _e.uniforms=te.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,Y,_e),T.onBeforeCompile(_e,D),Je=te.acquireProgram(_e,ye),De.set(ye,Je),V.uniforms=_e.uniforms;const Re=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=$.uniform),sm(T,_e),V.needsLights=BS(T),V.lightsStateVersion=Ae,V.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.sunLights.value=k.state.sun,Re.sunLightShadows.value=k.state.sunShadow,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.sunShadowMatrix.value=k.state.sunShadowMatrix,Re.sunShadowCascade.value=k.state.sunShadowCascade,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),V.numLightProbeGrids=im(A.state.lightProbeGridArray),V.currentProgram=Je,V.uniformsList=null,Je}function IS(T,P,Y,V,k){const xe=Te.get(T),Ae=xe.currentProgram.id+","+V+","+k;let _e=xe.programVariants.get(Ae);return _e===void 0?(_e=Hr(T,P,Y),xe.programVariants.set(Ae,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=k),_e}function am(T){if(T.uniformsList===null){const P=T.currentProgram.getUniforms();T.uniformsList=_c.seqWithValue(P.seq,T.uniforms)}return T.uniformsList}function sm(T,P){const Y=Te.get(T);Y.outputColorSpace=P.outputColorSpace,Y.batching=P.batching,Y.batchingColor=P.batchingColor,Y.instancing=P.instancing,Y.instancingColor=P.instancingColor,Y.instancingMorph=P.instancingMorph,Y.skinning=P.skinning,Y.morphTargets=P.morphTargets,Y.morphNormals=P.morphNormals,Y.morphColors=P.morphColors,Y.morphTargetsCount=P.morphTargetsCount,Y.numClippingPlanes=P.numClippingPlanes,Y.numIntersection=P.numClipIntersection,Y.vertexAlphas=P.vertexAlphas,Y.vertexTangents=P.vertexTangents,Y.toneMapping=P.toneMapping}function FS(T,P,Y,V,k){P.isScene!==!0&&(P=En),Le.resetTextureUnits();const xe=P.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,_e=W===null?D.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=C.get(V.envMap||Ae,ye),Ve=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!Y.morphAttributes.position,$e=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color;let Et=$i;V.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Et=D.toneMapping);const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,cn=St!==void 0?St.length:0,Ce=Te.get(V),gn=A.state.lights;if(Ze===!0&&(wt===!0||T!==Z)){const Nt=T===Z&&V.id===B;$.setState(V,T,Nt)}let lt=!1,Ya=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==gn.state.version||k.isBatchedMesh&&Ce.batching===!1||!k.isBatchedMesh&&Ce.batching===!0||k.isBatchedMesh&&Ce.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ce.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ce.instancing===!1||!k.isInstancedMesh&&Ce.instancing===!0||k.isSkinnedMesh&&Ce.skinning===!1||!k.isSkinnedMesh&&Ce.skinning===!0||k.isInstancedMesh&&Ce.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ce.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ce.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ce.instancingMorph===!1&&k.morphTexture!==null||Ce.envMap!==De||V.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==$.numPlanes||Ce.numIntersection!==$.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==Je||Ce.morphTargets!==Re||Ce.morphNormals!==$e||Ce.morphColors!==Bt||Ce.morphTargetsCount!==cn||Ce.numLightProbeGrids!==im(A.state.lightProbeGridArray)?lt=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==Et)&&(Ya=!0):(lt=!0,Ce.__version=V.version);let un=Ce.currentProgram;(lt===!0||Ya===!0)&&(un=Ya===!0?IS(V,P,k,_e,Et):Hr(V,P,k),H&&V.isNodeMaterial&&H.onUpdateProgram(V,un,Ce));let sl=!1,la=!1,Za=!1;const rt=un.getUniforms(),tn=Ce.uniforms;if(q.useProgram(un.program)&&(sl=!0,la=!0,Za=!0),V.id!==B&&(B=V.id,la=!0),sl||Z!==T){q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(F,"projectionMatrix",T.projectionMatrix),rt.setValue(F,"viewMatrix",T.matrixWorldInverse);const Kt=rt.map.cameraPosition;Kt!==void 0&&Kt.setValue(F,hn.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&rt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,la=!0,Za=!0)}if(Ce.needsLights&&(gn.state.sunShadowMap.length>0&&rt.setValue(F,"sunShadowMap",gn.state.sunShadowMap,Le),gn.state.directionalShadowMap.length>0&&rt.setValue(F,"directionalShadowMap",gn.state.directionalShadowMap,Le),gn.state.spotShadowMap.length>0&&rt.setValue(F,"spotShadowMap",gn.state.spotShadowMap,Le),gn.state.pointShadowMap.length>0&&rt.setValue(F,"pointShadowMap",gn.state.pointShadowMap,Le)),k.isSkinnedMesh){rt.setOptional(F,k,"bindMatrix"),rt.setOptional(F,k,"bindMatrixInverse");const Nt=k.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),rt.setValue(F,"boneTexture",Nt.boneTexture,Le))}k.isBatchedMesh&&(rt.setOptional(F,k,"batchingTexture"),rt.setValue(F,"batchingTexture",k._matricesTexture,Le),rt.setOptional(F,k,"batchingIdTexture"),rt.setValue(F,"batchingIdTexture",k._indirectTexture,Le),rt.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&rt.setValue(F,"batchingColorTexture",k._colorsTexture,Le));const si=Y.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ee.update(k,Y,un),(la||Ce.receiveShadow!==k.receiveShadow)&&(Ce.receiveShadow=k.receiveShadow,rt.setValue(F,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(tn.envMapIntensity.value=P.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=KC()),la){if(rt.setValue(F,"toneMappingExposure",D.toneMappingExposure),Ce.needsLights&&zS(tn,Za),xe&&V.fog===!0&&fe.refreshFogUniforms(tn,xe),fe.refreshMaterialUniforms(tn,V,oe,ge,A.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Nt=y;let Kt=0;for(const Li of A.state.lightProbeGridArray)Li.texture!==null&&(Nt.textures[Kt]=Li.texture,Nt.min[Kt]=Li.boundingBox.min,Nt.max[Kt]=Li.boundingBox.max,Nt.resolution[Kt]=Li.resolution,Kt++);for(const Li in Nt)Nt[Li].length=Kt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution}_c.upload(F,am(Ce),tn,Le)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_c.upload(F,am(Ce),tn,Le),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(F,"center",k.center),rt.setValue(F,"modelViewMatrix",k.modelViewMatrix),rt.setValue(F,"normalMatrix",k.normalMatrix),rt.setValue(F,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){const Nt=V.uniformsGroups;for(let Kt=0,Li=Nt.length;Kt<Li;Kt++){const om=Nt[Kt];Ue.update(om,un),Ue.bind(om,un)}}return un}function zS(T,P){T.ambientLightColor.needsUpdate=P,T.lightProbe.needsUpdate=P,T.sunLights.needsUpdate=P,T.sunLightShadows.needsUpdate=P,T.directionalLights.needsUpdate=P,T.directionalLightShadows.needsUpdate=P,T.pointLights.needsUpdate=P,T.pointLightShadows.needsUpdate=P,T.spotLights.needsUpdate=P,T.spotLightShadows.needsUpdate=P,T.rectAreaLights.needsUpdate=P,T.hemisphereLights.needsUpdate=P}function BS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,P,Y){const V=Te.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Te.get(T.texture).__webglTexture=P,Te.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,P){const Y=Te.get(T);Y.__webglFramebuffer=P,Y.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(T,P=0,Y=0){W=T,L=P,U=Y;let V=null,k=!1,xe=!1;if(T){const _e=Te.get(T);if(_e.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ae.copy(T.viewport),Ee.copy(T.scissor),se=T.scissorTest,q.viewport(ae),q.scissor(Ee),q.setScissorTest(se),B=-1;return}else if(_e.__webglFramebuffer===void 0)Le.setupRenderTarget(T);else if(_e.__hasExternalTextures)Le.rebindTextures(T,Te.get(T.texture).__webglTexture,Te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ve=T.depthTexture;if(_e.__boundDepthTexture!==Ve){if(Ve!==null&&Te.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(T)}}const ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(xe=!0);const De=Te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[P])?V=De[P][Y]:V=De[P],k=!0):T.samples>0&&Le.useMultisampledRTT(T)===!1?V=Te.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[Y]:V=De,ae.copy(T.viewport),Ee.copy(T.scissor),se=T.scissorTest}else ae.copy(we).multiplyScalar(oe).floor(),Ee.copy(Oe).multiplyScalar(oe).floor(),se=Ye;if(Y!==0&&(V=K),q.bindFramebuffer(F.FRAMEBUFFER,V)&&q.drawBuffers(T,V),q.viewport(ae),q.scissor(Ee),q.setScissorTest(se),k){const _e=Te.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+P,_e.__webglTexture,Y)}else if(xe){const _e=P;for(let ye=0;ye<T.textures.length;ye++){const De=Te.get(T.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,De.__webglTexture,Y,_e)}}else if(T!==null&&Y!==0){const _e=Te.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,Y)}B=-1};function rm(T){const P=Te.get(T);return(P.__readFormat!==T.format||P.__readType!==T.type)&&(P.__readFormat=T.format,P.__readType=T.type,P.__formatReadable=yt.textureFormatReadable(T.format),P.__typeReadable=yt.textureTypeReadable(T.type)),P}this.readRenderTargetPixels=function(T,P,Y,V,k,xe,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ye=ye[Ae],Array.isArray(ye)&&(ye=ye[0])),ye){q.bindFramebuffer(F.FRAMEBUFFER,ye);try{const De=T.textures[_e],Ve=De.format,Je=De.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Re=rm(De);if(Re.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=T.width-V&&Y>=0&&Y<=T.height-k&&F.readPixels(P,Y,V,k,ce.convert(Ve),ce.convert(Je),xe)}finally{const De=W!==null?Te.get(W).__webglFramebuffer:null;q.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,P,Y,V,k,xe,Ae,_e=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ye=ye[Ae],Array.isArray(ye)&&(ye=ye[0])),ye)if(P>=0&&P<=T.width-V&&Y>=0&&Y<=T.height-k){q.bindFramebuffer(F.FRAMEBUFFER,ye);const De=T.textures[_e],Ve=De.format,Je=De.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const Re=rm(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(P,Y,V,k,ce.convert(Ve),ce.convert(Je),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Bt=W!==null?Te.get(W).__webglFramebuffer:null;q.bindFramebuffer(F.FRAMEBUFFER,Bt);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gb(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer($e),F.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,P=null,Y=0){const V=Math.pow(2,-Y),k=Math.floor(T.image.width*V),xe=Math.floor(T.image.height*V),Ae=P!==null?P.x:0,_e=P!==null?P.y:0;Le.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ae,_e,k,xe),q.unbindTexture()},this.copyTextureToTexture=function(T,P,Y=null,V=null,k=0,xe=0){let Ae,_e,ye,De,Ve,Je,Re,$e,Bt;const Et=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(Y!==null)Ae=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,Ve=Y.min.y,Je=Y.isBox3?Y.min.z:0;else{const rt=Math.pow(2,-k);Ae=Math.floor(Et.width*rt),_e=Math.floor(Et.height*rt),T.isDataArrayTexture?ye=Et.depth:T.isData3DTexture?ye=Math.floor(Et.depth*rt):ye=1,De=0,Ve=0,Je=0}V!==null?(Re=V.x,$e=V.y,Bt=V.z):(Re=0,$e=0,Bt=0);const St=ce.convert(P.format),cn=ce.convert(P.type);let Ce;P.isData3DTexture?(Le.setTexture3D(P,0),Ce=F.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Le.setTexture2DArray(P,0),Ce=F.TEXTURE_2D_ARRAY):(Le.setTexture2D(P,0),Ce=F.TEXTURE_2D),q.activeTexture(F.TEXTURE0),q.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,P.flipY),q.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),q.pixelStorei(F.UNPACK_ALIGNMENT,P.unpackAlignment);const gn=q.getParameter(F.UNPACK_ROW_LENGTH),lt=q.getParameter(F.UNPACK_IMAGE_HEIGHT),Ya=q.getParameter(F.UNPACK_SKIP_PIXELS),un=q.getParameter(F.UNPACK_SKIP_ROWS),sl=q.getParameter(F.UNPACK_SKIP_IMAGES);q.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),q.pixelStorei(F.UNPACK_SKIP_PIXELS,De),q.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),q.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);const la=T.isDataArrayTexture||T.isData3DTexture,Za=P.isDataArrayTexture||P.isData3DTexture;if(T.isDepthTexture){const rt=Te.get(T),tn=Te.get(P),si=Te.get(rt.__renderTarget),Nt=Te.get(tn.__renderTarget);q.bindFramebuffer(F.READ_FRAMEBUFFER,si.__webglFramebuffer),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Kt=0;Kt<ye;Kt++)la&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(T).__webglTexture,k,Je+Kt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,xe,Bt+Kt)),F.blitFramebuffer(De,Ve,De+Ae,Ve+_e,Re,$e,Re+Ae,$e+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);q.bindFramebuffer(F.READ_FRAMEBUFFER,null),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Te.has(T)){const rt=Te.get(T),tn=Te.get(P);q.bindFramebuffer(F.READ_FRAMEBUFFER,O),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let si=0;si<ye;si++)la?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rt.__webglTexture,k,Je+si):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rt.__webglTexture,k),Za?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,xe,Bt+si):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,xe),k!==0?F.blitFramebuffer(De,Ve,De+Ae,Ve+_e,Re,$e,Re+Ae,$e+_e,F.COLOR_BUFFER_BIT,F.NEAREST):Za?F.copyTexSubImage3D(Ce,xe,Re,$e,Bt+si,De,Ve,Ae,_e):F.copyTexSubImage2D(Ce,xe,Re,$e,De,Ve,Ae,_e);q.bindFramebuffer(F.READ_FRAMEBUFFER,null),q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Za?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ce,xe,Re,$e,Bt,Ae,_e,ye,St,cn,Et.data):P.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,xe,Re,$e,Bt,Ae,_e,ye,St,Et.data):F.texSubImage3D(Ce,xe,Re,$e,Bt,Ae,_e,ye,St,cn,Et):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xe,Re,$e,Ae,_e,St,cn,Et.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xe,Re,$e,Et.width,Et.height,St,Et.data):F.texSubImage2D(F.TEXTURE_2D,xe,Re,$e,Ae,_e,St,cn,Et);q.pixelStorei(F.UNPACK_ROW_LENGTH,gn),q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),q.pixelStorei(F.UNPACK_SKIP_PIXELS,Ya),q.pixelStorei(F.UNPACK_SKIP_ROWS,un),q.pixelStorei(F.UNPACK_SKIP_IMAGES,sl),xe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),q.unbindTexture()},this.initRenderTarget=function(T){Te.get(T).__webglFramebuffer===void 0&&Le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Le.setTextureCube(T,0):T.isData3DTexture?Le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Le.setTexture2DArray(T,0):Le.setTexture2D(T,0),q.unbindTexture()},this.resetState=function(){L=0,U=0,W=null,q.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),n.unpackColorSpace=tt._getUnpackColorSpace()}}const JC=`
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
}`,Ws={iso:{yaw:.14,pitch:.29,zoom:1,x:0,y:0},front:{yaw:0,pitch:0,zoom:1,x:0,y:0},top:{yaw:0,pitch:1.52,zoom:1,x:0,y:0},side:{yaw:1.57,pitch:0,zoom:1,x:0,y:0}};function e3(t,e=Ws.iso){if(!t||t.particles.length<4)return{...e};let n=0;const i=t.particles;for(let s=0;s<i.length;s+=4){const r=Math.hypot(i[s],i[s+1],i[s+2]);r>n&&(n=r)}const a=n>100?Math.min(3.2,Math.max(.33,3600/n)):1;return{...e,zoom:a,x:0,y:0}}const t3=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];function US(t){const e=new Float32Array(t.length/4*24*4);let n=0;for(let i=0;i<t.length;i+=4){const a=t[i+3];for(const s of t3)for(const r of s){for(let o=0;o<3;o++)e[n++]=t[i+o]+(r&1<<o?a:-a);e[n++]=0}}return e}function hr(t,e,n,i,a,s,r){const o=Math.cos(i.yaw),l=Math.sin(i.yaw),c=Math.cos(i.pitch),d=Math.sin(i.pitch),p=(t-r[0])/1e3,u=(e-r[1])/1e3,h=(n-r[2])/1e3,x=o*p-l*u,S=l*p+o*u,_=Math.max(.25,9/i.zoom+c*S+d*h);return[(a*(1+i.x)+x*2.55*s/_)/2,(s*(1-i.y)-(c*h-d*S)*2.55*s/_)/2,_]}function n3(t){const e=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(!e)return null;const n=new QC({canvas:t,context:e,alpha:!0,antialias:!0});n.setClearColor(0,0);const i=new Pb,a=new Wp,s=new mi,r=new mi,o={value:new Lt},l={value:new at},c={value:new at},d={value:new at},p={value:[0,0,0]},u=v=>new MS({vertexShader:JC,fragmentShader:$C,uniforms:{viewState:o,aspectPan:l,pan:c,visible:d,focusOffset:p,size:{value:1},mode:{value:v}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wx,blendEquation:ss,blendSrc:Op,blendDst:v===2?qc:Gd,blendSrcAlpha:Gd,blendDstAlpha:qc}),h=u(0),x=u(1),S=u(2),_=new u0(s,h),f=new u0(s,x),m=new Yb(r,S);[_,f,m].forEach((v,b)=>{v.frustumCulled=!1,v.renderOrder=b,i.add(v)});let M=null;function y(v,b){const w=v.getAttribute("particle");if(w&&w.count===b.length/4)w.array.set(b),w.needsUpdate=!0;else{w&&v.dispose();const D=new Ba(new Float32Array(b),4);v.setAttribute("particle",D),v.setAttribute("position",D)}v.setDrawRange(0,b.length/4)}let R=0,A=0;return{draw(v,b,w,D,I,H){(R!==t.width||A!==t.height)&&(R=t.width,A=t.height,n.setSize(R,A,!1)),v&&(v!==M&&(y(s,v.particles),y(r,US(v.boxes)),M=v),p.value=H,o.value.set(b.yaw,b.pitch,9/b.zoom,2.55),l.value.set(A/R,0),c.value.set(b.x,b.y),d.value.set(+w[0],+w[1]),h.uniforms.size.value=30*I,x.uniforms.size.value=2.75*I,m.visible=D&&v.boxes.length>0,n.render(i,a))},free(){s.dispose(),r.dispose(),h.dispose(),x.dispose(),S.dispose(),n.dispose()}}}function i3(t){const e=t.getContext("2d");if(!e)return null;const n=["46,196,255","209,112,255"].map(i=>{const a=document.createElement("canvas");a.width=a.height=48;const s=a.getContext("2d"),r=s.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"rgba("+i+",.92)"),r.addColorStop(.14,"rgba("+i+",.48)"),r.addColorStop(.24,"rgba("+i+",.09)"),r.addColorStop(.52,"rgba("+i+",.02)"),r.addColorStop(1,"rgba("+i+",0)"),s.fillStyle=r,s.fillRect(0,0,48,48),a});return{draw(i,a,s,r,o,l){const{width:c,height:d}=t;if(e.clearRect(0,0,c,d),!i)return;e.globalCompositeOperation="lighter";const p=i.particles;for(let u=0;u<p.length;u+=4){const h=p[u+3];if(!s[h])continue;const[x,S,_]=hr(p[u],p[u+1],p[u+2],a,c,d,l),f=Math.max(8,Math.min(44,235*o/_));x+f>=0&&S+f>=0&&x<c+f&&S<d+f&&e.drawImage(n[h],x-f/2,S-f/2,f,f)}if(r){e.globalCompositeOperation="source-over",e.strokeStyle="rgba(92,174,224,.28)",e.beginPath();const u=US(i.boxes);for(let h=0;h<u.length;h+=8){const x=hr(u[h],u[h+1],u[h+2],a,c,d,l),S=hr(u[h+4],u[h+5],u[h+6],a,c,d,l);e.moveTo(x[0],x[1]),e.lineTo(S[0],S[1])}e.stroke()}},free(){}}}function a3({frame:t,show:e,showBoxes:n,reset:i,cameraCommand:a,selectedId:s,onSelect:r,followSelected:o=!1,trails:l,onCameraChange:c,externalCamera:d}){const p=he.useRef(null),u=he.useRef(null),h=he.useRef(null),x=he.useRef({...Ws.iso}),S=he.useRef({...Ws.iso}),_=he.useRef(0),f=he.useRef({frame:t,show:e,showBoxes:n,selectedId:s,followSelected:o,trails:l}),m=he.useRef({onSelect:r,onCameraChange:c}),M=he.useRef(()=>{}),[y,R]=he.useState("");return he.useEffect(()=>{m.current={onSelect:r,onCameraChange:c}},[r,c]),he.useEffect(()=>{const A=p.current,v=u.current,b=h.current;let w=A,D;try{D=n3(A)}catch{D=null}D||(w=v,A.hidden=!0,v.hidden=!1,D=i3(v));const I=D;if(!I){R("This browser could not initialize the particle view.");return}function H(){const{frame:se,selectedId:z,followSelected:ie}=f.current;return ie&&z!=null&&se&&z*4+2<se.particles.length?[se.particles[z*4],se.particles[z*4+1],se.particles[z*4+2]]:[0,0,0]}function K(se,z,ie,ue){const ge=b.getContext("2d");if(!ge)return;(b.width!==se||b.height!==z)&&(b.width=se,b.height=z),ge.clearRect(0,0,se,z);const{frame:oe,selectedId:Ne,trails:dt,show:we}=f.current;if(oe&&(dt&&dt.size>0&&(ge.lineWidth=Math.max(1,1.3*ie),dt.forEach((Oe,Ye)=>{if(Oe.length<2)return;const Fe=Oe[0].halo;if(!we[Fe])return;const be=Ye===Ne;ge.strokeStyle=be?"rgba(255,216,102,0.92)":Fe===0?"rgba(46,196,255,0.34)":"rgba(209,112,255,0.34)",ge.lineWidth=be?2.2*ie:1.15*ie,ge.beginPath();for(let Ze=0;Ze<Oe.length;Ze++){const[wt,st]=hr(Oe[Ze].x,Oe[Ze].y,Oe[Ze].z,x.current,se,z,ue);Ze===0?ge.moveTo(wt,st):ge.lineTo(wt,st)}ge.stroke()})),Ne!=null&&Ne*4+3<oe.particles.length)){const Oe=Ne*4;if(we[oe.particles[Oe+3]]){const[Ye,Fe]=hr(oe.particles[Oe],oe.particles[Oe+1],oe.particles[Oe+2],x.current,se,z,ue),be=9*ie;ge.strokeStyle="rgba(255,216,102,0.95)",ge.lineWidth=1.8*ie,ge.beginPath(),ge.arc(Ye,Fe,be,0,Math.PI*2),ge.stroke(),ge.beginPath(),ge.arc(Ye,Fe,2.5*ie,0,Math.PI*2),ge.fillStyle="#fff5d6",ge.fill()}}}M.current=()=>{const se=Math.min(2,window.devicePixelRatio||1),z=Math.round(w.clientWidth*se),ie=Math.round(w.clientHeight*se);if(!z||!ie)return;(z!==w.width||ie!==w.height)&&(w.width=z,w.height=ie);const{frame:ue,show:ge,showBoxes:oe}=f.current,Ne=H();I.draw(ue,x.current,ge,oe,se,Ne),K(z,ie,se,Ne)};function O(){cancelAnimationFrame(_.current);const se=()=>{const z=x.current,ie=S.current,ue=.18;let ge=!1;["yaw","pitch","zoom","x","y"].forEach(oe=>{const Ne=ie[oe]-z[oe];Math.abs(Ne)>.001?(z[oe]+=Ne*ue,ge=!0):z[oe]=ie[oe]}),M.current(),ge&&(_.current=requestAnimationFrame(se))};_.current=requestAnimationFrame(se)}const X=new ResizeObserver(M.current);X.observe(w),M.current();let L=null;const U=se=>{w.setPointerCapture(se.pointerId),L={id:se.pointerId,x:se.clientX,y:se.clientY,downX:se.clientX,downY:se.clientY,moved:!1}},W=se=>{var ue,ge;if((L==null?void 0:L.id)!==se.pointerId)return;const z=se.clientX-L.x,ie=se.clientY-L.y;Math.hypot(se.clientX-L.downX,se.clientY-L.downY)>4&&(L.moved=!0),se.shiftKey||se.buttons===2?(x.current.x+=z/w.clientWidth*2,x.current.y-=ie/w.clientHeight*2):(x.current.yaw+=z*.007,x.current.pitch=Math.max(-1.55,Math.min(1.55,x.current.pitch+ie*.007))),S.current={...x.current},L.x=se.clientX,L.y=se.clientY,(ge=(ue=m.current).onCameraChange)==null||ge.call(ue,{...x.current}),M.current()},B=se=>{if((L==null?void 0:L.id)!==se.pointerId)return;const z=!L.moved&&se.button===0;if(L=null,z&&m.current.onSelect&&f.current.frame){const ie=w.getBoundingClientRect(),ue=Math.min(2,window.devicePixelRatio||1),ge=(se.clientX-ie.left)*ue,oe=(se.clientY-ie.top)*ue,Ne=w.width,dt=w.height,we=f.current.frame.particles,Oe=f.current.show,Ye=H();let Fe=null,be=16*ue;for(let Ze=0;Ze<we.length;Ze+=4){if(!Oe[we[Ze+3]])continue;const[wt,st]=hr(we[Ze],we[Ze+1],we[Ze+2],x.current,Ne,dt,Ye),hn=Math.hypot(wt-ge,st-oe);hn<be&&(be=hn,Fe=Ze/4)}m.current.onSelect(Fe)}},Z=se=>{var z,ie;se.preventDefault(),x.current.zoom=Math.min(3.5,Math.max(.33,x.current.zoom*Math.exp(-se.deltaY*.001))),S.current={...x.current},(ie=(z=m.current).onCameraChange)==null||ie.call(z,{...x.current}),M.current()},ae=se=>se.preventDefault(),Ee=se=>{var ie,ue;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","0"].includes(se.key))return;se.preventDefault();const z=S.current;se.key==="0"&&(S.current={...Ws.iso}),se.key==="ArrowLeft"&&(z.yaw-=.14),se.key==="ArrowRight"&&(z.yaw+=.14),se.key==="ArrowUp"&&(z.pitch=Math.max(-1.55,z.pitch-.14)),se.key==="ArrowDown"&&(z.pitch=Math.min(1.55,z.pitch+.14)),(se.key==="+"||se.key==="-")&&(z.zoom=Math.min(3.5,Math.max(.33,z.zoom*(se.key==="+"?1.15:.87)))),(ue=(ie=m.current).onCameraChange)==null||ue.call(ie,{...S.current}),O()};return w.addEventListener("pointerdown",U),w.addEventListener("pointermove",W),w.addEventListener("pointerup",B),w.addEventListener("pointercancel",B),w.addEventListener("wheel",Z,{passive:!1}),w.addEventListener("contextmenu",ae),w.addEventListener("keydown",Ee),w._animate=O,()=>{cancelAnimationFrame(_.current),X.disconnect(),I.free(),w.removeEventListener("pointerdown",U),w.removeEventListener("pointermove",W),w.removeEventListener("pointerup",B),w.removeEventListener("pointercancel",B),w.removeEventListener("wheel",Z),w.removeEventListener("contextmenu",ae),w.removeEventListener("keydown",Ee)}},[]),he.useEffect(()=>{f.current={frame:t,show:e,showBoxes:n,selectedId:s,followSelected:o,trails:l},M.current()},[t,e,n,s,o,l]),he.useEffect(()=>{var A,v,b,w;S.current={...Ws.iso},(v=(A=p.current)==null?void 0:A._animate)==null||v.call(A),(w=(b=u.current)==null?void 0:b._animate)==null||w.call(b)},[i]),he.useEffect(()=>{var A,v,b,w,D,I;a&&(S.current=a.preset==="fit"?e3(f.current.frame,x.current):{...Ws[a.preset]},(v=(A=m.current).onCameraChange)==null||v.call(A,{...S.current}),(w=(b=p.current)==null?void 0:b._animate)==null||w.call(b),(I=(D=u.current)==null?void 0:D._animate)==null||I.call(D))},[a==null?void 0:a.id]),he.useEffect(()=>{d&&(x.current={...d.view},S.current={...d.view},M.current())},[d==null?void 0:d.version]),g.jsxs(g.Fragment,{children:[g.jsx("canvas",{ref:p,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0}),g.jsx("canvas",{ref:u,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0,hidden:!0}),g.jsx("canvas",{ref:h,className:"scene-overlay","aria-hidden":"true"}),y&&g.jsx("span",{role:"status",className:"scene-message",children:y})]})}const Zl={count:3200,preset:"collision",solver:"tree",seed:42,primary:1e3,ratio:1,scale:420,separation:4e3,speed:1e3,impact:0,dt:4,softening:35,theta:.5,sigma:0,smoothing:120,link:125,leaf:8,depth:20,adaptive:!1,min_dt:.25,eta:.08},Ie=(t,e=0)=>t==null?"—":t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e});async function pi(t,e){const n=await fetch(t,e);if(!n.ok){const i=await n.json().catch(()=>null),a=i==null?void 0:i.detail;throw new Error(typeof a=="string"?a:Array.isArray(a)?a.map(s=>s.loc.at(-1)+" "+s.msg).join(". "):"The simulation server returned "+n.status+".")}return n}async function F0(t,e,n,i=3){const s=await(await pi("/api/runs/"+t+"/frame?steps="+e+"&show_boxes="+n+"&octree_depth="+i,{method:"POST"})).arrayBuffer(),r=new DataView(s).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r)));return{stats:o.stats,particles:new Float32Array(s,4+r,4*o.count),boxes:new Float32Array(s,4+r+16*o.count,4*o.boxes)}}function Vf({history:t,field:e,label:n,unit:i,color:a,scale:s=1}){var l;const r=he.useRef(null);he.useEffect(()=>{const c=r.current;function d(){const u=Math.min(window.devicePixelRatio||1,2),h=c.clientWidth,x=c.clientHeight;if(!h||!x)return;c.width=h*u,c.height=x*u;const S=c.getContext("2d");S.scale(u,u);const _=5,f=h-57,m=9,M=x-22,y=t.map(U=>U[e]*s);if(!y.length)return;const R=Math.min(...y),A=Math.max(...y),v=Math.max(A-R,Math.abs(A)*.01,1e-5),b=R-v*.15,w=b+v*1.3,D=t[0].time,I=t.at(-1).time,H=D,K=Math.max(D+4,I),O=U=>_+(t[U].time-H)/(K-H)*(f-_),X=U=>M-(U-b)/(w-b)*(M-m);S.font="10px ui-monospace, monospace",S.fillStyle="#96adbf",S.lineWidth=1,S.strokeStyle="#263949";for(let U=0;U<3;U++){const W=m+(M-m)*U/2;S.beginPath(),S.moveTo(_,W),S.lineTo(f,W),S.stroke();const B=w-(w-b)*U/2;S.fillText(Math.abs(B)<.05&&B!==0?B.toExponential(1):Ie(B,Math.abs(B)>10?0:2),f+6,W+3)}S.fillText(Ie(D)+" Myr",_,x-4),S.textAlign="right",S.fillText(Ie(K)+" Myr",f,x-4),S.textAlign="left";const L=S.createLinearGradient(0,m,0,M);L.addColorStop(0,a+"4a"),L.addColorStop(1,a+"03"),S.beginPath(),y.forEach((U,W)=>W?S.lineTo(O(W),X(U)):S.moveTo(O(W),X(U))),S.lineTo(O(y.length-1),M),S.lineTo(_,M),S.closePath(),S.fillStyle=L,S.fill(),S.beginPath(),y.forEach((U,W)=>W?S.lineTo(O(W),X(U)):S.moveTo(O(W),X(U))),S.strokeStyle=a,S.lineWidth=1.7,S.stroke(),S.beginPath(),S.arc(O(y.length-1),X(y.at(-1)),3,0,Math.PI*2),S.fillStyle=a,S.fill()}const p=new ResizeObserver(d);return p.observe(c),d(),()=>p.disconnect()},[t,e,a,s]);const o=(l=t.at(-1))==null?void 0:l[e];return g.jsxs("section",{className:"panel trend",children:[g.jsxs("div",{className:"trend-top",children:[g.jsxs("h3",{children:[g.jsx("span",{className:"dot",style:{background:a}}),n]}),g.jsx("span",{children:i})]}),g.jsx("p",{className:"trend-value",children:o==null?"—":s===100&&o!==0&&Math.abs(o*100)<.001?(o*100).toExponential(2):Ie(o*s,e==="drift"?3:0)}),g.jsx("canvas",{ref:r,role:"img","aria-label":n+" over simulated time"})]})}const s3=[[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],r3=[[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];function kf({data:t,maxValue:e,residual:n=!1}){const i=he.useRef(null);return he.useEffect(()=>{if(!t)return;const a=t.bins,s=i.current.getContext("2d"),r=s.createImageData(a,a),o=e??t.values.reduce((c,d)=>Math.max(c,Math.abs(d)),0),l=n?r3:s3;for(let c=0;c<a;c++)for(let d=0;d<a;d++){const p=4*(c*a+d),u=t.values[(a-1-c)*a+d],h=n?2+(o?u/o*2:0):o?Math.log1p(u)/Math.log1p(o)*4:0,x=Math.min(3,Math.floor(h)),S=h-x;for(let _=0;_<3;_++)r.data[p+_]=l[x][_]*(1-S)+l[x+1][_]*S;r.data[p+3]=255}s.putImageData(r,0,0)},[t,e,n]),t?g.jsxs("div",{className:"heat-view",children:[g.jsx("canvas",{ref:i,width:t.bins,height:t.bins,role:"img","aria-label":"Projected mass density"}),g.jsxs("div",{className:"heat-meta",children:[g.jsxs("span",{children:["−",Ie(t.radius)," to +",Ie(t.radius)," kpc"]}),g.jsxs("span",{children:[Ie(t.time)," Myr · ",n?"linear ΔΣ":"log(1 + Σ)"]})]}),g.jsx("div",{className:"heat-scale "+(n?"residual":"")})]}):g.jsx("div",{className:"heat-empty",children:"Generate a projection from the active simulation."})}const o3="modulepreload",l3=function(t){return"/"+t},z0={},B0=function(e,n,i){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),o=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(n.map(l=>{if(l=l3(l),l in z0)return;z0[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":o3,c||(p.as="script"),p.crossOrigin="",p.href=l,o&&p.setAttribute("nonce",o),document.head.appendChild(p),c)return new Promise((u,h)=>{p.addEventListener("load",u),p.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return a.then(r=>{for(const o of r||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};function c3({report:t}){const e=he.useRef(null),[n,i]=he.useState(!1),[a,s]=he.useState(!1);async function r(){const{default:o}=await B0(async()=>{const{default:l}=await import("./plotly-basic.min-BuKEIiMu.js").then(c=>c.p);return{default:l}},[]);e.current&&await o.downloadImage(e.current,{format:"png",filename:"gravity-benchmark",scale:3})}return he.useEffect(()=>{const o=e.current,l=[...t.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];if(!l.length)return;const c=l.map(u=>Number(u[1]).toLocaleString());let d=!1,p=()=>{};return B0(async()=>{const{default:u}=await import("./plotly-basic.min-BuKEIiMu.js").then(h=>h.p);return{default:u}},[]).then(({default:u})=>{if(d)return;p=()=>u.purge(o);const h=[{type:"bar",name:"Barnes–Hut build + walk",x:c,y:l.map(S=>Number(S[3])+Number(S[4])),marker:{color:"#73cedf"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"},{type:"bar",name:"Direct gravity",x:c,y:l.map(S=>Number(S[5])),marker:{color:"#efbc75"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"}],x={gridcolor:"#293947",zerolinecolor:"#384c5d",automargin:!0};return u.newPlot(o,h,{paper_bgcolor:"#111b25",plot_bgcolor:"#111b25",font:{color:"#dceaf2",size:11},margin:{l:65,r:22,t:26,b:76},barmode:"group",bargap:.28,xaxis:{...x,title:{text:"Particles"},type:"category"},yaxis:{...x,title:{text:"Force computation (ms)"}},legend:{orientation:"h",x:0,y:1.12},hovermode:"closest"},{responsive:!0,displayModeBar:!1}).then(()=>{d||s(!0)})}).catch(()=>{d||i(!0)}),()=>{d=!0,p()}},[t]),g.jsxs(g.Fragment,{children:[n&&g.jsx("p",{role:"status",children:"Plot unavailable. The measured timings are listed below."}),g.jsx("div",{className:"benchmark",ref:e,"aria-label":"Measured gravity runtime comparison"}),a&&g.jsx("div",{children:g.jsx("button",{type:"button",className:"button",onClick:()=>void r(),children:"Download chart PNG"})})]})}const Nh=["#77dceb","#ffbf72","#c1a8ff","#8fdf96","#ff90aa"],OS=[["rmse","Map error (κ RMSE)"],["interval_scatter","Simulated scatter events per interval"],["separation","3D halo separation (kpc)"],["central_density","Central density (M☉/kpc³)"]];function u3({tracks:t,selected:e,onSelect:n,metric:i}){var d;const a=t[0].snapshots.map(p=>p.time),s=a[0],r=a.at(-1),o=Math.max(1e-12,...t.flatMap(p=>p.snapshots.map(u=>u[i]))),l=p=>63+550*(p-s)/Math.max(1,r-s),c=p=>150-116*p/o;return g.jsxs("svg",{className:"history-chart",viewBox:"0 0 635 184","aria-label":(d=OS.find(p=>p[0]===i))==null?void 0:d[1],children:[[0,.25,.5,.75,1].map(p=>g.jsxs("g",{children:[g.jsx("line",{x1:63,x2:613,y1:c(p*o),y2:c(p*o)}),g.jsx("text",{x:56,y:c(p*o)+3,textAnchor:"end",children:Number((p*o).toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:3})})]},p)),g.jsx("line",{className:"history-cursor",x1:l(e),x2:l(e),y1:29,y2:151}),g.jsxs("text",{x:63,y:170,children:[Ie(s)," Myr"]}),g.jsxs("text",{x:613,y:170,textAnchor:"end",children:[Ie(r)," Myr"]}),t.map((p,u)=>g.jsxs("g",{children:[g.jsx("polyline",{fill:"none",stroke:Nh[u],strokeWidth:"2",points:p.snapshots.map(h=>l(h.time)+","+c(h[i])).join(" ")}),p.snapshots.map(h=>g.jsx("circle",{cx:l(h.time),cy:c(h[i]),r:h.time===e?5:3,fill:Nh[u],onClick:()=>n(h.time),children:g.jsxs("title",{children:[Ie(h.time)," Myr · ",h[i]]})},h.time))]},p.sigma))]})}function f3({tracks:t,ranked:e,selected:n,onSelect:i,metric:a,coreRadius:s,download:r}){const[o,l]=he.useState("rmse"),c=t[0].snapshots.map(d=>d.time);return g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Collision timeline"})}),g.jsxs("div",{className:"workspace-form",children:[g.jsxs("div",{className:"timeline-controls",children:[g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Snapshot viewed"}),g.jsx("select",{value:n,onChange:d=>i(Number(d.target.value)),children:c.map(d=>g.jsxs("option",{value:d,children:[Ie(d)," Myr"]},d))})]}),g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Plot"}),g.jsx("select",{value:o,onChange:d=>l(d.target.value),children:OS.map(([d,p])=>g.jsx("option",{value:d,children:p},d))})]}),g.jsx("button",{className:"button",onClick:r,children:"Download comparison report"})]}),g.jsx("div",{className:"history-key",children:t.map((d,p)=>g.jsx("span",{style:{color:Nh[p]},children:d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"},d.sigma))}),g.jsx(u3,{tracks:t,selected:n,onSelect:i,metric:o}),g.jsxs("p",{className:"muted",children:["Central density is averaged within ",s," kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation."]}),g.jsx("div",{className:"matcher-table",children:g.jsxs("table",{children:[g.jsxs("caption",{children:["Closest snapshots by ",a==="rmse"?"κ RMSE":"uncertainty-scaled RMSE"]}),g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Model"}),g.jsx("th",{children:"Time (Myr)"}),g.jsx("th",{children:"Stage"}),g.jsx("th",{children:"Error"})]})}),g.jsx("tbody",{children:e.slice(0,8).map(d=>{const p=t[d.track].snapshots[d.snapshot];return g.jsxs("tr",{children:[g.jsx("td",{children:p.sigma===0?"CDM":"SIDM "+p.sigma}),g.jsx("td",{children:g.jsx("button",{className:"candidate-button","aria-pressed":p.time===n,onClick:()=>i(p.time),children:Ie(p.time)})}),g.jsx("td",{children:p.stage}),g.jsx("td",{children:Ie(d.score,4)})]},d.track+"-"+d.snapshot)})})]})}),g.jsxs("details",{children:[g.jsx("summary",{children:"Initial conditions and numerical checks"}),g.jsx("ul",{children:t.map(d=>g.jsxs("li",{children:[d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"," · seed ",d.initial_conditions.seed," · ",Ie(d.initial_conditions.count)," particles · first passage ",d.first_passage===null?"unresolved":Ie(d.first_passage)+" Myr",d.validation?" · "+d.validation.status:""]},d.sigma))})]})]})]})}const d3="https://archive.stsci.edu/prepds/frontier/lensmodels/",h3="https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits";function Xf({title:t,values:e,bins:n,radius:i,low:a,high:s,residual:r=!1}){const o=he.useRef(null);return he.useEffect(()=>{const l=o.current.getContext("2d"),c=l.createImageData(n,n),d=r?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];for(let p=0;p<n;p++)for(let u=0;u<n;u++){const h=e[(n-1-p)*n+u];if(h===null)continue;const x=s>a?Math.max(0,Math.min(1,(h-a)/(s-a))):.5,S=(r?x:Math.asinh(8*x)/Math.asinh(8))*2,_=Math.min(1,Math.floor(S)),f=S-_,m=(p*n+u)*4;for(let M=0;M<3;M++)c.data[m+M]=d[_][M]*(1-f)+d[_+1][M]*f;c.data[m+3]=255}l.putImageData(c,0,0)},[e,n,a,s,r]),g.jsxs("section",{className:"panel lens-map",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:t})}),g.jsxs("div",{className:"heat-view",children:[g.jsx("canvas",{ref:o,width:n,height:n,role:"img","aria-label":t}),g.jsx("div",{className:"heat-scale "+(r?"residual":"")}),g.jsxs("div",{className:"heat-meta",children:[g.jsx("span",{children:Ie(a,2)}),g.jsx("span",{children:r?"Δκ":"κ"}),g.jsx("span",{children:Ie(s,2)})]}),g.jsxs("p",{className:"muted",children:["±",Ie(i)," kpc per axis"]})]})]})}function Gs({label:t,name:e,min:n,max:i,value:a,step:s="any",required:r=!0}){return g.jsxs("label",{className:"field",children:[g.jsx("span",{children:t}),g.jsx("input",{name:e,type:"number",min:n,max:i,step:s,defaultValue:a,required:r})]})}function p3({onRecord:t}){const[e,n]=he.useState("normalized"),[i,a]=he.useState(!1),[s,r]=he.useState(0),[o,l]=he.useState(""),[c,d]=he.useState(null);async function p(m){m.preventDefault();const M=new FormData(m.currentTarget);M.get("ra")===""&&M.delete("ra"),M.get("dec")===""&&M.delete("dec");for(const A of["uncertainty","footprint"]){const v=M.get(A);v instanceof File&&!v.name&&v.size===0&&M.delete(A)}const y=M.get("primary");if(y instanceof File&&y.size>128*1024**2){l("Choose a FITS file under 128 MiB.");return}const R=M.get("simulation");if(R instanceof File&&R.size>16*1024**2){l("Choose a simulation JSON under 16 MiB.");return}a(!0),l(""),d(null);try{const A=await(await pi("/api/public-data/compare-convergence",{method:"POST",body:M})).json(),v=A.ranked[0];r(v?A.tracks[v.track].snapshots[v.snapshot].time:A.time),d(A),A.record_id&&(t==null||t(A.record_id))}catch(A){l(A.message)}finally{a(!1)}}function u(){const m=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),M=document.createElement("a");M.href=m,M.download="lensing-comparison-report.json",M.click(),setTimeout(()=>URL.revokeObjectURL(m),1e3)}const h=(c==null?void 0:c.tracks.map(m=>m.snapshots.find(M=>M.time===s)??m.snapshots.at(-1)))??[],x=c?[...c.observed,...h.flatMap(m=>m.map)].filter(m=>m!==null):[],S=Math.min(0,...x),_=Math.max(0,...x),f=c?Math.max(...h.flatMap(m=>m.residual.map(M=>Math.abs(M??0)))):0;return g.jsxs("div",{className:"matcher-grid",children:[g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Comparison inputs"})}),g.jsxs("form",{className:"workspace-form lens-form",onSubmit:p,children:[g.jsxs("div",{className:"lens-links",children:[g.jsx("a",{href:h3,target:"_blank",rel:"noreferrer",children:"Abell 2744 κ FITS"}),g.jsx("a",{href:d3,target:"_blank",rel:"noreferrer",children:"Hubble Frontier Fields archive"})]}),g.jsx("p",{className:"muted",children:"Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1."}),g.jsxs("fieldset",{disabled:i,className:"lens-fields",children:[g.jsxs("label",{className:"field file-field",children:[g.jsx("span",{children:"Downloaded simulation (.json)"}),g.jsx("input",{name:"simulation",type:"file",accept:".json,application/json","aria-describedby":"simulation-file-help",required:!0}),g.jsx("small",{id:"simulation-file-help",children:"From Simulation → Download simulation JSON."})]}),g.jsxs("label",{className:"field file-field",children:[g.jsx("span",{children:"Public convergence map (.fits or .fits.gz)"}),g.jsx("input",{name:"primary",type:"file",accept:".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits",required:!0})]}),g.jsx(Gs,{label:"Lens redshift",name:"lens_z",min:.001,max:5,value:.308}),g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Map calibration"}),g.jsxs("select",{value:e,onChange:m=>n(m.target.value),children:[g.jsx("option",{value:"normalized",children:"Geometry normalized to Dls / Ds = 1"}),g.jsx("option",{value:"source",children:"Specified source redshift"})]})]}),e==="source"?g.jsx(Gs,{label:"Map source redshift",name:"source_z",min:.001,max:20,value:3}):g.jsx("input",{type:"hidden",name:"source_z",value:"0"}),g.jsxs("details",{children:[g.jsx("summary",{children:"Map alignment and optional FITS files"}),g.jsxs("div",{className:"lens-advanced",children:[g.jsx(Gs,{label:"Smoothing σ (kpc)",name:"smoothing",min:10,max:300,value:75}),g.jsxs("label",{className:"field file-field",children:[g.jsx("span",{children:"κ uncertainty FITS (optional)"}),g.jsx("input",{name:"uncertainty",type:"file",accept:".fits,.fits.gz"})]}),g.jsxs("label",{className:"field file-field",children:[g.jsx("span",{children:"Valid-pixel mask FITS (optional)"}),g.jsx("input",{name:"footprint",type:"file",accept:".fits,.fits.gz"})]}),g.jsx("p",{className:"muted",children:"Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere."}),g.jsx(Gs,{label:"Merger-axis angle, east toward north (°)",name:"angle",min:-180,max:180,value:0}),g.jsx(Gs,{label:"Centre RA, ICRS (°)",name:"ra",min:0,max:359.999999,required:!1}),g.jsx(Gs,{label:"Centre Dec, ICRS (°)",name:"dec",min:-89.999999,max:89.999999,required:!1}),g.jsx("p",{className:"muted",children:"Leave both coordinates blank to use the FITS image centre."})]})]})]}),g.jsx("button",{className:"button primary",type:"submit",disabled:i,children:"Compare files"}),i&&g.jsx("p",{role:"status",children:"Aligning the public map and scoring your saved snapshots…"}),o&&g.jsx("p",{className:"matcher-error",role:"alert",children:o})]})]}),g.jsx("div",{className:"projection-results",children:c?g.jsxs(g.Fragment,{children:[g.jsx(f3,{tracks:c.tracks,ranked:c.ranked,metric:c.ranking_metric,selected:s,onSelect:r,coreRadius:c.core_radius,download:u}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Comparison results"})}),g.jsxs("div",{className:"workspace-form",children:[g.jsxs("p",{className:"lens-filename",children:["Simulation file · ",c.simulation_file]}),g.jsxs("p",{className:"lens-filename",children:["Public FITS · ",c.name]}),c.record_id&&g.jsxs("p",{className:"muted",children:["Research record ",c.record_id]}),c.near_matches&&g.jsxs("p",{className:"muted",children:[Ie(c.near_matches.count)," snapshots within 5% of the lowest error, from ",Ie(c.near_matches.min_time)," to ",Ie(c.near_matches.max_time)," Myr, at σ/m ",c.near_matches.sigmas.join(", ")," cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model."]}),c.ranked.length===0&&g.jsx("p",{className:"matcher-error",children:"The simulation file reports failed numerical checks for every track. You can still inspect their snapshots."}),c.ranking_stability&&g.jsxs("p",{className:"muted",children:["Under resampling of ",c.ranking_stability.blocks," spatial blocks, the middle 90% of top-ranked times was ",c.ranking_stability.time_quantiles_myr.map(m=>Ie(m)).join("–")," Myr. Selection frequencies ",c.ranking_stability.model_selection_frequency.map(m=>(m.sigma===0?"CDM":"SIDM "+m.sigma)+" "+Ie(m.fraction*100)+"%").join(" · "),". These describe ranking stability under the resampling assumptions."]}),g.jsxs("p",{className:"muted",children:["Common sky coverage ",Ie(100*c.coverage,1),"% · Snapshot ",Ie(s)," Myr · Smoothing ",Ie(c.smoothing)," kpc"]}),g.jsxs("p",{className:"muted",children:["Lens z ",c.lens_z," · ",c.source_z?"Source z "+c.source_z:"Dls / Ds = 1"," · Centre ",Ie(c.ra,5),"°, ",Ie(c.dec,5),"°"]}),g.jsx("div",{className:"matcher-table",children:g.jsxs("table",{children:[g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Simulation"}),g.jsx("th",{children:"κ RMSE"}),g.jsx("th",{children:"Scatter events"}),g.jsx("th",{children:"Halo separation (kpc)"}),g.jsx("th",{children:"Central density (M☉/kpc³)"}),g.jsx("th",{children:"Mass in field (M☉)"})]})}),g.jsx("tbody",{children:h.map(m=>g.jsxs("tr",{children:[g.jsx("td",{children:m.sigma===0?"CDM":"SIDM · "+m.sigma+" cm²/g"}),g.jsx("td",{children:Ie(m.rmse,4)}),g.jsx("td",{children:Ie(m.scatter)}),g.jsx("td",{children:Ie(m.separation,1)}),g.jsx("td",{children:m.central_density.toExponential(2)}),g.jsx("td",{children:m.projected_mass.toExponential(2)})]},m.sigma))})]})}),g.jsx("p",{className:"muted",children:"Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory."})]})]}),g.jsxs("div",{className:"matcher-maps",children:[g.jsx(Xf,{title:"Published κ reconstruction",values:c.observed,bins:c.bins,radius:c.radius,low:S,high:_}),h.map(m=>g.jsx(Xf,{title:m.sigma===0?"CDM convergence":"SIDM "+m.sigma+" convergence",values:m.map,bins:c.bins,radius:c.radius,low:S,high:_},m.sigma))]}),g.jsx("div",{className:"projection-pair",children:h.map(m=>g.jsx(Xf,{title:m.sigma===0?"CDM − published":"SIDM "+m.sigma+" − published",values:m.residual,bins:c.bins,radius:c.radius,low:-f,high:f,residual:!0},m.sigma))})]}):g.jsx("section",{className:"panel workspace-form matcher-empty",children:g.jsx("p",{children:"Upload both files to see side-by-side maps, match scores, and the collision timeline."})})})]})}function H0({item:t}){return g.jsxs("article",{className:"source-entry",children:[g.jsx("h3",{children:g.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",children:t.title})}),g.jsxs("p",{className:"muted",children:[t.authors," · ",t.date," · ",t.version]}),g.jsx("p",{children:t.summary}),g.jsxs("details",{children:[g.jsx("summary",{children:"Source details"}),g.jsxs("dl",{children:[g.jsxs("div",{children:[g.jsx("dt",{children:"Quantities and units"}),g.jsxs("dd",{children:[t.quantities.join(", ")," · ",t.units]})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Assumptions"}),g.jsx("dd",{children:t.assumptions})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Scope"}),g.jsx("dd",{children:t.range})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Uncertainty"}),g.jsx("dd",{children:t.uncertainty})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Validation status"}),g.jsx("dd",{children:t.validation})]})]})]})]})}function m3({recordId:t}){const[e,n]=he.useState([]),[i,a]=he.useState(null),[s,r]=he.useState(""),[o,l]=he.useState(t),[c,d]=he.useState(null),[p,u]=he.useState(""),[h,x]=he.useState(!1);he.useEffect(()=>{const _=new AbortController;return pi("/api/research/evidence",{signal:_.signal}).then(f=>f.json()).then(n).catch(f=>{_.signal.aborted||u(f.message)}),pi("/api/research/benchmark",{signal:_.signal}).then(f=>f.json()).then(a).catch(f=>{_.signal.aborted||u(f.message)}),()=>_.abort()},[]);async function S(_){_.preventDefault(),x(!0),u(""),d(null);try{const f=await pi("/api/research/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s,record_id:o.trim()||null})});d(await f.json())}catch(f){u(f.message)}finally{x(!1)}}return g.jsxs("div",{className:"projection-results",children:[g.jsxs("div",{className:"secondary-grid research-layout",children:[g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Research assistant"})}),g.jsxs("form",{className:"workspace-form",onSubmit:S,children:[g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Question"}),g.jsx("textarea",{value:s,onChange:_=>r(_.target.value),required:!0,minLength:3,maxLength:1500,placeholder:"What does this map tell me about the merger?"})]}),g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Research record ID (optional)"}),g.jsx("input",{value:o,onChange:_=>l(_.target.value),maxLength:64})]}),g.jsx("button",{className:"button primary",disabled:h,children:h?"Finding evidence…":"Find evidence"}),p&&g.jsx("p",{role:"alert",className:"matcher-error",children:p})]}),c&&g.jsxs("div",{className:"workspace-form",children:[g.jsx("p",{className:"muted",children:c.method}),c.unsupported&&g.jsx("p",{children:c.unsupported}),c.verified_facts&&g.jsxs("details",{open:!0,children:[g.jsx("summary",{children:"Recorded calculation results"}),g.jsx("pre",{className:"validation-report",children:JSON.stringify(c.verified_facts,null,2)})]}),c.evidence.map(_=>g.jsx(H0,{item:_},_.id))]})]}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Numerical AI benchmark"})}),i&&g.jsxs("div",{className:"workspace-form",children:[g.jsxs("p",{children:[i.simulation_runs_used," of ",i.simulation_runs_screened," runs passed numerical screening. Training and testing used separate seed groups."]}),g.jsx("div",{className:"matcher-table",children:g.jsxs("table",{children:[g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Method"}),g.jsx("th",{children:"Correct"}),g.jsx("th",{children:"Accuracy range*"}),g.jsx("th",{children:"Batch inference (ms)"})]})}),g.jsx("tbody",{children:Object.entries(i.results).map(([_,f])=>g.jsxs("tr",{children:[g.jsx("td",{children:_}),g.jsxs("td",{children:[f.correct,"/",f.examples]}),g.jsxs("td",{children:[Ie(100*f.group_bootstrap_95[0]),"–",Ie(100*f.group_bootstrap_95[1]),"%"]}),g.jsx("td",{children:Ie(f.inference_ms,2)})]},_))})]})}),g.jsxs("p",{className:"muted",children:["*95% bootstrap intervals resampling ",i.test_seeds," held-out seed groups. ",i.scope,". Batch timing comes from one CPU run."]})]})]})]}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Scientific evidence"})}),g.jsx("div",{className:"workspace-form evidence-list",children:e.map(_=>g.jsx(H0,{item:_},_.id))})]})]})}const g3=[["simulation","Simulation"],["projection","Compare with public data"],["calculator","Calculator"],["validation","Validation"],["research","Research"]],G0={head:"Head-on merger",offset:"Off-centre merger",unequal:"Unequal-mass merger",isolated:"Isolated halo"},_3={head:{},offset:{impact:850},unequal:{ratio:.33,impact:400},isolated:{preset:"isolated"}};function v3(t){if(!t.length)return;const e=Object.keys(t[0]),n=[e.join(","),...t.map(s=>e.map(r=>s[r]).join(","))].join(`
`),i=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a=document.createElement("a");a.href=i,a.download="dark-matter-telemetry.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function x3(){const[t,e]=he.useState("simulation"),[n,i]=he.useState(""),[a,s]=he.useState(""),[r,o]=he.useState(null),[l,c]=he.useState(Zl),[d,p]=he.useState(Zl),[u,h]=he.useState("head"),[x,S]=he.useState("head"),[_,f]=he.useState(""),[m,M]=he.useState(null),[y,R]=he.useState([]),[A,v]=he.useState(!1),[b,w]=he.useState(!1),[D,I]=he.useState(""),[H,K]=he.useState(4),[O,X]=he.useState([!0,!0]),[L,U]=he.useState(!1),[W,B]=he.useState(3),[Z,ae]=he.useState(0),[Ee,se]=he.useState(void 0),[z,ie]=he.useState(!1),[ue,ge]=he.useState(!1),[oe,Ne]=he.useState(null),[dt,we]=he.useState(""),Oe=he.useRef(!1),Ye=he.useRef(!1),Fe=he.useRef(null),be=m==null?void 0:m.stats,Ze=JSON.stringify(l)!==JSON.stringify(d)||u!==x;async function wt(q,He){if(Oe.current)return;Oe.current=!0,w(!0),v(!1),I("");let Te="";try{Te=(await(await pi("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(q)})).json()).id;const C=await F0(Te,0,L);f(Te),p(q),S(He),M(C),R([C.stats]),i(""),Ne(null),X([!0,!0]),_&&fetch("/api/runs/"+_,{method:"DELETE"}).catch(()=>{})}catch(Le){Te&&fetch("/api/runs/"+Te,{method:"DELETE"}).catch(()=>{}),I(String(Le.message))}finally{Oe.current=!1,w(!1)}}he.useEffect(()=>{Ye.current||(Ye.current=!0,wt(Zl,"head"))},[]);async function st(q,He=L,Te=W){if(!(Oe.current||!_)){Oe.current=!0,w(!0);try{const Le=await F0(_,q,He,Te);M(Le),q&&R(C=>[...C.slice(-1499),Le.stats])}catch(Le){I(Le.message),v(!1)}finally{Oe.current=!1,w(!1)}}}he.useEffect(()=>{if(!A||!_||b)return;const q=window.setTimeout(()=>{st(H)},70);return()=>clearTimeout(q)},[A,_,b,H,L,W]);async function hn(){if(!(Oe.current||A||!_||!(be!=null&&be.step))){Oe.current=!0,w(!0),I("");try{const q=await pi("/api/runs/"+_+"/simulation.json"),He=d.sigma?"simulation-sidm.json":"simulation-cdm.json",Te=URL.createObjectURL(await q.blob()),Le=document.createElement("a");Le.href=Te,Le.download=He,Le.click(),setTimeout(()=>URL.revokeObjectURL(Te),1e3),i(He)}catch(q){I(q.message)}finally{Oe.current=!1,w(!1)}}}function zt(){const q=!L;U(q),!A&&!Oe.current&&st(0,q,W)}function En(q){B(q),L&&!A&&!Oe.current&&st(0,!0,q)}const pn=q=>se(He=>({id:((He==null?void 0:He.id)??0)+1,preset:q}));async function mn(){try{we(""),Ne(await(await pi("/api/runs/"+_+"/groups")).json())}catch(q){we(q.message)}}const F=(q,He,Te,Le,C,E)=>g.jsxs("label",{className:"field",children:[g.jsx("span",{children:He}),g.jsxs("div",{className:"input-wrap",children:[g.jsx("input",{required:!0,type:"number",value:typeof l[q]=="number"?l[q]:0,step:Le,min:C,max:E,onChange:G=>c({...l,[q]:G.target.value===""?"":G.target.valueAsNumber})}),Te&&g.jsx("small",{children:Te})]})]}),bn=q=>{h(q),c({...Zl,..._3[q],count:l.count,sigma:l.sigma,seed:l.seed})},xt=q=>{e(q),q!=="simulation"&&v(!1)},yt=d.sigma?"SIDM":"CDM";return g.jsxs("div",{className:"app-shell",children:[g.jsxs("header",{className:"topbar",children:[g.jsxs("div",{className:"brand",children:[g.jsx("strong",{children:"myctophidae"}),g.jsx("small",{children:"GALAXY CLUSTER SIMULATOR"})]}),g.jsx("nav",{"aria-label":"Workspaces",children:g3.map(([q,He])=>g.jsx("button",{onClick:()=>xt(q),className:t===q?"active":"","aria-current":t===q?"page":void 0,children:He},q))}),g.jsx("span",{className:"engine-status",children:g.jsx("span",{children:"C17 ENGINE"})})]}),t==="simulation"?g.jsxs("main",{className:"workspace",children:[g.jsxs("div",{className:"page-heading",children:[g.jsxs("div",{children:[g.jsxs("p",{className:"crumb",children:["WORKBENCH ",g.jsx("span",{children:"/"})," SIMULATION"]}),g.jsx("h1",{children:"Galaxy cluster collision"}),g.jsx("p",{className:"subtitle",children:"Play the simulation, then pause and download your results to compare with a public lensing map."})]}),g.jsxs("div",{className:"simulation-export",children:[g.jsx("button",{className:"button primary",onClick:()=>void hn(),disabled:!(be!=null&&be.step)||A||b,children:"Download simulation JSON"}),n&&g.jsx("button",{className:"button",onClick:()=>xt("projection"),children:"Go to comparison"})]})]}),n&&g.jsxs("p",{className:"export-status muted",role:"status",children:["Download started for ",n,". Select it on the comparison page."]}),D&&g.jsxs("div",{className:"error",role:"alert",children:[g.jsx("span",{children:D}),!_&&g.jsx("button",{className:"retry",type:"button",disabled:b,onClick:()=>void wt(d,x),children:"Retry connection"}),g.jsx("button",{onClick:()=>I(""),children:"Dismiss"})]}),g.jsxs("div",{className:"simulation-grid",children:[g.jsxs("form",{className:"panel setup",onSubmit:q=>{q.preventDefault(),Ze&&wt(l,u)},children:[g.jsxs("div",{className:"panel-heading",children:[g.jsx("h2",{children:"Run configuration"}),Ze&&g.jsx("button",{className:"button primary apply-settings",type:"submit",disabled:b,"aria-label":"Apply settings and reset simulation",title:"Apply settings and restart at step zero",children:"Apply"})]}),g.jsxs("div",{className:"setup-body",children:[g.jsxs("label",{className:"field field-full",children:[g.jsx("span",{children:"Scenario"}),g.jsx("div",{className:"select-wrap",children:g.jsx("select",{value:u,onChange:q=>bn(q.target.value),children:Object.entries(G0).map(([q,He])=>g.jsx("option",{value:q,children:He},q))})})]}),g.jsxs("fieldset",{children:[g.jsx("legend",{children:"Dark matter model"}),g.jsxs("div",{className:"segments",children:[g.jsx("button",{type:"button","aria-pressed":!l.sigma,onClick:()=>c({...l,sigma:0}),children:"CDM"}),g.jsx("button",{type:"button","aria-pressed":!!l.sigma,onClick:()=>c({...l,sigma:l.sigma||1,adaptive:!1}),children:"SIDM"})]})]}),!!l.sigma&&F("sigma","Cross-section","cm²/g",.1,.1,5),g.jsxs("div",{className:"parameter-grid",children:[F("count","Particles","",1,128,16e3),F("dt",l.adaptive?"Maximum Δt":"Time step","Myr",.001,.001,40),l.preset==="collision"&&F("speed","Relative velocity","km/s",1,0,5e4),l.preset==="collision"&&F("impact","Impact parameter","kpc",1,0,1e6)]}),g.jsx("button",{className:"disclosure",type:"button",onClick:()=>ie(!z),"aria-expanded":z,children:g.jsx("span",{children:"Advanced settings"})}),z&&g.jsxs("div",{className:"parameter-grid advanced",children:[g.jsxs("label",{className:"field field-full",children:[g.jsx("span",{children:"Gravity solver"}),g.jsxs("select",{value:l.solver,onChange:q=>c({...l,solver:q.target.value}),children:[g.jsx("option",{value:"tree",children:"Barnes–Hut"}),g.jsx("option",{value:"direct",children:"Direct sum"})]})]}),g.jsxs("label",{className:"field field-full",children:[g.jsx("span",{children:"Integration schedule"}),g.jsxs("select",{value:l.adaptive?"adaptive":"fixed",onChange:q=>c({...l,adaptive:q.target.value==="adaptive"}),children:[g.jsx("option",{value:"fixed",children:"Fixed steps"}),g.jsx("option",{value:"adaptive",disabled:!!l.sigma,children:"Synchronized adaptive · experimental"})]})]}),l.adaptive&&F("min_dt","Minimum Δt","Myr",.001,.001,l.dt),l.adaptive&&F("eta","Step tolerance η","",.001,.001,1),F("primary","Halo mass","10¹² M☉",.001,.001,1e6),F("scale","Scale radius","kpc",1,1,1e5),l.preset==="collision"&&F("ratio","Mass ratio","",.01,.1,1),l.preset==="collision"&&F("separation","Separation","kpc",1,0,1e6),F("softening","Softening","kpc",.001,.001,1e4),l.solver==="tree"&&F("theta","Opening angle θ","",.01,0,1.5),l.solver==="tree"&&F("leaf","Leaf capacity","",1,1,128),l.solver==="tree"&&F("depth","Tree depth limit","",1,1,24),!!l.sigma&&F("smoothing","SIDM radius","kpc",.01,.01,1e5),F("link","FoF link length","kpc",.01,.01,1e5),F("seed","Random seed","",1,0,2**32-1)]}),g.jsx("p",{className:"setup-note",children:"Isotropic Plummer initial conditions"})]})]}),g.jsxs("section",{className:"panel view-panel",children:[g.jsxs("div",{className:"panel-heading view-heading",children:[g.jsx("h2",{children:"Particle viewport"}),g.jsx("span",{className:"viewport-tag",children:"3D"}),g.jsxs("div",{className:"view-actions",children:[g.jsx("button",{className:"button viewport-control",onClick:zt,"aria-label":"Toggle octree boundaries",title:"Octree boundaries","aria-pressed":L,disabled:d.solver==="direct"||b&&!A,children:"Octree"}),L&&d.solver==="tree"&&g.jsxs("select",{className:"octree-depth","aria-label":"Octree depth",value:W,onChange:q=>En(Number(q.target.value)),children:[g.jsx("option",{value:1,children:"L1"}),g.jsx("option",{value:2,children:"L2"}),g.jsx("option",{value:3,children:"L3"}),g.jsx("option",{value:4,children:"L4"})]}),["iso","front","top","side"].map(q=>g.jsx("button",{className:"button viewport-control",onClick:()=>pn(q),title:q+" view",children:q[0].toUpperCase()+q.slice(1)},q)),g.jsx("button",{className:"button viewport-control",onClick:()=>pn("fit"),title:"Fit simulation to view",children:"Fit"}),g.jsx("button",{className:"button viewport-control",onClick:()=>ae(Z+1),"aria-label":"Reset camera",title:"Reset camera",children:"Reset"}),g.jsx("button",{className:"button viewport-control",onClick:()=>{var q,He;document.fullscreenElement?document.exitFullscreen():(He=(q=Fe.current)==null?void 0:q.requestFullscreen())==null||He.catch(()=>{})},"aria-label":"Toggle fullscreen",title:"Fullscreen",children:"Full"})]})]}),g.jsxs("div",{ref:Fe,className:"scene-wrap",children:[g.jsx(a3,{frame:m,show:O,showBoxes:L,reset:Z,cameraCommand:Ee}),g.jsxs("div",{className:"viewport-top",children:[g.jsx("span",{className:"status-chip",children:A?"RUNNING":m?"PAUSED":D?"OFFLINE":"INITIALIZING"}),g.jsxs("span",{children:[d.solver==="tree"?"Barnes–Hut":"Direct gravity"," ",g.jsx("span",{className:"muted",children:"/"})," ",yt]})]}),g.jsxs("div",{className:"view-legend",children:[g.jsx("button",{"aria-pressed":O[0],onClick:()=>X([!O[0],O[1]]),className:"halo-a",children:"Halo A"}),d.preset!=="isolated"&&g.jsx("button",{"aria-pressed":O[1],onClick:()=>X([O[0],!O[1]]),className:"halo-b",children:"Halo B"})]}),g.jsx("div",{className:"view-guide",children:"Drag to orbit · Scroll to zoom · Shift + drag to pan"})]}),g.jsxs("div",{className:"transport",children:[g.jsx("button",{className:"button playback",disabled:!_,onClick:()=>v(!A),children:A?"Pause":be!=null&&be.step?"Resume":"Play"}),g.jsx("button",{className:"button transport-control",title:"Advance one step","aria-label":"Advance one step",disabled:!_||A||b,onClick:()=>void st(1),children:"Single step"}),g.jsx("button",{className:"button transport-control",title:"Reset run","aria-label":"Reset run",disabled:!_||b,onClick:()=>void wt(d,x),children:"Reset run"}),g.jsx("span",{className:"transport-divider"}),g.jsxs("label",{className:"rate",children:[g.jsx("span",{className:"sr-only",children:"Playback speed"}),g.jsxs("select",{value:H,onChange:q=>K(Number(q.target.value)),children:[g.jsx("option",{value:"1",children:"¼×"}),g.jsx("option",{value:"2",children:"½×"}),g.jsx("option",{value:"4",children:"1×"}),g.jsx("option",{value:"8",children:"2×"}),g.jsx("option",{value:"12",children:"3×"})]})]}),g.jsxs("div",{className:"clock",children:[g.jsx("span",{children:"T"})," ",Ie(be==null?void 0:be.time)," ",g.jsx("small",{children:"Myr"}),g.jsx("b",{})," ",g.jsx("span",{children:"STEP"})," ",Ie(be==null?void 0:be.step)]})]})]}),g.jsxs("aside",{className:"diagnostic-stack",children:[g.jsxs("section",{className:"panel telemetry",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Run telemetry"})}),g.jsxs("div",{className:"telemetry-main",children:[g.jsx("span",{children:"HALO SEPARATION"}),g.jsxs("strong",{children:[d.preset==="isolated"?"—":Ie((be==null?void 0:be.separation)===void 0?void 0:be.separation/1e3,2)," ",g.jsx("small",{children:"Mpc"})]})]}),g.jsxs("dl",{children:[g.jsxs("div",{children:[g.jsx("dt",{children:"Total particles"}),g.jsx("dd",{children:m?Ie(d.count):"—"})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Energy drift"}),g.jsx("dd",{className:"value-accent",children:be?Ie(be.drift*100,3)+"%":"—"})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"FoF groups"}),g.jsx("dd",{children:Ie(be==null?void 0:be.groups)})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Scattering events"}),g.jsx("dd",{children:Ie(be==null?void 0:be.scatter)})]})]}),be&&be.max_particle_optical_depth>.1&&g.jsxs("p",{className:"caution",title:"A smaller time step reduces accumulated scattering probability.",children:["High SIDM optical depth (",Ie(be.max_particle_optical_depth,2),"). Reduce Δt."]})]}),g.jsxs("section",{className:"panel structures",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"C data structures"})}),g.jsxs("dl",{children:[g.jsxs("div",{children:[g.jsx("dt",{children:"Octree nodes"}),g.jsx("dd",{children:Ie(be==null?void 0:be.nodes)})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Hash cells"}),g.jsx("dd",{children:Ie(be==null?void 0:be.cells)})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Largest FoF group"}),g.jsx("dd",{children:Ie(be==null?void 0:be.largest)})]}),g.jsxs("div",{children:[g.jsx("dt",{children:"Min-heap"}),g.jsx("dd",{title:d.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active",children:d.adaptive?"Active":"Idle"})]})]}),g.jsx("button",{className:"disclosure inspect",onClick:()=>{ge(!ue),!ue&&_&&mn()},"aria-expanded":ue,children:g.jsx("span",{children:ue?"Hide diagnostics":"Inspect diagnostics"})})]})]})]}),ue&&g.jsxs("section",{className:"panel deep-diagnostics",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Engine diagnostics"})}),g.jsx("div",{className:"deep-grid",children:[["Depth","depth"],["Aggregates accepted","accepted"],["Nodes opened","opened"],["Stack pushes","pushes"],["Stack pops","pops"],["Force evaluations","interactions"],["Hash collisions","collisions"],["Candidates examined","candidates"],["Tree build (ms)","tree_ms"],["Force walk (ms)","force_ms"],["Last Δt (Myr)","last_dt"],["Heap builds","heap_builds"],["Heap peeks","heap_peeks"]].map(([q,He])=>g.jsxs("div",{children:[g.jsx("span",{children:q}),g.jsx("strong",{children:Ie(be==null?void 0:be[He],He.endsWith("_ms")||He==="last_dt"?2:0)})]},He))}),g.jsxs("div",{className:"groups",children:[g.jsx("button",{className:"button",disabled:!_,onClick:()=>void mn(),children:"Refresh FoF groups"}),dt&&g.jsx("p",{role:"alert",children:dt}),oe&&g.jsx("div",{className:"group-table",children:g.jsxs("table",{children:[g.jsx("caption",{children:"Largest geometric components at last refresh"}),g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Particles"}),g.jsx("th",{children:"Mass (M☉)"}),g.jsx("th",{children:"Centre (kpc)"})]})}),g.jsx("tbody",{children:oe.slice(0,8).map((q,He)=>g.jsxs("tr",{children:[g.jsx("td",{children:Ie(q.count)}),g.jsx("td",{children:q.mass.toExponential(3)}),g.jsx("td",{children:q.center.map(Te=>Ie(Te,1)).join(" / ")})]},He))})]})})]})]}),g.jsxs("div",{className:"chart-heading",children:[g.jsx("div",{children:g.jsx("h2",{children:"Evolution"})}),g.jsxs("span",{children:[G0[x]," ",g.jsx("b",{children:"·"})," Seed ",d.seed]})]}),g.jsxs("div",{className:"chart-grid",children:[g.jsx(Vf,{history:y,field:"separation",label:"Halo separation",unit:"kpc",color:"#efbc75"}),g.jsx(Vf,{history:y,field:"drift",label:"Energy conservation",unit:"% drift",color:"#b6adfa",scale:100}),g.jsx(Vf,{history:y,field:"scatter",label:"Scattering events",unit:"cumulative",color:"#61cadd"})]}),g.jsxs("details",{children:[g.jsx("summary",{children:"Inspect simulation snapshots"}),g.jsx(S3,{id:_,reference:r,setReference:o})]}),g.jsxs("footer",{children:[g.jsxs("span",{children:["Plummer halos · ",d.adaptive?"Experimental synchronized steps":"Fixed-step leapfrog"," · Physical units"]}),_&&g.jsxs("div",{className:"footer-downloads",children:[g.jsx("button",{className:"button",onClick:()=>v3(y),disabled:!y.length,children:"Export telemetry CSV"}),g.jsx("a",{href:"/api/runs/"+_+"/snapshot.h5",children:"Download HDF5 snapshot"})]})]})]}):g.jsxs("main",{className:"workspace secondary",children:[t==="projection"&&g.jsxs(g.Fragment,{children:[g.jsx(Ho,{section:"COMPARISON",title:"Compare simulation with public data",text:"Match your saved C simulation snapshots against a published lensing map."}),g.jsx(p3,{onRecord:s})]}),t==="calculator"&&g.jsx(y3,{}),t==="validation"&&g.jsx(E3,{}),t==="research"&&g.jsxs(g.Fragment,{children:[g.jsx(Ho,{section:"RESEARCH",title:"Research evidence",text:"Trace model comparisons back to measured results and original research."}),g.jsx(m3,{recordId:a})]})]})]})}function Ho({section:t,title:e,text:n}){return g.jsx("div",{className:"page-heading",children:g.jsxs("div",{children:[g.jsxs("p",{className:"crumb",children:["WORKBENCH ",g.jsx("span",{children:"/"})," ",t]}),g.jsx("h1",{children:e}),g.jsx("p",{className:"subtitle",children:n})]})})}function S3({id:t,reference:e,setReference:n}){const[i,a]=he.useState((e==null?void 0:e.axis)??2),[s,r]=he.useState((e==null?void 0:e.radius)??4500),[o,l]=he.useState(null),[c,d]=he.useState(!1),[p,u]=he.useState("");async function h(R){R.preventDefault(),d(!0),u("");try{l(await(await pi("/api/runs/"+t+"/density?axis="+i+"&radius="+s)).json())}catch(A){u(A.message)}finally{d(!1)}}const x=e&&o&&e!==o&&e.axis===o.axis&&e.radius===o.radius&&e.bins===o.bins&&e.unit===o.unit&&Math.abs(e.time-o.time)<1e-8,S=x?{...o,values:o.values.map((R,A)=>R-e.values[A])}:null,_=x?Math.max(...e.values,...o.values):void 0,f=S?S.values.reduce((R,A)=>Math.max(R,Math.abs(A)),0):void 0,m=S&&S.values.reduce((R,A)=>R+Math.abs(A),0)/S.values.length,M=S&&Math.sqrt(S.values.reduce((R,A)=>R+A*A,0)/S.values.length),y=R=>(R.settings.sigma?"SIDM σ/m = "+R.settings.sigma+" cm²/g":"CDM")+" · seed "+R.settings.seed;return g.jsxs(g.Fragment,{children:[g.jsx(Ho,{section:"MASS PROJECTION",title:"Projected mass density",text:"Inspect a snapshot or compare two simulations at the same physical time."}),g.jsxs("div",{className:"secondary-grid",children:[g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Projection settings"})}),g.jsxs("form",{className:"workspace-form",onSubmit:h,children:[g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Integrate along"}),g.jsxs("select",{value:i,onChange:R=>a(Number(R.target.value)),children:[g.jsx("option",{value:"2",children:"z axis (x–y plane)"}),g.jsx("option",{value:"1",children:"y axis (z–x plane)"}),g.jsx("option",{value:"0",children:"x axis (y–z plane)"})]})]}),g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Half-width (kpc)"}),g.jsx("input",{type:"number",min:"1",max:"1000000",required:!0,value:s,onChange:R=>r(Number(R.target.value))})]}),g.jsx("button",{className:"button primary",disabled:!t||c,children:"Generate map"}),g.jsx("button",{type:"button",className:"button",disabled:!o,onClick:()=>n(o),children:"Pin as reference"}),e&&g.jsxs(g.Fragment,{children:[g.jsxs("p",{className:"muted",children:["Pinned at ",Ie(e.time)," Myr · ",y(e)]}),g.jsx("button",{type:"button",className:"button",onClick:()=>n(null),children:"Clear reference"})]}),p&&g.jsx("p",{role:"alert",children:p})]})]}),g.jsxs("div",{className:"projection-results",children:[e&&o&&e!==o&&!x&&g.jsx("p",{className:"error",children:"Match the pinned map’s time, axis and extent before computing residuals."}),g.jsxs("div",{className:e?"projection-pair":"",children:[e&&g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Pinned reference"})}),g.jsx(kf,{data:e,maxValue:_}),g.jsx("p",{className:"projection-caption",children:y(e)})]}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Surface mass density (M☉/kpc²)"})}),g.jsx(kf,{data:o,maxValue:_}),o&&g.jsx("p",{className:"projection-caption",children:y(o)})]})]}),S&&g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Residual (current − reference)"})}),g.jsxs("div",{className:"residual-layout",children:[g.jsx(kf,{data:S,maxValue:f,residual:!0}),g.jsxs("div",{className:"workspace-form",children:[g.jsxs("div",{className:"result-grid",children:[g.jsxs("div",{children:[g.jsx("span",{children:"MAE"}),g.jsx("strong",{children:m==null?void 0:m.toExponential(3)}),g.jsx("small",{children:"M☉/kpc²"})]}),g.jsxs("div",{children:[g.jsx("span",{children:"RMSE"}),g.jsx("strong",{children:M==null?void 0:M.toExponential(3)}),g.jsx("small",{children:"M☉/kpc²"})]})]}),g.jsx("p",{className:"muted",children:"Pixel-wise surface-density differences. The two source maps share a color scale."})]})]})]})]})]})]})}const V0=["NFW","Plummer","Hernquist","Burkert","Einasto"],M3=["ρₛ / [x(1 + x)²]","ρₛ(1 + x²)⁻⁵ᐟ²","ρₛ / [x(1 + x)³]","ρₛ / [(1 + x)(1 + x²)]","ρₛ exp[(2/α)(1 − xᵅ)]"];function y3(){const[t,e]=he.useState(1),[n,i]=he.useState([420,420,32e5,.18]),[a,s]=he.useState(null),[r,o]=he.useState(!1),[l,c]=he.useState("");async function d(p){p.preventDefault(),c(""),o(!0);const[u,h,x,S]=n;try{const _=await(await pi("/api/profile?"+new URLSearchParams({profile:String(t),radius:String(u),scale:String(h),rho:String(x),alpha:String(S)}))).json();s({..._,profile:t,input:[...n]})}catch(_){c(_.message)}finally{o(!1)}}return g.jsxs(g.Fragment,{children:[g.jsx(Ho,{section:"CALCULATOR",title:"Halo profile calculator",text:"Evaluate spherical density and enclosed mass using the C engine."}),g.jsxs("div",{className:"secondary-grid",children:[g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Profile inputs"})}),g.jsxs("form",{className:"workspace-form",onSubmit:d,children:[g.jsxs("label",{className:"field",children:[g.jsx("span",{children:"Density profile"}),g.jsx("select",{value:t,onChange:p=>e(Number(p.target.value)),children:V0.map((p,u)=>g.jsx("option",{value:u,children:p},p))})]}),["Radius (kpc)","Scale radius (kpc)","Scale density (M☉/kpc³)","Einasto α"].slice(0,t===4?4:3).map((p,u)=>g.jsxs("label",{className:"field",children:[g.jsx("span",{children:p}),g.jsx("input",{type:"number",min:u===2?0:u===3?.05:1e-6,max:u===3?1:u===2?1e20:1e6,step:"any",required:!0,value:n[u],onChange:h=>i(n.map((x,S)=>S===u?Number(h.target.value):x))})]},p)),g.jsx("button",{className:"button primary",disabled:r,children:"Calculate"}),l&&g.jsx("p",{role:"alert",children:l})]})]}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"Profile results"})}),g.jsxs("div",{className:"workspace-form math",children:[g.jsxs("p",{children:["ρ(r) = ",M3[(a==null?void 0:a.profile)??t]]}),g.jsx("p",{children:"M(<r) = 4π ∫₀ʳ ρ(s) s² ds"}),g.jsx("p",{className:"muted",children:"x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified."}),a&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{className:"result-grid",children:[g.jsxs("div",{children:[g.jsx("span",{children:"Local density"}),g.jsx("strong",{children:a.density.toExponential(4)}),g.jsx("small",{children:"M☉/kpc³"})]}),g.jsxs("div",{children:[g.jsx("span",{children:"Enclosed mass"}),g.jsx("strong",{children:a.mass.toExponential(4)}),g.jsx("small",{children:"M☉"})]})]}),g.jsxs("p",{className:"muted",children:[V0[a.profile]," at r = ",a.input[0]," kpc, rₛ = ",a.input[1]," kpc, ρₛ = ",a.input[2]," M☉/kpc³",a.profile===4?", α = "+a.input[3]:"","."]})]})]})]})]})]})}function E3(){const[t,e]=he.useState(""),[n,i]=he.useState("");return he.useEffect(()=>{pi("/api/validation").then(a=>a.json()).then(a=>e(a.report)).catch(a=>i(a.message))},[]),g.jsxs(g.Fragment,{children:[g.jsx(Ho,{section:"VALIDATION",title:"Numerical validation",text:"Measured results from the most recent local C test build."}),g.jsxs("section",{className:"panel",children:[g.jsx("div",{className:"panel-heading",children:g.jsx("h2",{children:"C17 test suite"})}),g.jsxs("div",{className:"workspace-form",children:[t&&g.jsx(c3,{report:t}),g.jsx("pre",{className:"validation-report",children:n||t||"Loading local results…"}),g.jsx("p",{className:"muted",children:"Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr."})]})]})]})}IE.createRoot(document.getElementById("root")).render(g.jsx(x3,{}));
