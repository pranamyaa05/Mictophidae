(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var V0={exports:{}},iu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zS=Symbol.for("react.transitional.element"),HS=Symbol.for("react.fragment");function k0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:zS,type:t,key:i,ref:e!==void 0?e:null,props:n}}iu.Fragment=HS;iu.jsx=k0;iu.jsxs=k0;V0.exports=iu;var _=V0.exports,X0={exports:{}},He={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nh=Symbol.for("react.transitional.element"),GS=Symbol.for("react.portal"),VS=Symbol.for("react.fragment"),kS=Symbol.for("react.strict_mode"),XS=Symbol.for("react.profiler"),WS=Symbol.for("react.consumer"),jS=Symbol.for("react.context"),qS=Symbol.for("react.forward_ref"),YS=Symbol.for("react.suspense"),ZS=Symbol.for("react.memo"),W0=Symbol.for("react.lazy"),KS=Symbol.for("react.activity"),lm=Symbol.iterator;function QS(t){return t===null||typeof t!="object"?null:(t=lm&&t[lm]||t["@@iterator"],typeof t=="function"?t:null)}var j0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},q0=Object.assign,Y0={};function Rr(t,e,n){this.props=t,this.context=e,this.refs=Y0,this.updater=n||j0}Rr.prototype.isReactComponent={};Rr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Rr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Z0(){}Z0.prototype=Rr.prototype;function Lh(t,e,n){this.props=t,this.context=e,this.refs=Y0,this.updater=n||j0}var Uh=Lh.prototype=new Z0;Uh.constructor=Lh;q0(Uh,Rr.prototype);Uh.isPureReactComponent=!0;var om=Array.isArray;function Xf(){}var Tt={H:null,A:null,T:null,S:null},K0=Object.prototype.hasOwnProperty;function Oh(t,e,n){var i=n.ref;return{$$typeof:Nh,type:t,key:e,ref:i!==void 0?i:null,props:n}}function JS(t,e){return Oh(t.type,e,t.props)}function Ph(t){return typeof t=="object"&&t!==null&&t.$$typeof===Nh}function $S(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var cm=/\/+/g;function Ru(t,e){return typeof t=="object"&&t!==null&&t.key!=null?$S(""+t.key):e.toString(36)}function eM(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Xf,Xf):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Vs(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Nh:case GS:r=!0;break;case W0:return r=t._init,Vs(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+Ru(t,0):i,om(a)?(n="",r!=null&&(n=r.replace(cm,"$&/")+"/"),Vs(a,e,n,"",function(c){return c})):a!=null&&(Ph(a)&&(a=JS(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(cm,"$&/")+"/")+r)),e.push(a)),1;r=0;var l=i===""?".":i+":";if(om(t))for(var o=0;o<t.length;o++)i=t[o],s=l+Ru(i,o),r+=Vs(i,e,n,s,a);else if(o=QS(t),typeof o=="function")for(t=o.call(t),o=0;!(i=t.next()).done;)i=i.value,s=l+Ru(i,o++),r+=Vs(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return Vs(eM(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function io(t,e,n){if(t==null)return t;var i=[],a=0;return Vs(t,i,"","",function(s){return e.call(n,s,a++)}),i}function tM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var um=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},nM={map:io,forEach:function(t,e,n){io(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return io(t,function(){e++}),e},toArray:function(t){return io(t,function(e){return e})||[]},only:function(t){if(!Ph(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};He.Activity=KS;He.Children=nM;He.Component=Rr;He.Fragment=VS;He.Profiler=XS;He.PureComponent=Lh;He.StrictMode=kS;He.Suspense=YS;He.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tt;He.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Tt.H.useMemoCache(t)}};He.cache=function(t){return function(){return t.apply(null,arguments)}};He.cacheSignal=function(){return null};He.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=q0({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!K0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),l=0;l<s;l++)r[l]=arguments[l+2];i.children=r}return Oh(t.type,a,i)};He.createContext=function(t){return t={$$typeof:jS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:WS,_context:t},t};He.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)K0.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Oh(t,s,a)};He.createRef=function(){return{current:null}};He.forwardRef=function(t){return{$$typeof:qS,render:t}};He.isValidElement=Ph;He.lazy=function(t){return{$$typeof:W0,_payload:{_status:-1,_result:t},_init:tM}};He.memo=function(t,e){return{$$typeof:ZS,type:t,compare:e===void 0?null:e}};He.startTransition=function(t){var e=Tt.T,n={};Tt.T=n;try{var i=t(),a=Tt.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Xf,um)}catch(s){um(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),Tt.T=e}};He.unstable_useCacheRefresh=function(){return Tt.H.useCacheRefresh()};He.use=function(t){return Tt.H.use(t)};He.useActionState=function(t,e,n){return Tt.H.useActionState(t,e,n)};He.useCallback=function(t,e){return Tt.H.useCallback(t,e)};He.useContext=function(t){return Tt.H.useContext(t)};He.useDebugValue=function(){};He.useDeferredValue=function(t,e){return Tt.H.useDeferredValue(t,e)};He.useEffect=function(t,e){return Tt.H.useEffect(t,e)};He.useEffectEvent=function(t){return Tt.H.useEffectEvent(t)};He.useId=function(){return Tt.H.useId()};He.useImperativeHandle=function(t,e,n){return Tt.H.useImperativeHandle(t,e,n)};He.useInsertionEffect=function(t,e){return Tt.H.useInsertionEffect(t,e)};He.useLayoutEffect=function(t,e){return Tt.H.useLayoutEffect(t,e)};He.useMemo=function(t,e){return Tt.H.useMemo(t,e)};He.useOptimistic=function(t,e){return Tt.H.useOptimistic(t,e)};He.useReducer=function(t,e,n){return Tt.H.useReducer(t,e,n)};He.useRef=function(t){return Tt.H.useRef(t)};He.useState=function(t){return Tt.H.useState(t)};He.useSyncExternalStore=function(t,e,n){return Tt.H.useSyncExternalStore(t,e,n)};He.useTransition=function(){return Tt.H.useTransition()};He.version="19.2.7";X0.exports=He;var xe=X0.exports,Q0={exports:{}},au={},J0={exports:{}},$0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(F,L){var W=F.length;F.push(L);e:for(;0<W;){var z=W-1>>>1,Y=F[z];if(0<a(Y,L))F[z]=L,F[W]=Y,W=z;else break e}}function n(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var L=F[0],W=F.pop();if(W!==L){F[0]=W;e:for(var z=0,Y=F.length,ne=Y>>>1;z<ne;){var Me=2*(z+1)-1,Le=F[Me],Z=Me+1,de=F[Z];if(0>a(Le,W))Z<Y&&0>a(de,Le)?(F[z]=de,F[Z]=W,z=Z):(F[z]=Le,F[Me]=W,z=Me);else if(Z<Y&&0>a(de,W))F[z]=de,F[Z]=W,z=Z;else break e}}return L}function a(F,L){var W=F.sortIndex-L.sortIndex;return W!==0?W:F.id-L.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,l=r.now();t.unstable_now=function(){return r.now()-l}}var o=[],c=[],d=1,p=null,f=3,h=!1,x=!1,M=!1,g=!1,u=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;function y(F){for(var L=n(c);L!==null;){if(L.callback===null)i(c);else if(L.startTime<=F)i(c),L.sortIndex=L.expirationTime,e(o,L);else break;L=n(c)}}function R(F){if(M=!1,y(F),!x)if(n(o)!==null)x=!0,A||(A=!0,H());else{var L=n(c);L!==null&&k(R,L.startTime-F)}}var A=!1,v=-1,E=5,N=-1;function w(){return g?!0:!(t.unstable_now()-N<E)}function I(){if(g=!1,A){var F=t.unstable_now();N=F;var L=!0;try{e:{x=!1,M&&(M=!1,m(v),v=-1),h=!0;var W=f;try{t:{for(y(F),p=n(o);p!==null&&!(p.expirationTime>F&&w());){var z=p.callback;if(typeof z=="function"){p.callback=null,f=p.priorityLevel;var Y=z(p.expirationTime<=F);if(F=t.unstable_now(),typeof Y=="function"){p.callback=Y,y(F),L=!0;break t}p===n(o)&&i(o),y(F)}else i(o);p=n(o)}if(p!==null)L=!0;else{var ne=n(c);ne!==null&&k(R,ne.startTime-F),L=!1}}break e}finally{p=null,f=W,h=!1}L=void 0}}finally{L?H():A=!1}}}var H;if(typeof S=="function")H=function(){S(I)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,U=q.port2;q.port1.onmessage=I,H=function(){U.postMessage(null)}}else H=function(){u(I,0)};function k(F,L){v=u(function(){F(t.unstable_now())},L)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_next=function(F){switch(f){case 1:case 2:case 3:var L=3;break;default:L=f}var W=f;f=L;try{return F()}finally{f=W}},t.unstable_requestPaint=function(){g=!0},t.unstable_runWithPriority=function(F,L){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var W=f;f=F;try{return L()}finally{f=W}},t.unstable_scheduleCallback=function(F,L,W){var z=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?z+W:z):W=z,F){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=W+Y,F={id:d++,callback:L,priorityLevel:F,startTime:W,expirationTime:Y,sortIndex:-1},W>z?(F.sortIndex=W,e(c,F),n(o)===null&&F===n(c)&&(M?(m(v),v=-1):M=!0,k(R,W-z))):(F.sortIndex=Y,e(o,F),x||h||(x=!0,A||(A=!0,H()))),F},t.unstable_shouldYield=w,t.unstable_wrapCallback=function(F){var L=f;return function(){var W=f;f=L;try{return F.apply(this,arguments)}finally{f=W}}}})($0);J0.exports=$0;var iM=J0.exports,e_={exports:{}},yn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aM=xe;function t_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ca(){}var xn={d:{f:ca,r:function(){throw Error(t_(522))},D:ca,C:ca,L:ca,m:ca,X:ca,S:ca,M:ca},p:0,findDOMNode:null},sM=Symbol.for("react.portal");function rM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sM,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var sl=aM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function su(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}yn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=xn;yn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(t_(299));return rM(t,e,null,n)};yn.flushSync=function(t){var e=sl.T,n=xn.p;try{if(sl.T=null,xn.p=2,t)return t()}finally{sl.T=e,xn.p=n,xn.d.f()}};yn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,xn.d.C(t,e))};yn.prefetchDNS=function(t){typeof t=="string"&&xn.d.D(t)};yn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=su(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?xn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&xn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};yn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=su(e.as,e.crossOrigin);xn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&xn.d.M(t)};yn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=su(n,e.crossOrigin);xn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};yn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=su(e.as,e.crossOrigin);xn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else xn.d.m(t)};yn.requestFormReset=function(t){xn.d.r(t)};yn.unstable_batchedUpdates=function(t,e){return t(e)};yn.useFormState=function(t,e,n){return sl.H.useFormState(t,e,n)};yn.useFormStatus=function(){return sl.H.useHostTransitionStatus()};yn.version="19.2.7";function n_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n_)}catch(t){console.error(t)}}n_(),e_.exports=yn;var lM=e_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yt=iM,i_=xe,oM=lM;function te(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a_(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Bl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function s_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function r_(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function fm(t){if(Bl(t)!==t)throw Error(te(188))}function cM(t){var e=t.alternate;if(!e){if(e=Bl(t),e===null)throw Error(te(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return fm(a),t;if(s===i)return fm(a),e;s=s.sibling}throw Error(te(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,l=a.child;l;){if(l===n){r=!0,n=a,i=s;break}if(l===i){r=!0,i=a,n=s;break}l=l.sibling}if(!r){for(l=s.child;l;){if(l===n){r=!0,n=s,i=a;break}if(l===i){r=!0,i=s,n=a;break}l=l.sibling}if(!r)throw Error(te(189))}}if(n.alternate!==i)throw Error(te(190))}if(n.tag!==3)throw Error(te(188));return n.stateNode.current===n?t:e}function l_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=l_(t),e!==null)return e;t=t.sibling}return null}var At=Object.assign,uM=Symbol.for("react.element"),ao=Symbol.for("react.transitional.element"),Jr=Symbol.for("react.portal"),Ws=Symbol.for("react.fragment"),o_=Symbol.for("react.strict_mode"),Wf=Symbol.for("react.profiler"),c_=Symbol.for("react.consumer"),ji=Symbol.for("react.context"),Ih=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),qf=Symbol.for("react.suspense_list"),Fh=Symbol.for("react.memo"),ma=Symbol.for("react.lazy"),Yf=Symbol.for("react.activity"),fM=Symbol.for("react.memo_cache_sentinel"),dm=Symbol.iterator;function zr(t){return t===null||typeof t!="object"?null:(t=dm&&t[dm]||t["@@iterator"],typeof t=="function"?t:null)}var dM=Symbol.for("react.client.reference");function Zf(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===dM?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ws:return"Fragment";case Wf:return"Profiler";case o_:return"StrictMode";case jf:return"Suspense";case qf:return"SuspenseList";case Yf:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Jr:return"Portal";case ji:return t.displayName||"Context";case c_:return(t._context.displayName||"Context")+".Consumer";case Ih:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Fh:return e=t.displayName||null,e!==null?e:Zf(t.type)||"Memo";case ma:e=t._payload,t=t._init;try{return Zf(t(e))}catch{}}return null}var $r=Array.isArray,Pe=i_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ut=oM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rs={pending:!1,data:null,method:null,action:null},Kf=[],js=-1;function Di(t){return{current:t}}function nn(t){0>js||(t.current=Kf[js],Kf[js]=null,js--)}function yt(t,e){js++,Kf[js]=t.current,t.current=e}var Ai=Di(null),Sl=Di(null),Da=Di(null),gc=Di(null);function _c(t,e){switch(yt(Da,e),yt(Sl,t),yt(Ai,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?vg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=vg(e),t=wx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}nn(Ai),yt(Ai,t)}function dr(){nn(Ai),nn(Sl),nn(Da)}function Qf(t){t.memoizedState!==null&&yt(gc,t);var e=Ai.current,n=wx(e,t.type);e!==n&&(yt(Sl,t),yt(Ai,n))}function vc(t){Sl.current===t&&(nn(Ai),nn(Sl)),gc.current===t&&(nn(gc),Nl._currentValue=rs)}var Cu,hm;function ts(t){if(Cu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Cu=e&&e[1]||"",hm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Cu+t+hm}var wu=!1;function Du(t,e){if(!t||wu)return"";wu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var f=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){f=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){f=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&f&&typeof h.stack=="string")return[h.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],l=s[1];if(r&&l){var o=r.split(`
`),c=l.split(`
`);for(a=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===o.length||a===c.length)for(i=o.length-1,a=c.length-1;1<=i&&0<=a&&o[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==c[a]){var d=`
`+o[i].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=i&&0<=a);break}}}finally{wu=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?ts(n):""}function hM(t,e){switch(t.tag){case 26:case 27:case 5:return ts(t.type);case 16:return ts("Lazy");case 13:return t.child!==e&&e!==null?ts("Suspense Fallback"):ts("Suspense");case 19:return ts("SuspenseList");case 0:case 15:return Du(t.type,!1);case 11:return Du(t.type.render,!1);case 1:return Du(t.type,!0);case 31:return ts("Activity");default:return""}}function pm(t){try{var e="",n=null;do e+=hM(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Jf=Object.prototype.hasOwnProperty,Bh=Yt.unstable_scheduleCallback,Nu=Yt.unstable_cancelCallback,pM=Yt.unstable_shouldYield,mM=Yt.unstable_requestPaint,zn=Yt.unstable_now,gM=Yt.unstable_getCurrentPriorityLevel,u_=Yt.unstable_ImmediatePriority,f_=Yt.unstable_UserBlockingPriority,xc=Yt.unstable_NormalPriority,_M=Yt.unstable_LowPriority,d_=Yt.unstable_IdlePriority,vM=Yt.log,xM=Yt.unstable_setDisableYieldValue,zl=null,Hn=null;function Ea(t){if(typeof vM=="function"&&xM(t),Hn&&typeof Hn.setStrictMode=="function")try{Hn.setStrictMode(zl,t)}catch{}}var Gn=Math.clz32?Math.clz32:yM,SM=Math.log,MM=Math.LN2;function yM(t){return t>>>=0,t===0?32:31-(SM(t)/MM|0)|0}var so=256,ro=262144,lo=4194304;function ns(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ru(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var l=i&134217727;return l!==0?(i=l&~s,i!==0?a=ns(i):(r&=l,r!==0?a=ns(r):n||(n=l&~t,n!==0&&(a=ns(n))))):(l=i&~s,l!==0?a=ns(l):r!==0?a=ns(r):n||(n=i&~t,n!==0&&(a=ns(n)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function Hl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function EM(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function h_(){var t=lo;return lo<<=1,!(lo&62914560)&&(lo=4194304),t}function Lu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Gl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function bM(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var l=t.entanglements,o=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var d=31-Gn(n),p=1<<d;l[d]=0,o[d]=-1;var f=c[d];if(f!==null)for(c[d]=null,d=0;d<f.length;d++){var h=f[d];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&p_(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function p_(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Gn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function m_(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Gn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function g_(t,e){var n=e&-e;return n=n&42?1:zh(n),n&(t.suspendedLanes|e)?0:n}function zh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Hh(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function __(){var t=ut.p;return t!==0?t:(t=window.event,t===void 0?32:Hx(t.type))}function mm(t,e){var n=ut.p;try{return ut.p=t,e()}finally{ut.p=n}}var Wa=Math.random().toString(36).slice(2),ln="__reactFiber$"+Wa,Nn="__reactProps$"+Wa,Cr="__reactContainer$"+Wa,$f="__reactEvents$"+Wa,TM="__reactListeners$"+Wa,AM="__reactHandles$"+Wa,gm="__reactResources$"+Wa,Vl="__reactMarker$"+Wa;function Gh(t){delete t[ln],delete t[Nn],delete t[$f],delete t[TM],delete t[AM]}function qs(t){var e=t[ln];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Cr]||n[ln]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Eg(t);t!==null;){if(n=t[ln])return n;t=Eg(t)}return e}t=n,n=t.parentNode}return null}function wr(t){if(t=t[ln]||t[Cr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function el(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(te(33))}function ir(t){var e=t[gm];return e||(e=t[gm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function tn(t){t[Vl]=!0}var v_=new Set,x_={};function Ms(t,e){hr(t,e),hr(t+"Capture",e)}function hr(t,e){for(x_[t]=e,t=0;t<e.length;t++)v_.add(e[t])}var RM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_m={},vm={};function CM(t){return Jf.call(vm,t)?!0:Jf.call(_m,t)?!1:RM.test(t)?vm[t]=!0:(_m[t]=!0,!1)}function Yo(t,e,n){if(CM(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function oo(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Ui(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Zn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function S_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function wM(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ed(t){if(!t._valueTracker){var e=S_(t)?"checked":"value";t._valueTracker=wM(t,e,""+t[e])}}function M_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=S_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Sc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var DM=/[\n"\\]/g;function Jn(t){return t.replace(DM,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function td(t,e,n,i,a,s,r,l){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Zn(e)):t.value!==""+Zn(e)&&(t.value=""+Zn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?nd(t,r,Zn(e)):n!=null?nd(t,r,Zn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+Zn(l):t.removeAttribute("name")}function y_(t,e,n,i,a,s,r,l){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){ed(t);return}n=n!=null?""+Zn(n):"",e=e!=null?""+Zn(e):n,l||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=l?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),ed(t)}function nd(t,e,n){e==="number"&&Sc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function ar(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Zn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function E_(t,e,n){if(e!=null&&(e=""+Zn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Zn(n):""}function b_(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(te(92));if($r(i)){if(1<i.length)throw Error(te(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Zn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),ed(t)}function pr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var NM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function xm(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||NM.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function T_(t,e,n){if(e!=null&&typeof e!="object")throw Error(te(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&xm(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&xm(t,s,e[s])}function Vh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var LM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),UM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zo(t){return UM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var id=null;function kh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ys=null,sr=null;function Sm(t){var e=wr(t);if(e&&(t=e.stateNode)){var n=t[Nn]||null;e:switch(t=e.stateNode,e.type){case"input":if(td(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Jn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[Nn]||null;if(!a)throw Error(te(90));td(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&M_(i)}break e;case"textarea":E_(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&ar(t,!!n.multiple,e,!1)}}}var Uu=!1;function A_(t,e,n){if(Uu)return t(e,n);Uu=!0;try{var i=t(e);return i}finally{if(Uu=!1,(Ys!==null||sr!==null)&&(vu(),Ys&&(e=Ys,t=sr,sr=Ys=null,Sm(e),t)))for(e=0;e<t.length;e++)Sm(t[e])}}function Ml(t,e){var n=t.stateNode;if(n===null)return null;var i=n[Nn]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(te(231,e,typeof n));return n}var ta=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ad=!1;if(ta)try{var Hr={};Object.defineProperty(Hr,"passive",{get:function(){ad=!0}}),window.addEventListener("test",Hr,Hr),window.removeEventListener("test",Hr,Hr)}catch{ad=!1}var ba=null,Xh=null,Ko=null;function R_(){if(Ko)return Ko;var t,e=Xh,n=e.length,i,a="value"in ba?ba.value:ba.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return Ko=a.slice(t,1<i?1-i:void 0)}function Qo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function co(){return!0}function Mm(){return!1}function Ln(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?co:Mm,this.isPropagationStopped=Mm,this}return At(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),e}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lu=Ln(ys),kl=At({},ys,{view:0,detail:0}),OM=Ln(kl),Ou,Pu,Gr,ou=At({},kl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Gr&&(Gr&&t.type==="mousemove"?(Ou=t.screenX-Gr.screenX,Pu=t.screenY-Gr.screenY):Pu=Ou=0,Gr=t),Ou)},movementY:function(t){return"movementY"in t?t.movementY:Pu}}),ym=Ln(ou),PM=At({},ou,{dataTransfer:0}),IM=Ln(PM),FM=At({},kl,{relatedTarget:0}),Iu=Ln(FM),BM=At({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),zM=Ln(BM),HM=At({},ys,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),GM=Ln(HM),VM=At({},ys,{data:0}),Em=Ln(VM),kM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=WM[t])?!!e[t]:!1}function Wh(){return jM}var qM=At({},kl,{key:function(t){if(t.key){var e=kM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Qo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?XM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wh,charCode:function(t){return t.type==="keypress"?Qo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Qo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),YM=Ln(qM),ZM=At({},ou,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bm=Ln(ZM),KM=At({},kl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wh}),QM=Ln(KM),JM=At({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),$M=Ln(JM),ey=At({},ou,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=Ln(ey),ny=At({},ys,{newState:0,oldState:0}),iy=Ln(ny),ay=[9,13,27,32],jh=ta&&"CompositionEvent"in window,rl=null;ta&&"documentMode"in document&&(rl=document.documentMode);var sy=ta&&"TextEvent"in window&&!rl,C_=ta&&(!jh||rl&&8<rl&&11>=rl),Tm=" ",Am=!1;function w_(t,e){switch(t){case"keyup":return ay.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function D_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zs=!1;function ry(t,e){switch(t){case"compositionend":return D_(e);case"keypress":return e.which!==32?null:(Am=!0,Tm);case"textInput":return t=e.data,t===Tm&&Am?null:t;default:return null}}function ly(t,e){if(Zs)return t==="compositionend"||!jh&&w_(t,e)?(t=R_(),Ko=Xh=ba=null,Zs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return C_&&e.locale!=="ko"?null:e.data;default:return null}}var oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oy[t.type]:e==="textarea"}function N_(t,e,n,i){Ys?sr?sr.push(i):sr=[i]:Ys=i,e=Bc(e,"onChange"),0<e.length&&(n=new lu("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ll=null,yl=null;function cy(t){Ax(t,0)}function cu(t){var e=el(t);if(M_(e))return t}function Cm(t,e){if(t==="change")return e}var L_=!1;if(ta){var Fu;if(ta){var Bu="oninput"in document;if(!Bu){var wm=document.createElement("div");wm.setAttribute("oninput","return;"),Bu=typeof wm.oninput=="function"}Fu=Bu}else Fu=!1;L_=Fu&&(!document.documentMode||9<document.documentMode)}function Dm(){ll&&(ll.detachEvent("onpropertychange",U_),yl=ll=null)}function U_(t){if(t.propertyName==="value"&&cu(yl)){var e=[];N_(e,yl,t,kh(t)),A_(cy,e)}}function uy(t,e,n){t==="focusin"?(Dm(),ll=e,yl=n,ll.attachEvent("onpropertychange",U_)):t==="focusout"&&Dm()}function fy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return cu(yl)}function dy(t,e){if(t==="click")return cu(e)}function hy(t,e){if(t==="input"||t==="change")return cu(e)}function py(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var kn=typeof Object.is=="function"?Object.is:py;function El(t,e){if(kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!Jf.call(e,a)||!kn(t[a],e[a]))return!1}return!0}function Nm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Lm(t,e){var n=Nm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nm(n)}}function O_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?O_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function P_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Sc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Sc(t.document)}return e}function qh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var my=ta&&"documentMode"in document&&11>=document.documentMode,Ks=null,sd=null,ol=null,rd=!1;function Um(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;rd||Ks==null||Ks!==Sc(i)||(i=Ks,"selectionStart"in i&&qh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ol&&El(ol,i)||(ol=i,i=Bc(sd,"onSelect"),0<i.length&&(e=new lu("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ks)))}function Ka(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qs={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionrun:Ka("Transition","TransitionRun"),transitionstart:Ka("Transition","TransitionStart"),transitioncancel:Ka("Transition","TransitionCancel"),transitionend:Ka("Transition","TransitionEnd")},zu={},I_={};ta&&(I_=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function Es(t){if(zu[t])return zu[t];if(!Qs[t])return t;var e=Qs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in I_)return zu[t]=e[n];return t}var F_=Es("animationend"),B_=Es("animationiteration"),z_=Es("animationstart"),gy=Es("transitionrun"),_y=Es("transitionstart"),vy=Es("transitioncancel"),H_=Es("transitionend"),G_=new Map,ld="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ld.push("scrollEnd");function gi(t,e){G_.set(t,e),Ms(e,[t])}var Mc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},qn=[],Js=0,Yh=0;function uu(){for(var t=Js,e=Yh=Js=0;e<t;){var n=qn[e];qn[e++]=null;var i=qn[e];qn[e++]=null;var a=qn[e];qn[e++]=null;var s=qn[e];if(qn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&V_(n,a,s)}}function fu(t,e,n,i){qn[Js++]=t,qn[Js++]=e,qn[Js++]=n,qn[Js++]=i,Yh|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function Zh(t,e,n,i){return fu(t,e,n,i),yc(t)}function bs(t,e){return fu(t,null,null,e),yc(t)}function V_(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-Gn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function yc(t){if(50<_l)throw _l=0,Cd=null,Error(te(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var $s={};function xy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fn(t,e,n,i){return new xy(t,e,n,i)}function Kh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ki(t,e){var n=t.alternate;return n===null?(n=Fn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function k_(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Jo(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")Kh(t)&&(r=1);else if(typeof t=="string")r=bE(t,n,Ai.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case Yf:return t=Fn(31,n,e,a),t.elementType=Yf,t.lanes=s,t;case Ws:return ls(n.children,a,s,e);case o_:r=8,a|=24;break;case Wf:return t=Fn(12,n,e,a|2),t.elementType=Wf,t.lanes=s,t;case jf:return t=Fn(13,n,e,a),t.elementType=jf,t.lanes=s,t;case qf:return t=Fn(19,n,e,a),t.elementType=qf,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ji:r=10;break e;case c_:r=9;break e;case Ih:r=11;break e;case Fh:r=14;break e;case ma:r=16,i=null;break e}r=29,n=Error(te(130,t===null?"null":typeof t,"")),i=null}return e=Fn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function ls(t,e,n,i){return t=Fn(7,t,i,e),t.lanes=n,t}function Hu(t,e,n){return t=Fn(6,t,null,e),t.lanes=n,t}function X_(t){var e=Fn(18,null,null,0);return e.stateNode=t,e}function Gu(t,e,n){return e=Fn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Om=new WeakMap;function $n(t,e){if(typeof t=="object"&&t!==null){var n=Om.get(t);return n!==void 0?n:(e={value:t,source:e,stack:pm(e)},Om.set(t,e),e)}return{value:t,source:e,stack:pm(e)}}var er=[],tr=0,Ec=null,bl=0,Kn=[],Qn=0,Ha=null,Mi=1,yi="";function ki(t,e){er[tr++]=bl,er[tr++]=Ec,Ec=t,bl=e}function W_(t,e,n){Kn[Qn++]=Mi,Kn[Qn++]=yi,Kn[Qn++]=Ha,Ha=t;var i=Mi;t=yi;var a=32-Gn(i)-1;i&=~(1<<a),n+=1;var s=32-Gn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Mi=1<<32-Gn(e)+a|n<<a|i,yi=s+t}else Mi=1<<s|n<<a|i,yi=t}function Qh(t){t.return!==null&&(ki(t,1),W_(t,1,0))}function Jh(t){for(;t===Ec;)Ec=er[--tr],er[tr]=null,bl=er[--tr],er[tr]=null;for(;t===Ha;)Ha=Kn[--Qn],Kn[Qn]=null,yi=Kn[--Qn],Kn[Qn]=null,Mi=Kn[--Qn],Kn[Qn]=null}function j_(t,e){Kn[Qn++]=Mi,Kn[Qn++]=yi,Kn[Qn++]=Ha,Mi=e.id,yi=e.overflow,Ha=t}var on=null,bt=null,tt=!1,Na=null,ei=!1,od=Error(te(519));function Ga(t){var e=Error(te(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Tl($n(e,t)),od}function Pm(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[ln]=t,e[Nn]=i,n){case"dialog":qe("cancel",e),qe("close",e);break;case"iframe":case"object":case"embed":qe("load",e);break;case"video":case"audio":for(n=0;n<wl.length;n++)qe(wl[n],e);break;case"source":qe("error",e);break;case"img":case"image":case"link":qe("error",e),qe("load",e);break;case"details":qe("toggle",e);break;case"input":qe("invalid",e),y_(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":qe("invalid",e);break;case"textarea":qe("invalid",e),b_(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Cx(e.textContent,n)?(i.popover!=null&&(qe("beforetoggle",e),qe("toggle",e)),i.onScroll!=null&&qe("scroll",e),i.onScrollEnd!=null&&qe("scrollend",e),i.onClick!=null&&(e.onclick=qi),e=!0):e=!1,e||Ga(t,!0)}function Im(t){for(on=t.return;on;)switch(on.tag){case 5:case 31:case 13:ei=!1;return;case 27:case 3:ei=!0;return;default:on=on.return}}function Rs(t){if(t!==on)return!1;if(!tt)return Im(t),tt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Ud(t.type,t.memoizedProps)),n=!n),n&&bt&&Ga(t),Im(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));bt=yg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));bt=yg(t)}else e===27?(e=bt,ja(t.type)?(t=Fd,Fd=null,bt=t):bt=e):bt=on?ii(t.stateNode.nextSibling):null;return!0}function fs(){bt=on=null,tt=!1}function Vu(){var t=Na;return t!==null&&(Rn===null?Rn=t:Rn.push.apply(Rn,t),Na=null),t}function Tl(t){Na===null?Na=[t]:Na.push(t)}var cd=Di(null),Ts=null,Yi=null;function va(t,e,n){yt(cd,e._currentValue),e._currentValue=n}function Qi(t){t._currentValue=cd.current,nn(cd)}function ud(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function fd(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var l=s;s=a;for(var o=0;o<e.length;o++)if(l.context===e[o]){s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),ud(s.return,n,t),i||(r=null);break e}s=l.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(te(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),ud(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Dr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(te(387));if(r=r.memoizedProps,r!==null){var l=a.type;kn(a.pendingProps.value,r.value)||(t!==null?t.push(l):t=[l])}}else if(a===gc.current){if(r=a.alternate,r===null)throw Error(te(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Nl):t=[Nl])}a=a.return}t!==null&&fd(e,t,n,i),e.flags|=262144}function bc(t){for(t=t.firstContext;t!==null;){if(!kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ds(t){Ts=t,Yi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function cn(t){return q_(Ts,t)}function uo(t,e){return Ts===null&&ds(t),q_(t,e)}function q_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Yi===null){if(t===null)throw Error(te(308));Yi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Yi=Yi.next=e;return n}var Sy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},My=Yt.unstable_scheduleCallback,yy=Yt.unstable_NormalPriority,kt={$$typeof:ji,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $h(){return{controller:new Sy,data:new Map,refCount:0}}function Xl(t){t.refCount--,t.refCount===0&&My(yy,function(){t.controller.abort()})}var cl=null,dd=0,mr=0,rr=null;function Ey(t,e){if(cl===null){var n=cl=[];dd=0,mr=bp(),rr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return dd++,e.then(Fm,Fm),e}function Fm(){if(--dd===0&&cl!==null){rr!==null&&(rr.status="fulfilled");var t=cl;cl=null,mr=0,rr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function by(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var Bm=Pe.S;Pe.S=function(t,e){lx=zn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Ey(t,e),Bm!==null&&Bm(t,e)};var os=Di(null);function ep(){var t=os.current;return t!==null?t:xt.pooledCache}function $o(t,e){e===null?yt(os,os.current):yt(os,e.pool)}function Y_(){var t=ep();return t===null?null:{parent:kt._currentValue,pool:t}}var Nr=Error(te(460)),tp=Error(te(474)),du=Error(te(542)),Tc={then:function(){}};function zm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Z_(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(qi,qi),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t;default:if(typeof e.status=="string")e.then(qi,qi);else{if(t=xt,t!==null&&100<t.shellSuspendCounter)throw Error(te(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t}throw cs=e,Nr}}function is(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(cs=n,Nr):n}}var cs=null;function Hm(){if(cs===null)throw Error(te(459));var t=cs;return cs=null,t}function Gm(t){if(t===Nr||t===du)throw Error(te(483))}var lr=null,Al=0;function fo(t){var e=Al;return Al+=1,lr===null&&(lr=[]),Z_(lr,t,e)}function Vr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ho(t,e){throw e.$$typeof===uM?Error(te(525)):(t=Object.prototype.toString.call(e),Error(te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function K_(t){function e(u,m){if(t){var S=u.deletions;S===null?(u.deletions=[m],u.flags|=16):S.push(m)}}function n(u,m){if(!t)return null;for(;m!==null;)e(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key!==null?m.set(u.key,u):m.set(u.index,u),u=u.sibling;return m}function a(u,m){return u=Ki(u,m),u.index=0,u.sibling=null,u}function s(u,m,S){return u.index=S,t?(S=u.alternate,S!==null?(S=S.index,S<m?(u.flags|=67108866,m):S):(u.flags|=67108866,m)):(u.flags|=1048576,m)}function r(u){return t&&u.alternate===null&&(u.flags|=67108866),u}function l(u,m,S,y){return m===null||m.tag!==6?(m=Hu(S,u.mode,y),m.return=u,m):(m=a(m,S),m.return=u,m)}function o(u,m,S,y){var R=S.type;return R===Ws?d(u,m,S.props.children,y,S.key):m!==null&&(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ma&&is(R)===m.type)?(m=a(m,S.props),Vr(m,S),m.return=u,m):(m=Jo(S.type,S.key,S.props,null,u.mode,y),Vr(m,S),m.return=u,m)}function c(u,m,S,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Gu(S,u.mode,y),m.return=u,m):(m=a(m,S.children||[]),m.return=u,m)}function d(u,m,S,y,R){return m===null||m.tag!==7?(m=ls(S,u.mode,y,R),m.return=u,m):(m=a(m,S),m.return=u,m)}function p(u,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Hu(""+m,u.mode,S),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ao:return S=Jo(m.type,m.key,m.props,null,u.mode,S),Vr(S,m),S.return=u,S;case Jr:return m=Gu(m,u.mode,S),m.return=u,m;case ma:return m=is(m),p(u,m,S)}if($r(m)||zr(m))return m=ls(m,u.mode,S,null),m.return=u,m;if(typeof m.then=="function")return p(u,fo(m),S);if(m.$$typeof===ji)return p(u,uo(u,m),S);ho(u,m)}return null}function f(u,m,S,y){var R=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return R!==null?null:l(u,m,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ao:return S.key===R?o(u,m,S,y):null;case Jr:return S.key===R?c(u,m,S,y):null;case ma:return S=is(S),f(u,m,S,y)}if($r(S)||zr(S))return R!==null?null:d(u,m,S,y,null);if(typeof S.then=="function")return f(u,m,fo(S),y);if(S.$$typeof===ji)return f(u,m,uo(u,S),y);ho(u,S)}return null}function h(u,m,S,y,R){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(S)||null,l(m,u,""+y,R);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ao:return u=u.get(y.key===null?S:y.key)||null,o(m,u,y,R);case Jr:return u=u.get(y.key===null?S:y.key)||null,c(m,u,y,R);case ma:return y=is(y),h(u,m,S,y,R)}if($r(y)||zr(y))return u=u.get(S)||null,d(m,u,y,R,null);if(typeof y.then=="function")return h(u,m,S,fo(y),R);if(y.$$typeof===ji)return h(u,m,S,uo(m,y),R);ho(m,y)}return null}function x(u,m,S,y){for(var R=null,A=null,v=m,E=m=0,N=null;v!==null&&E<S.length;E++){v.index>E?(N=v,v=null):N=v.sibling;var w=f(u,v,S[E],y);if(w===null){v===null&&(v=N);break}t&&v&&w.alternate===null&&e(u,v),m=s(w,m,E),A===null?R=w:A.sibling=w,A=w,v=N}if(E===S.length)return n(u,v),tt&&ki(u,E),R;if(v===null){for(;E<S.length;E++)v=p(u,S[E],y),v!==null&&(m=s(v,m,E),A===null?R=v:A.sibling=v,A=v);return tt&&ki(u,E),R}for(v=i(v);E<S.length;E++)N=h(v,u,E,S[E],y),N!==null&&(t&&N.alternate!==null&&v.delete(N.key===null?E:N.key),m=s(N,m,E),A===null?R=N:A.sibling=N,A=N);return t&&v.forEach(function(I){return e(u,I)}),tt&&ki(u,E),R}function M(u,m,S,y){if(S==null)throw Error(te(151));for(var R=null,A=null,v=m,E=m=0,N=null,w=S.next();v!==null&&!w.done;E++,w=S.next()){v.index>E?(N=v,v=null):N=v.sibling;var I=f(u,v,w.value,y);if(I===null){v===null&&(v=N);break}t&&v&&I.alternate===null&&e(u,v),m=s(I,m,E),A===null?R=I:A.sibling=I,A=I,v=N}if(w.done)return n(u,v),tt&&ki(u,E),R;if(v===null){for(;!w.done;E++,w=S.next())w=p(u,w.value,y),w!==null&&(m=s(w,m,E),A===null?R=w:A.sibling=w,A=w);return tt&&ki(u,E),R}for(v=i(v);!w.done;E++,w=S.next())w=h(v,u,E,w.value,y),w!==null&&(t&&w.alternate!==null&&v.delete(w.key===null?E:w.key),m=s(w,m,E),A===null?R=w:A.sibling=w,A=w);return t&&v.forEach(function(H){return e(u,H)}),tt&&ki(u,E),R}function g(u,m,S,y){if(typeof S=="object"&&S!==null&&S.type===Ws&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case ao:e:{for(var R=S.key;m!==null;){if(m.key===R){if(R=S.type,R===Ws){if(m.tag===7){n(u,m.sibling),y=a(m,S.props.children),y.return=u,u=y;break e}}else if(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ma&&is(R)===m.type){n(u,m.sibling),y=a(m,S.props),Vr(y,S),y.return=u,u=y;break e}n(u,m);break}else e(u,m);m=m.sibling}S.type===Ws?(y=ls(S.props.children,u.mode,y,S.key),y.return=u,u=y):(y=Jo(S.type,S.key,S.props,null,u.mode,y),Vr(y,S),y.return=u,u=y)}return r(u);case Jr:e:{for(R=S.key;m!==null;){if(m.key===R)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(u,m.sibling),y=a(m,S.children||[]),y.return=u,u=y;break e}else{n(u,m);break}else e(u,m);m=m.sibling}y=Gu(S,u.mode,y),y.return=u,u=y}return r(u);case ma:return S=is(S),g(u,m,S,y)}if($r(S))return x(u,m,S,y);if(zr(S)){if(R=zr(S),typeof R!="function")throw Error(te(150));return S=R.call(S),M(u,m,S,y)}if(typeof S.then=="function")return g(u,m,fo(S),y);if(S.$$typeof===ji)return g(u,m,uo(u,S),y);ho(u,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(u,m.sibling),y=a(m,S),y.return=u,u=y):(n(u,m),y=Hu(S,u.mode,y),y.return=u,u=y),r(u)):n(u,m)}return function(u,m,S,y){try{Al=0;var R=g(u,m,S,y);return lr=null,R}catch(v){if(v===Nr||v===du)throw v;var A=Fn(29,v,null,u.mode);return A.lanes=y,A.return=u,A}finally{}}}var hs=K_(!0),Q_=K_(!1),ga=!1;function np(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hd(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ua(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ct&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=yc(t),V_(t,null,n),e}return fu(t,i,e,n),yc(t)}function ul(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,m_(t,n)}}function ku(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var pd=!1;function fl(){if(pd){var t=rr;if(t!==null)throw t}}function dl(t,e,n,i){pd=!1;var a=t.updateQueue;ga=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,c=o.next;o.next=null,r===null?s=c:r.next=c,r=o;var d=t.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==r&&(l===null?d.firstBaseUpdate=c:l.next=c,d.lastBaseUpdate=o))}if(s!==null){var p=a.baseState;r=0,d=c=o=null,l=s;do{var f=l.lane&-536870913,h=f!==l.lane;if(h?(Qe&f)===f:(i&f)===f){f!==0&&f===mr&&(pd=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=t,M=l;f=e;var g=n;switch(M.tag){case 1:if(x=M.payload,typeof x=="function"){p=x.call(g,p,f);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=M.payload,f=typeof x=="function"?x.call(g,p,f):x,f==null)break e;p=At({},p,f);break e;case 2:ga=!0}}f=l.callback,f!==null&&(t.flags|=64,h&&(t.flags|=8192),h=a.callbacks,h===null?a.callbacks=[f]:h.push(f))}else h={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(c=d=h,o=p):d=d.next=h,r|=f;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;h=l,l=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);d===null&&(o=p),a.baseState=o,a.firstBaseUpdate=c,a.lastBaseUpdate=d,s===null&&(a.shared.lanes=0),ka|=r,t.lanes=r,t.memoizedState=p}}function J_(t,e){if(typeof t!="function")throw Error(te(191,t));t.call(e)}function $_(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)J_(n[t],e)}var gr=Di(null),Ac=Di(0);function Vm(t,e){t=sa,yt(Ac,t),yt(gr,e),sa=t|e.baseLanes}function md(){yt(Ac,sa),yt(gr,gr.current)}function ip(){sa=Ac.current,nn(gr),nn(Ac)}var Xn=Di(null),ni=null;function xa(t){var e=t.alternate;yt(Ft,Ft.current&1),yt(Xn,t),ni===null&&(e===null||gr.current!==null||e.memoizedState!==null)&&(ni=t)}function gd(t){yt(Ft,Ft.current),yt(Xn,t),ni===null&&(ni=t)}function ev(t){t.tag===22?(yt(Ft,Ft.current),yt(Xn,t),ni===null&&(ni=t)):Sa()}function Sa(){yt(Ft,Ft.current),yt(Xn,Xn.current)}function In(t){nn(Xn),ni===t&&(ni=null),nn(Ft)}var Ft=Di(0);function Rc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Pd(n)||Id(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var na=0,Ve=null,_t=null,Gt=null,Cc=!1,or=!1,ps=!1,wc=0,Rl=0,cr=null,Ty=0;function Ut(){throw Error(te(321))}function ap(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!kn(t[n],e[n]))return!1;return!0}function sp(t,e,n,i,a,s){return na=s,Ve=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Pe.H=t===null||t.memoizedState===null?Nv:gp,ps=!1,s=n(i,a),ps=!1,or&&(s=nv(e,n,i,a)),tv(t),s}function tv(t){Pe.H=Cl;var e=_t!==null&&_t.next!==null;if(na=0,Gt=_t=Ve=null,Cc=!1,Rl=0,cr=null,e)throw Error(te(300));t===null||Xt||(t=t.dependencies,t!==null&&bc(t)&&(Xt=!0))}function nv(t,e,n,i){Ve=t;var a=0;do{if(or&&(cr=null),Rl=0,or=!1,25<=a)throw Error(te(301));if(a+=1,Gt=_t=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Pe.H=Lv,s=e(n,i)}while(or);return s}function Ay(){var t=Pe.H,e=t.useState()[0];return e=typeof e.then=="function"?Wl(e):e,t=t.useState()[0],(_t!==null?_t.memoizedState:null)!==t&&(Ve.flags|=1024),e}function rp(){var t=wc!==0;return wc=0,t}function lp(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function op(t){if(Cc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Cc=!1}na=0,Gt=_t=Ve=null,or=!1,Rl=wc=0,cr=null}function vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Ve.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function Bt(){if(_t===null){var t=Ve.alternate;t=t!==null?t.memoizedState:null}else t=_t.next;var e=Gt===null?Ve.memoizedState:Gt.next;if(e!==null)Gt=e,_t=t;else{if(t===null)throw Ve.alternate===null?Error(te(467)):Error(te(310));_t=t,t={memoizedState:_t.memoizedState,baseState:_t.baseState,baseQueue:_t.baseQueue,queue:_t.queue,next:null},Gt===null?Ve.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wl(t){var e=Rl;return Rl+=1,cr===null&&(cr=[]),t=Z_(cr,t,e),e=Ve,(Gt===null?e.memoizedState:Gt.next)===null&&(e=e.alternate,Pe.H=e===null||e.memoizedState===null?Nv:gp),t}function pu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Wl(t);if(t.$$typeof===ji)return cn(t)}throw Error(te(438,String(t)))}function cp(t){var e=null,n=Ve.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Ve.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=hu(),Ve.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=fM;return e.index++,n}function ia(t,e){return typeof e=="function"?e(t):e}function ec(t){var e=Bt();return up(e,_t,t)}function up(t,e,n){var i=t.queue;if(i===null)throw Error(te(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var l=r=null,o=null,c=e,d=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(Qe&p)===p:(na&p)===p){var f=c.revertLane;if(f===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===mr&&(d=!0);else if((na&f)===f){c=c.next,f===mr&&(d=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=p,r=s):o=o.next=p,Ve.lanes|=f,ka|=f;p=c.action,ps&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else f={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},o===null?(l=o=f,r=s):o=o.next=f,Ve.lanes|=p,ka|=p;c=c.next}while(c!==null&&c!==e);if(o===null?r=s:o.next=l,!kn(s,t.memoizedState)&&(Xt=!0,d&&(n=rr,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=o,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Xu(t){var e=Bt(),n=e.queue;if(n===null)throw Error(te(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);kn(s,e.memoizedState)||(Xt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function iv(t,e,n){var i=Ve,a=Bt(),s=tt;if(s){if(n===void 0)throw Error(te(407));n=n()}else n=e();var r=!kn((_t||a).memoizedState,n);if(r&&(a.memoizedState=n,Xt=!0),a=a.queue,fp(rv.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Gt!==null&&Gt.memoizedState.tag&1){if(i.flags|=2048,_r(9,{destroy:void 0},sv.bind(null,i,a,n,e),null),xt===null)throw Error(te(349));s||na&127||av(i,e,n)}return n}function av(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ve.updateQueue,e===null?(e=hu(),Ve.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function sv(t,e,n,i){e.value=n,e.getSnapshot=i,lv(e)&&ov(t)}function rv(t,e,n){return n(function(){lv(e)&&ov(t)})}function lv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!kn(t,n)}catch{return!0}}function ov(t){var e=bs(t,2);e!==null&&wn(e,t,2)}function _d(t){var e=vn();if(typeof t=="function"){var n=t;if(t=n(),ps){Ea(!0);try{n()}finally{Ea(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},e}function cv(t,e,n,i){return t.baseState=n,up(t,_t,typeof i=="function"?i:ia)}function Ry(t,e,n,i,a){if(gu(t))throw Error(te(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Pe.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,uv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function uv(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=Pe.T,r={};Pe.T=r;try{var l=n(a,i),o=Pe.S;o!==null&&o(r,l),km(t,e,l)}catch(c){vd(t,e,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Pe.T=s}}else try{s=n(a,i),km(t,e,s)}catch(c){vd(t,e,c)}}function km(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Xm(t,e,i)},function(i){return vd(t,e,i)}):Xm(t,e,n)}function Xm(t,e,n){e.status="fulfilled",e.value=n,fv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,uv(t,n)))}function vd(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,fv(e),e=e.next;while(e!==i)}t.action=null}function fv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function dv(t,e){return e}function Wm(t,e){if(tt){var n=xt.formState;if(n!==null){e:{var i=Ve;if(tt){if(bt){t:{for(var a=bt,s=ei;a.nodeType!==8;){if(!s){a=null;break t}if(a=ii(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){bt=ii(a.nextSibling),i=a.data==="F!";break e}}Ga(i)}i=!1}i&&(e=n[0])}}return n=vn(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dv,lastRenderedState:e},n.queue=i,n=Cv.bind(null,Ve,i),i.dispatch=n,i=_d(!1),s=mp.bind(null,Ve,!1,i.queue),i=vn(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=Ry.bind(null,Ve,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function jm(t){var e=Bt();return hv(e,_t,t)}function hv(t,e,n){if(e=up(t,e,dv)[0],t=ec(ia)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Wl(e)}catch(r){throw r===Nr?du:r}else i=e;e=Bt();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(Ve.flags|=2048,_r(9,{destroy:void 0},Cy.bind(null,a,n),null)),[i,s,t]}function Cy(t,e){t.action=e}function qm(t){var e=Bt(),n=_t;if(n!==null)return hv(e,n,t);Bt(),e=e.memoizedState,n=Bt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function _r(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Ve.updateQueue,e===null&&(e=hu(),Ve.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function pv(){return Bt().memoizedState}function tc(t,e,n,i){var a=vn();Ve.flags|=t,a.memoizedState=_r(1|e,{destroy:void 0},n,i===void 0?null:i)}function mu(t,e,n,i){var a=Bt();i=i===void 0?null:i;var s=a.memoizedState.inst;_t!==null&&i!==null&&ap(i,_t.memoizedState.deps)?a.memoizedState=_r(e,s,n,i):(Ve.flags|=t,a.memoizedState=_r(1|e,s,n,i))}function Ym(t,e){tc(8390656,8,t,e)}function fp(t,e){mu(2048,8,t,e)}function wy(t){Ve.flags|=4;var e=Ve.updateQueue;if(e===null)e=hu(),Ve.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function mv(t){var e=Bt().memoizedState;return wy({ref:e,nextImpl:t}),function(){if(ct&2)throw Error(te(440));return e.impl.apply(void 0,arguments)}}function gv(t,e){return mu(4,2,t,e)}function _v(t,e){return mu(4,4,t,e)}function vv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function xv(t,e,n){n=n!=null?n.concat([t]):null,mu(4,4,vv.bind(null,e,t),n)}function dp(){}function Sv(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&ap(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Mv(t,e){var n=Bt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&ap(e,i[1]))return i[0];if(i=t(),ps){Ea(!0);try{t()}finally{Ea(!1)}}return n.memoizedState=[i,e],i}function hp(t,e,n){return n===void 0||na&1073741824&&!(Qe&261930)?t.memoizedState=e:(t.memoizedState=n,t=cx(),Ve.lanes|=t,ka|=t,n)}function yv(t,e,n,i){return kn(n,e)?n:gr.current!==null?(t=hp(t,n,i),kn(t,e)||(Xt=!0),t):!(na&42)||na&1073741824&&!(Qe&261930)?(Xt=!0,t.memoizedState=n):(t=cx(),Ve.lanes|=t,ka|=t,e)}function Ev(t,e,n,i,a){var s=ut.p;ut.p=s!==0&&8>s?s:8;var r=Pe.T,l={};Pe.T=l,mp(t,!1,e,n);try{var o=a(),c=Pe.S;if(c!==null&&c(l,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var d=by(o,i);hl(t,e,d,Vn(t))}else hl(t,e,i,Vn(t))}catch(p){hl(t,e,{then:function(){},status:"rejected",reason:p},Vn())}finally{ut.p=s,r!==null&&l.types!==null&&(r.types=l.types),Pe.T=r}}function Dy(){}function xd(t,e,n,i){if(t.tag!==5)throw Error(te(476));var a=bv(t).queue;Ev(t,a,e,rs,n===null?Dy:function(){return Tv(t),n(i)})}function bv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:rs,baseState:rs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:rs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tv(t){var e=bv(t);e.next===null&&(e=t.alternate.memoizedState),hl(t,e.next.queue,{},Vn())}function pp(){return cn(Nl)}function Av(){return Bt().memoizedState}function Rv(){return Bt().memoizedState}function Ny(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Vn();t=La(n);var i=Ua(e,t,n);i!==null&&(wn(i,e,n),ul(i,e,n)),e={cache:$h()},t.payload=e;return}e=e.return}}function Ly(t,e,n){var i=Vn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},gu(t)?wv(e,n):(n=Zh(t,e,n,i),n!==null&&(wn(n,t,i),Dv(n,e,i)))}function Cv(t,e,n){var i=Vn();hl(t,e,n,i)}function hl(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(gu(t))wv(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,l=s(r,n);if(a.hasEagerState=!0,a.eagerState=l,kn(l,r))return fu(t,e,a,0),xt===null&&uu(),!1}catch{}finally{}if(n=Zh(t,e,a,i),n!==null)return wn(n,t,i),Dv(n,e,i),!0}return!1}function mp(t,e,n,i){if(i={lane:2,revertLane:bp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(e)throw Error(te(479))}else e=Zh(t,n,i,2),e!==null&&wn(e,t,2)}function gu(t){var e=t.alternate;return t===Ve||e!==null&&e===Ve}function wv(t,e){or=Cc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Dv(t,e,n){if(n&4194048){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,m_(t,n)}}var Cl={readContext:cn,use:pu,useCallback:Ut,useContext:Ut,useEffect:Ut,useImperativeHandle:Ut,useLayoutEffect:Ut,useInsertionEffect:Ut,useMemo:Ut,useReducer:Ut,useRef:Ut,useState:Ut,useDebugValue:Ut,useDeferredValue:Ut,useTransition:Ut,useSyncExternalStore:Ut,useId:Ut,useHostTransitionStatus:Ut,useFormState:Ut,useActionState:Ut,useOptimistic:Ut,useMemoCache:Ut,useCacheRefresh:Ut};Cl.useEffectEvent=Ut;var Nv={readContext:cn,use:pu,useCallback:function(t,e){return vn().memoizedState=[t,e===void 0?null:e],t},useContext:cn,useEffect:Ym,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,tc(4194308,4,vv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return tc(4194308,4,t,e)},useInsertionEffect:function(t,e){tc(4,2,t,e)},useMemo:function(t,e){var n=vn();e=e===void 0?null:e;var i=t();if(ps){Ea(!0);try{t()}finally{Ea(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=vn();if(n!==void 0){var a=n(e);if(ps){Ea(!0);try{n(e)}finally{Ea(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=Ly.bind(null,Ve,t),[i.memoizedState,t]},useRef:function(t){var e=vn();return t={current:t},e.memoizedState=t},useState:function(t){t=_d(t);var e=t.queue,n=Cv.bind(null,Ve,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:dp,useDeferredValue:function(t,e){var n=vn();return hp(n,t,e)},useTransition:function(){var t=_d(!1);return t=Ev.bind(null,Ve,t.queue,!0,!1),vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Ve,a=vn();if(tt){if(n===void 0)throw Error(te(407));n=n()}else{if(n=e(),xt===null)throw Error(te(349));Qe&127||av(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,Ym(rv.bind(null,i,s,t),[t]),i.flags|=2048,_r(9,{destroy:void 0},sv.bind(null,i,s,n,e),null),n},useId:function(){var t=vn(),e=xt.identifierPrefix;if(tt){var n=yi,i=Mi;n=(i&~(1<<32-Gn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=wc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Ty++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:pp,useFormState:Wm,useActionState:Wm,useOptimistic:function(t){var e=vn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=mp.bind(null,Ve,!0,n),n.dispatch=e,[t,e]},useMemoCache:cp,useCacheRefresh:function(){return vn().memoizedState=Ny.bind(null,Ve)},useEffectEvent:function(t){var e=vn(),n={impl:t};return e.memoizedState=n,function(){if(ct&2)throw Error(te(440));return n.impl.apply(void 0,arguments)}}},gp={readContext:cn,use:pu,useCallback:Sv,useContext:cn,useEffect:fp,useImperativeHandle:xv,useInsertionEffect:gv,useLayoutEffect:_v,useMemo:Mv,useReducer:ec,useRef:pv,useState:function(){return ec(ia)},useDebugValue:dp,useDeferredValue:function(t,e){var n=Bt();return yv(n,_t.memoizedState,t,e)},useTransition:function(){var t=ec(ia)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Wl(t),e]},useSyncExternalStore:iv,useId:Av,useHostTransitionStatus:pp,useFormState:jm,useActionState:jm,useOptimistic:function(t,e){var n=Bt();return cv(n,_t,t,e)},useMemoCache:cp,useCacheRefresh:Rv};gp.useEffectEvent=mv;var Lv={readContext:cn,use:pu,useCallback:Sv,useContext:cn,useEffect:fp,useImperativeHandle:xv,useInsertionEffect:gv,useLayoutEffect:_v,useMemo:Mv,useReducer:Xu,useRef:pv,useState:function(){return Xu(ia)},useDebugValue:dp,useDeferredValue:function(t,e){var n=Bt();return _t===null?hp(n,t,e):yv(n,_t.memoizedState,t,e)},useTransition:function(){var t=Xu(ia)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Wl(t),e]},useSyncExternalStore:iv,useId:Av,useHostTransitionStatus:pp,useFormState:qm,useActionState:qm,useOptimistic:function(t,e){var n=Bt();return _t!==null?cv(n,_t,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:cp,useCacheRefresh:Rv};Lv.useEffectEvent=mv;function Wu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:At({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Sd={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Vn(),a=La(i);a.payload=e,n!=null&&(a.callback=n),e=Ua(t,a,i),e!==null&&(wn(e,t,i),ul(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Vn(),a=La(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Ua(t,a,i),e!==null&&(wn(e,t,i),ul(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vn(),i=La(n);i.tag=2,e!=null&&(i.callback=e),e=Ua(t,i,n),e!==null&&(wn(e,t,n),ul(e,t,n))}};function Zm(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!El(n,i)||!El(a,s):!0}function Km(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Sd.enqueueReplaceState(e,e.state,null)}function ms(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=At({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function Uv(t){Mc(t)}function Ov(t){console.error(t)}function Pv(t){Mc(t)}function Dc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function Qm(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Md(t,e,n){return n=La(n),n.tag=3,n.payload={element:null},n.callback=function(){Dc(t,e)},n}function Iv(t){return t=La(t),t.tag=3,t}function Fv(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){Qm(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Qm(e,n,i),typeof a!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Uy(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Dr(e,n,a,!0),n=Xn.current,n!==null){switch(n.tag){case 31:case 13:return ni===null?Pc():n.alternate===null&&Ot===0&&(Ot=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Tc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),nf(t,i,a)),!1;case 22:return n.flags|=65536,i===Tc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),nf(t,i,a)),!1}throw Error(te(435,n.tag))}return nf(t,i,a),Pc(),!1}if(tt)return e=Xn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==od&&(t=Error(te(422),{cause:i}),Tl($n(t,n)))):(i!==od&&(e=Error(te(423),{cause:i}),Tl($n(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=$n(i,n),a=Md(t.stateNode,i,a),ku(t,a),Ot!==4&&(Ot=2)),!1;var s=Error(te(520),{cause:i});if(s=$n(s,n),gl===null?gl=[s]:gl.push(s),Ot!==4&&(Ot=2),e===null)return!0;i=$n(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Md(n.stateNode,i,t),ku(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Oa===null||!Oa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Iv(a),Fv(a,t,n,i),ku(n,a),!1}n=n.return}while(n!==null);return!1}var _p=Error(te(461)),Xt=!1;function rn(t,e,n,i){e.child=t===null?Q_(e,null,n,i):hs(e,t.child,n,i)}function Jm(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}else r=i;return ds(e),i=sp(t,e,n,r,s,a),l=rp(),t!==null&&!Xt?(lp(t,e,a),aa(t,e,a)):(tt&&l&&Qh(e),e.flags|=1,rn(t,e,i,a),e.child)}function $m(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!Kh(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,Bv(t,e,s,i,a)):(t=Jo(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!vp(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:El,n(r,i)&&t.ref===e.ref)return aa(t,e,a)}return e.flags|=1,t=Ki(s,i),t.ref=e.ref,t.return=e,e.child=t}function Bv(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(El(s,i)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=i=s,vp(t,a))t.flags&131072&&(Xt=!0);else return e.lanes=t.lanes,aa(t,e,a)}return yd(t,e,n,i,a)}function zv(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return eg(t,e,s,n,i)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&$o(e,s!==null?s.cachePool:null),s!==null?Vm(e,s):md(),ev(e);else return i=e.lanes=536870912,eg(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?($o(e,s.cachePool),Vm(e,s),Sa(),e.memoizedState=null):(t!==null&&$o(e,null),md(),Sa());return rn(t,e,a,n),e.child}function tl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function eg(t,e,n,i,a){var s=ep();return s=s===null?null:{parent:kt._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&$o(e,null),md(),ev(e),t!==null&&Dr(t,e,i,!0),e.childLanes=a,null}function nc(t,e){return e=Nc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function tg(t,e,n){return hs(e,t.child,null,n),t=nc(e,e.pendingProps),t.flags|=2,In(e),e.memoizedState=null,t}function Oy(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(tt){if(i.mode==="hidden")return t=nc(e,i),e.lanes=536870912,tl(null,t);if(gd(e),(t=bt)?(t=Nx(t,ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Mi,overflow:yi}:null,retryLane:536870912,hydrationErrors:null},n=X_(t),n.return=e,e.child=n,on=e,bt=null)):t=null,t===null)throw Ga(e);return e.lanes=536870912,null}return nc(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(gd(e),a)if(e.flags&256)e.flags&=-257,e=tg(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(te(558));else if(Xt||Dr(t,e,n,!1),a=(n&t.childLanes)!==0,Xt||a){if(i=xt,i!==null&&(r=g_(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,bs(t,r),wn(i,t,r),_p;Pc(),e=tg(t,e,n)}else t=s.treeContext,bt=ii(r.nextSibling),on=e,tt=!0,Na=null,ei=!1,t!==null&&j_(e,t),e=nc(e,i),e.flags|=4096;return e}return t=Ki(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ic(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(te(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function yd(t,e,n,i,a){return ds(e),n=sp(t,e,n,i,void 0,a),i=rp(),t!==null&&!Xt?(lp(t,e,a),aa(t,e,a)):(tt&&i&&Qh(e),e.flags|=1,rn(t,e,n,a),e.child)}function ng(t,e,n,i,a,s){return ds(e),e.updateQueue=null,n=nv(e,i,n,a),tv(t),i=rp(),t!==null&&!Xt?(lp(t,e,s),aa(t,e,s)):(tt&&i&&Qh(e),e.flags|=1,rn(t,e,n,s),e.child)}function ig(t,e,n,i,a){if(ds(e),e.stateNode===null){var s=$s,r=n.contextType;typeof r=="object"&&r!==null&&(s=cn(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Sd,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},np(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?cn(r):$s,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Wu(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Sd.enqueueReplaceState(s,s.state,null),dl(e,i,s,a),fl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var l=e.memoizedProps,o=ms(n,l);s.props=o;var c=s.context,d=n.contextType;r=$s,typeof d=="object"&&d!==null&&(r=cn(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l||c!==r)&&Km(e,s,i,r),ga=!1;var f=e.memoizedState;s.state=f,dl(e,i,s,a),fl(),c=e.memoizedState,l||f!==c||ga?(typeof p=="function"&&(Wu(e,n,p,i),c=e.memoizedState),(o=ga||Zm(e,n,o,i,f,c,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,hd(t,e),r=e.memoizedProps,d=ms(n,r),s.props=d,p=e.pendingProps,f=s.context,c=n.contextType,o=$s,typeof c=="object"&&c!==null&&(o=cn(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==o)&&Km(e,s,i,o),ga=!1,f=e.memoizedState,s.state=f,dl(e,i,s,a),fl();var h=e.memoizedState;r!==p||f!==h||ga||t!==null&&t.dependencies!==null&&bc(t.dependencies)?(typeof l=="function"&&(Wu(e,n,l,i),h=e.memoizedState),(d=ga||Zm(e,n,d,i,f,h,o)||t!==null&&t.dependencies!==null&&bc(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,h,o),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,h,o)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),s.props=i,s.state=h,s.context=o,i=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,ic(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=hs(e,t.child,null,a),e.child=hs(e,null,n,a)):rn(t,e,n,a),e.memoizedState=s.state,t=e.child):t=aa(t,e,a),t}function ag(t,e,n,i){return fs(),e.flags|=256,rn(t,e,n,i),e.child}var ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qu(t){return{baseLanes:t,cachePool:Y_()}}function Yu(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Bn),t}function Hv(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Ft.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(tt){if(a?xa(e):Sa(),(t=bt)?(t=Nx(t,ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Mi,overflow:yi}:null,retryLane:536870912,hydrationErrors:null},n=X_(t),n.return=e,e.child=n,on=e,bt=null)):t=null,t===null)throw Ga(e);return Id(t)?e.lanes=32:e.lanes=536870912,null}var l=i.children;return i=i.fallback,a?(Sa(),a=e.mode,l=Nc({mode:"hidden",children:l},a),i=ls(i,a,n,null),l.return=e,i.return=e,l.sibling=i,e.child=l,i=e.child,i.memoizedState=qu(n),i.childLanes=Yu(t,r,n),e.memoizedState=ju,tl(null,i)):(xa(e),Ed(e,l))}var o=t.memoizedState;if(o!==null&&(l=o.dehydrated,l!==null)){if(s)e.flags&256?(xa(e),e.flags&=-257,e=Zu(t,e,n)):e.memoizedState!==null?(Sa(),e.child=t.child,e.flags|=128,e=null):(Sa(),l=i.fallback,a=e.mode,i=Nc({mode:"visible",children:i.children},a),l=ls(l,a,n,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,hs(e,t.child,null,n),i=e.child,i.memoizedState=qu(n),i.childLanes=Yu(t,r,n),e.memoizedState=ju,e=tl(null,i));else if(xa(e),Id(l)){if(r=l.nextSibling&&l.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(te(419)),i.stack="",i.digest=r,Tl({value:i,source:null,stack:null}),e=Zu(t,e,n)}else if(Xt||Dr(t,e,n,!1),r=(n&t.childLanes)!==0,Xt||r){if(r=xt,r!==null&&(i=g_(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,bs(t,i),wn(r,t,i),_p;Pd(l)||Pc(),e=Zu(t,e,n)}else Pd(l)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,bt=ii(l.nextSibling),on=e,tt=!0,Na=null,ei=!1,t!==null&&j_(e,t),e=Ed(e,i.children),e.flags|=4096);return e}return a?(Sa(),l=i.fallback,a=e.mode,o=t.child,c=o.sibling,i=Ki(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&65011712,c!==null?l=Ki(c,l):(l=ls(l,a,n,null),l.flags|=2),l.return=e,i.return=e,i.sibling=l,e.child=i,tl(null,i),i=e.child,l=t.child.memoizedState,l===null?l=qu(n):(a=l.cachePool,a!==null?(o=kt._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=Y_(),l={baseLanes:l.baseLanes|n,cachePool:a}),i.memoizedState=l,i.childLanes=Yu(t,r,n),e.memoizedState=ju,tl(t.child,i)):(xa(e),n=t.child,t=n.sibling,n=Ki(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function Ed(t,e){return e=Nc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Nc(t,e){return t=Fn(22,t,null,e),t.lanes=0,t}function Zu(t,e,n){return hs(e,t.child,null,n),t=Ed(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function sg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),ud(t.return,e,n)}function Ku(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Gv(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=Ft.current,l=(r&2)!==0;if(l?(r=r&1|2,e.flags|=128):r&=1,yt(Ft,r),rn(t,e,i,n),i=tt?bl:0,!l&&t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&sg(t,n,e);else if(t.tag===19)sg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&Rc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),Ku(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&Rc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}Ku(e,!0,n,null,s,i);break;case"together":Ku(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function aa(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ka|=e.lanes,!(n&e.childLanes))if(t!==null){if(Dr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(te(153));if(e.child!==null){for(t=e.child,n=Ki(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ki(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function vp(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&bc(t)))}function Py(t,e,n){switch(e.tag){case 3:_c(e,e.stateNode.containerInfo),va(e,kt,t.memoizedState.cache),fs();break;case 27:case 5:Qf(e);break;case 4:_c(e,e.stateNode.containerInfo);break;case 10:va(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,gd(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(xa(e),e.flags|=128,null):n&e.child.childLanes?Hv(t,e,n):(xa(e),t=aa(t,e,n),t!==null?t.sibling:null);xa(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Dr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return Gv(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),yt(Ft,Ft.current),i)break;return null;case 22:return e.lanes=0,zv(t,e,n,e.pendingProps);case 24:va(e,kt,t.memoizedState.cache)}return aa(t,e,n)}function Vv(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!vp(t,n)&&!(e.flags&128))return Xt=!1,Py(t,e,n);Xt=!!(t.flags&131072)}else Xt=!1,tt&&e.flags&1048576&&W_(e,bl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=is(e.elementType),e.type=t,typeof t=="function")Kh(t)?(i=ms(t,i),e.tag=1,e=ig(null,e,t,i,n)):(e.tag=0,e=yd(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Ih){e.tag=11,e=Jm(null,e,t,i,n);break e}else if(a===Fh){e.tag=14,e=$m(null,e,t,i,n);break e}}throw e=Zf(t)||t,Error(te(306,e,""))}}return e;case 0:return yd(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=ms(i,e.pendingProps),ig(t,e,i,a,n);case 3:e:{if(_c(e,e.stateNode.containerInfo),t===null)throw Error(te(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,hd(t,e),dl(e,i,null,n);var r=e.memoizedState;if(i=r.cache,va(e,kt,i),i!==s.cache&&fd(e,[kt],n,!0),fl(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=ag(t,e,i,n);break e}else if(i!==a){a=$n(Error(te(424)),e),Tl(a),e=ag(t,e,i,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(bt=ii(t.firstChild),on=e,tt=!0,Na=null,ei=!0,n=Q_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(fs(),i===a){e=aa(t,e,n);break e}rn(t,e,i,n)}e=e.child}return e;case 26:return ic(t,e),t===null?(n=Tg(e.type,null,e.pendingProps,null))?e.memoizedState=n:tt||(n=e.type,t=e.pendingProps,i=zc(Da.current).createElement(n),i[ln]=e,i[Nn]=t,fn(i,n,t),tn(i),e.stateNode=i):e.memoizedState=Tg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Qf(e),t===null&&tt&&(i=e.stateNode=Lx(e.type,e.pendingProps,Da.current),on=e,ei=!0,a=bt,ja(e.type)?(Fd=a,bt=ii(i.firstChild)):bt=a),rn(t,e,e.pendingProps.children,n),ic(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&tt&&((a=i=bt)&&(i=fE(i,e.type,e.pendingProps,ei),i!==null?(e.stateNode=i,on=e,bt=ii(i.firstChild),ei=!1,a=!0):a=!1),a||Ga(e)),Qf(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,Ud(a,s)?i=null:r!==null&&Ud(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=sp(t,e,Ay,null,null,n),Nl._currentValue=a),ic(t,e),rn(t,e,i,n),e.child;case 6:return t===null&&tt&&((t=n=bt)&&(n=dE(n,e.pendingProps,ei),n!==null?(e.stateNode=n,on=e,bt=null,t=!0):t=!1),t||Ga(e)),null;case 13:return Hv(t,e,n);case 4:return _c(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=hs(e,null,i,n):rn(t,e,i,n),e.child;case 11:return Jm(t,e,e.type,e.pendingProps,n);case 7:return rn(t,e,e.pendingProps,n),e.child;case 8:return rn(t,e,e.pendingProps.children,n),e.child;case 12:return rn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,va(e,e.type,i.value),rn(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,ds(e),a=cn(a),i=i(a),e.flags|=1,rn(t,e,i,n),e.child;case 14:return $m(t,e,e.type,e.pendingProps,n);case 15:return Bv(t,e,e.type,e.pendingProps,n);case 19:return Gv(t,e,n);case 31:return Oy(t,e,n);case 22:return zv(t,e,n,e.pendingProps);case 24:return ds(e),i=cn(kt),t===null?(a=ep(),a===null&&(a=xt,s=$h(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},np(e),va(e,kt,a)):(t.lanes&n&&(hd(t,e),dl(e,null,null,n),fl()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),va(e,kt,i)):(i=s.cache,va(e,kt,i),i!==a.cache&&fd(e,[kt],n,!0))),rn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(te(156,e.tag))}function Oi(t){t.flags|=4}function Qu(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(dx())t.flags|=8192;else throw cs=Tc,tp}else t.flags&=-16777217}function rg(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!Px(e))if(dx())t.flags|=8192;else throw cs=Tc,tp}function po(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?h_():536870912,t.lanes|=e,vr|=e)}function kr(t,e){if(!tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Et(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Iy(t,e,n){var i=e.pendingProps;switch(Jh(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Et(e),null;case 1:return Et(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Qi(kt),dr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Rs(e)?Oi(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Vu())),Et(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Oi(e),s!==null?(Et(e),rg(e,s)):(Et(e),Qu(e,a,null,i,n))):s?s!==t.memoizedState?(Oi(e),Et(e),rg(e,s)):(Et(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Oi(e),Et(e),Qu(e,a,t,i,n)),null;case 27:if(vc(e),n=Da.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(!i){if(e.stateNode===null)throw Error(te(166));return Et(e),null}t=Ai.current,Rs(e)?Pm(e):(t=Lx(a,i,n),e.stateNode=t,Oi(e))}return Et(e),null;case 5:if(vc(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(!i){if(e.stateNode===null)throw Error(te(166));return Et(e),null}if(s=Ai.current,Rs(e))Pm(e);else{var r=zc(Da.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[ln]=e,s[Nn]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(fn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Oi(e)}}return Et(e),Qu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Oi(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(te(166));if(t=Da.current,Rs(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=on,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[ln]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Cx(t.nodeValue,n)),t||Ga(e,!0)}else t=zc(t).createTextNode(i),t[ln]=e,e.stateNode=t}return Et(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Rs(e),n!==null){if(t===null){if(!i)throw Error(te(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(557));t[ln]=e}else fs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Et(e),t=!1}else n=Vu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(In(e),e):(In(e),null);if(e.flags&128)throw Error(te(558))}return Et(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Rs(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(te(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(te(317));a[ln]=e}else fs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Et(e),a=!1}else a=Vu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(In(e),e):(In(e),null)}return In(e),e.flags&128?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),po(e,e.updateQueue),Et(e),null);case 4:return dr(),t===null&&Tp(e.stateNode.containerInfo),Et(e),null;case 10:return Qi(e.type),Et(e),null;case 19:if(nn(Ft),i=e.memoizedState,i===null)return Et(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)kr(i,!1);else{if(Ot!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Rc(t),s!==null){for(e.flags|=128,kr(i,!1),t=s.updateQueue,e.updateQueue=t,po(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)k_(n,t),n=n.sibling;return yt(Ft,Ft.current&1|2),tt&&ki(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&zn()>Uc&&(e.flags|=128,a=!0,kr(i,!1),e.lanes=4194304)}else{if(!a)if(t=Rc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,po(e,t),kr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!tt)return Et(e),null}else 2*zn()-i.renderingStartTime>Uc&&n!==536870912&&(e.flags|=128,a=!0,kr(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=zn(),t.sibling=null,n=Ft.current,yt(Ft,a?n&1|2:n&1),tt&&ki(e,i.treeForkCount),t):(Et(e),null);case 22:case 23:return In(e),ip(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(Et(e),e.subtreeFlags&6&&(e.flags|=8192)):Et(e),n=e.updateQueue,n!==null&&po(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&nn(os),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Qi(kt),Et(e),null;case 25:return null;case 30:return null}throw Error(te(156,e.tag))}function Fy(t,e){switch(Jh(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Qi(kt),dr(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return vc(e),null;case 31:if(e.memoizedState!==null){if(In(e),e.alternate===null)throw Error(te(340));fs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(In(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(te(340));fs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return nn(Ft),null;case 4:return dr(),null;case 10:return Qi(e.type),null;case 22:case 23:return In(e),ip(),t!==null&&nn(os),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Qi(kt),null;case 25:return null;default:return null}}function kv(t,e){switch(Jh(e),e.tag){case 3:Qi(kt),dr();break;case 26:case 27:case 5:vc(e);break;case 4:dr();break;case 31:e.memoizedState!==null&&In(e);break;case 13:In(e);break;case 19:nn(Ft);break;case 10:Qi(e.type);break;case 22:case 23:In(e),ip(),t!==null&&nn(os);break;case 24:Qi(kt)}}function jl(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(l){mt(e,e.return,l)}}function Va(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,l=r.destroy;if(l!==void 0){r.destroy=void 0,a=e;var o=n,c=l;try{c()}catch(d){mt(a,o,d)}}}i=i.next}while(i!==s)}}catch(d){mt(e,e.return,d)}}function Xv(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{$_(e,n)}catch(i){mt(t,t.return,i)}}}function Wv(t,e,n){n.props=ms(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){mt(t,e,i)}}function pl(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){mt(t,e,a)}}function Ei(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){mt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){mt(t,e,a)}else n.current=null}function jv(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){mt(t,t.return,a)}}function Ju(t,e,n){try{var i=t.stateNode;sE(i,t.type,n,e),i[Nn]=e}catch(a){mt(t,t.return,a)}}function qv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function $u(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=qi));else if(i!==4&&(i===27&&ja(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(bd(t,e,n),t=t.sibling;t!==null;)bd(t,e,n),t=t.sibling}function Lc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&ja(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Lc(t,e,n),t=t.sibling;t!==null;)Lc(t,e,n),t=t.sibling}function Yv(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);fn(e,i,n),e[ln]=t,e[Nn]=n}catch(s){mt(t,t.return,s)}}var Xi=!1,Vt=!1,ef=!1,lg=typeof WeakSet=="function"?WeakSet:Set,en=null;function By(t,e){if(t=t.containerInfo,Nd=kc,t=P_(t),qh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,l=-1,o=-1,c=0,d=0,p=t,f=null;t:for(;;){for(var h;p!==n||a!==0&&p.nodeType!==3||(l=r+a),p!==s||i!==0&&p.nodeType!==3||(o=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)f=p,p=h;for(;;){if(p===t)break t;if(f===n&&++c===a&&(l=r),f===s&&++d===i&&(o=r),(h=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=h}n=l===-1||o===-1?null:{start:l,end:o}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ld={focusedElem:t,selectionRange:n},kc=!1,en=e;en!==null;)if(e=en,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,en=t;else for(;en!==null;){switch(e=en,s=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=ms(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(M){mt(n,n.return,M)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Od(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Od(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(te(163))}if(t=e.sibling,t!==null){t.return=e.return,en=t;break}en=e.return}}function Zv(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ii(t,n),i&4&&jl(5,n);break;case 1:if(Ii(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){mt(n,n.return,r)}else{var a=ms(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){mt(n,n.return,r)}}i&64&&Xv(n),i&512&&pl(n,n.return);break;case 3:if(Ii(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{$_(t,e)}catch(r){mt(n,n.return,r)}}break;case 27:e===null&&i&4&&Yv(n);case 26:case 5:Ii(t,n),e===null&&i&4&&jv(n),i&512&&pl(n,n.return);break;case 12:Ii(t,n);break;case 31:Ii(t,n),i&4&&Jv(t,n);break;case 13:Ii(t,n),i&4&&$v(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=qy.bind(null,n),hE(t,n))));break;case 22:if(i=n.memoizedState!==null||Xi,!i){e=e!==null&&e.memoizedState!==null||Vt,a=Xi;var s=Vt;Xi=i,(Vt=e)&&!s?Vi(t,n,(n.subtreeFlags&8772)!==0):Ii(t,n),Xi=a,Vt=s}break;case 30:break;default:Ii(t,n)}}function Kv(t){var e=t.alternate;e!==null&&(t.alternate=null,Kv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Gh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Rt=null,An=!1;function Pi(t,e,n){for(n=n.child;n!==null;)Qv(t,e,n),n=n.sibling}function Qv(t,e,n){if(Hn&&typeof Hn.onCommitFiberUnmount=="function")try{Hn.onCommitFiberUnmount(zl,n)}catch{}switch(n.tag){case 26:Vt||Ei(n,e),Pi(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Vt||Ei(n,e);var i=Rt,a=An;ja(n.type)&&(Rt=n.stateNode,An=!1),Pi(t,e,n),vl(n.stateNode),Rt=i,An=a;break;case 5:Vt||Ei(n,e);case 6:if(i=Rt,a=An,Rt=null,Pi(t,e,n),Rt=i,An=a,Rt!==null)if(An)try{(Rt.nodeType===9?Rt.body:Rt.nodeName==="HTML"?Rt.ownerDocument.body:Rt).removeChild(n.stateNode)}catch(s){mt(n,e,s)}else try{Rt.removeChild(n.stateNode)}catch(s){mt(n,e,s)}break;case 18:Rt!==null&&(An?(t=Rt,Sg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),yr(t)):Sg(Rt,n.stateNode));break;case 4:i=Rt,a=An,Rt=n.stateNode.containerInfo,An=!0,Pi(t,e,n),Rt=i,An=a;break;case 0:case 11:case 14:case 15:Va(2,n,e),Vt||Va(4,n,e),Pi(t,e,n);break;case 1:Vt||(Ei(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Wv(n,e,i)),Pi(t,e,n);break;case 21:Pi(t,e,n);break;case 22:Vt=(i=Vt)||n.memoizedState!==null,Pi(t,e,n),Vt=i;break;default:Pi(t,e,n)}}function Jv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{yr(t)}catch(n){mt(e,e.return,n)}}}function $v(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{yr(t)}catch(n){mt(e,e.return,n)}}function zy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new lg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new lg),e;default:throw Error(te(435,t.tag))}}function mo(t,e){var n=zy(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=Yy.bind(null,t,i);i.then(a,a)}})}function bn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,l=r;e:for(;l!==null;){switch(l.tag){case 27:if(ja(l.type)){Rt=l.stateNode,An=!1;break e}break;case 5:Rt=l.stateNode,An=!1;break e;case 3:case 4:Rt=l.stateNode.containerInfo,An=!0;break e}l=l.return}if(Rt===null)throw Error(te(160));Qv(s,r,a),Rt=null,An=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ex(e,t),e=e.sibling}var ui=null;function ex(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:bn(e,t),Tn(t),i&4&&(Va(3,t,t.return),jl(3,t),Va(5,t,t.return));break;case 1:bn(e,t),Tn(t),i&512&&(Vt||n===null||Ei(n,n.return)),i&64&&Xi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=ui;if(bn(e,t),Tn(t),i&512&&(Vt||n===null||Ei(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[Vl]||s[ln]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),fn(s,i,n),s[ln]=t,tn(s),i=s;break e;case"link":var r=Rg("link","href",a).get(i+(n.href||""));if(r){for(var l=0;l<r.length;l++)if(s=r[l],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}s=a.createElement(i),fn(s,i,n),a.head.appendChild(s);break;case"meta":if(r=Rg("meta","content",a).get(i+(n.content||""))){for(l=0;l<r.length;l++)if(s=r[l],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}s=a.createElement(i),fn(s,i,n),a.head.appendChild(s);break;default:throw Error(te(468,i))}s[ln]=t,tn(s),i=s}t.stateNode=i}else Cg(a,t.type,t.stateNode);else t.stateNode=Ag(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Cg(a,t.type,t.stateNode):Ag(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Ju(t,t.memoizedProps,n.memoizedProps)}break;case 27:bn(e,t),Tn(t),i&512&&(Vt||n===null||Ei(n,n.return)),n!==null&&i&4&&Ju(t,t.memoizedProps,n.memoizedProps);break;case 5:if(bn(e,t),Tn(t),i&512&&(Vt||n===null||Ei(n,n.return)),t.flags&32){a=t.stateNode;try{pr(a,"")}catch(x){mt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,Ju(t,a,n!==null?n.memoizedProps:a)),i&1024&&(ef=!0);break;case 6:if(bn(e,t),Tn(t),i&4){if(t.stateNode===null)throw Error(te(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){mt(t,t.return,x)}}break;case 3:if(rc=null,a=ui,ui=Hc(e.containerInfo),bn(e,t),ui=a,Tn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{yr(e.containerInfo)}catch(x){mt(t,t.return,x)}ef&&(ef=!1,tx(t));break;case 4:i=ui,ui=Hc(t.stateNode.containerInfo),bn(e,t),Tn(t),ui=i;break;case 12:bn(e,t),Tn(t);break;case 31:bn(e,t),Tn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 13:bn(e,t),Tn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(_u=zn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 22:a=t.memoizedState!==null;var o=n!==null&&n.memoizedState!==null,c=Xi,d=Vt;if(Xi=c||a,Vt=d||o,bn(e,t),Vt=d,Xi=c,Tn(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||o||Xi||Vt||as(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){o=n=e;try{if(s=o.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{l=o.stateNode;var p=o.memoizedProps.style,f=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(x){mt(o,o.return,x)}}}else if(e.tag===6){if(n===null){o=e;try{o.stateNode.nodeValue=a?"":o.memoizedProps}catch(x){mt(o,o.return,x)}}}else if(e.tag===18){if(n===null){o=e;try{var h=o.stateNode;a?Mg(h,!0):Mg(o.stateNode,!1)}catch(x){mt(o,o.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,mo(t,n))));break;case 19:bn(e,t),Tn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,mo(t,i)));break;case 30:break;case 21:break;default:bn(e,t),Tn(t)}}function Tn(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(qv(i)){n=i;break}i=i.return}if(n==null)throw Error(te(160));switch(n.tag){case 27:var a=n.stateNode,s=$u(t);Lc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(pr(r,""),n.flags&=-33);var l=$u(t);Lc(t,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,c=$u(t);bd(t,c,o);break;default:throw Error(te(161))}}catch(d){mt(t,t.return,d)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tx(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Ii(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Zv(t,e.alternate,e),e=e.sibling}function as(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Va(4,e,e.return),as(e);break;case 1:Ei(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Wv(e,e.return,n),as(e);break;case 27:vl(e.stateNode);case 26:case 5:Ei(e,e.return),as(e);break;case 22:e.memoizedState===null&&as(e);break;case 30:as(e);break;default:as(e)}t=t.sibling}}function Vi(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Vi(a,s,n),jl(4,s);break;case 1:if(Vi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){mt(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var o=a.shared.hiddenCallbacks;if(o!==null)for(a.shared.hiddenCallbacks=null,a=0;a<o.length;a++)J_(o[a],l)}catch(c){mt(i,i.return,c)}}n&&r&64&&Xv(s),pl(s,s.return);break;case 27:Yv(s);case 26:case 5:Vi(a,s,n),n&&i===null&&r&4&&jv(s),pl(s,s.return);break;case 12:Vi(a,s,n);break;case 31:Vi(a,s,n),n&&r&4&&Jv(a,s);break;case 13:Vi(a,s,n),n&&r&4&&$v(a,s);break;case 22:s.memoizedState===null&&Vi(a,s,n),pl(s,s.return);break;case 30:break;default:Vi(a,s,n)}e=e.sibling}}function xp(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Xl(n))}function Sp(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xl(t))}function ri(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nx(t,e,n,i),e=e.sibling}function nx(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:ri(t,e,n,i),a&2048&&jl(9,e);break;case 1:ri(t,e,n,i);break;case 3:ri(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xl(t)));break;case 12:if(a&2048){ri(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,l=s.onPostCommit;typeof l=="function"&&l(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){mt(e,e.return,o)}}else ri(t,e,n,i);break;case 31:ri(t,e,n,i);break;case 13:ri(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?ri(t,e,n,i):ml(t,e):s._visibility&2?ri(t,e,n,i):(s._visibility|=2,ks(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&xp(r,e);break;case 24:ri(t,e,n,i),a&2048&&Sp(e.alternate,e);break;default:ri(t,e,n,i)}}function ks(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,l=n,o=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ks(s,r,l,o,a),jl(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?ks(s,r,l,o,a):ml(s,r):(d._visibility|=2,ks(s,r,l,o,a)),a&&c&2048&&xp(r.alternate,r);break;case 24:ks(s,r,l,o,a),a&&c&2048&&Sp(r.alternate,r);break;default:ks(s,r,l,o,a)}e=e.sibling}}function ml(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:ml(n,i),a&2048&&xp(i.alternate,i);break;case 24:ml(n,i),a&2048&&Sp(i.alternate,i);break;default:ml(n,i)}e=e.sibling}}var nl=8192;function Cs(t,e,n){if(t.subtreeFlags&nl)for(t=t.child;t!==null;)ix(t,e,n),t=t.sibling}function ix(t,e,n){switch(t.tag){case 26:Cs(t,e,n),t.flags&nl&&t.memoizedState!==null&&TE(n,ui,t.memoizedState,t.memoizedProps);break;case 5:Cs(t,e,n);break;case 3:case 4:var i=ui;ui=Hc(t.stateNode.containerInfo),Cs(t,e,n),ui=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=nl,nl=16777216,Cs(t,e,n),nl=i):Cs(t,e,n));break;default:Cs(t,e,n)}}function ax(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xr(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];en=i,rx(i,t)}ax(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)sx(t),t=t.sibling}function sx(t){switch(t.tag){case 0:case 11:case 15:Xr(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Xr(t);break;case 12:Xr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ac(t)):Xr(t);break;default:Xr(t)}}function ac(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];en=i,rx(i,t)}ax(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Va(8,e,e.return),ac(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,ac(e));break;default:ac(e)}t=t.sibling}}function rx(t,e){for(;en!==null;){var n=en;switch(n.tag){case 0:case 11:case 15:Va(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Xl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,en=i;else e:for(n=t;en!==null;){i=en;var a=i.sibling,s=i.return;if(Kv(i),i===n){en=null;break e}if(a!==null){a.return=s,en=a;break e}en=s}}}var Hy={getCacheForType:function(t){var e=cn(kt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return cn(kt).controller.signal}},Gy=typeof WeakMap=="function"?WeakMap:Map,ct=0,xt=null,Ye=null,Qe=0,pt=0,Pn=null,Ta=!1,Lr=!1,Mp=!1,sa=0,Ot=0,ka=0,us=0,yp=0,Bn=0,vr=0,gl=null,Rn=null,Td=!1,_u=0,lx=0,Uc=1/0,Oc=null,Oa=null,qt=0,Pa=null,xr=null,Ji=0,Ad=0,Rd=null,ox=null,_l=0,Cd=null;function Vn(){return ct&2&&Qe!==0?Qe&-Qe:Pe.T!==null?bp():__()}function cx(){if(Bn===0)if(!(Qe&536870912)||tt){var t=ro;ro<<=1,!(ro&3932160)&&(ro=262144),Bn=t}else Bn=536870912;return t=Xn.current,t!==null&&(t.flags|=32),Bn}function wn(t,e,n){(t===xt&&(pt===2||pt===9)||t.cancelPendingCommit!==null)&&(Sr(t,0),Aa(t,Qe,Bn,!1)),Gl(t,n),(!(ct&2)||t!==xt)&&(t===xt&&(!(ct&2)&&(us|=n),Ot===4&&Aa(t,Qe,Bn,!1)),Ni(t))}function ux(t,e,n){if(ct&6)throw Error(te(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Hl(t,e),a=i?Xy(t,e):tf(t,e,!0),s=i;do{if(a===0){Lr&&!i&&Aa(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!Vy(n)){a=tf(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var l=t;a=gl;var o=l.current.memoizedState.isDehydrated;if(o&&(Sr(l,r).flags|=256),r=tf(l,r,!1),r!==2){if(Mp&&!o){l.errorRecoveryDisabledLanes|=s,us|=s,a=4;break e}s=Rn,Rn=a,s!==null&&(Rn===null?Rn=s:Rn.push.apply(Rn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Sr(t,0),Aa(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(te(345));case 4:if((e&4194048)!==e)break;case 6:Aa(i,e,Bn,!Ta);break e;case 2:Rn=null;break;case 3:case 5:break;default:throw Error(te(329))}if((e&62914560)===e&&(a=_u+300-zn(),10<a)){if(Aa(i,e,Bn,!Ta),ru(i,0,!0)!==0)break e;Ji=e,i.timeoutHandle=Dx(og.bind(null,i,n,Rn,Oc,Td,e,Bn,us,vr,Ta,s,"Throttled",-0,0),a);break e}og(i,n,Rn,Oc,Td,e,Bn,us,vr,Ta,s,null,-0,0)}}break}while(!0);Ni(t)}function og(t,e,n,i,a,s,r,l,o,c,d,p,f,h){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ix(e,s,p);var x=(s&62914560)===s?_u-zn():(s&4194048)===s?lx-zn():0;if(x=AE(p,x),x!==null){Ji=s,t.cancelPendingCommit=x(ug.bind(null,t,e,s,n,i,a,r,l,o,d,p,null,f,h)),Aa(t,s,r,!c);return}}ug(t,e,s,n,i,a,r,l,o)}function Vy(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!kn(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Aa(t,e,n,i){e&=~yp,e&=~us,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-Gn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&p_(t,n,e)}function vu(){return ct&6?!0:(ql(0),!1)}function Ep(){if(Ye!==null){if(pt===0)var t=Ye.return;else t=Ye,Yi=Ts=null,op(t),lr=null,Al=0,t=Ye;for(;t!==null;)kv(t.alternate,t),t=t.return;Ye=null}}function Sr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,oE(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ji=0,Ep(),xt=t,Ye=n=Ki(t.current,null),Qe=e,pt=0,Pn=null,Ta=!1,Lr=Hl(t,e),Mp=!1,vr=Bn=yp=us=ka=Ot=0,Rn=gl=null,Td=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-Gn(i),s=1<<a;e|=t[a],i&=~s}return sa=e,uu(),n}function fx(t,e){Ve=null,Pe.H=Cl,e===Nr||e===du?(e=Hm(),pt=3):e===tp?(e=Hm(),pt=4):pt=e===_p?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Pn=e,Ye===null&&(Ot=1,Dc(t,$n(e,t.current)))}function dx(){var t=Xn.current;return t===null?!0:(Qe&4194048)===Qe?ni===null:(Qe&62914560)===Qe||Qe&536870912?t===ni:!1}function hx(){var t=Pe.H;return Pe.H=Cl,t===null?Cl:t}function px(){var t=Pe.A;return Pe.A=Hy,t}function Pc(){Ot=4,Ta||(Qe&4194048)!==Qe&&Xn.current!==null||(Lr=!0),!(ka&134217727)&&!(us&134217727)||xt===null||Aa(xt,Qe,Bn,!1)}function tf(t,e,n){var i=ct;ct|=2;var a=hx(),s=px();(xt!==t||Qe!==e)&&(Oc=null,Sr(t,e)),e=!1;var r=Ot;e:do try{if(pt!==0&&Ye!==null){var l=Ye,o=Pn;switch(pt){case 8:Ep(),r=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(e=!0);var c=pt;if(pt=0,Pn=null,nr(t,l,o,c),n&&Lr){r=0;break e}break;default:c=pt,pt=0,Pn=null,nr(t,l,o,c)}}ky(),r=Ot;break}catch(d){fx(t,d)}while(!0);return e&&t.shellSuspendCounter++,Yi=Ts=null,ct=i,Pe.H=a,Pe.A=s,Ye===null&&(xt=null,Qe=0,uu()),r}function ky(){for(;Ye!==null;)mx(Ye)}function Xy(t,e){var n=ct;ct|=2;var i=hx(),a=px();xt!==t||Qe!==e?(Oc=null,Uc=zn()+500,Sr(t,e)):Lr=Hl(t,e);e:do try{if(pt!==0&&Ye!==null){e=Ye;var s=Pn;t:switch(pt){case 1:pt=0,Pn=null,nr(t,e,s,1);break;case 2:case 9:if(zm(s)){pt=0,Pn=null,cg(e);break}e=function(){pt!==2&&pt!==9||xt!==t||(pt=7),Ni(t)},s.then(e,e);break e;case 3:pt=7;break e;case 4:pt=5;break e;case 7:zm(s)?(pt=0,Pn=null,cg(e)):(pt=0,Pn=null,nr(t,e,s,7));break;case 5:var r=null;switch(Ye.tag){case 26:r=Ye.memoizedState;case 5:case 27:var l=Ye;if(r?Px(r):l.stateNode.complete){pt=0,Pn=null;var o=l.sibling;if(o!==null)Ye=o;else{var c=l.return;c!==null?(Ye=c,xu(c)):Ye=null}break t}}pt=0,Pn=null,nr(t,e,s,5);break;case 6:pt=0,Pn=null,nr(t,e,s,6);break;case 8:Ep(),Ot=6;break e;default:throw Error(te(462))}}Wy();break}catch(d){fx(t,d)}while(!0);return Yi=Ts=null,Pe.H=i,Pe.A=a,ct=n,Ye!==null?0:(xt=null,Qe=0,uu(),Ot)}function Wy(){for(;Ye!==null&&!pM();)mx(Ye)}function mx(t){var e=Vv(t.alternate,t,sa);t.memoizedProps=t.pendingProps,e===null?xu(t):Ye=e}function cg(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=ng(n,e,e.pendingProps,e.type,void 0,Qe);break;case 11:e=ng(n,e,e.pendingProps,e.type.render,e.ref,Qe);break;case 5:op(e);default:kv(n,e),e=Ye=k_(e,sa),e=Vv(n,e,sa)}t.memoizedProps=t.pendingProps,e===null?xu(t):Ye=e}function nr(t,e,n,i){Yi=Ts=null,op(e),lr=null,Al=0;var a=e.return;try{if(Uy(t,a,e,n,Qe)){Ot=1,Dc(t,$n(n,t.current)),Ye=null;return}}catch(s){if(a!==null)throw Ye=a,s;Ot=1,Dc(t,$n(n,t.current)),Ye=null;return}e.flags&32768?(tt||i===1?t=!0:Lr||Qe&536870912?t=!1:(Ta=t=!0,(i===2||i===9||i===3||i===6)&&(i=Xn.current,i!==null&&i.tag===13&&(i.flags|=16384))),gx(e,t)):xu(e)}function xu(t){var e=t;do{if(e.flags&32768){gx(e,Ta);return}t=e.return;var n=Iy(e.alternate,e,sa);if(n!==null){Ye=n;return}if(e=e.sibling,e!==null){Ye=e;return}Ye=e=t}while(e!==null);Ot===0&&(Ot=5)}function gx(t,e){do{var n=Fy(t.alternate,t);if(n!==null){n.flags&=32767,Ye=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Ye=t;return}Ye=t=n}while(t!==null);Ot=6,Ye=null}function ug(t,e,n,i,a,s,r,l,o){t.cancelPendingCommit=null;do Su();while(qt!==0);if(ct&6)throw Error(te(327));if(e!==null){if(e===t.current)throw Error(te(177));if(s=e.lanes|e.childLanes,s|=Yh,bM(t,n,s,r,l,o),t===xt&&(Ye=xt=null,Qe=0),xr=e,Pa=t,Ji=n,Ad=s,Rd=a,ox=i,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Zy(xc,function(){return Mx(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=Pe.T,Pe.T=null,a=ut.p,ut.p=2,r=ct,ct|=4;try{By(t,e,n)}finally{ct=r,ut.p=a,Pe.T=i}}qt=1,_x(),vx(),xx()}}function _x(){if(qt===1){qt=0;var t=Pa,e=xr,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=Pe.T,Pe.T=null;var i=ut.p;ut.p=2;var a=ct;ct|=4;try{ex(e,t);var s=Ld,r=P_(t.containerInfo),l=s.focusedElem,o=s.selectionRange;if(r!==l&&l&&l.ownerDocument&&O_(l.ownerDocument.documentElement,l)){if(o!==null&&qh(l)){var c=o.start,d=o.end;if(d===void 0&&(d=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(d,l.value.length);else{var p=l.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var h=f.getSelection(),x=l.textContent.length,M=Math.min(o.start,x),g=o.end===void 0?M:Math.min(o.end,x);!h.extend&&M>g&&(r=g,g=M,M=r);var u=Lm(l,M),m=Lm(l,g);if(u&&m&&(h.rangeCount!==1||h.anchorNode!==u.node||h.anchorOffset!==u.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var S=p.createRange();S.setStart(u.node,u.offset),h.removeAllRanges(),M>g?(h.addRange(S),h.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),h.addRange(S))}}}}for(p=[],h=l;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}kc=!!Nd,Ld=Nd=null}finally{ct=a,ut.p=i,Pe.T=n}}t.current=e,qt=2}}function vx(){if(qt===2){qt=0;var t=Pa,e=xr,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=Pe.T,Pe.T=null;var i=ut.p;ut.p=2;var a=ct;ct|=4;try{Zv(t,e.alternate,e)}finally{ct=a,ut.p=i,Pe.T=n}}qt=3}}function xx(){if(qt===4||qt===3){qt=0,mM();var t=Pa,e=xr,n=Ji,i=ox;e.subtreeFlags&10256||e.flags&10256?qt=5:(qt=0,xr=Pa=null,Sx(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(Oa=null),Hh(n),e=e.stateNode,Hn&&typeof Hn.onCommitFiberRoot=="function")try{Hn.onCommitFiberRoot(zl,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Pe.T,a=ut.p,ut.p=2,Pe.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var l=i[r];s(l.value,{componentStack:l.stack})}}finally{Pe.T=e,ut.p=a}}Ji&3&&Su(),Ni(t),a=t.pendingLanes,n&261930&&a&42?t===Cd?_l++:(_l=0,Cd=t):_l=0,ql(0)}}function Sx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Xl(e)))}function Su(){return _x(),vx(),xx(),Mx()}function Mx(){if(qt!==5)return!1;var t=Pa,e=Ad;Ad=0;var n=Hh(Ji),i=Pe.T,a=ut.p;try{ut.p=32>n?32:n,Pe.T=null,n=Rd,Rd=null;var s=Pa,r=Ji;if(qt=0,xr=Pa=null,Ji=0,ct&6)throw Error(te(331));var l=ct;if(ct|=4,sx(s.current),nx(s,s.current,r,n),ct=l,ql(0,!1),Hn&&typeof Hn.onPostCommitFiberRoot=="function")try{Hn.onPostCommitFiberRoot(zl,s)}catch{}return!0}finally{ut.p=a,Pe.T=i,Sx(t,e)}}function fg(t,e,n){e=$n(n,e),e=Md(t.stateNode,e,2),t=Ua(t,e,2),t!==null&&(Gl(t,2),Ni(t))}function mt(t,e,n){if(t.tag===3)fg(t,t,n);else for(;e!==null;){if(e.tag===3){fg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Oa===null||!Oa.has(i))){t=$n(n,t),n=Iv(2),i=Ua(e,n,2),i!==null&&(Fv(n,i,e,t),Gl(i,2),Ni(i));break}}e=e.return}}function nf(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Gy;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(Mp=!0,a.add(n),t=jy.bind(null,t,e,n),e.then(t,t))}function jy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,xt===t&&(Qe&n)===n&&(Ot===4||Ot===3&&(Qe&62914560)===Qe&&300>zn()-_u?!(ct&2)&&Sr(t,0):yp|=n,vr===Qe&&(vr=0)),Ni(t)}function yx(t,e){e===0&&(e=h_()),t=bs(t,e),t!==null&&(Gl(t,e),Ni(t))}function qy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),yx(t,n)}function Yy(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(te(314))}i!==null&&i.delete(e),yx(t,n)}function Zy(t,e){return Bh(t,e)}var Ic=null,Xs=null,wd=!1,Fc=!1,af=!1,Ra=0;function Ni(t){t!==Xs&&t.next===null&&(Xs===null?Ic=Xs=t:Xs=Xs.next=t),Fc=!0,wd||(wd=!0,Qy())}function ql(t,e){if(!af&&Fc){af=!0;do for(var n=!1,i=Ic;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,l=i.pingedLanes;s=(1<<31-Gn(42|t)+1)-1,s&=a&~(r&~l),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,dg(i,s))}else s=Qe,s=ru(i,i===xt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Hl(i,s)||(n=!0,dg(i,s));i=i.next}while(n);af=!1}}function Ky(){Ex()}function Ex(){Fc=wd=!1;var t=0;Ra!==0&&lE()&&(t=Ra);for(var e=zn(),n=null,i=Ic;i!==null;){var a=i.next,s=bx(i,e);s===0?(i.next=null,n===null?Ic=a:n.next=a,a===null&&(Xs=n)):(n=i,(t!==0||s&3)&&(Fc=!0)),i=a}qt!==0&&qt!==5||ql(t),Ra!==0&&(Ra=0)}function bx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Gn(s),l=1<<r,o=a[r];o===-1?(!(l&n)||l&i)&&(a[r]=EM(l,e)):o<=e&&(t.expiredLanes|=l),s&=~l}if(e=xt,n=Qe,n=ru(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(pt===2||pt===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Nu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||Hl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Nu(i),Hh(n)){case 2:case 8:n=f_;break;case 32:n=xc;break;case 268435456:n=d_;break;default:n=xc}return i=Tx.bind(null,t),n=Bh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Nu(i),t.callbackPriority=2,t.callbackNode=null,2}function Tx(t,e){if(qt!==0&&qt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Su()&&t.callbackNode!==n)return null;var i=Qe;return i=ru(t,t===xt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(ux(t,i,e),bx(t,zn()),t.callbackNode!=null&&t.callbackNode===n?Tx.bind(null,t):null)}function dg(t,e){if(Su())return null;ux(t,e,!0)}function Qy(){cE(function(){ct&6?Bh(u_,Ky):Ex()})}function bp(){if(Ra===0){var t=mr;t===0&&(t=so,so<<=1,!(so&261888)&&(so=256)),Ra=t}return Ra}function hg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zo(""+t)}function pg(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function Jy(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=hg((a[Nn]||null).action),r=i.submitter;r&&(e=(e=r[Nn]||null)?hg(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var l=new lu("action","action",null,i,a);t.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ra!==0){var o=r?pg(a,r):new FormData(a);xd(n,{pending:!0,data:o,method:a.method,action:s},null,o)}}else typeof s=="function"&&(l.preventDefault(),o=r?pg(a,r):new FormData(a),xd(n,{pending:!0,data:o,method:a.method,action:s},s,o))},currentTarget:a}]})}}for(var sf=0;sf<ld.length;sf++){var rf=ld[sf],$y=rf.toLowerCase(),eE=rf[0].toUpperCase()+rf.slice(1);gi($y,"on"+eE)}gi(F_,"onAnimationEnd");gi(B_,"onAnimationIteration");gi(z_,"onAnimationStart");gi("dblclick","onDoubleClick");gi("focusin","onFocus");gi("focusout","onBlur");gi(gy,"onTransitionRun");gi(_y,"onTransitionStart");gi(vy,"onTransitionCancel");gi(H_,"onTransitionEnd");hr("onMouseEnter",["mouseout","mouseover"]);hr("onMouseLeave",["mouseout","mouseover"]);hr("onPointerEnter",["pointerout","pointerover"]);hr("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl));function Ax(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var l=i[r],o=l.instance,c=l.currentTarget;if(l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(d){Mc(d)}a.currentTarget=null,s=o}else for(r=0;r<i.length;r++){if(l=i[r],o=l.instance,c=l.currentTarget,l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=c;try{s(a)}catch(d){Mc(d)}a.currentTarget=null,s=o}}}}function qe(t,e){var n=e[$f];n===void 0&&(n=e[$f]=new Set);var i=t+"__bubble";n.has(i)||(Rx(e,t,2,!1),n.add(i))}function lf(t,e,n){var i=0;e&&(i|=4),Rx(n,t,i,e)}var go="_reactListening"+Math.random().toString(36).slice(2);function Tp(t){if(!t[go]){t[go]=!0,v_.forEach(function(n){n!=="selectionchange"&&(tE.has(n)||lf(n,!1,t),lf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[go]||(e[go]=!0,lf("selectionchange",!1,e))}}function Rx(t,e,n,i){switch(Hx(e)){case 2:var a=wE;break;case 8:a=DE;break;default:a=wp}n=a.bind(null,e,n,t),a=void 0,!ad||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function of(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var l=i.stateNode.containerInfo;if(l===a)break;if(r===4)for(r=i.return;r!==null;){var o=r.tag;if((o===3||o===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;l!==null;){if(r=qs(l),r===null)return;if(o=r.tag,o===5||o===6||o===26||o===27){i=s=r;continue e}l=l.parentNode}}i=i.return}A_(function(){var c=s,d=kh(n),p=[];e:{var f=G_.get(t);if(f!==void 0){var h=lu,x=t;switch(t){case"keypress":if(Qo(n)===0)break e;case"keydown":case"keyup":h=YM;break;case"focusin":x="focus",h=Iu;break;case"focusout":x="blur",h=Iu;break;case"beforeblur":case"afterblur":h=Iu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=IM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=QM;break;case F_:case B_:case z_:h=zM;break;case H_:h=$M;break;case"scroll":case"scrollend":h=OM;break;case"wheel":h=ty;break;case"copy":case"cut":case"paste":h=GM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=bm;break;case"toggle":case"beforetoggle":h=iy}var M=(e&4)!==0,g=!M&&(t==="scroll"||t==="scrollend"),u=M?f!==null?f+"Capture":null:f;M=[];for(var m=c,S;m!==null;){var y=m;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||u===null||(y=Ml(m,u),y!=null&&M.push(Dl(m,y,S))),g)break;m=m.return}0<M.length&&(f=new h(f,x,null,n,d),p.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==id&&(x=n.relatedTarget||n.fromElement)&&(qs(x)||x[Cr]))break e;if((h||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?qs(x):null,x!==null&&(g=Bl(x),M=x.tag,x!==g||M!==5&&M!==27&&M!==6)&&(x=null)):(h=null,x=c),h!==x)){if(M=ym,y="onMouseLeave",u="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(M=bm,y="onPointerLeave",u="onPointerEnter",m="pointer"),g=h==null?f:el(h),S=x==null?f:el(x),f=new M(y,m+"leave",h,n,d),f.target=g,f.relatedTarget=S,y=null,qs(d)===c&&(M=new M(u,m+"enter",x,n,d),M.target=S,M.relatedTarget=g,y=M),g=y,h&&x)t:{for(M=nE,u=h,m=x,S=0,y=u;y;y=M(y))S++;y=0;for(var R=m;R;R=M(R))y++;for(;0<S-y;)u=M(u),S--;for(;0<y-S;)m=M(m),y--;for(;S--;){if(u===m||m!==null&&u===m.alternate){M=u;break t}u=M(u),m=M(m)}M=null}else M=null;h!==null&&mg(p,f,h,M,!1),x!==null&&g!==null&&mg(p,g,x,M,!0)}}e:{if(f=c?el(c):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var A=Cm;else if(Rm(f))if(L_)A=hy;else{A=fy;var v=uy}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Vh(c.elementType)&&(A=Cm):A=dy;if(A&&(A=A(t,c))){N_(p,A,n,d);break e}v&&v(t,f,c),t==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&nd(f,"number",f.value)}switch(v=c?el(c):window,t){case"focusin":(Rm(v)||v.contentEditable==="true")&&(Ks=v,sd=c,ol=null);break;case"focusout":ol=sd=Ks=null;break;case"mousedown":rd=!0;break;case"contextmenu":case"mouseup":case"dragend":rd=!1,Um(p,n,d);break;case"selectionchange":if(my)break;case"keydown":case"keyup":Um(p,n,d)}var E;if(jh)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Zs?w_(t,n)&&(N="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(C_&&n.locale!=="ko"&&(Zs||N!=="onCompositionStart"?N==="onCompositionEnd"&&Zs&&(E=R_()):(ba=d,Xh="value"in ba?ba.value:ba.textContent,Zs=!0)),v=Bc(c,N),0<v.length&&(N=new Em(N,t,null,n,d),p.push({event:N,listeners:v}),E?N.data=E:(E=D_(n),E!==null&&(N.data=E)))),(E=sy?ry(t,n):ly(t,n))&&(N=Bc(c,"onBeforeInput"),0<N.length&&(v=new Em("onBeforeInput","beforeinput",null,n,d),p.push({event:v,listeners:N}),v.data=E)),Jy(p,t,c,n,d)}Ax(p,e)})}function Dl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Bc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Ml(t,n),a!=null&&i.unshift(Dl(t,a,s)),a=Ml(t,e),a!=null&&i.push(Dl(t,a,s))),t.tag===3)return i;t=t.return}return[]}function nE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function mg(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var l=n,o=l.alternate,c=l.stateNode;if(l=l.tag,o!==null&&o===i)break;l!==5&&l!==26&&l!==27||c===null||(o=c,a?(c=Ml(n,s),c!=null&&r.unshift(Dl(n,c,o))):a||(c=Ml(n,s),c!=null&&r.push(Dl(n,c,o)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var iE=/\r\n?/g,aE=/\u0000|\uFFFD/g;function gg(t){return(typeof t=="string"?t:""+t).replace(iE,`
`).replace(aE,"")}function Cx(t,e){return e=gg(e),gg(t)===e}function gt(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||pr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&pr(t,""+i);break;case"className":oo(t,"class",i);break;case"tabIndex":oo(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":oo(t,n,i);break;case"style":T_(t,i,s);break;case"data":if(e!=="object"){oo(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Zo(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&gt(t,e,"name",a.name,a,null),gt(t,e,"formEncType",a.formEncType,a,null),gt(t,e,"formMethod",a.formMethod,a,null),gt(t,e,"formTarget",a.formTarget,a,null)):(gt(t,e,"encType",a.encType,a,null),gt(t,e,"method",a.method,a,null),gt(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Zo(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=qi);break;case"onScroll":i!=null&&qe("scroll",t);break;case"onScrollEnd":i!=null&&qe("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(te(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(te(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=Zo(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":qe("beforetoggle",t),qe("toggle",t),Yo(t,"popover",i);break;case"xlinkActuate":Ui(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ui(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ui(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ui(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ui(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ui(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ui(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Yo(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=LM.get(n)||n,Yo(t,n,i))}}function Dd(t,e,n,i,a,s){switch(n){case"style":T_(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(te(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(te(60));t.innerHTML=n}}break;case"children":typeof i=="string"?pr(t,i):(typeof i=="number"||typeof i=="bigint")&&pr(t,""+i);break;case"onScroll":i!=null&&qe("scroll",t);break;case"onScrollEnd":i!=null&&qe("scrollend",t);break;case"onClick":i!=null&&(t.onclick=qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!x_.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[Nn]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):Yo(t,n,i)}}}function fn(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":qe("error",t),qe("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:gt(t,e,s,r,n,null)}}a&&gt(t,e,"srcSet",n.srcSet,n,null),i&&gt(t,e,"src",n.src,n,null);return;case"input":qe("invalid",t);var l=s=r=a=null,o=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var d=n[i];if(d!=null)switch(i){case"name":a=d;break;case"type":r=d;break;case"checked":o=d;break;case"defaultChecked":c=d;break;case"value":s=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(te(137,e));break;default:gt(t,e,i,d,n,null)}}y_(t,s,l,o,c,r,a,!1);return;case"select":qe("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":s=l;break;case"defaultValue":r=l;break;case"multiple":i=l;default:gt(t,e,a,l,n,null)}e=s,n=r,t.multiple=!!i,e!=null?ar(t,!!i,e,!1):n!=null&&ar(t,!!i,n,!0);return;case"textarea":qe("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":a=l;break;case"children":s=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(te(91));break;default:gt(t,e,r,l,n,null)}b_(t,i,a,s);return;case"option":for(o in n)if(n.hasOwnProperty(o)&&(i=n[o],i!=null))switch(o){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:gt(t,e,o,i,n,null)}return;case"dialog":qe("beforetoggle",t),qe("toggle",t),qe("cancel",t),qe("close",t);break;case"iframe":case"object":qe("load",t);break;case"video":case"audio":for(i=0;i<wl.length;i++)qe(wl[i],t);break;case"image":qe("error",t),qe("load",t);break;case"details":qe("toggle",t);break;case"embed":case"source":case"link":qe("error",t),qe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:gt(t,e,c,i,n,null)}return;default:if(Vh(e)){for(d in n)n.hasOwnProperty(d)&&(i=n[d],i!==void 0&&Dd(t,e,d,i,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null&&gt(t,e,l,i,n,null))}function sE(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,l=null,o=null,c=null,d=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":o=p;default:i.hasOwnProperty(h)||gt(t,e,h,null,i,p)}}for(var f in i){var h=i[f];if(p=n[f],i.hasOwnProperty(f)&&(h!=null||p!=null))switch(f){case"type":s=h;break;case"name":a=h;break;case"checked":c=h;break;case"defaultChecked":d=h;break;case"value":r=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(te(137,e));break;default:h!==p&&gt(t,e,f,h,i,p)}}td(t,r,l,o,c,d,s,a);return;case"select":h=r=l=f=null;for(s in n)if(o=n[s],n.hasOwnProperty(s)&&o!=null)switch(s){case"value":break;case"multiple":h=o;default:i.hasOwnProperty(s)||gt(t,e,s,null,i,o)}for(a in i)if(s=i[a],o=n[a],i.hasOwnProperty(a)&&(s!=null||o!=null))switch(a){case"value":f=s;break;case"defaultValue":l=s;break;case"multiple":r=s;default:s!==o&&gt(t,e,a,s,i,o)}e=l,n=r,i=h,f!=null?ar(t,!!n,f,!1):!!i!=!!n&&(e!=null?ar(t,!!n,e,!0):ar(t,!!n,n?[]:"",!1));return;case"textarea":h=f=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:gt(t,e,l,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":f=a;break;case"defaultValue":h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(te(91));break;default:a!==s&&gt(t,e,r,a,i,s)}E_(t,f,h);return;case"option":for(var x in n)if(f=n[x],n.hasOwnProperty(x)&&f!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:gt(t,e,x,null,i,f)}for(o in i)if(f=i[o],h=n[o],i.hasOwnProperty(o)&&f!==h&&(f!=null||h!=null))switch(o){case"selected":t.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:gt(t,e,o,f,i,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)f=n[M],n.hasOwnProperty(M)&&f!=null&&!i.hasOwnProperty(M)&&gt(t,e,M,null,i,f);for(c in i)if(f=i[c],h=n[c],i.hasOwnProperty(c)&&f!==h&&(f!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(te(137,e));break;default:gt(t,e,c,f,i,h)}return;default:if(Vh(e)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&Dd(t,e,g,void 0,i,f);for(d in i)f=i[d],h=n[d],!i.hasOwnProperty(d)||f===h||f===void 0&&h===void 0||Dd(t,e,d,f,i,h);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&gt(t,e,u,null,i,f);for(p in i)f=i[p],h=n[p],!i.hasOwnProperty(p)||f===h||f==null&&h==null||gt(t,e,p,f,i,h)}function _g(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,l=a.duration;if(s&&l&&_g(r)){for(r=0,l=a.responseEnd,i+=1;i<n.length;i++){var o=n[i],c=o.startTime;if(c>l)break;var d=o.transferSize,p=o.initiatorType;d&&_g(p)&&(o=o.responseEnd,r+=d*(o<l?1:(l-c)/(o-c)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Nd=null,Ld=null;function zc(t){return t.nodeType===9?t:t.ownerDocument}function vg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Ud(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var cf=null;function lE(){var t=window.event;return t&&t.type==="popstate"?t===cf?!1:(cf=t,!0):(cf=null,!1)}var Dx=typeof setTimeout=="function"?setTimeout:void 0,oE=typeof clearTimeout=="function"?clearTimeout:void 0,xg=typeof Promise=="function"?Promise:void 0,cE=typeof queueMicrotask=="function"?queueMicrotask:typeof xg<"u"?function(t){return xg.resolve(null).then(t).catch(uE)}:Dx;function uE(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function Sg(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),yr(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")vl(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,vl(n);for(var s=n.firstChild;s;){var r=s.nextSibling,l=s.nodeName;s[Vl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&vl(t.ownerDocument.body);n=a}while(n);yr(e)}function Mg(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function Od(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Od(n),Gh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function fE(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Vl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=ii(t.nextSibling),t===null)break}return null}function dE(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ii(t.nextSibling),t===null))return null;return t}function Nx(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ii(t.nextSibling),t===null))return null;return t}function Pd(t){return t.data==="$?"||t.data==="$~"}function Id(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function hE(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Fd=null;function yg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return ii(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Eg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Lx(t,e,n){switch(e=zc(n),t){case"html":if(t=e.documentElement,!t)throw Error(te(452));return t;case"head":if(t=e.head,!t)throw Error(te(453));return t;case"body":if(t=e.body,!t)throw Error(te(454));return t;default:throw Error(te(451))}}function vl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Gh(t)}var ai=new Map,bg=new Set;function Hc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ra=ut.d;ut.d={f:pE,r:mE,D:gE,C:_E,L:vE,m:xE,X:ME,S:SE,M:yE};function pE(){var t=ra.f(),e=vu();return t||e}function mE(t){var e=wr(t);e!==null&&e.tag===5&&e.type==="form"?Tv(e):ra.r(t)}var Ur=typeof document>"u"?null:document;function Ux(t,e,n){var i=Ur;if(i&&typeof e=="string"&&e){var a=Jn(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),bg.has(a)||(bg.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),fn(e,"link",t),tn(e),i.head.appendChild(e)))}}function gE(t){ra.D(t),Ux("dns-prefetch",t,null)}function _E(t,e){ra.C(t,e),Ux("preconnect",t,e)}function vE(t,e,n){ra.L(t,e,n);var i=Ur;if(i&&t&&e){var a='link[rel="preload"][as="'+Jn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Jn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Jn(n.imageSizes)+'"]')):a+='[href="'+Jn(t)+'"]';var s=a;switch(e){case"style":s=Mr(t);break;case"script":s=Or(t)}ai.has(s)||(t=At({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),ai.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector(Yl(s))||e==="script"&&i.querySelector(Zl(s))||(e=i.createElement("link"),fn(e,"link",t),tn(e),i.head.appendChild(e)))}}function xE(t,e){ra.m(t,e);var n=Ur;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+Jn(i)+'"][href="'+Jn(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Or(t)}if(!ai.has(s)&&(t=At({rel:"modulepreload",href:t},e),ai.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Zl(s)))return}i=n.createElement("link"),fn(i,"link",t),tn(i),n.head.appendChild(i)}}}function SE(t,e,n){ra.S(t,e,n);var i=Ur;if(i&&t){var a=ir(i).hoistableStyles,s=Mr(t);e=e||"default";var r=a.get(s);if(!r){var l={loading:0,preload:null};if(r=i.querySelector(Yl(s)))l.loading=5;else{t=At({rel:"stylesheet",href:t,"data-precedence":e},n),(n=ai.get(s))&&Ap(t,n);var o=r=i.createElement("link");tn(o),fn(o,"link",t),o._p=new Promise(function(c,d){o.onload=c,o.onerror=d}),o.addEventListener("load",function(){l.loading|=1}),o.addEventListener("error",function(){l.loading|=2}),l.loading|=4,sc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:l},a.set(s,r)}}}function ME(t,e){ra.X(t,e);var n=Ur;if(n&&t){var i=ir(n).hoistableScripts,a=Or(t),s=i.get(a);s||(s=n.querySelector(Zl(a)),s||(t=At({src:t,async:!0},e),(e=ai.get(a))&&Rp(t,e),s=n.createElement("script"),tn(s),fn(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function yE(t,e){ra.M(t,e);var n=Ur;if(n&&t){var i=ir(n).hoistableScripts,a=Or(t),s=i.get(a);s||(s=n.querySelector(Zl(a)),s||(t=At({src:t,async:!0,type:"module"},e),(e=ai.get(a))&&Rp(t,e),s=n.createElement("script"),tn(s),fn(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function Tg(t,e,n,i){var a=(a=Da.current)?Hc(a):null;if(!a)throw Error(te(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Mr(n.href),n=ir(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Mr(n.href);var s=ir(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector(Yl(t)))&&!s._p&&(r.instance=s,r.state.loading=5),ai.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ai.set(t,n),s||EE(a,t,n,r.state))),e&&i===null)throw Error(te(528,""));return r}if(e&&i!==null)throw Error(te(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Or(n),n=ir(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(te(444,t))}}function Mr(t){return'href="'+Jn(t)+'"'}function Yl(t){return'link[rel="stylesheet"]['+t+"]"}function Ox(t){return At({},t,{"data-precedence":t.precedence,precedence:null})}function EE(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),fn(e,"link",n),tn(e),t.head.appendChild(e))}function Or(t){return'[src="'+Jn(t)+'"]'}function Zl(t){return"script[async]"+t}function Ag(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Jn(n.href)+'"]');if(i)return e.instance=i,tn(i),i;var a=At({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),tn(i),fn(i,"style",a),sc(i,n.precedence,t),e.instance=i;case"stylesheet":a=Mr(n.href);var s=t.querySelector(Yl(a));if(s)return e.state.loading|=4,e.instance=s,tn(s),s;i=Ox(n),(a=ai.get(a))&&Ap(i,a),s=(t.ownerDocument||t).createElement("link"),tn(s);var r=s;return r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),fn(s,"link",i),e.state.loading|=4,sc(s,n.precedence,t),e.instance=s;case"script":return s=Or(n.src),(a=t.querySelector(Zl(s)))?(e.instance=a,tn(a),a):(i=n,(a=ai.get(s))&&(i=At({},n),Rp(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),tn(a),fn(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(te(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,sc(i,n.precedence,t));return e.instance}function sc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var l=i[r];if(l.dataset.precedence===e)s=l;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Ap(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Rp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var rc=null;function Rg(t,e,n){if(rc===null){var i=new Map,a=rc=new Map;a.set(n,i)}else a=rc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[Vl]||s[ln]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var l=i.get(r);l?l.push(s):i.set(r,[s])}}return i}function Cg(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function bE(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Px(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function TE(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Mr(i.href),s=e.querySelector(Yl(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Gc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,tn(s);return}s=e.ownerDocument||e,i=Ox(i),(a=ai.get(a))&&Ap(i,a),s=s.createElement("link"),tn(s);var r=s;r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),fn(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&!(n.state.loading&3)&&(t.count++,n=Gc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var uf=0;function AE(t,e){return t.stylesheets&&t.count===0&&lc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&uf===0&&(uf=62500*rE());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>uf?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Gc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)lc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Vc=null;function lc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vc=new Map,e.forEach(RE,t),Vc=null,Gc.call(t))}function RE(t,e){if(!(e.state.loading&4)){var n=Vc.get(t);if(n)var i=n.get(null);else{n=new Map,Vc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Gc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Nl={$$typeof:ji,Provider:null,Consumer:null,_currentValue:rs,_currentValue2:rs,_threadCount:0};function CE(t,e,n,i,a,s,r,l,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lu(0),this.hiddenUpdates=Lu(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Ix(t,e,n,i,a,s,r,l,o,c,d,p){return t=new CE(t,e,n,r,o,c,d,p,l),e=1,s===!0&&(e|=24),s=Fn(3,null,null,e),t.current=s,s.stateNode=t,e=$h(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},np(s),t}function Fx(t){return t?(t=$s,t):$s}function Bx(t,e,n,i,a,s){a=Fx(a),i.context===null?i.context=a:i.pendingContext=a,i=La(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Ua(t,i,e),n!==null&&(wn(n,t,e),ul(n,t,e))}function wg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Cp(t,e){wg(t,e),(t=t.alternate)&&wg(t,e)}function zx(t){if(t.tag===13||t.tag===31){var e=bs(t,67108864);e!==null&&wn(e,t,67108864),Cp(t,67108864)}}function Dg(t){if(t.tag===13||t.tag===31){var e=Vn();e=zh(e);var n=bs(t,e);n!==null&&wn(n,t,e),Cp(t,e)}}var kc=!0;function wE(t,e,n,i){var a=Pe.T;Pe.T=null;var s=ut.p;try{ut.p=2,wp(t,e,n,i)}finally{ut.p=s,Pe.T=a}}function DE(t,e,n,i){var a=Pe.T;Pe.T=null;var s=ut.p;try{ut.p=8,wp(t,e,n,i)}finally{ut.p=s,Pe.T=a}}function wp(t,e,n,i){if(kc){var a=Bd(i);if(a===null)of(t,e,i,Xc,n),Ng(t,i);else if(LE(a,t,e,n,i))i.stopPropagation();else if(Ng(t,i),e&4&&-1<NE.indexOf(t)){for(;a!==null;){var s=wr(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ns(s.pendingLanes);if(r!==0){var l=s;for(l.pendingLanes|=2,l.entangledLanes|=2;r;){var o=1<<31-Gn(r);l.entanglements[1]|=o,r&=~o}Ni(s),!(ct&6)&&(Uc=zn()+500,ql(0))}}break;case 31:case 13:l=bs(s,2),l!==null&&wn(l,s,2),vu(),Cp(s,2)}if(s=Bd(i),s===null&&of(t,e,i,Xc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else of(t,e,i,null,n)}}function Bd(t){return t=kh(t),Dp(t)}var Xc=null;function Dp(t){if(Xc=null,t=qs(t),t!==null){var e=Bl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=s_(e),t!==null)return t;t=null}else if(n===31){if(t=r_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Xc=t,null}function Hx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gM()){case u_:return 2;case f_:return 8;case xc:case _M:return 32;case d_:return 268435456;default:return 32}default:return 32}}var zd=!1,Ia=null,Fa=null,Ba=null,Ll=new Map,Ul=new Map,Ma=[],NE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ng(t,e){switch(t){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Fa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":Ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(e.pointerId)}}function Wr(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=wr(e),e!==null&&zx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function LE(t,e,n,i,a){switch(e){case"focusin":return Ia=Wr(Ia,t,e,n,i,a),!0;case"dragenter":return Fa=Wr(Fa,t,e,n,i,a),!0;case"mouseover":return Ba=Wr(Ba,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Ll.set(s,Wr(Ll.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Ul.set(s,Wr(Ul.get(s)||null,t,e,n,i,a)),!0}return!1}function Gx(t){var e=qs(t.target);if(e!==null){var n=Bl(e);if(n!==null){if(e=n.tag,e===13){if(e=s_(n),e!==null){t.blockedOn=e,mm(t.priority,function(){Dg(n)});return}}else if(e===31){if(e=r_(n),e!==null){t.blockedOn=e,mm(t.priority,function(){Dg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Bd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);id=i,n.target.dispatchEvent(i),id=null}else return e=wr(n),e!==null&&zx(e),t.blockedOn=n,!1;e.shift()}return!0}function Lg(t,e,n){oc(t)&&n.delete(e)}function UE(){zd=!1,Ia!==null&&oc(Ia)&&(Ia=null),Fa!==null&&oc(Fa)&&(Fa=null),Ba!==null&&oc(Ba)&&(Ba=null),Ll.forEach(Lg),Ul.forEach(Lg)}function _o(t,e){t.blockedOn===e&&(t.blockedOn=null,zd||(zd=!0,Yt.unstable_scheduleCallback(Yt.unstable_NormalPriority,UE)))}var vo=null;function Ug(t){vo!==t&&(vo=t,Yt.unstable_scheduleCallback(Yt.unstable_NormalPriority,function(){vo===t&&(vo=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(Dp(i||n)===null)continue;break}var s=wr(n);s!==null&&(t.splice(e,3),e-=3,xd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function yr(t){function e(o){return _o(o,t)}Ia!==null&&_o(Ia,t),Fa!==null&&_o(Fa,t),Ba!==null&&_o(Ba,t),Ll.forEach(e),Ul.forEach(e);for(var n=0;n<Ma.length;n++){var i=Ma[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Ma.length&&(n=Ma[0],n.blockedOn===null);)Gx(n),n.blockedOn===null&&Ma.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Nn]||null;if(typeof s=="function")r||Ug(n);else if(r){var l=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Nn]||null)l=r.formAction;else if(Dp(a)!==null)continue}else l=r.action;typeof l=="function"?n[i+1]=l:(n.splice(i,3),i-=3),Ug(n)}}}function Vx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Np(t){this._internalRoot=t}Mu.prototype.render=Np.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(te(409));var n=e.current,i=Vn();Bx(n,i,t,e,null,null)};Mu.prototype.unmount=Np.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Bx(t.current,2,null,t,null,null),vu(),e[Cr]=null}};function Mu(t){this._internalRoot=t}Mu.prototype.unstable_scheduleHydration=function(t){if(t){var e=__();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ma.length&&e!==0&&e<Ma[n].priority;n++);Ma.splice(n,0,t),n===0&&Gx(t)}};var Og=i_.version;if(Og!=="19.2.7")throw Error(te(527,Og,"19.2.7"));ut.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(te(188)):(t=Object.keys(t).join(","),Error(te(268,t)));return t=cM(e),t=t!==null?l_(t):null,t=t===null?null:t.stateNode,t};var OE={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:Pe,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xo.isDisabled&&xo.supportsFiber)try{zl=xo.inject(OE),Hn=xo}catch{}}au.createRoot=function(t,e){if(!a_(t))throw Error(te(299));var n=!1,i="",a=Uv,s=Ov,r=Pv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ix(t,1,!1,null,null,n,i,null,a,s,r,Vx),t[Cr]=e.current,Tp(t),new Np(e)};au.hydrateRoot=function(t,e,n){if(!a_(t))throw Error(te(299));var i=!1,a="",s=Uv,r=Ov,l=Pv,o=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(o=n.formState)),e=Ix(t,1,!0,e,n??null,i,a,o,s,r,l,Vx),e.context=Fx(null),n=e.current,i=Vn(),i=zh(i),a=La(i),a.callback=null,Ua(n,a,i),n=i,e.current.lanes=n,Gl(e,n),Ni(e),t[Cr]=e.current,Tp(t),new Mu(e)};au.version="19.2.7";function kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kx)}catch(t){console.error(t)}}kx(),Q0.exports=au;var PE=Q0.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="187",IE=0,Pg=1,FE=2,cc=1,BE=2,il=3,gs=0,Dn=1,Wi=2,ur=0,xl=1,Ig=2,Fg=3,Bg=4,Xx=5,ss=100,zE=101,HE=102,GE=103,VE=104,kE=200,Hd=201,XE=202,WE=203,Up=204,Wc=205,jE=206,qE=207,YE=208,ZE=209,KE=210,QE=211,JE=212,$E=213,eb=214,Gd=0,Vd=1,kd=2,Ol=3,Xd=4,Wd=5,jd=6,qd=7,Wx=0,tb=1,nb=2,$i=0,jx=1,qx=2,Yx=3,Zx=4,Kx=5,Qx=6,Jx=7,$x=300,Er=301,Pl=302,ff=303,df=304,Yd=1e3,Zi=1001,Zd=1002,un=1003,ib=1004,So=1005,Cn=1006,hf=1007,Ca=1008,ti=1009,eS=1010,tS=1011,Il=1012,Op=1013,Ci=1014,bi=1015,wi=1016,Pp=1017,Ip=1018,br=1020,nS=35902,iS=35899,aS=1021,sS=1022,Ti=1023,Xa=1026,wa=1027,rS=1028,Fp=1029,_s=1030,Bp=1031,zp=1033,uc=33776,fc=33777,dc=33778,hc=33779,Kd=35840,Qd=35841,Jd=35842,$d=35843,eh=36196,th=37492,nh=37496,ih=37488,ah=37489,jc=37490,sh=37491,rh=37808,lh=37809,oh=37810,ch=37811,uh=37812,fh=37813,dh=37814,hh=37815,ph=37816,mh=37817,gh=37818,_h=37819,vh=37820,xh=37821,Sh=36492,Mh=36494,yh=36495,Eh=36283,bh=36284,qc=36285,Th=36286,ab=3200,zg=0,sb=1,ya="",Yn="srgb",Yc="srgb-linear",Zc="linear",ht="srgb",pf=7680,rb=519,lb=512,ob=513,cb=514,lS=515,ub=516,fb=517,oS=518,cS=519,db=35044,Hg="300 es",di=2e3,Kc=2001;function hb(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Qc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function pb(){const t=Qc("canvas");return t.style.display="block",t}const Gg={};function Vg(...t){const e="THREE."+t.shift();console.log(e,...t)}function uS(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Oe(...t){t=uS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ot(...t){t=uS(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function pc(...t){const e=t.join(" ");e in Gg||(Gg[e]=!0,Oe(...t))}function mb(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const gb={[Gd]:Gd,[kd]:jd,[Xd]:Xd,[Ol]:Wd,[Vd]:Vd,[jd]:kd,[qd]:qd,[Wd]:Ol};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=Math.PI/180,Ah=180/Math.PI;function Kl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function et(t,e,n){return Math.max(e,Math.min(n,t))}function _b(t,e){return(t%e+e)%e}function gf(t,e,n){return(1-n)*t+n*e}function vb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Hp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xb(t,e){if(e.constructor===Float32Array)return t;const n=Hp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Sb(t,e){if(e.constructor===Float32Array)return t;const n=Hp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const jp=class jp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jp.prototype.isVector2=!0;let nt=jp;class Pr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,l){let o=i[a+0],c=i[a+1],d=i[a+2],p=i[a+3],f=s[r+0],h=s[r+1],x=s[r+2],M=s[r+3];if(p!==M||o!==f||c!==h||d!==x){let g=o*f+c*h+d*x+p*M;g<0&&(f=-f,h=-h,x=-x,M=-M,g=-g);let u=1-l;if(g<.9995){const m=Math.acos(g),S=Math.sin(m);u=Math.sin(u*m)/S,l=Math.sin(l*m)/S,o=o*u+f*l,c=c*u+h*l,d=d*u+x*l,p=p*u+M*l}else{o=o*u+f*l,c=c*u+h*l,d=d*u+x*l,p=p*u+M*l;const m=1/Math.sqrt(o*o+c*c+d*d+p*p);o*=m,c*=m,d*=m,p*=m}}e[n]=o,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,a,s,r){const l=i[a],o=i[a+1],c=i[a+2],d=i[a+3],p=s[r],f=s[r+1],h=s[r+2],x=s[r+3];return e[n]=l*x+d*p+o*h-c*f,e[n+1]=o*x+d*f+c*p-l*h,e[n+2]=c*x+d*h+l*f-o*p,e[n+3]=d*x-l*p-o*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(i/2),d=l(a/2),p=l(s/2),f=o(i/2),h=o(a/2),x=o(s/2);switch(r){case"XYZ":this._x=f*d*p+c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p-f*h*x;break;case"YXZ":this._x=f*d*p+c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p+f*h*x;break;case"ZXY":this._x=f*d*p-c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p-f*h*x;break;case"ZYX":this._x=f*d*p-c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p+f*h*x;break;case"YZX":this._x=f*d*p+c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p-f*h*x;break;case"XZY":this._x=f*d*p-c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p+f*h*x;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],l=n[5],o=n[9],c=n[2],d=n[6],p=n[10],f=i+l+p;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-o)*h,this._y=(s-c)*h,this._z=(r-a)*h}else if(i>l&&i>p){const h=2*Math.sqrt(1+i-l-p);this._w=(d-o)/h,this._x=.25*h,this._y=(a+r)/h,this._z=(s+c)/h}else if(l>p){const h=2*Math.sqrt(1+l-i-p);this._w=(s-c)/h,this._x=(a+r)/h,this._y=.25*h,this._z=(o+d)/h}else{const h=2*Math.sqrt(1+p-i-l);this._w=(r-a)/h,this._x=(s+c)/h,this._y=(o+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,l=n._x,o=n._y,c=n._z,d=n._w;return this._x=i*d+r*l+a*c-s*o,this._y=a*d+r*o+s*l-i*c,this._z=s*d+r*c+i*o-a*l,this._w=r*d-i*l-a*o-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,s=-s,r=-r,l=-l);let o=1-n;if(l<.9995){const c=Math.acos(l),d=Math.sin(c);o=Math.sin(o*c)/d,n=Math.sin(n*c)/d,this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qp=class qp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(kg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(kg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*a-l*i),d=2*(l*n-s*a),p=2*(s*i-r*n);return this.x=n+o*c+r*p-l*d,this.y=i+o*d+l*c-s*p,this.z=a+o*p+s*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,l=n.y,o=n.z;return this.x=a*o-s*l,this.y=s*r-i*o,this.z=i*l-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qp.prototype.isVector3=!0;let X=qp;const _f=new X,kg=new Pr,Yp=class Yp{constructor(e,n,i,a,s,r,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c)}set(e,n,i,a,s,r,l,o,c){const d=this.elements;return d[0]=e,d[1]=a,d[2]=l,d[3]=n,d[4]=s,d[5]=o,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[3],o=i[6],c=i[1],d=i[4],p=i[7],f=i[2],h=i[5],x=i[8],M=a[0],g=a[3],u=a[6],m=a[1],S=a[4],y=a[7],R=a[2],A=a[5],v=a[8];return s[0]=r*M+l*m+o*R,s[3]=r*g+l*S+o*A,s[6]=r*u+l*y+o*v,s[1]=c*M+d*m+p*R,s[4]=c*g+d*S+p*A,s[7]=c*u+d*y+p*v,s[2]=f*M+h*m+x*R,s[5]=f*g+h*S+x*A,s[8]=f*u+h*y+x*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8];return n*r*d-n*l*c-i*s*d+i*l*o+a*s*c-a*r*o}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],p=d*r-l*c,f=l*o-d*s,h=c*s-r*o,x=n*p+i*f+a*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=p*M,e[1]=(a*c-d*i)*M,e[2]=(l*i-a*r)*M,e[3]=f*M,e[4]=(d*n-a*o)*M,e[5]=(a*s-l*n)*M,e[6]=h*M,e[7]=(i*o-c*n)*M,e[8]=(r*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,l){const o=Math.cos(s),c=Math.sin(s);return this.set(i*o,i*c,-i*(o*r+c*l)+r+e,-a*c,a*o,-a*(-c*r+o*l)+l+n,0,0,1),this}scale(e,n){return pc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vf.makeScale(e,n)),this}rotate(e){return pc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vf.makeRotation(-e)),this}translate(e,n){return pc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yp.prototype.isMatrix3=!0;let Be=Yp;const vf=new Be,Xg=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wg=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mb(){const t={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ht&&(a.r=ea(a.r),a.g=ea(a.g),a.b=ea(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ht&&(a.r=fr(a.r),a.g=fr(a.g),a.b=fr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ya?Zc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Yc]:{primaries:e,whitePoint:i,transfer:Zc,toXYZ:Xg,fromXYZ:Wg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Xg,fromXYZ:Wg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),t}const $e=Mb();function ea(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function fr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ws;class yb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=Qc("canvas")),ws.width=e.width,ws.height=e.height;const a=ws.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Qc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ea(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ea(n[i]/255)*255):n[i]=ea(n[i]);return{data:n,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Eb=0;class Gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=Kl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,l=a.length;r<l;r++)a[r].isDataTexture?s.push(xf(a[r].image)):s.push(xf(a[r]))}else s=xf(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function xf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?yb.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let bb=0;const Sf=new X;class Sn extends As{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=Zi,a=Zi,s=Cn,r=Ca,l=Ti,o=ti,c=Sn.DEFAULT_ANISOTROPY,d=ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Kl(),this.name="",this.source=new Gp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Oe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Oe(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yd:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Zd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yd:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Zd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=$x;Sn.DEFAULT_ANISOTROPY=1;const Zp=class Zp{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const o=e.elements,c=o[0],d=o[4],p=o[8],f=o[1],h=o[5],x=o[9],M=o[2],g=o[6],u=o[10];if(Math.abs(d-f)<.01&&Math.abs(p-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,y=(h+1)/2,R=(u+1)/2,A=(d+f)/4,v=(p+M)/4,E=(x+g)/4;return S>y&&S>R?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=A/i,s=v/i):y>R?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=A/a,s=E/a):R<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(R),i=v/s,a=E/s),this.set(i,a,s,n),this}let m=Math.sqrt((g-x)*(g-x)+(p-M)*(p-M)+(f-d)*(f-d));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(p-M)/m,this.z=(f-d)/m,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this.w=et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this.w=et(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zp.prototype.isVector4=!0;let Nt=Zp;class Tb extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Nt(0,0,e,n),this.scissorTest=!1,this.viewport=new Nt(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new Gp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Tb{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class fS extends Sn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=un,this.minFilter=un,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ab extends Sn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=un,this.minFilter=un,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nu=class nu{constructor(e,n,i,a,s,r,l,o,c,d,p,f,h,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,c,d,p,f,h,x,M,g)}set(e,n,i,a,s,r,l,o,c,d,p,f,h,x,M,g){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=a,u[1]=s,u[5]=r,u[9]=l,u[13]=o,u[2]=c,u[6]=d,u[10]=p,u[14]=f,u[3]=h,u[7]=x,u[11]=M,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),r=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(a),c=Math.sin(a),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=r*d,h=r*p,x=l*d,M=l*p;n[0]=o*d,n[4]=-o*p,n[8]=c,n[1]=h+x*c,n[5]=f-M*c,n[9]=-l*o,n[2]=M-f*c,n[6]=x+h*c,n[10]=r*o}else if(e.order==="YXZ"){const f=o*d,h=o*p,x=c*d,M=c*p;n[0]=f+M*l,n[4]=x*l-h,n[8]=r*c,n[1]=r*p,n[5]=r*d,n[9]=-l,n[2]=h*l-x,n[6]=M+f*l,n[10]=r*o}else if(e.order==="ZXY"){const f=o*d,h=o*p,x=c*d,M=c*p;n[0]=f-M*l,n[4]=-r*p,n[8]=x+h*l,n[1]=h+x*l,n[5]=r*d,n[9]=M-f*l,n[2]=-r*c,n[6]=l,n[10]=r*o}else if(e.order==="ZYX"){const f=r*d,h=r*p,x=l*d,M=l*p;n[0]=o*d,n[4]=x*c-h,n[8]=f*c+M,n[1]=o*p,n[5]=M*c+f,n[9]=h*c-x,n[2]=-c,n[6]=l*o,n[10]=r*o}else if(e.order==="YZX"){const f=r*o,h=r*c,x=l*o,M=l*c;n[0]=o*d,n[4]=M-f*p,n[8]=x*p+h,n[1]=p,n[5]=r*d,n[9]=-l*d,n[2]=-c*d,n[6]=h*p+x,n[10]=f-M*p}else if(e.order==="XZY"){const f=r*o,h=r*c,x=l*o,M=l*c;n[0]=o*d,n[4]=-p,n[8]=c*d,n[1]=f*p+M,n[5]=r*d,n[9]=h*p-x,n[2]=x*p-h,n[6]=l*d,n[10]=M*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rb,e,Cb)}lookAt(e,n,i){const a=this.elements;return Un.subVectors(e,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ua.crossVectors(i,Un),ua.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ua.crossVectors(i,Un)),ua.normalize(),Mo.crossVectors(Un,ua),a[0]=ua.x,a[4]=Mo.x,a[8]=Un.x,a[1]=ua.y,a[5]=Mo.y,a[9]=Un.y,a[2]=ua.z,a[6]=Mo.z,a[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[4],o=i[8],c=i[12],d=i[1],p=i[5],f=i[9],h=i[13],x=i[2],M=i[6],g=i[10],u=i[14],m=i[3],S=i[7],y=i[11],R=i[15],A=a[0],v=a[4],E=a[8],N=a[12],w=a[1],I=a[5],H=a[9],q=a[13],U=a[2],k=a[6],F=a[10],L=a[14],W=a[3],z=a[7],Y=a[11],ne=a[15];return s[0]=r*A+l*w+o*U+c*W,s[4]=r*v+l*I+o*k+c*z,s[8]=r*E+l*H+o*F+c*Y,s[12]=r*N+l*q+o*L+c*ne,s[1]=d*A+p*w+f*U+h*W,s[5]=d*v+p*I+f*k+h*z,s[9]=d*E+p*H+f*F+h*Y,s[13]=d*N+p*q+f*L+h*ne,s[2]=x*A+M*w+g*U+u*W,s[6]=x*v+M*I+g*k+u*z,s[10]=x*E+M*H+g*F+u*Y,s[14]=x*N+M*q+g*L+u*ne,s[3]=m*A+S*w+y*U+R*W,s[7]=m*v+S*I+y*k+R*z,s[11]=m*E+S*H+y*F+R*Y,s[15]=m*N+S*q+y*L+R*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],l=e[5],o=e[9],c=e[13],d=e[2],p=e[6],f=e[10],h=e[14],x=e[3],M=e[7],g=e[11],u=e[15],m=o*h-c*f,S=l*h-c*p,y=l*f-o*p,R=r*h-c*d,A=r*f-o*d,v=r*p-l*d;return n*(M*m-g*S+u*y)-i*(x*m-g*R+u*A)+a*(x*S-M*R+u*v)-s*(x*y-M*A+g*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],l=e[9],o=e[2],c=e[6],d=e[10];return n*(r*d-l*c)-i*(s*d-l*o)+a*(s*c-r*o)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],p=e[9],f=e[10],h=e[11],x=e[12],M=e[13],g=e[14],u=e[15],m=n*l-i*r,S=n*o-a*r,y=n*c-s*r,R=i*o-a*l,A=i*c-s*l,v=a*c-s*o,E=d*M-p*x,N=d*g-f*x,w=d*u-h*x,I=p*g-f*M,H=p*u-h*M,q=f*u-h*g,U=m*q-S*H+y*I+R*w-A*N+v*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/U;return e[0]=(l*q-o*H+c*I)*k,e[1]=(a*H-i*q-s*I)*k,e[2]=(M*v-g*A+u*R)*k,e[3]=(f*A-p*v-h*R)*k,e[4]=(o*w-r*q-c*N)*k,e[5]=(n*q-a*w+s*N)*k,e[6]=(g*y-x*v-u*S)*k,e[7]=(d*v-f*y+h*S)*k,e[8]=(r*H-l*w+c*E)*k,e[9]=(i*w-n*H-s*E)*k,e[10]=(x*A-M*y+u*m)*k,e[11]=(p*y-d*A-h*m)*k,e[12]=(l*N-r*I-o*E)*k,e[13]=(n*I-i*N+a*E)*k,e[14]=(M*S-x*R-g*m)*k,e[15]=(d*R-p*S+f*m)*k,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,l=e.y,o=e.z,c=s*r,d=s*l;return this.set(c*r+i,c*l-a*o,c*o+a*l,0,c*l+a*o,d*l+i,d*o-a*r,0,c*o-a*l,d*o+a*r,s*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,l=n._z,o=n._w,c=s+s,d=r+r,p=l+l,f=s*c,h=s*d,x=s*p,M=r*d,g=r*p,u=l*p,m=o*c,S=o*d,y=o*p,R=i.x,A=i.y,v=i.z;return a[0]=(1-(M+u))*R,a[1]=(h+y)*R,a[2]=(x-S)*R,a[3]=0,a[4]=(h-y)*A,a[5]=(1-(f+u))*A,a[6]=(g+m)*A,a[7]=0,a[8]=(x+S)*v,a[9]=(g-m)*v,a[10]=(1-(f+M))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=Ds.set(a[0],a[1],a[2]).length();const l=Ds.set(a[4],a[5],a[6]).length(),o=Ds.set(a[8],a[9],a[10]).length();s<0&&(r=-r),li.copy(this);const c=1/r,d=1/l,p=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,n.setFromRotationMatrix(li),i.x=r,i.y=l,i.z=o,this}makePerspective(e,n,i,a,s,r,l=di,o=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-a),f=(n+e)/(n-e),h=(i+a)/(i-a);let x,M;if(o)x=s/(r-s),M=r*s/(r-s);else if(l===di)x=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(l===Kc)x=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,a,s,r,l=di,o=!1){const c=this.elements,d=2/(n-e),p=2/(i-a),f=-(n+e)/(n-e),h=-(i+a)/(i-a);let x,M;if(o)x=1/(r-s),M=r/(r-s);else if(l===di)x=-2/(r-s),M=-(r+s)/(r-s);else if(l===Kc)x=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};nu.prototype.isMatrix4=!0;let Lt=nu;const Ds=new X,li=new Lt,Rb=new X(0,0,0),Cb=new X(1,1,1),ua=new X,Mo=new X,Un=new X,jg=new Lt,qg=new Pr;class vs{constructor(e=0,n=0,i=0,a=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],l=a[8],o=a[1],c=a[5],d=a[9],p=a[2],f=a[6],h=a[10];switch(n){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return jg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return qg.setFromEuler(this),this.setFromQuaternion(qg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";class dS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wb=0;const Yg=new X,Ns=new Pr,Fi=new Lt,yo=new X,jr=new X,Db=new X,Nb=new Pr,Zg=new X(1,0,0),Kg=new X(0,1,0),Qg=new X(0,0,1),Jg={type:"added"},Lb={type:"removed"},Ls={type:"childadded",child:null},Mf={type:"childremoved",child:null};class Mn extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=Kl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new X,n=new vs,i=new Pr,a=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Be}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Zg,e)}rotateY(e){return this.rotateOnAxis(Kg,e)}rotateZ(e){return this.rotateOnAxis(Qg,e)}translateOnAxis(e,n){return Yg.copy(e).applyQuaternion(this.quaternion),this.position.add(Yg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Zg,e)}translateY(e){return this.translateOnAxis(Kg,e)}translateZ(e){return this.translateOnAxis(Qg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?yo.copy(e):yo.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(jr,yo,this.up):Fi.lookAt(yo,jr,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),Ns.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Lb),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Db),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Nb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,d=o.length;c<d;c++){const p=o[c];s(e.shapes,p)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(e.materials,this.material[o]));a.material=l}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];a.animations.push(s(e.animations,o))}}if(n){const l=r(e.geometries),o=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),f=r(e.skeletons),h=r(e.animations),x=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(l){const o=[];for(const c in l){const d=l[c];delete d.metadata,o.push(d)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Mn.DEFAULT_UP=new X(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Eo extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ub={type:"move"};class yf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const l=this._targetRay,o=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const M of e.hand.values()){const g=n.getJointPose(M,i),u=this._getHandJoint(c,M);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&f>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ub)))}return l!==null&&(l.visible=a!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Eo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const hS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fa={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Ef(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class rt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=$e.workingColorSpace){return this.r=e,this.g=n,this.b=i,$e.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=$e.workingColorSpace){if(e=_b(e,1),n=et(n,0,1),i=et(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Ef(r,s,e+1/3),this.g=Ef(r,s,e),this.b=Ef(r,s,e-1/3)}return $e.colorSpaceToWorking(this,a),this}setStyle(e,n=Yn){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],l=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Oe("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yn){const i=hS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return $e.workingToColorSpace(mn.copy(this),e),Math.round(et(mn.r*255,0,255))*65536+Math.round(et(mn.g*255,0,255))*256+Math.round(et(mn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=$e.workingColorSpace){$e.workingToColorSpace(mn.copy(this),n);const i=mn.r,a=mn.g,s=mn.b,r=Math.max(i,a,s),l=Math.min(i,a,s);let o,c;const d=(l+r)/2;if(l===r)o=0,c=0;else{const p=r-l;switch(c=d<=.5?p/(r+l):p/(2-r-l),r){case i:o=(a-s)/p+(a<s?6:0);break;case a:o=(s-i)/p+2;break;case s:o=(i-a)/p+4;break}o/=6}return e.h=o,e.s=c,e.l=d,e}getRGB(e,n=$e.workingColorSpace){return $e.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Yn){$e.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,a=mn.b;return e!==Yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(fa),this.setHSL(fa.h+e,fa.s+n,fa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fa),e.getHSL(bo);const i=gf(fa.h,bo.h,n),a=gf(fa.s,bo.s,n),s=gf(fa.l,bo.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new rt;rt.NAMES=hS;let Ob=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const oi=new X,Bi=new X,bf=new X,zi=new X,Us=new X,Os=new X,$g=new X,Tf=new X,Af=new X,Rf=new X,Cf=new Nt,wf=new Nt,Df=new Nt;class fi{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),oi.subVectors(e,n),a.cross(oi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){oi.subVectors(a,n),Bi.subVectors(i,n),bf.subVectors(e,n);const r=oi.dot(oi),l=oi.dot(Bi),o=oi.dot(bf),c=Bi.dot(Bi),d=Bi.dot(bf),p=r*c-l*l;if(p===0)return s.set(0,0,0),null;const f=1/p,h=(c*o-l*d)*f,x=(r*d-l*o)*f;return s.set(1-h-x,x,h)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,n,i,a,s,r,l,o){return this.getBarycoord(e,n,i,a,zi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,zi.x),o.addScaledVector(r,zi.y),o.addScaledVector(l,zi.z),o)}static getInterpolatedAttribute(e,n,i,a,s,r){return Cf.setScalar(0),wf.setScalar(0),Df.setScalar(0),Cf.fromBufferAttribute(e,n),wf.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Cf,s.x),r.addScaledVector(wf,s.y),r.addScaledVector(Df,s.z),r}static isFrontFacing(e,n,i,a){return oi.subVectors(i,n),Bi.subVectors(e,n),oi.cross(Bi).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),oi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,l;Us.subVectors(a,i),Os.subVectors(s,i),Tf.subVectors(e,i);const o=Us.dot(Tf),c=Os.dot(Tf);if(o<=0&&c<=0)return n.copy(i);Af.subVectors(e,a);const d=Us.dot(Af),p=Os.dot(Af);if(d>=0&&p<=d)return n.copy(a);const f=o*p-d*c;if(f<=0&&o>=0&&d<=0&&o-d>0)return r=o/(o-d),n.copy(i).addScaledVector(Us,r);Rf.subVectors(e,s);const h=Us.dot(Rf),x=Os.dot(Rf);if(x>=0&&h<=x)return n.copy(s);const M=h*c-o*x;if(M<=0&&c>=0&&x<=0)return l=c/(c-x),n.copy(i).addScaledVector(Os,l);const g=d*x-h*p;if(g<=0&&p-d>=0&&h-x>=0)return $g.subVectors(s,a),l=(p-d)/(p-d+(h-x)),n.copy(a).addScaledVector($g,l);const u=1/(g+M+f);return r=M*u,l=f*u,n.copy(i).addScaledVector(Us,r).addScaledVector(Os,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ql{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=s.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,ci):ci.fromBufferAttribute(s,r),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),Ao.subVectors(this.max,qr),Ps.subVectors(e.a,qr),Is.subVectors(e.b,qr),Fs.subVectors(e.c,qr),da.subVectors(Is,Ps),ha.subVectors(Fs,Is),Qa.subVectors(Ps,Fs);let n=[0,-da.z,da.y,0,-ha.z,ha.y,0,-Qa.z,Qa.y,da.z,0,-da.x,ha.z,0,-ha.x,Qa.z,0,-Qa.x,-da.y,da.x,0,-ha.y,ha.x,0,-Qa.y,Qa.x,0];return!Nf(n,Ps,Is,Fs,Ao)||(n=[1,0,0,0,1,0,0,0,1],!Nf(n,Ps,Is,Fs,Ao))?!1:(Ro.crossVectors(da,ha),n=[Ro.x,Ro.y,Ro.z],Nf(n,Ps,Is,Fs,Ao))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new X,new X,new X,new X,new X,new X,new X,new X],ci=new X,To=new Ql,Ps=new X,Is=new X,Fs=new X,da=new X,ha=new X,Qa=new X,qr=new X,Ao=new X,Ro=new X,Ja=new X;function Nf(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){Ja.fromArray(t,s);const l=a.x*Math.abs(Ja.x)+a.y*Math.abs(Ja.y)+a.z*Math.abs(Ja.z),o=e.dot(Ja),c=n.dot(Ja),d=i.dot(Ja);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>l)return!1}return!0}const Ht=new X,Co=new nt;let Pb=0;class za extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=db,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Hp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Co.fromBufferAttribute(this,n),Co.applyMatrix3(e),this.setXY(n,Co.x,Co.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix3(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix4(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyNormalMatrix(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.transformDirection(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):xb(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Sb(e,this.array)}}class pS extends za{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class mS extends za{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class hi extends za{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Ib=new Ql,Yr=new X,Lf=new X;class Jl{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Ib.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);const n=Yr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Yr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Lf)),this.expandByPoint(Yr.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Fb=0;const jn=new Lt,Uf=new Mn,Bs=new X,On=new Ql,Zr=new Ql,$t=new X;class mi extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=Kl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hb(e)?mS:pS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return Uf.lookAt(e),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hi(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ql);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const l=n[s];Zr.setFromBufferAttribute(l),this.morphTargetsRelative?($t.addVectors(On.min,Zr.min),On.expandByPoint($t),$t.addVectors(On.max,Zr.max),On.expandByPoint($t)):(On.expandByPoint(Zr.min),On.expandByPoint(Zr.max))}On.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)$t.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared($t));if(n)for(let s=0,r=n.length;s<r;s++){const l=n[s],o=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)$t.fromBufferAttribute(l,c),o&&(Bs.fromBufferAttribute(e,c),$t.add(Bs)),a=Math.max(a,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new za(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const l=[],o=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new X,o[N]=new X;const d=new X,p=new X,f=new X,h=new nt,x=new nt,M=new nt,g=new X,u=new X;function m(N,w,I){c[N]=c[w]=c[I]=1,d.fromBufferAttribute(i,N),p.fromBufferAttribute(i,w),f.fromBufferAttribute(i,I),h.fromBufferAttribute(s,N),x.fromBufferAttribute(s,w),M.fromBufferAttribute(s,I),p.sub(d),f.sub(d),x.sub(h),M.sub(h);const H=1/(x.x*M.y-M.x*x.y);isFinite(H)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(f,-x.y).multiplyScalar(H),u.copy(f).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(H),l[N].add(g),l[w].add(g),l[I].add(g),o[N].add(u),o[w].add(u),o[I].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,w=S.length;N<w;++N){const I=S[N],H=I.start,q=I.count;for(let U=H,k=H+q;U<k;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new X,R=new X,A=new X,v=new X;function E(N){A.fromBufferAttribute(a,N),v.copy(A);const w=l[N];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),R.crossVectors(v,w);const H=R.dot(o[N])<0?-1:1;r.setXYZW(N,y.x,y.y,y.z,H)}for(let N=0,w=i.count;N<w;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new za(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const a=new X,s=new X,r=new X,l=new X,o=new X,c=new X,d=new X,p=new X;if(e)for(let f=0,h=e.count;f<h;f+=3){const x=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),l.add(d),o.add(d),c.add(d),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=n.count;f<h;f+=3)a.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)$t.fromBufferAttribute(e,n),$t.normalize(),e.setXYZ(n,$t.x,$t.y,$t.z)}toNonIndexed(){function e(l,o){const c=l.array,d=l.itemSize,p=l.normalized,f=new c.constructor(o.length*d);let h=0,x=0;for(let M=0,g=o.length;M<g;M++){l.isInterleavedBufferAttribute?h=o[M]*l.data.stride+l.offset:h=o[M]*d;for(let u=0;u<d;u++)f[x++]=c[h++]}return new za(f,d,p)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new mi,i=this.index.array,a=this.attributes;for(const l in a){const o=a[l],c=e(o,i);n.setAttribute(l,c)}const s=this.morphAttributes;for(const l in s){const o=[],c=s[l];for(let d=0,p=c.length;d<p;d++){const f=c[d],h=e(f,i);o.push(h)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const c=r[l];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const a={};let s=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],d=[];for(let p=0,f=c.length;p<f;p++){const h=c[p];d.push(h.toJSON(e.data))}d.length>0&&(a[o]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let f=0,h=p.length;f<h;f++)d.push(p[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Of=new X,Bb=new X,zb=new Be;class _a{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Of.subVectors(i,n).cross(Bb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(Of),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||zb.getNormalMatrix(e),a=this.coplanarPoint(Of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Hb=0;class Ir extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=Kl(),this.name="",this.type="Material",this.blending=xl,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Up,this.blendDst=Wc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pf,this.stencilZFail=pf,this.stencilZPass=pf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Oe(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Oe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const l in s){const o=s[l];delete o.metadata,r.push(o)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _a().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new X,Pf=new X,wo=new X,Do=new X;class Vp{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){Pf.copy(e).add(n).multiplyScalar(.5),wo.copy(n).sub(e).normalize(),Do.copy(this.origin).sub(Pf);const s=e.distanceTo(n)*.5,r=-this.direction.dot(wo),l=Do.dot(this.direction),o=-Do.dot(wo),c=Do.lengthSq(),d=Math.abs(1-r*r);let p,f,h,x;if(d>0)if(p=r*o-l,f=r*l-o,x=s*d,p>=0)if(f>=-x)if(f<=x){const M=1/d;p*=M,f*=M,h=p*(p+r*f+2*l)+f*(r*p+f+2*o)+c}else f=s,p=Math.max(0,-(r*f+l)),h=-p*p+f*(f+2*o)+c;else f=-s,p=Math.max(0,-(r*f+l)),h=-p*p+f*(f+2*o)+c;else f<=-x?(p=Math.max(0,-(-r*s+l)),f=p>0?-s:Math.min(Math.max(-s,-o),s),h=-p*p+f*(f+2*o)+c):f<=x?(p=0,f=Math.min(Math.max(-s,-o),s),h=f*(f+2*o)+c):(p=Math.max(0,-(r*s+l)),f=p>0?s:Math.min(Math.max(-s,-o),s),h=-p*p+f*(f+2*o)+c);else f=r>0?-s:s,p=Math.max(0,-(r*f+l)),h=-p*p+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Pf).addScaledVector(wo,f),h}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),a=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,l,o;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(l=(e.min.z-f.z)*p,o=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,o=(e.min.z-f.z)*p),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,l=this.direction,o=l.x,c=l.y,d=l.z,p=e.x-r.x,f=e.y-r.y,h=e.z-r.z,x=n.x-r.x,M=n.y-r.y,g=n.z-r.z,u=i.x-r.x,m=i.y-r.y,S=i.z-r.z,y=Math.abs(o),R=Math.abs(c),A=Math.abs(d);let v,E,N,w,I,H,q,U,k,F,L,W;if(y>=R&&y>=A?(N=o,H=p,k=x,W=u,o>=0?(v=c,E=d,w=f,I=h,q=M,U=g,F=m,L=S):(v=d,E=c,w=h,I=f,q=g,U=M,F=S,L=m)):R>=A?(N=c,H=f,k=M,W=m,c>=0?(v=d,E=o,w=h,I=p,q=g,U=x,F=S,L=u):(v=o,E=d,w=p,I=h,q=x,U=g,F=u,L=S)):(N=d,H=h,k=g,W=S,d>=0?(v=o,E=c,w=p,I=f,q=x,U=M,F=u,L=m):(v=c,E=o,w=f,I=p,q=M,U=x,F=m,L=u)),N===0)return null;const z=v/N,Y=E/N,ne=1/N,Me=w-z*H,Le=I-Y*H,Z=q-z*k,de=U-Y*k,ye=F-z*W,we=L-Y*W,le=ye*de-we*Z,Ie=Me*we-Le*ye,Ct=Z*Le-de*Me;if(a){if(le<0||Ie<0||Ct<0)return null}else if((le<0||Ie<0||Ct<0)&&(le>0||Ie>0||Ct>0))return null;const ae=le+Ie+Ct;if(ae===0)return null;const at=ne*(le*H+Ie*k+Ct*W);return(ae>0?at<0:at>0)?null:this.at(at/ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gb extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Wx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const e0=new Lt,$a=new Vp,No=new Jl,t0=new X,Lo=new X,Uo=new X,Oo=new X,If=new X,Po=new X,n0=new X,Io=new X;class xs extends Mn{constructor(e=new mi,n=new Gb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(s&&l){Po.set(0,0,0);for(let o=0,c=s.length;o<c;o++){const d=l[o],p=s[o];d!==0&&(If.fromBufferAttribute(p,e),r?Po.addScaledVector(If,d):Po.addScaledVector(If.sub(n),d))}n.add(Po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),$a.copy(e.ray).recast(e.near),!(No.containsPoint($a.origin)===!1&&($a.intersectSphere(No,t0)===null||$a.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&(e0.copy(s).invert(),$a.copy(e.ray).applyMatrix4(e0),!(i.boundingBox!==null&&$a.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$a)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,f=s.groups,h=s.drawRange;if(l!==null)if(Array.isArray(r))for(let x=0,M=f.length;x<M;x++){const g=f[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,R=S;y<R;y+=3){const A=l.getX(y),v=l.getX(y+1),E=l.getX(y+2);a=Fo(this,u,e,i,c,d,p,A,v,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let g=x,u=M;g<u;g+=3){const m=l.getX(g),S=l.getX(g+1),y=l.getX(g+2);a=Fo(this,r,e,i,c,d,p,m,S,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(o!==void 0)if(Array.isArray(r))for(let x=0,M=f.length;x<M;x++){const g=f[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),S=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,R=S;y<R;y+=3){const A=y,v=y+1,E=y+2;a=Fo(this,u,e,i,c,d,p,A,v,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let g=x,u=M;g<u;g+=3){const m=g,S=g+1,y=g+2;a=Fo(this,r,e,i,c,d,p,m,S,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function Vb(t,e,n,i,a,s,r,l){let o;if(e.side===Dn?o=i.intersectTriangle(r,s,a,!0,l):o=i.intersectTriangle(a,s,r,e.side===gs,l),o===null)return null;Io.copy(l),Io.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Io);return c<n.near||c>n.far?null:{distance:c,point:Io.clone(),object:t}}function Fo(t,e,n,i,a,s,r,l,o,c){t.getVertexPosition(l,Lo),t.getVertexPosition(o,Uo),t.getVertexPosition(c,Oo);const d=Vb(t,e,n,i,Lo,Uo,Oo,n0);if(d){const p=new X;fi.getBarycoord(n0,Lo,Uo,Oo,p),a&&(d.uv=fi.getInterpolatedAttribute(a,l,o,c,p,new nt)),s&&(d.uv1=fi.getInterpolatedAttribute(s,l,o,c,p,new nt)),r&&(d.normal=fi.getInterpolatedAttribute(r,l,o,c,p,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new X,materialIndex:0};fi.getNormal(Lo,Uo,Oo,f.normal),d.face=f,d.barycoord=p}return d}class kb extends Sn{constructor(e=null,n=1,i=1,a,s,r,l,o,c=un,d=un,p,f){super(null,r,l,o,c,d,a,s,p,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new Jl,Xb=new nt(.5,.5),Bo=new X;class Jc{constructor(e=new _a,n=new _a,i=new _a,a=new _a,s=new _a,r=new _a){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(a),l[4].copy(s),l[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=di,i=!1){const a=this.planes,s=e.elements,r=s[0],l=s[1],o=s[2],c=s[3],d=s[4],p=s[5],f=s[6],h=s[7],x=s[8],M=s[9],g=s[10],u=s[11],m=s[12],S=s[13],y=s[14],R=s[15];if(a[0].setComponents(c-r,h-d,u-x,R-m).normalize(),a[1].setComponents(c+r,h+d,u+x,R+m).normalize(),a[2].setComponents(c+l,h+p,u+M,R+S).normalize(),a[3].setComponents(c-l,h-p,u-M,R-S).normalize(),i)a[4].setComponents(o,f,g,y).normalize(),a[5].setComponents(c-o,h-f,u-g,R-y).normalize();else if(a[4].setComponents(c-o,h-f,u-g,R-y).normalize(),n===di)a[5].setComponents(c+o,h+f,u+g,R+y).normalize();else if(n===Kc)a[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const n=Xb.distanceTo(e.center);return es.radius=.7071067811865476+n,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Bo.x=a.normal.x>0?e.max.x:e.min.x,Bo.y=a.normal.y>0?e.max.y:e.min.y,Bo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const i0=new Lt;class kp{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];i0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new Jc),i[a].setFromProjectionMatrix(i0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new Jc),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new kp().copy(this)}}class Wb extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $c=new X,eu=new X,a0=new Lt,Kr=new Vp,zo=new Jl,Ff=new X,s0=new X;class jb extends Mn{constructor(e=new mi,n=new Wb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)$c.fromBufferAttribute(n,a-1),eu.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=$c.distanceTo(eu);e.setAttribute("lineDistance",new hi(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(a),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;a0.copy(a).invert(),Kr.copy(e.ray).applyMatrix4(a0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const h=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let M=h,g=x-1;M<g;M+=c){const u=d.getX(M),m=d.getX(M+1),S=Ho(this,e,Kr,o,u,m,M);S&&n.push(S)}if(this.isLineLoop){const M=d.getX(x-1),g=d.getX(h),u=Ho(this,e,Kr,o,M,g,x-1);u&&n.push(u)}}else{const h=Math.max(0,r.start),x=Math.min(f.count,r.start+r.count);for(let M=h,g=x-1;M<g;M+=c){const u=Ho(this,e,Kr,o,M,M+1,M);u&&n.push(u)}if(this.isLineLoop){const M=Ho(this,e,Kr,o,x-1,h,x-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Ho(t,e,n,i,a,s,r){const l=t.geometry.attributes.position;if($c.fromBufferAttribute(l,a),eu.fromBufferAttribute(l,s),n.distanceSqToSegment($c,eu,Ff,s0)>i)return;Ff.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Ff);if(!(c<e.near||c>e.far))return{distance:c,point:s0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const r0=new X,l0=new X;class qb extends jb{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)r0.fromBufferAttribute(n,a),l0.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+r0.distanceTo(l0);e.setAttribute("lineDistance",new hi(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yb extends Ir{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const o0=new Lt,Rh=new Vp,Go=new Jl,Vo=new X;class c0 extends Mn{constructor(e=new mi,n=new Yb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(a),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;o0.copy(a).invert(),Rh.copy(e.ray).applyMatrix4(o0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,p=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let x=f,M=h;x<M;x++){const g=c.getX(x);Vo.fromBufferAttribute(p,g),u0(Vo,g,o,a,e,n,this)}}else{const f=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=f,M=h;x<M;x++)Vo.fromBufferAttribute(p,x),u0(Vo,x,o,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function u0(t,e,n,i,a,s,r){const l=Rh.distanceSqToPoint(t);if(l<n){const o=new X;Rh.closestPointToPoint(t,o),o.applyMatrix4(i);const c=a.ray.origin.distanceTo(o);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class gS extends Sn{constructor(e=[],n=Er,i,a,s,r,l,o,c,d){super(e,n,i,a,s,r,l,o,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tr extends Sn{constructor(e,n,i=Ci,a,s,r,l=un,o=un,c,d=Xa,p=1){if(d!==Xa&&d!==wa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:p};super(f,a,s,r,l,o,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class _S extends Tr{constructor(e,n=Ci,i=Er,a,s,r=un,l=un,o,c=Xa){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,a,s,r,l,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vS extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $l extends mi{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const l=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const o=[],c=[],d=[],p=[];let f=0,h=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(o),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(d,3)),this.setAttribute("uv",new hi(p,2));function x(M,g,u,m,S,y,R,A,v,E,N){const w=y/v,I=R/E,H=y/2,q=R/2,U=A/2,k=v+1,F=E+1;let L=0,W=0;const z=new X;for(let Y=0;Y<F;Y++){const ne=Y*I-q;for(let Me=0;Me<k;Me++){const Le=Me*w-H;z[M]=Le*m,z[g]=ne*S,z[u]=U,c.push(z.x,z.y,z.z),z[M]=0,z[g]=0,z[u]=A>0?1:-1,d.push(z.x,z.y,z.z),p.push(Me/v),p.push(1-Y/E),L+=1}}for(let Y=0;Y<E;Y++)for(let ne=0;ne<v;ne++){const Me=f+ne+k*Y,Le=f+ne+k*(Y+1),Z=f+(ne+1)+k*(Y+1),de=f+(ne+1)+k*Y;o.push(Me,Le,de),o.push(Le,Z,de),W+=6}l.addGroup(h,W,N),h+=W,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class yu extends mi{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,l=Math.floor(i),o=Math.floor(a),c=l+1,d=o+1,p=e/l,f=n/o,h=[],x=[],M=[],g=[];for(let u=0;u<d;u++){const m=u*f-r;for(let S=0;S<c;S++){const y=S*p-s;x.push(y,-m,0),M.push(0,0,1),g.push(S/l),g.push(1-u/o)}}for(let u=0;u<o;u++)for(let m=0;m<l;m++){const S=m+c*u,y=m+c*(u+1),R=m+1+c*(u+1),A=m+1+c*u;h.push(S,y,A),h.push(y,R,A)}this.setIndex(h),this.setAttribute("position",new hi(x,3)),this.setAttribute("normal",new hi(M,3)),this.setAttribute("uv",new hi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ar(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(f0(a))a.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(f0(a[0])){const s=[];for(let r=0,l=a.length;r<l;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=Ar(t[n]);for(const a in i)e[a]=i[a]}return e}function f0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Zb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Kb={clone:Ar,merge:_n};var Qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ss extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qb,this.fragmentShader=Jb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Zb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(a.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new X().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class SS extends Ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $b extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ab,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eT extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ko=new X,Xo=new Pr,_i=new X;class Xp extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Xo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Xo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ko,Xo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Xo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pa=new X,d0=new nt,h0=new nt;class xi extends Xp{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ah*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ah*2*Math.atan(Math.tan(mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pa.x,pa.y).multiplyScalar(-e/pa.z),pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pa.x,pa.y).multiplyScalar(-e/pa.z)}getViewSize(e,n){return this.getViewBounds(e,d0,h0),n.subVectors(h0,d0)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(mf*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/o,n-=r.offsetY*i/c,a*=r.width/o,i*=r.height/c}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class tT extends Xp{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,l=a+n,o=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,l-=d*this.view.offsetY,o=l-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const zs=-90,Hs=1;class Ch extends Mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new xi(zs,Hs,e,n);a.layers=this.layers,this.add(a);const s=new xi(zs,Hs,e,n);s.layers=this.layers,this.add(s);const r=new xi(zs,Hs,e,n);r.layers=this.layers,this.add(r);const l=new xi(zs,Hs,e,n);l.layers=this.layers,this.add(l);const o=new xi(zs,Hs,e,n);o.layers=this.layers,this.add(o);const c=new xi(zs,Hs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,l,o]=n;for(const c of n)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,l,o,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,f,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class nT extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function p0(t,e,n,i){const a=iT(i);switch(n){case aS:return t*e;case rS:return t*e/a.components*a.byteLength;case Fp:return t*e/a.components*a.byteLength;case _s:return t*e*2/a.components*a.byteLength;case Bp:return t*e*2/a.components*a.byteLength;case sS:return t*e*3/a.components*a.byteLength;case Ti:return t*e*4/a.components*a.byteLength;case zp:return t*e*4/a.components*a.byteLength;case uc:case fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qd:case $d:return Math.max(t,16)*Math.max(e,8)/4;case Kd:case Jd:return Math.max(t,8)*Math.max(e,8)/2;case eh:case th:case ih:case ah:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nh:case jc:case sh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ph:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Sh:case Mh:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Eh:case bh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case qc:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function iT(t){switch(t){case ti:case eS:return{byteLength:1,components:1};case Il:case tS:case wi:return{byteLength:2,components:1};case Pp:case Ip:return{byteLength:2,components:4};case Ci:case Op:case bi:return{byteLength:4,components:1};case nS:case iS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function MS(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function aT(t){const e=new WeakMap;function n(l,o){const c=l.array,d=l.usage,p=c.byteLength,f=t.createBuffer();t.bindBuffer(o,f),t.bufferData(o,c,d),l.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,o,c){const d=o.array,p=o.updateRanges;if(t.bindBuffer(c,l),p.length===0)t.bufferSubData(c,0,d);else{p.sort((h,x)=>h.start-x.start);let f=0;for(let h=1;h<p.length;h++){const x=p[f],M=p[h];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,p[f]=M)}p.length=f+1;for(let h=0,x=p.length;h<x;h++){const M=p[h];t.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}o.clearUpdateRanges()}o.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=e.get(l);o&&(t.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,n(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:a,remove:s,update:r}}var sT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rT=`#ifdef USE_ALPHAHASH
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
#endif`,oT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fT=`#ifdef USE_AOMAP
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
#endif`,dT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hT=`#ifdef USE_BATCHING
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
#endif`,pT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_T=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vT=`#ifdef USE_IRIDESCENCE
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
#endif`,xT=`#ifdef USE_BUMPMAP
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
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,AT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,CT=`#define PI 3.141592653589793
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
} // validated`,wT=`vec3 transformedNormal = objectNormal;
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
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OT="gl_FragColor = linearToOutputTexel( gl_FragColor );",PT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XT=`#ifdef USE_FOG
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
}`,jT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$T=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tA=`PhysicalMaterial material;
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
#endif`,nA=`uniform sampler2D dfgLUT;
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
}`,iA=`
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
#endif`,aA=`#if defined( RE_IndirectDiffuse )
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
#endif`,sA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pA=`#if defined( USE_POINTS_UV )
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
#endif`,mA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_A=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vA=`#if defined( USE_MORPHCOLORS )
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
#endif`,xA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SA=`#ifdef USE_MORPHTARGETS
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
#endif`,MA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RA=`#ifdef USE_NORMALMAP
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
#endif`,CA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FA=`#ifdef DITHERING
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
#endif`,zA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kA=`float getShadowMask() {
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
}`,XA=`#ifdef USE_SKINNING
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
#endif`,jA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qA=`#ifdef USE_SKINNING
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
#endif`,YA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JA=`#ifdef USE_TRANSMISSION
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
#endif`,$A=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:sT,alphahash_pars_fragment:rT,alphamap_fragment:lT,alphamap_pars_fragment:oT,alphatest_fragment:cT,alphatest_pars_fragment:uT,aomap_fragment:fT,aomap_pars_fragment:dT,batching_pars_vertex:hT,batching_vertex:pT,begin_vertex:mT,beginnormal_vertex:gT,bsdfs:_T,iridescence_fragment:vT,bumpmap_pars_fragment:xT,clipping_planes_fragment:ST,clipping_planes_pars_fragment:MT,clipping_planes_pars_vertex:yT,clipping_planes_vertex:ET,color_fragment:bT,color_pars_fragment:TT,color_pars_vertex:AT,color_vertex:RT,common:CT,defaultnormal_vertex:wT,displacementmap_pars_vertex:DT,displacementmap_vertex:NT,emissivemap_fragment:LT,emissivemap_pars_fragment:UT,colorspace_fragment:OT,colorspace_pars_fragment:PT,envmap_fragment:IT,envmap_common_pars_fragment:FT,envmap_pars_fragment:BT,envmap_pars_vertex:zT,envmap_physical_pars_fragment:KT,envmap_vertex:HT,fog_vertex:GT,fog_pars_vertex:VT,fog_fragment:kT,fog_pars_fragment:XT,gradientmap_pars_fragment:WT,lightmap_pars_fragment:jT,lights_lambert_fragment:qT,lights_lambert_pars_fragment:YT,lights_pars_begin:ZT,lights_toon_fragment:QT,lights_toon_pars_fragment:JT,lights_phong_fragment:$T,lights_phong_pars_fragment:eA,lights_physical_fragment:tA,lights_physical_pars_fragment:nA,lights_fragment_begin:iA,lights_fragment_maps:aA,lights_fragment_end:sA,lightprobes_pars_fragment:rA,logdepthbuf_fragment:lA,logdepthbuf_pars_fragment:oA,logdepthbuf_pars_vertex:cA,logdepthbuf_vertex:uA,map_fragment:fA,map_pars_fragment:dA,map_particle_fragment:hA,map_particle_pars_fragment:pA,metalnessmap_fragment:mA,metalnessmap_pars_fragment:gA,morphinstance_vertex:_A,morphcolor_vertex:vA,morphnormal_vertex:xA,morphtarget_pars_vertex:SA,morphtarget_vertex:MA,normal_fragment_begin:yA,normal_fragment_maps:EA,normal_pars_fragment:bA,normal_pars_vertex:TA,normal_vertex:AA,normalmap_pars_fragment:RA,clearcoat_normal_fragment_begin:CA,clearcoat_normal_fragment_maps:wA,clearcoat_pars_fragment:DA,iridescence_pars_fragment:NA,opaque_fragment:LA,packing:UA,premultiplied_alpha_fragment:OA,project_vertex:PA,dithering_fragment:IA,dithering_pars_fragment:FA,roughnessmap_fragment:BA,roughnessmap_pars_fragment:zA,shadowmap_pars_fragment:HA,shadowmap_pars_vertex:GA,shadowmap_vertex:VA,shadowmask_pars_fragment:kA,skinbase_vertex:XA,skinning_pars_vertex:WA,skinning_vertex:jA,skinnormal_vertex:qA,specularmap_fragment:YA,specularmap_pars_fragment:ZA,tonemapping_fragment:KA,tonemapping_pars_fragment:QA,transmission_fragment:JA,transmission_pars_fragment:$A,uv_pars_fragment:e1,uv_pars_vertex:t1,uv_vertex:n1,worldpos_vertex:i1,background_vert:a1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:l1,cube_vert:o1,cube_frag:c1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:h1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:x1,meshlambert_vert:S1,meshlambert_frag:M1,meshmatcap_vert:y1,meshmatcap_frag:E1,meshnormal_vert:b1,meshnormal_frag:T1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:w1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:L1,points_frag:U1,shadow_vert:O1,shadow_frag:P1,sprite_vert:I1,sprite_frag:F1},ve={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Si={basic:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:_n([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:_n([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new rt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:_n([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:_n([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:_n([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:_n([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:_n([ve.common,ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:_n([ve.lights,ve.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Si.physical={uniforms:_n([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Wo={r:0,b:0,g:0},B1=new Lt,yS=new Be;yS.set(-1,0,0,0,1,0,0,0,1);function z1(t,e,n,i,a,s){const r=new rt(0);let l=a===!0?0:1,o,c,d=null,p=0,f=null;function h(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const y=m.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(m){let S=!1;const y=h(m);y===null?g(r,l):y&&y.isColor&&(g(y,1),S=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(m,S){const y=h(S);y&&y.isCubeTexture?(c===void 0&&(c=new xs(new $l(1,1,1),new Ss({name:"BackgroundCubeMaterial",uniforms:Ar(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yS),c.material.toneMapped=$e.getTransfer(y.colorSpace)!==ht,(d!==y||p!==y.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,f=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new xs(new yu(2,2),new Ss({name:"BackgroundMaterial",uniforms:Ar(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=$e.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||f!==t.toneMapping)&&(o.material.needsUpdate=!0,d=y,p=y.version,f=t.toneMapping),o.layers.enableAll(),m.unshift(o,o.geometry,o.material,0,0,null))}function g(m,S){m.getRGB(Wo,xS(t)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,S,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),l=S,g(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(r,l)},render:x,addToRenderList:M,dispose:u}}function H1(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=f(null);let s=a,r=!1;function l(I,H,q,U,k){let F=!1;const L=p(I,U,q,H);s!==L&&(s=L,c(s.object)),F=h(I,U,q,k),F&&x(I,U,q,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(I,H,q,U),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function o(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function d(I){return t.deleteVertexArray(I)}function p(I,H,q,U){const k=U.wireframe===!0;let F=i[H.id];F===void 0&&(F={},i[H.id]=F);const L=I.isInstancedMesh===!0?I.id:0;let W=F[L];W===void 0&&(W={},F[L]=W);let z=W[q.id];z===void 0&&(z={},W[q.id]=z);let Y=z[k];return Y===void 0&&(Y=f(o()),z[k]=Y),Y}function f(I){const H=[],q=[],U=[];for(let k=0;k<n;k++)H[k]=0,q[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:U,object:I,attributes:{},index:null}}function h(I,H,q,U){const k=s.attributes,F=H.attributes;let L=0;const W=q.getAttributes();for(const z in W)if(W[z].location>=0){const ne=k[z];let Me=F[z];if(Me===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),ne===void 0||ne.attribute!==Me||Me&&ne.data!==Me.data)return!0;L++}return s.attributesNum!==L||s.index!==U}function x(I,H,q,U){const k={},F=H.attributes;let L=0;const W=q.getAttributes();for(const z in W)if(W[z].location>=0){let ne=F[z];ne===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));const Me={};Me.attribute=ne,ne&&ne.data&&(Me.data=ne.data),k[z]=Me,L++}s.attributes=k,s.attributesNum=L,s.index=U}function M(){const I=s.newAttributes;for(let H=0,q=I.length;H<q;H++)I[H]=0}function g(I){u(I,0)}function u(I,H){const q=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;q[I]=1,U[I]===0&&(t.enableVertexAttribArray(I),U[I]=1),k[I]!==H&&(t.vertexAttribDivisor(I,H),k[I]=H)}function m(){const I=s.newAttributes,H=s.enabledAttributes;for(let q=0,U=H.length;q<U;q++)H[q]!==I[q]&&(t.disableVertexAttribArray(q),H[q]=0)}function S(I,H,q,U,k,F,L){L===!0?t.vertexAttribIPointer(I,H,q,k,F):t.vertexAttribPointer(I,H,q,U,k,F)}function y(I,H,q,U){M();const k=U.attributes,F=q.getAttributes(),L=H.defaultAttributeValues;for(const W in F){const z=F[W];if(z.location>=0){let Y=k[W];if(Y===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){const ne=Y.normalized,Me=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;const Z=Le.buffer,de=Le.type,ye=Le.bytesPerElement,we=de===t.INT||de===t.UNSIGNED_INT||Y.gpuType===Op;if(Y.isInterleavedBufferAttribute){const le=Y.data,Ie=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ct=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)u(z.location+ae,le.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let ae=0;ae<z.locationSize;ae++)S(z.location+ae,Me/z.locationSize,de,ne,Ie*ye,(Ct+Me/z.locationSize*ae)*ye,we)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<z.locationSize;le++)u(z.location+le,Y.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<z.locationSize;le++)g(z.location+le);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let le=0;le<z.locationSize;le++)S(z.location+le,Me/z.locationSize,de,ne,Me*ye,Me/z.locationSize*le*ye,we)}}else if(L!==void 0){const ne=L[W];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(z.location,ne);break;case 3:t.vertexAttrib3fv(z.location,ne);break;case 4:t.vertexAttrib4fv(z.location,ne);break;default:t.vertexAttrib1fv(z.location,ne)}}}}m()}function R(){N();for(const I in i){const H=i[I];for(const q in H){const U=H[q];for(const k in U){const F=U[k];for(const L in F)d(F[L].object),delete F[L];delete U[k]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const H=i[I.id];for(const q in H){const U=H[q];for(const k in U){const F=U[k];for(const L in F)d(F[L].object),delete F[L];delete U[k]}}delete i[I.id]}function v(I){for(const H in i){const q=i[H];for(const U in q){const k=q[U];if(k[I.id]===void 0)continue;const F=k[I.id];for(const L in F)d(F[L].object),delete F[L];delete k[I.id]}}}function E(I){for(const H in i){const q=i[H],U=I.isInstancedMesh===!0?I.id:0,k=q[U];if(k!==void 0){for(const F in k){const L=k[F];for(const W in L)d(L[W].object),delete L[W];delete k[F]}delete q[U],Object.keys(q).length===0&&delete i[H]}}}function N(){w(),r=!0,s!==a&&(s=a,c(s.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:N,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function G1(t,e,n){let i;function a(o){i=o}function s(o,c){t.drawArrays(i,o,c),n.update(c,i,1)}function r(o,c,d){d!==0&&(t.drawArraysInstanced(i,o,c,d),n.update(c,i,d))}function l(o,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,d);let f=0;for(let h=0;h<d;h++)f+=c[h];n.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=l}function V1(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==Ti&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const E=v===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ti&&v!==bi&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=o(c);d!==c&&(Oe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:A}}function k1(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new _a,l=new Be,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const h=p.length!==0||f||i!==0||a;return a=f,i=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=d(p,f,0)},this.setState=function(p,f,h){const x=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,u=t.get(p);if(!a||x===null||x.length===0||s&&!g)s?d(null):c();else{const m=s?0:i,S=m*4;let y=u.clippingState||null;o.value=y,y=d(x,f,S,h);for(let R=0;R!==S;++R)y[R]=n[R];u.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,h,x){const M=p!==null?p.length:0;let g=null;if(M!==0){if(g=o.value,x!==!0||g===null){const u=h+M*4,m=f.matrixWorldInverse;l.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let S=0,y=h;S!==M;++S,y+=4)r.copy(p[S]).applyMatrix4(m,l),r.normal.toArray(g,y),g[y+3]=r.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class Wp extends Ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new gS(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $l(5,5,5),s=new Ss({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ur});s.uniforms.tEquirect.value=n;const r=new xs(a,s),l=n.minFilter;return n.minFilter===Ca&&(n.minFilter=Cn),new Ch(1,10,this).update(e,r),n.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const m0=256,X1=3,W1=20,ES=256,bS=16,j1=3,q1=new X,Y1=new rt;class tu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ch(1,10,null),this._boxMesh=new xs(new $l(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:l=q1}=s,o=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const p=o.autoClear,f=o.autoClearColor,h=o.autoClearDepth,x=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(Y1));const g=new Ch(i,a,d);return g.position.copy(l),g.update(o,e),o.autoClear=p,o.autoClearColor=f,o.autoClearDepth=h,o.autoClearStencil=x,e.background=M,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(m0,vb(e))}_fromTexture(e,n){e.mapping===Er||e.mapping===Pl?this._setSize(e.image.length===0?m0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=g0(e,!1,!1),i=Math.log2(e)-X1;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Er||e.mapping===Pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=K1());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/bS);for(let r=0;r<=i;r++){const l=tu.lodToRoughness(r,i);if(r>i-j1)s.roughness.value=l,this._renderCube(e,r,this._integrationMaterial);else{const o=l>0?Math.log2(n)+.5*Math.log2(6/(ES*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Q1());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function g0(t,e,n){return new Wp(t,{minFilter:Ca,generateMipmaps:e,type:wi,colorSpace:Yc,depthBuffer:n})}function eo(t,e,n){return new Ss({name:t,uniforms:e,vertexShader:je.cube_vert,fragmentShader:n,side:Dn,blending:ur,depthTest:!1,depthWrite:!1})}function Z1(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ES}u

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
	`)}function K1(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bS}},`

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
	`)}function Q1(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function _0(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J1(t){let e=new WeakMap,n=new WeakMap,i=null;function a(f,h=!1){return f==null?null:h?r(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===ff||h===df)if(e.has(f)){const x=e.get(f).texture;return l(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const M=new Wp(x.height);return M.fromEquirectangularTexture(t,f),e.set(f,M),f.addEventListener("dispose",c),l(M.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,x=h===ff||h===df,M=h===Er||h===Pl;if(x||M){let g=n.get(f);const u=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new tu(t)),g=x?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const m=f.image;return x&&m&&m.height>0||M&&m&&o(m)?(i===null&&(i=new tu(t)),g=x?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function l(f,h){return h===ff?f.mapping=Er:h===df&&(f.mapping=Pl),f}function o(f){let h=0;const x=6;for(let M=0;M<x;M++)f[M]!==void 0&&h++;return h===x}function c(f){const h=f.target;h.removeEventListener("dispose",c);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function d(f){const h=f.target;h.removeEventListener("dispose",d);const x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function $1(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&pc("WebGLRenderer: "+i+" extension not supported."),a}}}function eR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete a[x.id],r.unregister(x);const M=s.get(x);M&&(e.remove(M),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,M){return a[M.id]!==void 0||(M.addEventListener("dispose",l),a[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function d(x){const M=x.attributes;for(const g in M)e.update(M[g],t.ARRAY_BUFFER)}function p(x){const M=x.index,g=x.attributes.position;let u=0;if(g===void 0)return;const m=M!==null?M.array.length:g.array.length/3-1,S=g.count>=65535?mS:pS,y=new S(Math.ceil(m/3)*6,1),R=y.array;if(M!==null){const v=M.array;u=M.version;for(let E=0,N=0;E<m;E+=3){const w=v[E+0],I=v[E+1],H=v[E+2];R[N++]=w,R[N++]=I,R[N++]=I,R[N++]=H,R[N++]=H,R[N++]=w}}else{u=g.version;for(let v=0,E=0;v<m;v+=3){const N=v+0,w=v+1,I=v+2;R[E++]=N,R[E++]=w,R[E++]=w,R[E++]=I,R[E++]=I,R[E++]=N}}y.version=u;const A=s.get(x);A&&e.remove(A),s.set(x,y)}function f(x){const M=s.get(x);if(M){const g=x.index;g!==null&&M.version<g.version&&p(x)}else p(x);return s.get(x)}function h(){for(const x in a){const M=a[x].deref();M!==void 0&&o(M)}}return{get:c,update:d,getWireframeAttribute:f,dispose:h}}function tR(t,e,n){let i;function a(p){i=p}let s,r;function l(p){s=p.type,r=p.bytesPerElement}function o(p,f){t.drawElements(i,f,s,p*r),n.update(f,i,1)}function c(p,f,h){h!==0&&(t.drawElementsInstanced(i,f,s,p*r,h),n.update(f,i,h))}function d(p,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,h);let M=0;for(let g=0;g<h;g++)M+=f[g];n.update(M,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=d}function nR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,l){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:ot("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function iR(t,e,n){const i=new WeakMap,a=new Nt;function s(r,l,o){const c=r.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0;let f=i.get(l);if(f===void 0||f.count!==p){let w=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",w)};var h=w;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let y=0;x===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let R=l.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const v=new Float32Array(R*A*4*p),E=new fS(v,R,A,p);E.type=bi,E.needsUpdate=!0;const N=y*4;for(let I=0;I<p;I++){const H=u[I],q=m[I],U=S[I],k=R*A*4*I;for(let F=0;F<H.count;F++){const L=F*N;x===!0&&(a.fromBufferAttribute(H,F),v[k+L+0]=a.x,v[k+L+1]=a.y,v[k+L+2]=a.z,v[k+L+3]=0),M===!0&&(a.fromBufferAttribute(q,F),v[k+L+4]=a.x,v[k+L+5]=a.y,v[k+L+6]=a.z,v[k+L+7]=0),g===!0&&(a.fromBufferAttribute(U,F),v[k+L+8]=a.x,v[k+L+9]=a.y,v[k+L+10]=a.z,v[k+L+11]=U.itemSize===4?a.w:1)}}f={count:p,texture:E,size:new nt(R,A)},i.set(l,f),l.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];const M=l.morphTargetsRelative?1:1-x;o.getUniforms().setValue(t,"morphTargetBaseInfluence",M),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function aR(t,e,n,i,a){let s=new WeakMap;function r(c){const d=a.render.frame,p=c.geometry,f=e.get(c,p);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return f}function l(){s=new WeakMap}function o(c){const d=c.target;d.removeEventListener("dispose",o),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:r,dispose:l}}const sR={[jx]:"LINEAR_TONE_MAPPING",[qx]:"REINHARD_TONE_MAPPING",[Yx]:"CINEON_TONE_MAPPING",[Zx]:"ACES_FILMIC_TONE_MAPPING",[Qx]:"AGX_TONE_MAPPING",[Jx]:"NEUTRAL_TONE_MAPPING",[Kx]:"CUSTOM_TONE_MAPPING"};function rR(t,e,n,i,a,s){const r=new Ri(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const d=new mi;d.setAttribute("position",new hi([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new hi([0,2,0,0,2,0],2));const p=new SS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xs(d,p),h=new tT(-1,1,1,-1,0,1);let x=null,M=null,g=!1,u,m=null,S=[],y=!1;this.setSize=function(R,A){r.setSize(R,A),l!==null&&l.setSize(R,A),o!==null&&o.setSize(R,A);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(R,A)}},this.setEffects=function(R){S=R,y=S.length>0&&S[0].isRenderPass===!0;const A=r.width,v=r.height;S.length>0&&l===null&&(l=new Ri(A,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}),o=new Ri(A,v,{type:wi,depthBuffer:!1,stencilBuffer:!1}));const E=a===!0&&S.some(N=>N.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new Tr(A,v),s===!0&&(c.format=wa,c.type=br)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let N=0;N<S.length;N++){const w=S[N];w.setSize&&w.setSize(A,v),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(R,A){if(g||R.toneMapping===$i&&S.length===0)return!1;if(m=A,A!==null){const v=A.width,E=A.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return y===!1&&R.setRenderTarget(r),u=R.toneMapping,R.toneMapping=$i,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=u,g=!0;let v=r,E=l;for(let N=0;N<S.length;N++){const w=S[N];w.enabled!==!1&&(w.render(R,E,v,A),w.needsSwap!==!1&&(v=E,E=E===l?o:l))}if(x!==R.outputColorSpace||M!==R.toneMapping){x=R.outputColorSpace,M=R.toneMapping,p.defines={},$e.getTransfer(x)===ht&&(p.defines.SRGB_TRANSFER="");const N=sR[M];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(m),R.render(f,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),d.dispose(),p.dispose()}}const TS=new Sn,AS=new Tr(1,1),RS=new _S(1),CS=new fS,wS=new Ab,DS=new gS,x0=[],S0=[],M0=new Float32Array(16),y0=new Float32Array(9),E0=new Float32Array(4);function Fr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=x0[a];if(s===void 0&&(s=new Float32Array(a),x0[a]=s),e!==0){i.toArray(s,0);for(let r=1,l=0;r!==e;++r)l+=n,t[r].toArray(s,l)}return s}function Zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Eu(t,e){let n=S0[e];n===void 0&&(n=new Int32Array(e),S0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function lR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function oR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2fv(this.addr,e),Kt(n,e)}}function cR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Zt(n,e))return;t.uniform3fv(this.addr,e),Kt(n,e)}}function uR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4fv(this.addr,e),Kt(n,e)}}function fR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Kt(n,e)}else{if(Zt(n,i))return;E0.set(i),t.uniformMatrix2fv(this.addr,!1,E0),Kt(n,i)}}function dR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Kt(n,e)}else{if(Zt(n,i))return;y0.set(i),t.uniformMatrix3fv(this.addr,!1,y0),Kt(n,i)}}function hR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Kt(n,e)}else{if(Zt(n,i))return;M0.set(i),t.uniformMatrix4fv(this.addr,!1,M0),Kt(n,i)}}function pR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function mR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2iv(this.addr,e),Kt(n,e)}}function gR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3iv(this.addr,e),Kt(n,e)}}function _R(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4iv(this.addr,e),Kt(n,e)}}function vR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function xR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2uiv(this.addr,e),Kt(n,e)}}function SR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3uiv(this.addr,e),Kt(n,e)}}function MR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4uiv(this.addr,e),Kt(n,e)}}function bu(t){return t.version===0&&(t.compareFunction=cS,t.needsUpdate=!0),t}function yR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=bu(AS):s=TS,n.setTexture2D(e||s,a)}function ER(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||wS,a)}function bR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=bu(RS):s=DS,n.setTextureCube(e||s,a)}function TR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||CS,a)}function AR(t){switch(t){case 5126:return lR;case 35664:return oR;case 35665:return cR;case 35666:return uR;case 35674:return fR;case 35675:return dR;case 35676:return hR;case 5124:case 35670:return pR;case 35667:case 35671:return mR;case 35668:case 35672:return gR;case 35669:case 35673:return _R;case 5125:return vR;case 36294:return xR;case 36295:return SR;case 36296:return MR;case 35678:case 36198:case 36298:case 36306:case 35682:return yR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return bR;case 36289:case 36303:case 36311:case 36292:return TR}}function RR(t,e){t.uniform1fv(this.addr,e)}function CR(t,e){const n=Fr(e,this.size,2);t.uniform2fv(this.addr,n)}function wR(t,e){const n=Fr(e,this.size,3);t.uniform3fv(this.addr,n)}function DR(t,e){const n=Fr(e,this.size,4);t.uniform4fv(this.addr,n)}function NR(t,e){const n=Fr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function LR(t,e){const n=Fr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function UR(t,e){const n=Fr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function OR(t,e){t.uniform1iv(this.addr,e)}function PR(t,e){t.uniform2iv(this.addr,e)}function IR(t,e){t.uniform3iv(this.addr,e)}function FR(t,e){t.uniform4iv(this.addr,e)}function BR(t,e){t.uniform1uiv(this.addr,e)}function zR(t,e){t.uniform2uiv(this.addr,e)}function HR(t,e){t.uniform3uiv(this.addr,e)}function GR(t,e){t.uniform4uiv(this.addr,e)}function VR(t,e,n){const i=this.cache,a=e.length,s=Eu(n,a);Zt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=bu(AS):r=TS;for(let l=0;l!==a;++l)n.setTexture2D(e[l]||r,s[l])}function kR(t,e,n){const i=this.cache,a=e.length,s=Eu(n,a);Zt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||wS,s[r])}function XR(t,e,n){const i=this.cache,a=e.length,s=Eu(n,a);Zt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=bu(RS):r=DS;for(let l=0;l!==a;++l)n.setTextureCube(e[l]||r,s[l])}function WR(t,e,n){const i=this.cache,a=e.length,s=Eu(n,a);Zt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||CS,s[r])}function jR(t){switch(t){case 5126:return RR;case 35664:return CR;case 35665:return wR;case 35666:return DR;case 35674:return NR;case 35675:return LR;case 35676:return UR;case 5124:case 35670:return OR;case 35667:case 35671:return PR;case 35668:case 35672:return IR;case 35669:case 35673:return FR;case 5125:return BR;case 36294:return zR;case 36295:return HR;case 36296:return GR;case 35678:case 36198:case 36298:case 36306:case 35682:return VR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return XR;case 36289:case 36303:case 36311:case 36292:return WR}}class qR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=AR(n.type)}}class YR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=jR(n.type)}}class ZR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const l=a[s];l.setValue(e,n[l.id],i)}}}const Bf=/(\w+)(\])?(\[|\.)?/g;function b0(t,e){t.seq.push(e),t.map[e.id]=e}function KR(t,e,n){const i=t.name,a=i.length;for(Bf.lastIndex=0;;){const s=Bf.exec(i),r=Bf.lastIndex;let l=s[1];const o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===a){b0(n,c===void 0?new qR(l,t,e):new YR(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new ZR(l),b0(n,p)),n=p}}}class mc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const l=e.getActiveUniform(n,r),o=e.getUniformLocation(n,l.name);KR(l,o,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const l=n[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function T0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const QR=37297;let JR=0;function $R(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${n[r]}`)}return i.join(`
`)}const A0=new Be;function eC(t){$e._getMatrix(A0,$e.workingColorSpace,t);const e=`mat3( ${A0.elements.map(n=>n.toFixed(4))} )`;switch($e.getTransfer(t)){case Zc:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function R0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const l=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+$R(t.getShaderSource(e),l)}else return s}function tC(t,e){const n=eC(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const nC={[jx]:"Linear",[qx]:"Reinhard",[Yx]:"Cineon",[Zx]:"ACESFilmic",[Qx]:"AgX",[Jx]:"Neutral",[Kx]:"Custom"};function iC(t,e){const n=nC[e];return n===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const jo=new X;function aC(){$e.getLuminanceCoefficients(jo);const t=jo.x.toFixed(4),e=jo.y.toFixed(4),n=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sC(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function rC(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function lC(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:l}}return n}function al(t){return t!==""}function C0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function w0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oC=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(t){return t.replace(oC,cC)}function cC(t,e){const n=je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(n)}const uC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(t){return t.replace(uC,fC)}function fC(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function N0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const dC={[cc]:"SHADOWMAP_TYPE_PCF",[il]:"SHADOWMAP_TYPE_VSM"};function hC(t){return dC[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const pC={[Pl]:"ENVMAP_MODE_REFRACTION"};function mC(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":pC[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const gC={[Wx]:"ENVMAP_BLENDING_MULTIPLY",[tb]:"ENVMAP_BLENDING_MIX",[nb]:"ENVMAP_BLENDING_ADD"};function _C(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":gC[t.combine]||"ENVMAP_BLENDING_NONE"}function vC(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,l=n.fragmentShader;const o=hC(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=mC(n),p=_C(n),f=sC(n),h=rC(s),x=a.createProgram();let M,g,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(al).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(al).join(`
`),g.length>0&&(g+=`
`)):(M=[N0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),g=[N0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?je.tonemapping_pars_fragment:"",n.toneMapping!==$i?iC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,tC("linearToOutputTexel",n.outputColorSpace),aC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(al).join(`
`)),r=wh(r),r=C0(r,n),r=w0(r,n),l=wh(l),l=C0(l,n),l=w0(l,n),r=D0(r),l=D0(l),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===Hg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=u+M+r,S=u+g+l,y=T0(a,a.VERTEX_SHADER,m),R=T0(a,a.FRAGMENT_SHADER,S);a.attachShader(x,y),a.attachShader(x,R),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(w){if(t.debug.checkShaderErrors){const I=a.getProgramInfoLog(x)||"",H=a.getShaderInfoLog(y)||"",q=a.getShaderInfoLog(R)||"",U=I.trim(),k=H.trim(),F=q.trim();let L=!0,W=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,R);else{const z=R0(a,y,"vertex"),Y=R0(a,R,"fragment");ot("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+z+`
`+Y)}else U!==""?Oe("WebGLProgram: Program Info Log:",U):(k===""||F==="")&&(W=!1);W&&(w.diagnostics={runnable:L,programLog:U,vertexShader:{log:k,prefix:M},fragmentShader:{log:F,prefix:g}})}a.deleteShader(y),a.deleteShader(R),v=new mc(a,x),E=lC(a,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(x,QR)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=JR++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=R,this}let xC=0;class SC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new MC(e),n.set(e,i)),i}}class MC{constructor(e){this.id=xC++,this.code=e,this.usedTimes=0}}function yC(t){return t===_s||t===jc||t===qc}function EC(t,e,n,i,a,s){const r=new dS,l=new SC,o=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return o.add(v),v===0?"uv":`uv${v}`}function x(v,E,N,w,I,H){const q=w.fog,U=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=e.get(v.envMap||k,F),W=f[v.type];let z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));const Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ne=Y!==void 0?Y.length:0;let Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let Le,Z,de,ye;if(W){const _e=Si[W];Le=_e.vertexShader,Z=_e.fragmentShader}else{Le=v.vertexShader,Z=v.fragmentShader;const _e=l.getVertexShaderStage(v),dt=l.getFragmentShaderStage(v);l.update(v,_e,dt),de=_e.id,ye=dt.id}const we=t.getRenderTarget(),le=t.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,Ct=I.isBatchedMesh===!0,ae=!!v.map,at=!!v.matcap,st=!!L,Xe=st&&L.isPMREMTexture===!0,Wt=!!v.aoMap,Pt=!!v.lightMap,an=!!v.bumpMap&&v.wireframe===!1,Ge=!!v.normalMap,Wn=!!v.displacementMap,It=!!v.emissiveMap,En=!!v.metalnessMap,Ee=!!v.roughnessMap,Je=v.anisotropy>0,P=v.clearcoat>0,wt=v.diffuseRoughness>0,ft=v.dispersion>0,St=v.retroreflectivity>0,pe=v.iridescence>0,jt=v.sheen>0,Ne=v.transmission>0,Fe=Je&&!!v.anisotropyMap,C=P&&!!v.clearcoatMap,b=P&&!!v.clearcoatNormalMap,G=P&&!!v.clearcoatRoughnessMap,ie=wt&&!!v.diffuseRoughnessMap,ee=pe&&!!v.iridescenceMap,oe=pe&&!!v.iridescenceThicknessMap,me=jt&&!!v.sheenColorMap,Q=jt&&!!v.sheenRoughnessMap,J=!!v.specularMap,ue=!!v.specularColorMap,D=!!v.specularIntensityMap,$=Ne&&!!v.transmissionMap,K=Ne&&!!v.thicknessMap,fe=!!v.gradientMap,re=!!v.alphaMap,ce=v.alphaTest>0,Ce=!!v.alphaHash,We=!!v.extensions;let se=$i;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(se=t.toneMapping);const De=Xe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ke={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:Z,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Ct,batchingColor:Ct&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,outputColorSpace:we===null?t.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ae,matcap:at,envMap:st,envMapMode:st&&L.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?De.length-1:null,envMapSize:Xe?De[0].width:null,aoMap:Wt,lightMap:Pt,bumpMap:an,normalMap:Ge,displacementMap:Wn,emissiveMap:It,normalMapObjectSpace:Ge&&v.normalMapType===sb,normalMapTangentSpace:Ge&&v.normalMapType===zg,packedNormalMap:Ge&&v.normalMapType===zg&&yC(v.normalMap.format),metalnessMap:En,roughnessMap:Ee,anisotropy:Je,anisotropyMap:Fe,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:wt,diffuseRoughnessMap:ie,dispersion:ft,retroreflection:St,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:jt,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:J,specularColorMap:ue,specularIntensityMap:D,transmission:Ne,transmissionMap:$,thicknessMap:K,gradientMap:fe,opaque:v.transparent===!1&&v.blending===xl&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:Ce,combine:v.combine,mapUv:ae&&h(v.map.channel),aoMapUv:Wt&&h(v.aoMap.channel),lightMapUv:Pt&&h(v.lightMap.channel),bumpMapUv:an&&h(v.bumpMap.channel),normalMapUv:Ge&&h(v.normalMap.channel),displacementMapUv:Wn&&h(v.displacementMap.channel),emissiveMapUv:It&&h(v.emissiveMap.channel),metalnessMapUv:En&&h(v.metalnessMap.channel),roughnessMapUv:Ee&&h(v.roughnessMap.channel),anisotropyMapUv:Fe&&h(v.anisotropyMap.channel),clearcoatMapUv:C&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(v.sheenRoughnessMap.channel),specularMapUv:J&&h(v.specularMap.channel),specularColorMapUv:ue&&h(v.specularColorMap.channel),specularIntensityMapUv:D&&h(v.specularIntensityMap.channel),transmissionMapUv:$&&h(v.transmissionMap.channel),thicknessMapUv:K&&h(v.thicknessMap.channel),alphaMapUv:re&&h(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ge||Je),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(ae||re),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&Ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:ae&&v.map.isVideoTexture===!0&&$e.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&$e.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wi,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=o.has(1),ke.vertexUv2s=o.has(2),ke.vertexUv3s=o.has(3),o.clear(),ke}function M(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(E,v),u(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function u(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){const E=f[v.type];let N;if(E){const w=Si[E];N=Kb.clone(w.uniforms)}else N=v.uniforms;return N}function S(v,E){let N=d.get(E);return N!==void 0?++N.usedTimes:(N=new vC(t,E,v,a),c.push(N),d.set(E,N)),N}function y(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function R(v){l.remove(v)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:A}}function bC(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let l=t.get(r);return l===void 0&&(l={},t.set(r,l)),l}function i(r){t.delete(r)}function a(r,l,o){t.get(r)[l]=o}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function TC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function L0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function U0(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function l(f,h,x,M,g,u){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:x,materialVariant:r(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:u},t[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=x,m.materialVariant=r(f),m.groupOrder=M,m.renderOrder=f.renderOrder,m.z=g,m.group=u),e++,m}function o(f,h,x,M,g,u,m){m.reversedDepth===!0&&(g=-g);const S=l(f,h,x,M,g,u);x.transmission>0?i.push(S):x.transparent===!0?a.push(S):n.push(S)}function c(f,h,x,M,g,u){const m=l(f,h,x,M,g,u);x.transmission>0?i.unshift(m):x.transparent===!0?a.unshift(m):n.unshift(m)}function d(f,h){n.length>1&&n.sort(f||TC),i.length>1&&i.sort(h||L0),a.length>1&&a.sort(h||L0)}function p(){for(let f=e,h=t.length;f<h;f++){const x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:o,unshift:c,finish:p,sort:d}}function AC(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new U0,t.set(i,[r])):a>=s.length?(r=new U0,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function RC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new rt};break;case"SpotLight":n={position:new X,direction:new X,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":n={color:new rt,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function CC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wC=0;function DC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function NC(t){const e=new RC,n=CC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const a=new X,s=new Lt,r=new Lt;function l(c){let d=0,p=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let h=0,x=0,M=0,g=0,u=0,m=0,S=0,y=0,R=0,A=0,v=0,E=0,N=0,w=0;c.sort(DC);for(let H=0,q=c.length;H<q;H++){const U=c[H],k=U.color,F=U.intensity,L=U.distance;let W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===_s?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=k.r*F,p+=k.g*F,f+=k.b*F;else if(U.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(U.sh.coefficients[z],F);w++}else if(U.isSunLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Y=U.shadow,ne=n.get(U);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=ne,i.sunShadowMap[x]=W;const Me=Y.getViewportCount();for(let Le=0;Le<Me;Le++)i.sunShadowMatrix[M+Le]=Y.getMatrix(Le),i.sunShadowCascade[M+Le]=Y._cascadeData[Le];M+=Me,x++}i.sun[h]=z,h++}else if(U.isDirectionalLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Y=U.shadow,ne=n.get(U);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=U.shadow.matrix,R++}i.directional[g]=z,g++}else if(U.isSpotLight){const z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(k).multiplyScalar(F),z.distance=L,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,i.spot[m]=z;const Y=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,Y.updateMatrices(U),U.castShadow&&N++),i.spotLightMatrix[m]=Y.matrix,U.castShadow){const ne=n.get(U);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.spotShadow[m]=ne,i.spotShadowMap[m]=W,v++}m++}else if(U.isRectAreaLight){const z=e.get(U);z.color.copy(k).multiplyScalar(F),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=z,S++}else if(U.isPointLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){const Y=U.shadow,ne=n.get(U);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,i.pointShadow[u]=ne,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=U.shadow.matrix,A++}i.point[u]=z,u++}else if(U.isHemisphereLight){const z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(F),z.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[y]=z,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;const I=i.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==u||I.spotLength!==m||I.rectAreaLength!==S||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==w)&&(i.sun.length=h,i.directional.length=g,i.spot.length=m,i.rectArea.length=S,i.point.length=u,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=w,I.sunLength=h,I.directionalLength=g,I.pointLength=u,I.spotLength=m,I.rectAreaLength=S,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=w,i.version=wC++)}function o(c,d){let p=0,f=0,h=0,x=0,M=0,g=0;const u=d.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const y=c[m];if(y.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(u),p++}else if(y.isDirectionalLight){const R=i.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(u),f++}else if(y.isSpotLight){const R=i.spot[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(u),x++}else if(y.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),r.identity(),s.copy(y.matrixWorld),s.premultiply(u),r.extractRotation(s),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const R=i.point[h];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),h++}else if(y.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(u),g++}}}return{setup:l,setupView:o,state:i}}function O0(t){const e=new NC(t),n=[],i=[],a=[];function s(p){d.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function l(p){i.push(p)}function o(){e.setup(n),a.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(n,p)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:l}}function LC(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let l;return r===void 0?(l=new O0(t),e.set(a,[l])):s>=r.length?(l=new O0(t),r.push(l)):l=r[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const UC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OC=`uniform sampler2D shadow_pass;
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
}`,PC=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],IC=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],P0=new Lt,Qr=new X,zf=new X;function FC(t,e,n){let i=new Jc;const a=new nt,s=new nt,r=new Nt,l=new $b,o=new eT,c={},d=n.maxTextureSize,p={[gs]:Dn,[Dn]:gs,[Wi]:Wi},f=new Ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:UC,fragmentShader:OC}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const x=new mi;x.setAttribute("position",new za(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xs(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let u=this.type;this.render=function(A,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===BE&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);const N=t.getRenderTarget(),w=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),H=t.state;H.setBlending(ur),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const q=u!==this.type;q&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=A.length;U<k;U++){const F=A[U],L=F.shadow;if(L===void 0){Oe("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);const W=L.getFrameExtents();a.multiply(W),s.copy(L.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/W.x),a.x=s.x*W.x,L.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/W.y),a.y=s.y*W.y,L.mapSize.y=s.y));const z=t.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||q===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===il){if(F.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ri(a.x,a.y,{format:_s,type:wi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new Tr(a.x,a.y,bi),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=Xa,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un}else F.isPointLight?(L.map=new Wp(a.x),L.map.depthTexture=new _S(a.x,Ci)):(L.map=new Ri(a.x,a.y),L.map.depthTexture=new Tr(a.x,a.y,Ci)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=Xa,this.type===cc?(L.map.depthTexture.compareFunction=z?oS:lS,L.map.depthTexture.minFilter=Cn,L.map.depthTexture.magFilter=Cn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==a.x||L.map.height!==a.y)&&L.map.setSize(a.x,a.y);const Y=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();F.isPointLight!==!0&&L.updateMatrices(F,E);const ne=L.camera.layers.mask&4294967294?L.camera.layers:E.layers;for(let Me=0;Me<Y;Me++){const Le=L.getCamera(Me);if(F.isPointLight){const Z=L.camera,de=L.matrix,ye=F.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Qr.setFromMatrixPosition(F.matrixWorld),Z.position.copy(Qr),zf.copy(Z.position),zf.add(PC[Me]),Z.up.copy(IC[Me]),Z.lookAt(zf),Z.updateMatrixWorld(),de.makeTranslation(-Qr.x,-Qr.y,-Qr.z),P0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),L._frustum.setFromProjectionMatrix(P0,Z.coordinateSystem,Z.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)t.setRenderTarget(L.map,Me),t.clear();else{Me===0&&(t.setRenderTarget(L.map),t.clear());const Z=L.getViewport(Me);r.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),H.viewport(r)}i=L.getFrustum(Me),y(v,E,Le,F,ne,this.type)}L.isPointLightShadow!==!0&&this.type===il&&m(L,E),L.needsUpdate=!1}u=this.type,g.needsUpdate=!1,t.setRenderTarget(N,w,I)};function m(A,v){const E=e.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ri(a.x,a.y,{format:_s,type:wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,E,f,M,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,E,h,M,null)}function S(A,v,E,N){let w=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?o:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const H=w.uuid,q=v.uuid;let U=c[H];U===void 0&&(U={},c[H]=U);let k=U[q];k===void 0&&(k=w.clone(),U[q]=k,v.addEventListener("dispose",R)),w=k}if(w.visible=v.visible,w.wireframe=v.wireframe,N===il?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:p[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=t.properties.get(w);H.light=E}return w}function y(A,v,E,N,w,I){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===il)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const U=e.update(A),k=A.material;if(Array.isArray(k)){const F=U.groups;for(let L=0,W=F.length;L<W;L++){const z=F[L],Y=k[z.materialIndex];if(Y&&Y.visible){const ne=S(A,Y,N,I);A.onBeforeShadow(t,A,v,E,U,ne,z),t.renderBufferDirect(E,null,U,ne,A,z),A.onAfterShadow(t,A,v,E,U,ne,z)}}}else if(k.visible){const F=S(A,k,N,I);A.onBeforeShadow(t,A,v,E,U,F,null),t.renderBufferDirect(E,null,U,F,A,null),A.onAfterShadow(t,A,v,E,U,F,null)}}const q=A.children;for(let U=0,k=q.length;U<k;U++)y(q[U],v,E,N,w,I)}function R(A){A.target.removeEventListener("dispose",R);for(const E in c){const N=c[E],w=A.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function BC(t,e){function n(){let D=!1;const $=new Nt;let K=null;const fe=new Nt(0,0,0,0);return{setMask:function(re){K!==re&&!D&&(t.colorMask(re,re,re,re),K=re)},setLocked:function(re){D=re},setClear:function(re,ce,Ce,We,se){se===!0&&(re*=We,ce*=We,Ce*=We),$.set(re,ce,Ce,We),fe.equals($)===!1&&(t.clearColor(re,ce,Ce,We),fe.copy($))},reset:function(){D=!1,K=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,K=null,fe=null,re=null;return{setReversed:function(ce){if($!==ce){const Ce=e.get("EXT_clip_control");ce?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),$=ce;const We=re;re=null,this.setClear(We)}},getReversed:function(){return $},setTest:function(ce){ce?le(t.DEPTH_TEST):Ie(t.DEPTH_TEST)},setMask:function(ce){K!==ce&&!D&&(t.depthMask(ce),K=ce)},setFunc:function(ce){if($&&(ce=gb[ce]),fe!==ce){switch(ce){case Gd:t.depthFunc(t.NEVER);break;case Vd:t.depthFunc(t.ALWAYS);break;case kd:t.depthFunc(t.LESS);break;case Ol:t.depthFunc(t.LEQUAL);break;case Xd:t.depthFunc(t.EQUAL);break;case Wd:t.depthFunc(t.GEQUAL);break;case jd:t.depthFunc(t.GREATER);break;case qd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}fe=ce}},setLocked:function(ce){D=ce},setClear:function(ce){re!==ce&&(re=ce,$&&(ce=1-ce),t.clearDepth(ce))},reset:function(){D=!1,K=null,fe=null,re=null,$=!1}}}function a(){let D=!1,$=null,K=null,fe=null,re=null,ce=null,Ce=null,We=null,se=null;return{setTest:function(De){D||(De?le(t.STENCIL_TEST):Ie(t.STENCIL_TEST))},setMask:function(De){$!==De&&!D&&(t.stencilMask(De),$=De)},setFunc:function(De,ke,_e){(K!==De||fe!==ke||re!==_e)&&(t.stencilFunc(De,ke,_e),K=De,fe=ke,re=_e)},setOp:function(De,ke,_e){(ce!==De||Ce!==ke||We!==_e)&&(t.stencilOp(De,ke,_e),ce=De,Ce=ke,We=_e)},setLocked:function(De){D=De},setClear:function(De){se!==De&&(t.clearStencil(De),se=De)},reset:function(){D=!1,$=null,K=null,fe=null,re=null,ce=null,Ce=null,We=null,se=null}}}const s=new n,r=new i,l=new a;let o={};const c=new WeakMap;let d={},p={},f={},h=new WeakMap,x=[],M=null,g=!1,u=null,m=null,S=null,y=null,R=null,A=null,v=null,E=new rt(0,0,0),N=0,w=!1,I=null,H=null,q=null,U=null,k=null;const F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,W=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=W>=2);let Y=null,ne={};const Me=t.getParameter(t.SCISSOR_BOX),Le=t.getParameter(t.VIEWPORT),Z=new Nt().fromArray(Me),de=new Nt().fromArray(Le);function ye(D,$,K,fe){const re=new Uint8Array(4),ce=t.createTexture();t.bindTexture(D,ce),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ce=0;Ce<K;Ce++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,re):t.texImage2D($+Ce,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,re);return ce}const we={};we[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),we[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),we[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),l.setClear(0),le(t.DEPTH_TEST),r.setFunc(Ol),an(!1),Ge(Pg),le(t.CULL_FACE),Wt(ur);function le(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function Ie(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function Ct(D,$){return f[D]!==$?(t.bindFramebuffer(D,$),f[D]=$,D===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=$),D===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=$),!0):!1}function ae(D,$){let K=x,fe=!1;if(D){K=h.get($),K===void 0&&(K=[],h.set($,K));const re=D.textures;if(K.length!==re.length||K[0]!==t.COLOR_ATTACHMENT0){for(let ce=0,Ce=re.length;ce<Ce;ce++)K[ce]=t.COLOR_ATTACHMENT0+ce;K.length=re.length,fe=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,fe=!0);fe&&t.drawBuffers(K)}function at(D){return M!==D?(t.useProgram(D),M=D,!0):!1}const st={[ss]:t.FUNC_ADD,[zE]:t.FUNC_SUBTRACT,[HE]:t.FUNC_REVERSE_SUBTRACT};st[GE]=t.MIN,st[VE]=t.MAX;const Xe={[kE]:t.ZERO,[Hd]:t.ONE,[XE]:t.SRC_COLOR,[Up]:t.SRC_ALPHA,[KE]:t.SRC_ALPHA_SATURATE,[YE]:t.DST_COLOR,[jE]:t.DST_ALPHA,[WE]:t.ONE_MINUS_SRC_COLOR,[Wc]:t.ONE_MINUS_SRC_ALPHA,[ZE]:t.ONE_MINUS_DST_COLOR,[qE]:t.ONE_MINUS_DST_ALPHA,[QE]:t.CONSTANT_COLOR,[JE]:t.ONE_MINUS_CONSTANT_COLOR,[$E]:t.CONSTANT_ALPHA,[eb]:t.ONE_MINUS_CONSTANT_ALPHA};function Wt(D,$,K,fe,re,ce,Ce,We,se,De){if(D===ur){g===!0&&(Ie(t.BLEND),g=!1);return}if(g===!1&&(le(t.BLEND),g=!0),D!==Xx){if(D!==u||De!==w){if((m!==ss||R!==ss)&&(t.blendEquation(t.FUNC_ADD),m=ss,R=ss),De)switch(D){case xl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ig:t.blendFunc(t.ONE,t.ONE);break;case Fg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case xl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ig:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fg:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}S=null,y=null,A=null,v=null,E.set(0,0,0),N=0,u=D,w=De}return}re=re||$,ce=ce||K,Ce=Ce||fe,($!==m||re!==R)&&(t.blendEquationSeparate(st[$],st[re]),m=$,R=re),(K!==S||fe!==y||ce!==A||Ce!==v)&&(t.blendFuncSeparate(Xe[K],Xe[fe],Xe[ce],Xe[Ce]),S=K,y=fe,A=ce,v=Ce),(We.equals(E)===!1||se!==N)&&(t.blendColor(We.r,We.g,We.b,se),E.copy(We),N=se),u=D,w=!1}function Pt(D,$){D.side===Wi?Ie(t.CULL_FACE):le(t.CULL_FACE);let K=D.side===Dn;$&&(K=!K),an(K),D.blending===xl&&D.transparent===!1?Wt(ur):Wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const fe=D.stencilWrite;l.setTest(fe),fe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),It(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function an(D){I!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),I=D)}function Ge(D){D!==IE?(le(t.CULL_FACE),D!==H&&(D===Pg?t.cullFace(t.BACK):D===FE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ie(t.CULL_FACE),H=D}function Wn(D){D!==q&&(L&&t.lineWidth(D),q=D)}function It(D,$,K){D?(le(t.POLYGON_OFFSET_FILL),(U!==$||k!==K)&&(U=$,k=K,r.getReversed()&&($=-$,K=-K),t.polygonOffset($,K))):Ie(t.POLYGON_OFFSET_FILL)}function En(D){D?le(t.SCISSOR_TEST):Ie(t.SCISSOR_TEST)}function Ee(D){D===void 0&&(D=t.TEXTURE0+F-1),Y!==D&&(t.activeTexture(D),Y=D)}function Je(D,$,K){K===void 0&&(Y===null?K=t.TEXTURE0+F-1:K=Y);let fe=ne[K];fe===void 0&&(fe={type:void 0,texture:void 0},ne[K]=fe),(fe.type!==D||fe.texture!==$)&&(Y!==K&&(t.activeTexture(K),Y=K),t.bindTexture(D,$||we[D]),fe.type=D,fe.texture=$)}function P(){const D=ne[Y];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function wt(){try{t.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ft(){try{t.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function St(){try{t.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function pe(){try{t.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function jt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Ne(){try{t.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Fe(){try{t.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function C(){try{t.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function b(){try{t.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function G(){try{t.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ie(D){return p[D]!==void 0?p[D]:t.getParameter(D)}function ee(D,$){p[D]!==$&&(t.pixelStorei(D,$),p[D]=$)}function oe(D){Z.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function me(D){de.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function Q(D,$){let K=c.get($);K===void 0&&(K=new WeakMap,c.set($,K));let fe=K.get(D);fe===void 0&&(fe=t.getUniformBlockIndex($,D.name),t.uniformBlockBinding($,fe,fe),K.set(D,fe))}function J(D,$,K){const re=c.get($).get(D);o[re]!==K&&(t.bindBufferBase(t.UNIFORM_BUFFER,re,K),o[re]=K)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},Y=null,ne={},f={},o={},h=new WeakMap,x=[],M=null,g=!1,u=null,m=null,S=null,y=null,R=null,A=null,v=null,E=new rt(0,0,0),N=0,w=!1,I=null,H=null,q=null,U=null,k=null,Z.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),l.reset()}return{buffers:{color:s,depth:r,stencil:l},enable:le,disable:Ie,bindFramebuffer:Ct,drawBuffers:ae,useProgram:at,setBlending:Wt,setMaterial:Pt,setFlipSided:an,setCullFace:Ge,setLineWidth:Wn,setPolygonOffset:It,setScissorTest:En,activeTexture:Ee,bindTexture:Je,unbindTexture:P,compressedTexImage2D:wt,compressedTexImage3D:ft,texImage2D:b,texImage3D:G,pixelStorei:ee,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:J,texStorage2D:Fe,texStorage3D:C,texSubImage2D:St,texSubImage3D:pe,compressedTexSubImage2D:jt,compressedTexSubImage3D:Ne,scissor:oe,viewport:me,reset:ue}}function zC(t,e,n,i,a,s,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,d=new WeakMap,p=new Set;let f;const h=new WeakMap,x=new Set,M=new FinalizationRegistry(C=>x.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,b){return g?new OffscreenCanvas(C,b):Qc("canvas")}function m(C,b,G){let ie=1;const ee=Fe(C);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const oe=Math.floor(ie*ee.width),me=Math.floor(ie*ee.height);f===void 0&&(f=u(oe,me));const Q=b?u(oe,me):f;return Q.width=oe,Q.height=me,Q.getContext("2d").drawImage(C,0,0,oe,me),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+me+")."),Q}else return"data"in C&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){t.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,b,G,ie,ee,oe=!1){if(C!==null){if(t[C]!==void 0)return t[C];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===t.RED&&(G===t.FLOAT&&(Q=t.R32F),G===t.HALF_FLOAT&&(Q=t.R16F),G===t.UNSIGNED_BYTE&&(Q=t.R8),G===t.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),G===t.SHORT&&me&&(Q=me.R16_SNORM_EXT)),b===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.R8UI),G===t.UNSIGNED_SHORT&&(Q=t.R16UI),G===t.UNSIGNED_INT&&(Q=t.R32UI),G===t.BYTE&&(Q=t.R8I),G===t.SHORT&&(Q=t.R16I),G===t.INT&&(Q=t.R32I)),b===t.RG&&(G===t.FLOAT&&(Q=t.RG32F),G===t.HALF_FLOAT&&(Q=t.RG16F),G===t.UNSIGNED_BYTE&&(Q=t.RG8),G===t.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),G===t.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RG8UI),G===t.UNSIGNED_SHORT&&(Q=t.RG16UI),G===t.UNSIGNED_INT&&(Q=t.RG32UI),G===t.BYTE&&(Q=t.RG8I),G===t.SHORT&&(Q=t.RG16I),G===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),G===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),G===t.UNSIGNED_INT&&(Q=t.RGB32UI),G===t.BYTE&&(Q=t.RGB8I),G===t.SHORT&&(Q=t.RGB16I),G===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),G===t.UNSIGNED_INT&&(Q=t.RGBA32UI),G===t.BYTE&&(Q=t.RGBA8I),G===t.SHORT&&(Q=t.RGBA16I),G===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&(G===t.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),G===t.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),G===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),b===t.RGBA){const J=oe?Zc:$e.getTransfer(ee);G===t.FLOAT&&(Q=t.RGBA32F),G===t.HALF_FLOAT&&(Q=t.RGBA16F),G===t.UNSIGNED_BYTE&&(Q=J===ht?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),G===t.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),G===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(C,b){let G;return C?b===null||b===Ci||b===br?G=t.DEPTH24_STENCIL8:b===bi?G=t.DEPTH32F_STENCIL8:b===Il&&(G=t.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ci||b===br?G=t.DEPTH_COMPONENT24:b===bi?G=t.DEPTH_COMPONENT32F:b===Il&&(G=t.DEPTH_COMPONENT16),G}function E(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){const b=new WeakRef(C);i.get(C).__ref=b,x.add(b),M.register(C,b,b)}function w(C){const b=i.get(C).__ref;b!==void 0&&(x.delete(b),M.unregister(b))}function I(C){q(C.target)}function H(C){U(C.target)}function q(C){C.removeEventListener("dispose",I),w(C),F(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&p.delete(C)}function U(C){C.removeEventListener("dispose",H),w(C),W(C)}function k(){for(const C of x){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):q(b))}x.clear(),p.clear()}function F(C){const b=i.get(C);if(b.__webglInit===void 0)return;const G=C.source,ie=h.get(G);if(ie){const ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&L(C),Object.keys(ie).length===0&&h.delete(G)}i.remove(C)}function L(C){const b=i.get(C);t.deleteTexture(b.__webglTexture);const G=C.source,ie=h.get(G);delete ie[b.__cacheKey],r.memory.textures--}function W(C){const b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&q(G),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let oe=0;oe<b.__webglFramebuffer[ee].length;oe++)t.deleteFramebuffer(b.__webglFramebuffer[ee][oe]);else t.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)t.deleteFramebuffer(b.__webglFramebuffer[ee]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ie=C.textures;for(let ee=0,oe=ie.length;ee<oe;ee++){const me=i.get(ie[ee]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),r.memory.textures--),i.remove(ie[ee])}i.remove(C)}let z=0;function Y(){z=0}function ne(){return z}function Me(C){z=C}function Le(){const C=z;return C>=a.maxTextures&&Oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),z+=1,C}function Z(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function de(C,b){const G=i.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const ie=C.image;if(ie===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+b)}function ye(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Pt(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+b)}function we(C,b){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Pt(G,C,b);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+b)}function le(C,b){const G=i.get(C);if(C.version>0&&G.__version!==C.version){an(G,C,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+b)}const Ie={[Yd]:t.REPEAT,[Zi]:t.CLAMP_TO_EDGE,[Zd]:t.MIRRORED_REPEAT},Ct={[un]:t.NEAREST,[ib]:t.NEAREST_MIPMAP_NEAREST,[So]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[hf]:t.LINEAR_MIPMAP_NEAREST,[Ca]:t.LINEAR_MIPMAP_LINEAR},ae={[lb]:t.NEVER,[cS]:t.ALWAYS,[ob]:t.LESS,[lS]:t.LEQUAL,[cb]:t.EQUAL,[oS]:t.GEQUAL,[ub]:t.GREATER,[fb]:t.NOTEQUAL};function at(C,b){if(b.type===bi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===hf||b.magFilter===So||b.magFilter===Ca||b.minFilter===Cn||b.minFilter===hf||b.minFilter===So||b.minFilter===Ca)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Ie[b.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ie[b.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ie[b.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Ct[b.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Ct[b.minFilter]),b.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==So&&b.minFilter!==Ca||b.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function st(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),N(b));const ie=b.source;let ee=h.get(ie);ee===void 0&&(ee={},h.set(ie,ee));const oe=Z(b);if(oe!==C.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ee[oe].usedTimes++;const me=ee[C.__cacheKey];me!==void 0&&(ee[C.__cacheKey].usedTimes--,me.usedTimes===0&&L(b)),C.__cacheKey=oe,C.__webglTexture=ee[oe].texture}return G}function Xe(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Wt(C,b,G,ie){const oe=C.updateRanges;if(oe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,G,ie,b.data);else{oe.sort((D,$)=>D.start-$.start);let me=0;for(let D=1;D<oe.length;D++){const $=oe[me],K=oe[D],fe=$.start+$.count,re=Xe(K.start,b.width,4),ce=Xe($.start,b.width,4);K.start<=fe+1&&re===ce&&Xe(K.start+K.count-1,b.width,4)===re?$.count=Math.max($.count,K.start+K.count-$.start):(++me,oe[me]=K)}oe.length=me+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let D=0,$=oe.length;D<$;D++){const K=oe[D],fe=Math.floor(K.start/4),re=Math.ceil(K.count/4),ce=fe%b.width,Ce=Math.floor(fe/b.width),We=re,se=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(t.TEXTURE_2D,0,ce,Ce,We,se,G,ie,b.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function Pt(C,b,G){let ie=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=t.TEXTURE_3D);const ee=st(C,b),oe=b.source;n.bindTexture(ie,C.__webglTexture,t.TEXTURE0+G);const me=i.get(oe);if(oe.version!==me.__version||ee===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const se=$e.getPrimaries($e.workingColorSpace),De=b.colorSpace===ya?null:$e.getPrimaries(b.colorSpace),ke=b.colorSpace===ya||se===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let J=m(b.image,!1,a.maxTextureSize);J=Ne(b,J);const ue=s.convert(b.format,b.colorSpace),D=s.convert(b.type);let $=A(b.internalFormat,ue,D,b.normalized,b.colorSpace,b.isVideoTexture);at(ie,b);let K;const fe=b.mipmaps,re=b.isVideoTexture!==!0,ce=me.__version===void 0||ee===!0,Ce=oe.dataReady,We=E(b,J);if(b.isDepthTexture)$=v(b.format===wa,b.type),ce&&(re?n.texStorage2D(t.TEXTURE_2D,1,$,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,$,J.width,J.height,0,ue,D,null));else if(b.isDataTexture)if(fe.length>0){re&&ce&&n.texStorage2D(t.TEXTURE_2D,We,$,fe[0].width,fe[0].height);for(let se=0,De=fe.length;se<De;se++)K=fe[se],re?Ce&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,D,K.data):n.texImage2D(t.TEXTURE_2D,se,$,K.width,K.height,0,ue,D,K.data);b.generateMipmaps=!1}else re?(ce&&n.texStorage2D(t.TEXTURE_2D,We,$,J.width,J.height),Ce&&Wt(b,J,ue,D)):n.texImage2D(t.TEXTURE_2D,0,$,J.width,J.height,0,ue,D,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&ce&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,$,fe[0].width,fe[0].height,J.depth);for(let se=0,De=fe.length;se<De;se++)if(K=fe[se],b.format!==Ti)if(ue!==null)if(re){if(Ce)if(b.layerUpdates.size>0){const ke=p0(K.width,K.height,b.format,b.type);for(const _e of b.layerUpdates){const dt=K.data.subarray(_e*ke/K.data.BYTES_PER_ELEMENT,(_e+1)*ke/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,_e,K.width,K.height,1,ue,dt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,J.depth,ue,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,$,K.width,K.height,J.depth,0,K.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ce&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,J.depth,ue,D,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,$,K.width,K.height,J.depth,0,ue,D,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&ce&&n.texStorage2D(t.TEXTURE_2D,We,$,fe[0].width,fe[0].height);for(let se=0,De=fe.length;se<De;se++)K=fe[se],b.format!==Ti?ue!==null?re?Ce&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,K.data):n.compressedTexImage2D(t.TEXTURE_2D,se,$,K.width,K.height,0,K.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ce&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,D,K.data):n.texImage2D(t.TEXTURE_2D,se,$,K.width,K.height,0,ue,D,K.data)}else if(b.isDataArrayTexture)if(re){if(ce&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,$,J.width,J.height,J.depth),Ce)if(b.layerUpdates.size>0){const se=p0(J.width,J.height,b.format,b.type);for(const De of b.layerUpdates){const ke=J.data.subarray(De*se/J.data.BYTES_PER_ELEMENT,(De+1)*se/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,De,J.width,J.height,1,ue,D,ke)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,D,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ue,D,J.data);else if(b.isData3DTexture)re?(ce&&n.texStorage3D(t.TEXTURE_3D,We,$,J.width,J.height,J.depth),Ce&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,D,J.data)):n.texImage3D(t.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ue,D,J.data);else if(b.isFramebufferTexture){if(ce)if(re)n.texStorage2D(t.TEXTURE_2D,We,$,J.width,J.height);else{let se=J.width,De=J.height;for(let ke=0;ke<We;ke++)n.texImage2D(t.TEXTURE_2D,ke,$,se,De,0,ue,D,null),se>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const se=t.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),J.parentNode!==se){se.appendChild(J),p.add(b),se.onpaint=De=>{const ke=De.changedElements;for(const _e of p)ke.includes(_e.image)&&(_e.needsUpdate=!0)},se.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,J);else{const ke=t.RGBA,_e=t.RGBA,dt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ke,_e,dt,J)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(fe.length>0){if(re&&ce){const se=Fe(fe[0]);n.texStorage2D(t.TEXTURE_2D,We,$,se.width,se.height)}for(let se=0,De=fe.length;se<De;se++)K=fe[se],re?Ce&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,ue,D,K):n.texImage2D(t.TEXTURE_2D,se,$,ue,D,K);b.generateMipmaps=!1}else if(re){if(ce){const se=Fe(J);n.texStorage2D(t.TEXTURE_2D,We,$,se.width,se.height)}Ce&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,D,J)}else n.texImage2D(t.TEXTURE_2D,0,$,ue,D,J);S(b)&&b.mipmapsAutoUpdate===!0&&y(ie),me.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function an(C,b,G){if(b.image.length!==6)return;const ie=st(C,b),ee=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+G);const oe=i.get(ee);if(ee.version!==oe.__version||ie===!0){n.activeTexture(t.TEXTURE0+G);const me=$e.getPrimaries($e.workingColorSpace),Q=b.colorSpace===ya?null:$e.getPrimaries(b.colorSpace),J=b.colorSpace===ya||me===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ue=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,$=[];for(let _e=0;_e<6;_e++)!ue&&!D?$[_e]=m(b.image[_e],!0,a.maxCubemapSize):$[_e]=D?b.image[_e].image:b.image[_e],$[_e]=Ne(b,$[_e]);const K=$[0],fe=s.convert(b.format,b.colorSpace),re=s.convert(b.type);let ce=A(b.internalFormat,fe,re,b.normalized,b.colorSpace);const Ce=b.isVideoTexture!==!0,We=oe.__version===void 0||ie===!0,se=ee.dataReady;let De=E(b,K);at(t.TEXTURE_CUBE_MAP,b);let ke;if(b.isDepthTexture){if(ce=v(b.format===wa,b.type),We)if(Ce)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ce,K.width,K.height);else for(let _e=0;_e<6;_e++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,K.width,K.height,0,fe,re,null)}else if(ue){Ce&&We&&n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ce,K.width,K.height);for(let _e=0;_e<6;_e++){ke=$[_e].mipmaps;for(let dt=0;dt<ke.length;dt++){const Qt=ke[dt];b.format!==Ti?fe!==null?Ce?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,Qt.width,Qt.height,fe,Qt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,ce,Qt.width,Qt.height,0,Qt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,0,0,Qt.width,Qt.height,fe,re,Qt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt,ce,Qt.width,Qt.height,0,fe,re,Qt.data)}}}else{if(ke=b.mipmaps,Ce&&We){ke.length>0&&De++;const _e=Fe($[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Ce?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,$[_e].width,$[_e].height,fe,re,$[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,$[_e].width,$[_e].height,0,fe,re,$[_e].data);for(let dt=0;dt<ke.length;dt++){const la=ke[dt].image[_e].image;Ce?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,la.width,la.height,fe,re,la.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,ce,la.width,la.height,0,fe,re,la.data)}}else{Ce?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,re,$[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,fe,re,$[_e]);for(let dt=0;dt<ke.length;dt++){const Qt=ke[dt];Ce?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,0,0,fe,re,Qt.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,dt+1,ce,fe,re,Qt.image[_e])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),oe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ge(C,b,G,ie,ee,oe){const me=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),J=A(G.internalFormat,me,Q,G.normalized,G.colorSpace),ue=i.get(b),D=i.get(G);if(D.__renderTarget=b,!ue.__hasExternalTextures){const $=Math.max(1,b.width>>oe),K=Math.max(1,b.height>>oe);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,oe,J,$,K,b.depth,0,me,Q,null):n.texImage2D(ee,oe,J,$,K,0,me,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),pe(b)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,ee,D.__webglTexture,0,St(b)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,ee,D.__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wn(C,b,G){if(t.bindRenderbuffer(t.RENDERBUFFER,C),b.depthBuffer){const ie=b.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,oe=v(b.stencilBuffer,ee),me=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;pe(b)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(b),oe,b.width,b.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(b),oe,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,oe,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,C)}else{const ie=b.textures;for(let ee=0;ee<ie.length;ee++){const oe=ie[ee],me=s.convert(oe.format,oe.colorSpace),Q=s.convert(oe.type),J=A(oe.internalFormat,me,Q,oe.normalized,oe.colorSpace);pe(b)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(b),J,b.width,b.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(b),J,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,J,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function It(C,b,G){const ie=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(b.depthTexture);ee.__renderTarget=b;const oe=ie?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||oe.width!==b.width||oe.height!==b.height)&&(oe.width=b.width,oe.height=b.height,b.depthTexture.needsUpdate=!0),ie?le(b.depthTexture,0):de(b.depthTexture,0);const me=ee.__webglTexture,Q=St(b),J=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,ue=b.depthTexture.format===wa?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xa)pe(b)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,J,me,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,ue,J,me,0);else if(b.depthTexture.format===wa)pe(b)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,J,me,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,ue,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(C){const b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ie=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ie}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)It(b.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?It(b.__webglFramebuffer[0],C,0):It(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=t.createRenderbuffer(),Wn(b.__webglDepthbuffer[ie],C,!1);else{const ee=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Wn(b.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,oe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ee(C,b,G){const ie=i.get(C);b!==void 0&&Ge(ie.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&En(C)}function Je(C){const b=C.texture,G=i.get(C),ie=i.get(b);C.addEventListener("dispose",H),N(C);const ee=C.textures,oe=C.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=b.version,r.memory.textures++),oe){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[Q][J]=t.createFramebuffer()}else G.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Q]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(me)for(let Q=0,J=ee.length;Q<J;Q++){const ue=i.get(ee[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),r.memory.textures++)}if(C.samples>0&&pe(C)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){const J=ee[Q];G.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);const ue=s.convert(J.format,J.colorSpace),D=s.convert(J.type),$=A(J.internalFormat,ue,D,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=St(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,$,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),Wn(G.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),at(t.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Ge(G.__webglFramebuffer[Q][J],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else Ge(G.__webglFramebuffer[Q],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?y(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(me){for(let Q=0,J=ee.length;Q<J;Q++){const ue=ee[Q],D=i.get(ue);let $=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,D.__webglTexture),at($,ue),Ge(G.__webglFramebuffer,C,ue,t.COLOR_ATTACHMENT0+Q,$,0),S(ue)&&y($)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,ie.__webglTexture),at(Q,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Ge(G.__webglFramebuffer[J],C,b,t.COLOR_ATTACHMENT0,Q,J);else Ge(G.__webglFramebuffer,C,b,t.COLOR_ATTACHMENT0,Q,0);S(b)?y(Q):b.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&En(C)}function P(C){const b=C.textures;for(let G=0,ie=b.length;G<ie;G++){const ee=b[G];if(S(ee)&&ee.mipmapsAutoUpdate===!0){const oe=R(C),me=i.get(ee).__webglTexture;n.bindTexture(oe,me),y(oe),n.unbindTexture()}}}const wt=[];function ft(C){if(C.samples>0){if(pe(C)===!1){const b=C.textures,G=C.width,ie=C.height;let ee=t.COLOR_BUFFER_BIT;const oe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(C),Q=b.length>1;if(Q)for(let ue=0;ue<b.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<b.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const D=i.get(b[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,t.NEAREST),o===!0&&(wt.length=0,wt.push(t.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&wt.push(oe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,wt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<b.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const D=i.get(b[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){const b=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function St(C){return Math.min(a.maxSamples,C.samples)}function pe(C){const b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function jt(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Ne(C,b){const G=C.colorSpace,ie=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Yc&&G!==ya&&($e.getTransfer(G)===ht?(ie!==Ti||ee!==ti)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",G)),b}function Fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=Me,this.setTexture2D=de,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=le,this.rebindTextures=Ee,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=pe,this.dispose=k}function HC(t,e){function n(i,a=ya){let s;const r=$e.getTransfer(a);if(i===ti)return t.UNSIGNED_BYTE;if(i===Pp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ip)return t.UNSIGNED_SHORT_5_5_5_1;if(i===nS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===iS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===eS)return t.BYTE;if(i===tS)return t.SHORT;if(i===Il)return t.UNSIGNED_SHORT;if(i===Op)return t.INT;if(i===Ci)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===wi)return t.HALF_FLOAT;if(i===aS)return t.ALPHA;if(i===sS)return t.RGB;if(i===Ti)return t.RGBA;if(i===Xa)return t.DEPTH_COMPONENT;if(i===wa)return t.DEPTH_STENCIL;if(i===rS)return t.RED;if(i===Fp)return t.RED_INTEGER;if(i===_s)return t.RG;if(i===Bp)return t.RG_INTEGER;if(i===zp)return t.RGBA_INTEGER;if(i===uc||i===fc||i===dc||i===hc)if(r===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kd||i===Qd||i===Jd||i===$d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===th||i===nh||i===ih||i===ah||i===jc||i===sh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===eh||i===th)return r===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return s.COMPRESSED_R11_EAC;if(i===ah)return s.COMPRESSED_SIGNED_R11_EAC;if(i===jc)return s.COMPRESSED_RG11_EAC;if(i===sh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rh||i===lh||i===oh||i===ch||i===uh||i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===Mh||i===yh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sh)return r===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===bh||i===qc||i===Th)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Eh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const GC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VC=`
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

}`;class kC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new vS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ss({vertexShader:GC,fragmentShader:VC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xs(new yu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XC extends As{constructor(e,n){super();const i=this;let a=null,s=1,r=null,l="local-floor",o=1,c=null,d=null,p=null,f=null,h=null,x=null;const M=typeof XRWebGLBinding<"u",g=new kC,u={},m=n.getContextAttributes();let S=null,y=null;const R=[],A=[],v=new nt;let E=null,N=null;const w=new xi;w.viewport=new Nt;const I=new xi;I.viewport=new Nt;const H=[w,I],q=new nT;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=R[Z];return de===void 0&&(de=new yf,R[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=R[Z];return de===void 0&&(de=new yf,R[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=R[Z];return de===void 0&&(de=new yf,R[Z]=de),de.getHandSpace()};function F(Z){const de=A.indexOf(Z.inputSource);if(de===-1)return;const ye=R[de];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||r),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",L),a.removeEventListener("inputsourceschange",W);for(let Z=0;Z<R.length;Z++){const de=A[Z];de!==null&&(A[Z]=null,R[Z].disconnect(de))}U=null,k=null,g.reset();for(const Z in u)delete u[Z];if(e.setRenderTarget(S),h=null,f=null,p=null,a=null,y=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),N!==null){const Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",L),a.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,le=null;m.depth&&(le=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=m.stencil?wa:Xa,we=m.stencil?br:Ci);const Ie={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(Ie),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ri(f.textureWidth,f.textureHeight,{format:Ti,type:ti,depthTexture:new Tr(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,n,ye),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ri(h.framebufferWidth,h.framebufferHeight,{format:Ti,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await a.requestReferenceSpace(l),Le.setContext(a),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let de=0;de<Z.removed.length;de++){const ye=Z.removed[de],we=A.indexOf(ye);we>=0&&(A[we]=null,R[we].disconnect(ye))}for(let de=0;de<Z.added.length;de++){const ye=Z.added[de];let we=A.indexOf(ye);if(we===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=A.length){A.push(ye),we=Ie;break}else if(A[Ie]===null){A[Ie]=ye,we=Ie;break}if(we===-1)break}const le=R[we];le&&le.connect(ye)}}function z(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let de=Z.near,ye=Z.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),q.near=I.near=w.near=de,q.far=I.far=w.far=ye,(U!==q.near||k!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),U=q.near,k=q.far),q.layers.mask=Z.layers.mask|6,w.layers.mask=q.layers.mask&-5,I.layers.mask=q.layers.mask&-3;const we=Z.parent,le=q.cameras;z(q,we);for(let Ie=0;Ie<le.length;Ie++)z(le[Ie],we);q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,q,we)};function Y(Z,de,ye){ye===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ah*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&h===null))return o},this.setFoveation=function(Z){o=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(Z){return u[Z]};let ne=null;function Me(Z,de){if(d=de.getViewerPose(c||r),x=de,d!==null){const ye=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let we=!1;ye.length!==q.cameras.length&&(q.cameras.length=0,we=!0);for(let ae=0;ae<ye.length;ae++){const at=ye[ae];let st=null;if(h!==null)st=h.getViewport(at);else{const Wt=p.getViewSubImage(f,at);st=Wt.viewport,ae===0&&(e.setRenderTargetTextures(y,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(y))}let Xe=H[ae];Xe===void 0&&(Xe=new xi,Xe.layers.enable(ae),Xe.viewport=new Nt,H[ae]=Xe),Xe.matrix.fromArray(at.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(at.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(st.x,st.y,st.width,st.height),ae===0&&(q.matrix.copy(Xe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),we===!0&&q.cameras.push(Xe)}const le=a.enabledFeatures;if(le&&le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const ae=p.getDepthInformation(ye[0]);ae&&ae.isValid&&ae.texture&&g.init(ae,a.renderState)}if(le&&le.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let ae=0;ae<ye.length;ae++){const at=ye[ae].camera;if(at){let st=u[at];st||(st=new vS,u[at]=st);const Xe=p.getCameraImage(at);st.sourceTexture=Xe}}}}for(let ye=0;ye<R.length;ye++){const we=A[ye],le=R[ye];we!==null&&le!==void 0&&le.update(we,de,c||r)}ne&&ne(Z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),x=null}const Le=new MS;Le.setAnimationLoop(Me),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const WC=new Lt,NS=new Be;NS.set(-1,0,0,0,1,0,0,0,1);function jC(t,e){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,xS(t)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function a(g,u,m,S,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(g,u):u.isMeshLambertMaterial?(s(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(g,u),p(g,u)):u.isMeshPhongMaterial?(s(g,u),d(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(g,u),f(g,u),u.isMeshPhysicalMaterial&&h(g,u,y)):u.isMeshMatcapMaterial?(s(g,u),x(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),M(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&l(g,u)):u.isPointsMaterial?o(g,u,m,S):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Dn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Dn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const m=e.get(u),S=m.envMap,y=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(WC.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(NS),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function l(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function o(g,u,m,S){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=S*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function d(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function h(g,u,m){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function M(g,u){const m=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function qC(t,e,n,i){let a={},s={};function r(m,S){const y=S.program;i.uniformBlockBinding(m,y,a[m.id])}function l(m,S){let y=a[m.id];y===void 0&&(x(m),y=o(m),a[m.id]=y,m.addEventListener("dispose",g));const R=S.program;i.updateUBOMapping(m,R);const A=e.render.frame;s[m.id]!==A&&(c(m),s[m.id]=A)}function o(m){const S=t.createBuffer(),y=m.__size,R=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,R),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(m){const S=a[m.id],y=m.uniforms,R=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,v=y.length;A<v;A++){const E=y[A];if(Array.isArray(E))for(let N=0,w=E.length;N<w;N++)d(E[N],A,N,R);else d(E,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,S,y,R){if(f(m,S,y,R)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const w=v[N],I=M(w,!0);p(w,m.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function f(m,S,y,R){const A=m.value,v=S+"_"+y;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);const E=R[v];let N=!1;for(let w=0;w<A.length;w++)h(A[w],E,w)===!0&&(N=!0);return N}return h(A,R,v)}function h(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{const R=S[y];if(typeof m=="number"||typeof m=="boolean"){if(R!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(R.equals(m)===!1)return R.copy(m),!0}}return!1}function x(m){const S=m.uniforms;let y=0;const R=16;for(let v=0,E=S.length;v<E;v++){const N=Array.isArray(S[v])?S[v]:[S[v]];for(let w=0,I=N.length;w<I;w++){const H=N[w],q=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(S[v])||Array.isArray(H.value);let k=y;for(let L=0,W=q.length;L<W;L++){const z=q[L],Y=M(z,U),ne=y%R,Me=ne%Y.boundary,Le=ne+Me;y+=Me,Le!==0&&R-Le<Y.storage&&(y+=R-Le),L===0&&(k=y),y+=Y.storage}const F=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new F((y-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}const A=y%R;return A>0&&(y+=R-A),m.__size=y,m.__cache={},this}function M(m,S){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){const S=m.target;S.removeEventListener("dispose",g),t.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function u(){for(const m in a)t.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:l,dispose:u}}const YC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function ZC(){return vi===null&&(vi=new kb(YC,16,16,_s,wi),vi.name="DFG_LUT",vi.minFilter=Cn,vi.magFilter=Cn,vi.wrapS=Zi,vi.wrapT=Zi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class KC{constructor(e={}){const{canvas:n=pb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ti}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const M=h,g=new Set([zp,Bp,Fp]),u=new Set([ti,Ci,Il,br,Pp,Ip]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const v=[],E=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let I=!1,H=null,q=null,U=null,k=null;this._outputColorSpace=Yn;let F=0,L=0,W=null,z=-1,Y=null;const ne=new Nt,Me=new Nt;let Le=null;const Z=new rt(0);let de=0,ye=n.width,we=n.height,le=1,Ie=null,Ct=null;const ae=new Nt(0,0,ye,we),at=new Nt(0,0,ye,we);let st=!1;const Xe=new Jc,Wt=new kp;let Pt=!1,an=!1;const Ge=new Lt,Wn=new X,It=new Nt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function Je(){return W===null?le:1}let P=i;function wt(T,O){return n.getContext(T,O)}let ft,St,pe,jt,Ne,Fe,C,b,G,ie,ee,oe,me,Q,J,ue,D,$,K,fe,re,ce,Ce;try{const T={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Lp}`),n.addEventListener("webglcontextlost",De,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",_e,!1),P===null){const O="webgl2";if(P=wt(O,T),P===null)throw wt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(T){throw n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),ot("WebGLRenderer: "+T.message),T}function We(){ft=new $1(P),ft.init(),re=new HC(P,ft),St=new V1(P,ft,e,re),pe=new BC(P,ft),St.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),q=P.createFramebuffer(),U=P.createFramebuffer(),k=P.createFramebuffer(),jt=new nR(P),Ne=new bC,Fe=new zC(P,ft,pe,Ne,St,re,jt),C=new J1(w),b=new aT(P),ce=new H1(P,b),G=new eR(P,b,jt,ce),ie=new aR(P,G,b,ce,jt),$=new iR(P,St,Fe),J=new k1(Ne),ee=new EC(w,C,ft,St,ce,J),oe=new jC(w,Ne),me=new AC,Q=new LC(ft),D=new z1(w,C,pe,ie,x,o),ue=new FC(w,ie,St),Ce=new qC(P,jt,St,pe),K=new G1(P,ft,jt),fe=new tR(P,ft,jt),jt.programs=ee.programs,w.capabilities=St,w.extensions=ft,w.properties=Ne,w.renderLists=me,w.shadowMap=ue,w.state=pe,w.info=jt}M!==ti&&(N=new rR(M,n.width,n.height,l,a,s));const se=new XC(w,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ye,we,!1))},this.getSize=function(T){return T.set(ye,we)},this.setSize=function(T,O,j=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,we=O,n.width=Math.floor(T*le),n.height=Math.floor(O*le),j===!0&&(n.style.width=T+"px",n.style.height=O+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ye*le,we*le).floor()},this.setDrawingBufferSize=function(T,O,j){ye=T,we=O,le=j,n.width=Math.floor(T*j),n.height=Math.floor(O*j),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(M===ti){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,O,j,B){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,O,j,B),pe.viewport(ne.copy(ae).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,O,j,B){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,O,j,B),pe.scissor(Me.copy(at).multiplyScalar(Je()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){pe.setScissorTest(st=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,j=!0){let B=0;if(T){let V=!1;if(W!==null){const ge=W.texture.format;V=g.has(ge)}if(V){const ge=W.texture.type,be=u.has(ge),he=D.getClearColor(),Se=D.getClearAlpha(),Re=he.r,ze=he.g,Ze=he.b;be?(m[0]=Re,m[1]=ze,m[2]=Ze,m[3]=Se,P.clearBufferuiv(P.COLOR,0,m)):(S[0]=Re,S[1]=ze,S[2]=Ze,S[3]=Se,P.clearBufferiv(P.COLOR,0,S))}else B|=P.COLOR_BUFFER_BIT}O&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),me.dispose(),Q.dispose(),Fe.dispose(),Ne.dispose(),C.dispose(),ie.dispose(),G.dispose(),ce.dispose(),Ce.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Qp),se.removeEventListener("sessionend",Jp),qa.stop()};function De(T){T.preventDefault(),Vg("WebGLRenderer: Context Lost."),I=!0}function ke(){Vg("WebGLRenderer: Context Restored."),I=!1;const T=jt.autoReset,O=ue.enabled,j=ue.autoUpdate,B=ue.needsUpdate,V=ue.type;We(),jt.autoReset=T,ue.enabled=O,ue.autoUpdate=j,ue.needsUpdate=B,ue.type=V}function _e(T){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){const O=T.target;O.removeEventListener("dispose",dt),Qt(O)}function Qt(T){la(T),Ne.remove(T)}function la(T){const O=Ne.get(T).programs;O!==void 0&&(O.forEach(function(j){ee.releaseProgram(j)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,j,B,V,ge){O===null&&(O=En);const be=V.isMesh&&V.matrixWorld.determinantAffine()<0,he=IS(T,O,j,B,V);pe.setMaterial(B,be);let Se=j.index,Re=1;if(B.wireframe===!0){if(Se=G.getWireframeAttribute(j),Se===void 0)return;Re=2}const ze=j.drawRange,Ze=j.attributes.position;let Te=ze.start*Re,Ke=(ze.start+ze.count)*Re;ge!==null&&(Te=Math.max(Te,ge.start*Re),Ke=Math.min(Ke,(ge.start+ge.count)*Re)),Se!==null?(Te=Math.max(Te,0),Ke=Math.min(Ke,Se.count)):Ze!=null&&(Te=Math.max(Te,0),Ke=Math.min(Ke,Ze.count));const zt=Ke-Te;if(zt<0||zt===1/0)return;ce.setup(V,B,he,j,Se);let Mt,vt=K;if(Se!==null&&(Mt=b.get(Se),vt=fe,vt.setIndex(Mt)),V.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*Je()),vt.setMode(P.LINES)):vt.setMode(P.TRIANGLES);else if(V.isLine){let dn=B.linewidth;dn===void 0&&(dn=1),pe.setLineWidth(dn*Je()),V.isLineSegments?vt.setMode(P.LINES):V.isLineLoop?vt.setMode(P.LINE_LOOP):vt.setMode(P.LINE_STRIP)}else V.isPoints?vt.setMode(P.POINTS):V.isSprite&&vt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const dn=V._multiDrawStarts,Ae=V._multiDrawCounts,gn=V._multiDrawCount,lt=Se?b.get(Se).bytesPerElement:1,Ya=Ne.get(B).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)Ya.setValue(P,"_gl_DrawID",hn),vt.render(dn[hn]/lt,Ae[hn])}else if(V.isInstancedMesh)vt.renderInstances(Te,zt,V.count);else if(j.isInstancedBufferGeometry){const dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,dn);vt.renderInstances(Te,zt,Ae)}else vt.render(Te,zt)};function Kp(T,O,j,B){H!==null&&T.isNodeMaterial&&H.setObject(B,T),Pt===!0&&J.setState(T,j,!1),T.transparent===!0&&T.side===Wi&&T.forceSinglePass===!1?(T.side=Dn,T.needsUpdate=!0,Br(T,O,B),T.side=gs,T.needsUpdate=!0,Br(T,O,B),T.side=Wi):Br(T,O,B)}this.compile=function(T,O,j=null){j===null&&(j=T),H!==null&&H.renderStart(T,O,j),A=Q.get(j),A.init(O),E.push(A),j.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==j&&T.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),an=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,an),Pt===!0&&J.setGlobalState(this.clippingPlanes,O),H!==null&&ue.render(A.state.shadowsArray,j,O);const B=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){const he=ge[be];Kp(he,j,O,V),B.add(he)}else Kp(ge,j,O,V),B.add(ge)}),A=E.pop(),H!==null&&H.renderEnd(),B},this.compileAsync=function(T,O,j=null){const B=this.compile(T,O,j);return new Promise(V=>{function ge(){if(B.forEach(function(be){const Se=Ne.get(be).currentProgram;(Se===void 0||Se.isReady())&&B.delete(be)}),B.size===0){V(T);return}setTimeout(ge,10)}ft.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Tu=null;function OS(T){Tu&&Tu(T)}function Qp(){qa.stop()}function Jp(){qa.start()}const qa=new MS;qa.setAnimationLoop(OS),typeof self<"u"&&qa.setContext(self),this.setAnimationLoop=function(T){Tu=T,se.setAnimationLoop(T),T===null?qa.stop():qa.start()},se.addEventListener("sessionstart",Qp),se.addEventListener("sessionend",Jp),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;H!==null&&H.renderStart(T,O);const j=se.enabled===!0&&se.isPresenting===!0,B=N!==null&&(W===null||j)&&N.begin(w,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,W),A=Q.get(T,E.length),A.init(O),A.state.textureUnits=Fe.getTextureUnits(),E.push(A),Ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Wt.setFromArrayCamera(O):Xe.setFromProjectionMatrix(Ge,di,O.reversedDepth),an=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,an),R=me.get(T,v.length),R.init(),v.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const be=w.xr.getDepthSensingMesh();be!==null&&Au(be,O,-1/0,w.sortObjects)}Au(T,O,0,w.sortObjects),R.finish(),H!==null&&H.updateLights(A.state.lightsArray),w.sortObjects===!0&&R.sort(Ie,Ct),Ee=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ee&&D.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&J.beginShadows();const V=A.state.shadowsArray;if(ue.render(V,T,O),Pt===!0&&J.endShadows(),(B&&N.hasRenderPass())===!1){const be=R.opaque,he=R.transmissive;if(A.setupLights(),O.isArrayCamera){const Se=O.cameras;if(he.length>0)for(let Re=0,ze=Se.length;Re<ze;Re++){const Ze=Se[Re];em(be,he,T,Ze)}Ee&&D.render(T);for(let Re=0,ze=Se.length;Re<ze;Re++){const Ze=Se[Re];$p(R,T,Ze,Ze.viewport)}}else he.length>0&&em(be,he,T,O),Ee&&D.render(T),$p(R,T,O)}W!==null&&L===0&&(Fe.updateMultisampleRenderTarget(W),Fe.updateRenderTargetMipmap(W)),B&&N.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),ce.resetDefaultState(),z=-1,Y=null,E.pop(),E.length>0?(A=E[E.length-1],Fe.setTextureUnits(A.state.textureUnits),Pt===!0&&J.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,H!==null&&H.renderEnd()};function Au(T,O,j,B){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const be=O.isArrayCamera?Wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(be)){B&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ge);const he=ie.update(T),Se=T.material;Se.visible&&R.push(T,he,Se,j,It.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const be=O.isArrayCamera?Wt:Xe;if(!T.frustumCulled||T.intersectsFrustum(be)){const he=ie.update(T),Se=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),It.copy(he.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(Ge)),Array.isArray(Se)){const Re=he.groups;for(let ze=0,Ze=Re.length;ze<Ze;ze++){const Te=Re[ze],Ke=Se[Te.materialIndex];Ke&&Ke.visible&&R.push(T,he,Ke,j,It.z,Te,O)}}else Se.visible&&R.push(T,he,Se,j,It.z,null,O)}}}const ge=T.children;for(let be=0,he=ge.length;be<he;be++)Au(ge[be],O,j,B)}function $p(T,O,j,B){const{opaque:V,transmissive:ge,transparent:be}=T;A.setupLightsView(j),Pt===!0&&J.setGlobalState(w.clippingPlanes,j),B&&pe.viewport(ne.copy(B)),V.length>0&&to(V,O,j),ge.length>0&&to(ge,O,j),be.length>0&&to(be,O,j),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function em(T,O,j,B){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){const Te=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new Ri(1,1,{generateMipmaps:!0,type:Te?wi:ti,minFilter:Ca,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const ge=A.state.transmissionRenderTarget[B.id],be=B.viewport||ne;ge.setSize(be.z*w.transmissionResolutionScale,be.w*w.transmissionResolutionScale);const he=w.getRenderTarget(),Se=w.getActiveCubeFace(),Re=w.getActiveMipmapLevel();w.setRenderTarget(ge),w.getClearColor(Z),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),Ee&&D.render(j);const ze=w.toneMapping;w.toneMapping=$i;const Ze=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Pt===!0&&J.setGlobalState(w.clippingPlanes,B),to(T,j,B),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ke=0,zt=O.length;Ke<zt;Ke++){const Mt=O[Ke],{object:vt,geometry:dn,material:Ae,group:gn}=Mt;if(Ae.side===Wi&&vt.layers.test(B.layers)){const lt=Ae.side;Ae.side=Dn,Ae.needsUpdate=!0,tm(vt,j,B,dn,Ae,gn),Ae.side=lt,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}w.setRenderTarget(he,Se,Re),w.setClearColor(Z,de),Ze!==void 0&&(B.viewport=Ze),w.toneMapping=ze}function to(T,O,j){const B=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ge=T.length;V<ge;V++){const be=T[V],{object:he,geometry:Se,group:Re}=be;let ze=be.material;ze.allowOverride===!0&&B!==null&&(ze=B),he.layers.test(j.layers)&&tm(he,O,j,Se,ze,Re)}}function tm(T,O,j,B,V,ge){H!==null&&V.isNodeMaterial&&H.setObject(T,V),T.onBeforeRender(w,O,j,B,V,ge),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(w,O,j,B,T,ge),V.transparent===!0&&V.side===Wi&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,w.renderBufferDirect(j,O,B,V,T,ge),V.side=gs,V.needsUpdate=!0,w.renderBufferDirect(j,O,B,V,T,ge),V.side=Wi):w.renderBufferDirect(j,O,B,V,T,ge),T.onAfterRender(w,O,j,B,V,ge)}function nm(T){let O=0;for(const j of T)j.texture!==null&&O++;return O}function Br(T,O,j){O.isScene!==!0&&(O=En);const B=Ne.get(T),V=A.state.lights,ge=A.state.shadowsArray,be=V.state.version,he=ee.getParameters(T,V.state,ge,O,j,A.state.lightProbeGridArray),Se=ee.getProgramCacheKey(he);let Re=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,B.fog=O.fog;const ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=C.get(T.envMap||B.environment,ze),B.envMapRotation=B.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",dt),Re=new Map,B.programs=Re,B.programVariants=new Map);let Ze=Re.get(Se);if(Ze!==void 0){if(B.currentProgram===Ze&&B.lightsStateVersion===be)return am(T,he),Ze}else he.uniforms=ee.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,j,he),T.onBeforeCompile(he,w),Ze=ee.acquireProgram(he,Se),Re.set(Se,Ze),B.uniforms=he.uniforms;const Te=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=J.uniform),am(T,he),B.needsLights=BS(T),B.lightsStateVersion=be,B.needsLights&&(Te.ambientLightColor.value=V.state.ambient,Te.lightProbe.value=V.state.probe,Te.sunLights.value=V.state.sun,Te.sunLightShadows.value=V.state.sunShadow,Te.directionalLights.value=V.state.directional,Te.directionalLightShadows.value=V.state.directionalShadow,Te.spotLights.value=V.state.spot,Te.spotLightShadows.value=V.state.spotShadow,Te.rectAreaLights.value=V.state.rectArea,Te.ltc_1.value=V.state.rectAreaLTC1,Te.ltc_2.value=V.state.rectAreaLTC2,Te.pointLights.value=V.state.point,Te.pointLightShadows.value=V.state.pointShadow,Te.hemisphereLights.value=V.state.hemi,Te.sunShadowMatrix.value=V.state.sunShadowMatrix,Te.sunShadowCascade.value=V.state.sunShadowCascade,Te.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Te.spotLightMatrix.value=V.state.spotLightMatrix,Te.spotLightMap.value=V.state.spotLightMap,Te.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=nm(A.state.lightProbeGridArray),B.currentProgram=Ze,B.uniformsList=null,Ze}function PS(T,O,j,B,V){const ge=Ne.get(T),be=ge.currentProgram.id+","+B+","+V;let he=ge.programVariants.get(be);return he===void 0?(he=Br(T,O,j),ge.programVariants.set(be,he)):(ge.currentProgram=he,ge.uniformsList=null,ge.outputColorSpace=B,ge.toneMapping=V),he}function im(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=mc.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function am(T,O){const j=Ne.get(T);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function IS(T,O,j,B,V){O.isScene!==!0&&(O=En),Fe.resetTextureUnits();const ge=O.fog,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?O.environment:null,he=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:$e.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Re=C.get(B.envMap||be,Se),ze=B.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ze=!!j.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!j.morphAttributes.position,Ke=!!j.morphAttributes.normal,zt=!!j.morphAttributes.color;let Mt=$i;B.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Mt=w.toneMapping);const vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=vt!==void 0?vt.length:0,Ae=Ne.get(B),gn=A.state.lights;if(Pt===!0&&(an===!0||T!==Y)){const Dt=T===Y&&B.id===z;J.setState(B,T,Dt)}let lt=!1,Ya=!1;B.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==gn.state.version||V.isBatchedMesh&&Ae.batching===!1||!V.isBatchedMesh&&Ae.batching===!0||V.isBatchedMesh&&Ae.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ae.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ae.instancing===!1||!V.isInstancedMesh&&Ae.instancing===!0||V.isSkinnedMesh&&Ae.skinning===!1||!V.isSkinnedMesh&&Ae.skinning===!0||V.isInstancedMesh&&Ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ae.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ae.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ae.instancingMorph===!1&&V.morphTexture!==null||Ae.envMap!==Re||B.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==Ze||Ae.morphTargets!==Te||Ae.morphNormals!==Ke||Ae.morphColors!==zt||Ae.morphTargetsCount!==dn||Ae.numLightProbeGrids!==nm(A.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==he||Ae.toneMapping!==Mt)&&(Ya=!0):(lt=!0,Ae.__version=B.version);let hn=Ae.currentProgram;(lt===!0||Ya===!0)&&(hn=Ya===!0?PS(B,O,V,he,Mt):Br(B,O,V),H&&B.isNodeMaterial&&H.onUpdateProgram(B,hn,Ae));let no=!1,oa=!1,Za=!1;const it=hn.getUniforms(),sn=Ae.uniforms;if(pe.useProgram(hn.program)&&(no=!0,oa=!0,Za=!0),B.id!==z&&(z=B.id,oa=!0),no||Y!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",T.projectionMatrix),it.setValue(P,"viewMatrix",T.matrixWorldInverse);const Jt=it.map.cameraPosition;Jt!==void 0&&Jt.setValue(P,Wn.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&it.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,oa=!0,Za=!0)}if(Ae.needsLights&&(gn.state.sunShadowMap.length>0&&it.setValue(P,"sunShadowMap",gn.state.sunShadowMap,Fe),gn.state.directionalShadowMap.length>0&&it.setValue(P,"directionalShadowMap",gn.state.directionalShadowMap,Fe),gn.state.spotShadowMap.length>0&&it.setValue(P,"spotShadowMap",gn.state.spotShadowMap,Fe),gn.state.pointShadowMap.length>0&&it.setValue(P,"pointShadowMap",gn.state.pointShadowMap,Fe)),V.isSkinnedMesh){it.setOptional(P,V,"bindMatrix"),it.setOptional(P,V,"bindMatrixInverse");const Dt=V.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),it.setValue(P,"boneTexture",Dt.boneTexture,Fe))}V.isBatchedMesh&&(it.setOptional(P,V,"batchingTexture"),it.setValue(P,"batchingTexture",V._matricesTexture,Fe),it.setOptional(P,V,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",V._indirectTexture,Fe),it.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",V._colorsTexture,Fe));const si=j.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&$.update(V,j,hn),(oa||Ae.receiveShadow!==V.receiveShadow)&&(Ae.receiveShadow=V.receiveShadow,it.setValue(P,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&O.environment!==null&&(sn.envMapIntensity.value=O.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=ZC()),oa){if(it.setValue(P,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&FS(sn,Za),ge&&B.fog===!0&&oe.refreshFogUniforms(sn,ge),oe.refreshMaterialUniforms(sn,B,le,we,A.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const Dt=y;let Jt=0;for(const Li of A.state.lightProbeGridArray)Li.texture!==null&&(Dt.textures[Jt]=Li.texture,Dt.min[Jt]=Li.boundingBox.min,Dt.max[Jt]=Li.boundingBox.max,Dt.resolution[Jt]=Li.resolution,Jt++);for(const Li in Dt)Dt[Li].length=Jt;sn.probesSH.value=Dt.textures,sn.probesMin.value=Dt.min,sn.probesMax.value=Dt.max,sn.probesResolution.value=Dt.resolution}mc.upload(P,im(Ae),sn,Fe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(mc.upload(P,im(Ae),sn,Fe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&it.setValue(P,"center",V.center),it.setValue(P,"modelViewMatrix",V.modelViewMatrix),it.setValue(P,"normalMatrix",V.normalMatrix),it.setValue(P,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const Dt=B.uniformsGroups;for(let Jt=0,Li=Dt.length;Jt<Li;Jt++){const rm=Dt[Jt];Ce.update(rm,hn),Ce.bind(rm,hn)}}return hn}function FS(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function BS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,O,j){const B=Ne.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=O,Ne.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:j,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const j=Ne.get(T);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,j=0){W=T,F=O,L=j;let B=null,V=!1,ge=!1;if(T){const he=Ne.get(T);if(he.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(P.FRAMEBUFFER,he.__webglFramebuffer),ne.copy(T.viewport),Me.copy(T.scissor),Le=T.scissorTest,pe.viewport(ne),pe.scissor(Me),pe.setScissorTest(Le),z=-1;return}else if(he.__webglFramebuffer===void 0)Fe.setupRenderTarget(T);else if(he.__hasExternalTextures)Fe.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Ne.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(T)}}const Se=T.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);const Re=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[O])?B=Re[O][j]:B=Re[O],V=!0):T.samples>0&&Fe.useMultisampledRTT(T)===!1?B=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[j]:B=Re,ne.copy(T.viewport),Me.copy(T.scissor),Le=T.scissorTest}else ne.copy(ae).multiplyScalar(le).floor(),Me.copy(at).multiplyScalar(le).floor(),Le=st;if(j!==0&&(B=q),pe.bindFramebuffer(P.FRAMEBUFFER,B)&&pe.drawBuffers(T,B),pe.viewport(ne),pe.scissor(Me),pe.setScissorTest(Le),V){const he=Ne.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,he.__webglTexture,j)}else if(ge){const he=O;for(let Se=0;Se<T.textures.length;Se++){const Re=Ne.get(T.textures[Se]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Se,Re.__webglTexture,j,he)}}else if(T!==null&&j!==0){const he=Ne.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,j)}z=-1};function sm(T){const O=Ne.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=St.textureFormatReadable(T.format),O.__typeReadable=St.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,j,B,V,ge,be,he=0){if(!(T&&T.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se){pe.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Re=T.textures[he],ze=Re.format,Ze=Re.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);const Te=sm(Re);if(Te.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-B&&j>=0&&j<=T.height-V&&P.readPixels(O,j,B,V,re.convert(ze),re.convert(Ze),ge)}finally{const Re=W!==null?Ne.get(W).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,O,j,B,V,ge,be,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se)if(O>=0&&O<=T.width-B&&j>=0&&j<=T.height-V){pe.bindFramebuffer(P.FRAMEBUFFER,Se);const Re=T.textures[he],ze=Re.format,Ze=Re.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);const Te=sm(Re);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,ge.byteLength,P.STREAM_READ),P.readPixels(O,j,B,V,re.convert(ze),re.convert(Ze),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const zt=W!==null?Ne.get(W).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,zt);const Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mb(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ge),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ke),P.deleteSync(Mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,j=0){const B=Math.pow(2,-j),V=Math.floor(T.image.width*B),ge=Math.floor(T.image.height*B),be=O!==null?O.x:0,he=O!==null?O.y:0;Fe.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,be,he,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(T,O,j=null,B=null,V=0,ge=0){let be,he,Se,Re,ze,Ze,Te,Ke,zt;const Mt=T.isCompressedTexture?T.mipmaps[ge]:T.image;if(j!==null)be=j.max.x-j.min.x,he=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Re=j.min.x,ze=j.min.y,Ze=j.isBox3?j.min.z:0;else{const it=Math.pow(2,-V);be=Math.floor(Mt.width*it),he=Math.floor(Mt.height*it),T.isDataArrayTexture?Se=Mt.depth:T.isData3DTexture?Se=Math.floor(Mt.depth*it):Se=1,Re=0,ze=0,Ze=0}B!==null?(Te=B.x,Ke=B.y,zt=B.z):(Te=0,Ke=0,zt=0);const vt=re.convert(O.format),dn=re.convert(O.type);let Ae;O.isData3DTexture?(Fe.setTexture3D(O,0),Ae=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Fe.setTexture2DArray(O,0),Ae=P.TEXTURE_2D_ARRAY):(Fe.setTexture2D(O,0),Ae=P.TEXTURE_2D),pe.activeTexture(P.TEXTURE0),pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const gn=pe.getParameter(P.UNPACK_ROW_LENGTH),lt=pe.getParameter(P.UNPACK_IMAGE_HEIGHT),Ya=pe.getParameter(P.UNPACK_SKIP_PIXELS),hn=pe.getParameter(P.UNPACK_SKIP_ROWS),no=pe.getParameter(P.UNPACK_SKIP_IMAGES);pe.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),pe.pixelStorei(P.UNPACK_SKIP_ROWS,ze),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,Ze);const oa=T.isDataArrayTexture||T.isData3DTexture,Za=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const it=Ne.get(T),sn=Ne.get(O),si=Ne.get(it.__renderTarget),Dt=Ne.get(sn.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,si.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<Se;Jt++)oa&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,V,Ze+Jt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,ge,zt+Jt)),P.blitFramebuffer(Re,ze,Re+be,ze+he,Te,Ke,Te+be,Ke+he,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ne.has(T)){const it=Ne.get(T),sn=Ne.get(O);pe.bindFramebuffer(P.READ_FRAMEBUFFER,U),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let si=0;si<Se;si++)oa?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.__webglTexture,V,Ze+si):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,it.__webglTexture,V),Za?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,ge,zt+si):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,ge),V!==0?P.blitFramebuffer(Re,ze,Re+be,ze+he,Te,Ke,Te+be,Ke+he,P.COLOR_BUFFER_BIT,P.NEAREST):Za?P.copyTexSubImage3D(Ae,ge,Te,Ke,zt+si,Re,ze,be,he):P.copyTexSubImage2D(Ae,ge,Te,Ke,Re,ze,be,he);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Za?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ae,ge,Te,Ke,zt,be,he,Se,vt,dn,Mt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ae,ge,Te,Ke,zt,be,he,Se,vt,Mt.data):P.texSubImage3D(Ae,ge,Te,Ke,zt,be,he,Se,vt,dn,Mt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ge,Te,Ke,be,he,vt,dn,Mt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ge,Te,Ke,Mt.width,Mt.height,vt,Mt.data):P.texSubImage2D(P.TEXTURE_2D,ge,Te,Ke,be,he,vt,dn,Mt);pe.pixelStorei(P.UNPACK_ROW_LENGTH,gn),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Ya),pe.pixelStorei(P.UNPACK_SKIP_ROWS,hn),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,no),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&P.generateMipmap(Ae),pe.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Fe.setTextureCube(T,0):T.isData3DTexture?Fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Fe.setTexture2DArray(T,0):Fe.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){F=0,L=0,W=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),n.unpackColorSpace=$e._getUnpackColorSpace()}}const QC=`
attribute vec4 particle;
uniform vec4 viewState;
uniform vec2 aspectPan;
uniform vec2 pan;
uniform float size;
varying float group;
void main() {
  vec3 p = particle.xyz / 1000.;
  float co = cos(viewState.x), si = sin(viewState.x);
  float cp = cos(viewState.y), sp = sin(viewState.y);
  vec3 world = vec3(co * p.x - si * p.y, si * p.x + co * p.y, p.z);
  float up = cp * world.z - sp * world.y;
  float depth = max(.25, viewState.z + cp * world.y + sp * world.z);
  float scale = viewState.w / depth;
  gl_Position = vec4(world.x * scale * aspectPan.x + pan.x,
                     up * scale + pan.y, 0., 1.);
  gl_PointSize = clamp(size * 11. / depth, 1., 42.);
  group = particle.w;
}`,JC=`
precision mediump float;
uniform float mode;
uniform vec2 visible;
varying float group;
void main() {
  if (mode > 1.5) { gl_FragColor = vec4(.35,.62,.79,.33); return; }
  if ((group < .5 ? visible.x : visible.y) < .5) discard;
  vec3 first = vec3(1., .57, .23);
  vec3 second = vec3(.22, .76, 1.);
  vec3 tint = mix(first, second, step(.5, group));
  vec2 p = gl_PointCoord * 2. - 1.;
  float r = dot(p,p);
  if (r >= 1.) discard;
  if (mode < .5) {
    float a = exp(-4.5 * r) * (1. - r) * .038;
    gl_FragColor = vec4(tint, a);
  } else {
    float alpha = exp(-2.3 * r) * (1. - r) * .62;
    gl_FragColor = vec4(mix(tint, vec3(1.,.95,.84), .50 * (1. - r)), alpha);
  }
}`,Hf=()=>({yaw:.12,pitch:.27,zoom:1,x:0,y:0}),$C=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];function LS(t){const e=new Float32Array(t.length/4*24*4);let n=0;for(let i=0;i<t.length;i+=4){const a=t[i+3];for(const s of $C)for(const r of s){for(let l=0;l<3;l++)e[n++]=t[i+l]+(r&1<<l?a:-a);e[n++]=0}}return e}function e3(t){const e=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(!e)return null;const n=new KC({canvas:t,context:e,alpha:!0,antialias:!0});n.setClearColor(0,0);const i=new Ob,a=new Xp,s=new mi,r=new mi,l={value:new Nt},o={value:new nt},c={value:new nt},d={value:new nt},p=A=>new SS({vertexShader:QC,fragmentShader:JC,uniforms:{viewState:l,aspectPan:o,pan:c,visible:d,size:{value:1},mode:{value:A}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Xx,blendEquation:ss,blendSrc:Up,blendDst:A===2?Wc:Hd,blendSrcAlpha:Hd,blendDstAlpha:Wc}),f=p(0),h=p(1),x=p(2),M=new c0(s,f),g=new c0(s,h),u=new qb(r,x);[M,g,u].forEach((A,v)=>{A.frustumCulled=!1,A.renderOrder=v,i.add(A)});let m=null;function S(A,v){const E=A.getAttribute("particle");if(E&&E.count===v.length/4)E.array.set(v),E.needsUpdate=!0;else{E&&A.dispose();const N=new za(new Float32Array(v),4);A.setAttribute("particle",N),A.setAttribute("position",N)}A.setDrawRange(0,v.length/4)}let y=0,R=0;return{draw(A,v,E,N,w){(y!==t.width||R!==t.height)&&(y=t.width,R=t.height,n.setSize(y,R,!1)),A&&(A!==m&&(S(s,A.particles),S(r,LS(A.boxes)),m=A),l.value.set(v.yaw,v.pitch,9/v.zoom,2.55),o.value.set(R/y,0),c.value.set(v.x,v.y),d.value.set(+E[0],+E[1]),f.uniforms.size.value=32*w,h.uniforms.size.value=2.9*w,u.visible=N&&A.boxes.length>0,n.render(i,a))},free(){s.dispose(),r.dispose(),f.dispose(),h.dispose(),x.dispose(),n.dispose()}}}function t3(t){const e=t.getContext("2d");if(!e)return null;const n=["255,155,67","78,195,255"].map(i=>{const a=document.createElement("canvas");a.width=a.height=48;const s=a.getContext("2d"),r=s.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"rgba("+i+",.95)"),r.addColorStop(.12,"rgba("+i+",.53)"),r.addColorStop(.2,"rgba("+i+",.10)"),r.addColorStop(.5,"rgba("+i+",.025)"),r.addColorStop(1,"rgba("+i+",0)"),s.fillStyle=r,s.fillRect(0,0,48,48),a});return{draw(i,a,s,r,l){const{width:o,height:c}=t;if(e.clearRect(0,0,o,c),!i)return;const d=Math.cos(a.yaw),p=Math.sin(a.yaw),f=Math.cos(a.pitch),h=Math.sin(a.pitch);function x(g,u,m){const S=(d*g-p*u)/1e3,y=(p*g+d*u)/1e3;m/=1e3;const R=Math.max(.25,9/a.zoom+f*y+h*m);return[(o*(1+a.x)+S*2.55*c/R)/2,(c*(1-a.y)-(f*m-h*y)*2.55*c/R)/2,R]}e.globalCompositeOperation="lighter";const M=i.particles;for(let g=0;g<M.length;g+=4){const u=M[g+3];if(!s[u])continue;const[m,S,y]=x(M[g],M[g+1],M[g+2]),R=Math.max(8,Math.min(44,245*l/y));m+R>=0&&S+R>=0&&m<o+R&&S<c+R&&e.drawImage(n[u],m-R/2,S-R/2,R,R)}if(r){e.globalCompositeOperation="source-over",e.strokeStyle="rgba(120,185,226,.29)",e.beginPath();const g=LS(i.boxes);for(let u=0;u<g.length;u+=8){const m=x(g[u],g[u+1],g[u+2]),S=x(g[u+4],g[u+5],g[u+6]);e.moveTo(m[0],m[1]),e.lineTo(S[0],S[1])}e.stroke()}},free(){}}}function n3({frame:t,show:e,showBoxes:n,reset:i}){const a=xe.useRef(null),s=xe.useRef(null),r=xe.useRef(Hf()),l=xe.useRef({frame:t,show:e,showBoxes:n}),o=xe.useRef(()=>{}),[c,d]=xe.useState("");return xe.useEffect(()=>{const p=a.current,f=s.current;let h=p,x;try{x=e3(p)}catch{x=null}x||(h=f,p.hidden=!0,f.hidden=!1,x=t3(f));const M=x;if(!M){d("This browser could not initialize the particle view.");return}o.current=()=>{const E=Math.min(2,window.devicePixelRatio||1),N=Math.round(h.clientWidth*E),w=Math.round(h.clientHeight*E);if(!N||!w)return;(N!==h.width||w!==h.height)&&(h.width=N,h.height=w);const{frame:I,show:H,showBoxes:q}=l.current;M.draw(I,r.current,H,q,E)};const g=new ResizeObserver(o.current);g.observe(h),o.current();let u=null;const m=E=>{h.setPointerCapture(E.pointerId),u={id:E.pointerId,x:E.clientX,y:E.clientY}},S=E=>{if((u==null?void 0:u.id)!==E.pointerId)return;const N=E.clientX-u.x,w=E.clientY-u.y;E.shiftKey||E.buttons===2?(r.current.x+=N/h.clientWidth*2,r.current.y-=w/h.clientHeight*2):(r.current.yaw+=N*.007,r.current.pitch=Math.max(-1.55,Math.min(1.55,r.current.pitch+w*.007))),u.x=E.clientX,u.y=E.clientY,o.current()},y=E=>{(u==null?void 0:u.id)===E.pointerId&&(u=null)},R=E=>{E.preventDefault(),r.current.zoom=Math.min(3.5,Math.max(.33,r.current.zoom*Math.exp(-E.deltaY*.001))),o.current()},A=E=>E.preventDefault(),v=E=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","0"].includes(E.key))return;E.preventDefault();const N=r.current;E.key==="0"&&(r.current=Hf()),E.key==="ArrowLeft"&&(N.yaw-=.1),E.key==="ArrowRight"&&(N.yaw+=.1),E.key==="ArrowUp"&&(N.pitch=Math.max(-1.55,N.pitch-.1)),E.key==="ArrowDown"&&(N.pitch=Math.min(1.55,N.pitch+.1)),(E.key==="+"||E.key==="-")&&(N.zoom=Math.min(3.5,Math.max(.33,N.zoom*(E.key==="+"?1.12:.89)))),o.current()};return h.addEventListener("pointerdown",m),h.addEventListener("pointermove",S),h.addEventListener("pointerup",y),h.addEventListener("pointercancel",y),h.addEventListener("wheel",R,{passive:!1}),h.addEventListener("contextmenu",A),h.addEventListener("keydown",v),()=>{g.disconnect(),M.free(),h.removeEventListener("pointerdown",m),h.removeEventListener("pointermove",S),h.removeEventListener("pointerup",y),h.removeEventListener("pointercancel",y),h.removeEventListener("wheel",R),h.removeEventListener("contextmenu",A),h.removeEventListener("keydown",v)}},[]),xe.useEffect(()=>{l.current={frame:t,show:e,showBoxes:n},o.current()},[t,e,n]),xe.useEffect(()=>{r.current=Hf(),o.current()},[i]),_.jsxs(_.Fragment,{children:[_.jsx("canvas",{ref:a,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0}),_.jsx("canvas",{ref:s,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0,hidden:!0}),c&&_.jsx("span",{role:"status",className:"scene-message",children:c})]})}const qo={count:3200,preset:"collision",solver:"tree",seed:42,primary:1e3,ratio:1,scale:420,separation:4e3,speed:1e3,impact:0,dt:4,softening:35,theta:.5,sigma:0,smoothing:120,link:125,leaf:8,depth:20,adaptive:!1,min_dt:.25,eta:.08},Ue=(t,e=0)=>t==null?"—":t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e});async function pi(t,e){const n=await fetch(t,e);if(!n.ok){const i=await n.json().catch(()=>null),a=i==null?void 0:i.detail;throw new Error(typeof a=="string"?a:Array.isArray(a)?a.map(s=>s.loc.at(-1)+" "+s.msg).join(". "):"The simulation server returned "+n.status+".")}return n}async function I0(t,e,n){const a=await(await pi("/api/runs/"+t+"/frame?steps="+e+"&show_boxes="+n,{method:"POST"})).arrayBuffer(),s=new DataView(a).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,s)));return{stats:r.stats,particles:new Float32Array(a,4+s,4*r.count),boxes:new Float32Array(a,4+s+16*r.count,4*r.boxes)}}function Gf({history:t,field:e,label:n,unit:i,color:a,scale:s=1}){var o;const r=xe.useRef(null);xe.useEffect(()=>{const c=r.current;function d(){const f=Math.min(window.devicePixelRatio||1,2),h=c.clientWidth,x=c.clientHeight;if(!h||!x)return;c.width=h*f,c.height=x*f;const M=c.getContext("2d");M.scale(f,f);const g=5,u=h-57,m=9,S=x-22,y=t.map(L=>L[e]*s);if(!y.length)return;const R=Math.min(...y),A=Math.max(...y),v=Math.max(A-R,Math.abs(A)*.01,1e-5),E=R-v*.15,N=E+v*1.3,w=t[0].time,I=t.at(-1).time,H=w,q=Math.max(w+4,I),U=L=>g+(t[L].time-H)/(q-H)*(u-g),k=L=>S-(L-E)/(N-E)*(S-m);M.font="10px ui-monospace, monospace",M.fillStyle="#96adbf",M.lineWidth=1,M.strokeStyle="#263949";for(let L=0;L<3;L++){const W=m+(S-m)*L/2;M.beginPath(),M.moveTo(g,W),M.lineTo(u,W),M.stroke();const z=N-(N-E)*L/2;M.fillText(Math.abs(z)<.05&&z!==0?z.toExponential(1):Ue(z,Math.abs(z)>10?0:2),u+6,W+3)}M.fillText(Ue(w)+" Myr",g,x-4),M.textAlign="right",M.fillText(Ue(q)+" Myr",u,x-4),M.textAlign="left";const F=M.createLinearGradient(0,m,0,S);F.addColorStop(0,a+"4a"),F.addColorStop(1,a+"03"),M.beginPath(),y.forEach((L,W)=>W?M.lineTo(U(W),k(L)):M.moveTo(U(W),k(L))),M.lineTo(U(y.length-1),S),M.lineTo(g,S),M.closePath(),M.fillStyle=F,M.fill(),M.beginPath(),y.forEach((L,W)=>W?M.lineTo(U(W),k(L)):M.moveTo(U(W),k(L))),M.strokeStyle=a,M.lineWidth=1.7,M.stroke(),M.beginPath(),M.arc(U(y.length-1),k(y.at(-1)),3,0,Math.PI*2),M.fillStyle=a,M.fill()}const p=new ResizeObserver(d);return p.observe(c),d(),()=>p.disconnect()},[t,e,a,s]);const l=(o=t.at(-1))==null?void 0:o[e];return _.jsxs("section",{className:"panel trend",children:[_.jsxs("div",{className:"trend-top",children:[_.jsxs("h3",{children:[_.jsx("span",{className:"dot",style:{background:a}}),n]}),_.jsx("span",{children:i})]}),_.jsx("p",{className:"trend-value",children:l==null?"—":s===100&&l!==0&&Math.abs(l*100)<.001?(l*100).toExponential(2):Ue(l*s,e==="drift"?3:0)}),_.jsx("canvas",{ref:r,role:"img","aria-label":n+" over simulated time"})]})}const i3=[[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],a3=[[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];function Vf({data:t,maxValue:e,residual:n=!1}){const i=xe.useRef(null);return xe.useEffect(()=>{if(!t)return;const a=t.bins,s=i.current.getContext("2d"),r=s.createImageData(a,a),l=e??t.values.reduce((c,d)=>Math.max(c,Math.abs(d)),0),o=n?a3:i3;for(let c=0;c<a;c++)for(let d=0;d<a;d++){const p=4*(c*a+d),f=t.values[(a-1-c)*a+d],h=n?2+(l?f/l*2:0):l?Math.log1p(f)/Math.log1p(l)*4:0,x=Math.min(3,Math.floor(h)),M=h-x;for(let g=0;g<3;g++)r.data[p+g]=o[x][g]*(1-M)+o[x+1][g]*M;r.data[p+3]=255}s.putImageData(r,0,0)},[t,e,n]),t?_.jsxs("div",{className:"heat-view",children:[_.jsx("canvas",{ref:i,width:t.bins,height:t.bins,role:"img","aria-label":"Projected mass density"}),_.jsxs("div",{className:"heat-meta",children:[_.jsxs("span",{children:["−",Ue(t.radius)," to +",Ue(t.radius)," kpc"]}),_.jsxs("span",{children:[Ue(t.time)," Myr · ",n?"linear ΔΣ":"log(1 + Σ)"]})]}),_.jsx("div",{className:"heat-scale "+(n?"residual":"")})]}):_.jsx("div",{className:"heat-empty",children:"Generate a projection from the active simulation."})}const s3="modulepreload",r3=function(t){return"/"+t},F0={},B0=function(e,n,i){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=r3(o),o in F0)return;F0[o]=!0;const c=o.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${d}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":s3,c||(p.as="script"),p.crossOrigin="",p.href=o,l&&p.setAttribute("nonce",l),document.head.appendChild(p),c)return new Promise((f,h)=>{p.addEventListener("load",f),p.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${o}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return a.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function l3({report:t}){const e=xe.useRef(null),[n,i]=xe.useState(!1),[a,s]=xe.useState(!1);async function r(){const{default:l}=await B0(async()=>{const{default:o}=await import("./plotly-basic.min-BuKEIiMu.js").then(c=>c.p);return{default:o}},[]);e.current&&await l.downloadImage(e.current,{format:"png",filename:"gravity-benchmark",scale:3})}return xe.useEffect(()=>{const l=e.current,o=[...t.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];if(!o.length)return;const c=o.map(f=>Number(f[1]).toLocaleString());let d=!1,p=()=>{};return B0(async()=>{const{default:f}=await import("./plotly-basic.min-BuKEIiMu.js").then(h=>h.p);return{default:f}},[]).then(({default:f})=>{if(d)return;p=()=>f.purge(l);const h=[{type:"bar",name:"Barnes–Hut build + walk",x:c,y:o.map(M=>Number(M[3])+Number(M[4])),marker:{color:"#73cedf"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"},{type:"bar",name:"Direct gravity",x:c,y:o.map(M=>Number(M[5])),marker:{color:"#efbc75"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"}],x={gridcolor:"#293947",zerolinecolor:"#384c5d",automargin:!0};return f.newPlot(l,h,{paper_bgcolor:"#111b25",plot_bgcolor:"#111b25",font:{color:"#dceaf2",size:11},margin:{l:65,r:22,t:26,b:76},barmode:"group",bargap:.28,xaxis:{...x,title:{text:"Particles"},type:"category"},yaxis:{...x,title:{text:"Force computation (ms)"}},legend:{orientation:"h",x:0,y:1.12},hovermode:"closest"},{responsive:!0,displayModeBar:!1}).then(()=>{d||s(!0)})}).catch(()=>{d||i(!0)}),()=>{d=!0,p()}},[t]),_.jsxs(_.Fragment,{children:[n&&_.jsx("p",{role:"status",children:"Plot unavailable. The measured timings are listed below."}),_.jsx("div",{className:"benchmark",ref:e,"aria-label":"Measured gravity runtime comparison"}),a&&_.jsx("div",{children:_.jsx("button",{type:"button",className:"button",onClick:()=>void r(),children:"Download chart PNG"})})]})}const Dh=["#77dceb","#ffbf72","#c1a8ff","#8fdf96","#ff90aa"],US=[["rmse","Map error (κ RMSE)"],["interval_scatter","Simulated scatter events per interval"],["separation","3D halo separation (kpc)"],["central_density","Central density (M☉/kpc³)"]];function o3({tracks:t,selected:e,onSelect:n,metric:i}){var d;const a=t[0].snapshots.map(p=>p.time),s=a[0],r=a.at(-1),l=Math.max(1e-12,...t.flatMap(p=>p.snapshots.map(f=>f[i]))),o=p=>63+550*(p-s)/Math.max(1,r-s),c=p=>150-116*p/l;return _.jsxs("svg",{className:"history-chart",viewBox:"0 0 635 184","aria-label":(d=US.find(p=>p[0]===i))==null?void 0:d[1],children:[[0,.25,.5,.75,1].map(p=>_.jsxs("g",{children:[_.jsx("line",{x1:63,x2:613,y1:c(p*l),y2:c(p*l)}),_.jsx("text",{x:56,y:c(p*l)+3,textAnchor:"end",children:Number((p*l).toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:3})})]},p)),_.jsx("line",{className:"history-cursor",x1:o(e),x2:o(e),y1:29,y2:151}),_.jsxs("text",{x:63,y:170,children:[Ue(s)," Myr"]}),_.jsxs("text",{x:613,y:170,textAnchor:"end",children:[Ue(r)," Myr"]}),t.map((p,f)=>_.jsxs("g",{children:[_.jsx("polyline",{fill:"none",stroke:Dh[f],strokeWidth:"2",points:p.snapshots.map(h=>o(h.time)+","+c(h[i])).join(" ")}),p.snapshots.map(h=>_.jsx("circle",{cx:o(h.time),cy:c(h[i]),r:h.time===e?5:3,fill:Dh[f],onClick:()=>n(h.time),children:_.jsxs("title",{children:[Ue(h.time)," Myr · ",h[i]]})},h.time))]},p.sigma))]})}function c3({tracks:t,ranked:e,selected:n,onSelect:i,metric:a,coreRadius:s,download:r}){const[l,o]=xe.useState("rmse"),c=t[0].snapshots.map(d=>d.time);return _.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Collision timeline"})}),_.jsxs("div",{className:"workspace-form",children:[_.jsxs("div",{className:"timeline-controls",children:[_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Snapshot viewed"}),_.jsx("select",{value:n,onChange:d=>i(Number(d.target.value)),children:c.map(d=>_.jsxs("option",{value:d,children:[Ue(d)," Myr"]},d))})]}),_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Plot"}),_.jsx("select",{value:l,onChange:d=>o(d.target.value),children:US.map(([d,p])=>_.jsx("option",{value:d,children:p},d))})]}),_.jsx("button",{className:"button",onClick:r,children:"Download comparison report"})]}),_.jsx("div",{className:"history-key",children:t.map((d,p)=>_.jsx("span",{style:{color:Dh[p]},children:d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"},d.sigma))}),_.jsx(o3,{tracks:t,selected:n,onSelect:i,metric:l}),_.jsxs("p",{className:"muted",children:["Central density is averaged within ",s," kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation."]}),_.jsx("div",{className:"matcher-table",children:_.jsxs("table",{children:[_.jsxs("caption",{children:["Closest snapshots by ",a==="rmse"?"κ RMSE":"uncertainty-scaled RMSE"]}),_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Model"}),_.jsx("th",{children:"Time (Myr)"}),_.jsx("th",{children:"Stage"}),_.jsx("th",{children:"Error"})]})}),_.jsx("tbody",{children:e.slice(0,8).map(d=>{const p=t[d.track].snapshots[d.snapshot];return _.jsxs("tr",{children:[_.jsx("td",{children:p.sigma===0?"CDM":"SIDM "+p.sigma}),_.jsx("td",{children:_.jsx("button",{className:"candidate-button","aria-pressed":p.time===n,onClick:()=>i(p.time),children:Ue(p.time)})}),_.jsx("td",{children:p.stage}),_.jsx("td",{children:Ue(d.score,4)})]},d.track+"-"+d.snapshot)})})]})}),_.jsxs("details",{children:[_.jsx("summary",{children:"Initial conditions and numerical checks"}),_.jsx("ul",{children:t.map(d=>_.jsxs("li",{children:[d.sigma===0?"CDM":"SIDM "+d.sigma+" cm²/g"," · seed ",d.initial_conditions.seed," · ",Ue(d.initial_conditions.count)," particles · first passage ",d.first_passage===null?"unresolved":Ue(d.first_passage)+" Myr",d.validation?" · "+d.validation.status:""]},d.sigma))})]})]})]})}const u3="https://archive.stsci.edu/prepds/frontier/lensmodels/",f3="https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits";function kf({title:t,values:e,bins:n,radius:i,low:a,high:s,residual:r=!1}){const l=xe.useRef(null);return xe.useEffect(()=>{const o=l.current.getContext("2d"),c=o.createImageData(n,n),d=r?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];for(let p=0;p<n;p++)for(let f=0;f<n;f++){const h=e[(n-1-p)*n+f];if(h===null)continue;const x=s>a?Math.max(0,Math.min(1,(h-a)/(s-a))):.5,M=(r?x:Math.asinh(8*x)/Math.asinh(8))*2,g=Math.min(1,Math.floor(M)),u=M-g,m=(p*n+f)*4;for(let S=0;S<3;S++)c.data[m+S]=d[g][S]*(1-u)+d[g+1][S]*u;c.data[m+3]=255}o.putImageData(c,0,0)},[e,n,a,s,r]),_.jsxs("section",{className:"panel lens-map",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:t})}),_.jsxs("div",{className:"heat-view",children:[_.jsx("canvas",{ref:l,width:n,height:n,role:"img","aria-label":t}),_.jsx("div",{className:"heat-scale "+(r?"residual":"")}),_.jsxs("div",{className:"heat-meta",children:[_.jsx("span",{children:Ue(a,2)}),_.jsx("span",{children:r?"Δκ":"κ"}),_.jsx("span",{children:Ue(s,2)})]}),_.jsxs("p",{className:"muted",children:["±",Ue(i)," kpc per axis"]})]})]})}function Gs({label:t,name:e,min:n,max:i,value:a,step:s="any",required:r=!0}){return _.jsxs("label",{className:"field",children:[_.jsx("span",{children:t}),_.jsx("input",{name:e,type:"number",min:n,max:i,step:s,defaultValue:a,required:r})]})}function d3({onRecord:t}){const[e,n]=xe.useState("normalized"),[i,a]=xe.useState(!1),[s,r]=xe.useState(0),[l,o]=xe.useState(""),[c,d]=xe.useState(null);async function p(m){m.preventDefault();const S=new FormData(m.currentTarget);S.get("ra")===""&&S.delete("ra"),S.get("dec")===""&&S.delete("dec");for(const A of["uncertainty","footprint"]){const v=S.get(A);v instanceof File&&!v.name&&v.size===0&&S.delete(A)}const y=S.get("primary");if(y instanceof File&&y.size>128*1024**2){o("Choose a FITS file under 128 MiB.");return}const R=S.get("simulation");if(R instanceof File&&R.size>16*1024**2){o("Choose a simulation JSON under 16 MiB.");return}a(!0),o(""),d(null);try{const A=await(await pi("/api/public-data/compare-convergence",{method:"POST",body:S})).json(),v=A.ranked[0];r(v?A.tracks[v.track].snapshots[v.snapshot].time:A.time),d(A),A.record_id&&(t==null||t(A.record_id))}catch(A){o(A.message)}finally{a(!1)}}function f(){const m=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),S=document.createElement("a");S.href=m,S.download="lensing-comparison-report.json",S.click(),setTimeout(()=>URL.revokeObjectURL(m),1e3)}const h=(c==null?void 0:c.tracks.map(m=>m.snapshots.find(S=>S.time===s)??m.snapshots.at(-1)))??[],x=c?[...c.observed,...h.flatMap(m=>m.map)].filter(m=>m!==null):[],M=Math.min(0,...x),g=Math.max(0,...x),u=c?Math.max(...h.flatMap(m=>m.residual.map(S=>Math.abs(S??0)))):0;return _.jsxs("div",{className:"matcher-grid",children:[_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Comparison inputs"})}),_.jsxs("form",{className:"workspace-form lens-form",onSubmit:p,children:[_.jsxs("div",{className:"lens-links",children:[_.jsx("a",{href:f3,target:"_blank",rel:"noreferrer",children:"Abell 2744 κ FITS"}),_.jsx("a",{href:u3,target:"_blank",rel:"noreferrer",children:"Hubble Frontier Fields archive"})]}),_.jsx("p",{className:"muted",children:"Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1."}),_.jsxs("fieldset",{disabled:i,className:"lens-fields",children:[_.jsxs("label",{className:"field file-field",children:[_.jsx("span",{children:"Downloaded simulation (.json)"}),_.jsx("input",{name:"simulation",type:"file",accept:".json,application/json","aria-describedby":"simulation-file-help",required:!0}),_.jsx("small",{id:"simulation-file-help",children:"From Simulation → Download simulation JSON."})]}),_.jsxs("label",{className:"field file-field",children:[_.jsx("span",{children:"Public convergence map (.fits or .fits.gz)"}),_.jsx("input",{name:"primary",type:"file",accept:".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits",required:!0})]}),_.jsx(Gs,{label:"Lens redshift",name:"lens_z",min:.001,max:5,value:.308}),_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Map calibration"}),_.jsxs("select",{value:e,onChange:m=>n(m.target.value),children:[_.jsx("option",{value:"normalized",children:"Geometry normalized to Dls / Ds = 1"}),_.jsx("option",{value:"source",children:"Specified source redshift"})]})]}),e==="source"?_.jsx(Gs,{label:"Map source redshift",name:"source_z",min:.001,max:20,value:3}):_.jsx("input",{type:"hidden",name:"source_z",value:"0"}),_.jsxs("details",{children:[_.jsx("summary",{children:"Map alignment and optional FITS files"}),_.jsxs("div",{className:"lens-advanced",children:[_.jsx(Gs,{label:"Smoothing σ (kpc)",name:"smoothing",min:10,max:300,value:75}),_.jsxs("label",{className:"field file-field",children:[_.jsx("span",{children:"κ uncertainty FITS (optional)"}),_.jsx("input",{name:"uncertainty",type:"file",accept:".fits,.fits.gz"})]}),_.jsxs("label",{className:"field file-field",children:[_.jsx("span",{children:"Valid-pixel mask FITS (optional)"}),_.jsx("input",{name:"footprint",type:"file",accept:".fits,.fits.gz"})]}),_.jsx("p",{className:"muted",children:"Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere."}),_.jsx(Gs,{label:"Merger-axis angle, east toward north (°)",name:"angle",min:-180,max:180,value:0}),_.jsx(Gs,{label:"Centre RA, ICRS (°)",name:"ra",min:0,max:359.999999,required:!1}),_.jsx(Gs,{label:"Centre Dec, ICRS (°)",name:"dec",min:-89.999999,max:89.999999,required:!1}),_.jsx("p",{className:"muted",children:"Leave both coordinates blank to use the FITS image centre."})]})]})]}),_.jsx("button",{className:"button primary",type:"submit",disabled:i,children:"Compare files"}),i&&_.jsx("p",{role:"status",children:"Aligning the public map and scoring your saved snapshots…"}),l&&_.jsx("p",{className:"matcher-error",role:"alert",children:l})]})]}),_.jsx("div",{className:"projection-results",children:c?_.jsxs(_.Fragment,{children:[_.jsx(c3,{tracks:c.tracks,ranked:c.ranked,metric:c.ranking_metric,selected:s,onSelect:r,coreRadius:c.core_radius,download:f}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Comparison results"})}),_.jsxs("div",{className:"workspace-form",children:[_.jsxs("p",{className:"lens-filename",children:["Simulation file · ",c.simulation_file]}),_.jsxs("p",{className:"lens-filename",children:["Public FITS · ",c.name]}),c.record_id&&_.jsxs("p",{className:"muted",children:["Research record ",c.record_id]}),c.near_matches&&_.jsxs("p",{className:"muted",children:[Ue(c.near_matches.count)," snapshots within 5% of the lowest error, from ",Ue(c.near_matches.min_time)," to ",Ue(c.near_matches.max_time)," Myr, at σ/m ",c.near_matches.sigmas.join(", ")," cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model."]}),c.ranked.length===0&&_.jsx("p",{className:"matcher-error",children:"The simulation file reports failed numerical checks for every track. You can still inspect their snapshots."}),c.ranking_stability&&_.jsxs("p",{className:"muted",children:["Under resampling of ",c.ranking_stability.blocks," spatial blocks, the middle 90% of top-ranked times was ",c.ranking_stability.time_quantiles_myr.map(m=>Ue(m)).join("–")," Myr. Selection frequencies ",c.ranking_stability.model_selection_frequency.map(m=>(m.sigma===0?"CDM":"SIDM "+m.sigma)+" "+Ue(m.fraction*100)+"%").join(" · "),". These describe ranking stability under the resampling assumptions."]}),_.jsxs("p",{className:"muted",children:["Common sky coverage ",Ue(100*c.coverage,1),"% · Snapshot ",Ue(s)," Myr · Smoothing ",Ue(c.smoothing)," kpc"]}),_.jsxs("p",{className:"muted",children:["Lens z ",c.lens_z," · ",c.source_z?"Source z "+c.source_z:"Dls / Ds = 1"," · Centre ",Ue(c.ra,5),"°, ",Ue(c.dec,5),"°"]}),_.jsx("div",{className:"matcher-table",children:_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Simulation"}),_.jsx("th",{children:"κ RMSE"}),_.jsx("th",{children:"Scatter events"}),_.jsx("th",{children:"Halo separation (kpc)"}),_.jsx("th",{children:"Central density (M☉/kpc³)"}),_.jsx("th",{children:"Mass in field (M☉)"})]})}),_.jsx("tbody",{children:h.map(m=>_.jsxs("tr",{children:[_.jsx("td",{children:m.sigma===0?"CDM":"SIDM · "+m.sigma+" cm²/g"}),_.jsx("td",{children:Ue(m.rmse,4)}),_.jsx("td",{children:Ue(m.scatter)}),_.jsx("td",{children:Ue(m.separation,1)}),_.jsx("td",{children:m.central_density.toExponential(2)}),_.jsx("td",{children:m.projected_mass.toExponential(2)})]},m.sigma))})]})}),_.jsx("p",{className:"muted",children:"Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory."})]})]}),_.jsxs("div",{className:"matcher-maps",children:[_.jsx(kf,{title:"Published κ reconstruction",values:c.observed,bins:c.bins,radius:c.radius,low:M,high:g}),h.map(m=>_.jsx(kf,{title:m.sigma===0?"CDM convergence":"SIDM "+m.sigma+" convergence",values:m.map,bins:c.bins,radius:c.radius,low:M,high:g},m.sigma))]}),_.jsx("div",{className:"projection-pair",children:h.map(m=>_.jsx(kf,{title:m.sigma===0?"CDM − published":"SIDM "+m.sigma+" − published",values:m.residual,bins:c.bins,radius:c.radius,low:-u,high:u,residual:!0},m.sigma))})]}):_.jsx("section",{className:"panel workspace-form matcher-empty",children:_.jsx("p",{children:"Upload both files to see side-by-side maps, match scores, and the collision timeline."})})})]})}function z0({item:t}){return _.jsxs("article",{className:"source-entry",children:[_.jsx("h3",{children:_.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",children:t.title})}),_.jsxs("p",{className:"muted",children:[t.authors," · ",t.date," · ",t.version]}),_.jsx("p",{children:t.summary}),_.jsxs("details",{children:[_.jsx("summary",{children:"Source details"}),_.jsxs("dl",{children:[_.jsxs("div",{children:[_.jsx("dt",{children:"Quantities and units"}),_.jsxs("dd",{children:[t.quantities.join(", ")," · ",t.units]})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Assumptions"}),_.jsx("dd",{children:t.assumptions})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Scope"}),_.jsx("dd",{children:t.range})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Uncertainty"}),_.jsx("dd",{children:t.uncertainty})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Validation status"}),_.jsx("dd",{children:t.validation})]})]})]})]})}function h3({recordId:t}){const[e,n]=xe.useState([]),[i,a]=xe.useState(null),[s,r]=xe.useState(""),[l,o]=xe.useState(t),[c,d]=xe.useState(null),[p,f]=xe.useState(""),[h,x]=xe.useState(!1);xe.useEffect(()=>{const g=new AbortController;return pi("/api/research/evidence",{signal:g.signal}).then(u=>u.json()).then(n).catch(u=>{g.signal.aborted||f(u.message)}),pi("/api/research/benchmark",{signal:g.signal}).then(u=>u.json()).then(a).catch(u=>{g.signal.aborted||f(u.message)}),()=>g.abort()},[]);async function M(g){g.preventDefault(),x(!0),f(""),d(null);try{const u=await pi("/api/research/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s,record_id:l.trim()||null})});d(await u.json())}catch(u){f(u.message)}finally{x(!1)}}return _.jsxs("div",{className:"projection-results",children:[_.jsxs("div",{className:"secondary-grid research-layout",children:[_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Research assistant"})}),_.jsxs("form",{className:"workspace-form",onSubmit:M,children:[_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Question"}),_.jsx("textarea",{value:s,onChange:g=>r(g.target.value),required:!0,minLength:3,maxLength:1500,placeholder:"What does this map tell me about the merger?"})]}),_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Research record ID (optional)"}),_.jsx("input",{value:l,onChange:g=>o(g.target.value),maxLength:64})]}),_.jsx("button",{className:"button primary",disabled:h,children:h?"Finding evidence…":"Find evidence"}),p&&_.jsx("p",{role:"alert",className:"matcher-error",children:p})]}),c&&_.jsxs("div",{className:"workspace-form",children:[_.jsx("p",{className:"muted",children:c.method}),c.unsupported&&_.jsx("p",{children:c.unsupported}),c.verified_facts&&_.jsxs("details",{open:!0,children:[_.jsx("summary",{children:"Recorded calculation results"}),_.jsx("pre",{className:"validation-report",children:JSON.stringify(c.verified_facts,null,2)})]}),c.evidence.map(g=>_.jsx(z0,{item:g},g.id))]})]}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Numerical AI benchmark"})}),i&&_.jsxs("div",{className:"workspace-form",children:[_.jsxs("p",{children:[i.simulation_runs_used," of ",i.simulation_runs_screened," runs passed numerical screening. Training and testing used separate seed groups."]}),_.jsx("div",{className:"matcher-table",children:_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Method"}),_.jsx("th",{children:"Correct"}),_.jsx("th",{children:"Accuracy range*"}),_.jsx("th",{children:"Batch inference (ms)"})]})}),_.jsx("tbody",{children:Object.entries(i.results).map(([g,u])=>_.jsxs("tr",{children:[_.jsx("td",{children:g}),_.jsxs("td",{children:[u.correct,"/",u.examples]}),_.jsxs("td",{children:[Ue(100*u.group_bootstrap_95[0]),"–",Ue(100*u.group_bootstrap_95[1]),"%"]}),_.jsx("td",{children:Ue(u.inference_ms,2)})]},g))})]})}),_.jsxs("p",{className:"muted",children:["*95% bootstrap intervals resampling ",i.test_seeds," held-out seed groups. ",i.scope,". Batch timing comes from one CPU run."]})]})]})]}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Scientific evidence"})}),_.jsx("div",{className:"workspace-form evidence-list",children:e.map(g=>_.jsx(z0,{item:g},g.id))})]})]})}const p3=[["simulation","Simulation"],["projection","Compare with public data"],["calculator","Calculator"],["validation","Validation"],["research","Research"]],H0={head:"Head-on merger",offset:"Off-centre merger",unequal:"Unequal-mass merger",isolated:"Isolated halo"},m3={head:{},offset:{impact:850},unequal:{ratio:.33,impact:400},isolated:{preset:"isolated"}};function g3(t){if(!t.length)return;const e=Object.keys(t[0]),n=[e.join(","),...t.map(s=>e.map(r=>s[r]).join(","))].join(`
`),i=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a=document.createElement("a");a.href=i,a.download="dark-matter-telemetry.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function _3(){const[t,e]=xe.useState("simulation"),[n,i]=xe.useState(""),[a,s]=xe.useState(""),[r,l]=xe.useState(null),[o,c]=xe.useState(qo),[d,p]=xe.useState(qo),[f,h]=xe.useState("head"),[x,M]=xe.useState("head"),[g,u]=xe.useState(""),[m,S]=xe.useState(null),[y,R]=xe.useState([]),[A,v]=xe.useState(!1),[E,N]=xe.useState(!1),[w,I]=xe.useState(""),[H,q]=xe.useState(4),[U,k]=xe.useState([!0,!0]),[F,L]=xe.useState(!1),[W,z]=xe.useState(0),[Y,ne]=xe.useState(!1),[Me,Le]=xe.useState(!1),[Z,de]=xe.useState(null),[ye,we]=xe.useState(""),le=xe.useRef(!1),Ie=xe.useRef(!1),Ct=xe.useRef(null),ae=m==null?void 0:m.stats,at=JSON.stringify(o)!==JSON.stringify(d)||f!==x;async function st(Ee,Je){if(le.current)return;le.current=!0,N(!0),v(!1),I("");let P="";try{P=(await(await pi("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Ee)})).json()).id;const ft=await I0(P,0,F);u(P),p(Ee),M(Je),S(ft),R([ft.stats]),i(""),de(null),k([!0,!0]),g&&fetch("/api/runs/"+g,{method:"DELETE"}).catch(()=>{})}catch(wt){P&&fetch("/api/runs/"+P,{method:"DELETE"}).catch(()=>{}),I(String(wt.message))}finally{le.current=!1,N(!1)}}xe.useEffect(()=>{Ie.current||(Ie.current=!0,st(qo,"head"))},[]);async function Xe(Ee,Je=F){if(!(le.current||!g)){le.current=!0,N(!0);try{const P=await I0(g,Ee,Je);S(P),Ee&&R(wt=>[...wt.slice(-1499),P.stats])}catch(P){I(P.message),v(!1)}finally{le.current=!1,N(!1)}}}xe.useEffect(()=>{if(!A||!g||E)return;const Ee=window.setTimeout(()=>{Xe(H)},70);return()=>clearTimeout(Ee)},[A,g,E,H,F]);async function Wt(){if(!(le.current||A||!g||!(ae!=null&&ae.step))){le.current=!0,N(!0),I("");try{const Ee=await pi("/api/runs/"+g+"/simulation.json"),Je=d.sigma?"simulation-sidm.json":"simulation-cdm.json",P=URL.createObjectURL(await Ee.blob()),wt=document.createElement("a");wt.href=P,wt.download=Je,wt.click(),setTimeout(()=>URL.revokeObjectURL(P),1e3),i(Je)}catch(Ee){I(Ee.message)}finally{le.current=!1,N(!1)}}}function Pt(){const Ee=!F;L(Ee),!A&&!le.current&&Xe(0,Ee)}async function an(){try{we(""),de(await(await pi("/api/runs/"+g+"/groups")).json())}catch(Ee){we(Ee.message)}}const Ge=(Ee,Je,P,wt,ft,St)=>_.jsxs("label",{className:"field",children:[_.jsx("span",{children:Je}),_.jsxs("div",{className:"input-wrap",children:[_.jsx("input",{required:!0,type:"number",value:typeof o[Ee]=="number"?o[Ee]:0,step:wt,min:ft,max:St,onChange:pe=>c({...o,[Ee]:pe.target.value===""?"":pe.target.valueAsNumber})}),P&&_.jsx("small",{children:P})]})]}),Wn=Ee=>{h(Ee),c({...qo,...m3[Ee],count:o.count,sigma:o.sigma,seed:o.seed})},It=Ee=>{e(Ee),Ee!=="simulation"&&v(!1)},En=d.sigma?"SIDM":"CDM";return _.jsxs("div",{className:"app-shell",children:[_.jsxs("header",{className:"topbar",children:[_.jsxs("div",{className:"brand",children:[_.jsx("strong",{children:"myctophidae"}),_.jsx("small",{children:"GALAXY CLUSTER SIMULATOR"})]}),_.jsx("nav",{"aria-label":"Workspaces",children:p3.map(([Ee,Je])=>_.jsx("button",{onClick:()=>It(Ee),className:t===Ee?"active":"","aria-current":t===Ee?"page":void 0,children:Je},Ee))}),_.jsx("span",{className:"engine-status",children:_.jsx("span",{children:"C17 ENGINE"})})]}),t==="simulation"?_.jsxs("main",{className:"workspace",children:[_.jsxs("div",{className:"page-heading",children:[_.jsxs("div",{children:[_.jsxs("p",{className:"crumb",children:["WORKBENCH ",_.jsx("span",{children:"/"})," SIMULATION"]}),_.jsx("h1",{children:"Galaxy cluster collision"}),_.jsx("p",{className:"subtitle",children:"Play the simulation, then pause and download your results to compare with a public lensing map."})]}),_.jsxs("div",{className:"simulation-export",children:[_.jsx("button",{className:"button primary",onClick:()=>void Wt(),disabled:!(ae!=null&&ae.step)||A||E,children:"Download simulation JSON"}),n&&_.jsx("button",{className:"button",onClick:()=>It("projection"),children:"Go to comparison"})]})]}),n&&_.jsxs("p",{className:"export-status muted",role:"status",children:["Download started for ",n,". Select it on the comparison page."]}),w&&_.jsxs("div",{className:"error",role:"alert",children:[_.jsx("span",{children:w}),!g&&_.jsx("button",{className:"retry",type:"button",disabled:E,onClick:()=>void st(d,x),children:"Retry connection"}),_.jsx("button",{onClick:()=>I(""),children:"Dismiss"})]}),_.jsxs("div",{className:"simulation-grid",children:[_.jsxs("form",{className:"panel setup",onSubmit:Ee=>{Ee.preventDefault(),at&&st(o,f)},children:[_.jsxs("div",{className:"panel-heading",children:[_.jsx("h2",{children:"Run configuration"}),at&&_.jsx("button",{className:"button primary apply-settings",type:"submit",disabled:E,"aria-label":"Apply settings and reset simulation",title:"Apply settings and restart at step zero",children:"Apply"})]}),_.jsxs("div",{className:"setup-body",children:[_.jsxs("label",{className:"field field-full",children:[_.jsx("span",{children:"Scenario"}),_.jsx("div",{className:"select-wrap",children:_.jsx("select",{value:f,onChange:Ee=>Wn(Ee.target.value),children:Object.entries(H0).map(([Ee,Je])=>_.jsx("option",{value:Ee,children:Je},Ee))})})]}),_.jsxs("fieldset",{children:[_.jsx("legend",{children:"Dark matter model"}),_.jsxs("div",{className:"segments",children:[_.jsx("button",{type:"button","aria-pressed":!o.sigma,onClick:()=>c({...o,sigma:0}),children:"CDM"}),_.jsx("button",{type:"button","aria-pressed":!!o.sigma,onClick:()=>c({...o,sigma:o.sigma||1,adaptive:!1}),children:"SIDM"})]})]}),!!o.sigma&&Ge("sigma","Cross-section","cm²/g",.1,.1,5),_.jsxs("div",{className:"parameter-grid",children:[Ge("count","Particles","",1,128,16e3),Ge("dt",o.adaptive?"Maximum Δt":"Time step","Myr",.001,.001,40),o.preset==="collision"&&Ge("speed","Relative velocity","km/s",1,0,5e4),o.preset==="collision"&&Ge("impact","Impact parameter","kpc",1,0,1e6)]}),_.jsx("button",{className:"disclosure",type:"button",onClick:()=>ne(!Y),"aria-expanded":Y,children:_.jsx("span",{children:"Advanced settings"})}),Y&&_.jsxs("div",{className:"parameter-grid advanced",children:[_.jsxs("label",{className:"field field-full",children:[_.jsx("span",{children:"Gravity solver"}),_.jsxs("select",{value:o.solver,onChange:Ee=>c({...o,solver:Ee.target.value}),children:[_.jsx("option",{value:"tree",children:"Barnes–Hut"}),_.jsx("option",{value:"direct",children:"Direct sum"})]})]}),_.jsxs("label",{className:"field field-full",children:[_.jsx("span",{children:"Integration schedule"}),_.jsxs("select",{value:o.adaptive?"adaptive":"fixed",onChange:Ee=>c({...o,adaptive:Ee.target.value==="adaptive"}),children:[_.jsx("option",{value:"fixed",children:"Fixed steps"}),_.jsx("option",{value:"adaptive",disabled:!!o.sigma,children:"Synchronized adaptive · experimental"})]})]}),o.adaptive&&Ge("min_dt","Minimum Δt","Myr",.001,.001,o.dt),o.adaptive&&Ge("eta","Step tolerance η","",.001,.001,1),Ge("primary","Halo mass","10¹² M☉",.001,.001,1e6),Ge("scale","Scale radius","kpc",1,1,1e5),o.preset==="collision"&&Ge("ratio","Mass ratio","",.01,.1,1),o.preset==="collision"&&Ge("separation","Separation","kpc",1,0,1e6),Ge("softening","Softening","kpc",.001,.001,1e4),o.solver==="tree"&&Ge("theta","Opening angle θ","",.01,0,1.5),o.solver==="tree"&&Ge("leaf","Leaf capacity","",1,1,128),o.solver==="tree"&&Ge("depth","Tree depth limit","",1,1,24),!!o.sigma&&Ge("smoothing","SIDM radius","kpc",.01,.01,1e5),Ge("link","FoF link length","kpc",.01,.01,1e5),Ge("seed","Random seed","",1,0,2**32-1)]}),_.jsx("p",{className:"setup-note",children:"Isotropic Plummer initial conditions"})]})]}),_.jsxs("section",{className:"panel view-panel",children:[_.jsxs("div",{className:"panel-heading view-heading",children:[_.jsx("h2",{children:"Particle viewport"}),_.jsx("span",{className:"viewport-tag",children:"3D"}),_.jsxs("div",{className:"view-actions",children:[_.jsx("button",{className:"button viewport-control",onClick:Pt,"aria-label":"Toggle octree boundaries",title:"Octree boundaries","aria-pressed":F,disabled:d.solver==="direct"||E&&!A,children:"Octree boundaries"}),_.jsx("button",{className:"button viewport-control",onClick:()=>z(W+1),"aria-label":"Reset camera",title:"Reset camera",children:"Reset camera"}),_.jsx("button",{className:"button viewport-control",onClick:()=>{var Ee,Je;document.fullscreenElement?document.exitFullscreen():(Je=(Ee=Ct.current)==null?void 0:Ee.requestFullscreen())==null||Je.catch(()=>{})},"aria-label":"Toggle fullscreen",title:"Fullscreen",children:"Fullscreen"})]})]}),_.jsxs("div",{ref:Ct,className:"scene-wrap",children:[_.jsx(n3,{frame:m,show:U,showBoxes:F,reset:W}),_.jsxs("div",{className:"viewport-top",children:[_.jsx("span",{className:"status-chip",children:A?"RUNNING":m?"PAUSED":w?"OFFLINE":"INITIALIZING"}),_.jsxs("span",{children:[d.solver==="tree"?"Barnes–Hut":"Direct gravity"," ",_.jsx("span",{className:"muted",children:"/"})," ",En]})]}),_.jsxs("div",{className:"view-legend",children:[_.jsx("button",{"aria-pressed":U[0],onClick:()=>k([!U[0],U[1]]),className:"halo-a",children:"Halo A"}),d.preset!=="isolated"&&_.jsx("button",{"aria-pressed":U[1],onClick:()=>k([U[0],!U[1]]),className:"halo-b",children:"Halo B"})]}),_.jsx("div",{className:"view-guide",children:"Drag to orbit · Scroll to zoom · Shift + drag to pan"})]}),_.jsxs("div",{className:"transport",children:[_.jsx("button",{className:"button playback",disabled:!g,onClick:()=>v(!A),children:A?"Pause":ae!=null&&ae.step?"Resume":"Play"}),_.jsx("button",{className:"button transport-control",title:"Advance one step","aria-label":"Advance one step",disabled:!g||A||E,onClick:()=>void Xe(1),children:"Single step"}),_.jsx("button",{className:"button transport-control",title:"Reset run","aria-label":"Reset run",disabled:!g||E,onClick:()=>void st(d,x),children:"Reset run"}),_.jsx("span",{className:"transport-divider"}),_.jsxs("label",{className:"rate",children:[_.jsx("span",{className:"sr-only",children:"Playback speed"}),_.jsxs("select",{value:H,onChange:Ee=>q(Number(Ee.target.value)),children:[_.jsx("option",{value:"1",children:"¼×"}),_.jsx("option",{value:"2",children:"½×"}),_.jsx("option",{value:"4",children:"1×"}),_.jsx("option",{value:"8",children:"2×"}),_.jsx("option",{value:"12",children:"3×"})]})]}),_.jsxs("div",{className:"clock",children:[_.jsx("span",{children:"T"})," ",Ue(ae==null?void 0:ae.time)," ",_.jsx("small",{children:"Myr"}),_.jsx("b",{})," ",_.jsx("span",{children:"STEP"})," ",Ue(ae==null?void 0:ae.step)]})]})]}),_.jsxs("aside",{className:"diagnostic-stack",children:[_.jsxs("section",{className:"panel telemetry",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Run telemetry"})}),_.jsxs("div",{className:"telemetry-main",children:[_.jsx("span",{children:"HALO SEPARATION"}),_.jsxs("strong",{children:[d.preset==="isolated"?"—":Ue((ae==null?void 0:ae.separation)===void 0?void 0:ae.separation/1e3,2)," ",_.jsx("small",{children:"Mpc"})]})]}),_.jsxs("dl",{children:[_.jsxs("div",{children:[_.jsx("dt",{children:"Total particles"}),_.jsx("dd",{children:m?Ue(d.count):"—"})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Energy drift"}),_.jsx("dd",{className:"value-accent",children:ae?Ue(ae.drift*100,3)+"%":"—"})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"FoF groups"}),_.jsx("dd",{children:Ue(ae==null?void 0:ae.groups)})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Scattering events"}),_.jsx("dd",{children:Ue(ae==null?void 0:ae.scatter)})]})]}),ae&&ae.max_particle_optical_depth>.1&&_.jsxs("p",{className:"caution",title:"A smaller time step reduces accumulated scattering probability.",children:["High SIDM optical depth (",Ue(ae.max_particle_optical_depth,2),"). Reduce Δt."]})]}),_.jsxs("section",{className:"panel structures",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"C data structures"})}),_.jsxs("dl",{children:[_.jsxs("div",{children:[_.jsx("dt",{children:"Octree nodes"}),_.jsx("dd",{children:Ue(ae==null?void 0:ae.nodes)})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Hash cells"}),_.jsx("dd",{children:Ue(ae==null?void 0:ae.cells)})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Largest FoF group"}),_.jsx("dd",{children:Ue(ae==null?void 0:ae.largest)})]}),_.jsxs("div",{children:[_.jsx("dt",{children:"Min-heap"}),_.jsx("dd",{title:d.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active",children:d.adaptive?"Active":"Idle"})]})]}),_.jsx("button",{className:"disclosure inspect",onClick:()=>{Le(!Me),!Me&&g&&an()},"aria-expanded":Me,children:_.jsx("span",{children:Me?"Hide diagnostics":"Inspect diagnostics"})})]})]})]}),Me&&_.jsxs("section",{className:"panel deep-diagnostics",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Engine diagnostics"})}),_.jsx("div",{className:"deep-grid",children:[["Depth","depth"],["Aggregates accepted","accepted"],["Nodes opened","opened"],["Stack pushes","pushes"],["Stack pops","pops"],["Force evaluations","interactions"],["Hash collisions","collisions"],["Candidates examined","candidates"],["Tree build (ms)","tree_ms"],["Force walk (ms)","force_ms"],["Last Δt (Myr)","last_dt"],["Heap builds","heap_builds"],["Heap peeks","heap_peeks"]].map(([Ee,Je])=>_.jsxs("div",{children:[_.jsx("span",{children:Ee}),_.jsx("strong",{children:Ue(ae==null?void 0:ae[Je],Je.endsWith("_ms")||Je==="last_dt"?2:0)})]},Je))}),_.jsxs("div",{className:"groups",children:[_.jsx("button",{className:"button",disabled:!g,onClick:()=>void an(),children:"Refresh FoF groups"}),ye&&_.jsx("p",{role:"alert",children:ye}),Z&&_.jsx("div",{className:"group-table",children:_.jsxs("table",{children:[_.jsx("caption",{children:"Largest geometric components at last refresh"}),_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Particles"}),_.jsx("th",{children:"Mass (M☉)"}),_.jsx("th",{children:"Centre (kpc)"})]})}),_.jsx("tbody",{children:Z.slice(0,8).map((Ee,Je)=>_.jsxs("tr",{children:[_.jsx("td",{children:Ue(Ee.count)}),_.jsx("td",{children:Ee.mass.toExponential(3)}),_.jsx("td",{children:Ee.center.map(P=>Ue(P,1)).join(" / ")})]},Je))})]})})]})]}),_.jsxs("div",{className:"chart-heading",children:[_.jsx("div",{children:_.jsx("h2",{children:"Evolution"})}),_.jsxs("span",{children:[H0[x]," ",_.jsx("b",{children:"·"})," Seed ",d.seed]})]}),_.jsxs("div",{className:"chart-grid",children:[_.jsx(Gf,{history:y,field:"separation",label:"Halo separation",unit:"kpc",color:"#efbc75"}),_.jsx(Gf,{history:y,field:"drift",label:"Energy conservation",unit:"% drift",color:"#b6adfa",scale:100}),_.jsx(Gf,{history:y,field:"scatter",label:"Scattering events",unit:"cumulative",color:"#61cadd"})]}),_.jsxs("details",{children:[_.jsx("summary",{children:"Inspect simulation snapshots"}),_.jsx(v3,{id:g,reference:r,setReference:l})]}),_.jsxs("footer",{children:[_.jsxs("span",{children:["Plummer halos · ",d.adaptive?"Experimental synchronized steps":"Fixed-step leapfrog"," · Physical units"]}),g&&_.jsxs("div",{className:"footer-downloads",children:[_.jsx("button",{className:"button",onClick:()=>g3(y),disabled:!y.length,children:"Export telemetry CSV"}),_.jsx("a",{href:"/api/runs/"+g+"/snapshot.h5",children:"Download HDF5 snapshot"})]})]})]}):_.jsxs("main",{className:"workspace secondary",children:[t==="projection"&&_.jsxs(_.Fragment,{children:[_.jsx(Fl,{section:"COMPARISON",title:"Compare simulation with public data",text:"Match your saved C simulation snapshots against a published lensing map."}),_.jsx(d3,{onRecord:s})]}),t==="calculator"&&_.jsx(S3,{}),t==="validation"&&_.jsx(M3,{}),t==="research"&&_.jsxs(_.Fragment,{children:[_.jsx(Fl,{section:"RESEARCH",title:"Research evidence",text:"Trace model comparisons back to measured results and original research."}),_.jsx(h3,{recordId:a})]})]})]})}function Fl({section:t,title:e,text:n}){return _.jsx("div",{className:"page-heading",children:_.jsxs("div",{children:[_.jsxs("p",{className:"crumb",children:["WORKBENCH ",_.jsx("span",{children:"/"})," ",t]}),_.jsx("h1",{children:e}),_.jsx("p",{className:"subtitle",children:n})]})})}function v3({id:t,reference:e,setReference:n}){const[i,a]=xe.useState((e==null?void 0:e.axis)??2),[s,r]=xe.useState((e==null?void 0:e.radius)??4500),[l,o]=xe.useState(null),[c,d]=xe.useState(!1),[p,f]=xe.useState("");async function h(R){R.preventDefault(),d(!0),f("");try{o(await(await pi("/api/runs/"+t+"/density?axis="+i+"&radius="+s)).json())}catch(A){f(A.message)}finally{d(!1)}}const x=e&&l&&e!==l&&e.axis===l.axis&&e.radius===l.radius&&e.bins===l.bins&&e.unit===l.unit&&Math.abs(e.time-l.time)<1e-8,M=x?{...l,values:l.values.map((R,A)=>R-e.values[A])}:null,g=x?Math.max(...e.values,...l.values):void 0,u=M?M.values.reduce((R,A)=>Math.max(R,Math.abs(A)),0):void 0,m=M&&M.values.reduce((R,A)=>R+Math.abs(A),0)/M.values.length,S=M&&Math.sqrt(M.values.reduce((R,A)=>R+A*A,0)/M.values.length),y=R=>(R.settings.sigma?"SIDM σ/m = "+R.settings.sigma+" cm²/g":"CDM")+" · seed "+R.settings.seed;return _.jsxs(_.Fragment,{children:[_.jsx(Fl,{section:"MASS PROJECTION",title:"Projected mass density",text:"Inspect a snapshot or compare two simulations at the same physical time."}),_.jsxs("div",{className:"secondary-grid",children:[_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Projection settings"})}),_.jsxs("form",{className:"workspace-form",onSubmit:h,children:[_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Integrate along"}),_.jsxs("select",{value:i,onChange:R=>a(Number(R.target.value)),children:[_.jsx("option",{value:"2",children:"z axis (x–y plane)"}),_.jsx("option",{value:"1",children:"y axis (z–x plane)"}),_.jsx("option",{value:"0",children:"x axis (y–z plane)"})]})]}),_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Half-width (kpc)"}),_.jsx("input",{type:"number",min:"1",max:"1000000",required:!0,value:s,onChange:R=>r(Number(R.target.value))})]}),_.jsx("button",{className:"button primary",disabled:!t||c,children:"Generate map"}),_.jsx("button",{type:"button",className:"button",disabled:!l,onClick:()=>n(l),children:"Pin as reference"}),e&&_.jsxs(_.Fragment,{children:[_.jsxs("p",{className:"muted",children:["Pinned at ",Ue(e.time)," Myr · ",y(e)]}),_.jsx("button",{type:"button",className:"button",onClick:()=>n(null),children:"Clear reference"})]}),p&&_.jsx("p",{role:"alert",children:p})]})]}),_.jsxs("div",{className:"projection-results",children:[e&&l&&e!==l&&!x&&_.jsx("p",{className:"error",children:"Match the pinned map’s time, axis and extent before computing residuals."}),_.jsxs("div",{className:e?"projection-pair":"",children:[e&&_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Pinned reference"})}),_.jsx(Vf,{data:e,maxValue:g}),_.jsx("p",{className:"projection-caption",children:y(e)})]}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Surface mass density (M☉/kpc²)"})}),_.jsx(Vf,{data:l,maxValue:g}),l&&_.jsx("p",{className:"projection-caption",children:y(l)})]})]}),M&&_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Residual (current − reference)"})}),_.jsxs("div",{className:"residual-layout",children:[_.jsx(Vf,{data:M,maxValue:u,residual:!0}),_.jsxs("div",{className:"workspace-form",children:[_.jsxs("div",{className:"result-grid",children:[_.jsxs("div",{children:[_.jsx("span",{children:"MAE"}),_.jsx("strong",{children:m==null?void 0:m.toExponential(3)}),_.jsx("small",{children:"M☉/kpc²"})]}),_.jsxs("div",{children:[_.jsx("span",{children:"RMSE"}),_.jsx("strong",{children:S==null?void 0:S.toExponential(3)}),_.jsx("small",{children:"M☉/kpc²"})]})]}),_.jsx("p",{className:"muted",children:"Pixel-wise surface-density differences. The two source maps share a color scale."})]})]})]})]})]})]})}const G0=["NFW","Plummer","Hernquist","Burkert","Einasto"],x3=["ρₛ / [x(1 + x)²]","ρₛ(1 + x²)⁻⁵ᐟ²","ρₛ / [x(1 + x)³]","ρₛ / [(1 + x)(1 + x²)]","ρₛ exp[(2/α)(1 − xᵅ)]"];function S3(){const[t,e]=xe.useState(1),[n,i]=xe.useState([420,420,32e5,.18]),[a,s]=xe.useState(null),[r,l]=xe.useState(!1),[o,c]=xe.useState("");async function d(p){p.preventDefault(),c(""),l(!0);const[f,h,x,M]=n;try{const g=await(await pi("/api/profile?"+new URLSearchParams({profile:String(t),radius:String(f),scale:String(h),rho:String(x),alpha:String(M)}))).json();s({...g,profile:t,input:[...n]})}catch(g){c(g.message)}finally{l(!1)}}return _.jsxs(_.Fragment,{children:[_.jsx(Fl,{section:"CALCULATOR",title:"Halo profile calculator",text:"Evaluate spherical density and enclosed mass using the C engine."}),_.jsxs("div",{className:"secondary-grid",children:[_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Profile inputs"})}),_.jsxs("form",{className:"workspace-form",onSubmit:d,children:[_.jsxs("label",{className:"field",children:[_.jsx("span",{children:"Density profile"}),_.jsx("select",{value:t,onChange:p=>e(Number(p.target.value)),children:G0.map((p,f)=>_.jsx("option",{value:f,children:p},p))})]}),["Radius (kpc)","Scale radius (kpc)","Scale density (M☉/kpc³)","Einasto α"].slice(0,t===4?4:3).map((p,f)=>_.jsxs("label",{className:"field",children:[_.jsx("span",{children:p}),_.jsx("input",{type:"number",min:f===2?0:f===3?.05:1e-6,max:f===3?1:f===2?1e20:1e6,step:"any",required:!0,value:n[f],onChange:h=>i(n.map((x,M)=>M===f?Number(h.target.value):x))})]},p)),_.jsx("button",{className:"button primary",disabled:r,children:"Calculate"}),o&&_.jsx("p",{role:"alert",children:o})]})]}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"Profile results"})}),_.jsxs("div",{className:"workspace-form math",children:[_.jsxs("p",{children:["ρ(r) = ",x3[(a==null?void 0:a.profile)??t]]}),_.jsx("p",{children:"M(<r) = 4π ∫₀ʳ ρ(s) s² ds"}),_.jsx("p",{className:"muted",children:"x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified."}),a&&_.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"result-grid",children:[_.jsxs("div",{children:[_.jsx("span",{children:"Local density"}),_.jsx("strong",{children:a.density.toExponential(4)}),_.jsx("small",{children:"M☉/kpc³"})]}),_.jsxs("div",{children:[_.jsx("span",{children:"Enclosed mass"}),_.jsx("strong",{children:a.mass.toExponential(4)}),_.jsx("small",{children:"M☉"})]})]}),_.jsxs("p",{className:"muted",children:[G0[a.profile]," at r = ",a.input[0]," kpc, rₛ = ",a.input[1]," kpc, ρₛ = ",a.input[2]," M☉/kpc³",a.profile===4?", α = "+a.input[3]:"","."]})]})]})]})]})]})}function M3(){const[t,e]=xe.useState(""),[n,i]=xe.useState("");return xe.useEffect(()=>{pi("/api/validation").then(a=>a.json()).then(a=>e(a.report)).catch(a=>i(a.message))},[]),_.jsxs(_.Fragment,{children:[_.jsx(Fl,{section:"VALIDATION",title:"Numerical validation",text:"Measured results from the most recent local C test build."}),_.jsxs("section",{className:"panel",children:[_.jsx("div",{className:"panel-heading",children:_.jsx("h2",{children:"C17 test suite"})}),_.jsxs("div",{className:"workspace-form",children:[t&&_.jsx(l3,{report:t}),_.jsx("pre",{className:"validation-report",children:n||t||"Loading local results…"}),_.jsx("p",{className:"muted",children:"Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr."})]})]})]})}PE.createRoot(document.getElementById("root")).render(_.jsx(_3,{}));
