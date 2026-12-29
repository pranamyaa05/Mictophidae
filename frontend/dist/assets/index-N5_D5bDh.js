(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var K0={exports:{}},_u={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var WS=Symbol.for("react.transitional.element"),qS=Symbol.for("react.fragment");function Q0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:WS,type:t,key:i,ref:e!==void 0?e:null,props:n}}_u.Fragment=qS;_u.jsx=Q0;_u.jsxs=Q0;K0.exports=_u;var c=K0.exports,J0={exports:{}},Ke={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xh=Symbol.for("react.transitional.element"),YS=Symbol.for("react.portal"),ZS=Symbol.for("react.fragment"),KS=Symbol.for("react.strict_mode"),QS=Symbol.for("react.profiler"),JS=Symbol.for("react.consumer"),$S=Symbol.for("react.context"),ey=Symbol.for("react.forward_ref"),ty=Symbol.for("react.suspense"),ny=Symbol.for("react.memo"),$0=Symbol.for("react.lazy"),iy=Symbol.for("react.activity"),hm=Symbol.iterator;function ay(t){return t===null||typeof t!="object"?null:(t=hm&&t[hm]||t["@@iterator"],typeof t=="function"?t:null)}var ev={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tv=Object.assign,nv={};function Vr(t,e,n){this.props=t,this.context=e,this.refs=nv,this.updater=n||ev}Vr.prototype.isReactComponent={};Vr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Vr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function iv(){}iv.prototype=Vr.prototype;function Wh(t,e,n){this.props=t,this.context=e,this.refs=nv,this.updater=n||ev}var qh=Wh.prototype=new iv;qh.constructor=Wh;tv(qh,Vr.prototype);qh.isPureReactComponent=!0;var pm=Array.isArray;function id(){}var It={H:null,A:null,T:null,S:null},av=Object.prototype.hasOwnProperty;function Yh(t,e,n){var i=n.ref;return{$$typeof:Xh,type:t,key:e,ref:i!==void 0?i:null,props:n}}function sy(t,e){return Yh(t.type,e,t.props)}function Zh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Xh}function ry(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var mm=/\/+/g;function Vu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?ry(""+t.key):e.toString(36)}function ly(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(id,id):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function er(t,e,n,i,a){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Xh:case YS:r=!0;break;case $0:return r=t._init,er(r(t._payload),e,n,i,a)}}if(r)return a=a(t),r=i===""?"."+Vu(t,0):i,pm(a)?(n="",r!=null&&(n=r.replace(mm,"$&/")+"/"),er(a,e,n,"",function(u){return u})):a!=null&&(Zh(a)&&(a=sy(a,n+(a.key==null||t&&t.key===a.key?"":(""+a.key).replace(mm,"$&/")+"/")+r)),e.push(a)),1;r=0;var l=i===""?".":i+":";if(pm(t))for(var o=0;o<t.length;o++)i=t[o],s=l+Vu(i,o),r+=er(i,e,n,s,a);else if(o=ay(t),typeof o=="function")for(t=o.call(t),o=0;!(i=t.next()).done;)i=i.value,s=l+Vu(i,o++),r+=er(i,e,n,s,a);else if(s==="object"){if(typeof t.then=="function")return er(ly(t),e,n,i,a);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function So(t,e,n){if(t==null)return t;var i=[],a=0;return er(t,i,"","",function(s){return e.call(n,s,a++)}),i}function oy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var gm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},cy={map:So,forEach:function(t,e,n){So(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return So(t,function(){e++}),e},toArray:function(t){return So(t,function(e){return e})||[]},only:function(t){if(!Zh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ke.Activity=iy;Ke.Children=cy;Ke.Component=Vr;Ke.Fragment=ZS;Ke.Profiler=QS;Ke.PureComponent=Wh;Ke.StrictMode=KS;Ke.Suspense=ty;Ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=It;Ke.__COMPILER_RUNTIME={__proto__:null,c:function(t){return It.H.useMemoCache(t)}};Ke.cache=function(t){return function(){return t.apply(null,arguments)}};Ke.cacheSignal=function(){return null};Ke.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=tv({},t.props),a=t.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!av.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),l=0;l<s;l++)r[l]=arguments[l+2];i.children=r}return Yh(t.type,a,i)};Ke.createContext=function(t){return t={$$typeof:$S,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:JS,_context:t},t};Ke.createElement=function(t,e,n){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)av.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}if(t&&t.defaultProps)for(i in r=t.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Yh(t,s,a)};Ke.createRef=function(){return{current:null}};Ke.forwardRef=function(t){return{$$typeof:ey,render:t}};Ke.isValidElement=Zh;Ke.lazy=function(t){return{$$typeof:$0,_payload:{_status:-1,_result:t},_init:oy}};Ke.memo=function(t,e){return{$$typeof:ny,type:t,compare:e===void 0?null:e}};Ke.startTransition=function(t){var e=It.T,n={};It.T=n;try{var i=t(),a=It.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(id,gm)}catch(s){gm(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),It.T=e}};Ke.unstable_useCacheRefresh=function(){return It.H.useCacheRefresh()};Ke.use=function(t){return It.H.use(t)};Ke.useActionState=function(t,e,n){return It.H.useActionState(t,e,n)};Ke.useCallback=function(t,e){return It.H.useCallback(t,e)};Ke.useContext=function(t){return It.H.useContext(t)};Ke.useDebugValue=function(){};Ke.useDeferredValue=function(t,e){return It.H.useDeferredValue(t,e)};Ke.useEffect=function(t,e){return It.H.useEffect(t,e)};Ke.useEffectEvent=function(t){return It.H.useEffectEvent(t)};Ke.useId=function(){return It.H.useId()};Ke.useImperativeHandle=function(t,e,n){return It.H.useImperativeHandle(t,e,n)};Ke.useInsertionEffect=function(t,e){return It.H.useInsertionEffect(t,e)};Ke.useLayoutEffect=function(t,e){return It.H.useLayoutEffect(t,e)};Ke.useMemo=function(t,e){return It.H.useMemo(t,e)};Ke.useOptimistic=function(t,e){return It.H.useOptimistic(t,e)};Ke.useReducer=function(t,e,n){return It.H.useReducer(t,e,n)};Ke.useRef=function(t){return It.H.useRef(t)};Ke.useState=function(t){return It.H.useState(t)};Ke.useSyncExternalStore=function(t,e,n){return It.H.useSyncExternalStore(t,e,n)};Ke.useTransition=function(){return It.H.useTransition()};Ke.version="19.2.7";J0.exports=Ke;var ee=J0.exports,sv={exports:{}},xu={},rv={exports:{}},lv={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(I,F){var j=I.length;I.push(F);e:for(;0<j;){var z=j-1>>>1,q=I[z];if(0<a(q,F))I[z]=F,I[j]=q,j=z;else break e}}function n(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var F=I[0],j=I.pop();if(j!==F){I[0]=j;e:for(var z=0,q=I.length,ie=q>>>1;z<ie;){var pe=2*(z+1)-1,Oe=I[pe],Z=pe+1,W=I[Z];if(0>a(Oe,j))Z<q&&0>a(W,Oe)?(I[z]=W,I[Z]=j,z=Z):(I[z]=Oe,I[pe]=j,z=pe);else if(Z<q&&0>a(W,j))I[z]=W,I[Z]=j,z=Z;else break e}}return F}function a(I,F){var j=I.sortIndex-F.sortIndex;return j!==0?j:I.id-F.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,l=r.now();t.unstable_now=function(){return r.now()-l}}var o=[],u=[],h=1,p=null,d=3,m=!1,x=!1,M=!1,v=!1,f=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;function y(I){for(var F=n(u);F!==null;){if(F.callback===null)i(u);else if(F.startTime<=I)i(u),F.sortIndex=F.expirationTime,e(o,F);else break;F=n(u)}}function R(I){if(M=!1,y(I),!x)if(n(o)!==null)x=!0,A||(A=!0,H());else{var F=n(u);F!==null&&X(R,F.startTime-I)}}var A=!1,_=-1,b=5,N=-1;function w(){return v?!0:!(t.unstable_now()-N<b)}function D(){if(v=!1,A){var I=t.unstable_now();N=I;var F=!0;try{e:{x=!1,M&&(M=!1,g(_),_=-1),m=!0;var j=d;try{t:{for(y(I),p=n(o);p!==null&&!(p.expirationTime>I&&w());){var z=p.callback;if(typeof z=="function"){p.callback=null,d=p.priorityLevel;var q=z(p.expirationTime<=I);if(I=t.unstable_now(),typeof q=="function"){p.callback=q,y(I),F=!0;break t}p===n(o)&&i(o),y(I)}else i(o);p=n(o)}if(p!==null)F=!0;else{var ie=n(u);ie!==null&&X(R,ie.startTime-I),F=!1}}break e}finally{p=null,d=j,m=!1}F=void 0}}finally{F?H():A=!1}}}var H;if(typeof S=="function")H=function(){S(D)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,U=K.port2;K.port1.onmessage=D,H=function(){U.postMessage(null)}}else H=function(){f(D,0)};function X(I,F){_=f(function(){I(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(I){I.callback=null},t.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<I?Math.floor(1e3/I):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_next=function(I){switch(d){case 1:case 2:case 3:var F=3;break;default:F=d}var j=d;d=F;try{return I()}finally{d=j}},t.unstable_requestPaint=function(){v=!0},t.unstable_runWithPriority=function(I,F){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var j=d;d=I;try{return F()}finally{d=j}},t.unstable_scheduleCallback=function(I,F,j){var z=t.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?z+j:z):j=z,I){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=j+q,I={id:h++,callback:F,priorityLevel:I,startTime:j,expirationTime:q,sortIndex:-1},j>z?(I.sortIndex=j,e(u,I),n(o)===null&&I===n(u)&&(M?(g(_),_=-1):M=!0,X(R,j-z))):(I.sortIndex=q,e(o,I),x||m||(x=!0,A||(A=!0,H()))),I},t.unstable_shouldYield=w,t.unstable_wrapCallback=function(I){var F=d;return function(){var j=d;d=F;try{return I.apply(this,arguments)}finally{d=j}}}})(lv);rv.exports=lv;var uy=rv.exports,ov={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fy=ee;function cv(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sa(){}var Rn={d:{f:Sa,r:function(){throw Error(cv(522))},D:Sa,C:Sa,L:Sa,m:Sa,X:Sa,S:Sa,M:Sa},p:0,findDOMNode:null},dy=Symbol.for("react.portal");function hy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dy,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}var Sl=fy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Su(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rn;Nn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(cv(299));return hy(t,e,null,n)};Nn.flushSync=function(t){var e=Sl.T,n=Rn.p;try{if(Sl.T=null,Rn.p=2,t)return t()}finally{Sl.T=e,Rn.p=n,Rn.d.f()}};Nn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Rn.d.C(t,e))};Nn.prefetchDNS=function(t){typeof t=="string"&&Rn.d.D(t)};Nn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=Su(n,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Rn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Rn.d.X(t,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Nn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Su(e.as,e.crossOrigin);Rn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Rn.d.M(t)};Nn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=Su(n,e.crossOrigin);Rn.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Nn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Su(e.as,e.crossOrigin);Rn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Rn.d.m(t)};Nn.requestFormReset=function(t){Rn.d.r(t)};Nn.unstable_batchedUpdates=function(t,e){return t(e)};Nn.useFormState=function(t,e,n){return Sl.H.useFormState(t,e,n)};Nn.useFormStatus=function(){return Sl.H.useHostTransitionStatus()};Nn.version="19.2.7";function uv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uv)}catch(t){console.error(t)}}uv(),ov.exports=Nn;var py=ov.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nn=uy,fv=ee,my=py;function se(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function dv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function eo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function hv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function pv(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function vm(t){if(eo(t)!==t)throw Error(se(188))}function gy(t){var e=t.alternate;if(!e){if(e=eo(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return vm(a),t;if(s===i)return vm(a),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,l=a.child;l;){if(l===n){r=!0,n=a,i=s;break}if(l===i){r=!0,i=a,n=s;break}l=l.sibling}if(!r){for(l=s.child;l;){if(l===n){r=!0,n=s,i=a;break}if(l===i){r=!0,i=s,n=a;break}l=l.sibling}if(!r)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function mv(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=mv(t),e!==null)return e;t=t.sibling}return null}var Ft=Object.assign,vy=Symbol.for("react.element"),yo=Symbol.for("react.transitional.element"),hl=Symbol.for("react.portal"),sr=Symbol.for("react.fragment"),gv=Symbol.for("react.strict_mode"),ad=Symbol.for("react.profiler"),vv=Symbol.for("react.consumer"),ia=Symbol.for("react.context"),Kh=Symbol.for("react.forward_ref"),sd=Symbol.for("react.suspense"),rd=Symbol.for("react.suspense_list"),Qh=Symbol.for("react.memo"),Aa=Symbol.for("react.lazy"),ld=Symbol.for("react.activity"),_y=Symbol.for("react.memo_cache_sentinel"),_m=Symbol.iterator;function el(t){return t===null||typeof t!="object"?null:(t=_m&&t[_m]||t["@@iterator"],typeof t=="function"?t:null)}var xy=Symbol.for("react.client.reference");function od(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===xy?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case sr:return"Fragment";case ad:return"Profiler";case gv:return"StrictMode";case sd:return"Suspense";case rd:return"SuspenseList";case ld:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case hl:return"Portal";case ia:return t.displayName||"Context";case vv:return(t._context.displayName||"Context")+".Consumer";case Kh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Qh:return e=t.displayName||null,e!==null?e:od(t.type)||"Memo";case Aa:e=t._payload,t=t._init;try{return od(t(e))}catch{}}return null}var pl=Array.isArray,je=fv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yt=my.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vs={pending:!1,data:null,method:null,action:null},cd=[],rr=-1;function Hi(t){return{current:t}}function un(t){0>rr||(t.current=cd[rr],cd[rr]=null,rr--)}function Ut(t,e){rr++,cd[rr]=t.current,t.current=e}var Ii=Hi(null),Il=Hi(null),Ga=Hi(null),Dc=Hi(null);function Lc(t,e){switch(Ut(Ga,e),Ut(Il,t),Ut(Ii,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?bg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=bg(e),t=Fx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}un(Ii),Ut(Ii,t)}function Rr(){un(Ii),un(Il),un(Ga)}function ud(t){t.memoizedState!==null&&Ut(Dc,t);var e=Ii.current,n=Fx(e,t.type);e!==n&&(Ut(Il,t),Ut(Ii,n))}function Uc(t){Il.current===t&&(un(Ii),un(Il)),Dc.current===t&&(un(Dc),ql._currentValue=vs)}var ku,xm;function fs(t){if(ku===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ku=e&&e[1]||"",xm=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ku+t+xm}var ju=!1;function Xu(t,e){if(!t||ju)return"";ju=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(m){var d=m}Reflect.construct(t,[],p)}else{try{p.call()}catch(m){d=m}t.call(p.prototype)}}else{try{throw Error()}catch(m){d=m}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(m){if(m&&d&&typeof m.stack=="string")return[m.stack,d.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],l=s[1];if(r&&l){var o=r.split(`
`),u=l.split(`
`);for(a=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(i===o.length||a===u.length)for(i=o.length-1,a=u.length-1;1<=i&&0<=a&&o[i]!==u[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==u[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==u[a]){var h=`
`+o[i].replace(" at new "," at ");return t.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",t.displayName)),h}while(1<=i&&0<=a);break}}}finally{ju=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?fs(n):""}function Sy(t,e){switch(t.tag){case 26:case 27:case 5:return fs(t.type);case 16:return fs("Lazy");case 13:return t.child!==e&&e!==null?fs("Suspense Fallback"):fs("Suspense");case 19:return fs("SuspenseList");case 0:case 15:return Xu(t.type,!1);case 11:return Xu(t.type.render,!1);case 1:return Xu(t.type,!0);case 31:return fs("Activity");default:return""}}function Sm(t){try{var e="",n=null;do e+=Sy(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var fd=Object.prototype.hasOwnProperty,Jh=nn.unstable_scheduleCallback,Wu=nn.unstable_cancelCallback,yy=nn.unstable_shouldYield,My=nn.unstable_requestPaint,qn=nn.unstable_now,Ey=nn.unstable_getCurrentPriorityLevel,_v=nn.unstable_ImmediatePriority,xv=nn.unstable_UserBlockingPriority,Oc=nn.unstable_NormalPriority,by=nn.unstable_LowPriority,Sv=nn.unstable_IdlePriority,Ty=nn.log,Ay=nn.unstable_setDisableYieldValue,to=null,Yn=null;function Oa(t){if(typeof Ty=="function"&&Ay(t),Yn&&typeof Yn.setStrictMode=="function")try{Yn.setStrictMode(to,t)}catch{}}var Zn=Math.clz32?Math.clz32:wy,Ry=Math.log,Cy=Math.LN2;function wy(t){return t>>>=0,t===0?32:31-(Ry(t)/Cy|0)|0}var Mo=256,Eo=262144,bo=4194304;function ds(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function yu(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var a=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var l=i&134217727;return l!==0?(i=l&~s,i!==0?a=ds(i):(r&=l,r!==0?a=ds(r):n||(n=l&~t,n!==0&&(a=ds(n))))):(l=i&~s,l!==0?a=ds(l):r!==0?a=ds(r):n||(n=i&~t,n!==0&&(a=ds(n)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:a}function no(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Ny(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yv(){var t=bo;return bo<<=1,!(bo&62914560)&&(bo=4194304),t}function qu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function io(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Dy(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var l=t.entanglements,o=t.expirationTimes,u=t.hiddenUpdates;for(n=r&~n;0<n;){var h=31-Zn(n),p=1<<h;l[h]=0,o[h]=-1;var d=u[h];if(d!==null)for(u[h]=null,h=0;h<d.length;h++){var m=d[h];m!==null&&(m.lane&=-536870913)}n&=~p}i!==0&&Mv(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function Mv(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Zn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function Ev(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Zn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function bv(t,e){var n=e&-e;return n=n&42?1:$h(n),n&(t.suspendedLanes|e)?0:n}function $h(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ep(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function Tv(){var t=yt.p;return t!==0?t:(t=window.event,t===void 0?32:Yx(t.type))}function ym(t,e){var n=yt.p;try{return yt.p=t,e()}finally{yt.p=n}}var ns=Math.random().toString(36).slice(2),hn="__reactFiber$"+ns,Bn="__reactProps$"+ns,kr="__reactContainer$"+ns,dd="__reactEvents$"+ns,Ly="__reactListeners$"+ns,Uy="__reactHandles$"+ns,Mm="__reactResources$"+ns,ao="__reactMarker$"+ns;function tp(t){delete t[hn],delete t[Bn],delete t[dd],delete t[Ly],delete t[Uy]}function lr(t){var e=t[hn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[kr]||n[hn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=wg(t);t!==null;){if(n=t[hn])return n;t=wg(t)}return e}t=n,n=t.parentNode}return null}function jr(t){if(t=t[hn]||t[kr]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ml(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(se(33))}function _r(t){var e=t[Mm];return e||(e=t[Mm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function cn(t){t[ao]=!0}var Av=new Set,Rv={};function Ls(t,e){Cr(t,e),Cr(t+"Capture",e)}function Cr(t,e){for(Rv[t]=e,t=0;t<e.length;t++)Av.add(e[t])}var Oy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Em={},bm={};function Py(t){return fd.call(bm,t)?!0:fd.call(Em,t)?!1:Oy.test(t)?bm[t]=!0:(Em[t]=!0,!1)}function cc(t,e,n){if(Py(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function To(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function ji(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Cv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Iy(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function hd(t){if(!t._valueTracker){var e=Cv(t)?"checked":"value";t._valueTracker=Iy(t,e,""+t[e])}}function wv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Cv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Pc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Fy=/[\n"\\]/g;function ri(t){return t.replace(Fy,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function pd(t,e,n,i,a,s,r,l){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ii(e)):t.value!==""+ii(e)&&(t.value=""+ii(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?md(t,r,ii(e)):n!=null?md(t,r,ii(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?t.name=""+ii(l):t.removeAttribute("name")}function Nv(t,e,n,i,a,s,r,l){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){hd(t);return}n=n!=null?""+ii(n):"",e=e!=null?""+ii(e):n,l||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=l?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),hd(t)}function md(t,e,n){e==="number"&&Pc(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function xr(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+ii(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function Dv(t,e,n){if(e!=null&&(e=""+ii(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+ii(n):""}function Lv(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(se(92));if(pl(i)){if(1<i.length)throw Error(se(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=ii(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),hd(t)}function wr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var zy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Tm(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||zy.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Uv(t,e,n){if(e!=null&&typeof e!="object")throw Error(se(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&Tm(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&Tm(t,s,e[s])}function np(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var By=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Hy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function uc(t){return Hy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function aa(){}var gd=null;function ip(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var or=null,Sr=null;function Am(t){var e=jr(t);if(e&&(t=e.stateNode)){var n=t[Bn]||null;e:switch(t=e.stateNode,e.type){case"input":if(pd(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ri(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[Bn]||null;if(!a)throw Error(se(90));pd(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&wv(i)}break e;case"textarea":Dv(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&xr(t,!!n.multiple,e,!1)}}}var Yu=!1;function Ov(t,e,n){if(Yu)return t(e,n);Yu=!0;try{var i=t(e);return i}finally{if(Yu=!1,(or!==null||Sr!==null)&&(Uu(),or&&(e=or,t=Sr,Sr=or=null,Am(e),t)))for(e=0;e<t.length;e++)Am(t[e])}}function Fl(t,e){var n=t.stateNode;if(n===null)return null;var i=n[Bn]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vd=!1;if(da)try{var tl={};Object.defineProperty(tl,"passive",{get:function(){vd=!0}}),window.addEventListener("test",tl,tl),window.removeEventListener("test",tl,tl)}catch{vd=!1}var Pa=null,ap=null,fc=null;function Pv(){if(fc)return fc;var t,e=ap,n=e.length,i,a="value"in Pa?Pa.value:Pa.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return fc=a.slice(t,1<i?1-i:void 0)}function dc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ao(){return!0}function Rm(){return!1}function Hn(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ao:Rm,this.isPropagationStopped=Rm,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ao)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ao)},persist:function(){},isPersistent:Ao}),e}var Us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mu=Hn(Us),so=Ft({},Us,{view:0,detail:0}),Gy=Hn(so),Zu,Ku,nl,Eu=Ft({},so,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==nl&&(nl&&t.type==="mousemove"?(Zu=t.screenX-nl.screenX,Ku=t.screenY-nl.screenY):Ku=Zu=0,nl=t),Zu)},movementY:function(t){return"movementY"in t?t.movementY:Ku}}),Cm=Hn(Eu),Vy=Ft({},Eu,{dataTransfer:0}),ky=Hn(Vy),jy=Ft({},so,{relatedTarget:0}),Qu=Hn(jy),Xy=Ft({},Us,{animationName:0,elapsedTime:0,pseudoElement:0}),Wy=Hn(Xy),qy=Ft({},Us,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yy=Hn(qy),Zy=Ft({},Us,{data:0}),wm=Hn(Zy),Ky={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $y(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Jy[t])?!!e[t]:!1}function sp(){return $y}var eM=Ft({},so,{key:function(t){if(t.key){var e=Ky[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=dc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Qy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sp,charCode:function(t){return t.type==="keypress"?dc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?dc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),tM=Hn(eM),nM=Ft({},Eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Hn(nM),iM=Ft({},so,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sp}),aM=Hn(iM),sM=Ft({},Us,{propertyName:0,elapsedTime:0,pseudoElement:0}),rM=Hn(sM),lM=Ft({},Eu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oM=Hn(lM),cM=Ft({},Us,{newState:0,oldState:0}),uM=Hn(cM),fM=[9,13,27,32],rp=da&&"CompositionEvent"in window,yl=null;da&&"documentMode"in document&&(yl=document.documentMode);var dM=da&&"TextEvent"in window&&!yl,Iv=da&&(!rp||yl&&8<yl&&11>=yl),Dm=" ",Lm=!1;function Fv(t,e){switch(t){case"keyup":return fM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cr=!1;function hM(t,e){switch(t){case"compositionend":return zv(e);case"keypress":return e.which!==32?null:(Lm=!0,Dm);case"textInput":return t=e.data,t===Dm&&Lm?null:t;default:return null}}function pM(t,e){if(cr)return t==="compositionend"||!rp&&Fv(t,e)?(t=Pv(),fc=ap=Pa=null,cr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Iv&&e.locale!=="ko"?null:e.data;default:return null}}var mM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!mM[t.type]:e==="textarea"}function Bv(t,e,n,i){or?Sr?Sr.push(i):Sr=[i]:or=i,e=$c(e,"onChange"),0<e.length&&(n=new Mu("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ml=null,zl=null;function gM(t){Ox(t,0)}function bu(t){var e=ml(t);if(wv(e))return t}function Om(t,e){if(t==="change")return e}var Hv=!1;if(da){var Ju;if(da){var $u="oninput"in document;if(!$u){var Pm=document.createElement("div");Pm.setAttribute("oninput","return;"),$u=typeof Pm.oninput=="function"}Ju=$u}else Ju=!1;Hv=Ju&&(!document.documentMode||9<document.documentMode)}function Im(){Ml&&(Ml.detachEvent("onpropertychange",Gv),zl=Ml=null)}function Gv(t){if(t.propertyName==="value"&&bu(zl)){var e=[];Bv(e,zl,t,ip(t)),Ov(gM,e)}}function vM(t,e,n){t==="focusin"?(Im(),Ml=e,zl=n,Ml.attachEvent("onpropertychange",Gv)):t==="focusout"&&Im()}function _M(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bu(zl)}function xM(t,e){if(t==="click")return bu(e)}function SM(t,e){if(t==="input"||t==="change")return bu(e)}function yM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:yM;function Bl(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!fd.call(e,a)||!Qn(t[a],e[a]))return!1}return!0}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zm(t,e){var n=Fm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fm(n)}}function Vv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Vv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function kv(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Pc(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Pc(t.document)}return e}function lp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var MM=da&&"documentMode"in document&&11>=document.documentMode,ur=null,_d=null,El=null,xd=!1;function Bm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;xd||ur==null||ur!==Pc(i)||(i=ur,"selectionStart"in i&&lp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),El&&Bl(El,i)||(El=i,i=$c(_d,"onSelect"),0<i.length&&(e=new Mu("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ur)))}function rs(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var fr={animationend:rs("Animation","AnimationEnd"),animationiteration:rs("Animation","AnimationIteration"),animationstart:rs("Animation","AnimationStart"),transitionrun:rs("Transition","TransitionRun"),transitionstart:rs("Transition","TransitionStart"),transitioncancel:rs("Transition","TransitionCancel"),transitionend:rs("Transition","TransitionEnd")},ef={},jv={};da&&(jv=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function Os(t){if(ef[t])return ef[t];if(!fr[t])return t;var e=fr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in jv)return ef[t]=e[n];return t}var Xv=Os("animationend"),Wv=Os("animationiteration"),qv=Os("animationstart"),EM=Os("transitionrun"),bM=Os("transitionstart"),TM=Os("transitioncancel"),Yv=Os("transitionend"),Zv=new Map,Sd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sd.push("scrollEnd");function bi(t,e){Zv.set(t,e),Ls(e,[t])}var Ic=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ti=[],dr=0,op=0;function Tu(){for(var t=dr,e=op=dr=0;e<t;){var n=ti[e];ti[e++]=null;var i=ti[e];ti[e++]=null;var a=ti[e];ti[e++]=null;var s=ti[e];if(ti[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&Kv(n,a,s)}}function Au(t,e,n,i){ti[dr++]=t,ti[dr++]=e,ti[dr++]=n,ti[dr++]=i,op|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function cp(t,e,n,i){return Au(t,e,n,i),Fc(t)}function Ps(t,e){return Au(t,null,null,e),Fc(t)}function Kv(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,a&&e!==null&&(a=31-Zn(n),t=s.hiddenUpdates,i=t[a],i===null?t[a]=[e]:i.push(e),e.lane=n|536870912),s):null}function Fc(t){if(50<Ll)throw Ll=0,Gd=null,Error(se(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var hr={};function AM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,e,n,i){return new AM(t,e,n,i)}function up(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,e){var n=t.alternate;return n===null?(n=Xn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Qv(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function hc(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")up(t)&&(r=1);else if(typeof t=="string")r=DE(t,n,Ii.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case ld:return t=Xn(31,n,e,a),t.elementType=ld,t.lanes=s,t;case sr:return _s(n.children,a,s,e);case gv:r=8,a|=24;break;case ad:return t=Xn(12,n,e,a|2),t.elementType=ad,t.lanes=s,t;case sd:return t=Xn(13,n,e,a),t.elementType=sd,t.lanes=s,t;case rd:return t=Xn(19,n,e,a),t.elementType=rd,t.lanes=s,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ia:r=10;break e;case vv:r=9;break e;case Kh:r=11;break e;case Qh:r=14;break e;case Aa:r=16,i=null;break e}r=29,n=Error(se(130,t===null?"null":typeof t,"")),i=null}return e=Xn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function _s(t,e,n,i){return t=Xn(7,t,i,e),t.lanes=n,t}function tf(t,e,n){return t=Xn(6,t,null,e),t.lanes=n,t}function Jv(t){var e=Xn(18,null,null,0);return e.stateNode=t,e}function nf(t,e,n){return e=Xn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Hm=new WeakMap;function li(t,e){if(typeof t=="object"&&t!==null){var n=Hm.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Sm(e)},Hm.set(t,e),e)}return{value:t,source:e,stack:Sm(e)}}var pr=[],mr=0,zc=null,Hl=0,ai=[],si=0,Qa=null,Di=1,Li="";function ea(t,e){pr[mr++]=Hl,pr[mr++]=zc,zc=t,Hl=e}function $v(t,e,n){ai[si++]=Di,ai[si++]=Li,ai[si++]=Qa,Qa=t;var i=Di;t=Li;var a=32-Zn(i)-1;i&=~(1<<a),n+=1;var s=32-Zn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Di=1<<32-Zn(e)+a|n<<a|i,Li=s+t}else Di=1<<s|n<<a|i,Li=t}function fp(t){t.return!==null&&(ea(t,1),$v(t,1,0))}function dp(t){for(;t===zc;)zc=pr[--mr],pr[mr]=null,Hl=pr[--mr],pr[mr]=null;for(;t===Qa;)Qa=ai[--si],ai[si]=null,Li=ai[--si],ai[si]=null,Di=ai[--si],ai[si]=null}function e_(t,e){ai[si++]=Di,ai[si++]=Li,ai[si++]=Qa,Di=e.id,Li=e.overflow,Qa=t}var pn=null,Pt=null,ft=!1,Va=null,oi=!1,yd=Error(se(519));function Ja(t){var e=Error(se(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Gl(li(e,t)),yd}function Gm(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[hn]=t,e[Bn]=i,n){case"dialog":it("cancel",e),it("close",e);break;case"iframe":case"object":case"embed":it("load",e);break;case"video":case"audio":for(n=0;n<Xl.length;n++)it(Xl[n],e);break;case"source":it("error",e);break;case"img":case"image":case"link":it("error",e),it("load",e);break;case"details":it("toggle",e);break;case"input":it("invalid",e),Nv(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":it("invalid",e);break;case"textarea":it("invalid",e),Lv(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Ix(e.textContent,n)?(i.popover!=null&&(it("beforetoggle",e),it("toggle",e)),i.onScroll!=null&&it("scroll",e),i.onScrollEnd!=null&&it("scrollend",e),i.onClick!=null&&(e.onclick=aa),e=!0):e=!1,e||Ja(t,!0)}function Vm(t){for(pn=t.return;pn;)switch(pn.tag){case 5:case 31:case 13:oi=!1;return;case 27:case 3:oi=!0;return;default:pn=pn.return}}function Bs(t){if(t!==pn)return!1;if(!ft)return Vm(t),ft=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Wd(t.type,t.memoizedProps)),n=!n),n&&Pt&&Ja(t),Vm(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));Pt=Cg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));Pt=Cg(t)}else e===27?(e=Pt,is(t.type)?(t=Kd,Kd=null,Pt=t):Pt=e):Pt=pn?fi(t.stateNode.nextSibling):null;return!0}function Ms(){Pt=pn=null,ft=!1}function af(){var t=Va;return t!==null&&(Pn===null?Pn=t:Pn.push.apply(Pn,t),Va=null),t}function Gl(t){Va===null?Va=[t]:Va.push(t)}var Md=Hi(null),Is=null,sa=null;function wa(t,e,n){Ut(Md,e._currentValue),e._currentValue=n}function oa(t){t._currentValue=Md.current,un(Md)}function Ed(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function bd(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var l=s;s=a;for(var o=0;o<e.length;o++)if(l.context===e[o]){s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Ed(s.return,n,t),i||(r=null);break e}s=l.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(se(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Ed(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Xr(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(se(387));if(r=r.memoizedProps,r!==null){var l=a.type;Qn(a.pendingProps.value,r.value)||(t!==null?t.push(l):t=[l])}}else if(a===Dc.current){if(r=a.alternate,r===null)throw Error(se(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(ql):t=[ql])}a=a.return}t!==null&&bd(e,t,n,i),e.flags|=262144}function Bc(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Es(t){Is=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function mn(t){return t_(Is,t)}function Ro(t,e){return Is===null&&Es(t),t_(t,e)}function t_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},sa===null){if(t===null)throw Error(se(308));sa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else sa=sa.next=e;return n}var RM=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},CM=nn.unstable_scheduleCallback,wM=nn.unstable_NormalPriority,$t={$$typeof:ia,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hp(){return{controller:new RM,data:new Map,refCount:0}}function ro(t){t.refCount--,t.refCount===0&&CM(wM,function(){t.controller.abort()})}var bl=null,Td=0,Nr=0,yr=null;function NM(t,e){if(bl===null){var n=bl=[];Td=0,Nr=zp(),yr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Td++,e.then(km,km),e}function km(){if(--Td===0&&bl!==null){yr!==null&&(yr.status="fulfilled");var t=bl;bl=null,Nr=0,yr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function DM(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var jm=je.S;je.S=function(t,e){mx=qn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&NM(t,e),jm!==null&&jm(t,e)};var xs=Hi(null);function pp(){var t=xs.current;return t!==null?t:Dt.pooledCache}function pc(t,e){e===null?Ut(xs,xs.current):Ut(xs,e.pool)}function n_(){var t=pp();return t===null?null:{parent:$t._currentValue,pool:t}}var Wr=Error(se(460)),mp=Error(se(474)),Ru=Error(se(542)),Hc={then:function(){}};function Xm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function i_(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(aa,aa),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,qm(t),t;default:if(typeof e.status=="string")e.then(aa,aa);else{if(t=Dt,t!==null&&100<t.shellSuspendCounter)throw Error(se(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,qm(t),t}throw Ss=e,Wr}}function hs(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ss=n,Wr):n}}var Ss=null;function Wm(){if(Ss===null)throw Error(se(459));var t=Ss;return Ss=null,t}function qm(t){if(t===Wr||t===Ru)throw Error(se(483))}var Mr=null,Vl=0;function Co(t){var e=Vl;return Vl+=1,Mr===null&&(Mr=[]),i_(Mr,t,e)}function il(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function wo(t,e){throw e.$$typeof===vy?Error(se(525)):(t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function a_(t){function e(f,g){if(t){var S=f.deletions;S===null?(f.deletions=[g],f.flags|=16):S.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f){for(var g=new Map;f!==null;)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;return g}function a(f,g){return f=la(f,g),f.index=0,f.sibling=null,f}function s(f,g,S){return f.index=S,t?(S=f.alternate,S!==null?(S=S.index,S<g?(f.flags|=67108866,g):S):(f.flags|=67108866,g)):(f.flags|=1048576,g)}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function l(f,g,S,y){return g===null||g.tag!==6?(g=tf(S,f.mode,y),g.return=f,g):(g=a(g,S),g.return=f,g)}function o(f,g,S,y){var R=S.type;return R===sr?h(f,g,S.props.children,y,S.key):g!==null&&(g.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Aa&&hs(R)===g.type)?(g=a(g,S.props),il(g,S),g.return=f,g):(g=hc(S.type,S.key,S.props,null,f.mode,y),il(g,S),g.return=f,g)}function u(f,g,S,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==S.containerInfo||g.stateNode.implementation!==S.implementation?(g=nf(S,f.mode,y),g.return=f,g):(g=a(g,S.children||[]),g.return=f,g)}function h(f,g,S,y,R){return g===null||g.tag!==7?(g=_s(S,f.mode,y,R),g.return=f,g):(g=a(g,S),g.return=f,g)}function p(f,g,S){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=tf(""+g,f.mode,S),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case yo:return S=hc(g.type,g.key,g.props,null,f.mode,S),il(S,g),S.return=f,S;case hl:return g=nf(g,f.mode,S),g.return=f,g;case Aa:return g=hs(g),p(f,g,S)}if(pl(g)||el(g))return g=_s(g,f.mode,S,null),g.return=f,g;if(typeof g.then=="function")return p(f,Co(g),S);if(g.$$typeof===ia)return p(f,Ro(f,g),S);wo(f,g)}return null}function d(f,g,S,y){var R=g!==null?g.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return R!==null?null:l(f,g,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case yo:return S.key===R?o(f,g,S,y):null;case hl:return S.key===R?u(f,g,S,y):null;case Aa:return S=hs(S),d(f,g,S,y)}if(pl(S)||el(S))return R!==null?null:h(f,g,S,y,null);if(typeof S.then=="function")return d(f,g,Co(S),y);if(S.$$typeof===ia)return d(f,g,Ro(f,S),y);wo(f,S)}return null}function m(f,g,S,y,R){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(S)||null,l(g,f,""+y,R);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case yo:return f=f.get(y.key===null?S:y.key)||null,o(g,f,y,R);case hl:return f=f.get(y.key===null?S:y.key)||null,u(g,f,y,R);case Aa:return y=hs(y),m(f,g,S,y,R)}if(pl(y)||el(y))return f=f.get(S)||null,h(g,f,y,R,null);if(typeof y.then=="function")return m(f,g,S,Co(y),R);if(y.$$typeof===ia)return m(f,g,S,Ro(g,y),R);wo(g,y)}return null}function x(f,g,S,y){for(var R=null,A=null,_=g,b=g=0,N=null;_!==null&&b<S.length;b++){_.index>b?(N=_,_=null):N=_.sibling;var w=d(f,_,S[b],y);if(w===null){_===null&&(_=N);break}t&&_&&w.alternate===null&&e(f,_),g=s(w,g,b),A===null?R=w:A.sibling=w,A=w,_=N}if(b===S.length)return n(f,_),ft&&ea(f,b),R;if(_===null){for(;b<S.length;b++)_=p(f,S[b],y),_!==null&&(g=s(_,g,b),A===null?R=_:A.sibling=_,A=_);return ft&&ea(f,b),R}for(_=i(_);b<S.length;b++)N=m(_,f,b,S[b],y),N!==null&&(t&&N.alternate!==null&&_.delete(N.key===null?b:N.key),g=s(N,g,b),A===null?R=N:A.sibling=N,A=N);return t&&_.forEach(function(D){return e(f,D)}),ft&&ea(f,b),R}function M(f,g,S,y){if(S==null)throw Error(se(151));for(var R=null,A=null,_=g,b=g=0,N=null,w=S.next();_!==null&&!w.done;b++,w=S.next()){_.index>b?(N=_,_=null):N=_.sibling;var D=d(f,_,w.value,y);if(D===null){_===null&&(_=N);break}t&&_&&D.alternate===null&&e(f,_),g=s(D,g,b),A===null?R=D:A.sibling=D,A=D,_=N}if(w.done)return n(f,_),ft&&ea(f,b),R;if(_===null){for(;!w.done;b++,w=S.next())w=p(f,w.value,y),w!==null&&(g=s(w,g,b),A===null?R=w:A.sibling=w,A=w);return ft&&ea(f,b),R}for(_=i(_);!w.done;b++,w=S.next())w=m(_,f,b,w.value,y),w!==null&&(t&&w.alternate!==null&&_.delete(w.key===null?b:w.key),g=s(w,g,b),A===null?R=w:A.sibling=w,A=w);return t&&_.forEach(function(H){return e(f,H)}),ft&&ea(f,b),R}function v(f,g,S,y){if(typeof S=="object"&&S!==null&&S.type===sr&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case yo:e:{for(var R=S.key;g!==null;){if(g.key===R){if(R=S.type,R===sr){if(g.tag===7){n(f,g.sibling),y=a(g,S.props.children),y.return=f,f=y;break e}}else if(g.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Aa&&hs(R)===g.type){n(f,g.sibling),y=a(g,S.props),il(y,S),y.return=f,f=y;break e}n(f,g);break}else e(f,g);g=g.sibling}S.type===sr?(y=_s(S.props.children,f.mode,y,S.key),y.return=f,f=y):(y=hc(S.type,S.key,S.props,null,f.mode,y),il(y,S),y.return=f,f=y)}return r(f);case hl:e:{for(R=S.key;g!==null;){if(g.key===R)if(g.tag===4&&g.stateNode.containerInfo===S.containerInfo&&g.stateNode.implementation===S.implementation){n(f,g.sibling),y=a(g,S.children||[]),y.return=f,f=y;break e}else{n(f,g);break}else e(f,g);g=g.sibling}y=nf(S,f.mode,y),y.return=f,f=y}return r(f);case Aa:return S=hs(S),v(f,g,S,y)}if(pl(S))return x(f,g,S,y);if(el(S)){if(R=el(S),typeof R!="function")throw Error(se(150));return S=R.call(S),M(f,g,S,y)}if(typeof S.then=="function")return v(f,g,Co(S),y);if(S.$$typeof===ia)return v(f,g,Ro(f,S),y);wo(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,g!==null&&g.tag===6?(n(f,g.sibling),y=a(g,S),y.return=f,f=y):(n(f,g),y=tf(S,f.mode,y),y.return=f,f=y),r(f)):n(f,g)}return function(f,g,S,y){try{Vl=0;var R=v(f,g,S,y);return Mr=null,R}catch(_){if(_===Wr||_===Ru)throw _;var A=Xn(29,_,null,f.mode);return A.lanes=y,A.return=f,A}finally{}}}var bs=a_(!0),s_=a_(!1),Ra=!1;function gp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ad(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ja(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,St&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=Fc(t),Kv(t,null,n),e}return Au(t,i,e,n),Fc(t)}function Tl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ev(t,n)}}function sf(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Rd=!1;function Al(){if(Rd){var t=yr;if(t!==null)throw t}}function Rl(t,e,n,i){Rd=!1;var a=t.updateQueue;Ra=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,u=o.next;o.next=null,r===null?s=u:r.next=u,r=o;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==r&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=o))}if(s!==null){var p=a.baseState;r=0,h=u=o=null,l=s;do{var d=l.lane&-536870913,m=d!==l.lane;if(m?(lt&d)===d:(i&d)===d){d!==0&&d===Nr&&(Rd=!0),h!==null&&(h=h.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=t,M=l;d=e;var v=n;switch(M.tag){case 1:if(x=M.payload,typeof x=="function"){p=x.call(v,p,d);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=M.payload,d=typeof x=="function"?x.call(v,p,d):x,d==null)break e;p=Ft({},p,d);break e;case 2:Ra=!0}}d=l.callback,d!==null&&(t.flags|=64,m&&(t.flags|=8192),m=a.callbacks,m===null?a.callbacks=[d]:m.push(d))}else m={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=m,o=p):h=h.next=m,r|=d;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;m=l,l=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);h===null&&(o=p),a.baseState=o,a.firstBaseUpdate=u,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),es|=r,t.lanes=r,t.memoizedState=p}}function r_(t,e){if(typeof t!="function")throw Error(se(191,t));t.call(e)}function l_(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)r_(n[t],e)}var Dr=Hi(null),Gc=Hi(0);function Ym(t,e){t=ga,Ut(Gc,t),Ut(Dr,e),ga=t|e.baseLanes}function Cd(){Ut(Gc,ga),Ut(Dr,Dr.current)}function vp(){ga=Gc.current,un(Dr),un(Gc)}var Jn=Hi(null),ui=null;function Na(t){var e=t.alternate;Ut(Wt,Wt.current&1),Ut(Jn,t),ui===null&&(e===null||Dr.current!==null||e.memoizedState!==null)&&(ui=t)}function wd(t){Ut(Wt,Wt.current),Ut(Jn,t),ui===null&&(ui=t)}function o_(t){t.tag===22?(Ut(Wt,Wt.current),Ut(Jn,t),ui===null&&(ui=t)):Da()}function Da(){Ut(Wt,Wt.current),Ut(Jn,Jn.current)}function jn(t){un(Jn),ui===t&&(ui=null),un(Wt)}var Wt=Hi(0);function Vc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Yd(n)||Zd(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ha=0,Je=null,Rt=null,Qt=null,kc=!1,Er=!1,Ts=!1,jc=0,kl=0,br=null,LM=0;function kt(){throw Error(se(321))}function _p(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Qn(t[n],e[n]))return!1;return!0}function xp(t,e,n,i,a,s){return ha=s,Je=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,je.H=t===null||t.memoizedState===null?B_:Np,Ts=!1,s=n(i,a),Ts=!1,Er&&(s=u_(e,n,i,a)),c_(t),s}function c_(t){je.H=jl;var e=Rt!==null&&Rt.next!==null;if(ha=0,Qt=Rt=Je=null,kc=!1,kl=0,br=null,e)throw Error(se(300));t===null||en||(t=t.dependencies,t!==null&&Bc(t)&&(en=!0))}function u_(t,e,n,i){Je=t;var a=0;do{if(Er&&(br=null),kl=0,Er=!1,25<=a)throw Error(se(301));if(a+=1,Qt=Rt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}je.H=H_,s=e(n,i)}while(Er);return s}function UM(){var t=je.H,e=t.useState()[0];return e=typeof e.then=="function"?lo(e):e,t=t.useState()[0],(Rt!==null?Rt.memoizedState:null)!==t&&(Je.flags|=1024),e}function Sp(){var t=jc!==0;return jc=0,t}function yp(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Mp(t){if(kc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}kc=!1}ha=0,Qt=Rt=Je=null,Er=!1,kl=jc=0,br=null}function An(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?Je.memoizedState=Qt=t:Qt=Qt.next=t,Qt}function qt(){if(Rt===null){var t=Je.alternate;t=t!==null?t.memoizedState:null}else t=Rt.next;var e=Qt===null?Je.memoizedState:Qt.next;if(e!==null)Qt=e,Rt=t;else{if(t===null)throw Je.alternate===null?Error(se(467)):Error(se(310));Rt=t,t={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},Qt===null?Je.memoizedState=Qt=t:Qt=Qt.next=t}return Qt}function Cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lo(t){var e=kl;return kl+=1,br===null&&(br=[]),t=i_(br,t,e),e=Je,(Qt===null?e.memoizedState:Qt.next)===null&&(e=e.alternate,je.H=e===null||e.memoizedState===null?B_:Np),t}function wu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return lo(t);if(t.$$typeof===ia)return mn(t)}throw Error(se(438,String(t)))}function Ep(t){var e=null,n=Je.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=Je.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Cu(),Je.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=_y;return e.index++,n}function pa(t,e){return typeof e=="function"?e(t):e}function mc(t){var e=qt();return bp(e,Rt,t)}function bp(t,e,n){var i=t.queue;if(i===null)throw Error(se(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var l=r=null,o=null,u=e,h=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(lt&p)===p:(ha&p)===p){var d=u.revertLane;if(d===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Nr&&(h=!0);else if((ha&d)===d){u=u.next,d===Nr&&(h=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},o===null?(l=o=p,r=s):o=o.next=p,Je.lanes|=d,es|=d;p=u.action,Ts&&n(s,p),s=u.hasEagerState?u.eagerState:n(s,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},o===null?(l=o=d,r=s):o=o.next=d,Je.lanes|=p,es|=p;u=u.next}while(u!==null&&u!==e);if(o===null?r=s:o.next=l,!Qn(s,t.memoizedState)&&(en=!0,h&&(n=yr,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=o,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function rf(t){var e=qt(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);Qn(s,e.memoizedState)||(en=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function f_(t,e,n){var i=Je,a=qt(),s=ft;if(s){if(n===void 0)throw Error(se(407));n=n()}else n=e();var r=!Qn((Rt||a).memoizedState,n);if(r&&(a.memoizedState=n,en=!0),a=a.queue,Tp(p_.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Qt!==null&&Qt.memoizedState.tag&1){if(i.flags|=2048,Lr(9,{destroy:void 0},h_.bind(null,i,a,n,e),null),Dt===null)throw Error(se(349));s||ha&127||d_(i,e,n)}return n}function d_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Je.updateQueue,e===null?(e=Cu(),Je.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function h_(t,e,n,i){e.value=n,e.getSnapshot=i,m_(e)&&g_(t)}function p_(t,e,n){return n(function(){m_(e)&&g_(t)})}function m_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Qn(t,n)}catch{return!0}}function g_(t){var e=Ps(t,2);e!==null&&Fn(e,t,2)}function Nd(t){var e=An();if(typeof t=="function"){var n=t;if(t=n(),Ts){Oa(!0);try{n()}finally{Oa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},e}function v_(t,e,n,i){return t.baseState=n,bp(t,Rt,typeof i=="function"?i:pa)}function OM(t,e,n,i,a){if(Du(t))throw Error(se(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};je.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,__(e,s)):(s.next=n.next,e.pending=n.next=s)}}function __(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=je.T,r={};je.T=r;try{var l=n(a,i),o=je.S;o!==null&&o(r,l),Zm(t,e,l)}catch(u){Dd(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),je.T=s}}else try{s=n(a,i),Zm(t,e,s)}catch(u){Dd(t,e,u)}}function Zm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Km(t,e,i)},function(i){return Dd(t,e,i)}):Km(t,e,n)}function Km(t,e,n){e.status="fulfilled",e.value=n,x_(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,__(t,n)))}function Dd(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,x_(e),e=e.next;while(e!==i)}t.action=null}function x_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function S_(t,e){return e}function Qm(t,e){if(ft){var n=Dt.formState;if(n!==null){e:{var i=Je;if(ft){if(Pt){t:{for(var a=Pt,s=oi;a.nodeType!==8;){if(!s){a=null;break t}if(a=fi(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Pt=fi(a.nextSibling),i=a.data==="F!";break e}}Ja(i)}i=!1}i&&(e=n[0])}}return n=An(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:S_,lastRenderedState:e},n.queue=i,n=I_.bind(null,Je,i),i.dispatch=n,i=Nd(!1),s=wp.bind(null,Je,!1,i.queue),i=An(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=OM.bind(null,Je,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function Jm(t){var e=qt();return y_(e,Rt,t)}function y_(t,e,n){if(e=bp(t,e,S_)[0],t=mc(pa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=lo(e)}catch(r){throw r===Wr?Ru:r}else i=e;e=qt();var a=e.queue,s=a.dispatch;return n!==e.memoizedState&&(Je.flags|=2048,Lr(9,{destroy:void 0},PM.bind(null,a,n),null)),[i,s,t]}function PM(t,e){t.action=e}function $m(t){var e=qt(),n=Rt;if(n!==null)return y_(e,n,t);qt(),e=e.memoizedState,n=qt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function Lr(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=Je.updateQueue,e===null&&(e=Cu(),Je.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function M_(){return qt().memoizedState}function gc(t,e,n,i){var a=An();Je.flags|=t,a.memoizedState=Lr(1|e,{destroy:void 0},n,i===void 0?null:i)}function Nu(t,e,n,i){var a=qt();i=i===void 0?null:i;var s=a.memoizedState.inst;Rt!==null&&i!==null&&_p(i,Rt.memoizedState.deps)?a.memoizedState=Lr(e,s,n,i):(Je.flags|=t,a.memoizedState=Lr(1|e,s,n,i))}function eg(t,e){gc(8390656,8,t,e)}function Tp(t,e){Nu(2048,8,t,e)}function IM(t){Je.flags|=4;var e=Je.updateQueue;if(e===null)e=Cu(),Je.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function E_(t){var e=qt().memoizedState;return IM({ref:e,nextImpl:t}),function(){if(St&2)throw Error(se(440));return e.impl.apply(void 0,arguments)}}function b_(t,e){return Nu(4,2,t,e)}function T_(t,e){return Nu(4,4,t,e)}function A_(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function R_(t,e,n){n=n!=null?n.concat([t]):null,Nu(4,4,A_.bind(null,e,t),n)}function Ap(){}function C_(t,e){var n=qt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&_p(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function w_(t,e){var n=qt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&_p(e,i[1]))return i[0];if(i=t(),Ts){Oa(!0);try{t()}finally{Oa(!1)}}return n.memoizedState=[i,e],i}function Rp(t,e,n){return n===void 0||ha&1073741824&&!(lt&261930)?t.memoizedState=e:(t.memoizedState=n,t=vx(),Je.lanes|=t,es|=t,n)}function N_(t,e,n,i){return Qn(n,e)?n:Dr.current!==null?(t=Rp(t,n,i),Qn(t,e)||(en=!0),t):!(ha&42)||ha&1073741824&&!(lt&261930)?(en=!0,t.memoizedState=n):(t=vx(),Je.lanes|=t,es|=t,e)}function D_(t,e,n,i,a){var s=yt.p;yt.p=s!==0&&8>s?s:8;var r=je.T,l={};je.T=l,wp(t,!1,e,n);try{var o=a(),u=je.S;if(u!==null&&u(l,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var h=DM(o,i);Cl(t,e,h,Kn(t))}else Cl(t,e,i,Kn(t))}catch(p){Cl(t,e,{then:function(){},status:"rejected",reason:p},Kn())}finally{yt.p=s,r!==null&&l.types!==null&&(r.types=l.types),je.T=r}}function FM(){}function Ld(t,e,n,i){if(t.tag!==5)throw Error(se(476));var a=L_(t).queue;D_(t,a,e,vs,n===null?FM:function(){return U_(t),n(i)})}function L_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:vs,baseState:vs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:vs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function U_(t){var e=L_(t);e.next===null&&(e=t.alternate.memoizedState),Cl(t,e.next.queue,{},Kn())}function Cp(){return mn(ql)}function O_(){return qt().memoizedState}function P_(){return qt().memoizedState}function zM(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Kn();t=ka(n);var i=ja(e,t,n);i!==null&&(Fn(i,e,n),Tl(i,e,n)),e={cache:hp()},t.payload=e;return}e=e.return}}function BM(t,e,n){var i=Kn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Du(t)?F_(e,n):(n=cp(t,e,n,i),n!==null&&(Fn(n,t,i),z_(n,e,i)))}function I_(t,e,n){var i=Kn();Cl(t,e,n,i)}function Cl(t,e,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Du(t))F_(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,l=s(r,n);if(a.hasEagerState=!0,a.eagerState=l,Qn(l,r))return Au(t,e,a,0),Dt===null&&Tu(),!1}catch{}finally{}if(n=cp(t,e,a,i),n!==null)return Fn(n,t,i),z_(n,e,i),!0}return!1}function wp(t,e,n,i){if(i={lane:2,revertLane:zp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Du(t)){if(e)throw Error(se(479))}else e=cp(t,n,i,2),e!==null&&Fn(e,t,2)}function Du(t){var e=t.alternate;return t===Je||e!==null&&e===Je}function F_(t,e){Er=kc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function z_(t,e,n){if(n&4194048){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ev(t,n)}}var jl={readContext:mn,use:wu,useCallback:kt,useContext:kt,useEffect:kt,useImperativeHandle:kt,useLayoutEffect:kt,useInsertionEffect:kt,useMemo:kt,useReducer:kt,useRef:kt,useState:kt,useDebugValue:kt,useDeferredValue:kt,useTransition:kt,useSyncExternalStore:kt,useId:kt,useHostTransitionStatus:kt,useFormState:kt,useActionState:kt,useOptimistic:kt,useMemoCache:kt,useCacheRefresh:kt};jl.useEffectEvent=kt;var B_={readContext:mn,use:wu,useCallback:function(t,e){return An().memoizedState=[t,e===void 0?null:e],t},useContext:mn,useEffect:eg,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,gc(4194308,4,A_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gc(4194308,4,t,e)},useInsertionEffect:function(t,e){gc(4,2,t,e)},useMemo:function(t,e){var n=An();e=e===void 0?null:e;var i=t();if(Ts){Oa(!0);try{t()}finally{Oa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=An();if(n!==void 0){var a=n(e);if(Ts){Oa(!0);try{n(e)}finally{Oa(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=BM.bind(null,Je,t),[i.memoizedState,t]},useRef:function(t){var e=An();return t={current:t},e.memoizedState=t},useState:function(t){t=Nd(t);var e=t.queue,n=I_.bind(null,Je,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:Ap,useDeferredValue:function(t,e){var n=An();return Rp(n,t,e)},useTransition:function(){var t=Nd(!1);return t=D_.bind(null,Je,t.queue,!0,!1),An().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=Je,a=An();if(ft){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Dt===null)throw Error(se(349));lt&127||d_(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,eg(p_.bind(null,i,s,t),[t]),i.flags|=2048,Lr(9,{destroy:void 0},h_.bind(null,i,s,n,e),null),n},useId:function(){var t=An(),e=Dt.identifierPrefix;if(ft){var n=Li,i=Di;n=(i&~(1<<32-Zn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=jc++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=LM++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Cp,useFormState:Qm,useActionState:Qm,useOptimistic:function(t){var e=An();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=wp.bind(null,Je,!0,n),n.dispatch=e,[t,e]},useMemoCache:Ep,useCacheRefresh:function(){return An().memoizedState=zM.bind(null,Je)},useEffectEvent:function(t){var e=An(),n={impl:t};return e.memoizedState=n,function(){if(St&2)throw Error(se(440));return n.impl.apply(void 0,arguments)}}},Np={readContext:mn,use:wu,useCallback:C_,useContext:mn,useEffect:Tp,useImperativeHandle:R_,useInsertionEffect:b_,useLayoutEffect:T_,useMemo:w_,useReducer:mc,useRef:M_,useState:function(){return mc(pa)},useDebugValue:Ap,useDeferredValue:function(t,e){var n=qt();return N_(n,Rt.memoizedState,t,e)},useTransition:function(){var t=mc(pa)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:lo(t),e]},useSyncExternalStore:f_,useId:O_,useHostTransitionStatus:Cp,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var n=qt();return v_(n,Rt,t,e)},useMemoCache:Ep,useCacheRefresh:P_};Np.useEffectEvent=E_;var H_={readContext:mn,use:wu,useCallback:C_,useContext:mn,useEffect:Tp,useImperativeHandle:R_,useInsertionEffect:b_,useLayoutEffect:T_,useMemo:w_,useReducer:rf,useRef:M_,useState:function(){return rf(pa)},useDebugValue:Ap,useDeferredValue:function(t,e){var n=qt();return Rt===null?Rp(n,t,e):N_(n,Rt.memoizedState,t,e)},useTransition:function(){var t=rf(pa)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:lo(t),e]},useSyncExternalStore:f_,useId:O_,useHostTransitionStatus:Cp,useFormState:$m,useActionState:$m,useOptimistic:function(t,e){var n=qt();return Rt!==null?v_(n,Rt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:Ep,useCacheRefresh:P_};H_.useEffectEvent=E_;function lf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ud={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Kn(),a=ka(i);a.payload=e,n!=null&&(a.callback=n),e=ja(t,a,i),e!==null&&(Fn(e,t,i),Tl(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Kn(),a=ka(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=ja(t,a,i),e!==null&&(Fn(e,t,i),Tl(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Kn(),i=ka(n);i.tag=2,e!=null&&(i.callback=e),e=ja(t,i,n),e!==null&&(Fn(e,t,n),Tl(e,t,n))}};function tg(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!Bl(n,i)||!Bl(a,s):!0}function ng(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ud.enqueueReplaceState(e,e.state,null)}function As(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Ft({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function G_(t){Ic(t)}function V_(t){console.error(t)}function k_(t){Ic(t)}function Xc(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function ig(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Od(t,e,n){return n=ka(n),n.tag=3,n.payload={element:null},n.callback=function(){Xc(t,e)},n}function j_(t){return t=ka(t),t.tag=3,t}function X_(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){ig(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){ig(e,n,i),typeof a!="function"&&(Xa===null?Xa=new Set([this]):Xa.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function HM(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Xr(e,n,a,!0),n=Jn.current,n!==null){switch(n.tag){case 31:case 13:return ui===null?Kc():n.alternate===null&&jt===0&&(jt=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Hc?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),_f(t,i,a)),!1;case 22:return n.flags|=65536,i===Hc?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),_f(t,i,a)),!1}throw Error(se(435,n.tag))}return _f(t,i,a),Kc(),!1}if(ft)return e=Jn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==yd&&(t=Error(se(422),{cause:i}),Gl(li(t,n)))):(i!==yd&&(e=Error(se(423),{cause:i}),Gl(li(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=li(i,n),a=Od(t.stateNode,i,a),sf(t,a),jt!==4&&(jt=2)),!1;var s=Error(se(520),{cause:i});if(s=li(s,n),Dl===null?Dl=[s]:Dl.push(s),jt!==4&&(jt=2),e===null)return!0;i=li(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Od(n.stateNode,i,t),sf(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Xa===null||!Xa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=j_(a),X_(a,t,n,i),sf(n,a),!1}n=n.return}while(n!==null);return!1}var Dp=Error(se(461)),en=!1;function dn(t,e,n,i){e.child=t===null?s_(e,null,n,i):bs(e,t.child,n,i)}function ag(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}else r=i;return Es(e),i=xp(t,e,n,r,s,a),l=Sp(),t!==null&&!en?(yp(t,e,a),ma(t,e,a)):(ft&&l&&fp(e),e.flags|=1,dn(t,e,i,a),e.child)}function sg(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!up(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,W_(t,e,s,i,a)):(t=hc(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Lp(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Bl,n(r,i)&&t.ref===e.ref)return ma(t,e,a)}return e.flags|=1,t=la(s,i),t.ref=e.ref,t.return=e,e.child=t}function W_(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(Bl(s,i)&&t.ref===e.ref)if(en=!1,e.pendingProps=i=s,Lp(t,a))t.flags&131072&&(en=!0);else return e.lanes=t.lanes,ma(t,e,a)}return Pd(t,e,n,i,a)}function q_(t,e,n,i){var a=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return rg(t,e,s,n,i)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&pc(e,s!==null?s.cachePool:null),s!==null?Ym(e,s):Cd(),o_(e);else return i=e.lanes=536870912,rg(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(pc(e,s.cachePool),Ym(e,s),Da(),e.memoizedState=null):(t!==null&&pc(e,null),Cd(),Da());return dn(t,e,a,n),e.child}function gl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function rg(t,e,n,i,a){var s=pp();return s=s===null?null:{parent:$t._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&pc(e,null),Cd(),o_(e),t!==null&&Xr(t,e,i,!0),e.childLanes=a,null}function vc(t,e){return e=Wc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function lg(t,e,n){return bs(e,t.child,null,n),t=vc(e,e.pendingProps),t.flags|=2,jn(e),e.memoizedState=null,t}function GM(t,e,n){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ft){if(i.mode==="hidden")return t=vc(e,i),e.lanes=536870912,gl(null,t);if(wd(e),(t=Pt)?(t=Bx(t,oi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Qa!==null?{id:Di,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},n=Jv(t),n.return=e,e.child=n,pn=e,Pt=null)):t=null,t===null)throw Ja(e);return e.lanes=536870912,null}return vc(e,i)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(wd(e),a)if(e.flags&256)e.flags&=-257,e=lg(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(se(558));else if(en||Xr(t,e,n,!1),a=(n&t.childLanes)!==0,en||a){if(i=Dt,i!==null&&(r=bv(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,Ps(t,r),Fn(i,t,r),Dp;Kc(),e=lg(t,e,n)}else t=s.treeContext,Pt=fi(r.nextSibling),pn=e,ft=!0,Va=null,oi=!1,t!==null&&e_(e,t),e=vc(e,i),e.flags|=4096;return e}return t=la(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function _c(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(se(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Pd(t,e,n,i,a){return Es(e),n=xp(t,e,n,i,void 0,a),i=Sp(),t!==null&&!en?(yp(t,e,a),ma(t,e,a)):(ft&&i&&fp(e),e.flags|=1,dn(t,e,n,a),e.child)}function og(t,e,n,i,a,s){return Es(e),e.updateQueue=null,n=u_(e,i,n,a),c_(t),i=Sp(),t!==null&&!en?(yp(t,e,s),ma(t,e,s)):(ft&&i&&fp(e),e.flags|=1,dn(t,e,n,s),e.child)}function cg(t,e,n,i,a){if(Es(e),e.stateNode===null){var s=hr,r=n.contextType;typeof r=="object"&&r!==null&&(s=mn(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Ud,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},gp(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?mn(r):hr,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(lf(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Ud.enqueueReplaceState(s,s.state,null),Rl(e,i,s,a),Al(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var l=e.memoizedProps,o=As(n,l);s.props=o;var u=s.context,h=n.contextType;r=hr,typeof h=="object"&&h!==null&&(r=mn(h));var p=n.getDerivedStateFromProps;h=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l||u!==r)&&ng(e,s,i,r),Ra=!1;var d=e.memoizedState;s.state=d,Rl(e,i,s,a),Al(),u=e.memoizedState,l||d!==u||Ra?(typeof p=="function"&&(lf(e,n,p,i),u=e.memoizedState),(o=Ra||tg(e,n,o,i,d,u,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=u),s.props=i,s.state=u,s.context=r,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Ad(t,e),r=e.memoizedProps,h=As(n,r),s.props=h,p=e.pendingProps,d=s.context,u=n.contextType,o=hr,typeof u=="object"&&u!==null&&(o=mn(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||d!==o)&&ng(e,s,i,o),Ra=!1,d=e.memoizedState,s.state=d,Rl(e,i,s,a),Al();var m=e.memoizedState;r!==p||d!==m||Ra||t!==null&&t.dependencies!==null&&Bc(t.dependencies)?(typeof l=="function"&&(lf(e,n,l,i),m=e.memoizedState),(h=Ra||tg(e,n,h,i,d,m,o)||t!==null&&t.dependencies!==null&&Bc(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,m,o),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,m,o)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),s.props=i,s.state=m,s.context=o,i=h):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,_c(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=bs(e,t.child,null,a),e.child=bs(e,null,n,a)):dn(t,e,n,a),e.memoizedState=s.state,t=e.child):t=ma(t,e,a),t}function ug(t,e,n,i){return Ms(),e.flags|=256,dn(t,e,n,i),e.child}var of={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function cf(t){return{baseLanes:t,cachePool:n_()}}function uf(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Wn),t}function Y_(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Wt.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ft){if(a?Na(e):Da(),(t=Pt)?(t=Bx(t,oi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Qa!==null?{id:Di,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},n=Jv(t),n.return=e,e.child=n,pn=e,Pt=null)):t=null,t===null)throw Ja(e);return Zd(t)?e.lanes=32:e.lanes=536870912,null}var l=i.children;return i=i.fallback,a?(Da(),a=e.mode,l=Wc({mode:"hidden",children:l},a),i=_s(i,a,n,null),l.return=e,i.return=e,l.sibling=i,e.child=l,i=e.child,i.memoizedState=cf(n),i.childLanes=uf(t,r,n),e.memoizedState=of,gl(null,i)):(Na(e),Id(e,l))}var o=t.memoizedState;if(o!==null&&(l=o.dehydrated,l!==null)){if(s)e.flags&256?(Na(e),e.flags&=-257,e=ff(t,e,n)):e.memoizedState!==null?(Da(),e.child=t.child,e.flags|=128,e=null):(Da(),l=i.fallback,a=e.mode,i=Wc({mode:"visible",children:i.children},a),l=_s(l,a,n,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,bs(e,t.child,null,n),i=e.child,i.memoizedState=cf(n),i.childLanes=uf(t,r,n),e.memoizedState=of,e=gl(null,i));else if(Na(e),Zd(l)){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;r=u,i=Error(se(419)),i.stack="",i.digest=r,Gl({value:i,source:null,stack:null}),e=ff(t,e,n)}else if(en||Xr(t,e,n,!1),r=(n&t.childLanes)!==0,en||r){if(r=Dt,r!==null&&(i=bv(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ps(t,i),Fn(r,t,i),Dp;Yd(l)||Kc(),e=ff(t,e,n)}else Yd(l)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,Pt=fi(l.nextSibling),pn=e,ft=!0,Va=null,oi=!1,t!==null&&e_(e,t),e=Id(e,i.children),e.flags|=4096);return e}return a?(Da(),l=i.fallback,a=e.mode,o=t.child,u=o.sibling,i=la(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&65011712,u!==null?l=la(u,l):(l=_s(l,a,n,null),l.flags|=2),l.return=e,i.return=e,i.sibling=l,e.child=i,gl(null,i),i=e.child,l=t.child.memoizedState,l===null?l=cf(n):(a=l.cachePool,a!==null?(o=$t._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=n_(),l={baseLanes:l.baseLanes|n,cachePool:a}),i.memoizedState=l,i.childLanes=uf(t,r,n),e.memoizedState=of,gl(t.child,i)):(Na(e),n=t.child,t=n.sibling,n=la(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function Id(t,e){return e=Wc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Wc(t,e){return t=Xn(22,t,null,e),t.lanes=0,t}function ff(t,e,n){return bs(e,t.child,null,n),t=Id(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function fg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ed(t.return,e,n)}function df(t,e,n,i,a,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Z_(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=Wt.current,l=(r&2)!==0;if(l?(r=r&1|2,e.flags|=128):r&=1,Ut(Wt,r),dn(t,e,i,n),i=ft?Hl:0,!l&&t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,n,e);else if(t.tag===19)fg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&Vc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),df(e,!1,a,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&Vc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}df(e,!0,n,null,s,i);break;case"together":df(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function ma(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),es|=e.lanes,!(n&e.childLanes))if(t!==null){if(Xr(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=la(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=la(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Lp(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&Bc(t)))}function VM(t,e,n){switch(e.tag){case 3:Lc(e,e.stateNode.containerInfo),wa(e,$t,t.memoizedState.cache),Ms();break;case 27:case 5:ud(e);break;case 4:Lc(e,e.stateNode.containerInfo);break;case 10:wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,wd(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(Na(e),e.flags|=128,null):n&e.child.childLanes?Y_(t,e,n):(Na(e),t=ma(t,e,n),t!==null?t.sibling:null);Na(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Xr(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return Z_(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ut(Wt,Wt.current),i)break;return null;case 22:return e.lanes=0,q_(t,e,n,e.pendingProps);case 24:wa(e,$t,t.memoizedState.cache)}return ma(t,e,n)}function K_(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)en=!0;else{if(!Lp(t,n)&&!(e.flags&128))return en=!1,VM(t,e,n);en=!!(t.flags&131072)}else en=!1,ft&&e.flags&1048576&&$v(e,Hl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=hs(e.elementType),e.type=t,typeof t=="function")up(t)?(i=As(t,i),e.tag=1,e=cg(null,e,t,i,n)):(e.tag=0,e=Pd(null,e,t,i,n));else{if(t!=null){var a=t.$$typeof;if(a===Kh){e.tag=11,e=ag(null,e,t,i,n);break e}else if(a===Qh){e.tag=14,e=sg(null,e,t,i,n);break e}}throw e=od(t)||t,Error(se(306,e,""))}}return e;case 0:return Pd(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=As(i,e.pendingProps),cg(t,e,i,a,n);case 3:e:{if(Lc(e,e.stateNode.containerInfo),t===null)throw Error(se(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,Ad(t,e),Rl(e,i,null,n);var r=e.memoizedState;if(i=r.cache,wa(e,$t,i),i!==s.cache&&bd(e,[$t],n,!0),Al(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=ug(t,e,i,n);break e}else if(i!==a){a=li(Error(se(424)),e),Gl(a),e=ug(t,e,i,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Pt=fi(t.firstChild),pn=e,ft=!0,Va=null,oi=!0,n=s_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ms(),i===a){e=ma(t,e,n);break e}dn(t,e,i,n)}e=e.child}return e;case 26:return _c(t,e),t===null?(n=Dg(e.type,null,e.pendingProps,null))?e.memoizedState=n:ft||(n=e.type,t=e.pendingProps,i=eu(Ga.current).createElement(n),i[hn]=e,i[Bn]=t,_n(i,n,t),cn(i),e.stateNode=i):e.memoizedState=Dg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return ud(e),t===null&&ft&&(i=e.stateNode=Hx(e.type,e.pendingProps,Ga.current),pn=e,oi=!0,a=Pt,is(e.type)?(Kd=a,Pt=fi(i.firstChild)):Pt=a),dn(t,e,e.pendingProps.children,n),_c(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ft&&((a=i=Pt)&&(i=_E(i,e.type,e.pendingProps,oi),i!==null?(e.stateNode=i,pn=e,Pt=fi(i.firstChild),oi=!1,a=!0):a=!1),a||Ja(e)),ud(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,Wd(a,s)?i=null:r!==null&&Wd(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=xp(t,e,UM,null,null,n),ql._currentValue=a),_c(t,e),dn(t,e,i,n),e.child;case 6:return t===null&&ft&&((t=n=Pt)&&(n=xE(n,e.pendingProps,oi),n!==null?(e.stateNode=n,pn=e,Pt=null,t=!0):t=!1),t||Ja(e)),null;case 13:return Y_(t,e,n);case 4:return Lc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=bs(e,null,i,n):dn(t,e,i,n),e.child;case 11:return ag(t,e,e.type,e.pendingProps,n);case 7:return dn(t,e,e.pendingProps,n),e.child;case 8:return dn(t,e,e.pendingProps.children,n),e.child;case 12:return dn(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,wa(e,e.type,i.value),dn(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,Es(e),a=mn(a),i=i(a),e.flags|=1,dn(t,e,i,n),e.child;case 14:return sg(t,e,e.type,e.pendingProps,n);case 15:return W_(t,e,e.type,e.pendingProps,n);case 19:return Z_(t,e,n);case 31:return GM(t,e,n);case 22:return q_(t,e,n,e.pendingProps);case 24:return Es(e),i=mn($t),t===null?(a=pp(),a===null&&(a=Dt,s=hp(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},gp(e),wa(e,$t,a)):(t.lanes&n&&(Ad(t,e),Rl(e,null,null,n),Al()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),wa(e,$t,i)):(i=s.cache,wa(e,$t,i),i!==a.cache&&bd(e,[$t],n,!0))),dn(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(se(156,e.tag))}function Xi(t){t.flags|=4}function hf(t,e,n,i,a){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(Sx())t.flags|=8192;else throw Ss=Hc,mp}else t.flags&=-16777217}function dg(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!kx(e))if(Sx())t.flags|=8192;else throw Ss=Hc,mp}function No(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?yv():536870912,t.lanes|=e,Ur|=e)}function al(t,e){if(!ft)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Ot(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function kM(t,e,n){var i=e.pendingProps;switch(dp(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ot(e),null;case 1:return Ot(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),oa($t),Rr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Bs(e)?Xi(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,af())),Ot(e),null;case 26:var a=e.type,s=e.memoizedState;return t===null?(Xi(e),s!==null?(Ot(e),dg(e,s)):(Ot(e),hf(e,a,null,i,n))):s?s!==t.memoizedState?(Xi(e),Ot(e),dg(e,s)):(Ot(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&Xi(e),Ot(e),hf(e,a,t,i,n)),null;case 27:if(Uc(e),n=Ga.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Xi(e);else{if(!i){if(e.stateNode===null)throw Error(se(166));return Ot(e),null}t=Ii.current,Bs(e)?Gm(e):(t=Hx(a,i,n),e.stateNode=t,Xi(e))}return Ot(e),null;case 5:if(Uc(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Xi(e);else{if(!i){if(e.stateNode===null)throw Error(se(166));return Ot(e),null}if(s=Ii.current,Bs(e))Gm(e);else{var r=eu(Ga.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[hn]=e,s[Bn]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(_n(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Xi(e)}}return Ot(e),hf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Xi(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(t=Ga.current,Bs(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=pn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[hn]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Ix(t.nodeValue,n)),t||Ja(e,!0)}else t=eu(t).createTextNode(i),t[hn]=e,e.stateNode=t}return Ot(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Bs(e),n!==null){if(t===null){if(!i)throw Error(se(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(557));t[hn]=e}else Ms(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Ot(e),t=!1}else n=af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(jn(e),e):(jn(e),null);if(e.flags&128)throw Error(se(558))}return Ot(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Bs(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(se(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(se(317));a[hn]=e}else Ms(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Ot(e),a=!1}else a=af(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(jn(e),e):(jn(e),null)}return jn(e),e.flags&128?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),No(e,e.updateQueue),Ot(e),null);case 4:return Rr(),t===null&&Bp(e.stateNode.containerInfo),Ot(e),null;case 10:return oa(e.type),Ot(e),null;case 19:if(un(Wt),i=e.memoizedState,i===null)return Ot(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)al(i,!1);else{if(jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Vc(t),s!==null){for(e.flags|=128,al(i,!1),t=s.updateQueue,e.updateQueue=t,No(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)Qv(n,t),n=n.sibling;return Ut(Wt,Wt.current&1|2),ft&&ea(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&qn()>Yc&&(e.flags|=128,a=!0,al(i,!1),e.lanes=4194304)}else{if(!a)if(t=Vc(s),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,No(e,t),al(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!ft)return Ot(e),null}else 2*qn()-i.renderingStartTime>Yc&&n!==536870912&&(e.flags|=128,a=!0,al(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=qn(),t.sibling=null,n=Wt.current,Ut(Wt,a?n&1|2:n&1),ft&&ea(e,i.treeForkCount),t):(Ot(e),null);case 22:case 23:return jn(e),vp(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(Ot(e),e.subtreeFlags&6&&(e.flags|=8192)):Ot(e),n=e.updateQueue,n!==null&&No(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&un(xs),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),oa($t),Ot(e),null;case 25:return null;case 30:return null}throw Error(se(156,e.tag))}function jM(t,e){switch(dp(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return oa($t),Rr(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Uc(e),null;case 31:if(e.memoizedState!==null){if(jn(e),e.alternate===null)throw Error(se(340));Ms()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));Ms()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return un(Wt),null;case 4:return Rr(),null;case 10:return oa(e.type),null;case 22:case 23:return jn(e),vp(),t!==null&&un(xs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return oa($t),null;case 25:return null;default:return null}}function Q_(t,e){switch(dp(e),e.tag){case 3:oa($t),Rr();break;case 26:case 27:case 5:Uc(e);break;case 4:Rr();break;case 31:e.memoizedState!==null&&jn(e);break;case 13:jn(e);break;case 19:un(Wt);break;case 10:oa(e.type);break;case 22:case 23:jn(e),vp(),t!==null&&un(xs);break;case 24:oa($t)}}function oo(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(l){Tt(e,e.return,l)}}function $a(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,l=r.destroy;if(l!==void 0){r.destroy=void 0,a=e;var o=n,u=l;try{u()}catch(h){Tt(a,o,h)}}}i=i.next}while(i!==s)}}catch(h){Tt(e,e.return,h)}}function J_(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{l_(e,n)}catch(i){Tt(t,t.return,i)}}}function $_(t,e,n){n.props=As(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){Tt(t,e,i)}}function wl(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(a){Tt(t,e,a)}}function Ui(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){Tt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Tt(t,e,a)}else n.current=null}function ex(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){Tt(t,t.return,a)}}function pf(t,e,n){try{var i=t.stateNode;dE(i,t.type,n,e),i[Bn]=e}catch(a){Tt(t,t.return,a)}}function tx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&is(t.type)||t.tag===4}function mf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||tx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&is(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=aa));else if(i!==4&&(i===27&&is(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Fd(t,e,n),t=t.sibling;t!==null;)Fd(t,e,n),t=t.sibling}function qc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(i===27&&is(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(qc(t,e,n),t=t.sibling;t!==null;)qc(t,e,n),t=t.sibling}function nx(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);_n(e,i,n),e[hn]=t,e[Bn]=n}catch(s){Tt(t,t.return,s)}}var ta=!1,Jt=!1,gf=!1,hg=typeof WeakSet=="function"?WeakSet:Set,on=null;function XM(t,e){if(t=t.containerInfo,jd=au,t=kv(t),lp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,l=-1,o=-1,u=0,h=0,p=t,d=null;t:for(;;){for(var m;p!==n||a!==0&&p.nodeType!==3||(l=r+a),p!==s||i!==0&&p.nodeType!==3||(o=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(m=p.firstChild)!==null;)d=p,p=m;for(;;){if(p===t)break t;if(d===n&&++u===a&&(l=r),d===s&&++h===i&&(o=r),(m=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=m}n=l===-1||o===-1?null:{start:l,end:o}}else n=null}n=n||{start:0,end:0}}else n=null;for(Xd={focusedElem:t,selectionRange:n},au=!1,on=e;on!==null;)if(e=on,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,on=t;else for(;on!==null;){switch(e=on,s=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)a=t[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=As(n.type,a);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(M){Tt(n,n.return,M)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)qd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":qd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(se(163))}if(t=e.sibling,t!==null){t.return=e.return,on=t;break}on=e.return}}function ix(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:qi(t,n),i&4&&oo(5,n);break;case 1:if(qi(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){Tt(n,n.return,r)}else{var a=As(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){Tt(n,n.return,r)}}i&64&&J_(n),i&512&&wl(n,n.return);break;case 3:if(qi(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{l_(t,e)}catch(r){Tt(n,n.return,r)}}break;case 27:e===null&&i&4&&nx(n);case 26:case 5:qi(t,n),e===null&&i&4&&ex(n),i&512&&wl(n,n.return);break;case 12:qi(t,n);break;case 31:qi(t,n),i&4&&rx(t,n);break;case 13:qi(t,n),i&4&&lx(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=eE.bind(null,n),SE(t,n))));break;case 22:if(i=n.memoizedState!==null||ta,!i){e=e!==null&&e.memoizedState!==null||Jt,a=ta;var s=Jt;ta=i,(Jt=e)&&!s?$i(t,n,(n.subtreeFlags&8772)!==0):qi(t,n),ta=a,Jt=s}break;case 30:break;default:qi(t,n)}}function ax(t){var e=t.alternate;e!==null&&(t.alternate=null,ax(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&tp(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var zt=null,On=!1;function Wi(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Yn&&typeof Yn.onCommitFiberUnmount=="function")try{Yn.onCommitFiberUnmount(to,n)}catch{}switch(n.tag){case 26:Jt||Ui(n,e),Wi(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Jt||Ui(n,e);var i=zt,a=On;is(n.type)&&(zt=n.stateNode,On=!1),Wi(t,e,n),Ul(n.stateNode),zt=i,On=a;break;case 5:Jt||Ui(n,e);case 6:if(i=zt,a=On,zt=null,Wi(t,e,n),zt=i,On=a,zt!==null)if(On)try{(zt.nodeType===9?zt.body:zt.nodeName==="HTML"?zt.ownerDocument.body:zt).removeChild(n.stateNode)}catch(s){Tt(n,e,s)}else try{zt.removeChild(n.stateNode)}catch(s){Tt(n,e,s)}break;case 18:zt!==null&&(On?(t=zt,Ag(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Fr(t)):Ag(zt,n.stateNode));break;case 4:i=zt,a=On,zt=n.stateNode.containerInfo,On=!0,Wi(t,e,n),zt=i,On=a;break;case 0:case 11:case 14:case 15:$a(2,n,e),Jt||$a(4,n,e),Wi(t,e,n);break;case 1:Jt||(Ui(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&$_(n,e,i)),Wi(t,e,n);break;case 21:Wi(t,e,n);break;case 22:Jt=(i=Jt)||n.memoizedState!==null,Wi(t,e,n),Jt=i;break;default:Wi(t,e,n)}}function rx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fr(t)}catch(n){Tt(e,e.return,n)}}}function lx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fr(t)}catch(n){Tt(e,e.return,n)}}function WM(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new hg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new hg),e;default:throw Error(se(435,t.tag))}}function Do(t,e){var n=WM(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var a=tE.bind(null,t,i);i.then(a,a)}})}function Dn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,l=r;e:for(;l!==null;){switch(l.tag){case 27:if(is(l.type)){zt=l.stateNode,On=!1;break e}break;case 5:zt=l.stateNode,On=!1;break e;case 3:case 4:zt=l.stateNode.containerInfo,On=!0;break e}l=l.return}if(zt===null)throw Error(se(160));sx(s,r,a),zt=null,On=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ox(e,t),e=e.sibling}var xi=null;function ox(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Dn(e,t),Ln(t),i&4&&($a(3,t,t.return),oo(3,t),$a(5,t,t.return));break;case 1:Dn(e,t),Ln(t),i&512&&(Jt||n===null||Ui(n,n.return)),i&64&&ta&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=xi;if(Dn(e,t),Ln(t),i&512&&(Jt||n===null||Ui(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[ao]||s[hn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),_n(s,i,n),s[hn]=t,cn(s),i=s;break e;case"link":var r=Ug("link","href",a).get(i+(n.href||""));if(r){for(var l=0;l<r.length;l++)if(s=r[l],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}s=a.createElement(i),_n(s,i,n),a.head.appendChild(s);break;case"meta":if(r=Ug("meta","content",a).get(i+(n.content||""))){for(l=0;l<r.length;l++)if(s=r[l],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}s=a.createElement(i),_n(s,i,n),a.head.appendChild(s);break;default:throw Error(se(468,i))}s[hn]=t,cn(s),i=s}t.stateNode=i}else Og(a,t.type,t.stateNode);else t.stateNode=Lg(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Og(a,t.type,t.stateNode):Lg(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&pf(t,t.memoizedProps,n.memoizedProps)}break;case 27:Dn(e,t),Ln(t),i&512&&(Jt||n===null||Ui(n,n.return)),n!==null&&i&4&&pf(t,t.memoizedProps,n.memoizedProps);break;case 5:if(Dn(e,t),Ln(t),i&512&&(Jt||n===null||Ui(n,n.return)),t.flags&32){a=t.stateNode;try{wr(a,"")}catch(x){Tt(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,pf(t,a,n!==null?n.memoizedProps:a)),i&1024&&(gf=!0);break;case 6:if(Dn(e,t),Ln(t),i&4){if(t.stateNode===null)throw Error(se(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){Tt(t,t.return,x)}}break;case 3:if(yc=null,a=xi,xi=tu(e.containerInfo),Dn(e,t),xi=a,Ln(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Fr(e.containerInfo)}catch(x){Tt(t,t.return,x)}gf&&(gf=!1,cx(t));break;case 4:i=xi,xi=tu(t.stateNode.containerInfo),Dn(e,t),Ln(t),xi=i;break;case 12:Dn(e,t),Ln(t);break;case 31:Dn(e,t),Ln(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Do(t,i)));break;case 13:Dn(e,t),Ln(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Lu=qn()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Do(t,i)));break;case 22:a=t.memoizedState!==null;var o=n!==null&&n.memoizedState!==null,u=ta,h=Jt;if(ta=u||a,Jt=h||o,Dn(e,t),Jt=h,ta=u,Ln(t),i&8192)e:for(e=t.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(n===null||o||ta||Jt||ps(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){o=n=e;try{if(s=o.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{l=o.stateNode;var p=o.memoizedProps.style,d=p!=null&&p.hasOwnProperty("display")?p.display:null;l.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(x){Tt(o,o.return,x)}}}else if(e.tag===6){if(n===null){o=e;try{o.stateNode.nodeValue=a?"":o.memoizedProps}catch(x){Tt(o,o.return,x)}}}else if(e.tag===18){if(n===null){o=e;try{var m=o.stateNode;a?Rg(m,!0):Rg(o.stateNode,!1)}catch(x){Tt(o,o.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Do(t,n))));break;case 19:Dn(e,t),Ln(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Do(t,i)));break;case 30:break;case 21:break;default:Dn(e,t),Ln(t)}}function Ln(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(tx(i)){n=i;break}i=i.return}if(n==null)throw Error(se(160));switch(n.tag){case 27:var a=n.stateNode,s=mf(t);qc(t,s,a);break;case 5:var r=n.stateNode;n.flags&32&&(wr(r,""),n.flags&=-33);var l=mf(t);qc(t,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,u=mf(t);Fd(t,u,o);break;default:throw Error(se(161))}}catch(h){Tt(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function cx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;cx(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function qi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ix(t,e.alternate,e),e=e.sibling}function ps(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:$a(4,e,e.return),ps(e);break;case 1:Ui(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&$_(e,e.return,n),ps(e);break;case 27:Ul(e.stateNode);case 26:case 5:Ui(e,e.return),ps(e);break;case 22:e.memoizedState===null&&ps(e);break;case 30:ps(e);break;default:ps(e)}t=t.sibling}}function $i(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:$i(a,s,n),oo(4,s);break;case 1:if($i(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){Tt(i,i.return,u)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var o=a.shared.hiddenCallbacks;if(o!==null)for(a.shared.hiddenCallbacks=null,a=0;a<o.length;a++)r_(o[a],l)}catch(u){Tt(i,i.return,u)}}n&&r&64&&J_(s),wl(s,s.return);break;case 27:nx(s);case 26:case 5:$i(a,s,n),n&&i===null&&r&4&&ex(s),wl(s,s.return);break;case 12:$i(a,s,n);break;case 31:$i(a,s,n),n&&r&4&&rx(a,s);break;case 13:$i(a,s,n),n&&r&4&&lx(a,s);break;case 22:s.memoizedState===null&&$i(a,s,n),wl(s,s.return);break;case 30:break;default:$i(a,s,n)}e=e.sibling}}function Up(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&ro(n))}function Op(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ro(t))}function mi(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ux(t,e,n,i),e=e.sibling}function ux(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:mi(t,e,n,i),a&2048&&oo(9,e);break;case 1:mi(t,e,n,i);break;case 3:mi(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ro(t)));break;case 12:if(a&2048){mi(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,l=s.onPostCommit;typeof l=="function"&&l(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){Tt(e,e.return,o)}}else mi(t,e,n,i);break;case 31:mi(t,e,n,i);break;case 13:mi(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?mi(t,e,n,i):Nl(t,e):s._visibility&2?mi(t,e,n,i):(s._visibility|=2,tr(t,e,n,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&Up(r,e);break;case 24:mi(t,e,n,i),a&2048&&Op(e.alternate,e);break;default:mi(t,e,n,i)}}function tr(t,e,n,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,l=n,o=i,u=r.flags;switch(r.tag){case 0:case 11:case 15:tr(s,r,l,o,a),oo(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?tr(s,r,l,o,a):Nl(s,r):(h._visibility|=2,tr(s,r,l,o,a)),a&&u&2048&&Up(r.alternate,r);break;case 24:tr(s,r,l,o,a),a&&u&2048&&Op(r.alternate,r);break;default:tr(s,r,l,o,a)}e=e.sibling}}function Nl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:Nl(n,i),a&2048&&Up(i.alternate,i);break;case 24:Nl(n,i),a&2048&&Op(i.alternate,i);break;default:Nl(n,i)}e=e.sibling}}var vl=8192;function Hs(t,e,n){if(t.subtreeFlags&vl)for(t=t.child;t!==null;)fx(t,e,n),t=t.sibling}function fx(t,e,n){switch(t.tag){case 26:Hs(t,e,n),t.flags&vl&&t.memoizedState!==null&&LE(n,xi,t.memoizedState,t.memoizedProps);break;case 5:Hs(t,e,n);break;case 3:case 4:var i=xi;xi=tu(t.stateNode.containerInfo),Hs(t,e,n),xi=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=vl,vl=16777216,Hs(t,e,n),vl=i):Hs(t,e,n));break;default:Hs(t,e,n)}}function dx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function sl(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];on=i,px(i,t)}dx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)hx(t),t=t.sibling}function hx(t){switch(t.tag){case 0:case 11:case 15:sl(t),t.flags&2048&&$a(9,t,t.return);break;case 3:sl(t);break;case 12:sl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,xc(t)):sl(t);break;default:sl(t)}}function xc(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];on=i,px(i,t)}dx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$a(8,e,e.return),xc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,xc(e));break;default:xc(e)}t=t.sibling}}function px(t,e){for(;on!==null;){var n=on;switch(n.tag){case 0:case 11:case 15:$a(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:ro(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,on=i;else e:for(n=t;on!==null;){i=on;var a=i.sibling,s=i.return;if(ax(i),i===n){on=null;break e}if(a!==null){a.return=s,on=a;break e}on=s}}}var qM={getCacheForType:function(t){var e=mn($t),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return mn($t).controller.signal}},YM=typeof WeakMap=="function"?WeakMap:Map,St=0,Dt=null,at=null,lt=0,bt=0,kn=null,Ia=!1,qr=!1,Pp=!1,ga=0,jt=0,es=0,ys=0,Ip=0,Wn=0,Ur=0,Dl=null,Pn=null,zd=!1,Lu=0,mx=0,Yc=1/0,Zc=null,Xa=null,tn=0,Wa=null,Or=null,ca=0,Bd=0,Hd=null,gx=null,Ll=0,Gd=null;function Kn(){return St&2&&lt!==0?lt&-lt:je.T!==null?zp():Tv()}function vx(){if(Wn===0)if(!(lt&536870912)||ft){var t=Eo;Eo<<=1,!(Eo&3932160)&&(Eo=262144),Wn=t}else Wn=536870912;return t=Jn.current,t!==null&&(t.flags|=32),Wn}function Fn(t,e,n){(t===Dt&&(bt===2||bt===9)||t.cancelPendingCommit!==null)&&(Pr(t,0),Fa(t,lt,Wn,!1)),io(t,n),(!(St&2)||t!==Dt)&&(t===Dt&&(!(St&2)&&(ys|=n),jt===4&&Fa(t,lt,Wn,!1)),Gi(t))}function _x(t,e,n){if(St&6)throw Error(se(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||no(t,e),a=i?QM(t,e):vf(t,e,!0),s=i;do{if(a===0){qr&&!i&&Fa(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!ZM(n)){a=vf(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var l=t;a=Dl;var o=l.current.memoizedState.isDehydrated;if(o&&(Pr(l,r).flags|=256),r=vf(l,r,!1),r!==2){if(Pp&&!o){l.errorRecoveryDisabledLanes|=s,ys|=s,a=4;break e}s=Pn,Pn=a,s!==null&&(Pn===null?Pn=s:Pn.push.apply(Pn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Pr(t,0),Fa(t,e,0,!0);break}e:{switch(i=t,s=a,s){case 0:case 1:throw Error(se(345));case 4:if((e&4194048)!==e)break;case 6:Fa(i,e,Wn,!Ia);break e;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(se(329))}if((e&62914560)===e&&(a=Lu+300-qn(),10<a)){if(Fa(i,e,Wn,!Ia),yu(i,0,!0)!==0)break e;ca=e,i.timeoutHandle=zx(pg.bind(null,i,n,Pn,Zc,zd,e,Wn,ys,Ur,Ia,s,"Throttled",-0,0),a);break e}pg(i,n,Pn,Zc,zd,e,Wn,ys,Ur,Ia,s,null,-0,0)}}break}while(!0);Gi(t)}function pg(t,e,n,i,a,s,r,l,o,u,h,p,d,m){if(t.timeoutHandle=-1,p=e.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:aa},fx(e,s,p);var x=(s&62914560)===s?Lu-qn():(s&4194048)===s?mx-qn():0;if(x=UE(p,x),x!==null){ca=s,t.cancelPendingCommit=x(gg.bind(null,t,e,s,n,i,a,r,l,o,h,p,null,d,m)),Fa(t,s,r,!u);return}}gg(t,e,s,n,i,a,r,l,o)}function ZM(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!Qn(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fa(t,e,n,i){e&=~Ip,e&=~ys,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-Zn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&Mv(t,n,e)}function Uu(){return St&6?!0:(co(0),!1)}function Fp(){if(at!==null){if(bt===0)var t=at.return;else t=at,sa=Is=null,Mp(t),Mr=null,Vl=0,t=at;for(;t!==null;)Q_(t.alternate,t),t=t.return;at=null}}function Pr(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,mE(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ca=0,Fp(),Dt=t,at=n=la(t.current,null),lt=e,bt=0,kn=null,Ia=!1,qr=no(t,e),Pp=!1,Ur=Wn=Ip=ys=es=jt=0,Pn=Dl=null,zd=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-Zn(i),s=1<<a;e|=t[a],i&=~s}return ga=e,Tu(),n}function xx(t,e){Je=null,je.H=jl,e===Wr||e===Ru?(e=Wm(),bt=3):e===mp?(e=Wm(),bt=4):bt=e===Dp?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,kn=e,at===null&&(jt=1,Xc(t,li(e,t.current)))}function Sx(){var t=Jn.current;return t===null?!0:(lt&4194048)===lt?ui===null:(lt&62914560)===lt||lt&536870912?t===ui:!1}function yx(){var t=je.H;return je.H=jl,t===null?jl:t}function Mx(){var t=je.A;return je.A=qM,t}function Kc(){jt=4,Ia||(lt&4194048)!==lt&&Jn.current!==null||(qr=!0),!(es&134217727)&&!(ys&134217727)||Dt===null||Fa(Dt,lt,Wn,!1)}function vf(t,e,n){var i=St;St|=2;var a=yx(),s=Mx();(Dt!==t||lt!==e)&&(Zc=null,Pr(t,e)),e=!1;var r=jt;e:do try{if(bt!==0&&at!==null){var l=at,o=kn;switch(bt){case 8:Fp(),r=6;break e;case 3:case 2:case 9:case 6:Jn.current===null&&(e=!0);var u=bt;if(bt=0,kn=null,gr(t,l,o,u),n&&qr){r=0;break e}break;default:u=bt,bt=0,kn=null,gr(t,l,o,u)}}KM(),r=jt;break}catch(h){xx(t,h)}while(!0);return e&&t.shellSuspendCounter++,sa=Is=null,St=i,je.H=a,je.A=s,at===null&&(Dt=null,lt=0,Tu()),r}function KM(){for(;at!==null;)Ex(at)}function QM(t,e){var n=St;St|=2;var i=yx(),a=Mx();Dt!==t||lt!==e?(Zc=null,Yc=qn()+500,Pr(t,e)):qr=no(t,e);e:do try{if(bt!==0&&at!==null){e=at;var s=kn;t:switch(bt){case 1:bt=0,kn=null,gr(t,e,s,1);break;case 2:case 9:if(Xm(s)){bt=0,kn=null,mg(e);break}e=function(){bt!==2&&bt!==9||Dt!==t||(bt=7),Gi(t)},s.then(e,e);break e;case 3:bt=7;break e;case 4:bt=5;break e;case 7:Xm(s)?(bt=0,kn=null,mg(e)):(bt=0,kn=null,gr(t,e,s,7));break;case 5:var r=null;switch(at.tag){case 26:r=at.memoizedState;case 5:case 27:var l=at;if(r?kx(r):l.stateNode.complete){bt=0,kn=null;var o=l.sibling;if(o!==null)at=o;else{var u=l.return;u!==null?(at=u,Ou(u)):at=null}break t}}bt=0,kn=null,gr(t,e,s,5);break;case 6:bt=0,kn=null,gr(t,e,s,6);break;case 8:Fp(),jt=6;break e;default:throw Error(se(462))}}JM();break}catch(h){xx(t,h)}while(!0);return sa=Is=null,je.H=i,je.A=a,St=n,at!==null?0:(Dt=null,lt=0,Tu(),jt)}function JM(){for(;at!==null&&!yy();)Ex(at)}function Ex(t){var e=K_(t.alternate,t,ga);t.memoizedProps=t.pendingProps,e===null?Ou(t):at=e}function mg(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=og(n,e,e.pendingProps,e.type,void 0,lt);break;case 11:e=og(n,e,e.pendingProps,e.type.render,e.ref,lt);break;case 5:Mp(e);default:Q_(n,e),e=at=Qv(e,ga),e=K_(n,e,ga)}t.memoizedProps=t.pendingProps,e===null?Ou(t):at=e}function gr(t,e,n,i){sa=Is=null,Mp(e),Mr=null,Vl=0;var a=e.return;try{if(HM(t,a,e,n,lt)){jt=1,Xc(t,li(n,t.current)),at=null;return}}catch(s){if(a!==null)throw at=a,s;jt=1,Xc(t,li(n,t.current)),at=null;return}e.flags&32768?(ft||i===1?t=!0:qr||lt&536870912?t=!1:(Ia=t=!0,(i===2||i===9||i===3||i===6)&&(i=Jn.current,i!==null&&i.tag===13&&(i.flags|=16384))),bx(e,t)):Ou(e)}function Ou(t){var e=t;do{if(e.flags&32768){bx(e,Ia);return}t=e.return;var n=kM(e.alternate,e,ga);if(n!==null){at=n;return}if(e=e.sibling,e!==null){at=e;return}at=e=t}while(e!==null);jt===0&&(jt=5)}function bx(t,e){do{var n=jM(t.alternate,t);if(n!==null){n.flags&=32767,at=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){at=t;return}at=t=n}while(t!==null);jt=6,at=null}function gg(t,e,n,i,a,s,r,l,o){t.cancelPendingCommit=null;do Pu();while(tn!==0);if(St&6)throw Error(se(327));if(e!==null){if(e===t.current)throw Error(se(177));if(s=e.lanes|e.childLanes,s|=op,Dy(t,n,s,r,l,o),t===Dt&&(at=Dt=null,lt=0),Or=e,Wa=t,ca=n,Bd=s,Hd=a,gx=i,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,nE(Oc,function(){return wx(),null})):(t.callbackNode=null,t.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=je.T,je.T=null,a=yt.p,yt.p=2,r=St,St|=4;try{XM(t,e,n)}finally{St=r,yt.p=a,je.T=i}}tn=1,Tx(),Ax(),Rx()}}function Tx(){if(tn===1){tn=0;var t=Wa,e=Or,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=je.T,je.T=null;var i=yt.p;yt.p=2;var a=St;St|=4;try{ox(e,t);var s=Xd,r=kv(t.containerInfo),l=s.focusedElem,o=s.selectionRange;if(r!==l&&l&&l.ownerDocument&&Vv(l.ownerDocument.documentElement,l)){if(o!==null&&lp(l)){var u=o.start,h=o.end;if(h===void 0&&(h=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(h,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var m=d.getSelection(),x=l.textContent.length,M=Math.min(o.start,x),v=o.end===void 0?M:Math.min(o.end,x);!m.extend&&M>v&&(r=v,v=M,M=r);var f=zm(l,M),g=zm(l,v);if(f&&g&&(m.rangeCount!==1||m.anchorNode!==f.node||m.anchorOffset!==f.offset||m.focusNode!==g.node||m.focusOffset!==g.offset)){var S=p.createRange();S.setStart(f.node,f.offset),m.removeAllRanges(),M>v?(m.addRange(S),m.extend(g.node,g.offset)):(S.setEnd(g.node,g.offset),m.addRange(S))}}}}for(p=[],m=l;m=m.parentNode;)m.nodeType===1&&p.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var y=p[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}au=!!jd,Xd=jd=null}finally{St=a,yt.p=i,je.T=n}}t.current=e,tn=2}}function Ax(){if(tn===2){tn=0;var t=Wa,e=Or,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=je.T,je.T=null;var i=yt.p;yt.p=2;var a=St;St|=4;try{ix(t,e.alternate,e)}finally{St=a,yt.p=i,je.T=n}}tn=3}}function Rx(){if(tn===4||tn===3){tn=0,My();var t=Wa,e=Or,n=ca,i=gx;e.subtreeFlags&10256||e.flags&10256?tn=5:(tn=0,Or=Wa=null,Cx(t,t.pendingLanes));var a=t.pendingLanes;if(a===0&&(Xa=null),ep(n),e=e.stateNode,Yn&&typeof Yn.onCommitFiberRoot=="function")try{Yn.onCommitFiberRoot(to,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=je.T,a=yt.p,yt.p=2,je.T=null;try{for(var s=t.onRecoverableError,r=0;r<i.length;r++){var l=i[r];s(l.value,{componentStack:l.stack})}}finally{je.T=e,yt.p=a}}ca&3&&Pu(),Gi(t),a=t.pendingLanes,n&261930&&a&42?t===Gd?Ll++:(Ll=0,Gd=t):Ll=0,co(0)}}function Cx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ro(e)))}function Pu(){return Tx(),Ax(),Rx(),wx()}function wx(){if(tn!==5)return!1;var t=Wa,e=Bd;Bd=0;var n=ep(ca),i=je.T,a=yt.p;try{yt.p=32>n?32:n,je.T=null,n=Hd,Hd=null;var s=Wa,r=ca;if(tn=0,Or=Wa=null,ca=0,St&6)throw Error(se(331));var l=St;if(St|=4,hx(s.current),ux(s,s.current,r,n),St=l,co(0,!1),Yn&&typeof Yn.onPostCommitFiberRoot=="function")try{Yn.onPostCommitFiberRoot(to,s)}catch{}return!0}finally{yt.p=a,je.T=i,Cx(t,e)}}function vg(t,e,n){e=li(n,e),e=Od(t.stateNode,e,2),t=ja(t,e,2),t!==null&&(io(t,2),Gi(t))}function Tt(t,e,n){if(t.tag===3)vg(t,t,n);else for(;e!==null;){if(e.tag===3){vg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xa===null||!Xa.has(i))){t=li(n,t),n=j_(2),i=ja(e,n,2),i!==null&&(X_(n,i,e,t),io(i,2),Gi(i));break}}e=e.return}}function _f(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new YM;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(Pp=!0,a.add(n),t=$M.bind(null,t,e,n),e.then(t,t))}function $M(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Dt===t&&(lt&n)===n&&(jt===4||jt===3&&(lt&62914560)===lt&&300>qn()-Lu?!(St&2)&&Pr(t,0):Ip|=n,Ur===lt&&(Ur=0)),Gi(t)}function Nx(t,e){e===0&&(e=yv()),t=Ps(t,e),t!==null&&(io(t,e),Gi(t))}function eE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Nx(t,n)}function tE(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(se(314))}i!==null&&i.delete(e),Nx(t,n)}function nE(t,e){return Jh(t,e)}var Qc=null,nr=null,Vd=!1,Jc=!1,xf=!1,za=0;function Gi(t){t!==nr&&t.next===null&&(nr===null?Qc=nr=t:nr=nr.next=t),Jc=!0,Vd||(Vd=!0,aE())}function co(t,e){if(!xf&&Jc){xf=!0;do for(var n=!1,i=Qc;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,l=i.pingedLanes;s=(1<<31-Zn(42|t)+1)-1,s&=a&~(r&~l),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,_g(i,s))}else s=lt,s=yu(i,i===Dt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||no(i,s)||(n=!0,_g(i,s));i=i.next}while(n);xf=!1}}function iE(){Dx()}function Dx(){Jc=Vd=!1;var t=0;za!==0&&pE()&&(t=za);for(var e=qn(),n=null,i=Qc;i!==null;){var a=i.next,s=Lx(i,e);s===0?(i.next=null,n===null?Qc=a:n.next=a,a===null&&(nr=n)):(n=i,(t!==0||s&3)&&(Jc=!0)),i=a}tn!==0&&tn!==5||co(t),za!==0&&(za=0)}function Lx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Zn(s),l=1<<r,o=a[r];o===-1?(!(l&n)||l&i)&&(a[r]=Ny(l,e)):o<=e&&(t.expiredLanes|=l),s&=~l}if(e=Dt,n=lt,n=yu(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(bt===2||bt===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Wu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||no(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Wu(i),ep(n)){case 2:case 8:n=xv;break;case 32:n=Oc;break;case 268435456:n=Sv;break;default:n=Oc}return i=Ux.bind(null,t),n=Jh(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Wu(i),t.callbackPriority=2,t.callbackNode=null,2}function Ux(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Pu()&&t.callbackNode!==n)return null;var i=lt;return i=yu(t,t===Dt?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(_x(t,i,e),Lx(t,qn()),t.callbackNode!=null&&t.callbackNode===n?Ux.bind(null,t):null)}function _g(t,e){if(Pu())return null;_x(t,e,!0)}function aE(){gE(function(){St&6?Jh(_v,iE):Dx()})}function zp(){if(za===0){var t=Nr;t===0&&(t=Mo,Mo<<=1,!(Mo&261888)&&(Mo=256)),za=t}return za}function xg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:uc(""+t)}function Sg(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function sE(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=xg((a[Bn]||null).action),r=i.submitter;r&&(e=(e=r[Bn]||null)?xg(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var l=new Mu("action","action",null,i,a);t.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(za!==0){var o=r?Sg(a,r):new FormData(a);Ld(n,{pending:!0,data:o,method:a.method,action:s},null,o)}}else typeof s=="function"&&(l.preventDefault(),o=r?Sg(a,r):new FormData(a),Ld(n,{pending:!0,data:o,method:a.method,action:s},s,o))},currentTarget:a}]})}}for(var Sf=0;Sf<Sd.length;Sf++){var yf=Sd[Sf],rE=yf.toLowerCase(),lE=yf[0].toUpperCase()+yf.slice(1);bi(rE,"on"+lE)}bi(Xv,"onAnimationEnd");bi(Wv,"onAnimationIteration");bi(qv,"onAnimationStart");bi("dblclick","onDoubleClick");bi("focusin","onFocus");bi("focusout","onBlur");bi(EM,"onTransitionRun");bi(bM,"onTransitionStart");bi(TM,"onTransitionCancel");bi(Yv,"onTransitionEnd");Cr("onMouseEnter",["mouseout","mouseover"]);Cr("onMouseLeave",["mouseout","mouseover"]);Cr("onPointerEnter",["pointerout","pointerover"]);Cr("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl));function Ox(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var l=i[r],o=l.instance,u=l.currentTarget;if(l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=u;try{s(a)}catch(h){Ic(h)}a.currentTarget=null,s=o}else for(r=0;r<i.length;r++){if(l=i[r],o=l.instance,u=l.currentTarget,l=l.listener,o!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=u;try{s(a)}catch(h){Ic(h)}a.currentTarget=null,s=o}}}}function it(t,e){var n=e[dd];n===void 0&&(n=e[dd]=new Set);var i=t+"__bubble";n.has(i)||(Px(e,t,2,!1),n.add(i))}function Mf(t,e,n){var i=0;e&&(i|=4),Px(n,t,i,e)}var Lo="_reactListening"+Math.random().toString(36).slice(2);function Bp(t){if(!t[Lo]){t[Lo]=!0,Av.forEach(function(n){n!=="selectionchange"&&(oE.has(n)||Mf(n,!1,t),Mf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Lo]||(e[Lo]=!0,Mf("selectionchange",!1,e))}}function Px(t,e,n,i){switch(Yx(e)){case 2:var a=IE;break;case 8:a=FE;break;default:a=kp}n=a.bind(null,e,n,t),a=void 0,!vd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function Ef(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var l=i.stateNode.containerInfo;if(l===a)break;if(r===4)for(r=i.return;r!==null;){var o=r.tag;if((o===3||o===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;l!==null;){if(r=lr(l),r===null)return;if(o=r.tag,o===5||o===6||o===26||o===27){i=s=r;continue e}l=l.parentNode}}i=i.return}Ov(function(){var u=s,h=ip(n),p=[];e:{var d=Zv.get(t);if(d!==void 0){var m=Mu,x=t;switch(t){case"keypress":if(dc(n)===0)break e;case"keydown":case"keyup":m=tM;break;case"focusin":x="focus",m=Qu;break;case"focusout":x="blur",m=Qu;break;case"beforeblur":case"afterblur":m=Qu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=ky;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=aM;break;case Xv:case Wv:case qv:m=Wy;break;case Yv:m=rM;break;case"scroll":case"scrollend":m=Gy;break;case"wheel":m=oM;break;case"copy":case"cut":case"paste":m=Yy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Nm;break;case"toggle":case"beforetoggle":m=uM}var M=(e&4)!==0,v=!M&&(t==="scroll"||t==="scrollend"),f=M?d!==null?d+"Capture":null:d;M=[];for(var g=u,S;g!==null;){var y=g;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||f===null||(y=Fl(g,f),y!=null&&M.push(Wl(g,y,S))),v)break;g=g.return}0<M.length&&(d=new m(d,x,null,n,h),p.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==gd&&(x=n.relatedTarget||n.fromElement)&&(lr(x)||x[kr]))break e;if((m||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,m?(x=n.relatedTarget||n.toElement,m=u,x=x?lr(x):null,x!==null&&(v=eo(x),M=x.tag,x!==v||M!==5&&M!==27&&M!==6)&&(x=null)):(m=null,x=u),m!==x)){if(M=Cm,y="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=Nm,y="onPointerLeave",f="onPointerEnter",g="pointer"),v=m==null?d:ml(m),S=x==null?d:ml(x),d=new M(y,g+"leave",m,n,h),d.target=v,d.relatedTarget=S,y=null,lr(h)===u&&(M=new M(f,g+"enter",x,n,h),M.target=S,M.relatedTarget=v,y=M),v=y,m&&x)t:{for(M=cE,f=m,g=x,S=0,y=f;y;y=M(y))S++;y=0;for(var R=g;R;R=M(R))y++;for(;0<S-y;)f=M(f),S--;for(;0<y-S;)g=M(g),y--;for(;S--;){if(f===g||g!==null&&f===g.alternate){M=f;break t}f=M(f),g=M(g)}M=null}else M=null;m!==null&&yg(p,d,m,M,!1),x!==null&&v!==null&&yg(p,v,x,M,!0)}}e:{if(d=u?ml(u):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var A=Om;else if(Um(d))if(Hv)A=SM;else{A=_M;var _=vM}else m=d.nodeName,!m||m.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&np(u.elementType)&&(A=Om):A=xM;if(A&&(A=A(t,u))){Bv(p,A,n,h);break e}_&&_(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&md(d,"number",d.value)}switch(_=u?ml(u):window,t){case"focusin":(Um(_)||_.contentEditable==="true")&&(ur=_,_d=u,El=null);break;case"focusout":El=_d=ur=null;break;case"mousedown":xd=!0;break;case"contextmenu":case"mouseup":case"dragend":xd=!1,Bm(p,n,h);break;case"selectionchange":if(MM)break;case"keydown":case"keyup":Bm(p,n,h)}var b;if(rp)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else cr?Fv(t,n)&&(N="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(Iv&&n.locale!=="ko"&&(cr||N!=="onCompositionStart"?N==="onCompositionEnd"&&cr&&(b=Pv()):(Pa=h,ap="value"in Pa?Pa.value:Pa.textContent,cr=!0)),_=$c(u,N),0<_.length&&(N=new wm(N,t,null,n,h),p.push({event:N,listeners:_}),b?N.data=b:(b=zv(n),b!==null&&(N.data=b)))),(b=dM?hM(t,n):pM(t,n))&&(N=$c(u,"onBeforeInput"),0<N.length&&(_=new wm("onBeforeInput","beforeinput",null,n,h),p.push({event:_,listeners:N}),_.data=b)),sE(p,t,u,n,h)}Ox(p,e)})}function Wl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function $c(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=Fl(t,n),a!=null&&i.unshift(Wl(t,a,s)),a=Fl(t,e),a!=null&&i.push(Wl(t,a,s))),t.tag===3)return i;t=t.return}return[]}function cE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function yg(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var l=n,o=l.alternate,u=l.stateNode;if(l=l.tag,o!==null&&o===i)break;l!==5&&l!==26&&l!==27||u===null||(o=u,a?(u=Fl(n,s),u!=null&&r.unshift(Wl(n,u,o))):a||(u=Fl(n,s),u!=null&&r.push(Wl(n,u,o)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var uE=/\r\n?/g,fE=/\u0000|\uFFFD/g;function Mg(t){return(typeof t=="string"?t:""+t).replace(uE,`
`).replace(fE,"")}function Ix(t,e){return e=Mg(e),Mg(t)===e}function At(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||wr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&wr(t,""+i);break;case"className":To(t,"class",i);break;case"tabIndex":To(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":To(t,n,i);break;case"style":Uv(t,i,s);break;case"data":if(e!=="object"){To(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=uc(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&At(t,e,"name",a.name,a,null),At(t,e,"formEncType",a.formEncType,a,null),At(t,e,"formMethod",a.formMethod,a,null),At(t,e,"formTarget",a.formTarget,a,null)):(At(t,e,"encType",a.encType,a,null),At(t,e,"method",a.method,a,null),At(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=uc(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=aa);break;case"onScroll":i!=null&&it("scroll",t);break;case"onScrollEnd":i!=null&&it("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(se(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(se(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=uc(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":it("beforetoggle",t),it("toggle",t),cc(t,"popover",i);break;case"xlinkActuate":ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ji(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ji(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ji(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ji(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":cc(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=By.get(n)||n,cc(t,n,i))}}function kd(t,e,n,i,a,s){switch(n){case"style":Uv(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(se(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(se(60));t.innerHTML=n}}break;case"children":typeof i=="string"?wr(t,i):(typeof i=="number"||typeof i=="bigint")&&wr(t,""+i);break;case"onScroll":i!=null&&it("scroll",t);break;case"onScrollEnd":i!=null&&it("scrollend",t);break;case"onClick":i!=null&&(t.onclick=aa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Rv.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[Bn]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):cc(t,n,i)}}}function _n(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":it("error",t),it("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(se(137,e));default:At(t,e,s,r,n,null)}}a&&At(t,e,"srcSet",n.srcSet,n,null),i&&At(t,e,"src",n.src,n,null);return;case"input":it("invalid",t);var l=s=r=a=null,o=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":o=h;break;case"defaultChecked":u=h;break;case"value":s=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(se(137,e));break;default:At(t,e,i,h,n,null)}}Nv(t,s,l,o,u,r,a,!1);return;case"select":it("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":s=l;break;case"defaultValue":r=l;break;case"multiple":i=l;default:At(t,e,a,l,n,null)}e=s,n=r,t.multiple=!!i,e!=null?xr(t,!!i,e,!1):n!=null&&xr(t,!!i,n,!0);return;case"textarea":it("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":a=l;break;case"children":s=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(se(91));break;default:At(t,e,r,l,n,null)}Lv(t,i,a,s);return;case"option":for(o in n)if(n.hasOwnProperty(o)&&(i=n[o],i!=null))switch(o){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:At(t,e,o,i,n,null)}return;case"dialog":it("beforetoggle",t),it("toggle",t),it("cancel",t),it("close",t);break;case"iframe":case"object":it("load",t);break;case"video":case"audio":for(i=0;i<Xl.length;i++)it(Xl[i],t);break;case"image":it("error",t),it("load",t);break;case"details":it("toggle",t);break;case"embed":case"source":case"link":it("error",t),it("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(se(137,e));default:At(t,e,u,i,n,null)}return;default:if(np(e)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&kd(t,e,h,i,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null&&At(t,e,l,i,n,null))}function dE(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,l=null,o=null,u=null,h=null;for(m in n){var p=n[m];if(n.hasOwnProperty(m)&&p!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=p;default:i.hasOwnProperty(m)||At(t,e,m,null,i,p)}}for(var d in i){var m=i[d];if(p=n[d],i.hasOwnProperty(d)&&(m!=null||p!=null))switch(d){case"type":s=m;break;case"name":a=m;break;case"checked":u=m;break;case"defaultChecked":h=m;break;case"value":r=m;break;case"defaultValue":l=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(se(137,e));break;default:m!==p&&At(t,e,d,m,i,p)}}pd(t,r,l,o,u,h,s,a);return;case"select":m=r=l=d=null;for(s in n)if(o=n[s],n.hasOwnProperty(s)&&o!=null)switch(s){case"value":break;case"multiple":m=o;default:i.hasOwnProperty(s)||At(t,e,s,null,i,o)}for(a in i)if(s=i[a],o=n[a],i.hasOwnProperty(a)&&(s!=null||o!=null))switch(a){case"value":d=s;break;case"defaultValue":l=s;break;case"multiple":r=s;default:s!==o&&At(t,e,a,s,i,o)}e=l,n=r,i=m,d!=null?xr(t,!!n,d,!1):!!i!=!!n&&(e!=null?xr(t,!!n,e,!0):xr(t,!!n,n?[]:"",!1));return;case"textarea":m=d=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:At(t,e,l,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":d=a;break;case"defaultValue":m=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(se(91));break;default:a!==s&&At(t,e,r,a,i,s)}Dv(t,d,m);return;case"option":for(var x in n)if(d=n[x],n.hasOwnProperty(x)&&d!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:At(t,e,x,null,i,d)}for(o in i)if(d=i[o],m=n[o],i.hasOwnProperty(o)&&d!==m&&(d!=null||m!=null))switch(o){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:At(t,e,o,d,i,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)d=n[M],n.hasOwnProperty(M)&&d!=null&&!i.hasOwnProperty(M)&&At(t,e,M,null,i,d);for(u in i)if(d=i[u],m=n[u],i.hasOwnProperty(u)&&d!==m&&(d!=null||m!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(se(137,e));break;default:At(t,e,u,d,i,m)}return;default:if(np(e)){for(var v in n)d=n[v],n.hasOwnProperty(v)&&d!==void 0&&!i.hasOwnProperty(v)&&kd(t,e,v,void 0,i,d);for(h in i)d=i[h],m=n[h],!i.hasOwnProperty(h)||d===m||d===void 0&&m===void 0||kd(t,e,h,d,i,m);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!i.hasOwnProperty(f)&&At(t,e,f,null,i,d);for(p in i)d=i[p],m=n[p],!i.hasOwnProperty(p)||d===m||d==null&&m==null||At(t,e,p,d,i,m)}function Eg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,l=a.duration;if(s&&l&&Eg(r)){for(r=0,l=a.responseEnd,i+=1;i<n.length;i++){var o=n[i],u=o.startTime;if(u>l)break;var h=o.transferSize,p=o.initiatorType;h&&Eg(p)&&(o=o.responseEnd,r+=h*(o<l?1:(l-u)/(o-u)))}if(--i,e+=8*(s+r)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jd=null,Xd=null;function eu(t){return t.nodeType===9?t:t.ownerDocument}function bg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bf=null;function pE(){var t=window.event;return t&&t.type==="popstate"?t===bf?!1:(bf=t,!0):(bf=null,!1)}var zx=typeof setTimeout=="function"?setTimeout:void 0,mE=typeof clearTimeout=="function"?clearTimeout:void 0,Tg=typeof Promise=="function"?Promise:void 0,gE=typeof queueMicrotask=="function"?queueMicrotask:typeof Tg<"u"?function(t){return Tg.resolve(null).then(t).catch(vE)}:zx;function vE(t){setTimeout(function(){throw t})}function is(t){return t==="head"}function Ag(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(a),Fr(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Ul(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Ul(n);for(var s=n.firstChild;s;){var r=s.nextSibling,l=s.nodeName;s[ao]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&Ul(t.ownerDocument.body);n=a}while(n);Fr(e)}function Rg(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function qd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":qd(n),tp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function _E(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[ao])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=fi(t.nextSibling),t===null)break}return null}function xE(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fi(t.nextSibling),t===null))return null;return t}function Bx(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=fi(t.nextSibling),t===null))return null;return t}function Yd(t){return t.data==="$?"||t.data==="$~"}function Zd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SE(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function fi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Kd=null;function Cg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return fi(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function wg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Hx(t,e,n){switch(e=eu(n),t){case"html":if(t=e.documentElement,!t)throw Error(se(452));return t;case"head":if(t=e.head,!t)throw Error(se(453));return t;case"body":if(t=e.body,!t)throw Error(se(454));return t;default:throw Error(se(451))}}function Ul(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);tp(t)}var di=new Map,Ng=new Set;function tu(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var va=yt.d;yt.d={f:yE,r:ME,D:EE,C:bE,L:TE,m:AE,X:CE,S:RE,M:wE};function yE(){var t=va.f(),e=Uu();return t||e}function ME(t){var e=jr(t);e!==null&&e.tag===5&&e.type==="form"?U_(e):va.r(t)}var Yr=typeof document>"u"?null:document;function Gx(t,e,n){var i=Yr;if(i&&typeof e=="string"&&e){var a=ri(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Ng.has(a)||(Ng.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),_n(e,"link",t),cn(e),i.head.appendChild(e)))}}function EE(t){va.D(t),Gx("dns-prefetch",t,null)}function bE(t,e){va.C(t,e),Gx("preconnect",t,e)}function TE(t,e,n){va.L(t,e,n);var i=Yr;if(i&&t&&e){var a='link[rel="preload"][as="'+ri(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+ri(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+ri(n.imageSizes)+'"]')):a+='[href="'+ri(t)+'"]';var s=a;switch(e){case"style":s=Ir(t);break;case"script":s=Zr(t)}di.has(s)||(t=Ft({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),di.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector(uo(s))||e==="script"&&i.querySelector(fo(s))||(e=i.createElement("link"),_n(e,"link",t),cn(e),i.head.appendChild(e)))}}function AE(t,e){va.m(t,e);var n=Yr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+ri(i)+'"][href="'+ri(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Zr(t)}if(!di.has(s)&&(t=Ft({rel:"modulepreload",href:t},e),di.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(fo(s)))return}i=n.createElement("link"),_n(i,"link",t),cn(i),n.head.appendChild(i)}}}function RE(t,e,n){va.S(t,e,n);var i=Yr;if(i&&t){var a=_r(i).hoistableStyles,s=Ir(t);e=e||"default";var r=a.get(s);if(!r){var l={loading:0,preload:null};if(r=i.querySelector(uo(s)))l.loading=5;else{t=Ft({rel:"stylesheet",href:t,"data-precedence":e},n),(n=di.get(s))&&Hp(t,n);var o=r=i.createElement("link");cn(o),_n(o,"link",t),o._p=new Promise(function(u,h){o.onload=u,o.onerror=h}),o.addEventListener("load",function(){l.loading|=1}),o.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Sc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:l},a.set(s,r)}}}function CE(t,e){va.X(t,e);var n=Yr;if(n&&t){var i=_r(n).hoistableScripts,a=Zr(t),s=i.get(a);s||(s=n.querySelector(fo(a)),s||(t=Ft({src:t,async:!0},e),(e=di.get(a))&&Gp(t,e),s=n.createElement("script"),cn(s),_n(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function wE(t,e){va.M(t,e);var n=Yr;if(n&&t){var i=_r(n).hoistableScripts,a=Zr(t),s=i.get(a);s||(s=n.querySelector(fo(a)),s||(t=Ft({src:t,async:!0,type:"module"},e),(e=di.get(a))&&Gp(t,e),s=n.createElement("script"),cn(s),_n(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function Dg(t,e,n,i){var a=(a=Ga.current)?tu(a):null;if(!a)throw Error(se(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Ir(n.href),n=_r(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Ir(n.href);var s=_r(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector(uo(t)))&&!s._p&&(r.instance=s,r.state.loading=5),di.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},di.set(t,n),s||NE(a,t,n,r.state))),e&&i===null)throw Error(se(528,""));return r}if(e&&i!==null)throw Error(se(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Zr(n),n=_r(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(se(444,t))}}function Ir(t){return'href="'+ri(t)+'"'}function uo(t){return'link[rel="stylesheet"]['+t+"]"}function Vx(t){return Ft({},t,{"data-precedence":t.precedence,precedence:null})}function NE(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),_n(e,"link",n),cn(e),t.head.appendChild(e))}function Zr(t){return'[src="'+ri(t)+'"]'}function fo(t){return"script[async]"+t}function Lg(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+ri(n.href)+'"]');if(i)return e.instance=i,cn(i),i;var a=Ft({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),cn(i),_n(i,"style",a),Sc(i,n.precedence,t),e.instance=i;case"stylesheet":a=Ir(n.href);var s=t.querySelector(uo(a));if(s)return e.state.loading|=4,e.instance=s,cn(s),s;i=Vx(n),(a=di.get(a))&&Hp(i,a),s=(t.ownerDocument||t).createElement("link"),cn(s);var r=s;return r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),_n(s,"link",i),e.state.loading|=4,Sc(s,n.precedence,t),e.instance=s;case"script":return s=Zr(n.src),(a=t.querySelector(fo(s)))?(e.instance=a,cn(a),a):(i=n,(a=di.get(s))&&(i=Ft({},n),Gp(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),cn(a),_n(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(se(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,Sc(i,n.precedence,t));return e.instance}function Sc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var l=i[r];if(l.dataset.precedence===e)s=l;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Hp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Gp(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var yc=null;function Ug(t,e,n){if(yc===null){var i=new Map,a=yc=new Map;a.set(n,i)}else a=yc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[ao]||s[hn]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var l=i.get(r);l?l.push(s):i.set(r,[s])}}return i}function Og(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function DE(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function kx(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function LE(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=Ir(i.href),s=e.querySelector(uo(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=nu.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,cn(s);return}s=e.ownerDocument||e,i=Vx(i),(a=di.get(a))&&Hp(i,a),s=s.createElement("link"),cn(s);var r=s;r._p=new Promise(function(l,o){r.onload=l,r.onerror=o}),_n(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&!(n.state.loading&3)&&(t.count++,n=nu.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Tf=0;function UE(t,e){return t.stylesheets&&t.count===0&&Mc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&Mc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Tf===0&&(Tf=62500*hE());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Mc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Tf?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function nu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Mc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var iu=null;function Mc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,iu=new Map,e.forEach(OE,t),iu=null,nu.call(t))}function OE(t,e){if(!(e.state.loading&4)){var n=iu.get(t);if(n)var i=n.get(null);else{n=new Map,iu.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=nu.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var ql={$$typeof:ia,Provider:null,Consumer:null,_currentValue:vs,_currentValue2:vs,_threadCount:0};function PE(t,e,n,i,a,s,r,l,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qu(0),this.hiddenUpdates=qu(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function jx(t,e,n,i,a,s,r,l,o,u,h,p){return t=new PE(t,e,n,r,o,u,h,p,l),e=1,s===!0&&(e|=24),s=Xn(3,null,null,e),t.current=s,s.stateNode=t,e=hp(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},gp(s),t}function Xx(t){return t?(t=hr,t):hr}function Wx(t,e,n,i,a,s){a=Xx(a),i.context===null?i.context=a:i.pendingContext=a,i=ka(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=ja(t,i,e),n!==null&&(Fn(n,t,e),Tl(n,t,e))}function Pg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vp(t,e){Pg(t,e),(t=t.alternate)&&Pg(t,e)}function qx(t){if(t.tag===13||t.tag===31){var e=Ps(t,67108864);e!==null&&Fn(e,t,67108864),Vp(t,67108864)}}function Ig(t){if(t.tag===13||t.tag===31){var e=Kn();e=$h(e);var n=Ps(t,e);n!==null&&Fn(n,t,e),Vp(t,e)}}var au=!0;function IE(t,e,n,i){var a=je.T;je.T=null;var s=yt.p;try{yt.p=2,kp(t,e,n,i)}finally{yt.p=s,je.T=a}}function FE(t,e,n,i){var a=je.T;je.T=null;var s=yt.p;try{yt.p=8,kp(t,e,n,i)}finally{yt.p=s,je.T=a}}function kp(t,e,n,i){if(au){var a=Qd(i);if(a===null)Ef(t,e,i,su,n),Fg(t,i);else if(BE(a,t,e,n,i))i.stopPropagation();else if(Fg(t,i),e&4&&-1<zE.indexOf(t)){for(;a!==null;){var s=jr(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ds(s.pendingLanes);if(r!==0){var l=s;for(l.pendingLanes|=2,l.entangledLanes|=2;r;){var o=1<<31-Zn(r);l.entanglements[1]|=o,r&=~o}Gi(s),!(St&6)&&(Yc=qn()+500,co(0))}}break;case 31:case 13:l=Ps(s,2),l!==null&&Fn(l,s,2),Uu(),Vp(s,2)}if(s=Qd(i),s===null&&Ef(t,e,i,su,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else Ef(t,e,i,null,n)}}function Qd(t){return t=ip(t),jp(t)}var su=null;function jp(t){if(su=null,t=lr(t),t!==null){var e=eo(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=hv(e),t!==null)return t;t=null}else if(n===31){if(t=pv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return su=t,null}function Yx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ey()){case _v:return 2;case xv:return 8;case Oc:case by:return 32;case Sv:return 268435456;default:return 32}default:return 32}}var Jd=!1,qa=null,Ya=null,Za=null,Yl=new Map,Zl=new Map,La=[],zE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fg(t,e){switch(t){case"focusin":case"focusout":qa=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":Yl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zl.delete(e.pointerId)}}function rl(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=jr(e),e!==null&&qx(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function BE(t,e,n,i,a){switch(e){case"focusin":return qa=rl(qa,t,e,n,i,a),!0;case"dragenter":return Ya=rl(Ya,t,e,n,i,a),!0;case"mouseover":return Za=rl(Za,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return Yl.set(s,rl(Yl.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Zl.set(s,rl(Zl.get(s)||null,t,e,n,i,a)),!0}return!1}function Zx(t){var e=lr(t.target);if(e!==null){var n=eo(e);if(n!==null){if(e=n.tag,e===13){if(e=hv(n),e!==null){t.blockedOn=e,ym(t.priority,function(){Ig(n)});return}}else if(e===31){if(e=pv(n),e!==null){t.blockedOn=e,ym(t.priority,function(){Ig(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ec(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Qd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);gd=i,n.target.dispatchEvent(i),gd=null}else return e=jr(n),e!==null&&qx(e),t.blockedOn=n,!1;e.shift()}return!0}function zg(t,e,n){Ec(t)&&n.delete(e)}function HE(){Jd=!1,qa!==null&&Ec(qa)&&(qa=null),Ya!==null&&Ec(Ya)&&(Ya=null),Za!==null&&Ec(Za)&&(Za=null),Yl.forEach(zg),Zl.forEach(zg)}function Uo(t,e){t.blockedOn===e&&(t.blockedOn=null,Jd||(Jd=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,HE)))}var Oo=null;function Bg(t){Oo!==t&&(Oo=t,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Oo===t&&(Oo=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(jp(i||n)===null)continue;break}var s=jr(n);s!==null&&(t.splice(e,3),e-=3,Ld(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Fr(t){function e(o){return Uo(o,t)}qa!==null&&Uo(qa,t),Ya!==null&&Uo(Ya,t),Za!==null&&Uo(Za,t),Yl.forEach(e),Zl.forEach(e);for(var n=0;n<La.length;n++){var i=La[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<La.length&&(n=La[0],n.blockedOn===null);)Zx(n),n.blockedOn===null&&La.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Bn]||null;if(typeof s=="function")r||Bg(n);else if(r){var l=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Bn]||null)l=r.formAction;else if(jp(a)!==null)continue}else l=r.action;typeof l=="function"?n[i+1]=l:(n.splice(i,3),i-=3),Bg(n)}}}function Kx(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Xp(t){this._internalRoot=t}Iu.prototype.render=Xp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));var n=e.current,i=Kn();Wx(n,i,t,e,null,null)};Iu.prototype.unmount=Xp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Wx(t.current,2,null,t,null,null),Uu(),e[kr]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Tv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<La.length&&e!==0&&e<La[n].priority;n++);La.splice(n,0,t),n===0&&Zx(t)}};var Hg=fv.version;if(Hg!=="19.2.7")throw Error(se(527,Hg,"19.2.7"));yt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=gy(e),t=t!==null?mv(t):null,t=t===null?null:t.stateNode,t};var GE={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:je,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Po=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Po.isDisabled&&Po.supportsFiber)try{to=Po.inject(GE),Yn=Po}catch{}}xu.createRoot=function(t,e){if(!dv(t))throw Error(se(299));var n=!1,i="",a=G_,s=V_,r=k_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=jx(t,1,!1,null,null,n,i,null,a,s,r,Kx),t[kr]=e.current,Bp(t),new Xp(e)};xu.hydrateRoot=function(t,e,n){if(!dv(t))throw Error(se(299));var i=!1,a="",s=G_,r=V_,l=k_,o=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(o=n.formState)),e=jx(t,1,!0,e,n??null,i,a,o,s,r,l,Kx),e.context=Xx(null),n=e.current,i=Kn(),i=$h(i),a=ka(i),a.callback=null,ja(n,a,i),n=i,e.current.lanes=n,io(e,n),Gi(e),t[kr]=e.current,Bp(t),new Iu(e)};xu.version="19.2.7";function Qx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qx)}catch(t){console.error(t)}}Qx(),sv.exports=xu;var VE=sv.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wp="187",kE=0,Gg=1,jE=2,bc=1,XE=2,_l=3,Rs=0,zn=1,na=2,Tr=0,Ol=1,Vg=2,kg=3,jg=4,Jx=5,ms=100,WE=101,qE=102,YE=103,ZE=104,KE=200,$d=201,QE=202,JE=203,qp=204,ru=205,$E=206,eb=207,tb=208,nb=209,ib=210,ab=211,sb=212,rb=213,lb=214,eh=0,th=1,nh=2,Kl=3,ih=4,ah=5,sh=6,rh=7,$x=0,ob=1,cb=2,ua=0,eS=1,tS=2,nS=3,iS=4,aS=5,sS=6,rS=7,lS=300,zr=301,Ql=302,Af=303,Rf=304,lh=1e3,ra=1001,oh=1002,gn=1003,ub=1004,Io=1005,In=1006,Cf=1007,Ba=1008,ci=1009,oS=1010,cS=1011,Jl=1012,Yp=1013,zi=1014,Oi=1015,Bi=1016,Zp=1017,Kp=1018,Br=1020,uS=35902,fS=35899,dS=1021,hS=1022,Pi=1023,ts=1026,Ha=1027,pS=1028,Qp=1029,Cs=1030,Jp=1031,$p=1033,Tc=33776,Ac=33777,Rc=33778,Cc=33779,ch=35840,uh=35841,fh=35842,dh=35843,hh=36196,ph=37492,mh=37496,gh=37488,vh=37489,lu=37490,_h=37491,xh=37808,Sh=37809,yh=37810,Mh=37811,Eh=37812,bh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,wh=37818,Nh=37819,Dh=37820,Lh=37821,Uh=36492,Oh=36494,Ph=36495,Ih=36283,Fh=36284,ou=36285,zh=36286,fb=3200,Xg=0,db=1,Ua="",ni="srgb",cu="srgb-linear",uu="linear",Et="srgb",wf=7680,hb=519,pb=512,mb=513,gb=514,mS=515,vb=516,_b=517,gS=518,vS=519,xb=35044,Wg="300 es",yi=2e3,fu=2001;function Sb(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function du(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function yb(){const t=du("canvas");return t.style.display="block",t}const qg={};function Yg(...t){const e="THREE."+t.shift();console.log(e,...t)}function _S(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ke(...t){t=_S(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function xt(...t){t=_S(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function wc(...t){const e=t.join(" ");e in qg||(qg[e]=!0,ke(...t))}function Mb(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Eb={[eh]:eh,[nh]:sh,[ih]:ih,[Kl]:ah,[th]:th,[sh]:nh,[rh]:rh,[ah]:Kl};class Fs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=Math.PI/180,Bh=180/Math.PI;function ho(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function bb(t,e){return(t%e+e)%e}function Df(t,e,n){return(1-n)*t+n*e}function Tb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function em(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ab(t,e){if(e.constructor===Float32Array)return t;const n=em(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Rb(t,e){if(e.constructor===Float32Array)return t;const n=em(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const rm=class rm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rm.prototype.isVector2=!0;let ht=rm;class Kr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,l){let o=i[a+0],u=i[a+1],h=i[a+2],p=i[a+3],d=s[r+0],m=s[r+1],x=s[r+2],M=s[r+3];if(p!==M||o!==d||u!==m||h!==x){let v=o*d+u*m+h*x+p*M;v<0&&(d=-d,m=-m,x=-x,M=-M,v=-v);let f=1-l;if(v<.9995){const g=Math.acos(v),S=Math.sin(g);f=Math.sin(f*g)/S,l=Math.sin(l*g)/S,o=o*f+d*l,u=u*f+m*l,h=h*f+x*l,p=p*f+M*l}else{o=o*f+d*l,u=u*f+m*l,h=h*f+x*l,p=p*f+M*l;const g=1/Math.sqrt(o*o+u*u+h*h+p*p);o*=g,u*=g,h*=g,p*=g}}e[n]=o,e[n+1]=u,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,a,s,r){const l=i[a],o=i[a+1],u=i[a+2],h=i[a+3],p=s[r],d=s[r+1],m=s[r+2],x=s[r+3];return e[n]=l*x+h*p+o*m-u*d,e[n+1]=o*x+h*d+u*p-l*m,e[n+2]=u*x+h*m+l*d-o*p,e[n+3]=h*x-l*p-o*d-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,l=Math.cos,o=Math.sin,u=l(i/2),h=l(a/2),p=l(s/2),d=o(i/2),m=o(a/2),x=o(s/2);switch(r){case"XYZ":this._x=d*h*p+u*m*x,this._y=u*m*p-d*h*x,this._z=u*h*x+d*m*p,this._w=u*h*p-d*m*x;break;case"YXZ":this._x=d*h*p+u*m*x,this._y=u*m*p-d*h*x,this._z=u*h*x-d*m*p,this._w=u*h*p+d*m*x;break;case"ZXY":this._x=d*h*p-u*m*x,this._y=u*m*p+d*h*x,this._z=u*h*x+d*m*p,this._w=u*h*p-d*m*x;break;case"ZYX":this._x=d*h*p-u*m*x,this._y=u*m*p+d*h*x,this._z=u*h*x-d*m*p,this._w=u*h*p+d*m*x;break;case"YZX":this._x=d*h*p+u*m*x,this._y=u*m*p+d*h*x,this._z=u*h*x-d*m*p,this._w=u*h*p-d*m*x;break;case"XZY":this._x=d*h*p-u*m*x,this._y=u*m*p-d*h*x,this._z=u*h*x+d*m*p,this._w=u*h*p+d*m*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],l=n[5],o=n[9],u=n[2],h=n[6],p=n[10],d=i+l+p;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-o)*m,this._y=(s-u)*m,this._z=(r-a)*m}else if(i>l&&i>p){const m=2*Math.sqrt(1+i-l-p);this._w=(h-o)/m,this._x=.25*m,this._y=(a+r)/m,this._z=(s+u)/m}else if(l>p){const m=2*Math.sqrt(1+l-i-p);this._w=(s-u)/m,this._x=(a+r)/m,this._y=.25*m,this._z=(o+h)/m}else{const m=2*Math.sqrt(1+p-i-l);this._w=(r-a)/m,this._x=(s+u)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,l=n._x,o=n._y,u=n._z,h=n._w;return this._x=i*h+r*l+a*u-s*o,this._y=a*h+r*o+s*l-i*u,this._z=s*h+r*u+i*o-a*l,this._w=r*h-i*l-a*o-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,s=-s,r=-r,l=-l);let o=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);o=Math.sin(o*u)/h,n=Math.sin(n*u)/h,this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+a*n,this._z=this._z*o+s*n,this._w=this._w*o+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const lm=class lm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Zg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Zg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,l=e.z,o=e.w,u=2*(r*a-l*i),h=2*(l*n-s*a),p=2*(s*i-r*n);return this.x=n+o*u+r*p-l*h,this.y=i+o*h+l*u-s*p,this.z=a+o*p+s*h-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,l=n.y,o=n.z;return this.x=a*o-s*l,this.y=s*r-i*o,this.z=i*l-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lf.copy(this).projectOnVector(e),this.sub(Lf)}reflect(e){return this.sub(Lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lm.prototype.isVector3=!0;let Y=lm;const Lf=new Y,Zg=new Kr,om=class om{constructor(e,n,i,a,s,r,l,o,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,u)}set(e,n,i,a,s,r,l,o,u){const h=this.elements;return h[0]=e,h[1]=a,h[2]=l,h[3]=n,h[4]=s,h[5]=o,h[6]=i,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[3],o=i[6],u=i[1],h=i[4],p=i[7],d=i[2],m=i[5],x=i[8],M=a[0],v=a[3],f=a[6],g=a[1],S=a[4],y=a[7],R=a[2],A=a[5],_=a[8];return s[0]=r*M+l*g+o*R,s[3]=r*v+l*S+o*A,s[6]=r*f+l*y+o*_,s[1]=u*M+h*g+p*R,s[4]=u*v+h*S+p*A,s[7]=u*f+h*y+p*_,s[2]=d*M+m*g+x*R,s[5]=d*v+m*S+x*A,s[8]=d*f+m*y+x*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],u=e[7],h=e[8];return n*r*h-n*l*u-i*s*h+i*l*o+a*s*u-a*r*o}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],u=e[7],h=e[8],p=h*r-l*u,d=l*o-h*s,m=u*s-r*o,x=n*p+i*d+a*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=p*M,e[1]=(a*u-h*i)*M,e[2]=(l*i-a*r)*M,e[3]=d*M,e[4]=(h*n-a*o)*M,e[5]=(a*s-l*n)*M,e[6]=m*M,e[7]=(i*o-u*n)*M,e[8]=(r*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,l){const o=Math.cos(s),u=Math.sin(s);return this.set(i*o,i*u,-i*(o*r+u*l)+r+e,-a*u,a*o,-a*(-u*r+o*l)+l+n,0,0,1),this}scale(e,n){return wc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uf.makeScale(e,n)),this}rotate(e){return wc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uf.makeRotation(-e)),this}translate(e,n){return wc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};om.prototype.isMatrix3=!0;let We=om;const Uf=new We,Kg=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qg=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cb(){const t={enabled:!0,workingColorSpace:cu,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Et&&(a.r=fa(a.r),a.g=fa(a.g),a.b=fa(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Et&&(a.r=Ar(a.r),a.g=Ar(a.g),a.b=Ar(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ua?uu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[cu]:{primaries:e,whitePoint:i,transfer:uu,toXYZ:Kg,fromXYZ:Qg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Kg,fromXYZ:Qg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),t}const ct=Cb();function fa(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ar(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Gs;class wb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=du("canvas")),Gs.width=e.width,Gs.height=e.height;const a=Gs.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=du("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=fa(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(fa(n[i]/255)*255):n[i]=fa(n[i]);return{data:n,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nb=0;class tm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,l=a.length;r<l;r++)a[r].isDataTexture?s.push(Of(a[r].image)):s.push(Of(a[r]))}else s=Of(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function Of(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?wb.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let Db=0;const Pf=new Y;class Cn extends Fs{constructor(e=Cn.DEFAULT_IMAGE,n=Cn.DEFAULT_MAPPING,i=ra,a=ra,s=In,r=Ba,l=Pi,o=ci,u=Cn.DEFAULT_ANISOTROPY,h=Ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=ho(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ke(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case ra:e.x=e.x<0?0:1;break;case oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case ra:e.y=e.y<0?0:1;break;case oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=lS;Cn.DEFAULT_ANISOTROPY=1;const cm=class cm{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const o=e.elements,u=o[0],h=o[4],p=o[8],d=o[1],m=o[5],x=o[9],M=o[2],v=o[6],f=o[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(x-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(x+v)<.1&&Math.abs(u+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,y=(m+1)/2,R=(f+1)/2,A=(h+d)/4,_=(p+M)/4,b=(x+v)/4;return S>y&&S>R?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=A/i,s=_/i):y>R?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=A/a,s=b/a):R<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(R),i=_/s,a=b/s),this.set(i,a,s,n),this}let g=Math.sqrt((v-x)*(v-x)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-x)/g,this.y=(p-M)/g,this.z=(d-h)/g,this.w=Math.acos((u+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cm.prototype.isVector4=!0;let Gt=cm;class Lb extends Fs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Cn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new tm(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends Lb{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class xS extends Cn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ub extends Cn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=gn,this.minFilter=gn,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,n,i,a,s,r,l,o,u,h,p,d,m,x,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,l,o,u,h,p,d,m,x,M,v)}set(e,n,i,a,s,r,l,o,u,h,p,d,m,x,M,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=l,f[13]=o,f[2]=u,f[6]=h,f[10]=p,f[14]=d,f[3]=m,f[7]=x,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),r=1/Vs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(a),u=Math.sin(a),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const d=r*h,m=r*p,x=l*h,M=l*p;n[0]=o*h,n[4]=-o*p,n[8]=u,n[1]=m+x*u,n[5]=d-M*u,n[9]=-l*o,n[2]=M-d*u,n[6]=x+m*u,n[10]=r*o}else if(e.order==="YXZ"){const d=o*h,m=o*p,x=u*h,M=u*p;n[0]=d+M*l,n[4]=x*l-m,n[8]=r*u,n[1]=r*p,n[5]=r*h,n[9]=-l,n[2]=m*l-x,n[6]=M+d*l,n[10]=r*o}else if(e.order==="ZXY"){const d=o*h,m=o*p,x=u*h,M=u*p;n[0]=d-M*l,n[4]=-r*p,n[8]=x+m*l,n[1]=m+x*l,n[5]=r*h,n[9]=M-d*l,n[2]=-r*u,n[6]=l,n[10]=r*o}else if(e.order==="ZYX"){const d=r*h,m=r*p,x=l*h,M=l*p;n[0]=o*h,n[4]=x*u-m,n[8]=d*u+M,n[1]=o*p,n[5]=M*u+d,n[9]=m*u-x,n[2]=-u,n[6]=l*o,n[10]=r*o}else if(e.order==="YZX"){const d=r*o,m=r*u,x=l*o,M=l*u;n[0]=o*h,n[4]=M-d*p,n[8]=x*p+m,n[1]=p,n[5]=r*h,n[9]=-l*h,n[2]=-u*h,n[6]=m*p+x,n[10]=d-M*p}else if(e.order==="XZY"){const d=r*o,m=r*u,x=l*o,M=l*u;n[0]=o*h,n[4]=-p,n[8]=u*h,n[1]=d*p+M,n[5]=r*h,n[9]=m*p-x,n[2]=x*p-m,n[6]=l*h,n[10]=M*p+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ob,e,Pb)}lookAt(e,n,i){const a=this.elements;return Gn.subVectors(e,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ya.crossVectors(i,Gn),ya.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ya.crossVectors(i,Gn)),ya.normalize(),Fo.crossVectors(Gn,ya),a[0]=ya.x,a[4]=Fo.x,a[8]=Gn.x,a[1]=ya.y,a[5]=Fo.y,a[9]=Gn.y,a[2]=ya.z,a[6]=Fo.z,a[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],l=i[4],o=i[8],u=i[12],h=i[1],p=i[5],d=i[9],m=i[13],x=i[2],M=i[6],v=i[10],f=i[14],g=i[3],S=i[7],y=i[11],R=i[15],A=a[0],_=a[4],b=a[8],N=a[12],w=a[1],D=a[5],H=a[9],K=a[13],U=a[2],X=a[6],I=a[10],F=a[14],j=a[3],z=a[7],q=a[11],ie=a[15];return s[0]=r*A+l*w+o*U+u*j,s[4]=r*_+l*D+o*X+u*z,s[8]=r*b+l*H+o*I+u*q,s[12]=r*N+l*K+o*F+u*ie,s[1]=h*A+p*w+d*U+m*j,s[5]=h*_+p*D+d*X+m*z,s[9]=h*b+p*H+d*I+m*q,s[13]=h*N+p*K+d*F+m*ie,s[2]=x*A+M*w+v*U+f*j,s[6]=x*_+M*D+v*X+f*z,s[10]=x*b+M*H+v*I+f*q,s[14]=x*N+M*K+v*F+f*ie,s[3]=g*A+S*w+y*U+R*j,s[7]=g*_+S*D+y*X+R*z,s[11]=g*b+S*H+y*I+R*q,s[15]=g*N+S*K+y*F+R*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],l=e[5],o=e[9],u=e[13],h=e[2],p=e[6],d=e[10],m=e[14],x=e[3],M=e[7],v=e[11],f=e[15],g=o*m-u*d,S=l*m-u*p,y=l*d-o*p,R=r*m-u*h,A=r*d-o*h,_=r*p-l*h;return n*(M*g-v*S+f*y)-i*(x*g-v*R+f*A)+a*(x*S-M*R+f*_)-s*(x*y-M*A+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],l=e[9],o=e[2],u=e[6],h=e[10];return n*(r*h-l*u)-i*(s*h-l*o)+a*(s*u-r*o)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],o=e[6],u=e[7],h=e[8],p=e[9],d=e[10],m=e[11],x=e[12],M=e[13],v=e[14],f=e[15],g=n*l-i*r,S=n*o-a*r,y=n*u-s*r,R=i*o-a*l,A=i*u-s*l,_=a*u-s*o,b=h*M-p*x,N=h*v-d*x,w=h*f-m*x,D=p*v-d*M,H=p*f-m*M,K=d*f-m*v,U=g*K-S*H+y*D+R*w-A*N+_*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/U;return e[0]=(l*K-o*H+u*D)*X,e[1]=(a*H-i*K-s*D)*X,e[2]=(M*_-v*A+f*R)*X,e[3]=(d*A-p*_-m*R)*X,e[4]=(o*w-r*K-u*N)*X,e[5]=(n*K-a*w+s*N)*X,e[6]=(v*y-x*_-f*S)*X,e[7]=(h*_-d*y+m*S)*X,e[8]=(r*H-l*w+u*b)*X,e[9]=(i*w-n*H-s*b)*X,e[10]=(x*A-M*y+f*g)*X,e[11]=(p*y-h*A-m*g)*X,e[12]=(l*N-r*D-o*b)*X,e[13]=(n*D-i*N+a*b)*X,e[14]=(M*S-x*R-v*g)*X,e[15]=(h*R-p*S+d*g)*X,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,l=e.y,o=e.z,u=s*r,h=s*l;return this.set(u*r+i,u*l-a*o,u*o+a*l,0,u*l+a*o,h*l+i,h*o-a*r,0,u*o-a*l,h*o+a*r,s*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,l=n._z,o=n._w,u=s+s,h=r+r,p=l+l,d=s*u,m=s*h,x=s*p,M=r*h,v=r*p,f=l*p,g=o*u,S=o*h,y=o*p,R=i.x,A=i.y,_=i.z;return a[0]=(1-(M+f))*R,a[1]=(m+y)*R,a[2]=(x-S)*R,a[3]=0,a[4]=(m-y)*A,a[5]=(1-(d+f))*A,a[6]=(v+g)*A,a[7]=0,a[8]=(x+S)*_,a[9]=(v-g)*_,a[10]=(1-(d+M))*_,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=Vs.set(a[0],a[1],a[2]).length();const l=Vs.set(a[4],a[5],a[6]).length(),o=Vs.set(a[8],a[9],a[10]).length();s<0&&(r=-r),gi.copy(this);const u=1/r,h=1/l,p=1/o;return gi.elements[0]*=u,gi.elements[1]*=u,gi.elements[2]*=u,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=p,gi.elements[9]*=p,gi.elements[10]*=p,n.setFromRotationMatrix(gi),i.x=r,i.y=l,i.z=o,this}makePerspective(e,n,i,a,s,r,l=yi,o=!1){const u=this.elements,h=2*s/(n-e),p=2*s/(i-a),d=(n+e)/(n-e),m=(i+a)/(i-a);let x,M;if(o)x=s/(r-s),M=r*s/(r-s);else if(l===yi)x=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(l===fu)x=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,a,s,r,l=yi,o=!1){const u=this.elements,h=2/(n-e),p=2/(i-a),d=-(n+e)/(n-e),m=-(i+a)/(i-a);let x,M;if(o)x=1/(r-s),M=r/(r-s);else if(l===yi)x=-2/(r-s),M=-(r+s)/(r-s);else if(l===fu)x=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};vu.prototype.isMatrix4=!0;let Vt=vu;const Vs=new Y,gi=new Vt,Ob=new Y(0,0,0),Pb=new Y(1,1,1),ya=new Y,Fo=new Y,Gn=new Y,Jg=new Vt,$g=new Kr;class ws{constructor(e=0,n=0,i=0,a=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],l=a[8],o=a[1],u=a[5],h=a[9],p=a[2],d=a[6],m=a[10];switch(n){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-ut(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Jg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return $g.setFromEuler(this),this.setFromQuaternion($g,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";class SS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ib=0;const e0=new Y,ks=new Kr,Yi=new Vt,zo=new Y,ll=new Y,Fb=new Y,zb=new Kr,t0=new Y(1,0,0),n0=new Y(0,1,0),i0=new Y(0,0,1),a0={type:"added"},Bb={type:"removed"},js={type:"childadded",child:null},If={type:"childremoved",child:null};class wn extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new Y,n=new ws,i=new Kr,a=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Vt},normalMatrix:{value:new We}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new SS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(t0,e)}rotateY(e){return this.rotateOnAxis(n0,e)}rotateZ(e){return this.rotateOnAxis(i0,e)}translateOnAxis(e,n){return e0.copy(e).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(t0,e)}translateY(e){return this.translateOnAxis(n0,e)}translateZ(e){return this.translateOnAxis(i0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?zo.copy(e):zo.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ll,zo,this.up):Yi.lookAt(zo,ll,this.up),this.quaternion.setFromRotationMatrix(Yi),a&&(Yi.extractRotation(a.matrixWorld),ks.setFromRotationMatrix(Yi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),js.child=e,this.dispatchEvent(js),js.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Bb),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,Fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,zb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let u=0,h=o.length;u<h;u++){const p=o[u];s(e.shapes,p)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,u=this.material.length;o<u;o++)l.push(s(e.materials,this.material[o]));a.material=l}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];a.animations.push(s(e.animations,o))}}if(n){const l=r(e.geometries),o=r(e.materials),u=r(e.textures),h=r(e.images),p=r(e.shapes),d=r(e.skeletons),m=r(e.animations),x=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(l){const o=[];for(const u in l){const h=l[u];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wn.DEFAULT_UP=new Y(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bo extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hb={type:"move"};class Ff{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const l=this._targetRay,o=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,x=.005;u.inputState.pinching&&d>m+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=m-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hb)))}return l!==null&&(l.visible=a!==null),o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Bo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const yS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ma={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function zf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class gt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=ct.workingColorSpace){if(e=bb(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=zf(r,s,e+1/3),this.g=zf(r,s,e),this.b=zf(r,s,e-1/3)}return ct.colorSpaceToWorking(this,a),this}setStyle(e,n=ni){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],l=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ni){const i=yS[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ct.workingToColorSpace(En.copy(this),e),Math.round(ut(En.r*255,0,255))*65536+Math.round(ut(En.g*255,0,255))*256+Math.round(ut(En.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(En.copy(this),n);const i=En.r,a=En.g,s=En.b,r=Math.max(i,a,s),l=Math.min(i,a,s);let o,u;const h=(l+r)/2;if(l===r)o=0,u=0;else{const p=r-l;switch(u=h<=.5?p/(r+l):p/(2-r-l),r){case i:o=(a-s)/p+(a<s?6:0);break;case a:o=(s-i)/p+2;break;case s:o=(i-a)/p+4;break}o/=6}return e.h=o,e.s=u,e.l=h,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(En.copy(this),n),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ni){ct.workingToColorSpace(En.copy(this),e);const n=En.r,i=En.g,a=En.b;return e!==ni?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(Ma),this.setHSL(Ma.h+e,Ma.s+n,Ma.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ma),e.getHSL(Ho);const i=Df(Ma.h,Ho.h,n),a=Df(Ma.s,Ho.s,n),s=Df(Ma.l,Ho.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new gt;gt.NAMES=yS;let Gb=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const vi=new Y,Zi=new Y,Bf=new Y,Ki=new Y,Xs=new Y,Ws=new Y,s0=new Y,Hf=new Y,Gf=new Y,Vf=new Y,kf=new Gt,jf=new Gt,Xf=new Gt;class Si{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),vi.subVectors(e,n),a.cross(vi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){vi.subVectors(a,n),Zi.subVectors(i,n),Bf.subVectors(e,n);const r=vi.dot(vi),l=vi.dot(Zi),o=vi.dot(Bf),u=Zi.dot(Zi),h=Zi.dot(Bf),p=r*u-l*l;if(p===0)return s.set(0,0,0),null;const d=1/p,m=(u*o-l*h)*d,x=(r*h-l*o)*d;return s.set(1-m-x,x,m)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,i,a,s,r,l,o){return this.getBarycoord(e,n,i,a,Ki)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Ki.x),o.addScaledVector(r,Ki.y),o.addScaledVector(l,Ki.z),o)}static getInterpolatedAttribute(e,n,i,a,s,r){return kf.setScalar(0),jf.setScalar(0),Xf.setScalar(0),kf.fromBufferAttribute(e,n),jf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(kf,s.x),r.addScaledVector(jf,s.y),r.addScaledVector(Xf,s.z),r}static isFrontFacing(e,n,i,a){return vi.subVectors(i,n),Zi.subVectors(e,n),vi.cross(Zi).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return Si.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,l;Xs.subVectors(a,i),Ws.subVectors(s,i),Hf.subVectors(e,i);const o=Xs.dot(Hf),u=Ws.dot(Hf);if(o<=0&&u<=0)return n.copy(i);Gf.subVectors(e,a);const h=Xs.dot(Gf),p=Ws.dot(Gf);if(h>=0&&p<=h)return n.copy(a);const d=o*p-h*u;if(d<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),n.copy(i).addScaledVector(Xs,r);Vf.subVectors(e,s);const m=Xs.dot(Vf),x=Ws.dot(Vf);if(x>=0&&m<=x)return n.copy(s);const M=m*u-o*x;if(M<=0&&u>=0&&x<=0)return l=u/(u-x),n.copy(i).addScaledVector(Ws,l);const v=h*x-m*p;if(v<=0&&p-h>=0&&m-x>=0)return s0.subVectors(s,a),l=(p-h)/(p-h+(m-x)),n.copy(a).addScaledVector(s0,l);const f=1/(v+M+d);return r=M*f,l=d*f,n.copy(i).addScaledVector(Xs,r).addScaledVector(Ws,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class po{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=_i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=s.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,_i):_i.fromBufferAttribute(s,r),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),Vo.subVectors(this.max,ol),qs.subVectors(e.a,ol),Ys.subVectors(e.b,ol),Zs.subVectors(e.c,ol),Ea.subVectors(Ys,qs),ba.subVectors(Zs,Ys),ls.subVectors(qs,Zs);let n=[0,-Ea.z,Ea.y,0,-ba.z,ba.y,0,-ls.z,ls.y,Ea.z,0,-Ea.x,ba.z,0,-ba.x,ls.z,0,-ls.x,-Ea.y,Ea.x,0,-ba.y,ba.x,0,-ls.y,ls.x,0];return!Wf(n,qs,Ys,Zs,Vo)||(n=[1,0,0,0,1,0,0,0,1],!Wf(n,qs,Ys,Zs,Vo))?!1:(ko.crossVectors(Ea,ba),n=[ko.x,ko.y,ko.z],Wf(n,qs,Ys,Zs,Vo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],_i=new Y,Go=new po,qs=new Y,Ys=new Y,Zs=new Y,Ea=new Y,ba=new Y,ls=new Y,ol=new Y,Vo=new Y,ko=new Y,os=new Y;function Wf(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){os.fromArray(t,s);const l=a.x*Math.abs(os.x)+a.y*Math.abs(os.y)+a.z*Math.abs(os.z),o=e.dot(os),u=n.dot(os),h=i.dot(os);if(Math.max(-Math.max(o,u,h),Math.min(o,u,h))>l)return!1}return!0}const Kt=new Y,jo=new ht;let Vb=0;class Ka extends Fs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=xb,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?em(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)jo.fromBufferAttribute(this,n),jo.applyMatrix3(e),this.setXY(n,jo.x,jo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Ab(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Rb(e,this.array)}}class MS extends Ka{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ES extends Ka{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Mi extends Ka{constructor(e,n,i){super(new Float32Array(e),n,i)}}const kb=new po,cl=new Y,qf=new Y;class mo{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):kb.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);const n=cl.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(cl,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(qf)),this.expandByPoint(cl.copy(e.center).sub(qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jb=0;const ei=new Vt,Yf=new wn,Ks=new Y,Vn=new po,ul=new po,ln=new Y;class Ei extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sb(e)?ES:MS)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,n,i){return ei.makeTranslation(e,n,i),this.applyMatrix4(ei),this}scale(e,n,i){return ei.makeScale(e,n,i),this.applyMatrix4(ei),this}lookAt(e){return Yf.lookAt(e),Yf.updateMatrix(),this.applyMatrix4(Yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Mi(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const l=n[s];ul.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Vn.min,ul.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,ul.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(ul.min),Vn.expandByPoint(ul.max))}Vn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)ln.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(ln));if(n)for(let s=0,r=n.length;s<r;s++){const l=n[s],o=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)ln.fromBufferAttribute(l,u),o&&(Ks.fromBufferAttribute(e,u),ln.add(Ks)),a=Math.max(a,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ka(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const l=[],o=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new Y,o[N]=new Y;const h=new Y,p=new Y,d=new Y,m=new ht,x=new ht,M=new ht,v=new Y,f=new Y;function g(N,w,D){u[N]=u[w]=u[D]=1,h.fromBufferAttribute(i,N),p.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),m.fromBufferAttribute(s,N),x.fromBufferAttribute(s,w),M.fromBufferAttribute(s,D),p.sub(h),d.sub(h),x.sub(m),M.sub(m);const H=1/(x.x*M.y-M.x*x.y);isFinite(H)&&(v.copy(p).multiplyScalar(M.y).addScaledVector(d,-x.y).multiplyScalar(H),f.copy(d).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(H),l[N].add(v),l[w].add(v),l[D].add(v),o[N].add(f),o[w].add(f),o[D].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,w=S.length;N<w;++N){const D=S[N],H=D.start,K=D.count;for(let U=H,X=H+K;U<X;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new Y,R=new Y,A=new Y,_=new Y;function b(N){A.fromBufferAttribute(a,N),_.copy(A);const w=l[N];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),R.crossVectors(_,w);const H=R.dot(o[N])<0?-1:1;r.setXYZW(N,y.x,y.y,y.z,H)}for(let N=0,w=i.count;N<w;++N)u[N]&&b(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ka(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const a=new Y,s=new Y,r=new Y,l=new Y,o=new Y,u=new Y,h=new Y,p=new Y;if(e)for(let d=0,m=e.count;d<m;d+=3){const x=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,v),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),l.add(h),o.add(h),u.add(h),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,m=n.count;d<m;d+=3)a.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),r.fromBufferAttribute(n,d+2),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(l,o){const u=l.array,h=l.itemSize,p=l.normalized,d=new u.constructor(o.length*h);let m=0,x=0;for(let M=0,v=o.length;M<v;M++){l.isInterleavedBufferAttribute?m=o[M]*l.data.stride+l.offset:m=o[M]*h;for(let f=0;f<h;f++)d[x++]=u[m++]}return new Ka(d,h,p)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ei,i=this.index.array,a=this.attributes;for(const l in a){const o=a[l],u=e(o,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const o=[],u=s[l];for(let h=0,p=u.length;h<p;h++){const d=u[h],m=e(d,i);o.push(m)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const u=r[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const u in o)o[u]!==void 0&&(e[u]=o[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const o in i){const u=i[o];e.data.attributes[o]=u.toJSON(e.data)}const a={};let s=!1;for(const o in this.morphAttributes){const u=this.morphAttributes[o],h=[];for(let p=0,d=u.length;p<d;p++){const m=u[p];h.push(m.toJSON(e.data))}h.length>0&&(a[o]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const u in a){const h=a[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],p=s[u];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,h=r.length;u<h;u++){const p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zf=new Y,Xb=new Y,Wb=new We;class Ca{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Zf.subVectors(i,n).cross(Xb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(Zf),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Wb.getNormalMatrix(e),a=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let qb=0;class Qr extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=Ol,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qp,this.blendDst=ru,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Kl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wf,this.stencilZFail=wf,this.stencilZPass=wf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const l in s){const o=s[l];delete o.metadata,r.push(o)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ca().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new Y,Kf=new Y,Xo=new Y,Wo=new Y;class nm{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){Kf.copy(e).add(n).multiplyScalar(.5),Xo.copy(n).sub(e).normalize(),Wo.copy(this.origin).sub(Kf);const s=e.distanceTo(n)*.5,r=-this.direction.dot(Xo),l=Wo.dot(this.direction),o=-Wo.dot(Xo),u=Wo.lengthSq(),h=Math.abs(1-r*r);let p,d,m,x;if(h>0)if(p=r*o-l,d=r*l-o,x=s*h,p>=0)if(d>=-x)if(d<=x){const M=1/h;p*=M,d*=M,m=p*(p+r*d+2*l)+d*(r*p+d+2*o)+u}else d=s,p=Math.max(0,-(r*d+l)),m=-p*p+d*(d+2*o)+u;else d=-s,p=Math.max(0,-(r*d+l)),m=-p*p+d*(d+2*o)+u;else d<=-x?(p=Math.max(0,-(-r*s+l)),d=p>0?-s:Math.min(Math.max(-s,-o),s),m=-p*p+d*(d+2*o)+u):d<=x?(p=0,d=Math.min(Math.max(-s,-o),s),m=d*(d+2*o)+u):(p=Math.max(0,-(r*s+l)),d=p>0?s:Math.min(Math.max(-s,-o),s),m=-p*p+d*(d+2*o)+u);else d=r>0?-s:s,p=Math.max(0,-(r*d+l)),m=-p*p+d*(d+2*o)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Kf).addScaledVector(Xo,d),m}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),a=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,l,o;const u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,a=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,a=(e.min.x-d.x)*u),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(l=(e.min.z-d.z)*p,o=(e.max.z-d.z)*p):(l=(e.max.z-d.z)*p,o=(e.min.z-d.z)*p),i>o||l>a)||((l>i||i!==i)&&(i=l),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,l=this.direction,o=l.x,u=l.y,h=l.z,p=e.x-r.x,d=e.y-r.y,m=e.z-r.z,x=n.x-r.x,M=n.y-r.y,v=n.z-r.z,f=i.x-r.x,g=i.y-r.y,S=i.z-r.z,y=Math.abs(o),R=Math.abs(u),A=Math.abs(h);let _,b,N,w,D,H,K,U,X,I,F,j;if(y>=R&&y>=A?(N=o,H=p,X=x,j=f,o>=0?(_=u,b=h,w=d,D=m,K=M,U=v,I=g,F=S):(_=h,b=u,w=m,D=d,K=v,U=M,I=S,F=g)):R>=A?(N=u,H=d,X=M,j=g,u>=0?(_=h,b=o,w=m,D=p,K=v,U=x,I=S,F=f):(_=o,b=h,w=p,D=m,K=x,U=v,I=f,F=S)):(N=h,H=m,X=v,j=S,h>=0?(_=o,b=u,w=p,D=d,K=x,U=M,I=f,F=g):(_=u,b=o,w=d,D=p,K=M,U=x,I=g,F=f)),N===0)return null;const z=_/N,q=b/N,ie=1/N,pe=w-z*H,Oe=D-q*H,Z=K-z*X,W=U-q*X,ae=I-z*j,me=F-q*j,le=ae*W-me*Z,re=pe*me-Oe*ae,ze=Z*Oe-W*pe;if(a){if(le<0||re<0||ze<0)return null}else if((le<0||re<0||ze<0)&&(le>0||re>0||ze>0))return null;const Ae=le+re+ze;if(Ae===0)return null;const qe=ie*(le*H+re*X+ze*j);return(Ae>0?qe<0:qe>0)?null:this.at(qe/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yb extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=$x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const r0=new Vt,cs=new nm,qo=new mo,l0=new Y,Yo=new Y,Zo=new Y,Ko=new Y,Qf=new Y,Qo=new Y,o0=new Y,Jo=new Y;class Ns extends wn{constructor(e=new Ei,n=new Yb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(s&&l){Qo.set(0,0,0);for(let o=0,u=s.length;o<u;o++){const h=l[o],p=s[o];h!==0&&(Qf.fromBufferAttribute(p,e),r?Qo.addScaledVector(Qf,h):Qo.addScaledVector(Qf.sub(n),h))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),cs.copy(e.ray).recast(e.near),!(qo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(qo,l0)===null||cs.origin.distanceToSquared(l0)>(e.far-e.near)**2))&&(r0.copy(s).invert(),cs.copy(e.ray).applyMatrix4(r0),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,cs)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,l=s.index,o=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(r))for(let x=0,M=d.length;x<M;x++){const v=d[x],f=r[v.materialIndex],g=Math.max(v.start,m.start),S=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let y=g,R=S;y<R;y+=3){const A=l.getX(y),_=l.getX(y+1),b=l.getX(y+2);a=$o(this,f,e,i,u,h,p,A,_,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=x,f=M;v<f;v+=3){const g=l.getX(v),S=l.getX(v+1),y=l.getX(v+2);a=$o(this,r,e,i,u,h,p,g,S,y),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}else if(o!==void 0)if(Array.isArray(r))for(let x=0,M=d.length;x<M;x++){const v=d[x],f=r[v.materialIndex],g=Math.max(v.start,m.start),S=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let y=g,R=S;y<R;y+=3){const A=y,_=y+1,b=y+2;a=$o(this,f,e,i,u,h,p,A,_,b),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let v=x,f=M;v<f;v+=3){const g=v,S=v+1,y=v+2;a=$o(this,r,e,i,u,h,p,g,S,y),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}}}function Zb(t,e,n,i,a,s,r,l){let o;if(e.side===zn?o=i.intersectTriangle(r,s,a,!0,l):o=i.intersectTriangle(a,s,r,e.side===Rs,l),o===null)return null;Jo.copy(l),Jo.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Jo);return u<n.near||u>n.far?null:{distance:u,point:Jo.clone(),object:t}}function $o(t,e,n,i,a,s,r,l,o,u){t.getVertexPosition(l,Yo),t.getVertexPosition(o,Zo),t.getVertexPosition(u,Ko);const h=Zb(t,e,n,i,Yo,Zo,Ko,o0);if(h){const p=new Y;Si.getBarycoord(o0,Yo,Zo,Ko,p),a&&(h.uv=Si.getInterpolatedAttribute(a,l,o,u,p,new ht)),s&&(h.uv1=Si.getInterpolatedAttribute(s,l,o,u,p,new ht)),r&&(h.normal=Si.getInterpolatedAttribute(r,l,o,u,p,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:l,b:o,c:u,normal:new Y,materialIndex:0};Si.getNormal(Yo,Zo,Ko,d.normal),h.face=d,h.barycoord=p}return h}class Kb extends Cn{constructor(e=null,n=1,i=1,a,s,r,l,o,u=gn,h=gn,p,d){super(null,r,l,o,u,h,a,s,p,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const us=new mo,Qb=new ht(.5,.5),ec=new Y;class hu{constructor(e=new Ca,n=new Ca,i=new Ca,a=new Ca,s=new Ca,r=new Ca){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(a),l[4].copy(s),l[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=yi,i=!1){const a=this.planes,s=e.elements,r=s[0],l=s[1],o=s[2],u=s[3],h=s[4],p=s[5],d=s[6],m=s[7],x=s[8],M=s[9],v=s[10],f=s[11],g=s[12],S=s[13],y=s[14],R=s[15];if(a[0].setComponents(u-r,m-h,f-x,R-g).normalize(),a[1].setComponents(u+r,m+h,f+x,R+g).normalize(),a[2].setComponents(u+l,m+p,f+M,R+S).normalize(),a[3].setComponents(u-l,m-p,f-M,R-S).normalize(),i)a[4].setComponents(o,d,v,y).normalize(),a[5].setComponents(u-o,m-d,f-v,R-y).normalize();else if(a[4].setComponents(u-o,m-d,f-v,R-y).normalize(),n===yi)a[5].setComponents(u+o,m+d,f+v,R+y).normalize();else if(n===fu)a[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);const n=Qb.distanceTo(e.center);return us.radius=.7071067811865476+n,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(ec.x=a.normal.x>0?e.max.x:e.min.x,ec.y=a.normal.y>0?e.max.y:e.min.y,ec.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const c0=new Vt;class im{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];c0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new hu),i[a].setFromProjectionMatrix(c0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new hu),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new im().copy(this)}}class Jb extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pu=new Y,mu=new Y,u0=new Vt,fl=new nm,tc=new mo,Jf=new Y,f0=new Y;class $b extends wn{constructor(e=new Ei,n=new Jb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)pu.fromBufferAttribute(n,a-1),mu.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=pu.distanceTo(mu);e.setAttribute("lineDistance",new Mi(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(a),tc.radius+=s,e.ray.intersectsSphere(tc)===!1)return;u0.copy(a).invert(),fl.copy(e.ray).applyMatrix4(u0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const m=Math.max(0,r.start),x=Math.min(h.count,r.start+r.count);for(let M=m,v=x-1;M<v;M+=u){const f=h.getX(M),g=h.getX(M+1),S=nc(this,e,fl,o,f,g,M);S&&n.push(S)}if(this.isLineLoop){const M=h.getX(x-1),v=h.getX(m),f=nc(this,e,fl,o,M,v,x-1);f&&n.push(f)}}else{const m=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let M=m,v=x-1;M<v;M+=u){const f=nc(this,e,fl,o,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=nc(this,e,fl,o,x-1,m,x-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function nc(t,e,n,i,a,s,r){const l=t.geometry.attributes.position;if(pu.fromBufferAttribute(l,a),mu.fromBufferAttribute(l,s),n.distanceSqToSegment(pu,mu,Jf,f0)>i)return;Jf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Jf);if(!(u<e.near||u>e.far))return{distance:u,point:f0.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const d0=new Y,h0=new Y;class eT extends $b{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)d0.fromBufferAttribute(n,a),h0.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+d0.distanceTo(h0);e.setAttribute("lineDistance",new Mi(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tT extends Qr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const p0=new Vt,Hh=new nm,ic=new mo,ac=new Y;class m0 extends wn{constructor(e=new Ei,n=new tT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(a),ic.radius+=s,e.ray.intersectsSphere(ic)===!1)return;p0.copy(a).invert(),Hh.copy(e.ray).applyMatrix4(p0);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,u=i.index,p=i.attributes.position;if(u!==null){const d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=d,M=m;x<M;x++){const v=u.getX(x);ac.fromBufferAttribute(p,v),g0(ac,v,o,a,e,n,this)}}else{const d=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let x=d,M=m;x<M;x++)ac.fromBufferAttribute(p,x),g0(ac,x,o,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function g0(t,e,n,i,a,s,r){const l=Hh.distanceSqToPoint(t);if(l<n){const o=new Y;Hh.closestPointToPoint(t,o),o.applyMatrix4(i);const u=a.ray.origin.distanceTo(o);if(u<a.near||u>a.far)return;s.push({distance:u,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class bS extends Cn{constructor(e=[],n=zr,i,a,s,r,l,o,u,h){super(e,n,i,a,s,r,l,o,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hr extends Cn{constructor(e,n,i=zi,a,s,r,l=gn,o=gn,u,h=ts,p=1){if(h!==ts&&h!==Ha)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:p};super(d,a,s,r,l,o,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class TS extends Hr{constructor(e,n=zi,i=zr,a,s,r=gn,l=gn,o,u=ts){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,a,s,r,l,o,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class AS extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class go extends Ei{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const l=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const o=[],u=[],h=[],p=[];let d=0,m=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(o),this.setAttribute("position",new Mi(u,3)),this.setAttribute("normal",new Mi(h,3)),this.setAttribute("uv",new Mi(p,2));function x(M,v,f,g,S,y,R,A,_,b,N){const w=y/_,D=R/b,H=y/2,K=R/2,U=A/2,X=_+1,I=b+1;let F=0,j=0;const z=new Y;for(let q=0;q<I;q++){const ie=q*D-K;for(let pe=0;pe<X;pe++){const Oe=pe*w-H;z[M]=Oe*g,z[v]=ie*S,z[f]=U,u.push(z.x,z.y,z.z),z[M]=0,z[v]=0,z[f]=A>0?1:-1,h.push(z.x,z.y,z.z),p.push(pe/_),p.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let ie=0;ie<_;ie++){const pe=d+ie+X*q,Oe=d+ie+X*(q+1),Z=d+(ie+1)+X*(q+1),W=d+(ie+1)+X*q;o.push(pe,Oe,W),o.push(Oe,Z,W),j+=6}l.addGroup(m,j,N),m+=j,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fu extends Ei{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,l=Math.floor(i),o=Math.floor(a),u=l+1,h=o+1,p=e/l,d=n/o,m=[],x=[],M=[],v=[];for(let f=0;f<h;f++){const g=f*d-r;for(let S=0;S<u;S++){const y=S*p-s;x.push(y,-g,0),M.push(0,0,1),v.push(S/l),v.push(1-f/o)}}for(let f=0;f<o;f++)for(let g=0;g<l;g++){const S=g+u*f,y=g+u*(f+1),R=g+1+u*(f+1),A=g+1+u*f;m.push(S,y,A),m.push(y,R,A)}this.setIndex(m),this.setAttribute("position",new Mi(x,3)),this.setAttribute("normal",new Mi(M,3)),this.setAttribute("uv",new Mi(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Gr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(v0(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(v0(a[0])){const s=[];for(let r=0,l=a.length;r<l;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function Tn(t){const e={};for(let n=0;n<t.length;n++){const i=Gr(t[n]);for(const a in i)e[a]=i[a]}return e}function v0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function nT(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function RS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const iT={clone:Gr,merge:Tn};var aT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aT,this.fragmentShader=sT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=nT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(a.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(a.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new We().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class CS extends Ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rT extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lT extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sc=new Y,rc=new Kr,Ri=new Y;class am extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,rc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(sc,rc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ta=new Y,_0=new ht,x0=new ht;class wi extends am{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Bh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(Nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z),Ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z)}getViewSize(e,n){return this.getViewBounds(e,_0,x0),n.subVectors(x0,_0)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Nf*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/o,n-=r.offsetY*i/u,a*=r.width/o,i*=r.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class oT extends am{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,l=a+n,o=a-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Qs=-90,Js=1;class Gh extends wn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new wi(Qs,Js,e,n);a.layers=this.layers,this.add(a);const s=new wi(Qs,Js,e,n);s.layers=this.layers,this.add(s);const r=new wi(Qs,Js,e,n);r.layers=this.layers,this.add(r);const l=new wi(Qs,Js,e,n);l.layers=this.layers,this.add(l);const o=new wi(Qs,Js,e,n);o.layers=this.layers,this.add(o);const u=new wi(Qs,Js,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,l,o]=n;for(const u of n)this.remove(u);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===fu)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,l,o,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,d,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class cT extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function S0(t,e,n,i){const a=uT(i);switch(n){case dS:return t*e;case pS:return t*e/a.components*a.byteLength;case Qp:return t*e/a.components*a.byteLength;case Cs:return t*e*2/a.components*a.byteLength;case Jp:return t*e*2/a.components*a.byteLength;case hS:return t*e*3/a.components*a.byteLength;case Pi:return t*e*4/a.components*a.byteLength;case $p:return t*e*4/a.components*a.byteLength;case Tc:case Ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uh:case dh:return Math.max(t,16)*Math.max(e,8)/4;case ch:case fh:return Math.max(t,8)*Math.max(e,8)/2;case hh:case ph:case gh:case vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case mh:case lu:case _h:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Oh:case Ph:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ih:case Fh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ou:case zh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function uT(t){switch(t){case ci:case oS:return{byteLength:1,components:1};case Jl:case cS:case Bi:return{byteLength:2,components:1};case Zp:case Kp:return{byteLength:2,components:4};case zi:case Yp:case Oi:return{byteLength:4,components:1};case uS:case fS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wS(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function fT(t){const e=new WeakMap;function n(l,o){const u=l.array,h=l.usage,p=u.byteLength,d=t.createBuffer();t.bindBuffer(o,d),t.bufferData(o,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,o,u){const h=o.array,p=o.updateRanges;if(t.bindBuffer(u,l),p.length===0)t.bufferSubData(u,0,h);else{p.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<p.length;m++){const x=p[d],M=p[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,p[d]=M)}p.length=d+1;for(let m=0,x=p.length;m<x;m++){const M=p[m];t.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}o.clearUpdateRanges()}o.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=e.get(l);o&&(t.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,o));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,o),u.version=l.version}}return{get:a,remove:s,update:r}}var dT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hT=`#ifdef USE_ALPHAHASH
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
#endif`,pT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_T=`#ifdef USE_AOMAP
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
#endif`,xT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ST=`#ifdef USE_BATCHING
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
#endif`,yT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ET=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TT=`#ifdef USE_IRIDESCENCE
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
#endif`,AT=`#ifdef USE_BUMPMAP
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
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,PT=`#define PI 3.141592653589793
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
} // validated`,IT=`vec3 transformedNormal = objectNormal;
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
#endif`,FT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GT="gl_FragColor = linearToOutputTexel( gl_FragColor );",VT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XT=`#ifdef USE_ENVMAP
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
#endif`,WT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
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
#endif`,YT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JT=`#ifdef USE_GRADIENTMAP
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
}`,$T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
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
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eA=`#ifdef USE_SKINNING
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
#endif`,tA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dA=`uniform sampler2D t2D;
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pA=`uniform float backgroundBlurriness;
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
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vA=`#include <common>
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
}`,_A=`#if DEPTH_PACKING == 3200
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
}`,xA=`#define DISTANCE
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
}`,SA=`#define DISTANCE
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`uniform float scale;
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
}`,bA=`uniform vec3 diffuse;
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
}`,TA=`#include <common>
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
}`,AA=`uniform vec3 diffuse;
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
}`,RA=`#define LAMBERT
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
}`,CA=`#define LAMBERT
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
}`,wA=`#define MATCAP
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
}`,NA=`#define MATCAP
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
}`,DA=`#define NORMAL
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
}`,LA=`#define NORMAL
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
}`,UA=`#define PHONG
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
}`,OA=`#define PHONG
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
}`,PA=`#define STANDARD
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
}`,IA=`#define STANDARD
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
}`,FA=`#define TOON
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
}`,zA=`#define TOON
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
}`,BA=`uniform float size;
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#include <common>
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
}`,VA=`uniform vec3 color;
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
}`,kA=`uniform float rotation;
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
}`,jA=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:dT,alphahash_pars_fragment:hT,alphamap_fragment:pT,alphamap_pars_fragment:mT,alphatest_fragment:gT,alphatest_pars_fragment:vT,aomap_fragment:_T,aomap_pars_fragment:xT,batching_pars_vertex:ST,batching_vertex:yT,begin_vertex:MT,beginnormal_vertex:ET,bsdfs:bT,iridescence_fragment:TT,bumpmap_pars_fragment:AT,clipping_planes_fragment:RT,clipping_planes_pars_fragment:CT,clipping_planes_pars_vertex:wT,clipping_planes_vertex:NT,color_fragment:DT,color_pars_fragment:LT,color_pars_vertex:UT,color_vertex:OT,common:PT,defaultnormal_vertex:IT,displacementmap_pars_vertex:FT,displacementmap_vertex:zT,emissivemap_fragment:BT,emissivemap_pars_fragment:HT,colorspace_fragment:GT,colorspace_pars_fragment:VT,envmap_fragment:kT,envmap_common_pars_fragment:jT,envmap_pars_fragment:XT,envmap_pars_vertex:WT,envmap_physical_pars_fragment:i1,envmap_vertex:qT,fog_vertex:YT,fog_pars_vertex:ZT,fog_fragment:KT,fog_pars_fragment:QT,gradientmap_pars_fragment:JT,lightmap_pars_fragment:$T,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:l1,lights_physical_fragment:o1,lights_physical_pars_fragment:c1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,lightprobes_pars_fragment:h1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:v1,map_fragment:_1,map_pars_fragment:x1,map_particle_fragment:S1,map_particle_pars_fragment:y1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:E1,morphinstance_vertex:b1,morphcolor_vertex:T1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:w1,normal_fragment_maps:N1,normal_pars_fragment:D1,normal_pars_vertex:L1,normal_vertex:U1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:z1,opaque_fragment:B1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:k1,dithering_pars_fragment:j1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:K1,skinbase_vertex:Q1,skinning_pars_vertex:J1,skinning_vertex:$1,skinnormal_vertex:eA,specularmap_fragment:tA,specularmap_pars_fragment:nA,tonemapping_fragment:iA,tonemapping_pars_fragment:aA,transmission_fragment:sA,transmission_pars_fragment:rA,uv_pars_fragment:lA,uv_pars_vertex:oA,uv_vertex:cA,worldpos_vertex:uA,background_vert:fA,background_frag:dA,backgroundCube_vert:hA,backgroundCube_frag:pA,cube_vert:mA,cube_frag:gA,depth_vert:vA,depth_frag:_A,distance_vert:xA,distance_frag:SA,equirect_vert:yA,equirect_frag:MA,linedashed_vert:EA,linedashed_frag:bA,meshbasic_vert:TA,meshbasic_frag:AA,meshlambert_vert:RA,meshlambert_frag:CA,meshmatcap_vert:wA,meshmatcap_frag:NA,meshnormal_vert:DA,meshnormal_frag:LA,meshphong_vert:UA,meshphong_frag:OA,meshphysical_vert:PA,meshphysical_frag:IA,meshtoon_vert:FA,meshtoon_frag:zA,points_vert:BA,points_frag:HA,shadow_vert:GA,shadow_frag:VA,sprite_vert:kA,sprite_frag:jA},be={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ni={basic:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new gt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Tn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Tn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Tn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Tn([be.common,be.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Tn([be.lights,be.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ni.physical={uniforms:Tn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const lc={r:0,b:0,g:0},XA=new Vt,NS=new We;NS.set(-1,0,0,0,1,0,0,0,1);function WA(t,e,n,i,a,s){const r=new gt(0);let l=a===!0?0:1,o,u,h=null,p=0,d=null;function m(g){let S=g.isScene===!0?g.background:null;if(S&&S.isTexture){const y=g.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(g){let S=!1;const y=m(g);y===null?v(r,l):y&&y.isColor&&(v(y,1),S=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,S){const y=m(S);y&&y.isCubeTexture?(u===void 0&&(u=new Ns(new go(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:Gr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(XA.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(NS),u.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,(h!==y||p!==y.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,h=y,p=y.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Ns(new Fu(2,2),new Ds({name:"BackgroundMaterial",uniforms:Gr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||d!==t.toneMapping)&&(o.material.needsUpdate=!0,h=y,p=y.version,d=t.toneMapping),o.layers.enableAll(),g.unshift(o,o.geometry,o.material,0,0,null))}function v(g,S){g.getRGB(lc,RS(t)),n.buffers.color.setClear(lc.r,lc.g,lc.b,S,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,S=1){r.set(g),l=S,v(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(r,l)},render:x,addToRenderList:M,dispose:f}}function qA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function l(D,H,K,U,X){let I=!1;const F=p(D,U,K,H);s!==F&&(s=F,u(s.object)),I=m(D,U,K,X),I&&x(D,U,K,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(I||r)&&(r=!1,y(D,H,K,U),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function o(){return t.createVertexArray()}function u(D){return t.bindVertexArray(D)}function h(D){return t.deleteVertexArray(D)}function p(D,H,K,U){const X=U.wireframe===!0;let I=i[H.id];I===void 0&&(I={},i[H.id]=I);const F=D.isInstancedMesh===!0?D.id:0;let j=I[F];j===void 0&&(j={},I[F]=j);let z=j[K.id];z===void 0&&(z={},j[K.id]=z);let q=z[X];return q===void 0&&(q=d(o()),z[X]=q),q}function d(D){const H=[],K=[],U=[];for(let X=0;X<n;X++)H[X]=0,K[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:K,attributeDivisors:U,object:D,attributes:{},index:null}}function m(D,H,K,U){const X=s.attributes,I=H.attributes;let F=0;const j=K.getAttributes();for(const z in j)if(j[z].location>=0){const ie=X[z];let pe=I[z];if(pe===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function x(D,H,K,U){const X={},I=H.attributes;let F=0;const j=K.getAttributes();for(const z in j)if(j[z].location>=0){let ie=I[z];ie===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));const pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),X[z]=pe,F++}s.attributes=X,s.attributesNum=F,s.index=U}function M(){const D=s.newAttributes;for(let H=0,K=D.length;H<K;H++)D[H]=0}function v(D){f(D,0)}function f(D,H){const K=s.newAttributes,U=s.enabledAttributes,X=s.attributeDivisors;K[D]=1,U[D]===0&&(t.enableVertexAttribArray(D),U[D]=1),X[D]!==H&&(t.vertexAttribDivisor(D,H),X[D]=H)}function g(){const D=s.newAttributes,H=s.enabledAttributes;for(let K=0,U=H.length;K<U;K++)H[K]!==D[K]&&(t.disableVertexAttribArray(K),H[K]=0)}function S(D,H,K,U,X,I,F){F===!0?t.vertexAttribIPointer(D,H,K,X,I):t.vertexAttribPointer(D,H,K,U,X,I)}function y(D,H,K,U){M();const X=U.attributes,I=K.getAttributes(),F=H.defaultAttributeValues;for(const j in I){const z=I[j];if(z.location>=0){let q=X[j];if(q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){const ie=q.normalized,pe=q.itemSize,Oe=e.get(q);if(Oe===void 0)continue;const Z=Oe.buffer,W=Oe.type,ae=Oe.bytesPerElement,me=W===t.INT||W===t.UNSIGNED_INT||q.gpuType===Yp;if(q.isInterleavedBufferAttribute){const le=q.data,re=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ze=q.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)f(z.location+Ae,le.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)v(z.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let Ae=0;Ae<z.locationSize;Ae++)S(z.location+Ae,pe/z.locationSize,W,ie,re*ae,(ze+pe/z.locationSize*Ae)*ae,me)}else{if(q.isInstancedBufferAttribute){for(let le=0;le<z.locationSize;le++)f(z.location+le,q.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let le=0;le<z.locationSize;le++)v(z.location+le);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let le=0;le<z.locationSize;le++)S(z.location+le,pe/z.locationSize,W,ie,pe*ae,pe/z.locationSize*le*ae,me)}}else if(F!==void 0){const ie=F[j];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(z.location,ie);break;case 3:t.vertexAttrib3fv(z.location,ie);break;case 4:t.vertexAttrib4fv(z.location,ie);break;default:t.vertexAttrib1fv(z.location,ie)}}}}g()}function R(){N();for(const D in i){const H=i[D];for(const K in H){const U=H[K];for(const X in U){const I=U[X];for(const F in I)h(I[F].object),delete I[F];delete U[X]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;const H=i[D.id];for(const K in H){const U=H[K];for(const X in U){const I=U[X];for(const F in I)h(I[F].object),delete I[F];delete U[X]}}delete i[D.id]}function _(D){for(const H in i){const K=i[H];for(const U in K){const X=K[U];if(X[D.id]===void 0)continue;const I=X[D.id];for(const F in I)h(I[F].object),delete I[F];delete X[D.id]}}}function b(D){for(const H in i){const K=i[H],U=D.isInstancedMesh===!0?D.id:0,X=K[U];if(X!==void 0){for(const I in X){const F=X[I];for(const j in F)h(F[j].object),delete F[j];delete X[I]}delete K[U],Object.keys(K).length===0&&delete i[H]}}}function N(){w(),r=!0,s!==a&&(s=a,u(s.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:N,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function YA(t,e,n){let i;function a(o){i=o}function s(o,u){t.drawArrays(i,o,u),n.update(u,i,1)}function r(o,u,h){h!==0&&(t.drawArraysInstanced(i,o,u,h),n.update(u,i,h))}function l(o,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];n.update(d,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=l}function ZA(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(_){return!(_!==Pi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){const b=_===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ci&&_!==Oi&&!b&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=o(u);h!==u&&(ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:A}}function KA(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new Ca,l=new We,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const m=p.length!==0||d||i!==0||a;return a=d,i=p.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){n=h(p,d,0)},this.setState=function(p,d,m){const x=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,f=t.get(p);if(!a||x===null||x.length===0||s&&!v)s?h(null):u();else{const g=s?0:i,S=g*4;let y=f.clippingState||null;o.value=y,y=h(x,d,S,m);for(let R=0;R!==S;++R)y[R]=n[R];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,m,x){const M=p!==null?p.length:0;let v=null;if(M!==0){if(v=o.value,x!==!0||v===null){const f=m+M*4,g=d.matrixWorldInverse;l.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let S=0,y=m;S!==M;++S,y+=4)r.copy(p[S]).applyMatrix4(g,l),r.normal.toArray(v,y),v[y+3]=r.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class sm extends Fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new bS(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new go(5,5,5),s=new Ds({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Tr});s.uniforms.tEquirect.value=n;const r=new Ns(a,s),l=n.minFilter;return n.minFilter===Ba&&(n.minFilter=In),new Gh(1,10,this).update(e,r),n.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const y0=256,QA=3,JA=20,DS=256,LS=16,$A=3,eR=new Y,tR=new gt;class gu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gh(1,10,null),this._boxMesh=new Ns(new go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:l=eR}=s,o=this._renderer;this._setSize(r);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=o.autoClear,d=o.autoClearColor,m=o.autoClearDepth,x=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(tR));const v=new Gh(i,a,h);return v.position.copy(l),v.update(o,e),o.autoClear=p,o.autoClearColor=d,o.autoClearDepth=m,o.autoClearStencil=x,e.background=M,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(y0,Tb(e))}_fromTexture(e,n){e.mapping===zr||e.mapping===Ql?this._setSize(e.image.length===0?y0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=M0(e,!1,!1),i=Math.log2(e)-QA;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=M0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===zr||e.mapping===Ql?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nR(),this._integrationMaterial=iR());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/LS);for(let r=0;r<=i;r++){const l=gu.lodToRoughness(r,i);if(r>i-$A)s.roughness.value=l,this._renderCube(e,r,this._integrationMaterial);else{const o=l>0?Math.log2(n)+.5*Math.log2(6/(DS*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=aR());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function M0(t,e,n){return new sm(t,{minFilter:Ba,generateMipmaps:e,type:Bi,colorSpace:cu,depthBuffer:n})}function vo(t,e,n){return new Ds({name:t,uniforms:e,vertexShader:et.cube_vert,fragmentShader:n,side:zn,blending:Tr,depthTest:!1,depthWrite:!1})}function nR(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${DS}u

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
	`)}function iR(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:LS}},`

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
	`)}function aR(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JA}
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
	`)}function E0(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sR(t){let e=new WeakMap,n=new WeakMap,i=null;function a(d,m=!1){return d==null?null:m?r(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Af||m===Rf)if(e.has(d)){const x=e.get(d).texture;return l(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const M=new sm(x.height);return M.fromEquirectangularTexture(t,d),e.set(d,M),d.addEventListener("dispose",u),l(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,x=m===Af||m===Rf,M=m===zr||m===Ql;if(x||M){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new gu(t)),v=x?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return x&&g&&g.height>0||M&&g&&o(g)?(i===null&&(i=new gu(t)),v=x?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function l(d,m){return m===Af?d.mapping=zr:m===Rf&&(d.mapping=Ql),d}function o(d){let m=0;const x=6;for(let M=0;M<x;M++)d[M]!==void 0&&m++;return m===x}function u(d){const m=d.target;m.removeEventListener("dispose",u);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(d){const m=d.target;m.removeEventListener("dispose",h);const x=n.get(m);x!==void 0&&(n.delete(m),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function rR(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&wc("WebGLRenderer: "+i+" extension not supported."),a}}}function lR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(const v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",l),delete a[x.id],r.unregister(x);const M=s.get(x);M&&(e.remove(M),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function u(x,M){return a[M.id]!==void 0||(M.addEventListener("dispose",l),a[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function h(x){const M=x.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function p(x){const M=x.index,v=x.attributes.position;let f=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,S=v.count>=65535?ES:MS,y=new S(Math.ceil(g/3)*6,1),R=y.array;if(M!==null){const _=M.array;f=M.version;for(let b=0,N=0;b<g;b+=3){const w=_[b+0],D=_[b+1],H=_[b+2];R[N++]=w,R[N++]=D,R[N++]=D,R[N++]=H,R[N++]=H,R[N++]=w}}else{f=v.version;for(let _=0,b=0;_<g;_+=3){const N=_+0,w=_+1,D=_+2;R[b++]=N,R[b++]=w,R[b++]=w,R[b++]=D,R[b++]=D,R[b++]=N}}y.version=f;const A=s.get(x);A&&e.remove(A),s.set(x,y)}function d(x){const M=s.get(x);if(M){const v=x.index;v!==null&&M.version<v.version&&p(x)}else p(x);return s.get(x)}function m(){for(const x in a){const M=a[x].deref();M!==void 0&&o(M)}}return{get:u,update:h,getWireframeAttribute:d,dispose:m}}function oR(t,e,n){let i;function a(p){i=p}let s,r;function l(p){s=p.type,r=p.bytesPerElement}function o(p,d){t.drawElements(i,d,s,p*r),n.update(d,i,1)}function u(p,d,m){m!==0&&(t.drawElementsInstanced(i,d,s,p*r,m),n.update(d,i,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,m);let M=0;for(let v=0;v<m;v++)M+=d[v];n.update(M,i,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=u,this.renderMultiDraw=h}function cR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,l){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:xt("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function uR(t,e,n){const i=new WeakMap,a=new Gt;function s(r,l,o){const u=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0;let d=i.get(l);if(d===void 0||d.count!==p){let w=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",w)};var m=w;d!==void 0&&d.texture.dispose();const x=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let y=0;x===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let R=l.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const _=new Float32Array(R*A*4*p),b=new xS(_,R,A,p);b.type=Oi,b.needsUpdate=!0;const N=y*4;for(let D=0;D<p;D++){const H=f[D],K=g[D],U=S[D],X=R*A*4*D;for(let I=0;I<H.count;I++){const F=I*N;x===!0&&(a.fromBufferAttribute(H,I),_[X+F+0]=a.x,_[X+F+1]=a.y,_[X+F+2]=a.z,_[X+F+3]=0),M===!0&&(a.fromBufferAttribute(K,I),_[X+F+4]=a.x,_[X+F+5]=a.y,_[X+F+6]=a.z,_[X+F+7]=0),v===!0&&(a.fromBufferAttribute(U,I),_[X+F+8]=a.x,_[X+F+9]=a.y,_[X+F+10]=a.z,_[X+F+11]=U.itemSize===4?a.w:1)}}d={count:p,texture:b,size:new ht(R,A)},i.set(l,d),l.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let v=0;v<u.length;v++)x+=u[v];const M=l.morphTargetsRelative?1:1-x;o.getUniforms().setValue(t,"morphTargetBaseInfluence",M),o.getUniforms().setValue(t,"morphTargetInfluences",u)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function fR(t,e,n,i,a){let s=new WeakMap;function r(u){const h=a.render.frame,p=u.geometry,d=e.get(u,p);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),s.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return d}function l(){s=new WeakMap}function o(u){const h=u.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:l}}const dR={[eS]:"LINEAR_TONE_MAPPING",[tS]:"REINHARD_TONE_MAPPING",[nS]:"CINEON_TONE_MAPPING",[iS]:"ACES_FILMIC_TONE_MAPPING",[sS]:"AGX_TONE_MAPPING",[rS]:"NEUTRAL_TONE_MAPPING",[aS]:"CUSTOM_TONE_MAPPING"};function hR(t,e,n,i,a,s){const r=new Fi(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,u=null;const h=new Ei;h.setAttribute("position",new Mi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mi([0,2,0,0,2,0],2));const p=new CS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ns(h,p),m=new oT(-1,1,1,-1,0,1);let x=null,M=null,v=!1,f,g=null,S=[],y=!1;this.setSize=function(R,A){r.setSize(R,A),l!==null&&l.setSize(R,A),o!==null&&o.setSize(R,A);for(let _=0;_<S.length;_++){const b=S[_];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){S=R,y=S.length>0&&S[0].isRenderPass===!0;const A=r.width,_=r.height;S.length>0&&l===null&&(l=new Fi(A,_,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),o=new Fi(A,_,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const b=a===!0&&S.some(N=>N.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&u===null&&(u=new Hr(A,_),s===!0&&(u.format=Ha,u.type=Br)),r.dispose(),r.depthTexture=b?u:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let N=0;N<S.length;N++){const w=S[N];w.setSize&&w.setSize(A,_),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(u)}},this.begin=function(R,A){if(v||R.toneMapping===ua&&S.length===0)return!1;if(g=A,A!==null){const _=A.width,b=A.height;(r.width!==_||r.height!==b)&&this.setSize(_,b)}return y===!1&&R.setRenderTarget(r),f=R.toneMapping,R.toneMapping=ua,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=f,v=!0;let _=r,b=l;for(let N=0;N<S.length;N++){const w=S[N];w.enabled!==!1&&(w.render(R,b,_,A),w.needsSwap!==!1&&(_=b,b=b===l?o:l))}if(x!==R.outputColorSpace||M!==R.toneMapping){x=R.outputColorSpace,M=R.toneMapping,p.defines={},ct.getTransfer(x)===Et&&(p.defines.SRGB_TRANSFER="");const N=dR[M];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(g),R.render(d,m),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),p.dispose()}}const US=new Cn,OS=new Hr(1,1),PS=new TS(1),IS=new xS,FS=new Ub,zS=new bS,T0=[],A0=[],R0=new Float32Array(16),C0=new Float32Array(9),w0=new Float32Array(4);function Jr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=T0[a];if(s===void 0&&(s=new Float32Array(a),T0[a]=s),e!==0){i.toArray(s,0);for(let r=1,l=0;r!==e;++r)l+=n,t[r].toArray(s,l)}return s}function an(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function zu(t,e){let n=A0[e];n===void 0&&(n=new Int32Array(e),A0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function pR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function mR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2fv(this.addr,e),sn(n,e)}}function gR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(an(n,e))return;t.uniform3fv(this.addr,e),sn(n,e)}}function vR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4fv(this.addr,e),sn(n,e)}}function _R(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),sn(n,e)}else{if(an(n,i))return;w0.set(i),t.uniformMatrix2fv(this.addr,!1,w0),sn(n,i)}}function xR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),sn(n,e)}else{if(an(n,i))return;C0.set(i),t.uniformMatrix3fv(this.addr,!1,C0),sn(n,i)}}function SR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),sn(n,e)}else{if(an(n,i))return;R0.set(i),t.uniformMatrix4fv(this.addr,!1,R0),sn(n,i)}}function yR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function MR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2iv(this.addr,e),sn(n,e)}}function ER(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3iv(this.addr,e),sn(n,e)}}function bR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4iv(this.addr,e),sn(n,e)}}function TR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function AR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2uiv(this.addr,e),sn(n,e)}}function RR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3uiv(this.addr,e),sn(n,e)}}function CR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4uiv(this.addr,e),sn(n,e)}}function Bu(t){return t.version===0&&(t.compareFunction=vS,t.needsUpdate=!0),t}function wR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=Bu(OS):s=US,n.setTexture2D(e||s,a)}function NR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||FS,a)}function DR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Bu(PS):s=zS,n.setTextureCube(e||s,a)}function LR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||IS,a)}function UR(t){switch(t){case 5126:return pR;case 35664:return mR;case 35665:return gR;case 35666:return vR;case 35674:return _R;case 35675:return xR;case 35676:return SR;case 5124:case 35670:return yR;case 35667:case 35671:return MR;case 35668:case 35672:return ER;case 35669:case 35673:return bR;case 5125:return TR;case 36294:return AR;case 36295:return RR;case 36296:return CR;case 35678:case 36198:case 36298:case 36306:case 35682:return wR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return DR;case 36289:case 36303:case 36311:case 36292:return LR}}function OR(t,e){t.uniform1fv(this.addr,e)}function PR(t,e){const n=Jr(e,this.size,2);t.uniform2fv(this.addr,n)}function IR(t,e){const n=Jr(e,this.size,3);t.uniform3fv(this.addr,n)}function FR(t,e){const n=Jr(e,this.size,4);t.uniform4fv(this.addr,n)}function zR(t,e){const n=Jr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function BR(t,e){const n=Jr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function HR(t,e){const n=Jr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function GR(t,e){t.uniform1iv(this.addr,e)}function VR(t,e){t.uniform2iv(this.addr,e)}function kR(t,e){t.uniform3iv(this.addr,e)}function jR(t,e){t.uniform4iv(this.addr,e)}function XR(t,e){t.uniform1uiv(this.addr,e)}function WR(t,e){t.uniform2uiv(this.addr,e)}function qR(t,e){t.uniform3uiv(this.addr,e)}function YR(t,e){t.uniform4uiv(this.addr,e)}function ZR(t,e,n){const i=this.cache,a=e.length,s=zu(n,a);an(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=Bu(OS):r=US;for(let l=0;l!==a;++l)n.setTexture2D(e[l]||r,s[l])}function KR(t,e,n){const i=this.cache,a=e.length,s=zu(n,a);an(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||FS,s[r])}function QR(t,e,n){const i=this.cache,a=e.length,s=zu(n,a);an(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Bu(PS):r=zS;for(let l=0;l!==a;++l)n.setTextureCube(e[l]||r,s[l])}function JR(t,e,n){const i=this.cache,a=e.length,s=zu(n,a);an(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||IS,s[r])}function $R(t){switch(t){case 5126:return OR;case 35664:return PR;case 35665:return IR;case 35666:return FR;case 35674:return zR;case 35675:return BR;case 35676:return HR;case 5124:case 35670:return GR;case 35667:case 35671:return VR;case 35668:case 35672:return kR;case 35669:case 35673:return jR;case 5125:return XR;case 36294:return WR;case 36295:return qR;case 36296:return YR;case 35678:case 36198:case 36298:case 36306:case 35682:return ZR;case 35679:case 36299:case 36307:return KR;case 35680:case 36300:case 36308:case 36293:return QR;case 36289:case 36303:case 36311:case 36292:return JR}}class e3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=UR(n.type)}}class t3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$R(n.type)}}class n3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const l=a[s];l.setValue(e,n[l.id],i)}}}const $f=/(\w+)(\])?(\[|\.)?/g;function N0(t,e){t.seq.push(e),t.map[e.id]=e}function i3(t,e,n){const i=t.name,a=i.length;for($f.lastIndex=0;;){const s=$f.exec(i),r=$f.lastIndex;let l=s[1];const o=s[2]==="]",u=s[3];if(o&&(l=l|0),u===void 0||u==="["&&r+2===a){N0(n,u===void 0?new e3(l,t,e):new t3(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new n3(l),N0(n,p)),n=p}}}class Nc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const l=e.getActiveUniform(n,r),o=e.getUniformLocation(n,l.name);i3(l,o,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const l=n[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function D0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const a3=37297;let s3=0;function r3(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${n[r]}`)}return i.join(`
`)}const L0=new We;function l3(t){ct._getMatrix(L0,ct.workingColorSpace,t);const e=`mat3( ${L0.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case uu:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function U0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const l=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+r3(t.getShaderSource(e),l)}else return s}function o3(t,e){const n=l3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const c3={[eS]:"Linear",[tS]:"Reinhard",[nS]:"Cineon",[iS]:"ACESFilmic",[sS]:"AgX",[rS]:"Neutral",[aS]:"Custom"};function u3(t,e){const n=c3[e];return n===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const oc=new Y;function f3(){ct.getLuminanceCoefficients(oc);const t=oc.x.toFixed(4),e=oc.y.toFixed(4),n=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function h3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function p3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:l}}return n}function xl(t){return t!==""}function O0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function P0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(t){return t.replace(m3,g3)}function g3(t,e){const n=et[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vh(n)}const v3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(t){return t.replace(v3,_3)}function _3(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function F0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const x3={[bc]:"SHADOWMAP_TYPE_PCF",[_l]:"SHADOWMAP_TYPE_VSM"};function S3(t){return x3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y3={[Ql]:"ENVMAP_MODE_REFRACTION"};function M3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":y3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const E3={[$x]:"ENVMAP_BLENDING_MULTIPLY",[ob]:"ENVMAP_BLENDING_MIX",[cb]:"ENVMAP_BLENDING_ADD"};function b3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":E3[t.combine]||"ENVMAP_BLENDING_NONE"}function T3(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,l=n.fragmentShader;const o=S3(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M3(n),p=b3(n),d=d3(n),m=h3(s),x=a.createProgram();let M,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(xl).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(xl).join(`
`),v.length>0&&(v+=`
`)):(M=[F0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),v=[F0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ua?"#define TONE_MAPPING":"",n.toneMapping!==ua?et.tonemapping_pars_fragment:"",n.toneMapping!==ua?u3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,o3("linearToOutputTexel",n.outputColorSpace),f3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xl).join(`
`)),r=Vh(r),r=O0(r,n),r=P0(r,n),l=Vh(l),l=O0(l,n),l=P0(l,n),r=I0(r),l=I0(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===Wg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+M+r,S=f+v+l,y=D0(a,a.VERTEX_SHADER,g),R=D0(a,a.FRAGMENT_SHADER,S);a.attachShader(x,y),a.attachShader(x,R),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(w){if(t.debug.checkShaderErrors){const D=a.getProgramInfoLog(x)||"",H=a.getShaderInfoLog(y)||"",K=a.getShaderInfoLog(R)||"",U=D.trim(),X=H.trim(),I=K.trim();let F=!0,j=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,R);else{const z=U0(a,y,"vertex"),q=U0(a,R,"fragment");xt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+z+`
`+q)}else U!==""?ke("WebGLProgram: Program Info Log:",U):(X===""||I==="")&&(j=!1);j&&(w.diagnostics={runnable:F,programLog:U,vertexShader:{log:X,prefix:M},fragmentShader:{log:I,prefix:v}})}a.deleteShader(y),a.deleteShader(R),_=new Nc(a,x),b=p3(a,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(x,a3)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=R,this}let A3=0;class R3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new C3(e),n.set(e,i)),i}}class C3{constructor(e){this.id=A3++,this.code=e,this.usedTimes=0}}function w3(t){return t===Cs||t===lu||t===ou}function N3(t,e,n,i,a,s){const r=new SS,l=new R3,o=new Set,u=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return o.add(_),_===0?"uv":`uv${_}`}function x(_,b,N,w,D,H){const K=w.fog,U=D.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||X,I),j=d[_.type];let z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ie=q!==void 0?q.length:0;let pe=0;U.morphAttributes.position!==void 0&&(pe=1),U.morphAttributes.normal!==void 0&&(pe=2),U.morphAttributes.color!==void 0&&(pe=3);let Oe,Z,W,ae;if(j){const Ee=Ni[j];Oe=Ee.vertexShader,Z=Ee.fragmentShader}else{Oe=_.vertexShader,Z=_.fragmentShader;const Ee=l.getVertexShaderStage(_),Ve=l.getFragmentShaderStage(_);l.update(_,Ee,Ve),W=Ee.id,ae=Ve.id}const me=t.getRenderTarget(),le=t.state.buffers.depth.getReversed(),re=D.isInstancedMesh===!0,ze=D.isBatchedMesh===!0,Ae=!!_.map,qe=!!_.matcap,Re=!!F,Ce=Re&&F.isPMREMTexture===!0,Pe=!!_.aoMap,Ge=!!_.lightMap,tt=!!_.bumpMap&&_.wireframe===!1,Xe=!!_.normalMap,ot=!!_.displacementMap,$e=!!_.emissiveMap,Ct=!!_.metalnessMap,dt=!!_.roughnessMap,wt=_.anisotropy>0,O=_.clearcoat>0,Mt=_.diffuseRoughness>0,nt=_.dispersion>0,pt=_.retroreflectivity>0,ve=_.iridescence>0,Bt=_.sheen>0,Fe=_.transmission>0,Be=wt&&!!_.anisotropyMap,C=O&&!!_.clearcoatMap,E=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,ce=Mt&&!!_.diffuseRoughnessMap,ne=ve&&!!_.iridescenceMap,ue=ve&&!!_.iridescenceThicknessMap,Se=Bt&&!!_.sheenColorMap,$=Bt&&!!_.sheenRoughnessMap,B=!!_.specularMap,_e=!!_.specularColorMap,L=!!_.specularIntensityMap,te=Fe&&!!_.transmissionMap,J=Fe&&!!_.thicknessMap,xe=!!_.gradientMap,he=!!_.alphaMap,ge=_.alphaTest>0,Le=!!_.alphaHash,Qe=!!_.extensions;let fe=ua;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(fe=t.toneMapping);const Ie=Ce?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ze={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:Z,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ze,batchingColor:ze&&D._colorsTexture!==null,instancing:re,instancingColor:re&&D.instanceColor!==null,instancingMorph:re&&D.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:qe,envMap:Re,envMapMode:Re&&F.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?Ie.length-1:null,envMapSize:Ce?Ie[0].width:null,aoMap:Pe,lightMap:Ge,bumpMap:tt,normalMap:Xe,displacementMap:ot,emissiveMap:$e,normalMapObjectSpace:Xe&&_.normalMapType===db,normalMapTangentSpace:Xe&&_.normalMapType===Xg,packedNormalMap:Xe&&_.normalMapType===Xg&&w3(_.normalMap.format),metalnessMap:Ct,roughnessMap:dt,anisotropy:wt,anisotropyMap:Be,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Mt,diffuseRoughnessMap:ce,dispersion:nt,retroreflection:pt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:Bt,sheenColorMap:Se,sheenRoughnessMap:$,specularMap:B,specularColorMap:_e,specularIntensityMap:L,transmission:Fe,transmissionMap:te,thicknessMap:J,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Ol&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:Le,combine:_.combine,mapUv:Ae&&m(_.map.channel),aoMapUv:Pe&&m(_.aoMap.channel),lightMapUv:Ge&&m(_.lightMap.channel),bumpMapUv:tt&&m(_.bumpMap.channel),normalMapUv:Xe&&m(_.normalMap.channel),displacementMapUv:ot&&m(_.displacementMap.channel),emissiveMapUv:$e&&m(_.emissiveMap.channel),metalnessMapUv:Ct&&m(_.metalnessMap.channel),roughnessMapUv:dt&&m(_.roughnessMap.channel),anisotropyMapUv:Be&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(_.sheenRoughnessMap.channel),specularMapUv:B&&m(_.specularMap.channel),specularColorMapUv:_e&&m(_.specularColorMap.channel),specularIntensityMapUv:L&&m(_.specularIntensityMap.channel),transmissionMapUv:te&&m(_.transmissionMap.channel),thicknessMapUv:J&&m(_.thicknessMap.channel),alphaMapUv:he&&m(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Xe||wt),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ae||he),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&Xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:$e&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===na,flipSided:_.side===zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=o.has(1),Ze.vertexUv2s=o.has(2),Ze.vertexUv3s=o.has(3),o.clear(),Ze}function M(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)b.push(N),b.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(v(b,_),f(b,_),b.push(t.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function f(_,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function g(_){const b=d[_.type];let N;if(b){const w=Ni[b];N=iT.clone(w.uniforms)}else N=_.uniforms;return N}function S(_,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new T3(t,b,_,a),u.push(N),h.set(b,N)),N}function y(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){l.remove(_)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:g,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:u,dispose:A}}function D3(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let l=t.get(r);return l===void 0&&(l={},t.set(r,l)),l}function i(r){t.delete(r)}function a(r,l,o){t.get(r)[l]=o}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function L3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function z0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function B0(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function l(d,m,x,M,v,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:x,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=x,g.materialVariant=r(d),g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function o(d,m,x,M,v,f,g){g.reversedDepth===!0&&(v=-v);const S=l(d,m,x,M,v,f);x.transmission>0?i.push(S):x.transparent===!0?a.push(S):n.push(S)}function u(d,m,x,M,v,f){const g=l(d,m,x,M,v,f);x.transmission>0?i.unshift(g):x.transparent===!0?a.unshift(g):n.unshift(g)}function h(d,m){n.length>1&&n.sort(d||L3),i.length>1&&i.sort(m||z0),a.length>1&&a.sort(m||z0)}function p(){for(let d=e,m=t.length;d<m;d++){const x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:o,unshift:u,finish:p,sort:h}}function U3(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new B0,t.set(i,[r])):a>=s.length?(r=new B0,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function O3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new gt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function P3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let I3=0;function F3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function z3(t){const e=new O3,n=P3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const a=new Y,s=new Vt,r=new Vt;function l(u){let h=0,p=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let m=0,x=0,M=0,v=0,f=0,g=0,S=0,y=0,R=0,A=0,_=0,b=0,N=0,w=0;u.sort(F3);for(let H=0,K=u.length;H<K;H++){const U=u[H],X=U.color,I=U.intensity,F=U.distance;let j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Cs?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=X.r*I,p+=X.g*I,d+=X.b*I;else if(U.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(U.sh.coefficients[z],I);w++}else if(U.isSunLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,ie=n.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=j;const pe=q.getViewportCount();for(let Oe=0;Oe<pe;Oe++)i.sunShadowMatrix[M+Oe]=q.getMatrix(Oe),i.sunShadowCascade[M+Oe]=q._cascadeData[Oe];M+=pe,x++}i.sun[m]=z,m++}else if(U.isDirectionalLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,ie=n.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.directionalShadow[v]=ie,i.directionalShadowMap[v]=j,i.directionalShadowMatrix[v]=U.shadow.matrix,R++}i.directional[v]=z,v++}else if(U.isSpotLight){const z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(X).multiplyScalar(I),z.distance=F,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,i.spot[g]=z;const q=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,q.updateMatrices(U),U.castShadow&&N++),i.spotLightMatrix[g]=q.matrix,U.castShadow){const ie=n.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.spotShadow[g]=ie,i.spotShadowMap[g]=j,_++}g++}else if(U.isRectAreaLight){const z=e.get(U);z.color.copy(X).multiplyScalar(I),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=z,S++}else if(U.isPointLight){const z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){const q=U.shadow,ie=n.get(U);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=j,i.pointShadowMatrix[f]=U.shadow.matrix,A++}i.point[f]=z,f++}else if(U.isHemisphereLight){const z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(I),z.groundColor.copy(U.groundColor).multiplyScalar(I),i.hemi[y]=z,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;const D=i.hash;(D.sunLength!==m||D.directionalLength!==v||D.pointLength!==f||D.spotLength!==g||D.rectAreaLength!==S||D.hemiLength!==y||D.numSunShadows!==x||D.numDirectionalShadows!==R||D.numPointShadows!==A||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==w)&&(i.sun.length=m,i.directional.length=v,i.spot.length=g,i.rectArea.length=S,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=w,D.sunLength=m,D.directionalLength=v,D.pointLength=f,D.spotLength=g,D.rectAreaLength=S,D.hemiLength=y,D.numSunShadows=x,D.numDirectionalShadows=R,D.numPointShadows=A,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=w,i.version=I3++)}function o(u,h){let p=0,d=0,m=0,x=0,M=0,v=0;const f=h.matrixWorldInverse;for(let g=0,S=u.length;g<S;g++){const y=u[g];if(y.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),p++}else if(y.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),d++}else if(y.isSpotLight){const R=i.spot[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),x++}else if(y.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const R=i.point[m];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){const R=i.hemi[v];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),v++}}}return{setup:l,setupView:o,state:i}}function H0(t){const e=new z3(t),n=[],i=[],a=[];function s(p){h.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function l(p){i.push(p)}function o(){e.setup(n),a.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:o,setupLightsView:u,pushLight:r,pushShadow:l}}function B3(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let l;return r===void 0?(l=new H0(t),e.set(a,[l])):s>=r.length?(l=new H0(t),r.push(l)):l=r[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const H3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G3=`uniform sampler2D shadow_pass;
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
}`,V3=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],k3=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],G0=new Vt,dl=new Y,ed=new Y;function j3(t,e,n){let i=new hu;const a=new ht,s=new ht,r=new Gt,l=new rT,o=new lT,u={},h=n.maxTextureSize,p={[Rs]:zn,[zn]:Rs,[na]:na},d=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:H3,fragmentShader:G3}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ei;x.setAttribute("position",new Ka(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ns(x,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let f=this.type;this.render=function(A,_,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===XE&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bc);const N=t.getRenderTarget(),w=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),H=t.state;H.setBlending(Tr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const K=f!==this.type;K&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(X=>X.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,X=A.length;U<X;U++){const I=A[U],F=I.shadow;if(F===void 0){ke("WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);const j=F.getFrameExtents();a.multiply(j),s.copy(F.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/j.x),a.x=s.x*j.x,F.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/j.y),a.y=s.y*j.y,F.mapSize.y=s.y));const z=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||K===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===_l){if(I.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Fi(a.x,a.y,{format:Cs,type:Bi,minFilter:In,magFilter:In,generateMipmaps:!1}),F.map.texture.name=I.name+".shadowMap",F.map.depthTexture=new Hr(a.x,a.y,Oi),F.map.depthTexture.name=I.name+".shadowMapDepth",F.map.depthTexture.format=ts,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=gn,F.map.depthTexture.magFilter=gn}else I.isPointLight?(F.map=new sm(a.x),F.map.depthTexture=new TS(a.x,zi)):(F.map=new Fi(a.x,a.y),F.map.depthTexture=new Hr(a.x,a.y,zi)),F.map.depthTexture.name=I.name+".shadowMap",F.map.depthTexture.format=ts,this.type===bc?(F.map.depthTexture.compareFunction=z?gS:mS,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=gn,F.map.depthTexture.magFilter=gn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==a.x||F.map.height!==a.y)&&F.map.setSize(a.x,a.y);const q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();I.isPointLight!==!0&&F.updateMatrices(I,b);const ie=F.camera.layers.mask&4294967294?F.camera.layers:b.layers;for(let pe=0;pe<q;pe++){const Oe=F.getCamera(pe);if(I.isPointLight){const Z=F.camera,W=F.matrix,ae=I.distance||Z.far;ae!==Z.far&&(Z.far=ae,Z.updateProjectionMatrix()),dl.setFromMatrixPosition(I.matrixWorld),Z.position.copy(dl),ed.copy(Z.position),ed.add(V3[pe]),Z.up.copy(k3[pe]),Z.lookAt(ed),Z.updateMatrixWorld(),W.makeTranslation(-dl.x,-dl.y,-dl.z),G0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(G0,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(F.map),t.clear());const Z=F.getViewport(pe);r.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),H.viewport(r)}i=F.getFrustum(pe),y(_,b,Oe,I,ie,this.type)}F.isPointLightShadow!==!0&&this.type===_l&&g(F,b),F.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(N,w,D)};function g(A,_){const b=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new Fi(a.x,a.y,{format:Cs,type:Bi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(_,null,b,d,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(_,null,b,m,M,null)}function S(A,_,b,N){let w=null;const D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?o:l,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const H=w.uuid,K=_.uuid;let U=u[H];U===void 0&&(U={},u[H]=U);let X=U[K];X===void 0&&(X=w.clone(),U[K]=X,_.addEventListener("dispose",R)),w=X}if(w.visible=_.visible,w.wireframe=_.wireframe,N===_l?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:p[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=t.properties.get(w);H.light=b}return w}function y(A,_,b,N,w,D){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===_l)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const U=e.update(A),X=A.material;if(Array.isArray(X)){const I=U.groups;for(let F=0,j=I.length;F<j;F++){const z=I[F],q=X[z.materialIndex];if(q&&q.visible){const ie=S(A,q,N,D);A.onBeforeShadow(t,A,_,b,U,ie,z),t.renderBufferDirect(b,null,U,ie,A,z),A.onAfterShadow(t,A,_,b,U,ie,z)}}}else if(X.visible){const I=S(A,X,N,D);A.onBeforeShadow(t,A,_,b,U,I,null),t.renderBufferDirect(b,null,U,I,A,null),A.onAfterShadow(t,A,_,b,U,I,null)}}const K=A.children;for(let U=0,X=K.length;U<X;U++)y(K[U],_,b,N,w,D)}function R(A){A.target.removeEventListener("dispose",R);for(const b in u){const N=u[b],w=A.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function X3(t,e){function n(){let L=!1;const te=new Gt;let J=null;const xe=new Gt(0,0,0,0);return{setMask:function(he){J!==he&&!L&&(t.colorMask(he,he,he,he),J=he)},setLocked:function(he){L=he},setClear:function(he,ge,Le,Qe,fe){fe===!0&&(he*=Qe,ge*=Qe,Le*=Qe),te.set(he,ge,Le,Qe),xe.equals(te)===!1&&(t.clearColor(he,ge,Le,Qe),xe.copy(te))},reset:function(){L=!1,J=null,xe.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,J=null,xe=null,he=null;return{setReversed:function(ge){if(te!==ge){const Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=ge;const Qe=he;he=null,this.setClear(Qe)}},getReversed:function(){return te},setTest:function(ge){ge?le(t.DEPTH_TEST):re(t.DEPTH_TEST)},setMask:function(ge){J!==ge&&!L&&(t.depthMask(ge),J=ge)},setFunc:function(ge){if(te&&(ge=Eb[ge]),xe!==ge){switch(ge){case eh:t.depthFunc(t.NEVER);break;case th:t.depthFunc(t.ALWAYS);break;case nh:t.depthFunc(t.LESS);break;case Kl:t.depthFunc(t.LEQUAL);break;case ih:t.depthFunc(t.EQUAL);break;case ah:t.depthFunc(t.GEQUAL);break;case sh:t.depthFunc(t.GREATER);break;case rh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}xe=ge}},setLocked:function(ge){L=ge},setClear:function(ge){he!==ge&&(he=ge,te&&(ge=1-ge),t.clearDepth(ge))},reset:function(){L=!1,J=null,xe=null,he=null,te=!1}}}function a(){let L=!1,te=null,J=null,xe=null,he=null,ge=null,Le=null,Qe=null,fe=null;return{setTest:function(Ie){L||(Ie?le(t.STENCIL_TEST):re(t.STENCIL_TEST))},setMask:function(Ie){te!==Ie&&!L&&(t.stencilMask(Ie),te=Ie)},setFunc:function(Ie,Ze,Ee){(J!==Ie||xe!==Ze||he!==Ee)&&(t.stencilFunc(Ie,Ze,Ee),J=Ie,xe=Ze,he=Ee)},setOp:function(Ie,Ze,Ee){(ge!==Ie||Le!==Ze||Qe!==Ee)&&(t.stencilOp(Ie,Ze,Ee),ge=Ie,Le=Ze,Qe=Ee)},setLocked:function(Ie){L=Ie},setClear:function(Ie){fe!==Ie&&(t.clearStencil(Ie),fe=Ie)},reset:function(){L=!1,te=null,J=null,xe=null,he=null,ge=null,Le=null,Qe=null,fe=null}}}const s=new n,r=new i,l=new a;let o={};const u=new WeakMap;let h={},p={},d={},m=new WeakMap,x=[],M=null,v=!1,f=null,g=null,S=null,y=null,R=null,A=null,_=null,b=new gt(0,0,0),N=0,w=!1,D=null,H=null,K=null,U=null,X=null;const I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=j>=2);let q=null,ie={};const pe=t.getParameter(t.SCISSOR_BOX),Oe=t.getParameter(t.VIEWPORT),Z=new Gt().fromArray(pe),W=new Gt().fromArray(Oe);function ae(L,te,J,xe){const he=new Uint8Array(4),ge=t.createTexture();t.bindTexture(L,ge),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Le=0;Le<J;Le++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,xe,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(te+Le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return ge}const me={};me[t.TEXTURE_2D]=ae(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),l.setClear(0),le(t.DEPTH_TEST),r.setFunc(Kl),tt(!1),Xe(Gg),le(t.CULL_FACE),Pe(Tr);function le(L){h[L]!==!0&&(t.enable(L),h[L]=!0)}function re(L){h[L]!==!1&&(t.disable(L),h[L]=!1)}function ze(L,te){return d[L]!==te?(t.bindFramebuffer(L,te),d[L]=te,L===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=te),L===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=te),!0):!1}function Ae(L,te){let J=x,xe=!1;if(L){J=m.get(te),J===void 0&&(J=[],m.set(te,J));const he=L.textures;if(J.length!==he.length||J[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Le=he.length;ge<Le;ge++)J[ge]=t.COLOR_ATTACHMENT0+ge;J.length=he.length,xe=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,xe=!0);xe&&t.drawBuffers(J)}function qe(L){return M!==L?(t.useProgram(L),M=L,!0):!1}const Re={[ms]:t.FUNC_ADD,[WE]:t.FUNC_SUBTRACT,[qE]:t.FUNC_REVERSE_SUBTRACT};Re[YE]=t.MIN,Re[ZE]=t.MAX;const Ce={[KE]:t.ZERO,[$d]:t.ONE,[QE]:t.SRC_COLOR,[qp]:t.SRC_ALPHA,[ib]:t.SRC_ALPHA_SATURATE,[tb]:t.DST_COLOR,[$E]:t.DST_ALPHA,[JE]:t.ONE_MINUS_SRC_COLOR,[ru]:t.ONE_MINUS_SRC_ALPHA,[nb]:t.ONE_MINUS_DST_COLOR,[eb]:t.ONE_MINUS_DST_ALPHA,[ab]:t.CONSTANT_COLOR,[sb]:t.ONE_MINUS_CONSTANT_COLOR,[rb]:t.CONSTANT_ALPHA,[lb]:t.ONE_MINUS_CONSTANT_ALPHA};function Pe(L,te,J,xe,he,ge,Le,Qe,fe,Ie){if(L===Tr){v===!0&&(re(t.BLEND),v=!1);return}if(v===!1&&(le(t.BLEND),v=!0),L!==Jx){if(L!==f||Ie!==w){if((g!==ms||R!==ms)&&(t.blendEquation(t.FUNC_ADD),g=ms,R=ms),Ie)switch(L){case Ol:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vg:t.blendFunc(t.ONE,t.ONE);break;case kg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case jg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ol:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case kg:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jg:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",L);break}S=null,y=null,A=null,_=null,b.set(0,0,0),N=0,f=L,w=Ie}return}he=he||te,ge=ge||J,Le=Le||xe,(te!==g||he!==R)&&(t.blendEquationSeparate(Re[te],Re[he]),g=te,R=he),(J!==S||xe!==y||ge!==A||Le!==_)&&(t.blendFuncSeparate(Ce[J],Ce[xe],Ce[ge],Ce[Le]),S=J,y=xe,A=ge,_=Le),(Qe.equals(b)===!1||fe!==N)&&(t.blendColor(Qe.r,Qe.g,Qe.b,fe),b.copy(Qe),N=fe),f=L,w=!1}function Ge(L,te){L.side===na?re(t.CULL_FACE):le(t.CULL_FACE);let J=L.side===zn;te&&(J=!J),tt(J),L.blending===Ol&&L.transparent===!1?Pe(Tr):Pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const xe=L.stencilWrite;l.setTest(xe),xe&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function tt(L){D!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),D=L)}function Xe(L){L!==kE?(le(t.CULL_FACE),L!==H&&(L===Gg?t.cullFace(t.BACK):L===jE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):re(t.CULL_FACE),H=L}function ot(L){L!==K&&(F&&t.lineWidth(L),K=L)}function $e(L,te,J){L?(le(t.POLYGON_OFFSET_FILL),(U!==te||X!==J)&&(U=te,X=J,r.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):re(t.POLYGON_OFFSET_FILL)}function Ct(L){L?le(t.SCISSOR_TEST):re(t.SCISSOR_TEST)}function dt(L){L===void 0&&(L=t.TEXTURE0+I-1),q!==L&&(t.activeTexture(L),q=L)}function wt(L,te,J){J===void 0&&(q===null?J=t.TEXTURE0+I-1:J=q);let xe=ie[J];xe===void 0&&(xe={type:void 0,texture:void 0},ie[J]=xe),(xe.type!==L||xe.texture!==te)&&(q!==J&&(t.activeTexture(J),q=J),t.bindTexture(L,te||me[L]),xe.type=L,xe.texture=te)}function O(){const L=ie[q];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(L){xt("WebGLState:",L)}}function nt(){try{t.compressedTexImage3D(...arguments)}catch(L){xt("WebGLState:",L)}}function pt(){try{t.texSubImage2D(...arguments)}catch(L){xt("WebGLState:",L)}}function ve(){try{t.texSubImage3D(...arguments)}catch(L){xt("WebGLState:",L)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(L){xt("WebGLState:",L)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(L){xt("WebGLState:",L)}}function Be(){try{t.texStorage2D(...arguments)}catch(L){xt("WebGLState:",L)}}function C(){try{t.texStorage3D(...arguments)}catch(L){xt("WebGLState:",L)}}function E(){try{t.texImage2D(...arguments)}catch(L){xt("WebGLState:",L)}}function G(){try{t.texImage3D(...arguments)}catch(L){xt("WebGLState:",L)}}function ce(L){return p[L]!==void 0?p[L]:t.getParameter(L)}function ne(L,te){p[L]!==te&&(t.pixelStorei(L,te),p[L]=te)}function ue(L){Z.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function Se(L){W.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),W.copy(L))}function $(L,te){let J=u.get(te);J===void 0&&(J=new WeakMap,u.set(te,J));let xe=J.get(L);xe===void 0&&(xe=t.getUniformBlockIndex(te,L.name),t.uniformBlockBinding(te,xe,xe),J.set(L,xe))}function B(L,te,J){const he=u.get(te).get(L);o[he]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,J),o[he]=J)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,ie={},d={},o={},m=new WeakMap,x=[],M=null,v=!1,f=null,g=null,S=null,y=null,R=null,A=null,_=null,b=new gt(0,0,0),N=0,w=!1,D=null,H=null,K=null,U=null,X=null,Z.set(0,0,t.canvas.width,t.canvas.height),W.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),l.reset()}return{buffers:{color:s,depth:r,stencil:l},enable:le,disable:re,bindFramebuffer:ze,drawBuffers:Ae,useProgram:qe,setBlending:Pe,setMaterial:Ge,setFlipSided:tt,setCullFace:Xe,setLineWidth:ot,setPolygonOffset:$e,setScissorTest:Ct,activeTexture:dt,bindTexture:wt,unbindTexture:O,compressedTexImage2D:Mt,compressedTexImage3D:nt,texImage2D:E,texImage3D:G,pixelStorei:ne,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:B,texStorage2D:Be,texStorage3D:C,texSubImage2D:pt,texSubImage3D:ve,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Fe,scissor:ue,viewport:Se,reset:_e}}function W3(t,e,n,i,a,s,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ht,h=new WeakMap,p=new Set;let d;const m=new WeakMap,x=new Set,M=new FinalizationRegistry(C=>x.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return v?new OffscreenCanvas(C,E):du("canvas")}function g(C,E,G){let ce=1;const ne=Be(C);if((ne.width>G||ne.height>G)&&(ce=G/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ue=Math.floor(ce*ne.width),Se=Math.floor(ce*ne.height);d===void 0&&(d=f(ue,Se));const $=E?f(ue,Se):d;return $.width=ue,$.height=Se,$.getContext("2d").drawImage(C,0,0,ue,Se),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+Se+")."),$}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){t.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,E,G,ce,ne,ue=!1){if(C!==null){if(t[C]!==void 0)return t[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===t.RED&&(G===t.FLOAT&&($=t.R32F),G===t.HALF_FLOAT&&($=t.R16F),G===t.UNSIGNED_BYTE&&($=t.R8),G===t.UNSIGNED_SHORT&&Se&&($=Se.R16_EXT),G===t.SHORT&&Se&&($=Se.R16_SNORM_EXT)),E===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&($=t.R8UI),G===t.UNSIGNED_SHORT&&($=t.R16UI),G===t.UNSIGNED_INT&&($=t.R32UI),G===t.BYTE&&($=t.R8I),G===t.SHORT&&($=t.R16I),G===t.INT&&($=t.R32I)),E===t.RG&&(G===t.FLOAT&&($=t.RG32F),G===t.HALF_FLOAT&&($=t.RG16F),G===t.UNSIGNED_BYTE&&($=t.RG8),G===t.UNSIGNED_SHORT&&Se&&($=Se.RG16_EXT),G===t.SHORT&&Se&&($=Se.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&($=t.RG8UI),G===t.UNSIGNED_SHORT&&($=t.RG16UI),G===t.UNSIGNED_INT&&($=t.RG32UI),G===t.BYTE&&($=t.RG8I),G===t.SHORT&&($=t.RG16I),G===t.INT&&($=t.RG32I)),E===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&($=t.RGB8UI),G===t.UNSIGNED_SHORT&&($=t.RGB16UI),G===t.UNSIGNED_INT&&($=t.RGB32UI),G===t.BYTE&&($=t.RGB8I),G===t.SHORT&&($=t.RGB16I),G===t.INT&&($=t.RGB32I)),E===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&($=t.RGBA8UI),G===t.UNSIGNED_SHORT&&($=t.RGBA16UI),G===t.UNSIGNED_INT&&($=t.RGBA32UI),G===t.BYTE&&($=t.RGBA8I),G===t.SHORT&&($=t.RGBA16I),G===t.INT&&($=t.RGBA32I)),E===t.RGB&&(G===t.UNSIGNED_SHORT&&Se&&($=Se.RGB16_EXT),G===t.SHORT&&Se&&($=Se.RGB16_SNORM_EXT),G===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),E===t.RGBA){const B=ue?uu:ct.getTransfer(ne);G===t.FLOAT&&($=t.RGBA32F),G===t.HALF_FLOAT&&($=t.RGBA16F),G===t.UNSIGNED_BYTE&&($=B===Et?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT&&Se&&($=Se.RGBA16_EXT),G===t.SHORT&&Se&&($=Se.RGBA16_SNORM_EXT),G===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(C,E){let G;return C?E===null||E===zi||E===Br?G=t.DEPTH24_STENCIL8:E===Oi?G=t.DEPTH32F_STENCIL8:E===Jl&&(G=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zi||E===Br?G=t.DEPTH_COMPONENT24:E===Oi?G=t.DEPTH_COMPONENT32F:E===Jl&&(G=t.DEPTH_COMPONENT16),G}function b(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){const E=new WeakRef(C);i.get(C).__ref=E,x.add(E),M.register(C,E,E)}function w(C){const E=i.get(C).__ref;E!==void 0&&(x.delete(E),M.unregister(E))}function D(C){K(C.target)}function H(C){U(C.target)}function K(C){C.removeEventListener("dispose",D),w(C),I(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function U(C){C.removeEventListener("dispose",H),w(C),j(C)}function X(){for(const C of x){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):K(E))}x.clear(),p.clear()}function I(C){const E=i.get(C);if(E.__webglInit===void 0)return;const G=C.source,ce=m.get(G);if(ce){const ne=ce[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&F(C),Object.keys(ce).length===0&&m.delete(G)}i.remove(C)}function F(C){const E=i.get(C);t.deleteTexture(E.__webglTexture);const G=C.source,ce=m.get(G);delete ce[E.__cacheKey],r.memory.textures--}function j(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&K(G),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let ue=0;ue<E.__webglFramebuffer[ne].length;ue++)t.deleteFramebuffer(E.__webglFramebuffer[ne][ue]);else t.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)t.deleteFramebuffer(E.__webglFramebuffer[ne]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ce=C.textures;for(let ne=0,ue=ce.length;ne<ue;ne++){const Se=i.get(ce[ne]);Se.__webglTexture&&(t.deleteTexture(Se.__webglTexture),r.memory.textures--),i.remove(ce[ne])}i.remove(C)}let z=0;function q(){z=0}function ie(){return z}function pe(C){z=C}function Oe(){const C=z;return C>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),z+=1,C}function Z(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function W(C,E){const G=i.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const ce=C.image;if(ce===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+E)}function ae(C,E){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ge(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+E)}function me(C,E){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ge(G,C,E);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+E)}function le(C,E){const G=i.get(C);if(C.version>0&&G.__version!==C.version){tt(G,C,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+E)}const re={[lh]:t.REPEAT,[ra]:t.CLAMP_TO_EDGE,[oh]:t.MIRRORED_REPEAT},ze={[gn]:t.NEAREST,[ub]:t.NEAREST_MIPMAP_NEAREST,[Io]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[Cf]:t.LINEAR_MIPMAP_NEAREST,[Ba]:t.LINEAR_MIPMAP_LINEAR},Ae={[pb]:t.NEVER,[vS]:t.ALWAYS,[mb]:t.LESS,[mS]:t.LEQUAL,[gb]:t.EQUAL,[gS]:t.GEQUAL,[vb]:t.GREATER,[_b]:t.NOTEQUAL};function qe(C,E){if(E.type===Oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===Cf||E.magFilter===Io||E.magFilter===Ba||E.minFilter===In||E.minFilter===Cf||E.minFilter===Io||E.minFilter===Ba)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,re[E.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,re[E.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,re[E.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,ze[E.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,ze[E.minFilter]),E.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==Io&&E.minFilter!==Ba||E.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Re(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",D),N(E));const ce=E.source;let ne=m.get(ce);ne===void 0&&(ne={},m.set(ce,ne));const ue=Z(E);if(ue!==C.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ne[ue].usedTimes++;const Se=ne[C.__cacheKey];Se!==void 0&&(ne[C.__cacheKey].usedTimes--,Se.usedTimes===0&&F(E)),C.__cacheKey=ue,C.__webglTexture=ne[ue].texture}return G}function Ce(C,E,G){return Math.floor(Math.floor(C/G)/E)}function Pe(C,E,G,ce){const ue=C.updateRanges;if(ue.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,G,ce,E.data);else{ue.sort((L,te)=>L.start-te.start);let Se=0;for(let L=1;L<ue.length;L++){const te=ue[Se],J=ue[L],xe=te.start+te.count,he=Ce(J.start,E.width,4),ge=Ce(te.start,E.width,4);J.start<=xe+1&&he===ge&&Ce(J.start+J.count-1,E.width,4)===he?te.count=Math.max(te.count,J.start+J.count-te.start):(++Se,ue[Se]=J)}ue.length=Se+1;const $=n.getParameter(t.UNPACK_ROW_LENGTH),B=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let L=0,te=ue.length;L<te;L++){const J=ue[L],xe=Math.floor(J.start/4),he=Math.ceil(J.count/4),ge=xe%E.width,Le=Math.floor(xe/E.width),Qe=he,fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(t.UNPACK_SKIP_ROWS,Le),n.texSubImage2D(t.TEXTURE_2D,0,ge,Le,Qe,fe,G,ce,E.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,B),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function Ge(C,E,G){let ce=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=t.TEXTURE_3D);const ne=Re(C,E),ue=E.source;n.bindTexture(ce,C.__webglTexture,t.TEXTURE0+G);const Se=i.get(ue);if(ue.version!==Se.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const fe=ct.getPrimaries(ct.workingColorSpace),Ie=E.colorSpace===Ua?null:ct.getPrimaries(E.colorSpace),Ze=E.colorSpace===Ua||fe===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let B=g(E.image,!1,a.maxTextureSize);B=Fe(E,B);const _e=s.convert(E.format,E.colorSpace),L=s.convert(E.type);let te=A(E.internalFormat,_e,L,E.normalized,E.colorSpace,E.isVideoTexture);qe(ce,E);let J;const xe=E.mipmaps,he=E.isVideoTexture!==!0,ge=Se.__version===void 0||ne===!0,Le=ue.dataReady,Qe=b(E,B);if(E.isDepthTexture)te=_(E.format===Ha,E.type),ge&&(he?n.texStorage2D(t.TEXTURE_2D,1,te,B.width,B.height):n.texImage2D(t.TEXTURE_2D,0,te,B.width,B.height,0,_e,L,null));else if(E.isDataTexture)if(xe.length>0){he&&ge&&n.texStorage2D(t.TEXTURE_2D,Qe,te,xe[0].width,xe[0].height);for(let fe=0,Ie=xe.length;fe<Ie;fe++)J=xe[fe],he?Le&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,J.width,J.height,_e,L,J.data):n.texImage2D(t.TEXTURE_2D,fe,te,J.width,J.height,0,_e,L,J.data);E.generateMipmaps=!1}else he?(ge&&n.texStorage2D(t.TEXTURE_2D,Qe,te,B.width,B.height),Le&&Pe(E,B,_e,L)):n.texImage2D(t.TEXTURE_2D,0,te,B.width,B.height,0,_e,L,B.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Qe,te,xe[0].width,xe[0].height,B.depth);for(let fe=0,Ie=xe.length;fe<Ie;fe++)if(J=xe[fe],E.format!==Pi)if(_e!==null)if(he){if(Le)if(E.layerUpdates.size>0){const Ze=S0(J.width,J.height,E.format,E.type);for(const Ee of E.layerUpdates){const Ve=J.data.subarray(Ee*Ze/J.data.BYTES_PER_ELEMENT,(Ee+1)*Ze/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,Ee,J.width,J.height,1,_e,Ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,B.depth,_e,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,te,J.width,J.height,B.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,B.depth,_e,L,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,te,J.width,J.height,B.depth,0,_e,L,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&ge&&n.texStorage2D(t.TEXTURE_2D,Qe,te,xe[0].width,xe[0].height);for(let fe=0,Ie=xe.length;fe<Ie;fe++)J=xe[fe],E.format!==Pi?_e!==null?he?Le&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,J.width,J.height,_e,J.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,te,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,J.width,J.height,_e,L,J.data):n.texImage2D(t.TEXTURE_2D,fe,te,J.width,J.height,0,_e,L,J.data)}else if(E.isDataArrayTexture)if(he){if(ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Qe,te,B.width,B.height,B.depth),Le)if(E.layerUpdates.size>0){const fe=S0(B.width,B.height,E.format,E.type);for(const Ie of E.layerUpdates){const Ze=B.data.subarray(Ie*fe/B.data.BYTES_PER_ELEMENT,(Ie+1)*fe/B.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ie,B.width,B.height,1,_e,L,Ze)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,_e,L,B.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,B.width,B.height,B.depth,0,_e,L,B.data);else if(E.isData3DTexture)he?(ge&&n.texStorage3D(t.TEXTURE_3D,Qe,te,B.width,B.height,B.depth),Le&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,_e,L,B.data)):n.texImage3D(t.TEXTURE_3D,0,te,B.width,B.height,B.depth,0,_e,L,B.data);else if(E.isFramebufferTexture){if(ge)if(he)n.texStorage2D(t.TEXTURE_2D,Qe,te,B.width,B.height);else{let fe=B.width,Ie=B.height;for(let Ze=0;Ze<Qe;Ze++)n.texImage2D(t.TEXTURE_2D,Ze,te,fe,Ie,0,_e,L,null),fe>>=1,Ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const fe=t.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),B.parentNode!==fe){fe.appendChild(B),p.add(E),fe.onpaint=Ie=>{const Ze=Ie.changedElements;for(const Ee of p)Ze.includes(Ee.image)&&(Ee.needsUpdate=!0)},fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,B);else{const Ze=t.RGBA,Ee=t.RGBA,Ve=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ze,Ee,Ve,B)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&ge){const fe=Be(xe[0]);n.texStorage2D(t.TEXTURE_2D,Qe,te,fe.width,fe.height)}for(let fe=0,Ie=xe.length;fe<Ie;fe++)J=xe[fe],he?Le&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,_e,L,J):n.texImage2D(t.TEXTURE_2D,fe,te,_e,L,J);E.generateMipmaps=!1}else if(he){if(ge){const fe=Be(B);n.texStorage2D(t.TEXTURE_2D,Qe,te,fe.width,fe.height)}Le&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,L,B)}else n.texImage2D(t.TEXTURE_2D,0,te,_e,L,B);S(E)&&E.mipmapsAutoUpdate===!0&&y(ce),Se.__version=ue.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function tt(C,E,G){if(E.image.length!==6)return;const ce=Re(C,E),ne=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+G);const ue=i.get(ne);if(ne.version!==ue.__version||ce===!0){n.activeTexture(t.TEXTURE0+G);const Se=ct.getPrimaries(ct.workingColorSpace),$=E.colorSpace===Ua?null:ct.getPrimaries(E.colorSpace),B=E.colorSpace===Ua||Se===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!_e&&!L?te[Ee]=g(E.image[Ee],!0,a.maxCubemapSize):te[Ee]=L?E.image[Ee].image:E.image[Ee],te[Ee]=Fe(E,te[Ee]);const J=te[0],xe=s.convert(E.format,E.colorSpace),he=s.convert(E.type);let ge=A(E.internalFormat,xe,he,E.normalized,E.colorSpace);const Le=E.isVideoTexture!==!0,Qe=ue.__version===void 0||ce===!0,fe=ne.dataReady;let Ie=b(E,J);qe(t.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(ge=_(E.format===Ha,E.type),Qe)if(Le)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,J.width,J.height,0,xe,he,null)}else if(_e){Le&&Qe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,ge,J.width,J.height);for(let Ee=0;Ee<6;Ee++){Ze=te[Ee].mipmaps;for(let Ve=0;Ve<Ze.length;Ve++){const Yt=Ze[Ve];E.format!==Pi?xe!==null?Le?fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve,0,0,Yt.width,Yt.height,xe,Yt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve,ge,Yt.width,Yt.height,0,Yt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve,0,0,Yt.width,Yt.height,xe,he,Yt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve,ge,Yt.width,Yt.height,0,xe,he,Yt.data)}}}else{if(Ze=E.mipmaps,Le&&Qe){Ze.length>0&&Ie++;const Ee=Be(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,ge,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(L){Le?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,xe,he,te[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,te[Ee].width,te[Ee].height,0,xe,he,te[Ee].data);for(let Ve=0;Ve<Ze.length;Ve++){const hi=Ze[Ve].image[Ee].image;Le?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve+1,0,0,hi.width,hi.height,xe,he,hi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve+1,ge,hi.width,hi.height,0,xe,he,hi.data)}}else{Le?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,he,te[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,xe,he,te[Ee]);for(let Ve=0;Ve<Ze.length;Ve++){const Yt=Ze[Ve];Le?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve+1,0,0,xe,he,Yt.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ve+1,ge,xe,he,Yt.image[Ee])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),ue.__version=ne.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Xe(C,E,G,ce,ne,ue){const Se=s.convert(G.format,G.colorSpace),$=s.convert(G.type),B=A(G.internalFormat,Se,$,G.normalized,G.colorSpace),_e=i.get(E),L=i.get(G);if(L.__renderTarget=E,!_e.__hasExternalTextures){const te=Math.max(1,E.width>>ue),J=Math.max(1,E.height>>ue);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,ue,B,te,J,E.depth,0,Se,$,null):n.texImage2D(ne,ue,B,te,J,0,Se,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ve(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,ne,L.__webglTexture,0,pt(E)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,ne,L.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(C,E,G){if(t.bindRenderbuffer(t.RENDERBUFFER,C),E.depthBuffer){const ce=E.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,ue=_(E.stencilBuffer,ne),Se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(E),ue,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(E),ue,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ue,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,C)}else{const ce=E.textures;for(let ne=0;ne<ce.length;ne++){const ue=ce[ne],Se=s.convert(ue.format,ue.colorSpace),$=s.convert(ue.type),B=A(ue.internalFormat,Se,$,ue.normalized,ue.colorSpace);ve(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(E),B,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(E),B,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,B,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function $e(C,E,G){const ce=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(E.depthTexture);ne.__renderTarget=E;const ue=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),ce?le(E.depthTexture,0):W(E.depthTexture,0);const Se=ne.__webglTexture,$=pt(E),B=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,_e=E.depthTexture.format===Ha?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===ts)ve(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,B,Se,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,_e,B,Se,0);else if(E.depthTexture.format===Ha)ve(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,B,Se,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,_e,B,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(C){const E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ce=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=ce}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)$e(E.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?$e(E.__webglFramebuffer[0],C,0):$e(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=t.createRenderbuffer(),ot(E.__webglDepthbuffer[ce],C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),ot(E.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ue)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function dt(C,E,G){const ce=i.get(C);E!==void 0&&Xe(ce.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&Ct(C)}function wt(C){const E=C.texture,G=i.get(C),ce=i.get(E);C.addEventListener("dispose",H),N(C);const ne=C.textures,ue=C.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=E.version,r.memory.textures++),ue){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let B=0;B<E.mipmaps.length;B++)G.__webglFramebuffer[$][B]=t.createFramebuffer()}else G.__webglFramebuffer[$]=t.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[$]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Se)for(let $=0,B=ne.length;$<B;$++){const _e=i.get(ne[$]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),r.memory.textures++)}if(C.samples>0&&ve(C)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){const B=ne[$];G.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const _e=s.convert(B.format,B.colorSpace),L=s.convert(B.type),te=A(B.internalFormat,_e,L,B.normalized,B.colorSpace,C.isXRRenderTarget===!0),J=pt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,G.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),qe(t.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)Xe(G.__webglFramebuffer[$][B],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,B);else Xe(G.__webglFramebuffer[$],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(E)?y(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(Se){for(let $=0,B=ne.length;$<B;$++){const _e=ne[$],L=i.get(_e);let te=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,L.__webglTexture),qe(te,_e),Xe(G.__webglFramebuffer,C,_e,t.COLOR_ATTACHMENT0+$,te,0),S(_e)&&y(te)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,ce.__webglTexture),qe($,E),E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)Xe(G.__webglFramebuffer[B],C,E,t.COLOR_ATTACHMENT0,$,B);else Xe(G.__webglFramebuffer,C,E,t.COLOR_ATTACHMENT0,$,0);S(E)?y($):E.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Ct(C)}function O(C){const E=C.textures;for(let G=0,ce=E.length;G<ce;G++){const ne=E[G];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ue=R(C),Se=i.get(ne).__webglTexture;n.bindTexture(ue,Se),y(ue),n.unbindTexture()}}}const Mt=[];function nt(C){if(C.samples>0){if(ve(C)===!1){const E=C.textures,G=C.width,ce=C.height;let ne=t.COLOR_BUFFER_BIT;const ue=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(C),$=E.length>1;if($)for(let _e=0;_e<E.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const L=i.get(E[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,L,0)}t.blitFramebuffer(0,0,G,ce,0,0,G,ce,ne,t.NEAREST),o===!0&&(Mt.length=0,Mt.push(t.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mt.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let _e=0;_e<E.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const L=i.get(E[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,L,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){const E=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function pt(C){return Math.min(a.maxSamples,C.samples)}function ve(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(C){const E=r.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Fe(C,E){const G=C.colorSpace,ce=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==cu&&G!==Ua&&(ct.getTransfer(G)===Et?(ce!==Pi||ne!==ci)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",G)),E}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Oe,this.resetTextureUnits=q,this.getTextureUnits=ie,this.setTextureUnits=pe,this.setTexture2D=W,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=le,this.rebindTextures=dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=ve,this.dispose=X}function q3(t,e){function n(i,a=Ua){let s;const r=ct.getTransfer(a);if(i===ci)return t.UNSIGNED_BYTE;if(i===Zp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===uS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===fS)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===oS)return t.BYTE;if(i===cS)return t.SHORT;if(i===Jl)return t.UNSIGNED_SHORT;if(i===Yp)return t.INT;if(i===zi)return t.UNSIGNED_INT;if(i===Oi)return t.FLOAT;if(i===Bi)return t.HALF_FLOAT;if(i===dS)return t.ALPHA;if(i===hS)return t.RGB;if(i===Pi)return t.RGBA;if(i===ts)return t.DEPTH_COMPONENT;if(i===Ha)return t.DEPTH_STENCIL;if(i===pS)return t.RED;if(i===Qp)return t.RED_INTEGER;if(i===Cs)return t.RG;if(i===Jp)return t.RG_INTEGER;if(i===$p)return t.RGBA_INTEGER;if(i===Tc||i===Ac||i===Rc||i===Cc)if(r===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ch||i===uh||i===fh||i===dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ch)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===ph||i===mh||i===gh||i===vh||i===lu||i===_h)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hh||i===ph)return r===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===gh)return s.COMPRESSED_R11_EAC;if(i===vh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===lu)return s.COMPRESSED_RG11_EAC;if(i===_h)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xh||i===Sh||i===yh||i===Mh||i===Eh||i===bh||i===Th||i===Ah||i===Rh||i===Ch||i===wh||i===Nh||i===Dh||i===Lh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Th)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ah)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ch)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lh)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Oh||i===Ph)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Uh)return r===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ih||i===Fh||i===ou||i===zh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ih)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z3=`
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

}`;class K3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new AS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ds({vertexShader:Y3,fragmentShader:Z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ns(new Fu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q3 extends Fs{constructor(e,n){super();const i=this;let a=null,s=1,r=null,l="local-floor",o=1,u=null,h=null,p=null,d=null,m=null,x=null;const M=typeof XRWebGLBinding<"u",v=new K3,f={},g=n.getContextAttributes();let S=null,y=null;const R=[],A=[],_=new ht;let b=null,N=null;const w=new wi;w.viewport=new Gt;const D=new wi;D.viewport=new Gt;const H=[w,D],K=new cT;let U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let W=R[Z];return W===void 0&&(W=new Ff,R[Z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Z){let W=R[Z];return W===void 0&&(W=new Ff,R[Z]=W),W.getGripSpace()},this.getHand=function(Z){let W=R[Z];return W===void 0&&(W=new Ff,R[Z]=W),W.getHandSpace()};function I(Z){const W=A.indexOf(Z.inputSource);if(W===-1)return;const ae=R[W];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,u||r),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",j);for(let Z=0;Z<R.length;Z++){const W=A[Z];W!==null&&(A[Z]=null,R[Z].disconnect(W))}U=null,X=null,v.reset();for(const Z in f)delete f[Z];if(e.setRenderTarget(S),m=null,d=null,p=null,a=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),N!==null){const Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",F),a.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,le=null;g.depth&&(le=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=g.stencil?Ha:ts,me=g.stencil?Br:zi);const re={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(re),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fi(d.textureWidth,d.textureHeight,{format:Pi,type:ci,depthTexture:new Hr(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(a,n,ae),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fi(m.framebufferWidth,m.framebufferHeight,{format:Pi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),u=null,r=await a.requestReferenceSpace(l),Oe.setContext(a),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(Z){for(let W=0;W<Z.removed.length;W++){const ae=Z.removed[W],me=A.indexOf(ae);me>=0&&(A[me]=null,R[me].disconnect(ae))}for(let W=0;W<Z.added.length;W++){const ae=Z.added[W];let me=A.indexOf(ae);if(me===-1){for(let re=0;re<R.length;re++)if(re>=A.length){A.push(ae),me=re;break}else if(A[re]===null){A[re]=ae,me=re;break}if(me===-1)break}const le=R[me];le&&le.connect(ae)}}function z(Z,W){W===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(W.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let W=Z.near,ae=Z.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),K.near=D.near=w.near=W,K.far=D.far=w.far=ae,(U!==K.near||X!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),U=K.near,X=K.far),K.layers.mask=Z.layers.mask|6,w.layers.mask=K.layers.mask&-5,D.layers.mask=K.layers.mask&-3;const me=Z.parent,le=K.cameras;z(K,me);for(let re=0;re<le.length;re++)z(le[re],me);K.projectionMatrix.copy(w.projectionMatrix),K.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,K,me)};function q(Z,W,ae){ae===null?Z.matrix.copy(W.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(W.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(W.projectionMatrix),Z.projectionMatrixInverse.copy(W.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&m===null))return o},this.setFoveation=function(Z){o=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(K)},this.getCameraTexture=function(Z){return f[Z]};let ie=null;function pe(Z,W){if(h=W.getViewerPose(u||r),x=W,h!==null){const ae=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let me=!1;ae.length!==K.cameras.length&&(K.cameras.length=0,me=!0);for(let Ae=0;Ae<ae.length;Ae++){const qe=ae[Ae];let Re=null;if(m!==null)Re=m.getViewport(qe);else{const Pe=p.getViewSubImage(d,qe);Re=Pe.viewport,Ae===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let Ce=H[Ae];Ce===void 0&&(Ce=new wi,Ce.layers.enable(Ae),Ce.viewport=new Gt,H[Ae]=Ce),Ce.matrix.fromArray(qe.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(qe.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Re.x,Re.y,Re.width,Re.height),Ae===0&&(K.matrix.copy(Ce.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),me===!0&&K.cameras.push(Ce)}const le=a.enabledFeatures;if(le&&le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const Ae=p.getDepthInformation(ae[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(Ae,a.renderState)}if(le&&le.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let Ae=0;Ae<ae.length;Ae++){const qe=ae[Ae].camera;if(qe){let Re=f[qe];Re||(Re=new AS,f[qe]=Re);const Ce=p.getCameraImage(qe);Re.sourceTexture=Ce}}}}for(let ae=0;ae<R.length;ae++){const me=A[ae],le=R[ae];me!==null&&le!==void 0&&le.update(me,W,u||r)}ie&&ie(Z,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),x=null}const Oe=new wS;Oe.setAnimationLoop(pe),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}}const J3=new Vt,BS=new We;BS.set(-1,0,0,0,1,0,0,0,1);function $3(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,RS(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function a(v,f,g,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),p(v,f)):f.isMeshPhongMaterial?(s(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&m(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),x(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(r(v,f),f.isLineDashedMaterial&&l(v,f)):f.isPointsMaterial?o(v,f,g,S):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===zn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===zn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),S=g.envMap,y=g.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(J3.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(BS),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function r(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function l(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function o(v,f,g,S){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=S*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function p(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function eC(t,e,n,i){let a={},s={};function r(g,S){const y=S.program;i.uniformBlockBinding(g,y,a[g.id])}function l(g,S){let y=a[g.id];y===void 0&&(x(g),y=o(g),a[g.id]=y,g.addEventListener("dispose",v));const R=S.program;i.updateUBOMapping(g,R);const A=e.render.frame;s[g.id]!==A&&(u(g),s[g.id]=A)}function o(g){const S=t.createBuffer(),y=g.__size,R=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,R),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(g){const S=a[g.id],y=g.uniforms,R=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,_=y.length;A<_;A++){const b=y[A];if(Array.isArray(b))for(let N=0,w=b.length;N<w;N++)h(b[N],A,N,R);else h(b,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,S,y,R){if(d(g,S,y,R)===!0){const A=g.__offset,_=g.value;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){const w=_[N],D=M(w,!0);p(w,g.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,g.__data)}}function p(g,S,y){typeof g=="number"||typeof g=="boolean"?S[y]=g:g.isMatrix3?(S[y]=g.elements[0],S[y+1]=g.elements[1],S[y+2]=g.elements[2],S[y+3]=0,S[y+4]=g.elements[3],S[y+5]=g.elements[4],S[y+6]=g.elements[5],S[y+7]=0,S[y+8]=g.elements[6],S[y+9]=g.elements[7],S[y+10]=g.elements[8],S[y+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-y),y):g.toArray(S,y)}function d(g,S,y,R){const A=g.value,_=S+"_"+y;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);const b=R[_];let N=!1;for(let w=0;w<A.length;w++)m(A[w],b,w)===!0&&(N=!0);return N}return m(A,R,_)}function m(g,S,y){if(S[y]===void 0)return typeof g=="number"||typeof g=="boolean"?S[y]=g:ArrayBuffer.isView(g)?S[y]=g.slice():S[y]=g.clone(),!0;{const R=S[y];if(typeof g=="number"||typeof g=="boolean"){if(R!==g)return S[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(R.equals(g)===!1)return R.copy(g),!0}}return!1}function x(g){const S=g.uniforms;let y=0;const R=16;for(let _=0,b=S.length;_<b;_++){const N=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,D=N.length;w<D;w++){const H=N[w],K=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(S[_])||Array.isArray(H.value);let X=y;for(let F=0,j=K.length;F<j;F++){const z=K[F],q=M(z,U),ie=y%R,pe=ie%q.boundary,Oe=ie+pe;y+=pe,Oe!==0&&R-Oe<q.storage&&(y+=R-Oe),F===0&&(X=y),y+=q.storage}const I=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new I((y-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}const A=y%R;return A>0&&(y+=R-A),g.__size=y,g.__cache={},this}function M(g,S){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const S=g.target;S.removeEventListener("dispose",v),t.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function f(){for(const g in a)t.deleteBuffer(a[g]);a={},s={}}return{bind:r,update:l,dispose:f}}const tC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ci=null;function nC(){return Ci===null&&(Ci=new Kb(tC,16,16,Cs,Bi),Ci.name="DFG_LUT",Ci.minFilter=In,Ci.magFilter=In,Ci.wrapS=ra,Ci.wrapT=ra,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}class iC{constructor(e={}){const{canvas:n=yb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ci}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const M=m,v=new Set([$p,Jp,Qp]),f=new Set([ci,zi,Jl,Br,Zp,Kp]),g=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const _=[],b=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let D=!1,H=null,K=null,U=null,X=null;this._outputColorSpace=ni;let I=0,F=0,j=null,z=-1,q=null;const ie=new Gt,pe=new Gt;let Oe=null;const Z=new gt(0);let W=0,ae=n.width,me=n.height,le=1,re=null,ze=null;const Ae=new Gt(0,0,ae,me),qe=new Gt(0,0,ae,me);let Re=!1;const Ce=new hu,Pe=new im;let Ge=!1,tt=!1;const Xe=new Vt,ot=new Y,$e=new Gt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function wt(){return j===null?le:1}let O=i;function Mt(T,P){return n.getContext(T,P)}let nt,pt,ve,Bt,Fe,Be,C,E,G,ce,ne,ue,Se,$,B,_e,L,te,J,xe,he,ge,Le;try{const T={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Wp}`),n.addEventListener("webglcontextlost",Ie,!1),n.addEventListener("webglcontextrestored",Ze,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),O===null){const P="webgl2";if(O=Mt(P,T),O===null)throw Mt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(T){throw n.removeEventListener("webglcontextlost",Ie,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),xt("WebGLRenderer: "+T.message),T}function Qe(){nt=new rR(O),nt.init(),he=new q3(O,nt),pt=new ZA(O,nt,e,he),ve=new X3(O,nt),pt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),K=O.createFramebuffer(),U=O.createFramebuffer(),X=O.createFramebuffer(),Bt=new cR(O),Fe=new D3,Be=new W3(O,nt,ve,Fe,pt,he,Bt),C=new sR(w),E=new fT(O),ge=new qA(O,E),G=new lR(O,E,Bt,ge),ce=new fR(O,G,E,ge,Bt),te=new uR(O,pt,Be),B=new KA(Fe),ne=new N3(w,C,nt,pt,ge,B),ue=new $3(w,Fe),Se=new U3,$=new B3(nt),L=new WA(w,C,ve,ce,x,o),_e=new j3(w,ce,pt),Le=new eC(O,Bt,pt,ve),J=new YA(O,nt,Bt),xe=new oR(O,nt,Bt),Bt.programs=ne.programs,w.capabilities=pt,w.extensions=nt,w.properties=Fe,w.renderLists=Se,w.shadowMap=_e,w.state=ve,w.info=Bt}M!==ci&&(N=new hR(M,n.width,n.height,l,a,s));const fe=new Q3(w,O);this.xr=fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ae,me,!1))},this.getSize=function(T){return T.set(ae,me)},this.setSize=function(T,P,Q=!0){if(fe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=T,me=P,n.width=Math.floor(T*le),n.height=Math.floor(P*le),Q===!0&&(n.style.width=T+"px",n.style.height=P+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,T,P)},this.getDrawingBufferSize=function(T){return T.set(ae*le,me*le).floor()},this.setDrawingBufferSize=function(T,P,Q){ae=T,me=P,le=Q,n.width=Math.floor(T*Q),n.height=Math.floor(P*Q),this.setViewport(0,0,T,P)},this.setEffects=function(T){if(M===ci){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let P=0;P<T.length;P++)if(T[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,P,Q,V){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,P,Q,V),ve.viewport(ie.copy(Ae).multiplyScalar(wt()).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,P,Q,V){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,P,Q,V),ve.scissor(pe.copy(qe).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(T){ve.setScissorTest(Re=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,P=!0,Q=!0){let V=0;if(T){let k=!1;if(j!==null){const Me=j.texture.format;k=v.has(Me)}if(k){const Me=j.texture.type,we=f.has(Me),ye=L.getClearColor(),Te=L.getClearAlpha(),Ue=ye.r,Ye=ye.g,st=ye.b;we?(g[0]=Ue,g[1]=Ye,g[2]=st,g[3]=Te,O.clearBufferuiv(O.COLOR,0,g)):(S[0]=Ue,S[1]=Ye,S[2]=st,S[3]=Te,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}P&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Ie,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),L.dispose(),Se.dispose(),$.dispose(),Be.dispose(),Fe.dispose(),C.dispose(),ce.dispose(),G.dispose(),ge.dispose(),Le.dispose(),ne.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",$r),fe.removeEventListener("sessionend",oe),He.stop()};function Ie(T){T.preventDefault(),Yg("WebGLRenderer: Context Lost."),D=!0}function Ze(){Yg("WebGLRenderer: Context Restored."),D=!1;const T=Bt.autoReset,P=_e.enabled,Q=_e.autoUpdate,V=_e.needsUpdate,k=_e.type;Qe(),Bt.autoReset=T,_e.enabled=P,_e.autoUpdate=Q,_e.needsUpdate=V,_e.type=k}function Ee(T){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){const P=T.target;P.removeEventListener("dispose",Ve),Yt(P)}function Yt(T){hi(T),Fe.remove(T)}function hi(T){const P=Fe.get(T).programs;P!==void 0&&(P.forEach(function(Q){ne.releaseProgram(Q)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,P,Q,V,k,Me){P===null&&(P=Ct);const we=k.isMesh&&k.matrixWorld.determinantAffine()<0,ye=kS(T,P,Q,V,k);ve.setMaterial(V,we);let Te=Q.index,Ue=1;if(V.wireframe===!0){if(Te=G.getWireframeAttribute(Q),Te===void 0)return;Ue=2}const Ye=Q.drawRange,st=Q.attributes.position;let Ne=Ye.start*Ue,rt=(Ye.start+Ye.count)*Ue;Me!==null&&(Ne=Math.max(Ne,Me.start*Ue),rt=Math.min(rt,(Me.start+Me.count)*Ue)),Te!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,Te.count)):st!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,st.count));const Zt=rt-Ne;if(Zt<0||Zt===1/0)return;ge.setup(k,V,ye,Q,Te);let Lt,Nt=J;if(Te!==null&&(Lt=E.get(Te),Nt=xe,Nt.setIndex(Lt)),k.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*wt()),Nt.setMode(O.LINES)):Nt.setMode(O.TRIANGLES);else if(k.isLine){let Sn=V.linewidth;Sn===void 0&&(Sn=1),ve.setLineWidth(Sn*wt()),k.isLineSegments?Nt.setMode(O.LINES):k.isLineLoop?Nt.setMode(O.LINE_LOOP):Nt.setMode(O.LINE_STRIP)}else k.isPoints?Nt.setMode(O.POINTS):k.isSprite&&Nt.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Sn=k._multiDrawStarts,De=k._multiDrawCounts,bn=k._multiDrawCount,_t=Te?E.get(Te).bytesPerElement:1,as=Fe.get(V).currentProgram.getUniforms();for(let yn=0;yn<bn;yn++)as.setValue(O,"_gl_DrawID",yn),Nt.render(Sn[yn]/_t,De[yn])}else if(k.isInstancedMesh)Nt.renderInstances(Ne,Zt,k.count);else if(Q.isInstancedBufferGeometry){const Sn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,Sn);Nt.renderInstances(Ne,Zt,De)}else Nt.render(Ne,Zt)};function _o(T,P,Q,V){H!==null&&T.isNodeMaterial&&H.setObject(V,T),Ge===!0&&B.setState(T,Q,!1),T.transparent===!0&&T.side===na&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,Ai(T,P,V),T.side=Rs,T.needsUpdate=!0,Ai(T,P,V),T.side=na):Ai(T,P,V)}this.compile=function(T,P,Q=null){Q===null&&(Q=T),H!==null&&H.renderStart(T,P,Q),A=$.get(Q),A.init(P),b.push(A),Q.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),T!==Q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),tt=this.localClippingEnabled,Ge=B.init(this.clippingPlanes,tt),Ge===!0&&B.setGlobalState(this.clippingPlanes,P),H!==null&&_e.render(A.state.shadowsArray,Q,P);const V=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Me=k.material;if(Me)if(Array.isArray(Me))for(let we=0;we<Me.length;we++){const ye=Me[we];_o(ye,Q,P,k),V.add(ye)}else _o(Me,Q,P,k),V.add(Me)}),A=b.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(T,P,Q=null){const V=this.compile(T,P,Q);return new Promise(k=>{function Me(){if(V.forEach(function(we){const Te=Fe.get(we).currentProgram;(Te===void 0||Te.isReady())&&V.delete(we)}),V.size===0){k(T);return}setTimeout(Me,10)}nt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let zs=null;function Hu(T){zs&&zs(T)}function $r(){He.stop()}function oe(){He.start()}const He=new wS;He.setAnimationLoop(Hu),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(T){zs=T,fe.setAnimationLoop(T),T===null?He.stop():He.start()},fe.addEventListener("sessionstart",$r),fe.addEventListener("sessionend",oe),this.render=function(T,P){if(P!==void 0&&P.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(T,P);const Q=fe.enabled===!0&&fe.isPresenting===!0,V=N!==null&&(j===null||Q)&&N.begin(w,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(P),P=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,P,j),A=$.get(T,b.length),A.init(P),A.state.textureUnits=Be.getTextureUnits(),b.push(A),Xe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Pe.setFromArrayCamera(P):Ce.setFromProjectionMatrix(Xe,yi,P.reversedDepth),tt=this.localClippingEnabled,Ge=B.init(this.clippingPlanes,tt),R=Se.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const we=w.xr.getDepthSensingMesh();we!==null&&vt(we,P,-1/0,w.sortObjects)}vt(T,P,0,w.sortObjects),R.finish(),H!==null&&H.updateLights(A.state.lightsArray),w.sortObjects===!0&&R.sort(re,ze),dt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,dt&&L.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&B.beginShadows();const k=A.state.shadowsArray;if(_e.render(k,T,P),Ge===!0&&B.endShadows(),(V&&N.hasRenderPass())===!1){const we=R.opaque,ye=R.transmissive;if(A.setupLights(),P.isArrayCamera){const Te=P.cameras;if(ye.length>0)for(let Ue=0,Ye=Te.length;Ue<Ye;Ue++){const st=Te[Ue];xn(we,ye,T,st)}dt&&L.render(T);for(let Ue=0,Ye=Te.length;Ue<Ye;Ue++){const st=Te[Ue];Xt(R,T,st,st.viewport)}}else ye.length>0&&xn(we,ye,T,P),dt&&L.render(T),Xt(R,T,P)}j!==null&&F===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),V&&N.end(w),T.isScene===!0&&T.onAfterRender(w,T,P),ge.resetDefaultState(),z=-1,q=null,b.pop(),b.length>0?(A=b[b.length-1],Be.setTextureUnits(A.state.textureUnits),Ge===!0&&B.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function vt(T,P,Q,V){if(T.visible===!1)return;if(T.layers.test(P.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(P);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const we=P.isArrayCamera?Pe:Ce;if(!T.frustumCulled||T.intersectsFrustum(we)){V&&$e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xe);const ye=ce.update(T),Te=T.material;Te.visible&&R.push(T,ye,Te,Q,$e.z,null,P)}}else if(T.isMesh||T.isLine||T.isPoints){const we=P.isArrayCamera?Pe:Ce;if(!T.frustumCulled||T.intersectsFrustum(we)){const ye=ce.update(T),Te=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$e.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),$e.copy(ye.boundingSphere.center)),$e.applyMatrix4(T.matrixWorld).applyMatrix4(Xe)),Array.isArray(Te)){const Ue=ye.groups;for(let Ye=0,st=Ue.length;Ye<st;Ye++){const Ne=Ue[Ye],rt=Te[Ne.materialIndex];rt&&rt.visible&&R.push(T,ye,rt,Q,$e.z,Ne,P)}}else Te.visible&&R.push(T,ye,Te,Q,$e.z,null,P)}}}const Me=T.children;for(let we=0,ye=Me.length;we<ye;we++)vt(Me[we],P,Q,V)}function Xt(T,P,Q,V){const{opaque:k,transmissive:Me,transparent:we}=T;A.setupLightsView(Q),Ge===!0&&B.setGlobalState(w.clippingPlanes,Q),V&&ve.viewport(ie.copy(V)),k.length>0&&Ti(k,P,Q),Me.length>0&&Ti(Me,P,Q),we.length>0&&Ti(we,P,Q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function xn(T,P,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Ne=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new Fi(1,1,{generateMipmaps:!0,type:Ne?Bi:ci,minFilter:Ba,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Me=A.state.transmissionRenderTarget[V.id],we=V.viewport||ie;Me.setSize(we.z*w.transmissionResolutionScale,we.w*w.transmissionResolutionScale);const ye=w.getRenderTarget(),Te=w.getActiveCubeFace(),Ue=w.getActiveMipmapLevel();w.setRenderTarget(Me),w.getClearColor(Z),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),dt&&L.render(Q);const Ye=w.toneMapping;w.toneMapping=ua;const st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),Ge===!0&&B.setGlobalState(w.clippingPlanes,V),Ti(T,Q,V),Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,Zt=P.length;rt<Zt;rt++){const Lt=P[rt],{object:Nt,geometry:Sn,material:De,group:bn}=Lt;if(De.side===na&&Nt.layers.test(V.layers)){const _t=De.side;De.side=zn,De.needsUpdate=!0,Vi(Nt,Q,V,Sn,De,bn),De.side=_t,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me))}w.setRenderTarget(ye,Te,Ue),w.setClearColor(Z,W),st!==void 0&&(V.viewport=st),w.toneMapping=Ye}function Ti(T,P,Q){const V=P.isScene===!0?P.overrideMaterial:null;for(let k=0,Me=T.length;k<Me;k++){const we=T[k],{object:ye,geometry:Te,group:Ue}=we;let Ye=we.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),ye.layers.test(Q.layers)&&Vi(ye,P,Q,Te,Ye,Ue)}}function Vi(T,P,Q,V,k,Me){H!==null&&k.isNodeMaterial&&H.setObject(T,k),T.onBeforeRender(w,P,Q,V,k,Me),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(w,P,Q,V,T,Me),k.transparent===!0&&k.side===na&&k.forceSinglePass===!1?(k.side=zn,k.needsUpdate=!0,w.renderBufferDirect(Q,P,V,k,T,Me),k.side=Rs,k.needsUpdate=!0,w.renderBufferDirect(Q,P,V,k,T,Me),k.side=na):w.renderBufferDirect(Q,P,V,k,T,Me),T.onAfterRender(w,P,Q,V,k,Me)}function $n(T){let P=0;for(const Q of T)Q.texture!==null&&P++;return P}function Ai(T,P,Q){P.isScene!==!0&&(P=Ct);const V=Fe.get(T),k=A.state.lights,Me=A.state.shadowsArray,we=k.state.version,ye=ne.getParameters(T,k.state,Me,P,Q,A.state.lightProbeGridArray),Te=ne.getProgramCacheKey(ye);let Ue=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;const Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&T.envMap===null?P.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",Ve),Ue=new Map,V.programs=Ue,V.programVariants=new Map);let st=Ue.get(Te);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===we)return um(T,ye),st}else ye.uniforms=ne.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,Q,ye),T.onBeforeCompile(ye,w),st=ne.acquireProgram(ye,Te),Ue.set(Te,st),V.uniforms=ye.uniforms;const Ne=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=B.uniform),um(T,ye),V.needsLights=XS(T),V.lightsStateVersion=we,V.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.sunLights.value=k.state.sun,Ne.sunLightShadows.value=k.state.sunShadow,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.sunShadowMatrix.value=k.state.sunShadowMatrix,Ne.sunShadowCascade.value=k.state.sunShadowCascade,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),V.numLightProbeGrids=$n(A.state.lightProbeGridArray),V.currentProgram=st,V.uniformsList=null,st}function Gu(T,P,Q,V,k){const Me=Fe.get(T),we=Me.currentProgram.id+","+V+","+k;let ye=Me.programVariants.get(we);return ye===void 0?(ye=Ai(T,P,Q),Me.programVariants.set(we,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=k),ye}function _a(T){if(T.uniformsList===null){const P=T.currentProgram.getUniforms();T.uniformsList=Nc.seqWithValue(P.seq,T.uniforms)}return T.uniformsList}function um(T,P){const Q=Fe.get(T);Q.outputColorSpace=P.outputColorSpace,Q.batching=P.batching,Q.batchingColor=P.batchingColor,Q.instancing=P.instancing,Q.instancingColor=P.instancingColor,Q.instancingMorph=P.instancingMorph,Q.skinning=P.skinning,Q.morphTargets=P.morphTargets,Q.morphNormals=P.morphNormals,Q.morphColors=P.morphColors,Q.morphTargetsCount=P.morphTargetsCount,Q.numClippingPlanes=P.numClippingPlanes,Q.numIntersection=P.numClipIntersection,Q.vertexAlphas=P.vertexAlphas,Q.vertexTangents=P.vertexTangents,Q.toneMapping=P.toneMapping}function kS(T,P,Q,V,k){P.isScene!==!0&&(P=Ct),Be.resetTextureUnits();const Me=P.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,ye=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=C.get(V.envMap||we,Te),Ye=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,st=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,Zt=!!Q.morphAttributes.color;let Lt=ua;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Lt=w.toneMapping);const Nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Sn=Nt!==void 0?Nt.length:0,De=Fe.get(V),bn=A.state.lights;if(Ge===!0&&(tt===!0||T!==q)){const Ht=T===q&&V.id===z;B.setState(V,T,Ht)}let _t=!1,as=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==bn.state.version||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Ue||V.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==B.numPlanes||De.numIntersection!==B.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==st||De.morphTargets!==Ne||De.morphNormals!==rt||De.morphColors!==Zt||De.morphTargetsCount!==Sn||De.numLightProbeGrids!==$n(A.state.lightProbeGridArray)?_t=!0:(De.outputColorSpace!==ye||De.toneMapping!==Lt)&&(as=!0):(_t=!0,De.__version=V.version);let yn=De.currentProgram;(_t===!0||as===!0)&&(yn=as===!0?Gu(V,P,k,ye,Lt):Ai(V,P,k),H&&V.isNodeMaterial&&H.onUpdateProgram(V,yn,De));let xo=!1,xa=!1,ss=!1;const mt=yn.getUniforms(),fn=De.uniforms;if(ve.useProgram(yn.program)&&(xo=!0,xa=!0,ss=!0),V.id!==z&&(z=V.id,xa=!0),xo||q!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",T.projectionMatrix),mt.setValue(O,"viewMatrix",T.matrixWorldInverse);const rn=mt.map.cameraPosition;rn!==void 0&&rn.setValue(O,ot.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,xa=!0,ss=!0)}if(De.needsLights&&(bn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",bn.state.sunShadowMap,Be),bn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,Be),bn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",bn.state.spotShadowMap,Be),bn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",bn.state.pointShadowMap,Be)),k.isSkinnedMesh){mt.setOptional(O,k,"bindMatrix"),mt.setOptional(O,k,"bindMatrixInverse");const Ht=k.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(O,"boneTexture",Ht.boneTexture,Be))}k.isBatchedMesh&&(mt.setOptional(O,k,"batchingTexture"),mt.setValue(O,"batchingTexture",k._matricesTexture,Be),mt.setOptional(O,k,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",k._indirectTexture,Be),mt.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",k._colorsTexture,Be));const pi=Q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&te.update(k,Q,yn),(xa||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,mt.setValue(O,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(fn.envMapIntensity.value=P.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=nC()),xa){if(mt.setValue(O,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&jS(fn,ss),Me&&V.fog===!0&&ue.refreshFogUniforms(fn,Me),ue.refreshMaterialUniforms(fn,V,le,me,A.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){const Ht=y;let rn=0;for(const ki of A.state.lightProbeGridArray)ki.texture!==null&&(Ht.textures[rn]=ki.texture,Ht.min[rn]=ki.boundingBox.min,Ht.max[rn]=ki.boundingBox.max,Ht.resolution[rn]=ki.resolution,rn++);for(const ki in Ht)Ht[ki].length=rn;fn.probesSH.value=Ht.textures,fn.probesMin.value=Ht.min,fn.probesMax.value=Ht.max,fn.probesResolution.value=Ht.resolution}Nc.upload(O,_a(De),fn,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Nc.upload(O,_a(De),fn,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(O,"center",k.center),mt.setValue(O,"modelViewMatrix",k.modelViewMatrix),mt.setValue(O,"normalMatrix",k.normalMatrix),mt.setValue(O,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){const Ht=V.uniformsGroups;for(let rn=0,ki=Ht.length;rn<ki;rn++){const dm=Ht[rn];Le.update(dm,yn),Le.bind(dm,yn)}}return yn}function jS(T,P){T.ambientLightColor.needsUpdate=P,T.lightProbe.needsUpdate=P,T.sunLights.needsUpdate=P,T.sunLightShadows.needsUpdate=P,T.directionalLights.needsUpdate=P,T.directionalLightShadows.needsUpdate=P,T.pointLights.needsUpdate=P,T.pointLightShadows.needsUpdate=P,T.spotLights.needsUpdate=P,T.spotLightShadows.needsUpdate=P,T.rectAreaLights.needsUpdate=P,T.hemisphereLights.needsUpdate=P}function XS(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,P,Q){const V=Fe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=P,Fe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,P){const Q=Fe.get(T);Q.__webglFramebuffer=P,Q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(T,P=0,Q=0){j=T,I=P,F=Q;let V=null,k=!1,Me=!1;if(T){const ye=Fe.get(T);if(ye.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,ye.__webglFramebuffer),ie.copy(T.viewport),pe.copy(T.scissor),Oe=T.scissorTest,ve.viewport(ie),ve.scissor(pe),ve.setScissorTest(Oe),z=-1;return}else if(ye.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(ye.__hasExternalTextures)Be.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ye=T.depthTexture;if(ye.__boundDepthTexture!==Ye){if(Ye!==null&&Fe.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}const Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);const Ue=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[P])?V=Ue[P][Q]:V=Ue[P],k=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?V=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[Q]:V=Ue,ie.copy(T.viewport),pe.copy(T.scissor),Oe=T.scissorTest}else ie.copy(Ae).multiplyScalar(le).floor(),pe.copy(qe).multiplyScalar(le).floor(),Oe=Re;if(Q!==0&&(V=K),ve.bindFramebuffer(O.FRAMEBUFFER,V)&&ve.drawBuffers(T,V),ve.viewport(ie),ve.scissor(pe),ve.setScissorTest(Oe),k){const ye=Fe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,ye.__webglTexture,Q)}else if(Me){const ye=P;for(let Te=0;Te<T.textures.length;Te++){const Ue=Fe.get(T.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Ue.__webglTexture,Q,ye)}}else if(T!==null&&Q!==0){const ye=Fe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,Q)}z=-1};function fm(T){const P=Fe.get(T);return(P.__readFormat!==T.format||P.__readType!==T.type)&&(P.__readFormat=T.format,P.__readType=T.type,P.__formatReadable=pt.textureFormatReadable(T.format),P.__typeReadable=pt.textureTypeReadable(T.type)),P}this.readRenderTargetPixels=function(T,P,Q,V,k,Me,we,ye=0){if(!(T&&T.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we],Array.isArray(Te)&&(Te=Te[0])),Te){ve.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Ue=T.textures[ye],Ye=Ue.format,st=Ue.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);const Ne=fm(Ue);if(Ne.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=T.width-V&&Q>=0&&Q<=T.height-k&&O.readPixels(P,Q,V,k,he.convert(Ye),he.convert(st),Me)}finally{const Ue=j!==null?Fe.get(j).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,P,Q,V,k,Me,we,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we],Array.isArray(Te)&&(Te=Te[0])),Te)if(P>=0&&P<=T.width-V&&Q>=0&&Q<=T.height-k){ve.bindFramebuffer(O.FRAMEBUFFER,Te);const Ue=T.textures[ye],Ye=Ue.format,st=Ue.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);const Ne=fm(Ue);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(P,Q,V,k,he.convert(Ye),he.convert(st),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Zt=j!==null?Fe.get(j).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Zt);const Lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mb(O,Lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(rt),O.deleteSync(Lt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,P=null,Q=0){const V=Math.pow(2,-Q),k=Math.floor(T.image.width*V),Me=Math.floor(T.image.height*V),we=P!==null?P.x:0,ye=P!==null?P.y:0;Be.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,we,ye,k,Me),ve.unbindTexture()},this.copyTextureToTexture=function(T,P,Q=null,V=null,k=0,Me=0){let we,ye,Te,Ue,Ye,st,Ne,rt,Zt;const Lt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(Q!==null)we=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Ue=Q.min.x,Ye=Q.min.y,st=Q.isBox3?Q.min.z:0;else{const mt=Math.pow(2,-k);we=Math.floor(Lt.width*mt),ye=Math.floor(Lt.height*mt),T.isDataArrayTexture?Te=Lt.depth:T.isData3DTexture?Te=Math.floor(Lt.depth*mt):Te=1,Ue=0,Ye=0,st=0}V!==null?(Ne=V.x,rt=V.y,Zt=V.z):(Ne=0,rt=0,Zt=0);const Nt=he.convert(P.format),Sn=he.convert(P.type);let De;P.isData3DTexture?(Be.setTexture3D(P,0),De=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Be.setTexture2DArray(P,0),De=O.TEXTURE_2D_ARRAY):(Be.setTexture2D(P,0),De=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);const bn=ve.getParameter(O.UNPACK_ROW_LENGTH),_t=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),as=ve.getParameter(O.UNPACK_SKIP_PIXELS),yn=ve.getParameter(O.UNPACK_SKIP_ROWS),xo=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ue),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Ye),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,st);const xa=T.isDataArrayTexture||T.isData3DTexture,ss=P.isDataArrayTexture||P.isData3DTexture;if(T.isDepthTexture){const mt=Fe.get(T),fn=Fe.get(P),pi=Fe.get(mt.__renderTarget),Ht=Fe.get(fn.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let rn=0;rn<Te;rn++)xa&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,k,st+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(P).__webglTexture,Me,Zt+rn)),O.blitFramebuffer(Ue,Ye,Ue+we,Ye+ye,Ne,rt,Ne+we,rt+ye,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Fe.has(T)){const mt=Fe.get(T),fn=Fe.get(P);ve.bindFramebuffer(O.READ_FRAMEBUFFER,U),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let pi=0;pi<Te;pi++)xa?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,k,st+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,k),ss?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,Me,Zt+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,Me),k!==0?O.blitFramebuffer(Ue,Ye,Ue+we,Ye+ye,Ne,rt,Ne+we,rt+ye,O.COLOR_BUFFER_BIT,O.NEAREST):ss?O.copyTexSubImage3D(De,Me,Ne,rt,Zt+pi,Ue,Ye,we,ye):O.copyTexSubImage2D(De,Me,Ne,rt,Ue,Ye,we,ye);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(De,Me,Ne,rt,Zt,we,ye,Te,Nt,Sn,Lt.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(De,Me,Ne,rt,Zt,we,ye,Te,Nt,Lt.data):O.texSubImage3D(De,Me,Ne,rt,Zt,we,ye,Te,Nt,Sn,Lt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,Ne,rt,we,ye,Nt,Sn,Lt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,Ne,rt,Lt.width,Lt.height,Nt,Lt.data):O.texSubImage2D(O.TEXTURE_2D,Me,Ne,rt,we,ye,Nt,Sn,Lt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,bn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,as),ve.pixelStorei(O.UNPACK_SKIP_ROWS,yn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,xo),Me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&O.generateMipmap(De),ve.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){I=0,F=0,j=null,ve.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}}const aC=`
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
}`,sC=`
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
    float a = exp(-4.6 * r) * (1. - r) * .042 * depthFade;
    gl_FragColor = vec4(tint, a);
  } else {
    float alpha = exp(-2.4 * r) * (1. - r) * .72 * depthFade;
    gl_FragColor = vec4(mix(tint, vec3(.95, .98, 1.), .52 * (1. - r)), alpha);
  }
}`,ir={iso:{yaw:.14,pitch:.29,zoom:1,x:0,y:0},front:{yaw:0,pitch:0,zoom:1,x:0,y:0},top:{yaw:0,pitch:1.52,zoom:1,x:0,y:0},side:{yaw:1.57,pitch:0,zoom:1,x:0,y:0}};function rC(t,e=ir.iso){if(!t||t.particles.length<4)return{...e};let n=0;const i=t.particles;for(let s=0;s<i.length;s+=4){const r=Math.hypot(i[s],i[s+1],i[s+2]);r>n&&(n=r)}const a=n>100?Math.min(3.2,Math.max(.33,3600/n)):1;return{...e,zoom:a,x:0,y:0}}const lC=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];function HS(t){const e=new Float32Array(t.length/4*24*4);let n=0;for(let i=0;i<t.length;i+=4){const a=t[i+3];for(const s of lC)for(const r of s){for(let l=0;l<3;l++)e[n++]=t[i+l]+(r&1<<l?a:-a);e[n++]=0}}return e}function Un(t,e,n,i,a,s,r){const l=Math.cos(i.yaw),o=Math.sin(i.yaw),u=Math.cos(i.pitch),h=Math.sin(i.pitch),p=(t-r[0])/1e3,d=(e-r[1])/1e3,m=(n-r[2])/1e3,x=l*p-o*d,M=o*p+l*d,v=Math.max(.25,9/i.zoom+u*M+h*m);return[(a*(1+i.x)+x*2.55*s/v)/2,(s*(1-i.y)-(u*m-h*M)*2.55*s/v)/2,v]}function oC(t){const e=t.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!1});if(!e)return null;const n=new iC({canvas:t,context:e,alpha:!0,antialias:!0});n.setClearColor(0,0);const i=new Gb,a=new am,s=new Ei,r=new Ei,l={value:new Gt},o={value:new ht},u={value:new ht},h={value:new ht},p={value:[0,0,0]},d=_=>new CS({vertexShader:aC,fragmentShader:sC,uniforms:{viewState:l,aspectPan:o,pan:u,visible:h,focusOffset:p,size:{value:1},mode:{value:_}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Jx,blendEquation:ms,blendSrc:qp,blendDst:_===2?ru:$d,blendSrcAlpha:$d,blendDstAlpha:ru}),m=d(0),x=d(1),M=d(2),v=new m0(s,m),f=new m0(s,x),g=new eT(r,M);[v,f,g].forEach((_,b)=>{_.frustumCulled=!1,_.renderOrder=b,i.add(_)});let S=null;function y(_,b){const N=_.getAttribute("particle");if(N&&N.count===b.length/4)N.array.set(b),N.needsUpdate=!0;else{N&&_.dispose();const w=new Ka(new Float32Array(b),4);_.setAttribute("particle",w),_.setAttribute("position",w)}_.setDrawRange(0,b.length/4)}let R=0,A=0;return{draw(_,b,N,w,D,H){(R!==t.width||A!==t.height)&&(R=t.width,A=t.height,n.setSize(R,A,!1)),_&&(_!==S&&(y(s,_.particles),y(r,HS(_.boxes)),S=_),p.value=H,l.value.set(b.yaw,b.pitch,9/b.zoom,2.55),o.value.set(A/R,0),u.value.set(b.x,b.y),h.value.set(+N[0],+N[1]),m.uniforms.size.value=30*D,x.uniforms.size.value=2.75*D,g.visible=w&&_.boxes.length>0,n.render(i,a))},free(){s.dispose(),r.dispose(),m.dispose(),x.dispose(),M.dispose(),n.dispose()}}}function cC(t){const e=t.getContext("2d");if(!e)return null;const n=["46,196,255","209,112,255"].map(i=>{const a=document.createElement("canvas");a.width=a.height=48;const s=a.getContext("2d"),r=s.createRadialGradient(24,24,0,24,24,24);return r.addColorStop(0,"rgba("+i+",.92)"),r.addColorStop(.14,"rgba("+i+",.48)"),r.addColorStop(.24,"rgba("+i+",.09)"),r.addColorStop(.52,"rgba("+i+",.02)"),r.addColorStop(1,"rgba("+i+",0)"),s.fillStyle=r,s.fillRect(0,0,48,48),a});return{draw(i,a,s,r,l,o){const{width:u,height:h}=t;if(e.clearRect(0,0,u,h),!i)return;e.globalCompositeOperation="lighter";const p=i.particles;for(let d=0;d<p.length;d+=4){const m=p[d+3];if(!s[m])continue;const[x,M,v]=Un(p[d],p[d+1],p[d+2],a,u,h,o),f=Math.max(8,Math.min(44,235*l/v));x+f>=0&&M+f>=0&&x<u+f&&M<h+f&&e.drawImage(n[m],x-f/2,M-f/2,f,f)}if(r){e.globalCompositeOperation="source-over",e.strokeStyle="rgba(92,174,224,.28)",e.beginPath();const d=HS(i.boxes);for(let m=0;m<d.length;m+=8){const x=Un(d[m],d[m+1],d[m+2],a,u,h,o),M=Un(d[m+4],d[m+5],d[m+6],a,u,h,o);e.moveTo(x[0],x[1]),e.lineTo(M[0],M[1])}e.stroke()}},free(){}}}function kh({frame:t,show:e,showBoxes:n,showHash:i=!1,hashCellSize:a=120,reset:s,cameraCommand:r,selectedId:l,onSelect:o,followSelected:u=!1,trails:h,onCameraChange:p,externalCamera:d}){const m=ee.useRef(null),x=ee.useRef(null),M=ee.useRef(null),v=ee.useRef({...ir.iso}),f=ee.useRef({...ir.iso}),g=ee.useRef(0),S=ee.useRef({frame:t,show:e,showBoxes:n,showHash:i,hashCellSize:a,selectedId:l,followSelected:u,trails:h}),y=ee.useRef({onSelect:o,onCameraChange:p}),R=ee.useRef(()=>{}),[A,_]=ee.useState("");return ee.useEffect(()=>{y.current={onSelect:o,onCameraChange:p}},[o,p]),ee.useEffect(()=>{const b=m.current,N=x.current,w=M.current;let D=b,H;try{H=oC(b)}catch{H=null}H||(D=N,b.hidden=!0,N.hidden=!1,H=cC(N));const K=H;if(!K){_("This browser could not initialize the particle view.");return}function U(){const{frame:W,selectedId:ae,followSelected:me}=S.current;return me&&ae!=null&&W&&ae*4+2<W.particles.length?[W.particles[ae*4],W.particles[ae*4+1],W.particles[ae*4+2]]:[0,0,0]}function X(W,ae,me,le){const re=w.getContext("2d");if(!re)return;(w.width!==W||w.height!==ae)&&(w.width=W,w.height=ae),re.clearRect(0,0,W,ae);const{frame:ze,selectedId:Ae,trails:qe,show:Re,showHash:Ce,hashCellSize:Pe}=S.current;if(ze){if(Ce&&Pe>0){const Ge=new Map,tt=ze.particles;for(let ot=0;ot<tt.length;ot+=4){if(!Re[tt[ot+3]])continue;const $e=Math.floor(tt[ot]/Pe),Ct=Math.floor(tt[ot+1]/Pe),dt=Math.floor(tt[ot+2]/Pe),wt=$e+","+Ct+","+dt,O=Ge.get(wt);O?O[3]+=1:Ge.set(wt,[$e,Ct,dt,1])}const Xe=[...Ge.values()].sort((ot,$e)=>$e[3]-ot[3]).slice(0,220);re.lineWidth=Math.max(.8,.9*me),re.strokeStyle="rgba(56,189,248,0.18)",re.beginPath();for(const[ot,$e,Ct]of Xe){const dt=ot*Pe,wt=$e*Pe,O=Ct*Pe,Mt=[Un(dt,wt,O,v.current,W,ae,le),Un(dt+Pe,wt,O,v.current,W,ae,le),Un(dt+Pe,wt+Pe,O,v.current,W,ae,le),Un(dt,wt+Pe,O,v.current,W,ae,le)];re.moveTo(Mt[0][0],Mt[0][1]);for(let nt=1;nt<4;nt++)re.lineTo(Mt[nt][0],Mt[nt][1]);re.lineTo(Mt[0][0],Mt[0][1])}if(re.stroke(),Ae!=null&&Ae*4+2<tt.length){const ot=Math.floor(tt[Ae*4]/Pe),$e=Math.floor(tt[Ae*4+1]/Pe),Ct=Math.floor(tt[Ae*4+2]/Pe);re.strokeStyle="rgba(209,112,255,0.48)",re.lineWidth=1.2*me,re.beginPath();for(let dt=-1;dt<=1;dt++)for(let wt=-1;wt<=1;wt++){const O=(ot+dt)*Pe,Mt=($e+wt)*Pe,nt=Ct*Pe,pt=[Un(O,Mt,nt,v.current,W,ae,le),Un(O+Pe,Mt,nt,v.current,W,ae,le),Un(O+Pe,Mt+Pe,nt,v.current,W,ae,le),Un(O,Mt+Pe,nt,v.current,W,ae,le)];re.moveTo(pt[0][0],pt[0][1]);for(let ve=1;ve<4;ve++)re.lineTo(pt[ve][0],pt[ve][1]);re.lineTo(pt[0][0],pt[0][1])}re.stroke()}}if(qe&&qe.size>0&&(re.lineWidth=Math.max(1,1.3*me),qe.forEach((Ge,tt)=>{if(Ge.length<2)return;const Xe=Ge[0].halo;if(!Re[Xe])return;const ot=tt===Ae;re.strokeStyle=ot?"rgba(255,216,102,0.92)":Xe===0?"rgba(46,196,255,0.34)":"rgba(209,112,255,0.34)",re.lineWidth=ot?2.2*me:1.15*me,re.beginPath();for(let $e=0;$e<Ge.length;$e++){const[Ct,dt]=Un(Ge[$e].x,Ge[$e].y,Ge[$e].z,v.current,W,ae,le);$e===0?re.moveTo(Ct,dt):re.lineTo(Ct,dt)}re.stroke()})),Ae!=null&&Ae*4+3<ze.particles.length){const Ge=Ae*4;if(Re[ze.particles[Ge+3]]){const[tt,Xe]=Un(ze.particles[Ge],ze.particles[Ge+1],ze.particles[Ge+2],v.current,W,ae,le),ot=9*me;re.strokeStyle="rgba(255,216,102,0.95)",re.lineWidth=1.8*me,re.beginPath(),re.arc(tt,Xe,ot,0,Math.PI*2),re.stroke(),re.beginPath(),re.arc(tt,Xe,2.5*me,0,Math.PI*2),re.fillStyle="#fff5d6",re.fill()}}}}R.current=()=>{const W=Math.min(2,window.devicePixelRatio||1),ae=Math.round(D.clientWidth*W),me=Math.round(D.clientHeight*W);if(!ae||!me)return;(ae!==D.width||me!==D.height)&&(D.width=ae,D.height=me);const{frame:le,show:re,showBoxes:ze}=S.current,Ae=U();K.draw(le,v.current,re,ze,W,Ae),X(ae,me,W,Ae)};function I(){cancelAnimationFrame(g.current);const W=()=>{const ae=v.current,me=f.current,le=.18;let re=!1;["yaw","pitch","zoom","x","y"].forEach(ze=>{const Ae=me[ze]-ae[ze];Math.abs(Ae)>.001?(ae[ze]+=Ae*le,re=!0):ae[ze]=me[ze]}),R.current(),re&&(g.current=requestAnimationFrame(W))};g.current=requestAnimationFrame(W)}const F=new ResizeObserver(R.current);F.observe(D),R.current();let j=null;const z=W=>{D.setPointerCapture(W.pointerId),j={id:W.pointerId,x:W.clientX,y:W.clientY,downX:W.clientX,downY:W.clientY,moved:!1}},q=W=>{var le,re;if((j==null?void 0:j.id)!==W.pointerId)return;const ae=W.clientX-j.x,me=W.clientY-j.y;Math.hypot(W.clientX-j.downX,W.clientY-j.downY)>4&&(j.moved=!0),W.shiftKey||W.buttons===2?(v.current.x+=ae/D.clientWidth*2,v.current.y-=me/D.clientHeight*2):(v.current.yaw+=ae*.007,v.current.pitch=Math.max(-1.55,Math.min(1.55,v.current.pitch+me*.007))),f.current={...v.current},j.x=W.clientX,j.y=W.clientY,(re=(le=y.current).onCameraChange)==null||re.call(le,{...v.current}),R.current()},ie=W=>{if((j==null?void 0:j.id)!==W.pointerId)return;const ae=!j.moved&&W.button===0;if(j=null,ae&&y.current.onSelect&&S.current.frame){const me=D.getBoundingClientRect(),le=Math.min(2,window.devicePixelRatio||1),re=(W.clientX-me.left)*le,ze=(W.clientY-me.top)*le,Ae=D.width,qe=D.height,Re=S.current.frame.particles,Ce=S.current.show,Pe=U();let Ge=null,tt=16*le;for(let Xe=0;Xe<Re.length;Xe+=4){if(!Ce[Re[Xe+3]])continue;const[ot,$e]=Un(Re[Xe],Re[Xe+1],Re[Xe+2],v.current,Ae,qe,Pe),Ct=Math.hypot(ot-re,$e-ze);Ct<tt&&(tt=Ct,Ge=Xe/4)}y.current.onSelect(Ge)}},pe=W=>{var ae,me;W.preventDefault(),v.current.zoom=Math.min(3.5,Math.max(.33,v.current.zoom*Math.exp(-W.deltaY*.001))),f.current={...v.current},(me=(ae=y.current).onCameraChange)==null||me.call(ae,{...v.current}),R.current()},Oe=W=>W.preventDefault(),Z=W=>{var me,le;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","0"].includes(W.key))return;W.preventDefault();const ae=f.current;W.key==="0"&&(f.current={...ir.iso}),W.key==="ArrowLeft"&&(ae.yaw-=.14),W.key==="ArrowRight"&&(ae.yaw+=.14),W.key==="ArrowUp"&&(ae.pitch=Math.max(-1.55,ae.pitch-.14)),W.key==="ArrowDown"&&(ae.pitch=Math.min(1.55,ae.pitch+.14)),(W.key==="+"||W.key==="-")&&(ae.zoom=Math.min(3.5,Math.max(.33,ae.zoom*(W.key==="+"?1.15:.87)))),(le=(me=y.current).onCameraChange)==null||le.call(me,{...f.current}),I()};return D.addEventListener("pointerdown",z),D.addEventListener("pointermove",q),D.addEventListener("pointerup",ie),D.addEventListener("pointercancel",ie),D.addEventListener("wheel",pe,{passive:!1}),D.addEventListener("contextmenu",Oe),D.addEventListener("keydown",Z),D._animate=I,()=>{cancelAnimationFrame(g.current),F.disconnect(),K.free(),D.removeEventListener("pointerdown",z),D.removeEventListener("pointermove",q),D.removeEventListener("pointerup",ie),D.removeEventListener("pointercancel",ie),D.removeEventListener("wheel",pe),D.removeEventListener("contextmenu",Oe),D.removeEventListener("keydown",Z)}},[]),ee.useEffect(()=>{S.current={frame:t,show:e,showBoxes:n,showHash:i,hashCellSize:a,selectedId:l,followSelected:u,trails:h},R.current()},[t,e,n,i,a,l,u,h]),ee.useEffect(()=>{var b,N,w,D;f.current={...ir.iso},(N=(b=m.current)==null?void 0:b._animate)==null||N.call(b),(D=(w=x.current)==null?void 0:w._animate)==null||D.call(w)},[s]),ee.useEffect(()=>{var b,N,w,D,H,K;r&&(f.current=r.preset==="fit"?rC(S.current.frame,v.current):{...ir[r.preset]},(N=(b=y.current).onCameraChange)==null||N.call(b,{...f.current}),(D=(w=m.current)==null?void 0:w._animate)==null||D.call(w),(K=(H=x.current)==null?void 0:H._animate)==null||K.call(H))},[r==null?void 0:r.id]),ee.useEffect(()=>{d&&(v.current={...d.view},f.current={...d.view},R.current())},[d==null?void 0:d.version]),c.jsxs(c.Fragment,{children:[c.jsx("canvas",{ref:m,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0}),c.jsx("canvas",{ref:x,className:"scene-canvas","aria-label":"Interactive 3D particle distribution",tabIndex:0,hidden:!0}),c.jsx("canvas",{ref:M,className:"scene-overlay","aria-hidden":"true"}),A&&c.jsx("span",{role:"status",className:"scene-message",children:A})]})}const ar={count:3200,preset:"collision",solver:"tree",seed:42,primary:1e3,ratio:1,scale:420,separation:4e3,speed:1e3,impact:0,dt:4,softening:35,theta:.5,sigma:0,smoothing:120,link:125,leaf:8,depth:20,adaptive:!1,min_dt:.25,eta:.08},de=(t,e=0)=>t==null?"—":t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e});async function vn(t,e){const n=await fetch(t,e);if(!n.ok){const i=await n.json().catch(()=>null),a=i==null?void 0:i.detail;throw new Error(typeof a=="string"?a:Array.isArray(a)?a.map(s=>s.loc.at(-1)+" "+s.msg).join(". "):"The simulation server returned "+n.status+".")}return n}async function vr(t,e,n,i=3){const s=await(await vn("/api/runs/"+t+"/frame?steps="+e+"&show_boxes="+n+"&octree_depth="+i,{method:"POST"})).arrayBuffer(),r=new DataView(s).getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r)));return{stats:l.stats,particles:new Float32Array(s,4+r,4*l.count),boxes:new Float32Array(s,4+r+16*l.count,4*l.boxes)}}function td({history:t,field:e,label:n,unit:i,color:a,scale:s=1,markerTime:r,markerLabel:l}){var h;const o=ee.useRef(null);ee.useEffect(()=>{const p=o.current;function d(){const x=Math.min(window.devicePixelRatio||1,2),M=p.clientWidth,v=p.clientHeight;if(!M||!v)return;p.width=M*x,p.height=v*x;const f=p.getContext("2d");f.scale(x,x);const g=5,S=M-57,y=9,R=v-22,A=t.map(z=>z[e]*s);if(!A.length)return;const _=Math.min(...A),b=Math.max(...A),N=Math.max(b-_,Math.abs(b)*.01,1e-5),w=_-N*.15,D=w+N*1.3,H=t[0].time,K=t.at(-1).time,U=H,X=Math.max(H+4,K),I=z=>g+(t[z].time-U)/(X-U)*(S-g),F=z=>R-(z-w)/(D-w)*(R-y);f.font="10px ui-monospace, monospace",f.fillStyle="#96adbf",f.lineWidth=1,f.strokeStyle="#263949";for(let z=0;z<3;z++){const q=y+(R-y)*z/2;f.beginPath(),f.moveTo(g,q),f.lineTo(S,q),f.stroke();const ie=D-(D-w)*z/2;f.fillText(Math.abs(ie)<.05&&ie!==0?ie.toExponential(1):de(ie,Math.abs(ie)>10?0:2),S+6,q+3)}f.fillText(de(H)+" Myr",g,v-4),f.textAlign="right",f.fillText(de(X)+" Myr",S,v-4),f.textAlign="left";const j=f.createLinearGradient(0,y,0,R);if(j.addColorStop(0,a+"4a"),j.addColorStop(1,a+"03"),f.beginPath(),A.forEach((z,q)=>q?f.lineTo(I(q),F(z)):f.moveTo(I(q),F(z))),f.lineTo(I(A.length-1),R),f.lineTo(g,R),f.closePath(),f.fillStyle=j,f.fill(),f.beginPath(),A.forEach((z,q)=>q?f.lineTo(I(q),F(z)):f.moveTo(I(q),F(z))),f.strokeStyle=a,f.lineWidth=1.7,f.stroke(),f.beginPath(),f.arc(I(A.length-1),F(A.at(-1)),3,0,Math.PI*2),f.fillStyle=a,f.fill(),r!=null&&r>=H&&r<=K){const z=g+(r-U)/(X-U)*(S-g);f.save(),f.strokeStyle="#ffd866",f.lineWidth=1.2,f.setLineDash([3,3]),f.beginPath(),f.moveTo(z,y),f.lineTo(z,R),f.stroke(),f.setLineDash([]),f.fillStyle="#ffd866",f.font="9px Inter, sans-serif",f.fillText(l??"Closest approach",Math.min(z+4,S-64),y+9),f.restore()}}const m=new ResizeObserver(d);return m.observe(p),d(),()=>m.disconnect()},[t,e,a,s,r,l]);const u=(h=t.at(-1))==null?void 0:h[e];return c.jsxs("section",{className:"panel trend",children:[c.jsxs("div",{className:"trend-top",children:[c.jsxs("h3",{children:[c.jsx("span",{className:"dot",style:{background:a}}),n]}),c.jsx("span",{children:i})]}),c.jsx("p",{className:"trend-value",children:u==null?"—":s===100&&u!==0&&Math.abs(u*100)<.001?(u*100).toExponential(2):de(u*s,e==="drift"?3:0)}),c.jsx("canvas",{ref:o,role:"img","aria-label":n+" over simulated time"})]})}const V0={cyan:[[9,18,30],[21,56,87],[34,124,145],[127,201,185],[245,233,170]],viridis:[[68,1,84],[59,82,139],[33,145,140],[94,201,98],[253,231,37]],magma:[[0,0,4],[81,18,124],[183,55,121],[252,137,97],[252,253,191]],inferno:[[0,0,4],[87,16,110],[188,55,84],[249,142,9],[252,255,164]]},k0=[[79,154,243],[34,61,108],[17,27,37],[116,71,50],[255,209,149]];function Pl({data:t,maxValue:e,residual:n=!1,colorMap:i="cyan",showSlice:a=!1}){const s=ee.useRef(null);if(ee.useEffect(()=>{if(!t)return;const h=t.bins,p=s.current.getContext("2d"),d=p.createImageData(h,h),m=e??t.values.reduce((M,v)=>Math.max(M,Math.abs(v)),0),x=n?k0:V0[i];for(let M=0;M<h;M++)for(let v=0;v<h;v++){const f=4*(M*h+v),g=t.values[(h-1-M)*h+v],S=n?2+(m?g/m*2:0):m?Math.log1p(g)/Math.log1p(m)*4:0,y=Math.min(3,Math.floor(S)),R=S-y;for(let A=0;A<3;A++)d.data[f+A]=x[y][A]*(1-R)+x[y+1][A]*R;d.data[f+3]=255}p.putImageData(d,0,0)},[t,e,n,i]),!t)return c.jsx("div",{className:"heat-empty",children:"Generate a projection from the active simulation."});const r=(n?k0:V0[i]).map(h=>`rgb(${h.join(",")})`).join(","),l=Math.floor(t.bins/2),o=a?t.values.slice(l*t.bins,(l+1)*t.bins):[],u=o.length?Math.max(1e-12,...o.map(Math.abs)):1;return c.jsxs("div",{className:"heat-view",children:[c.jsx("canvas",{ref:s,width:t.bins,height:t.bins,role:"img","aria-label":"Projected mass density"}),c.jsxs("div",{className:"heat-meta",children:[c.jsxs("span",{children:["−",de(t.radius)," to +",de(t.radius)," kpc"]}),c.jsxs("span",{children:[de(t.time)," Myr · ",n?"linear ΔΣ":"log(1 + Σ)"]})]}),c.jsx("div",{className:"heat-scale "+(n?"residual":""),style:{background:`linear-gradient(90deg,${r})`}}),a&&o.length>0&&c.jsxs("svg",{className:"slice-chart",viewBox:"0 0 320 68","aria-label":"Central density cross-section",children:[c.jsx("line",{x1:6,x2:314,y1:56,y2:56,stroke:"rgba(148,179,214,.2)"}),c.jsx("polyline",{fill:"none",stroke:"#38bdf8",strokeWidth:"1.6",points:o.map((h,p)=>`${6+p/(o.length-1)*308},${56-(n?h/u*22+22:Math.log1p(Math.max(0,h))/Math.log1p(u)*46)}`).join(" ")}),c.jsxs("text",{x:6,y:66,fill:"#8ea4bb",fontSize:"8",fontFamily:"var(--mono)",children:["−",de(t.radius)," kpc"]}),c.jsx("text",{x:160,y:66,textAnchor:"middle",fill:"#8ea4bb",fontSize:"8",fontFamily:"var(--mono)",children:"Central cross-section"}),c.jsxs("text",{x:314,y:66,textAnchor:"end",fill:"#8ea4bb",fontSize:"8",fontFamily:"var(--mono)",children:["+",de(t.radius)," kpc"]})]})]})}const uC="modulepreload",fC=function(t){return"/"+t},j0={},X0=function(e,n,i){let a=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(n.map(o=>{if(o=fC(o),o in j0)return;j0[o]=!0;const u=o.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":uC,u||(p.as="script"),p.crossOrigin="",p.href=o,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((d,m)=>{p.addEventListener("load",d),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${o}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return a.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function dC({report:t}){const e=ee.useRef(null),[n,i]=ee.useState(!1),[a,s]=ee.useState(!1);async function r(){const{default:l}=await X0(async()=>{const{default:o}=await import("./plotly-basic.min-BuKEIiMu.js").then(u=>u.p);return{default:o}},[]);e.current&&await l.downloadImage(e.current,{format:"png",filename:"gravity-benchmark",scale:3})}return ee.useEffect(()=>{const l=e.current,o=[...t.matchAll(/(\d+) particles: force error ([\d.]+)% \| tree ([\d.]+) ms \+ force ([\d.]+) ms \| direct ([\d.]+) ms/g)];if(!o.length)return;const u=o.map(d=>Number(d[1]).toLocaleString());let h=!1,p=()=>{};return X0(async()=>{const{default:d}=await import("./plotly-basic.min-BuKEIiMu.js").then(m=>m.p);return{default:d}},[]).then(({default:d})=>{if(h)return;p=()=>d.purge(l);const m=[{type:"bar",name:"Barnes–Hut build + walk",x:u,y:o.map(M=>Number(M[3])+Number(M[4])),marker:{color:"#73cedf"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"},{type:"bar",name:"Direct gravity",x:u,y:o.map(M=>Number(M[5])),marker:{color:"#efbc75"},hovertemplate:"%{y:.2f} ms<extra>%{fullData.name}</extra>"}],x={gridcolor:"#293947",zerolinecolor:"#384c5d",automargin:!0};return d.newPlot(l,m,{paper_bgcolor:"#111b25",plot_bgcolor:"#111b25",font:{color:"#dceaf2",size:11},margin:{l:65,r:22,t:26,b:76},barmode:"group",bargap:.28,xaxis:{...x,title:{text:"Particles"},type:"category"},yaxis:{...x,title:{text:"Force computation (ms)"}},legend:{orientation:"h",x:0,y:1.12},hovermode:"closest"},{responsive:!0,displayModeBar:!1}).then(()=>{h||s(!0)})}).catch(()=>{h||i(!0)}),()=>{h=!0,p()}},[t]),c.jsxs(c.Fragment,{children:[n&&c.jsx("p",{role:"status",children:"Plot unavailable. The measured timings are listed below."}),c.jsx("div",{className:"benchmark",ref:e,"aria-label":"Measured gravity runtime comparison"}),a&&c.jsx("div",{children:c.jsx("button",{type:"button",className:"button",onClick:()=>void r(),children:"Download chart PNG"})})]})}const jh=["#77dceb","#ffbf72","#c1a8ff","#8fdf96","#ff90aa"],GS=[["rmse","Map error (κ RMSE)"],["interval_scatter","Simulated scatter events per interval"],["separation","3D halo separation (kpc)"],["central_density","Central density (M☉/kpc³)"]];function hC({tracks:t,selected:e,onSelect:n,metric:i}){var h;const a=t[0].snapshots.map(p=>p.time),s=a[0],r=a.at(-1),l=Math.max(1e-12,...t.flatMap(p=>p.snapshots.map(d=>d[i]))),o=p=>63+550*(p-s)/Math.max(1,r-s),u=p=>150-116*p/l;return c.jsxs("svg",{className:"history-chart",viewBox:"0 0 635 184","aria-label":(h=GS.find(p=>p[0]===i))==null?void 0:h[1],children:[[0,.25,.5,.75,1].map(p=>c.jsxs("g",{children:[c.jsx("line",{x1:63,x2:613,y1:u(p*l),y2:u(p*l)}),c.jsx("text",{x:56,y:u(p*l)+3,textAnchor:"end",children:Number((p*l).toPrecision(3)).toLocaleString("en-US",{maximumFractionDigits:3})})]},p)),c.jsx("line",{className:"history-cursor",x1:o(e),x2:o(e),y1:29,y2:151}),c.jsxs("text",{x:63,y:170,children:[de(s)," Myr"]}),c.jsxs("text",{x:613,y:170,textAnchor:"end",children:[de(r)," Myr"]}),t.map((p,d)=>c.jsxs("g",{children:[c.jsx("polyline",{fill:"none",stroke:jh[d],strokeWidth:"2",points:p.snapshots.map(m=>o(m.time)+","+u(m[i])).join(" ")}),p.snapshots.map(m=>c.jsx("circle",{cx:o(m.time),cy:u(m[i]),r:m.time===e?5:3,fill:jh[d],onClick:()=>n(m.time),children:c.jsxs("title",{children:[de(m.time)," Myr · ",m[i]]})},m.time))]},p.sigma))]})}function pC({tracks:t,ranked:e,selected:n,onSelect:i,metric:a,coreRadius:s,download:r}){const[l,o]=ee.useState("rmse"),u=t[0].snapshots.map(h=>h.time);return c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Collision timeline"})}),c.jsxs("div",{className:"workspace-form",children:[c.jsxs("div",{className:"timeline-controls",children:[c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Snapshot viewed"}),c.jsx("select",{value:n,onChange:h=>i(Number(h.target.value)),children:u.map(h=>c.jsxs("option",{value:h,children:[de(h)," Myr"]},h))})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Plot"}),c.jsx("select",{value:l,onChange:h=>o(h.target.value),children:GS.map(([h,p])=>c.jsx("option",{value:h,children:p},h))})]}),c.jsx("button",{className:"button",onClick:r,children:"Download comparison report"})]}),c.jsx("div",{className:"history-key",children:t.map((h,p)=>c.jsx("span",{style:{color:jh[p]},children:h.sigma===0?"CDM":"SIDM "+h.sigma+" cm²/g"},h.sigma))}),c.jsx(hC,{tracks:t,selected:n,onSelect:i,metric:l}),c.jsxs("p",{className:"muted",children:["Central density is averaged within ",s," kpc of the system centre of mass. The first scatter interval starts at simulation time zero. A passage is labelled only once the simulation resolves a minimum in halo separation."]}),c.jsx("div",{className:"matcher-table",children:c.jsxs("table",{children:[c.jsxs("caption",{children:["Closest snapshots by ",a==="rmse"?"κ RMSE":"uncertainty-scaled RMSE"]}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Model"}),c.jsx("th",{children:"Time (Myr)"}),c.jsx("th",{children:"Stage"}),c.jsx("th",{children:"Error"})]})}),c.jsx("tbody",{children:e.slice(0,8).map(h=>{const p=t[h.track].snapshots[h.snapshot];return c.jsxs("tr",{children:[c.jsx("td",{children:p.sigma===0?"CDM":"SIDM "+p.sigma}),c.jsx("td",{children:c.jsx("button",{className:"candidate-button","aria-pressed":p.time===n,onClick:()=>i(p.time),children:de(p.time)})}),c.jsx("td",{children:p.stage}),c.jsx("td",{children:de(h.score,4)})]},h.track+"-"+h.snapshot)})})]})}),c.jsxs("details",{children:[c.jsx("summary",{children:"Initial conditions and numerical checks"}),c.jsx("ul",{children:t.map(h=>c.jsxs("li",{children:[h.sigma===0?"CDM":"SIDM "+h.sigma+" cm²/g"," · seed ",h.initial_conditions.seed," · ",de(h.initial_conditions.count)," particles · first passage ",h.first_passage===null?"unresolved":de(h.first_passage)+" Myr",h.validation?" · "+h.validation.status:""]},h.sigma))})]})]})]})}const mC="https://archive.stsci.edu/prepds/frontier/lensmodels/",gC="https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits";function nd({title:t,values:e,bins:n,radius:i,low:a,high:s,residual:r=!1}){const l=ee.useRef(null);return ee.useEffect(()=>{const o=l.current.getContext("2d"),u=o.createImageData(n,n),h=r?[[90,159,243],[24,36,45],[255,184,112]]:[[12,23,37],[47,138,158],[247,236,171]];for(let p=0;p<n;p++)for(let d=0;d<n;d++){const m=e[(n-1-p)*n+d];if(m===null)continue;const x=s>a?Math.max(0,Math.min(1,(m-a)/(s-a))):.5,M=(r?x:Math.asinh(8*x)/Math.asinh(8))*2,v=Math.min(1,Math.floor(M)),f=M-v,g=(p*n+d)*4;for(let S=0;S<3;S++)u.data[g+S]=h[v][S]*(1-f)+h[v+1][S]*f;u.data[g+3]=255}o.putImageData(u,0,0)},[e,n,a,s,r]),c.jsxs("section",{className:"panel lens-map",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:t})}),c.jsxs("div",{className:"heat-view",children:[c.jsx("canvas",{ref:l,width:n,height:n,role:"img","aria-label":t}),c.jsx("div",{className:"heat-scale "+(r?"residual":"")}),c.jsxs("div",{className:"heat-meta",children:[c.jsx("span",{children:de(a,2)}),c.jsx("span",{children:r?"Δκ":"κ"}),c.jsx("span",{children:de(s,2)})]}),c.jsxs("p",{className:"muted",children:["±",de(i)," kpc per axis"]})]})]})}function $s({label:t,name:e,min:n,max:i,value:a,step:s="any",required:r=!0}){return c.jsxs("label",{className:"field",children:[c.jsx("span",{children:t}),c.jsx("input",{name:e,type:"number",min:n,max:i,step:s,defaultValue:a,required:r})]})}function vC({onRecord:t}){const[e,n]=ee.useState("normalized"),[i,a]=ee.useState(!1),[s,r]=ee.useState(0),[l,o]=ee.useState(""),[u,h]=ee.useState(null);async function p(g){g.preventDefault();const S=new FormData(g.currentTarget);S.get("ra")===""&&S.delete("ra"),S.get("dec")===""&&S.delete("dec");for(const A of["uncertainty","footprint"]){const _=S.get(A);_ instanceof File&&!_.name&&_.size===0&&S.delete(A)}const y=S.get("primary");if(y instanceof File&&y.size>128*1024**2){o("Choose a FITS file under 128 MiB.");return}const R=S.get("simulation");if(R instanceof File&&R.size>16*1024**2){o("Choose a simulation JSON under 16 MiB.");return}a(!0),o(""),h(null);try{const A=await(await vn("/api/public-data/compare-convergence",{method:"POST",body:S})).json(),_=A.ranked[0];r(_?A.tracks[_.track].snapshots[_.snapshot].time:A.time),h(A),A.record_id&&(t==null||t(A.record_id))}catch(A){o(A.message)}finally{a(!1)}}function d(){const g=URL.createObjectURL(new Blob([JSON.stringify(u)],{type:"application/json"})),S=document.createElement("a");S.href=g,S.download="lensing-comparison-report.json",S.click(),setTimeout(()=>URL.revokeObjectURL(g),1e3)}const m=(u==null?void 0:u.tracks.map(g=>g.snapshots.find(S=>S.time===s)??g.snapshots.at(-1)))??[],x=u?[...u.observed,...m.flatMap(g=>g.map)].filter(g=>g!==null):[],M=Math.min(0,...x),v=Math.max(0,...x),f=u?Math.max(...m.flatMap(g=>g.residual.map(S=>Math.abs(S??0)))):0;return c.jsxs("div",{className:"matcher-grid",children:[c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Comparison inputs"})}),c.jsxs("form",{className:"workspace-form lens-form",onSubmit:p,children:[c.jsxs("div",{className:"lens-links",children:[c.jsx("a",{href:gC,target:"_blank",rel:"noreferrer",children:"Abell 2744 κ FITS"}),c.jsx("a",{href:mC,target:"_blank",rel:"noreferrer",children:"Hubble Frontier Fields archive"})]}),c.jsx("p",{className:"muted",children:"Select the JSON you downloaded from Simulation and a published κ map. The lens settings start with the values for Abell 2744 CATS v4.1."}),c.jsxs("fieldset",{disabled:i,className:"lens-fields",children:[c.jsxs("label",{className:"field file-field",children:[c.jsx("span",{children:"Downloaded simulation (.json)"}),c.jsx("input",{name:"simulation",type:"file",accept:".json,application/json","aria-describedby":"simulation-file-help",required:!0}),c.jsx("small",{id:"simulation-file-help",children:"From Simulation → Download simulation JSON."})]}),c.jsxs("label",{className:"field file-field",children:[c.jsx("span",{children:"Public convergence map (.fits or .fits.gz)"}),c.jsx("input",{name:"primary",type:"file",accept:".fits,.fits.gz,.fit,.fit.gz,.fts,.fts.gz,application/fits",required:!0})]}),c.jsx($s,{label:"Lens redshift",name:"lens_z",min:.001,max:5,value:.308}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Map calibration"}),c.jsxs("select",{value:e,onChange:g=>n(g.target.value),children:[c.jsx("option",{value:"normalized",children:"Geometry normalized to Dls / Ds = 1"}),c.jsx("option",{value:"source",children:"Specified source redshift"})]})]}),e==="source"?c.jsx($s,{label:"Map source redshift",name:"source_z",min:.001,max:20,value:3}):c.jsx("input",{type:"hidden",name:"source_z",value:"0"}),c.jsxs("details",{children:[c.jsx("summary",{children:"Map alignment and optional FITS files"}),c.jsxs("div",{className:"lens-advanced",children:[c.jsx($s,{label:"Smoothing σ (kpc)",name:"smoothing",min:10,max:300,value:75}),c.jsxs("label",{className:"field file-field",children:[c.jsx("span",{children:"κ uncertainty FITS (optional)"}),c.jsx("input",{name:"uncertainty",type:"file",accept:".fits,.fits.gz"})]}),c.jsxs("label",{className:"field file-field",children:[c.jsx("span",{children:"Valid-pixel mask FITS (optional)"}),c.jsx("input",{name:"footprint",type:"file",accept:".fits,.fits.gz"})]}),c.jsx("p",{className:"muted",children:"Uncertainty pixels must contain σ(κ). Mask pixels use 1 for valid sky and 0 elsewhere."}),c.jsx($s,{label:"Merger-axis angle, east toward north (°)",name:"angle",min:-180,max:180,value:0}),c.jsx($s,{label:"Centre RA, ICRS (°)",name:"ra",min:0,max:359.999999,required:!1}),c.jsx($s,{label:"Centre Dec, ICRS (°)",name:"dec",min:-89.999999,max:89.999999,required:!1}),c.jsx("p",{className:"muted",children:"Leave both coordinates blank to use the FITS image centre."})]})]})]}),c.jsx("button",{className:"button primary",type:"submit",disabled:i,children:"Compare files"}),i&&c.jsx("p",{role:"status",children:"Aligning the public map and scoring your saved snapshots…"}),l&&c.jsx("p",{className:"matcher-error",role:"alert",children:l})]})]}),c.jsx("div",{className:"projection-results",children:u?c.jsxs(c.Fragment,{children:[c.jsx(pC,{tracks:u.tracks,ranked:u.ranked,metric:u.ranking_metric,selected:s,onSelect:r,coreRadius:u.core_radius,download:d}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Comparison results"})}),c.jsxs("div",{className:"workspace-form",children:[c.jsxs("p",{className:"lens-filename",children:["Simulation file · ",u.simulation_file]}),c.jsxs("p",{className:"lens-filename",children:["Public FITS · ",u.name]}),u.record_id&&c.jsxs("p",{className:"muted",children:["Research record ",u.record_id]}),u.near_matches&&c.jsxs("p",{className:"muted",children:[de(u.near_matches.count)," snapshots within 5% of the lowest error, from ",de(u.near_matches.min_time)," to ",de(u.near_matches.max_time)," Myr, at σ/m ",u.near_matches.sigmas.join(", ")," cm²/g. This range describes the searched snapshots. A formal confidence interval needs a calibrated observation model."]}),u.ranked.length===0&&c.jsx("p",{className:"matcher-error",children:"The simulation file reports failed numerical checks for every track. You can still inspect their snapshots."}),u.ranking_stability&&c.jsxs("p",{className:"muted",children:["Under resampling of ",u.ranking_stability.blocks," spatial blocks, the middle 90% of top-ranked times was ",u.ranking_stability.time_quantiles_myr.map(g=>de(g)).join("–")," Myr. Selection frequencies ",u.ranking_stability.model_selection_frequency.map(g=>(g.sigma===0?"CDM":"SIDM "+g.sigma)+" "+de(g.fraction*100)+"%").join(" · "),". These describe ranking stability under the resampling assumptions."]}),c.jsxs("p",{className:"muted",children:["Common sky coverage ",de(100*u.coverage,1),"% · Snapshot ",de(s)," Myr · Smoothing ",de(u.smoothing)," kpc"]}),c.jsxs("p",{className:"muted",children:["Lens z ",u.lens_z," · ",u.source_z?"Source z "+u.source_z:"Dls / Ds = 1"," · Centre ",de(u.ra,5),"°, ",de(u.dec,5),"°"]}),c.jsx("div",{className:"matcher-table",children:c.jsxs("table",{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Simulation"}),c.jsx("th",{children:"κ RMSE"}),c.jsx("th",{children:"Scatter events"}),c.jsx("th",{children:"Halo separation (kpc)"}),c.jsx("th",{children:"Central density (M☉/kpc³)"}),c.jsx("th",{children:"Mass in field (M☉)"})]})}),c.jsx("tbody",{children:m.map(g=>c.jsxs("tr",{children:[c.jsx("td",{children:g.sigma===0?"CDM":"SIDM · "+g.sigma+" cm²/g"}),c.jsx("td",{children:de(g.rmse,4)}),c.jsx("td",{children:de(g.scatter)}),c.jsx("td",{children:de(g.separation,1)}),c.jsx("td",{children:g.central_density.toExponential(2)}),c.jsx("td",{children:g.projected_mass.toExponential(2)})]},g.sigma))})]})}),c.jsx("p",{className:"muted",children:"Scatter events count simulated particle-pair interactions. RMSE measures the map difference for the chosen setup. The published reconstruction includes total lensing mass. The simulations include dark matter only. This comparison is exploratory."})]})]}),c.jsxs("div",{className:"matcher-maps",children:[c.jsx(nd,{title:"Published κ reconstruction",values:u.observed,bins:u.bins,radius:u.radius,low:M,high:v}),m.map(g=>c.jsx(nd,{title:g.sigma===0?"CDM convergence":"SIDM "+g.sigma+" convergence",values:g.map,bins:u.bins,radius:u.radius,low:M,high:v},g.sigma))]}),c.jsx("div",{className:"projection-pair",children:m.map(g=>c.jsx(nd,{title:g.sigma===0?"CDM − published":"SIDM "+g.sigma+" − published",values:g.residual,bins:u.bins,radius:u.radius,low:-f,high:f,residual:!0},g.sigma))})]}):c.jsx("section",{className:"panel workspace-form matcher-empty",children:c.jsx("p",{children:"Upload both files to see side-by-side maps, match scores, and the collision timeline."})})})]})}function W0({item:t}){return c.jsxs("article",{className:"source-entry",children:[c.jsx("h3",{children:c.jsx("a",{href:t.url,target:"_blank",rel:"noreferrer",children:t.title})}),c.jsxs("p",{className:"muted",children:[t.authors," · ",t.date," · ",t.version]}),c.jsx("p",{children:t.summary}),c.jsxs("details",{children:[c.jsx("summary",{children:"Source details"}),c.jsxs("dl",{children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Quantities and units"}),c.jsxs("dd",{children:[t.quantities.join(", ")," · ",t.units]})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Assumptions"}),c.jsx("dd",{children:t.assumptions})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Scope"}),c.jsx("dd",{children:t.range})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Uncertainty"}),c.jsx("dd",{children:t.uncertainty})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Validation status"}),c.jsx("dd",{children:t.validation})]})]})]})]})}function _C({recordId:t}){const[e,n]=ee.useState([]),[i,a]=ee.useState(null),[s,r]=ee.useState(null),[l,o]=ee.useState(""),[u,h]=ee.useState(t),[p,d]=ee.useState(null),[m,x]=ee.useState(""),[M,v]=ee.useState(!1);ee.useEffect(()=>{const g=new AbortController;return vn("/api/research/evidence",{signal:g.signal}).then(S=>S.json()).then(n).catch(S=>{g.signal.aborted||x(S.message)}),vn("/api/research/benchmark",{signal:g.signal}).then(S=>S.json()).then(a).catch(S=>{g.signal.aborted||x(S.message)}),vn("/api/research/model",{signal:g.signal}).then(S=>S.json()).then(r).catch(()=>{}),()=>g.abort()},[]);async function f(g){g.preventDefault(),v(!0),x(""),d(null);try{const S=await vn("/api/research/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:l,record_id:u.trim()||null})});d(await S.json())}catch(S){x(S.message)}finally{v(!1)}}return c.jsxs("div",{className:"projection-results",children:[c.jsxs("div",{className:"secondary-grid research-layout",children:[c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Research assistant"})}),c.jsxs("form",{className:"workspace-form",onSubmit:f,children:[c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Question"}),c.jsx("textarea",{value:l,onChange:g=>o(g.target.value),required:!0,minLength:3,maxLength:1500,placeholder:"What does this map tell me about the merger?"})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Research record ID (optional)"}),c.jsx("input",{value:u,onChange:g=>h(g.target.value),maxLength:64})]}),c.jsx("button",{className:"button primary",disabled:M,children:M?"Finding evidence…":"Find evidence"}),m&&c.jsx("p",{role:"alert",className:"matcher-error",children:m})]}),p&&c.jsxs("div",{className:"workspace-form",children:[c.jsxs("p",{className:"muted",children:["Method: ",p.method]}),p.answer&&c.jsx("div",{className:"lesson-answer",style:{whiteSpace:"pre-wrap"},children:p.answer}),p.simulation_model&&c.jsxs("details",{children:[c.jsx("summary",{children:"Surrogate model summary (learn.py)"}),c.jsx("pre",{className:"validation-report",children:p.simulation_model})]}),p.unsupported&&c.jsx("p",{children:p.unsupported}),p.verified_facts&&c.jsxs("details",{open:!0,children:[c.jsx("summary",{children:"Recorded calculation results"}),c.jsx("pre",{className:"validation-report",children:JSON.stringify(p.verified_facts,null,2)})]}),p.evidence.map(g=>c.jsx(W0,{item:g},g.id))]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Numerical AI benchmark"})}),i&&c.jsxs("div",{className:"workspace-form",children:[c.jsxs("p",{children:[i.simulation_runs_used," of ",i.simulation_runs_screened," runs passed numerical screening. Training and testing used separate seed groups."]}),c.jsx("div",{className:"matcher-table",children:c.jsxs("table",{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Method"}),c.jsx("th",{children:"Correct"}),c.jsx("th",{children:"Accuracy range*"}),c.jsx("th",{children:"Batch inference (ms)"})]})}),c.jsx("tbody",{children:Object.entries(i.results).map(([g,S])=>c.jsxs("tr",{children:[c.jsx("td",{children:g}),c.jsxs("td",{children:[S.correct,"/",S.examples]}),c.jsxs("td",{children:[de(100*S.group_bootstrap_95[0]),"–",de(100*S.group_bootstrap_95[1]),"%"]}),c.jsx("td",{children:de(S.inference_ms,2)})]},g))})]})}),c.jsxs("p",{className:"muted",children:["*95% bootstrap intervals resampling ",i.test_seeds," held-out seed groups. ",i.scope,". Batch timing comes from one CPU run."]})]}),c.jsxs("div",{className:"workspace-form",style:{borderTop:"1px solid var(--edge)"},children:[c.jsx("h3",{children:"Simulation surrogate model (learn.py)"}),s!=null&&s.available?c.jsx("pre",{className:"validation-report",children:s.summary}):c.jsxs("p",{className:"muted",children:["No trained surrogate report found yet. Run ",c.jsx("code",{children:"python -m backend.learn --runs 100"})," locally to train ExtraTreesRegressor and populate this summary."]})]})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Scientific evidence"})}),c.jsx("div",{className:"workspace-form evidence-list",children:e.map(g=>c.jsx(W0,{item:g},g.id))})]})]})}function xC({cdm:t,sidm:e}){if(!t.length||!e.length)return null;const n=640,i=150,a=52,s=18,r=16,l=26,o=t.map(f=>f.time),u=o[0],h=Math.max(u+4,o.at(-1)),p=[...t.map(f=>f.separation),...e.map(f=>f.separation)],d=Math.min(...p),m=Math.max(d+10,...p),x=f=>a+(f-u)/(h-u)*(n-a-s),M=f=>i-l-(f-d)/(m-d)*(i-r-l),v=f=>f.map(g=>`${x(g.time)},${M(g.separation)}`).join(" ");return c.jsxs("svg",{className:"compare-chart",viewBox:`0 0 ${n} ${i}`,"aria-label":"CDM vs SIDM halo separation",children:[[0,.5,1].map(f=>{const g=r+(i-r-l)*f,S=m-(m-d)*f;return c.jsxs("g",{children:[c.jsx("line",{x1:a,x2:n-s,y1:g,y2:g,stroke:"rgba(148,179,214,.14)"}),c.jsx("text",{x:a-6,y:g+3,textAnchor:"end",fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:de(S)})]},f)}),c.jsxs("text",{x:a,y:i-6,fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:[de(u)," Myr"]}),c.jsxs("text",{x:n-s,y:i-6,textAnchor:"end",fill:"#8ea4bb",fontSize:"10",fontFamily:"var(--mono)",children:[de(h)," Myr"]}),c.jsx("polyline",{fill:"none",stroke:"#2ec4ff",strokeWidth:"2",points:v(t)}),c.jsx("polyline",{fill:"none",stroke:"#d170ff",strokeWidth:"2",strokeDasharray:"5 3",points:v(e)})]})}function SC(){const[t,e]=ee.useState(1.5),[n,i]=ee.useState(2e3),[a,s]=ee.useState(1e3),[r,l]=ee.useState(0),[o,u]=ee.useState(""),[h,p]=ee.useState(""),[d,m]=ee.useState(null),[x,M]=ee.useState(null),[v,f]=ee.useState([]),[g,S]=ee.useState([]),[y,R]=ee.useState(null),[A,_]=ee.useState(null),[b,N]=ee.useState(!1),[w,D]=ee.useState(!1),[H,K]=ee.useState(""),[U,X]=ee.useState(!0),[I,F]=ee.useState(null),[j,z]=ee.useState(null),[q,ie]=ee.useState(0),pe=ee.useRef(!1),Oe=ee.useRef(0),Z=ee.useRef(["",""]),W=(Re,Ce)=>{Re&&fetch("/api/runs/"+Re,{method:"DELETE"}).catch(()=>{}),Ce&&fetch("/api/runs/"+Ce,{method:"DELETE"}).catch(()=>{})};async function ae(){if(pe.current)return;pe.current=!0,D(!0),N(!1),K("");const Re={...ar,count:n,speed:a,impact:r,preset:"collision"};let Ce="",Pe="";try{const[Ge,tt]=await Promise.all([vn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Re,sigma:0})}),vn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Re,sigma:t})})]);Ce=(await Ge.json()).id,Pe=(await tt.json()).id;const[Xe,ot]=await Promise.all([vr(Ce,0,!1),vr(Pe,0,!1)]);W(Z.current[0],Z.current[1]),Z.current=[Ce,Pe],u(Ce),p(Pe),m(Xe),M(ot),f([Xe.stats]),S([ot.stats]),R(null),_(null)}catch(Ge){W(Ce,Pe),K(Ge.message)}finally{pe.current=!1,D(!1)}}ee.useEffect(()=>(ae(),()=>W(Z.current[0],Z.current[1])),[]);async function me(Re){if(!(pe.current||!o||!h)){pe.current=!0,D(!0);try{const[Ce,Pe]=await Promise.all([vr(o,Re,!1),vr(h,Re,!1)]);m(Ce),M(Pe),Re&&(f(Ge=>[...Ge.slice(-599),Ce.stats]),S(Ge=>[...Ge.slice(-599),Pe.stats]))}catch(Ce){K(Ce.message),N(!1)}finally{pe.current=!1,D(!1)}}}ee.useEffect(()=>{if(!b||w||!o||!h)return;const Re=window.setTimeout(()=>void me(4),90);return()=>clearTimeout(Re)},[b,w,o,h]);async function le(){if(!(!o||!h))try{const[Re,Ce]=await Promise.all([vn(`/api/runs/${o}/density?axis=2&bins=96&radius=4500`).then(Pe=>Pe.json()),vn(`/api/runs/${h}/density?axis=2&bins=96&radius=4500`).then(Pe=>Pe.json())]);R(Re),_(Ce)}catch(Re){K(Re.message)}}const re=d==null?void 0:d.stats,ze=x==null?void 0:x.stats,Ae=y&&A?Math.max(...y.values,...A.values):void 0,qe=re&&ze?ze.separation-re.separation:void 0;return c.jsxs("div",{className:"compare-lab",children:[c.jsxs("section",{className:"panel compare-controls",children:[c.jsxs("div",{className:"compare-bar",children:[c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"SIDM σ/m (cm²/g)"}),c.jsx("input",{type:"number",min:.1,max:5,step:.1,value:t,onChange:Re=>e(Number(Re.target.value))})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Particles"}),c.jsx("input",{type:"number",min:256,max:8e3,step:256,value:n,onChange:Re=>i(Number(Re.target.value))})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Velocity (km/s)"}),c.jsx("input",{type:"number",min:0,max:5e3,step:100,value:a,onChange:Re=>s(Number(Re.target.value))})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Impact (kpc)"}),c.jsx("input",{type:"number",min:0,max:5e3,step:50,value:r,onChange:Re=>l(Number(Re.target.value))})]}),c.jsx("button",{className:"button primary",disabled:w,onClick:()=>void ae(),children:"Apply & reset"})]}),c.jsxs("div",{className:"transport",children:[c.jsx("button",{className:"button playback",disabled:!o||!h,onClick:()=>N(!b),children:b?"Pause":re!=null&&re.step?"Resume":"Play"}),c.jsx("button",{className:"button transport-control",disabled:b||w||!o,onClick:()=>void me(1),children:"Single step"}),c.jsx("button",{className:"button transport-control",onClick:()=>X(Re=>!Re),"aria-pressed":U,children:U?"Shared camera":"Independent camera"}),c.jsx("button",{className:"button transport-control",onClick:()=>ie(Re=>Re+1),children:"Reset views"}),c.jsx("button",{className:"button transport-control",disabled:!o||w,onClick:()=>void le(),children:"Compare density"}),c.jsxs("div",{className:"clock",children:[c.jsx("span",{children:"T"})," ",de(re==null?void 0:re.time)," ",c.jsx("small",{children:"Myr"}),c.jsx("b",{})," ",c.jsx("span",{children:"STEP"})," ",de(re==null?void 0:re.step)]})]})]}),H&&c.jsxs("div",{className:"error",role:"alert",children:[c.jsx("span",{children:H}),c.jsx("button",{onClick:()=>K(""),children:"×"})]}),c.jsxs("div",{className:"compare-grid",children:[c.jsxs("section",{className:"panel view-panel",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"CDM"}),c.jsx("span",{className:"viewport-tag",children:"σ/m = 0"}),c.jsx("span",{className:"compare-metric",children:re?de(re.separation/1e3,2)+" Mpc":"—"})]}),c.jsxs("div",{className:"scene-wrap compare-scene",children:[c.jsx(kh,{frame:d,show:[!0,!0],showBoxes:!1,reset:q,externalCamera:U?I:null,onCameraChange:U?Re=>{Oe.current+=1,z({view:Re,version:Oe.current})}:void 0}),c.jsx("div",{className:"viewport-top",children:c.jsx("span",{className:"status-chip",children:"INDEPENDENT RUN"})})]}),c.jsxs("dl",{className:"compare-stats",children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Energy drift"}),c.jsx("dd",{children:re?de(re.drift*100,3)+"%":"—"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Scatter events"}),c.jsx("dd",{children:de(re==null?void 0:re.scatter)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"FoF groups"}),c.jsx("dd",{children:de(re==null?void 0:re.groups)})]})]})]}),c.jsxs("section",{className:"panel view-panel",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"SIDM"}),c.jsxs("span",{className:"viewport-tag",children:["σ/m = ",t," cm²/g"]}),c.jsx("span",{className:"compare-metric",children:ze?de(ze.separation/1e3,2)+" Mpc":"—"})]}),c.jsxs("div",{className:"scene-wrap compare-scene",children:[c.jsx(kh,{frame:x,show:[!0,!0],showBoxes:!1,reset:q,externalCamera:U?j:null,onCameraChange:U?Re=>{Oe.current+=1,F({view:Re,version:Oe.current})}:void 0}),c.jsx("div",{className:"viewport-top",children:c.jsx("span",{className:"status-chip",children:"INDEPENDENT RUN"})})]}),c.jsxs("dl",{className:"compare-stats",children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Energy drift"}),c.jsx("dd",{children:ze?de(ze.drift*100,3)+"%":"—"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Scatter events"}),c.jsx("dd",{children:de(ze==null?void 0:ze.scatter)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Optical depth"}),c.jsx("dd",{children:ze?de(ze.max_particle_optical_depth,3):"—"})]})]})]})]}),c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"Halo separation comparison"}),c.jsxs("span",{className:"muted",style:{marginLeft:"auto",font:"11px var(--mono)"},children:["Δ(SIDM − CDM): ",qe==null?"—":de(qe,1)+" kpc"]})]}),c.jsxs("div",{className:"workspace-form",children:[c.jsxs("div",{className:"history-key",children:[c.jsx("span",{style:{color:"#2ec4ff"},children:"— CDM (σ/m = 0)"}),c.jsxs("span",{style:{color:"#d170ff"},children:["--- SIDM (σ/m = ",t," cm²/g)"]})]}),c.jsx(xC,{cdm:v,sidm:g})]})]}),y&&A&&c.jsxs("div",{className:"projection-pair",children:[c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"CDM XY density (M☉/kpc²)"})}),c.jsx(Pl,{data:y,maxValue:Ae})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"SIDM XY density (M☉/kpc²)"})}),c.jsx(Pl,{data:A,maxValue:Ae})]})]})]})}function VS(t){if(t.length<3)return null;let e=0;for(let s=1;s<t.length;s++)t[s].separation<t[e].separation&&(e=s);const n=t.at(-1),i=t[e];return e>0&&e<t.length-1&&n.separation>i.separation+40?{time:i.time,separation:i.separation,passed:!0}:null}function yC({history:t,stats:e,config:n,live:i,onPlay:a}){const[s,r]=ee.useState(null),l=n.preset==="collision"?VS(t):null,o=e?de(e.separation/1e3,2):"—",u=n.sigma>0?`SIDM recorded ${de(e==null?void 0:e.scatter)} scattering events in the dense core`:"CDM has zero self-interactions, so particles felt only gravity";return c.jsxs("section",{className:"panel guided-lesson","aria-label":"Guided collision lesson",children:[c.jsxs("div",{className:"guided-row",children:[c.jsxs("div",{className:"guided-prompt",children:[c.jsx("strong",{children:"When two galaxy clusters collide, do their dark matter halos bounce, stick, or pass through?"}),c.jsxs("div",{className:"guided-choices",role:"group","aria-label":"Your prediction",children:[[["bounce","Bounce"],["stick","Stick"],["pass","Pass through"]].map(([h,p])=>c.jsx("button",{type:"button","aria-pressed":s===h,className:"guided-pill "+(s===h?"active":""),onClick:()=>r(h),children:p},h)),c.jsx("button",{type:"button",className:"button primary guided-play",onClick:a,children:i?"Pause":e!=null&&e.step?"Resume":"Play"})]})]}),c.jsxs("div",{className:"guided-watch",children:[c.jsx("span",{children:"Watch halo distance"}),c.jsx("strong",{children:n.preset==="isolated"?"—":`${o} Mpc`}),l&&c.jsxs("small",{className:"closest-badge",children:["First closest approach: ",de(l.time)," Myr (",de(l.separation/1e3,2)," Mpc)"]})]})]}),l?c.jsxs("p",{className:"guided-outcome",children:[c.jsx("strong",{children:"Result from your run:"})," ","The halos reached first closest approach at ",de(l.time)," Myr (",de(l.separation/1e3,2)," Mpc) and passed through each other instead of bouncing or sticking, now separated by ",o," Mpc."," ",s==="pass"?"Your prediction matched! ":s?`You guessed “${s}”, but `:"",u,"."]}):s&&c.jsxs("p",{className:"guided-hint muted",children:["Prediction saved (",s==="pass"?"Pass through":s==="bounce"?"Bounce":"Stick","). Press Play and watch the distance between halos as they cross first closest approach."]})]})}const $l=[{id:"head-on",title:"Head-on collision",summary:"Two equal-mass Plummer halos fall straight toward each other along one axis.",objective:"Observe core passage, gravitational slowing, and symmetric post-passage shells.",phenomena:"Collisionless gravity · tidal stripping · phase mixing",question:"Do collisionless dark matter halos bounce off each other on first contact?",answer:"No. In CDM, particles stream straight through each other under gravity alone and only decelerate because of the combined gravitational potential.",observe:["Halo separation drops to a minimum near first passage.","Particles form symmetric outer shells after crossing."],instructorNotes:["Start paused to show the initial 4 Mpc separation.","Run past first passage and point out that particles interpenetrate without bouncing."],presetKey:"head",params:{preset:"collision",ratio:1,impact:0,speed:1e3,sigma:0,count:3200}},{id:"off-centre",title:"Off-centre collision",summary:"Adding an 850 kpc impact parameter introduces net orbital angular momentum.",objective:"See how angular momentum creates curved tidal tails and longer orbital decay.",phenomena:"Angular momentum · tidal bridges · orbital deflection",question:"What changes when the impact parameter grows from 0 to 850 kpc?",answer:"The halos swing past each other in curved arcs, producing asymmetric tidal tails and staying separated longer at closest approach.",observe:["Compare the curved bridge with the head-on merger.","Enable Trails to trace orbital deflection."],instructorNotes:["Highlight the offset before pressing Play.","Pause near closest approach to show the tidal bridge connecting Halo A and Halo B."],presetKey:"offset",params:{preset:"collision",ratio:1,impact:850,speed:1e3,sigma:0,count:3200}},{id:"unequal",title:"Unequal-mass merger",summary:"A smaller satellite halo merges into a primary halo three times as massive.",objective:"Understand asymmetric tidal disruption and dynamical friction.",phenomena:"Mass ratio · tidal stripping · potential well depth",question:"Which halo is disrupted more strongly during passage?",answer:"The lower-mass secondary halo (Halo B) is stretched and stripped much more strongly by the deeper potential well of Halo A.",observe:["Toggle Halo A / B visibility to isolate the stripped satellite.","Compare FoF group counts after passage."],instructorNotes:["Hide Halo A briefly after core passage so students see Halo B stretched into a stream."],presetKey:"unequal",params:{preset:"collision",ratio:.33,impact:400,speed:900,sigma:0,count:3200}},{id:"cdm-sidm",title:"CDM vs SIDM",summary:"Enable elastic self-interactions (σ/m = 1.5 cm²/g) so particles exchange momentum in dense cores.",objective:"Contrast collisionless gravity with local dark matter scattering.",phenomena:"Self-interacting dark matter · elastic scattering · core heating",question:"Where do most SIDM scattering events take place?",answer:"In the overlapping high-density cores during passage, where both particle density and relative velocity peak.",observe:["Watch cumulative scattering jump around closest approach.","Open Comparison Lab for synchronized side-by-side CDM vs SIDM."],instructorNotes:["Run CDM first, note zero scattering, then switch directly to this preset and compare the scattering counter."],presetKey:"head",params:{preset:"collision",ratio:1,impact:0,speed:1e3,sigma:1.5,count:3200}},{id:"cross-section",title:"Cross-section (σ/m)",summary:"Raise σ/m to 4 cm²/g to test strong scattering and inspect optical depth.",objective:"See how scattering probability grows with σ/m and when Δt must shrink.",phenomena:"Scattering rate · optical depth · timestep accuracy",question:"What numerical warning matters most at high σ/m?",answer:"Per-step optical depth can exceed 0.1, meaning multiple scatterings per step become likely unless Δt is lowered.",observe:["Check the optical depth warning in telemetry.","Toggle Spatial Hash to see the local smoothing cell stencil."],instructorNotes:["Use this preset to discuss numerical convergence and why timestep choice matters in Monte Carlo SIDM."],presetKey:"head",params:{preset:"collision",ratio:1,impact:0,speed:1e3,sigma:4,count:3200}},{id:"velocity",title:"Relative velocity",summary:"Double the initial approach speed to 2,000 km/s.",objective:"Distinguish fast unbound flybys from slower gravitational mergers.",phenomena:"Kinetic vs potential energy · escape velocity",question:"Does a higher collision speed make the halos merge faster?",answer:"No. Greater kinetic energy resists gravitational binding, so the halos pass quickly and separate farther afterward.",observe:["Track how rapidly separation rebounds after minimum.","Compare passage duration with the 1,000 km/s run."],instructorNotes:["Ask students to predict whether higher speed helps or prevents a merger before pressing Play."],presetKey:"head",params:{preset:"collision",ratio:1,impact:0,speed:2e3,sigma:0,count:3200}},{id:"impact",title:"Impact parameter",summary:"A wide 1,600 kpc offset produces a glancing encounter with weak core overlap.",objective:"See why large impact parameters suppress both disruption and SIDM scattering.",phenomena:"Glancing flyby · low core density overlap",question:"How does a large impact parameter affect SIDM scattering?",answer:"With little core overlap, local density stays low and scattering events fall sharply compared to a head-on pass.",observe:["Compare cumulative scatter counts against the head-on SIDM run."],instructorNotes:["Use a single pass to connect geometry (impact parameter) directly to physical interaction probability."],presetKey:"offset",params:{preset:"collision",ratio:1,impact:1600,speed:1e3,sigma:1.5,count:3200}}];function MC({experiment:t,stats:e,onSelectExperiment:n}){const[i,a]=ee.useState(!1);return c.jsxs("section",{className:"panel understand-panel",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"Understand the physics"}),c.jsx("span",{className:"understand-tag",children:t.phenomena}),c.jsx("select",{className:"understand-select","aria-label":"Choose guided experiment",value:t.id,onChange:s=>{const r=$l.find(l=>l.id===s.target.value);r&&(a(!1),n(r))},children:$l.map(s=>c.jsx("option",{value:s.id,children:s.title},s.id))})]}),c.jsxs("div",{className:"understand-grid",children:[c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"What is happening"}),c.jsx("p",{children:t.summary}),c.jsx("p",{className:"muted",style:{marginTop:6},children:t.objective})]}),c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"What to observe"}),c.jsx("ul",{children:t.observe.map((s,r)=>c.jsx("li",{children:s},r))}),e&&c.jsxs("p",{className:"understand-live",children:["Live: ",e.step," steps · ",e.scatter," scatter events · ",e.groups," FoF groups"]})]}),c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"Predict before you run"}),c.jsx("p",{children:t.question}),c.jsx("button",{type:"button",className:"button",style:{marginTop:8},onClick:()=>a(s=>!s),children:i?"Hide explanation":"Reveal explanation"}),i&&c.jsx("p",{className:"lesson-answer",children:t.answer})]})]})]})}function EC({experiment:t,onSelectExperiment:e,onExport:n}){const[i,a]=ee.useState(!1);return c.jsxs("section",{className:"panel educator-deck",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"Classroom presenter guide"}),c.jsx("div",{className:"educator-pills",children:$l.map(s=>c.jsx("button",{type:"button",className:"educator-pill "+(s.id===t.id?"active":""),onClick:()=>{a(!1),e(s)},children:s.title},s.id))}),c.jsx("button",{type:"button",className:"button",style:{marginLeft:"auto"},onClick:n,children:"Export summary"})]}),c.jsxs("div",{className:"understand-grid",children:[c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"Teaching objective"}),c.jsx("p",{children:t.objective}),c.jsx("p",{className:"muted",style:{marginTop:6},children:t.phenomena})]}),c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"Instructor notes"}),c.jsx("ul",{children:t.instructorNotes.map((s,r)=>c.jsx("li",{children:s},r))})]}),c.jsxs("div",{className:"understand-col",children:[c.jsx("h3",{children:"Class discussion prompt"}),c.jsx("p",{children:t.question}),c.jsx("button",{type:"button",className:"button",style:{marginTop:8},onClick:()=>a(s=>!s),children:i?"Hide answer":"Reveal answer to class"}),i&&c.jsx("p",{className:"lesson-answer",children:t.answer})]})]})]})}const bC=[["octree","Octree"],["hash","Spatial Hash"],["uf","Union-Find"],["heap","Min-Heap"]],TC={octree:{oneLiner:"Groups distant particles into boxes so gravity is summed once per box instead of every pair.",complexity:"O(N log N) typical force walk",cFunc:"core/octree.c → tree_build(), tree_gravity()",steps:["1. Bounding cube wraps all particles.","2. Dense cube splits into 8 octants.","3. Distant octant (s/d < θ) acts as one center-of-mass point."]},hash:{oneLiner:"Bins particles into cubic cells so SIDM scattering only checks nearby neighbours.",complexity:"O(N) build, O(1) cell lookup",cFunc:"core/spatial_hash.c → grid_build(), grid_pairs()",steps:["1. Particle coordinate maps to integer cell (ix, iy, iz).","2. Query checks the 3×3×3 neighbour stencil.","3. Only pairs inside smoothing radius h are tested."]},uf:{oneLiner:"Links particles closer than the FoF link length into connected dark matter groups.",complexity:"O(α(N)) amortized per find / union",cFunc:"core/union_find.c → sets_find(), sets_union() via core/analysis.c → measure_groups()",steps:["1. Each particle starts as its own singleton root.","2. Linked pairs merge via union by size.","3. Path compression flattens trees straight to the root."]},heap:{oneLiner:"Finds the smallest proposed particle timestep to keep adaptive CDM steps synchronized.",complexity:"O(N) heapify, O(1) heap_peek",cFunc:"core/min_heap.c → heapify(), heap_peek() via core/scheduler.c → synchronized_step()",steps:["1. Every particle proposes a dyadic Δt from acceleration.","2. heapify() builds the min-heap array in O(N).","3. heap_peek() reads the minimum Δt at index 0. (Only heapify and peek are used.)"]}};function AC({tab:t,step:e}){return t==="octree"?c.jsxs("svg",{className:"algo-svg",viewBox:"0 0 260 150","aria-label":"Demo octree subdivision",children:[c.jsx("rect",{x:"44",y:"10",width:"130",height:"130",fill:"none",stroke:"#38bdf8",strokeWidth:"1.5"}),e>=1&&c.jsxs(c.Fragment,{children:[c.jsx("line",{x1:"109",y1:"10",x2:"109",y2:"140",stroke:"#38bdf8",strokeWidth:"1",opacity:".75"}),c.jsx("line",{x1:"44",y1:"75",x2:"174",y2:"75",stroke:"#38bdf8",strokeWidth:"1",opacity:".75"})]}),e>=2&&c.jsxs(c.Fragment,{children:[c.jsx("line",{x1:"76",y1:"10",x2:"76",y2:"75",stroke:"#38bdf8",strokeWidth:".8",opacity:".45"}),c.jsx("line",{x1:"44",y1:"42",x2:"109",y2:"42",stroke:"#38bdf8",strokeWidth:".8",opacity:".45"}),c.jsx("circle",{cx:"142",cy:"108",r:"7",fill:"none",stroke:"#ffd866",strokeWidth:"1.6"}),c.jsx("line",{x1:"60",y1:"26",x2:"142",y2:"108",stroke:"#ffd866",strokeWidth:"1.2",strokeDasharray:"4 3"})]}),c.jsx("circle",{cx:"60",cy:"26",r:"3",fill:"#2ec4ff"}),c.jsx("circle",{cx:"88",cy:"28",r:"3",fill:"#2ec4ff"}),c.jsx("circle",{cx:"132",cy:"100",r:"3",fill:"#d170ff"}),c.jsx("circle",{cx:"152",cy:"116",r:"3",fill:"#d170ff"}),c.jsx("text",{x:"184",y:"34",fill:"#9fb0c3",fontSize:"9.5",fontFamily:"var(--mono)",children:"Demo"}),e>=2&&c.jsx("text",{x:"184",y:"54",fill:"#ffd866",fontSize:"9",fontFamily:"var(--mono)",children:"s/d < θ"})]}):t==="hash"?c.jsxs("svg",{className:"algo-svg",viewBox:"0 0 260 150","aria-label":"Demo spatial hash grid",children:[[0,1,2].map(n=>[0,1,2].map(i=>{const a=n===1&&i===1,s=e>=1?a||e>=1:a;return c.jsx("rect",{x:56+i*38,y:18+n*38,width:"36",height:"36",rx:"4",fill:a?"rgba(56,189,248,.24)":s?"rgba(209,112,255,.11)":"rgba(148,179,214,.04)",stroke:a?"#38bdf8":s?"rgba(209,112,255,.45)":"rgba(148,179,214,.2)"},n+"-"+i)})),c.jsx("circle",{cx:"112",cy:"74",r:"4",fill:"#2ec4ff"}),c.jsx("circle",{cx:"144",cy:"68",r:"3.5",fill:"#d170ff"}),e>=2&&c.jsx("line",{x1:"112",y1:"74",x2:"144",y2:"68",stroke:"#ffd866",strokeWidth:"1.5",strokeDasharray:"3 2"}),c.jsx("text",{x:"184",y:"34",fill:"#9fb0c3",fontSize:"9.5",fontFamily:"var(--mono)",children:"Demo"})]}):t==="uf"?c.jsxs("svg",{className:"algo-svg",viewBox:"0 0 260 150","aria-label":"Demo union-find tree",children:[e>=1&&c.jsxs(c.Fragment,{children:[c.jsx("line",{x1:"112",y1:"30",x2:"72",y2:"78",stroke:"#38bdf8",strokeWidth:"1.4"}),c.jsx("line",{x1:"112",y1:"30",x2:"152",y2:"78",stroke:"#38bdf8",strokeWidth:"1.4"}),c.jsx("line",{x1:"72",y1:"78",x2:"52",y2:"122",stroke:"#d170ff",strokeWidth:"1.4"})]}),e>=2&&c.jsx("path",{d:"M52 122 Q 26 70 100 32",fill:"none",stroke:"#ffd866",strokeWidth:"1.4",strokeDasharray:"4 3"}),[[112,30,"R"],[72,78,"A"],[152,78,"B"],[52,122,"C"]].map(([n,i,a])=>c.jsxs("g",{children:[c.jsx("circle",{cx:Number(n),cy:Number(i),r:"12",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.4"}),c.jsx("text",{x:Number(n),y:Number(i)+4,textAnchor:"middle",fill:"#f1f5f9",fontSize:"10",fontFamily:"var(--mono)",children:a})]},String(a))),c.jsx("text",{x:"184",y:"34",fill:"#9fb0c3",fontSize:"9.5",fontFamily:"var(--mono)",children:"Demo"})]}):c.jsxs("svg",{className:"algo-svg",viewBox:"0 0 260 150","aria-label":"Demo min-heap",children:[c.jsx("line",{x1:"112",y1:"30",x2:"72",y2:"82",stroke:"#38bdf8",strokeWidth:"1.4"}),c.jsx("line",{x1:"112",y1:"30",x2:"152",y2:"82",stroke:"#38bdf8",strokeWidth:"1.4"}),c.jsx("line",{x1:"72",y1:"82",x2:"52",y2:"124",stroke:"#d170ff",strokeWidth:"1.2"}),[[112,30,e>=1?"0.25":"1.00",e>=2],[72,82,e>=1?"0.50":"0.25",!1],[152,82,"1.00",!1],[52,124,"2.00",!1]].map(([n,i,a,s],r)=>c.jsxs("g",{children:[c.jsx("circle",{cx:Number(n),cy:Number(i),r:"15",fill:s?"rgba(255,216,102,.22)":"#0f172a",stroke:s?"#ffd866":"#38bdf8",strokeWidth:"1.4"}),c.jsx("text",{x:Number(n),y:Number(i)+3,textAnchor:"middle",fill:"#f1f5f9",fontSize:"8.5",fontFamily:"var(--mono)",children:a})]},r)),c.jsx("text",{x:"184",y:"34",fill:"#9fb0c3",fontSize:"9.5",fontFamily:"var(--mono)",children:"Demo"}),e>=2&&c.jsx("text",{x:"184",y:"54",fill:"#ffd866",fontSize:"9",fontFamily:"var(--mono)",children:"peek → 0.25"})]})}function q0({stats:t,config:e,title:n="Data structures used"}){const[i,a]=ee.useState("octree"),[s,r]=ee.useState(0),l=TC[i],o=(u,h)=>c.jsxs("div",{className:"algo-stat",children:[c.jsx("span",{children:u}),c.jsx("strong",{children:h})]});return c.jsxs("section",{className:"panel algo-explorer",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:n}),c.jsx("div",{className:"educator-pills",role:"tablist","aria-label":"Data structures",children:bC.map(([u,h])=>c.jsx("button",{type:"button",role:"tab","aria-selected":i===u,className:"educator-pill "+(i===u?"active":""),onClick:()=>{a(u),r(0)},children:h},u))})]}),c.jsxs("div",{className:"algo-grid",style:{padding:"14px 16px"},children:[c.jsxs("div",{className:"algo-demo-box",children:[c.jsxs("div",{className:"algo-demo-head",children:[c.jsx("span",{className:"viewport-tag",children:"Demo (interactive)"}),c.jsxs("button",{type:"button",className:"button viewport-control",onClick:()=>r(u=>(u+1)%3),children:["Step ",s+1,"/3 →"]})]}),c.jsx(AC,{tab:i,step:s}),c.jsx("p",{className:"algo-step-text",children:l.steps[s]})]}),c.jsxs("div",{className:"algo-info",children:[c.jsx("p",{className:"algo-oneliner",children:l.oneLiner}),c.jsxs("dl",{className:"algo-meta",children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Complexity"}),c.jsx("dd",{children:l.complexity})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"C function"}),c.jsx("dd",{children:l.cFunc})]})]}),c.jsxs("div",{className:"algo-stats",children:[i==="octree"&&c.jsxs(c.Fragment,{children:[o("Nodes",de(t==null?void 0:t.nodes)),o("Depth",de(t==null?void 0:t.depth)),o("Accepted / Opened",t?`${de(t.accepted)} / ${de(t.opened)}`:"—"),o("Tree / Force ms",t?`${de(t.tree_ms,2)} / ${de(t.force_ms,2)}`:"—")]}),i==="hash"&&c.jsxs(c.Fragment,{children:[o("Hash cells",de(t==null?void 0:t.cells)),o("Collisions",de(t==null?void 0:t.collisions)),o("Candidate pairs",de(t==null?void 0:t.candidates)),o("Scatter events",de(t==null?void 0:t.scatter))]}),i==="uf"&&c.jsxs(c.Fragment,{children:[o("FoF groups",de(t==null?void 0:t.groups)),o("Largest group",de(t==null?void 0:t.largest)),o("Link length",`${e.link} kpc`),o("Particles",de(e.count))]}),i==="heap"&&c.jsxs(c.Fragment,{children:[o("Status",e.adaptive?"Active (heapify + peek)":"Idle (fixed Δt)"),o("heap_builds",de(t==null?void 0:t.heap_builds)),o("heap_peeks",de(t==null?void 0:t.heap_peeks)),o("Last Δt",t?`${de(t.last_dt,3)} Myr`:"—")]})]})]})]})]})}const RC=[["simulation","Simulation"],["comparison","Comparison Lab"],["algorithms","Algorithms"],["projection","Public data"],["calculator","Calculator"],["validation","Validation"],["research","Research"]],Y0={head:"Head-on merger",offset:"Off-centre merger",unequal:"Unequal-mass merger",isolated:"Isolated halo"},CC={head:{},offset:{impact:850},unequal:{ratio:.33,impact:400},isolated:{preset:"isolated"}};function wC(t){if(!t.length)return;const e=Object.keys(t[0]),n=[e.join(","),...t.map(s=>e.map(r=>s[r]).join(","))].join(`
`),i=URL.createObjectURL(new Blob([n],{type:"text/csv"})),a=document.createElement("a");a.href=i,a.download="dark-matter-telemetry.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function NC(){var $r;const[t,e]=ee.useState("simulation"),[n,i]=ee.useState(""),[a,s]=ee.useState(""),[r,l]=ee.useState(null),[o,u]=ee.useState(ar),[h,p]=ee.useState(ar),[d,m]=ee.useState("head"),[x,M]=ee.useState("head"),[v,f]=ee.useState(""),[g,S]=ee.useState(null),[y,R]=ee.useState([]),[A,_]=ee.useState(!1),[b,N]=ee.useState(!1),[w,D]=ee.useState(""),[H,K]=ee.useState(4),[U,X]=ee.useState([!0,!0]),[I,F]=ee.useState(!1),[j,z]=ee.useState(!1),[q,ie]=ee.useState(!1),[pe,Oe]=ee.useState("student"),[Z,W]=ee.useState($l[0]),[ae,me]=ee.useState(3),[le,re]=ee.useState(0),[ze,Ae]=ee.useState(void 0),[qe,Re]=ee.useState(null),[Ce,Pe]=ee.useState(null),[Ge,tt]=ee.useState(!1),[Xe,ot]=ee.useState(!1),[$e,Ct]=ee.useState(20),[dt,wt]=ee.useState([]),[O,Mt]=ee.useState(null),nt=ee.useRef(new Map),[pt,ve]=ee.useState(0),[Bt,Fe]=ee.useState(!1),[Be,C]=ee.useState(!1),[E,G]=ee.useState(null),[ce,ne]=ee.useState(""),ue=ee.useRef(!1),Se=ee.useRef(!1),$=ee.useRef(null),B=g==null?void 0:g.stats,_e=JSON.stringify(o)!==JSON.stringify(h)||d!==x;async function L(oe,He){if(ue.current)return;ue.current=!0,N(!0),_(!1),D("");let vt="";try{vt=(await(await vn("/api/runs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(oe)})).json()).id;const xn=await vr(vt,0,I);f(vt),p(oe),M(He),S(xn),R([xn.stats]),wt([xn]),Mt(null),Re(null),Pe(null),tt(!1),nt.current=new Map,ve(Ti=>Ti+1),i(""),G(null),X([!0,!0]),v&&fetch("/api/runs/"+v,{method:"DELETE"}).catch(()=>{})}catch(Xt){vt&&fetch("/api/runs/"+vt,{method:"DELETE"}).catch(()=>{}),D(String(Xt.message))}finally{ue.current=!1,N(!1)}}ee.useEffect(()=>{Se.current||(Se.current=!0,L(ar,"head"))},[]);async function te(oe,He=I,vt=ae){if(!(ue.current||!v)){ue.current=!0,N(!0);try{const Xt=await vr(v,oe,He,vt);S(Xt),Mt(null),oe&&(R(xn=>[...xn.slice(-1499),Xt.stats]),wt(xn=>[...xn.slice(-39),Xt]),xe(Xt,$e,qe),qe!=null&&he(v,qe))}catch(Xt){D(Xt.message),_(!1)}finally{ue.current=!1,N(!1)}}}ee.useEffect(()=>{if(!A||!v||b)return;const oe=window.setTimeout(()=>{te(H)},70);return()=>clearTimeout(oe)},[A,v,b,H,I,ae]);async function J(){if(!(ue.current||A||!v||!(B!=null&&B.step))){ue.current=!0,N(!0),D("");try{const oe=await vn("/api/runs/"+v+"/simulation.json"),He=h.sigma?"simulation-sidm.json":"simulation-cdm.json",vt=URL.createObjectURL(await oe.blob()),Xt=document.createElement("a");Xt.href=vt,Xt.download=He,Xt.click(),setTimeout(()=>URL.revokeObjectURL(vt),1e3),i(He)}catch(oe){D(oe.message)}finally{ue.current=!1,N(!1)}}}function xe(oe,He,vt){const Xt=nt.current,xn=oe.particles.length/4,Ti=Math.max(1,Math.floor(xn/48)),Vi=new Set;for(let $n=0;$n<xn;$n+=Ti)Vi.add($n);vt!=null&&vt<xn&&Vi.add(vt),Vi.forEach($n=>{const Ai=$n*4,Gu={x:oe.particles[Ai],y:oe.particles[Ai+1],z:oe.particles[Ai+2],halo:oe.particles[Ai+3]},_a=Xt.get($n)??[];_a.push(Gu),_a.length>He&&_a.splice(0,_a.length-He),Xt.set($n,_a)}),ve($n=>$n+1)}async function he(oe,He){try{const vt=await(await vn("/api/runs/"+oe+"/particle/"+He)).json();Pe(vt)}catch{Pe(null)}}function ge(oe){if(Re(oe),oe==null){Pe(null),tt(!1);return}v&&he(v,oe),g&&xe(g,$e,oe)}const Le=O!==null&&dt[O]?dt[O]:g,Qe=Xe||qe!=null?nt.current:void 0;function fe(){const oe=!I;F(oe),!A&&!ue.current&&te(0,oe,ae)}function Ie(oe){me(oe),I&&!A&&!ue.current&&te(0,!0,oe)}const Ze=oe=>Ae(He=>({id:((He==null?void 0:He.id)??0)+1,preset:oe}));async function Ee(){try{ne(""),G(await(await vn("/api/runs/"+v+"/groups")).json())}catch(oe){ne(oe.message)}}const Ve=(oe,He,vt,Xt,xn,Ti)=>c.jsxs("label",{className:"field",children:[c.jsx("span",{children:He}),c.jsxs("div",{className:"input-wrap",children:[c.jsx("input",{required:!0,type:"number",value:typeof o[oe]=="number"?o[oe]:0,step:Xt,min:xn,max:Ti,onChange:Vi=>u({...o,[oe]:Vi.target.value===""?"":Vi.target.valueAsNumber})}),vt&&c.jsx("small",{children:vt})]})]}),Yt=oe=>{m(oe);const He=$l.find(vt=>vt.presetKey===oe);He&&W(He),u({...ar,...CC[oe],count:o.count,sigma:o.sigma,seed:o.seed})},hi=oe=>{const He={...ar,...oe.params};W(oe),m(oe.presetKey),u(He),L(He,oe.presetKey)},_o=()=>{const oe={platform:"Myctophidae",mode:pe,experiment:Z,settings:h,stats:B},He=URL.createObjectURL(new Blob([JSON.stringify(oe,null,2)],{type:"application/json"})),vt=document.createElement("a");vt.href=He,vt.download=`myctophidae-${Z.id}.json`,vt.click(),setTimeout(()=>URL.revokeObjectURL(He),1e3)},zs=oe=>{e(oe),oe!=="simulation"&&_(!1)},Hu=h.sigma?"SIDM":"CDM";return c.jsxs("div",{className:"app-shell",children:[c.jsxs("header",{className:"topbar",children:[c.jsxs("div",{className:"brand",children:[c.jsx("strong",{children:"myctophidae"}),c.jsx("small",{children:"GALAXY CLUSTER SIMULATOR"})]}),c.jsx("nav",{"aria-label":"Workspaces",children:RC.map(([oe,He])=>c.jsx("button",{onClick:()=>zs(oe),className:t===oe?"active":"","aria-current":t===oe?"page":void 0,children:He},oe))}),c.jsx("span",{className:"engine-status",children:c.jsx("span",{children:"C17 ENGINE"})})]}),t==="simulation"?c.jsxs("main",{className:"workspace",children:[c.jsxs("div",{className:"page-heading",children:[c.jsxs("div",{children:[c.jsxs("p",{className:"crumb",children:["Myctophidae ",c.jsx("span",{children:"/"})," ",pe==="educator"?"Classroom presentation":"Simulation workbench"]}),c.jsx("h1",{children:pe==="educator"?Z.title:"Galaxy cluster collision"}),c.jsx("p",{className:"subtitle",children:pe==="educator"?Z.summary:"Explore real C17 N-body dark matter collisions, inspect particles, and understand the physics."})]}),c.jsxs("div",{className:"simulation-export",children:[c.jsxs("div",{className:"mode-switch",role:"group","aria-label":"Workspace mode",children:[c.jsx("button",{type:"button","aria-pressed":pe==="student",onClick:()=>Oe("student"),children:"Student"}),c.jsx("button",{type:"button","aria-pressed":pe==="educator",onClick:()=>Oe("educator"),children:"Educator"})]}),c.jsx("button",{className:"button primary",onClick:()=>void J(),disabled:!(B!=null&&B.step)||A||b,children:"Export JSON"}),n&&c.jsx("button",{className:"button",onClick:()=>zs("projection"),children:"Compare"})]})]}),n&&c.jsxs("p",{className:"export-status muted",role:"status",children:["Download started for ",n,". Select it on the comparison page."]}),w&&c.jsxs("div",{className:"error",role:"alert",children:[c.jsx("span",{children:w}),!v&&c.jsx("button",{className:"retry",type:"button",disabled:b,onClick:()=>void L(h,x),children:"Retry connection"}),c.jsx("button",{onClick:()=>D(""),children:"Dismiss"})]}),pe==="student"&&c.jsx(yC,{history:y,stats:B,config:h,live:A,onPlay:()=>_(!A)}),c.jsxs("div",{className:pe==="educator"?"educator-grid":"simulation-grid",children:[pe==="student"&&c.jsxs("form",{className:"panel setup",onSubmit:oe=>{oe.preventDefault(),_e&&L(o,d)},children:[c.jsxs("div",{className:"panel-heading",children:[c.jsx("h2",{children:"Run configuration"}),_e&&c.jsx("button",{className:"button primary apply-settings",type:"submit",disabled:b,"aria-label":"Apply settings and reset simulation",title:"Apply settings and restart at step zero",children:"Apply"})]}),c.jsxs("div",{className:"setup-body",children:[c.jsxs("label",{className:"field field-full",children:[c.jsx("span",{children:"Scenario"}),c.jsx("div",{className:"select-wrap",children:c.jsx("select",{value:d,onChange:oe=>Yt(oe.target.value),children:Object.entries(Y0).map(([oe,He])=>c.jsx("option",{value:oe,children:He},oe))})})]}),c.jsxs("fieldset",{children:[c.jsx("legend",{children:"Dark matter model"}),c.jsxs("div",{className:"segments",children:[c.jsx("button",{type:"button","aria-pressed":!o.sigma,onClick:()=>u({...o,sigma:0}),children:"CDM"}),c.jsx("button",{type:"button","aria-pressed":!!o.sigma,onClick:()=>u({...o,sigma:o.sigma||1,adaptive:!1}),children:"SIDM"})]})]}),!!o.sigma&&Ve("sigma","Cross-section","cm²/g",.1,.1,5),c.jsxs("div",{className:"parameter-grid",children:[Ve("count","Particles","",1,128,16e3),Ve("dt",o.adaptive?"Maximum Δt":"Time step","Myr",.001,.001,40),o.preset==="collision"&&Ve("speed","Relative velocity","km/s",1,0,5e4),o.preset==="collision"&&Ve("impact","Impact parameter","kpc",1,0,1e6)]}),c.jsx("button",{className:"disclosure",type:"button",onClick:()=>Fe(!Bt),"aria-expanded":Bt,children:c.jsx("span",{children:"Advanced settings"})}),Bt&&c.jsxs("div",{className:"parameter-grid advanced",children:[c.jsxs("label",{className:"field field-full",children:[c.jsx("span",{children:"Gravity solver"}),c.jsxs("select",{value:o.solver,onChange:oe=>u({...o,solver:oe.target.value}),children:[c.jsx("option",{value:"tree",children:"Barnes–Hut"}),c.jsx("option",{value:"direct",children:"Direct sum"})]})]}),c.jsxs("label",{className:"field field-full",children:[c.jsx("span",{children:"Integration schedule"}),c.jsxs("select",{value:o.adaptive?"adaptive":"fixed",onChange:oe=>u({...o,adaptive:oe.target.value==="adaptive"}),children:[c.jsx("option",{value:"fixed",children:"Fixed steps"}),c.jsx("option",{value:"adaptive",disabled:!!o.sigma,children:"Synchronized adaptive · experimental"})]})]}),o.adaptive&&Ve("min_dt","Minimum Δt","Myr",.001,.001,o.dt),o.adaptive&&Ve("eta","Step tolerance η","",.001,.001,1),Ve("primary","Halo mass","10¹² M☉",.001,.001,1e6),Ve("scale","Scale radius","kpc",1,1,1e5),o.preset==="collision"&&Ve("ratio","Mass ratio","",.01,.1,1),o.preset==="collision"&&Ve("separation","Separation","kpc",1,0,1e6),Ve("softening","Softening","kpc",.001,.001,1e4),o.solver==="tree"&&Ve("theta","Opening angle θ","",.01,0,1.5),o.solver==="tree"&&Ve("leaf","Leaf capacity","",1,1,128),o.solver==="tree"&&Ve("depth","Tree depth limit","",1,1,24),!!o.sigma&&Ve("smoothing","SIDM radius","kpc",.01,.01,1e5),Ve("link","FoF link length","kpc",.01,.01,1e5),Ve("seed","Random seed","",1,0,2**32-1)]}),c.jsx("p",{className:"setup-note",children:"Isotropic Plummer initial conditions"})]})]}),c.jsxs("section",{className:"panel view-panel",children:[c.jsxs("div",{className:"panel-heading view-heading",children:[c.jsx("h2",{children:"Particle viewport"}),c.jsx("span",{className:"viewport-tag",children:"3D"}),c.jsxs("div",{className:"view-actions",children:[c.jsx("button",{className:"button viewport-control",onClick:fe,"aria-label":"Toggle octree boundaries",title:"Show Barnes–Hut octree subdivisions","aria-pressed":I,disabled:h.solver==="direct"||b&&!A,children:"Octree"}),I&&h.solver==="tree"&&c.jsxs("select",{className:"octree-depth","aria-label":"Octree depth",value:ae,onChange:oe=>Ie(Number(oe.target.value)),children:[c.jsx("option",{value:1,children:"L1"}),c.jsx("option",{value:2,children:"L2"}),c.jsx("option",{value:3,children:"L3"}),c.jsx("option",{value:4,children:"L4"})]}),c.jsx("button",{className:"button viewport-control",onClick:()=>z(oe=>!oe),"aria-pressed":j,title:"Highlight occupied spatial hash cells and selected particle neighbourhood",children:"Spatial hash"}),c.jsx("button",{className:"button viewport-control",onClick:()=>ie(oe=>!oe),"aria-pressed":q,title:"Show min-heap scheduler state",children:"Min-heap"}),c.jsx("button",{className:"button viewport-control",onClick:()=>ot(oe=>!oe),"aria-pressed":Xe,title:"Toggle recorded particle trails",children:"Trails"}),Xe&&c.jsxs("select",{className:"octree-depth","aria-label":"Trail length",value:$e,onChange:oe=>Ct(Number(oe.target.value)),children:[c.jsx("option",{value:8,children:"8"}),c.jsx("option",{value:20,children:"20"}),c.jsx("option",{value:40,children:"40"})]}),c.jsx("span",{className:"toolbar-sep"}),c.jsx("button",{className:"button viewport-control",onClick:()=>Ze("fit"),title:"Fit simulation to view",children:"Fit"}),c.jsx("button",{className:"button viewport-control",onClick:()=>re(le+1),"aria-label":"Reset camera",title:"Reset camera",children:"Reset"}),c.jsx("button",{className:"button viewport-control",onClick:()=>{var oe,He;document.fullscreenElement?document.exitFullscreen():(He=(oe=$.current)==null?void 0:oe.requestFullscreen())==null||He.catch(()=>{})},"aria-label":"Toggle fullscreen",title:"Fullscreen",children:"Full"})]})]}),c.jsxs("div",{ref:$,className:"scene-wrap",children:[c.jsx(kh,{frame:Le,show:U,showBoxes:I,showHash:j,hashCellSize:h.smoothing,reset:le,cameraCommand:ze,selectedId:qe,onSelect:ge,followSelected:Ge,trails:pt>=0?Qe:void 0}),q&&c.jsxs("div",{className:"heap-overlay",role:"status",children:[c.jsxs("div",{className:"heap-overlay-head",children:[c.jsx("strong",{children:"Min-heap scheduler"}),c.jsx("span",{className:"heap-badge "+(h.adaptive?"active":"idle"),children:h.adaptive?"Adaptive active":"Idle (fixed Δt)"})]}),c.jsxs("dl",{children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Last Δt"}),c.jsx("dd",{children:B?de(B.last_dt,3)+" Myr":"—"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Heap builds"}),c.jsx("dd",{children:de(B==null?void 0:B.heap_builds)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Heap peeks"}),c.jsx("dd",{children:de(B==null?void 0:B.heap_peeks)})]})]}),!h.adaptive&&c.jsx("p",{children:"Enable experimental synchronized adaptive stepping in Advanced settings to schedule steps with the heap."})]}),c.jsxs("div",{className:"viewport-top",children:[c.jsx("span",{className:"status-chip",children:O!==null?"RECORDED":A?"RUNNING":g?"PAUSED":w?"OFFLINE":"INITIALIZING"}),c.jsxs("span",{children:[h.solver==="tree"?"Barnes–Hut":"Direct gravity"," ",c.jsx("span",{className:"muted",children:"/"})," ",Hu]})]}),c.jsxs("div",{className:"view-legend",children:[c.jsx("button",{"aria-pressed":U[0],onClick:()=>X([!U[0],U[1]]),className:"halo-a",children:"Halo A"}),h.preset!=="isolated"&&c.jsx("button",{"aria-pressed":U[1],onClick:()=>X([U[0],!U[1]]),className:"halo-b",children:"Halo B"})]}),c.jsx("div",{className:"view-guide",children:"Drag to orbit · Scroll to zoom · Click particle to inspect"})]}),dt.length>1&&c.jsxs("div",{className:"history-bar",children:[c.jsx("span",{className:"history-label",children:O!==null?"Recorded snapshot":"Live"}),c.jsx("input",{type:"range",min:0,max:dt.length-1,value:O??dt.length-1,"aria-label":"Recorded snapshot timeline",onChange:oe=>{_(!1);const He=Number(oe.target.value);Mt(He===dt.length-1?null:He)}}),c.jsxs("span",{className:"history-time",children:[de(Le==null?void 0:Le.stats.time)," Myr"]}),O!==null&&c.jsx("button",{className:"button viewport-control",onClick:()=>Mt(null),children:"Latest"})]}),c.jsxs("div",{className:"transport",children:[c.jsx("button",{className:"button playback",disabled:!v,onClick:()=>_(!A),children:A?"Pause":B!=null&&B.step?"Resume":"Play"}),c.jsx("button",{className:"button transport-control",title:"Advance one step","aria-label":"Advance one step",disabled:!v||A||b,onClick:()=>void te(1),children:"Single step"}),c.jsx("button",{className:"button transport-control",title:"Reset run","aria-label":"Reset run",disabled:!v||b,onClick:()=>void L(h,x),children:"Reset run"}),c.jsx("span",{className:"transport-divider"}),c.jsxs("label",{className:"rate",children:[c.jsx("span",{className:"sr-only",children:"Playback speed"}),c.jsxs("select",{value:H,onChange:oe=>K(Number(oe.target.value)),children:[c.jsx("option",{value:"1",children:"¼×"}),c.jsx("option",{value:"2",children:"½×"}),c.jsx("option",{value:"4",children:"1×"}),c.jsx("option",{value:"8",children:"2×"}),c.jsx("option",{value:"12",children:"3×"})]})]}),c.jsxs("div",{className:"clock",children:[c.jsx("span",{children:"T"})," ",de(B==null?void 0:B.time)," ",c.jsx("small",{children:"Myr"}),c.jsx("b",{})," ",c.jsx("span",{children:"STEP"})," ",de(B==null?void 0:B.step)]})]})]}),pe==="student"&&c.jsxs("aside",{className:"diagnostic-stack",children:[c.jsxs("section",{className:"panel telemetry",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Run telemetry"})}),c.jsxs("div",{className:"telemetry-main",children:[c.jsx("span",{children:"HALO SEPARATION"}),c.jsxs("strong",{children:[h.preset==="isolated"?"—":de((B==null?void 0:B.separation)===void 0?void 0:B.separation/1e3,2)," ",c.jsx("small",{children:"Mpc"})]})]}),c.jsxs("dl",{children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Total particles"}),c.jsx("dd",{children:g?de(h.count):"—"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Energy drift"}),c.jsx("dd",{className:"value-accent",children:B?de(B.drift*100,3)+"%":"—"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"FoF groups"}),c.jsx("dd",{children:de(B==null?void 0:B.groups)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Scattering events"}),c.jsx("dd",{children:de(B==null?void 0:B.scatter)})]})]}),B&&B.max_particle_optical_depth>.1&&c.jsxs("p",{className:"caution",title:"A smaller time step reduces accumulated scattering probability.",children:["High SIDM optical depth (",de(B.max_particle_optical_depth,2),"). Reduce Δt."]})]}),Ce&&c.jsxs("section",{className:"panel particle-inspector",children:[c.jsxs("div",{className:"panel-heading",children:[c.jsxs("h2",{children:["Particle #",Ce.id]}),c.jsx("button",{className:"button viewport-control",style:{marginLeft:"auto"},onClick:()=>ge(null),children:"Clear"})]}),c.jsxs("dl",{children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Origin halo"}),c.jsx("dd",{children:Ce.halo_id===0?"Halo A":"Halo B"})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Mass"}),c.jsxs("dd",{children:[Ce.mass_msun.toExponential(2)," M☉"]})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Position (kpc)"}),c.jsx("dd",{children:Ce.position_kpc.map(oe=>de(oe,1)).join(", ")})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Velocity (km/s)"}),c.jsx("dd",{children:Ce.velocity_km_s.map(oe=>de(oe,0)).join(", ")})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Accel (kpc/Myr²)"}),c.jsx("dd",{children:Ce.acceleration_kpc_myr2.map(oe=>oe.toExponential(1)).join(", ")})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Timestamp"}),c.jsxs("dd",{children:[de(Ce.time_myr)," Myr"]})]})]}),c.jsx("div",{className:"inspector-actions",children:c.jsx("button",{className:"button viewport-control","aria-pressed":Ge,onClick:()=>tt(oe=>!oe),children:Ge?"Following":"Follow particle"})})]}),c.jsxs("section",{className:"panel structures",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"C data structures"})}),c.jsxs("dl",{children:[c.jsxs("div",{children:[c.jsx("dt",{children:"Octree nodes"}),c.jsx("dd",{children:de(B==null?void 0:B.nodes)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Hash cells"}),c.jsx("dd",{children:de(B==null?void 0:B.cells)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Largest FoF group"}),c.jsx("dd",{children:de(B==null?void 0:B.largest)})]}),c.jsxs("div",{children:[c.jsx("dt",{children:"Min-heap"}),c.jsx("dd",{title:h.adaptive?"Heap schedules each synchronization step":"Fixed-step integration active",children:h.adaptive?"Active":"Idle"})]})]}),c.jsx("button",{className:"disclosure inspect",onClick:()=>{C(!Be),!Be&&v&&Ee()},"aria-expanded":Be,children:c.jsx("span",{children:Be?"Hide diagnostics":"Inspect diagnostics"})})]})]})]}),pe==="educator"?c.jsx(EC,{experiment:Z,onSelectExperiment:hi,onExport:_o}):c.jsx(MC,{experiment:Z,stats:B,onSelectExperiment:hi}),pe==="student"&&c.jsx(q0,{stats:B,config:h,title:"DATA STRUCTURES USED"}),Be&&pe==="student"&&c.jsxs("section",{className:"panel deep-diagnostics",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Engine diagnostics"})}),c.jsx("div",{className:"deep-grid",children:[["Depth","depth"],["Aggregates accepted","accepted"],["Nodes opened","opened"],["Stack pushes","pushes"],["Stack pops","pops"],["Force evaluations","interactions"],["Hash collisions","collisions"],["Candidates examined","candidates"],["Tree build (ms)","tree_ms"],["Force walk (ms)","force_ms"],["Last Δt (Myr)","last_dt"],["Heap builds","heap_builds"],["Heap peeks","heap_peeks"]].map(([oe,He])=>c.jsxs("div",{children:[c.jsx("span",{children:oe}),c.jsx("strong",{children:de(B==null?void 0:B[He],He.endsWith("_ms")||He==="last_dt"?2:0)})]},He))}),c.jsxs("div",{className:"groups",children:[c.jsx("button",{className:"button",disabled:!v,onClick:()=>void Ee(),children:"Refresh FoF groups"}),ce&&c.jsx("p",{role:"alert",children:ce}),E&&c.jsx("div",{className:"group-table",children:c.jsxs("table",{children:[c.jsx("caption",{children:"Largest geometric components at last refresh"}),c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:"Particles"}),c.jsx("th",{children:"Mass (M☉)"}),c.jsx("th",{children:"Centre (kpc)"})]})}),c.jsx("tbody",{children:E.slice(0,8).map((oe,He)=>c.jsxs("tr",{children:[c.jsx("td",{children:de(oe.count)}),c.jsx("td",{children:oe.mass.toExponential(3)}),c.jsx("td",{children:oe.center.map(vt=>de(vt,1)).join(" / ")})]},He))})]})})]})]}),c.jsxs("div",{className:"chart-heading",children:[c.jsx("div",{children:c.jsx("h2",{children:"Evolution"})}),c.jsxs("span",{children:[Y0[x]," ",c.jsx("b",{children:"·"})," Seed ",h.seed]})]}),c.jsxs("div",{className:"chart-grid",children:[c.jsx(td,{history:y,field:"separation",label:"Halo separation",unit:"kpc",color:"#2ec4ff",markerTime:h.preset==="collision"?($r=VS(y))==null?void 0:$r.time:void 0,markerLabel:"Closest approach"}),c.jsx(td,{history:y,field:"drift",label:"Energy conservation",unit:"% drift",color:"#c084fc",scale:100}),c.jsx(td,{history:y,field:"scatter",label:"Scattering events",unit:"cumulative",color:"#38bdf8"})]}),c.jsxs("details",{children:[c.jsx("summary",{children:"Inspect simulation snapshots"}),c.jsx(DC,{id:v,reference:r,setReference:l})]}),c.jsxs("footer",{children:[c.jsxs("span",{children:["Plummer halos · ",h.adaptive?"Experimental synchronized steps":"Fixed-step leapfrog"," · Physical units"]}),v&&c.jsxs("div",{className:"footer-downloads",children:[c.jsx("button",{className:"button",onClick:()=>wC(y),disabled:!y.length,children:"Export telemetry CSV"}),c.jsx("a",{href:"/api/runs/"+v+"/snapshot.h5",children:"Download HDF5 snapshot"})]})]})]}):c.jsxs("main",{className:"workspace secondary",children:[t==="comparison"&&c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"COMPARISON LAB",title:"CDM vs SIDM",text:"Two independent C17 simulation engines with identical initial conditions and synchronized playback."}),c.jsx(SC,{})]}),t==="algorithms"&&c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"ALGORITHM EXPLORER",title:"Data structures in the C17 engine",text:"Inspect Barnes–Hut, spatial hashing, Union-Find, and min-heap scheduling with live counters from your active simulation."}),c.jsx(q0,{stats:B,config:h})]}),t==="projection"&&c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"COMPARISON",title:"Compare simulation with public data",text:"Match your saved C simulation snapshots against a published lensing map."}),c.jsx(vC,{onRecord:s})]}),t==="calculator"&&c.jsx(UC,{}),t==="validation"&&c.jsx(OC,{}),t==="research"&&c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"RESEARCH",title:"Research evidence",text:"Trace model comparisons back to measured results and original research."}),c.jsx(_C,{recordId:a})]})]})]})}function gs({section:t,title:e,text:n}){return c.jsx("div",{className:"page-heading",children:c.jsxs("div",{children:[c.jsxs("p",{className:"crumb",children:["WORKBENCH ",c.jsx("span",{children:"/"})," ",t]}),c.jsx("h1",{children:e}),c.jsx("p",{className:"subtitle",children:n})]})})}function DC({id:t,reference:e,setReference:n}){const[i,a]=ee.useState((e==null?void 0:e.axis)??2),[s,r]=ee.useState((e==null?void 0:e.radius)??4500),[l,o]=ee.useState("cyan"),[u,h]=ee.useState(!0),[p,d]=ee.useState(null),[m,x]=ee.useState(!1),[M,v]=ee.useState("");async function f(N){N.preventDefault(),x(!0),v("");try{d(await(await vn("/api/runs/"+t+"/density?axis="+i+"&radius="+s)).json())}catch(w){v(w.message)}finally{x(!1)}}const g=e&&p&&e!==p&&e.axis===p.axis&&e.radius===p.radius&&e.bins===p.bins&&e.unit===p.unit&&Math.abs(e.time-p.time)<1e-8,S=g?{...p,values:p.values.map((N,w)=>N-e.values[w])}:null,y=g?Math.max(...e.values,...p.values):void 0,R=S?S.values.reduce((N,w)=>Math.max(N,Math.abs(w)),0):void 0,A=S&&S.values.reduce((N,w)=>N+Math.abs(w),0)/S.values.length,_=S&&Math.sqrt(S.values.reduce((N,w)=>N+w*w,0)/S.values.length),b=N=>(N.settings.sigma?"SIDM σ/m = "+N.settings.sigma+" cm²/g":"CDM")+" · seed "+N.settings.seed;return c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"MASS PROJECTION",title:"Projected mass density",text:"Inspect a snapshot or compare two simulations at the same physical time."}),c.jsxs("div",{className:"secondary-grid",children:[c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Projection settings"})}),c.jsxs("form",{className:"workspace-form",onSubmit:f,children:[c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Integrate along"}),c.jsxs("select",{value:i,onChange:N=>a(Number(N.target.value)),children:[c.jsx("option",{value:"2",children:"z axis (x–y plane)"}),c.jsx("option",{value:"1",children:"y axis (z–x plane)"}),c.jsx("option",{value:"0",children:"x axis (y–z plane)"})]})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Half-width (kpc)"}),c.jsx("input",{type:"number",min:"1",max:"1000000",required:!0,value:s,onChange:N=>r(Number(N.target.value))})]}),c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Color map"}),c.jsxs("select",{value:l,onChange:N=>o(N.target.value),children:[c.jsx("option",{value:"cyan",children:"Cyan"}),c.jsx("option",{value:"viridis",children:"Viridis"}),c.jsx("option",{value:"magma",children:"Magma"}),c.jsx("option",{value:"inferno",children:"Inferno"})]})]}),c.jsxs("label",{className:"matcher-confirm",children:[c.jsx("input",{type:"checkbox",checked:u,onChange:N=>h(N.target.checked)}),"Show 1D central cross-section"]}),c.jsx("button",{className:"button primary",disabled:!t||m,children:"Generate map"}),c.jsx("button",{type:"button",className:"button",disabled:!p,onClick:()=>n(p),children:"Pin as reference"}),e&&c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"muted",children:["Pinned at ",de(e.time)," Myr · ",b(e)]}),c.jsx("button",{type:"button",className:"button",onClick:()=>n(null),children:"Clear reference"})]}),M&&c.jsx("p",{role:"alert",children:M})]})]}),c.jsxs("div",{className:"projection-results",children:[e&&p&&e!==p&&!g&&c.jsx("p",{className:"error",children:"Match the pinned map’s time, axis and extent before computing residuals."}),c.jsxs("div",{className:e?"projection-pair":"",children:[e&&c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Pinned reference"})}),c.jsx(Pl,{data:e,maxValue:y,colorMap:l,showSlice:u}),c.jsx("p",{className:"projection-caption",children:b(e)})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Surface mass density (M☉/kpc²)"})}),c.jsx(Pl,{data:p,maxValue:y,colorMap:l,showSlice:u}),p&&c.jsx("p",{className:"projection-caption",children:b(p)})]})]}),S&&c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Residual (current − reference)"})}),c.jsxs("div",{className:"residual-layout",children:[c.jsx(Pl,{data:S,maxValue:R,residual:!0}),c.jsxs("div",{className:"workspace-form",children:[c.jsxs("div",{className:"result-grid",children:[c.jsxs("div",{children:[c.jsx("span",{children:"MAE"}),c.jsx("strong",{children:A==null?void 0:A.toExponential(3)}),c.jsx("small",{children:"M☉/kpc²"})]}),c.jsxs("div",{children:[c.jsx("span",{children:"RMSE"}),c.jsx("strong",{children:_==null?void 0:_.toExponential(3)}),c.jsx("small",{children:"M☉/kpc²"})]})]}),c.jsx("p",{className:"muted",children:"Pixel-wise surface-density differences. The two source maps share a color scale."})]})]})]})]})]})]})}const Z0=["NFW","Plummer","Hernquist","Burkert","Einasto"],LC=["ρₛ / [x(1 + x)²]","ρₛ(1 + x²)⁻⁵ᐟ²","ρₛ / [x(1 + x)³]","ρₛ / [(1 + x)(1 + x²)]","ρₛ exp[(2/α)(1 − xᵅ)]"];function UC(){const[t,e]=ee.useState(1),[n,i]=ee.useState([420,420,32e5,.18]),[a,s]=ee.useState(null),[r,l]=ee.useState(!1),[o,u]=ee.useState("");async function h(p){p.preventDefault(),u(""),l(!0);const[d,m,x,M]=n;try{const v=await(await vn("/api/profile?"+new URLSearchParams({profile:String(t),radius:String(d),scale:String(m),rho:String(x),alpha:String(M)}))).json();s({...v,profile:t,input:[...n]})}catch(v){u(v.message)}finally{l(!1)}}return c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"CALCULATOR",title:"Halo profile calculator",text:"Evaluate spherical density and enclosed mass using the C engine."}),c.jsxs("div",{className:"secondary-grid",children:[c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Profile inputs"})}),c.jsxs("form",{className:"workspace-form",onSubmit:h,children:[c.jsxs("label",{className:"field",children:[c.jsx("span",{children:"Density profile"}),c.jsx("select",{value:t,onChange:p=>e(Number(p.target.value)),children:Z0.map((p,d)=>c.jsx("option",{value:d,children:p},p))})]}),["Radius (kpc)","Scale radius (kpc)","Scale density (M☉/kpc³)","Einasto α"].slice(0,t===4?4:3).map((p,d)=>c.jsxs("label",{className:"field",children:[c.jsx("span",{children:p}),c.jsx("input",{type:"number",min:d===2?0:d===3?.05:1e-6,max:d===3?1:d===2?1e20:1e6,step:"any",required:!0,value:n[d],onChange:m=>i(n.map((x,M)=>M===d?Number(m.target.value):x))})]},p)),c.jsx("button",{className:"button primary",disabled:r,children:"Calculate"}),o&&c.jsx("p",{role:"alert",children:o})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"Profile results"})}),c.jsxs("div",{className:"workspace-form math",children:[c.jsxs("p",{children:["ρ(r) = ",LC[(a==null?void 0:a.profile)??t]]}),c.jsx("p",{children:"M(<r) = 4π ∫₀ʳ ρ(s) s² ds"}),c.jsx("p",{className:"muted",children:"x = r/rₛ. Spherical, idealized profile with no numerical truncation. Input uncertainties are unspecified."}),a&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"result-grid",children:[c.jsxs("div",{children:[c.jsx("span",{children:"Local density"}),c.jsx("strong",{children:a.density.toExponential(4)}),c.jsx("small",{children:"M☉/kpc³"})]}),c.jsxs("div",{children:[c.jsx("span",{children:"Enclosed mass"}),c.jsx("strong",{children:a.mass.toExponential(4)}),c.jsx("small",{children:"M☉"})]})]}),c.jsxs("p",{className:"muted",children:[Z0[a.profile]," at r = ",a.input[0]," kpc, rₛ = ",a.input[1]," kpc, ρₛ = ",a.input[2]," M☉/kpc³",a.profile===4?", α = "+a.input[3]:"","."]})]})]})]})]})]})}function OC(){const[t,e]=ee.useState(""),[n,i]=ee.useState("");return ee.useEffect(()=>{vn("/api/validation").then(a=>a.json()).then(a=>e(a.report)).catch(a=>i(a.message))},[]),c.jsxs(c.Fragment,{children:[c.jsx(gs,{section:"VALIDATION",title:"Numerical validation",text:"Measured results from the most recent local C test build."}),c.jsxs("section",{className:"panel",children:[c.jsx("div",{className:"panel-heading",children:c.jsx("h2",{children:"C17 test suite"})}),c.jsxs("div",{className:"workspace-form",children:[t&&c.jsx(dC,{report:t}),c.jsx("pre",{className:"validation-report",children:n||t||"Loading local results…"}),c.jsx("p",{className:"muted",children:"Force error is RMS acceleration error relative to direct gravity. Timing is specific to this build and machine. The isolated stability check covers one seed and 600 Myr."})]})]})]})}VE.createRoot(document.getElementById("root")).render(c.jsx(NC,{}));
