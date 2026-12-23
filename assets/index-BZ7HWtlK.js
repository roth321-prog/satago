var q1=Object.defineProperty;var W1=(o,e,i)=>e in o?q1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var X=(o,e,i)=>W1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Fd={exports:{}},Rl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V_;function Y1(){if(V_)return Rl;V_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Rl.Fragment=e,Rl.jsx=i,Rl.jsxs=i,Rl}var G_;function Z1(){return G_||(G_=1,Fd.exports=Y1()),Fd.exports}var N=Z1(),Hd={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function K1(){if(k_)return ue;k_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(G){return G===null||typeof G!="object"?null:(G=y&&G[y]||G["@@iterator"],typeof G=="function"?G:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function P(G,dt,nt){this.props=G,this.context=dt,this.refs=S,this.updater=nt||b}P.prototype.isReactComponent={},P.prototype.setState=function(G,dt){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,dt,"setState")},P.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function O(){}O.prototype=P.prototype;function T(G,dt,nt){this.props=G,this.context=dt,this.refs=S,this.updater=nt||b}var C=T.prototype=new O;C.constructor=T,M(C,P.prototype),C.isPureReactComponent=!0;var L=Array.isArray;function z(){}var H={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(G,dt,nt){var ct=nt.ref;return{$$typeof:o,type:G,key:dt,ref:ct!==void 0?ct:null,props:nt}}function B(G,dt){return w(G.type,dt,G.props)}function Q(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function st(G){var dt={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(nt){return dt[nt]})}var ft=/\/+/g;function W(G,dt){return typeof G=="object"&&G!==null&&G.key!=null?st(""+G.key):dt.toString(36)}function q(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(z,z):(G.status="pending",G.then(function(dt){G.status==="pending"&&(G.status="fulfilled",G.value=dt)},function(dt){G.status==="pending"&&(G.status="rejected",G.reason=dt)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function rt(G,dt,nt,ct,Tt){var zt=typeof G;(zt==="undefined"||zt==="boolean")&&(G=null);var Ct=!1;if(G===null)Ct=!0;else switch(zt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(G.$$typeof){case o:case e:Ct=!0;break;case g:return Ct=G._init,rt(Ct(G._payload),dt,nt,ct,Tt)}}if(Ct)return Tt=Tt(G),Ct=ct===""?"."+W(G,0):ct,L(Tt)?(nt="",Ct!=null&&(nt=Ct.replace(ft,"$&/")+"/"),rt(Tt,dt,nt,"",function(V){return V})):Tt!=null&&(Q(Tt)&&(Tt=B(Tt,nt+(Tt.key==null||G&&G.key===Tt.key?"":(""+Tt.key).replace(ft,"$&/")+"/")+Ct)),dt.push(Tt)),1;Ct=0;var bt=ct===""?".":ct+":";if(L(G))for(var Yt=0;Yt<G.length;Yt++)ct=G[Yt],zt=bt+W(ct,Yt),Ct+=rt(ct,dt,nt,zt,Tt);else if(Yt=E(G),typeof Yt=="function")for(G=Yt.call(G),Yt=0;!(ct=G.next()).done;)ct=ct.value,zt=bt+W(ct,Yt++),Ct+=rt(ct,dt,nt,zt,Tt);else if(zt==="object"){if(typeof G.then=="function")return rt(q(G),dt,nt,ct,Tt);throw dt=String(G),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(G,dt,nt){if(G==null)return G;var ct=[],Tt=0;return rt(G,ct,"","",function(zt){return dt.call(nt,zt,Tt++)}),ct}function xt(G){if(G._status===-1){var dt=G._result,nt=dt();nt.then(function(ct){(G._status===0||G._status===-1)&&(G._status=1,G._result=ct,nt.status===void 0&&(nt.status="fulfilled",nt.value=ct))},function(ct){(G._status===0||G._status===-1)&&(G._status=2,G._result=ct,nt.status===void 0&&(nt.status="rejected",nt.reason=ct))}),G._status===-1&&(G._status=0,G._result=nt)}if(G._status===1)return G._result.default;throw G._result}var St=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function Nt(G){var dt=H.T,nt={};nt.types=dt!==null?dt.types:null,H.T=nt;try{var ct=G(),Tt=H.S;Tt!==null&&Tt(nt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(z,St)}catch(zt){St(zt)}finally{dt!==null&&nt.types!==null&&(dt.types=nt.types),H.T=dt}}function ae(G){var dt=H.T;if(dt!==null){var nt=dt.types;nt===null?dt.types=[G]:nt.indexOf(G)===-1&&nt.push(G)}else Nt(ae.bind(null,G))}var Me={map:Z,forEach:function(G,dt,nt){Z(G,function(){dt.apply(this,arguments)},nt)},count:function(G){var dt=0;return Z(G,function(){dt++}),dt},toArray:function(G){return Z(G,function(dt){return dt})||[]},only:function(G){if(!Q(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return ue.Activity=v,ue.Children=Me,ue.Component=P,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=T,ue.StrictMode=s,ue.Suspense=m,ue.ViewTransition=_,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,ue.__COMPILER_RUNTIME={__proto__:null,c:function(G){return H.H.useMemoCache(G)}},ue.addTransitionType=ae,ue.cache=function(G){return function(){return G.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(G,dt,nt){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var ct=M({},G.props),Tt=G.key;if(dt!=null)for(zt in dt.key!==void 0&&(Tt=""+dt.key),dt)!D.call(dt,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&dt.ref===void 0||(ct[zt]=dt[zt]);var zt=arguments.length-2;if(zt===1)ct.children=nt;else if(1<zt){for(var Ct=Array(zt),bt=0;bt<zt;bt++)Ct[bt]=arguments[bt+2];ct.children=Ct}return w(G.type,Tt,ct)},ue.createContext=function(G){return G={$$typeof:h,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:c,_context:G},G},ue.createElement=function(G,dt,nt){var ct,Tt={},zt=null;if(dt!=null)for(ct in dt.key!==void 0&&(zt=""+dt.key),dt)D.call(dt,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Tt[ct]=dt[ct]);var Ct=arguments.length-2;if(Ct===1)Tt.children=nt;else if(1<Ct){for(var bt=Array(Ct),Yt=0;Yt<Ct;Yt++)bt[Yt]=arguments[Yt+2];Tt.children=bt}if(G&&G.defaultProps)for(ct in Ct=G.defaultProps,Ct)Tt[ct]===void 0&&(Tt[ct]=Ct[ct]);return w(G,zt,Tt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(G){return{$$typeof:d,render:G}},ue.isValidElement=Q,ue.lazy=function(G){return{$$typeof:g,_payload:{_status:-1,_result:G},_init:xt}},ue.memo=function(G,dt){return{$$typeof:p,type:G,compare:dt===void 0?null:dt}},ue.startTransition=Nt,ue.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},ue.use=function(G){return H.H.use(G)},ue.useActionState=function(G,dt,nt){return H.H.useActionState(G,dt,nt)},ue.useCallback=function(G,dt){return H.H.useCallback(G,dt)},ue.useContext=function(G){return H.H.useContext(G)},ue.useDebugValue=function(){},ue.useDeferredValue=function(G,dt){return H.H.useDeferredValue(G,dt)},ue.useEffect=function(G,dt){return H.H.useEffect(G,dt)},ue.useEffectEvent=function(G){return H.H.useEffectEvent(G)},ue.useId=function(){return H.H.useId()},ue.useImperativeHandle=function(G,dt,nt){return H.H.useImperativeHandle(G,dt,nt)},ue.useInsertionEffect=function(G,dt){return H.H.useInsertionEffect(G,dt)},ue.useLayoutEffect=function(G,dt){return H.H.useLayoutEffect(G,dt)},ue.useMemo=function(G,dt){return H.H.useMemo(G,dt)},ue.useOptimistic=function(G,dt){return H.H.useOptimistic(G,dt)},ue.useReducer=function(G,dt,nt){return H.H.useReducer(G,dt,nt)},ue.useRef=function(G){return H.H.useRef(G)},ue.useState=function(G){return H.H.useState(G)},ue.useSyncExternalStore=function(G,dt,nt){return H.H.useSyncExternalStore(G,dt,nt)},ue.useTransition=function(){return H.H.useTransition()},ue.version="19.3.1",ue}var X_;function vm(){return X_||(X_=1,Hd.exports=K1()),Hd.exports}var pe=vm(),Vd={exports:{}},Cl={},Gd={exports:{}},kd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function Q1(){return j_||(j_=1,(function(o){function e(q,rt){var Z=q.length;q.push(rt);t:for(;0<Z;){var xt=Z-1>>>1,St=q[xt];if(0<l(St,rt))q[xt]=rt,q[Z]=St,Z=xt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var rt=q[0],Z=q.pop();if(Z!==rt){q[0]=Z;t:for(var xt=0,St=q.length,Nt=St>>>1;xt<Nt;){var ae=2*(xt+1)-1,Me=q[ae],G=ae+1,dt=q[G];if(0>l(Me,Z))G<St&&0>l(dt,Me)?(q[xt]=dt,q[G]=Z,xt=G):(q[xt]=Me,q[ae]=Z,xt=ae);else if(G<St&&0>l(dt,Z))q[xt]=dt,q[G]=Z,xt=G;else break t}}return rt}function l(q,rt){var Z=q.sortIndex-rt.sortIndex;return Z!==0?Z:q.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],g=1,v=null,_=3,y=!1,E=!1,b=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function T(q){for(var rt=i(p);rt!==null;){if(rt.callback===null)s(p);else if(rt.startTime<=q)s(p),rt.sortIndex=rt.expirationTime,e(m,rt);else break;rt=i(p)}}function C(q){if(b=!1,T(q),!E)if(i(m)!==null)E=!0,L||(L=!0,Q());else{var rt=i(p);rt!==null&&W(C,rt.startTime-q)}}var L=!1,z=-1,H=5,D=-1;function w(){return M?!0:!(o.unstable_now()-D<H)}function B(){if(M=!1,L){var q=o.unstable_now();D=q;var rt=!0;try{t:{E=!1,b&&(b=!1,P(z),z=-1),y=!0;var Z=_;try{e:{for(T(q),v=i(m);v!==null&&!(v.expirationTime>q&&w());){var xt=v.callback;if(typeof xt=="function"){v.callback=null,_=v.priorityLevel;var St=xt(v.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){v.callback=St,T(q),rt=!0;break e}v===i(m)&&s(m),T(q)}else s(m);v=i(m)}if(v!==null)rt=!0;else{var Nt=i(p);Nt!==null&&W(C,Nt.startTime-q),rt=!1}}break t}finally{v=null,_=Z,y=!1}rt=void 0}}finally{rt?Q():L=!1}}}var Q;if(typeof O=="function")Q=function(){O(B)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=B,Q=function(){ft.postMessage(null)}}else Q=function(){S(B,0)};function W(q,rt){z=S(function(){q(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(q){switch(_){case 1:case 2:case 3:var rt=3;break;default:rt=_}var Z=_;_=rt;try{return q()}finally{_=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,rt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Z=_;_=q;try{return rt()}finally{_=Z}},o.unstable_scheduleCallback=function(q,rt,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,q={id:g++,callback:rt,priorityLevel:q,startTime:Z,expirationTime:St,sortIndex:-1},Z>xt?(q.sortIndex=Z,e(p,q),i(m)===null&&q===i(p)&&(b?(P(z),z=-1):b=!0,W(C,Z-xt))):(q.sortIndex=St,e(m,q),E||y||(E=!0,L||(L=!0,Q()))),q},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(q){var rt=_;return function(){var Z=_;_=rt;try{return q.apply(this,arguments)}finally{_=Z}}}})(kd)),kd}var q_;function J1(){return q_||(q_=1,Gd.exports=Q1()),Gd.exports}var Xd={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W_;function $1(){if(W_)return In;W_=1;var o=vm();function e(g){var v="https://react.dev/errors/"+g;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,v,_){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:g,containerInfo:v,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,v){if(g==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,In.browser=function(g){return{$$typeof:c,_reason:g}},In.createPortal=function(g,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return d(g,v,null,_)},In.flushSync=function(g){var v=m.T,_=s.p;try{if(m.T=null,s.p=2,g)return g()}finally{m.T=v,s.p=_,s.d.f()}},In.preconnect=function(g,v){typeof g=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(g,v))},In.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},In.preinit=function(g,v){if(typeof g=="string"&&v&&typeof v.as=="string"){var _=v.as,y=p(_,v.crossOrigin),E=typeof v.integrity=="string"?v.integrity:void 0,b=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?s.d.S(g,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:b}):_==="script"&&s.d.X(g,{crossOrigin:y,integrity:E,fetchPriority:b,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},In.preinitModule=function(g,v){if(typeof g=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=p(v.as,v.crossOrigin);s.d.M(g,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(g)},In.preload=function(g,v){if(typeof g=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,y=p(_,v.crossOrigin);s.d.L(g,_,{crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},In.preloadModule=function(g,v){if(typeof g=="string")if(v){var _=p(v.as,v.crossOrigin);s.d.m(g,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(g)},In.requestFormReset=function(g){s.d.r(g)},In.unstable_batchedUpdates=function(g,v){return g(v)},In.useFormState=function(g,v,_){return m.H.useFormState(g,v,_)},In.useFormStatus=function(){return m.H.useHostTransitionStatus()},In.version="19.3.1",In}var Y_;function tE(){if(Y_)return Xd.exports;Y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Xd.exports=$1(),Xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function eE(){if(Z_)return Cl;Z_=1;var o=J1(),e=vm(),i=tE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,A=u.child;A;){if(A===a){x=!0,a=u,r=f;break}if(A===r){x=!0,r=u,a=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===a){x=!0,a=f,r=u;break}if(A===r){x=!0,r=f,a=u;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=_(t);return a===null||b(n,t,a.child,{foundSelf:!1}),n}function b(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,P=null;function O(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function T(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(S=t),!0):!1}function C(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,H=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),W=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Me=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),nt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=nt&&t[nt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case st:return"Profiler";case Q:return"StrictMode";case rt:return"Suspense";case Z:return"SuspenseList";case Nt:return"Activity";case G:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case W:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Yt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V={pending:!1,data:null,method:null,action:null},je=[],le=-1;function $t(t){return{current:t}}function Pt(t){0>le||(t.current=je[le],je[le]=null,le--)}function re(t,n){le++,je[le]=t.current,t.current=n}var Gt=$t(null),ce=$t(null),Ke=$t(null),$e=$t(null);function I(t,n){switch(re(Ke,n),re(ce,t),re(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Kg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Kg(n),t=Qg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(Gt),re(Gt,t)}function R(){Pt(Gt),Pt(ce),Pt(Ke)}function ot(t){var n=t.memoizedState;n!==null&&(io._currentValue=n.memoizedState,re($e,t)),n=Gt.current;var a=Qg(n,t.type);n!==a&&(re(ce,t),re(Gt,a))}function vt(t){ce.current===t&&(Pt(Gt),Pt(ce)),$e.current===t&&(Pt($e),io._currentValue=V)}var Mt,pt;function jt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+pt}var Dt=!1;function Kt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var Y=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){Y=Ot}gt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Y=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&Y&&typeof Ot.stack=="string")return[Ot.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var F=x.split(`
`),J=A.split(`
`);for(u=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(r===F.length||u===J.length)for(r=F.length-1,u=J.length-1;1<=r&&0<=u&&F[r]!==J[u];)u--;for(;1<=r&&0<=u;r--,u--)if(F[r]!==J[u]){if(r!==1||u!==1)do if(r--,u--,0>u||F[r]!==J[u]){var lt=`
`+F[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?jt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return jt(t.type);case 16:return jt("Lazy");case 13:return t.child!==n&&n!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function wt(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,se=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,de=o.unstable_requestPaint,j=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,fe=o.log,qe=o.unstable_setDisableYieldValue,Ae=null,on=null;function Mn(t){if(typeof fe=="function"&&qe(t),on&&typeof on.setStrictMode=="function")try{on.setStrictMode(Ae,t)}catch{}}var Vn=Math.clz32?Math.clz32:tc,ga=Math.log,Bo=Math.LN2;function tc(t){return t>>>=0,t===0?32:31-(ga(t)/Bo|0)|0}var Os=256,_a=262144,zs=4194304;function Ti(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ps(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?u=Ti(r):(x&=A,x!==0?u=Ti(x):a||(a=A&~t,a!==0&&(u=Ti(a))))):(A=r&~f,A!==0?u=Ti(A):x!==0?u=Ti(x):a||(a=r&~t,a!==0&&(u=Ti(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ya(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ec(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Vn(a),u=1<<r;n|=t[r],a&=~u}return n}function df(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nc(){var t=zs;return zs<<=1,(zs&62914560)===0&&(zs=4194304),t}function Fo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Is(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function pf(t,n,a,r,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,F=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Vn(a),gt=1<<lt;A[lt]=0,F[lt]=-1;var Y=J[lt];if(Y!==null)for(J[lt]=null,lt=0;lt<Y.length;lt++){var it=Y[lt];it!==null&&(it.lane&=-536870913)}a&=~gt}r!==0&&U(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function U(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Vn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Vn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ut(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=Yt.p;return t!==0?t:(t=window.event,t===void 0?32:O_(t.type))}function Ft(t,n){var a=Yt.p;try{return Yt.p=t,n()}finally{Yt.p=a}}var Vt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Vt,qt="__reactProps$"+Vt,ie="__reactContainer$"+Vt,ee="__reactEvents$"+Vt,Ee="__reactListeners$"+Vt,He="__reactHandles$"+Vt,an="__reactResources$"+Vt,Ie="__reactMarker$"+Vt,Le="__reactLoad$"+Vt;function ne(t){delete t[Ut],delete t[qt],delete t[Ee],delete t[He]}function Be(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=p_(t);t!==null;){if(a=t[Ut])return a;t=p_(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function En(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ci(t){var n=t[an];return n||(n=t[an]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(t){t[Ie]=!0}function Za(t){t[Le]=void 0}var tn=new Set,Yn={};function mn(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(Yn[t]=n,t=0;t<n.length;t++)tn.add(n[t])}var Gn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yr={},Ki={};function fS(t){return It.call(Ki,t)?!0:It.call(yr,t)?!1:Gn.test(t)?Ki[t]=!0:(yr[t]=!0,!1)}var ze=!1;function Pm(){var t=ze;return ze=!1,t}function ic(t,n,a){if(fS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ac(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function xa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ui(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function mf(t){if(!t._valueTracker){var n=Im(t)?"checked":"value";t._valueTracker=hS(t,n,""+t[n])}}function Bm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Im(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var dS=/[\n"\\]/g;function bi(t){return t.replace(dS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function vf(t,n,a,r,u,f,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ui(n)):t.value!==""+ui(n)&&(t.value=""+ui(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?gf(t,ui(t.value)):gf(t,ui(n)):a!=null?gf(t,ui(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ui(A):t.removeAttribute("name")}function Fm(t,n,a,r,u,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){mf(t);return}a=a!=null?""+ui(a):"",n=n!=null?""+ui(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),mf(t)}function gf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Sr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ui(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Hm(t,n,a){if(n!=null&&(n=""+ui(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ui(a):""}function Vm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ui(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),mf(t)}function Mr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var pS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||pS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function km(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",ze=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Gm(t,u,r),ze=!0)}else for(var f in n)n.hasOwnProperty(f)&&Gm(t,f,n[f])}function _f(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sc(t){return vS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var xf=null;function yf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Er=null,Tr=null;function Xm(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(vf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[qt]||null;if(!u)throw Error(s(90));vf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Bm(r)}break t;case"textarea":Hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Sr(t,!!a.multiple,n,!1)}}}var Sf=!1;function jm(t,n,a){if(Sf)return t(n,a);Sf=!0;try{var r=t(n);return r}finally{if(Sf=!1,(Er!==null||Tr!==null)&&(su(),Er&&(n=Er,t=Tr,Tr=Er=null,Xm(n),t)))for(n=0;n<t.length;n++)Xm(t[n])}}function Ho(t,n){var a=t.stateNode;if(a===null)return null;var r=a[qt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mf=!1;if(ya)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){Mf=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{Mf=!1}var Ka=null,Ef=null,rc=null;function qm(){if(rc)return rc;var t,n=Ef,a=n.length,r,u="value"in Ka?Ka.value:Ka.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return rc=u.slice(t,1<r?1-r:void 0)}function oc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function lc(){return!0}function Wm(){return!1}function Zn(t){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?lc:Wm,this.isPropagationStopped=Wm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=lc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=lc)},persist:function(){},isPersistent:lc}),n}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cc=Zn(Qa),Go=z({},Qa,{view:0,detail:0}),gS=Zn(Go),Tf,bf,ko,uc=z({},Go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ko&&(ko&&t.type==="mousemove"?(Tf=t.screenX-ko.screenX,bf=t.screenY-ko.screenY):bf=Tf=0,ko=t),Tf)},movementY:function(t){return"movementY"in t?t.movementY:bf}}),Ym=Zn(uc),_S=z({},uc,{dataTransfer:0}),xS=Zn(_S),yS=z({},Go,{relatedTarget:0}),Af=Zn(yS),SS=z({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),MS=Zn(SS),ES=z({},Qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TS=Zn(ES),bS=z({},Qa,{data:0}),Zm=Zn(bS),AS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},RS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=RS[t])?!!n[t]:!1}function wf(){return CS}var DS=z({},Go,{key:function(t){if(t.key){var n=AS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=oc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wf,charCode:function(t){return t.type==="keypress"?oc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?oc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),NS=Zn(DS),US=z({},uc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Km=Zn(US),LS=z({},Qa,{submitter:0}),OS=Zn(LS),zS=z({},Go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wf}),PS=Zn(zS),IS=z({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),BS=Zn(IS),FS=z({},uc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),HS=Zn(FS),VS=z({},Qa,{newState:0,oldState:0,source:0}),GS=Zn(VS),kS=[9,13,27,32],Rf=ya&&"CompositionEvent"in window,Xo=null;ya&&"documentMode"in document&&(Xo=document.documentMode);var XS=ya&&"TextEvent"in window&&!Xo,Qm=ya&&(!Rf||Xo&&8<Xo&&11>=Xo),Jm=" ",$m=!1;function t0(t,n){switch(t){case"keyup":return kS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var br=!1;function jS(t,n){switch(t){case"compositionend":return e0(n);case"keypress":return n.which!==32?null:($m=!0,Jm);case"textInput":return t=n.data,t===Jm&&$m?null:t;default:return null}}function qS(t,n){if(br)return t==="compositionend"||!Rf&&t0(t,n)?(t=qm(),rc=Ef=Ka=null,br=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Qm&&n.locale!=="ko"?null:n.data;default:return null}}var WS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!WS[t.type]:n==="textarea"}function i0(t,n,a,r){Er?Tr?Tr.push(r):Tr=[r]:Er=r,n=fu(n,"onChange"),0<n.length&&(a=new cc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var jo=null,qo=null;function YS(t){Xg(t,0)}function fc(t){var n=En(t);if(Bm(n))return t}function a0(t,n){if(t==="change")return n}var s0=!1;if(ya){var Cf;if(ya){var Df="oninput"in document;if(!Df){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),Df=typeof r0.oninput=="function"}Cf=Df}else Cf=!1;s0=Cf&&(!document.documentMode||9<document.documentMode)}function o0(){jo&&(jo.detachEvent("onpropertychange",l0),qo=jo=null)}function l0(t){if(t.propertyName==="value"&&fc(qo)){var n=[];i0(n,qo,t,yf(t)),jm(YS,n)}}function ZS(t,n,a){t==="focusin"?(o0(),jo=n,qo=a,jo.attachEvent("onpropertychange",l0)):t==="focusout"&&o0()}function KS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return fc(qo)}function QS(t,n){if(t==="click")return fc(n)}function JS(t,n){if(t==="input"||t==="change")return fc(n)}function $S(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:$S;function Wo(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!It.call(n,u)||!fi(t[u],n[u]))return!1}return!0}function Nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function c0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function u0(t,n){var a=c0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=c0(a)}}function f0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?f0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function h0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Nf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Nf(t.document)}return n}function Uf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var tM=ya&&"documentMode"in document&&11>=document.documentMode,Ar=null,Lf=null,Yo=null,Of=!1;function d0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||Ar==null||Ar!==Nf(r)||(r=Ar,"selectionStart"in r&&Uf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Yo&&Wo(Yo,r)||(Yo=r,r=fu(Lf,"onSelect"),0<r.length&&(n=new cc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Ar)))}function Bs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var wr={animationend:Bs("Animation","AnimationEnd"),animationiteration:Bs("Animation","AnimationIteration"),animationstart:Bs("Animation","AnimationStart"),transitionrun:Bs("Transition","TransitionRun"),transitionstart:Bs("Transition","TransitionStart"),transitioncancel:Bs("Transition","TransitionCancel"),transitionend:Bs("Transition","TransitionEnd")},zf={},p0={};ya&&(p0=document.createElement("div").style,"AnimationEvent"in window||(delete wr.animationend.animation,delete wr.animationiteration.animation,delete wr.animationstart.animation),"TransitionEvent"in window||delete wr.transitionend.transition);function Fs(t){if(zf[t])return zf[t];if(!wr[t])return t;var n=wr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in p0)return zf[t]=n[a];return t}var m0=Fs("animationend"),v0=Fs("animationiteration"),g0=Fs("animationstart"),eM=Fs("transitionrun"),nM=Fs("transitionstart"),iM=Fs("transitioncancel"),_0=Fs("transitionend"),x0=new Map,Pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pf.push("scrollEnd");function Fi(t,n){x0.set(t,n),mn(n,[t])}var aM=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=ki.identifierPrefix;var a=aM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function y0(t){if(t==null||typeof t=="string")return t;var n=null,a=Wr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Ma(t,n){return t=y0(t),n=y0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var hc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ai=[],Rr=0,If=0;function dc(){for(var t=Rr,n=If=Rr=0;n<t;){var a=Ai[n];Ai[n++]=null;var r=Ai[n];Ai[n++]=null;var u=Ai[n];Ai[n++]=null;var f=Ai[n];if(Ai[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&S0(a,u,f)}}function pc(t,n,a,r){Ai[Rr++]=t,Ai[Rr++]=n,Ai[Rr++]=a,Ai[Rr++]=r,If|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Bf(t,n,a,r){return pc(t,n,a,r),mc(t)}function Hs(t,n){return pc(t,null,null,n),mc(t)}function S0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Vn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function mc(t){if(50<vl)throw vl=0,au=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Cr={};function sM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(t,n,a,r){return new sM(t,n,a,r)}function Ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ea(t,n){var a=t.alternate;return a===null?(a=ni(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function M0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function vc(t,n,a,r,u,f){var x=0;if(r=t,typeof r=="function")Ff(r)&&(x=1);else if(typeof r=="string")x=L1(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Nt:return t=ni(31,a,n,u),t.elementType=Nt,t.lanes=f,t;case B:return Vs(a.children,u,f,n);case Q:x=8,u|=24;break;case st:return t=ni(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case rt:return t=ni(13,a,n,u),t.elementType=rt,t.lanes=f,t;case Z:return t=ni(19,a,n,u),t.elementType=Z,t.lanes=f,t;case ae:case G:return t=u|32,t=ni(30,a,n,t),t.elementType=G,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case W:x=10;break t;case ft:x=9;break t;case q:x=11;break t;case xt:x=14;break t;case St:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ni(x,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Vs(t,n,a,r){return t=ni(7,t,r,n),t.lanes=a,t}function Hf(t,n,a){return t=ni(6,t,null,n),t.lanes=a,t}function E0(t){var n=ni(18,null,null,0);return n.stateNode=t,n}function Vf(t,n,a){return n=ni(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var T0=new WeakMap;function wi(t,n){if(typeof t=="object"&&t!==null){var a=T0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:wt(n)},T0.set(t,n),n)}return{value:t,source:n,stack:wt(n)}}var Dr=[],Nr=0,gc=null,Zo=0,Ri=[],Ci=0,Ja=null,Ji=1,$i="";function Ta(t,n){Dr[Nr++]=Zo,Dr[Nr++]=gc,gc=t,Zo=n}function b0(t,n,a){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Ja,Ja=t;var r=Ji;t=$i;var u=32-Vn(r)-1;r&=~(1<<u),a+=1;var f=32-Vn(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,Ji=1<<32-Vn(n)+u|a<<u|r,$i=f+t}else Ji=1<<f|a<<u|r,$i=t}function _c(t){t.return!==null&&(Ta(t,1),b0(t,1,0))}function Gf(t){for(;t===gc;)gc=Dr[--Nr],Dr[Nr]=null,Zo=Dr[--Nr],Dr[Nr]=null;for(;t===Ja;)Ja=Ri[--Ci],Ri[Ci]=null,$i=Ri[--Ci],Ri[Ci]=null,Ji=Ri[--Ci],Ri[Ci]=null}function A0(t,n){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Ja,Ji=n.id,$i=n.overflow,Ja=t}var Rn=null,en=null,Se=!1,$a=null,Di=!1,kf=Error(s(519));function ts(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ko(wi(n,t)),kf}function w0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[qt]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<_l.length;a++)be(_l[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Fm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Vm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Yg(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||ts(t,!0)}function xc(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:Rn=Rn.return}}function Ur(t){if(t!==Rn)return!1;if(!Se)return xc(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||xd(t.type,t.memoizedProps)),a=!a),a&&en&&ts(t),xc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=d_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=d_(t)}else n===27?(n=en,vs(t.type)?(t=Rd,Rd=null,en=t):en=n):en=Rn?Ui(t.stateNode.nextSibling):null;return!0}function Gs(){en=Rn=null,Se=!1}function Xf(){var t=$a;return t!==null&&(si===null?si=t:si.push.apply(si,t),$a=null),t}function Ko(t){$a===null?$a=[t]:$a.push(t)}var jf=$t(null),ks=null,ba=null;function es(t,n,a){re(jf,n._currentValue),n._currentValue=a}function Aa(t){t._currentValue=jf.current,Pt(jf)}function yc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function qf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var F=0;F<n.length;F++)if(A.context===n[F]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),yc(f.return,a,t),r||(x=null);break t}f=A.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),yc(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),yc(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Xs(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=u.type;fi(u.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(u===$e.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(io):t=[io])}u=u.return}return t!==null&&qf(n,t,a,r),n.flags|=262144,t!==null}function Sc(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function js(t){ks=t,ba=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return R0(ks,t)}function Mc(t,n){return ks===null&&js(t),R0(t,n)}function R0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ba===null){if(t===null)throw Error(s(308));ba=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ba=ba.next=n;return a}var rM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},oM=o.unstable_scheduleCallback,lM=o.unstable_NormalPriority,vn={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wf(){return{controller:new rM,data:new Map,refCount:0}}function Qo(t){t.refCount--,t.refCount===0&&oM(lM,function(){t.controller.abort()})}function C0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Jo=null;function cM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var $o=null,Yf=0,qs=0,Lr=null;function uM(t,n){if($o===null){var a=$o=[];Yf=0,qs=ud(),Lr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Yf++,n.then(D0,D0),n}function D0(){if(--Yf===0&&(Jo=null,$o!==null)){Lr!==null&&(Lr.status="fulfilled");var t=$o;$o=null,qs=0,Lr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function fM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var N0=bt.S;bt.S=function(t,n){if(Eg=j(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&uM(t,n),Jo!==null)for(var a=Qr;a!==null;)C0(a,Jo),a=a.next;if(a=t.types,a!==null){for(var r=Qr;r!==null;)C0(r,a),r=r.next;if(qs!==0){r=Jo,r===null&&(r=Jo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}N0!==null&&N0(t,n)};var Ws=$t(null);function Zf(){var t=Ws.current;return t!==null?t:Qe.pooledCache}function Ec(t,n){n===null?re(Ws,Ws.current):re(Ws,n.pool)}function U0(){var t=Zf();return t===null?null:{parent:vn._currentValue,pool:t}}var Or=Error(s(460)),Kf=Error(s(474)),Tc=Error(s(542)),bc={then:function(){}};function L0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function O0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,P0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,P0(t),t}throw Zs=n,Or}}function Ys(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Zs=a,Or):a}}var Zs=null;function z0(){if(Zs===null)throw Error(s(459));var t=Zs;return Zs=null,t}function P0(t){if(t===Or||t===Tc)throw Error(s(483))}var zr=null,tl=0;function Ac(t){var n=tl;return tl+=1,zr===null&&(zr=[]),O0(zr,t,n)}function ns(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function wc(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function I0(t){function n(K,k){if(t){var et=K.deletions;et===null?(K.deletions=[k],K.flags|=16):et.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function u(K,k){return K=Ea(K,k),K.index=0,K.sibling=null,K}function f(K,k,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<k?(K.flags|=2,k):et):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,k,et,mt){return k===null||k.tag!==6?(k=Hf(et,K.mode,mt),k.return=K,k):(k=u(k,et),k.return=K,k)}function F(K,k,et,mt){var kt=et.type;return kt===B?(K=lt(K,k,et.props.children,mt,et.key),ns(K,et),K):k!==null&&(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Ys(kt)===k.type)?(k=u(k,et.props),ns(k,et),k.return=K,k):(k=vc(et.type,et.key,et.props,null,K.mode,mt),ns(k,et),k.return=K,k)}function J(K,k,et,mt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=Vf(et,K.mode,mt),k.return=K,k):(k=u(k,et.children||[]),k.return=K,k)}function lt(K,k,et,mt,kt){return k===null||k.tag!==7?(k=Vs(et,K.mode,mt,kt),k.return=K,k):(k=u(k,et),k.return=K,k)}function gt(K,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Hf(""+k,K.mode,et),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return et=vc(k.type,k.key,k.props,null,K.mode,et),ns(et,k),et.return=K,et;case w:return k=Vf(k,K.mode,et),k.return=K,k;case St:return k=Ys(k),gt(K,k,et)}if(Ct(k)||ct(k))return k=Vs(k,K.mode,et,null),k.return=K,k;if(typeof k.then=="function")return gt(K,Ac(k),et);if(k.$$typeof===W)return gt(K,Mc(K,k),et);wc(K,k)}return null}function Y(K,k,et,mt){var kt=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return kt!==null?null:A(K,k,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===kt?F(K,k,et,mt):null;case w:return et.key===kt?J(K,k,et,mt):null;case St:return et=Ys(et),Y(K,k,et,mt)}if(Ct(et)||ct(et))return kt!==null?null:lt(K,k,et,mt,null);if(typeof et.then=="function")return Y(K,k,Ac(et),mt);if(et.$$typeof===W)return Y(K,k,Mc(K,et),mt);wc(K,et)}return null}function it(K,k,et,mt,kt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return K=K.get(et)||null,A(k,K,""+mt,kt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case D:return K=K.get(mt.key===null?et:mt.key)||null,F(k,K,mt,kt);case w:return K=K.get(mt.key===null?et:mt.key)||null,J(k,K,mt,kt);case St:return mt=Ys(mt),it(K,k,et,mt,kt)}if(Ct(mt)||ct(mt))return K=K.get(et)||null,lt(k,K,mt,kt,null);if(typeof mt.then=="function")return it(K,k,et,Ac(mt),kt);if(mt.$$typeof===W)return it(K,k,et,Mc(k,mt),kt);wc(k,mt)}return null}function Ot(K,k,et,mt){for(var kt=null,Re=null,te=k,oe=k=0,xn=null;te!==null&&oe<et.length;oe++){te.index>oe?(xn=te,te=null):xn=te.sibling;var Ne=Y(K,te,et[oe],mt);if(Ne===null){te===null&&(te=xn);break}t&&te&&Ne.alternate===null&&n(K,te),k=f(Ne,k,oe),Re===null?kt=Ne:Re.sibling=Ne,Re=Ne,te=xn}if(oe===et.length)return a(K,te),Se&&Ta(K,oe),kt;if(te===null){for(;oe<et.length;oe++)te=gt(K,et[oe],mt),te!==null&&(k=f(te,k,oe),Re===null?kt=te:Re.sibling=te,Re=te);return Se&&Ta(K,oe),kt}for(te=r(te);oe<et.length;oe++)xn=it(te,K,oe,et[oe],mt),xn!==null&&(t&&(Ne=xn.alternate,Ne!==null&&te.delete(Ne.key===null?oe:Ne.key)),k=f(xn,k,oe),Re===null?kt=xn:Re.sibling=xn,Re=xn);return t&&te.forEach(function(Ss){return n(K,Ss)}),Se&&Ta(K,oe),kt}function Wt(K,k,et,mt){if(et==null)throw Error(s(151));for(var kt=null,Re=null,te=k,oe=k=0,xn=null,Ne=et.next();te!==null&&!Ne.done;oe++,Ne=et.next()){te.index>oe?(xn=te,te=null):xn=te.sibling;var Ss=Y(K,te,Ne.value,mt);if(Ss===null){te===null&&(te=xn);break}t&&te&&Ss.alternate===null&&n(K,te),k=f(Ss,k,oe),Re===null?kt=Ss:Re.sibling=Ss,Re=Ss,te=xn}if(Ne.done)return a(K,te),Se&&Ta(K,oe),kt;if(te===null){for(;!Ne.done;oe++,Ne=et.next())Ne=gt(K,Ne.value,mt),Ne!==null&&(k=f(Ne,k,oe),Re===null?kt=Ne:Re.sibling=Ne,Re=Ne);return Se&&Ta(K,oe),kt}for(te=r(te);!Ne.done;oe++,Ne=et.next())Ne=it(te,K,oe,Ne.value,mt),Ne!==null&&(t&&(xn=Ne.alternate,xn!==null&&te.delete(xn.key===null?oe:xn.key)),k=f(Ne,k,oe),Re===null?kt=Ne:Re.sibling=Ne,Re=Ne);return t&&te.forEach(function(j1){return n(K,j1)}),Se&&Ta(K,oe),kt}function ve(K,k,et,mt){if(typeof et=="object"&&et!==null&&et.type===B&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var kt=et.key;k!==null;){if(k.key===kt){if(kt=et.type,kt===B){if(k.tag===7){a(K,k.sibling),mt=u(k,et.props.children),ns(mt,et),mt.return=K,K=mt;break t}}else if(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Ys(kt)===k.type){a(K,k.sibling),mt=u(k,et.props),ns(mt,et),mt.return=K,K=mt;break t}a(K,k);break}else n(K,k);k=k.sibling}et.type===B?(mt=Vs(et.props.children,K.mode,mt,et.key),ns(mt,et),mt.return=K,K=mt):(mt=vc(et.type,et.key,et.props,null,K.mode,mt),ns(mt,et),mt.return=K,K=mt)}return x(K);case w:t:{for(kt=et.key;k!==null;){if(k.key===kt)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){a(K,k.sibling),mt=u(k,et.children||[]),mt.return=K,K=mt;break t}else{a(K,k);break}else n(K,k);k=k.sibling}mt=Vf(et,K.mode,mt),mt.return=K,K=mt}return x(K);case St:return et=Ys(et),ve(K,k,et,mt)}if(Ct(et))return Ot(K,k,et,mt);if(ct(et)){if(kt=ct(et),typeof kt!="function")throw Error(s(150));return et=kt.call(et),Wt(K,k,et,mt)}if(typeof et.then=="function")return ve(K,k,Ac(et),mt);if(et.$$typeof===W)return ve(K,k,Mc(K,et),mt);wc(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(a(K,k.sibling),mt=u(k,et),mt.return=K,K=mt):(a(K,k),mt=Hf(et,K.mode,mt),mt.return=K,K=mt),x(K)):a(K,k)}return function(K,k,et,mt){try{tl=0;var kt=ve(K,k,et,mt);return zr=null,kt}catch(te){if(te===Or||te===Tc)throw te;var Re=ni(29,te,null,K.mode);return Re.lanes=mt,Re.return=K,Re}finally{}}}var Ks=I0(!0),B0=I0(!1),is=!1;function Qf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function as(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ss(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Fe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=mc(t),S0(t,null,a),n}return pc(t,r,n,a),mc(t)}function el(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function $f(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var th=!1;function nl(){if(th){var t=Lr;if(t!==null)throw t}}function il(t,n,a,r){th=!1;var u=t.updateQueue;is=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var F=A,J=F.next;F.next=null,x===null?f=J:x.next=J,x=F;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==x&&(A===null?lt.firstBaseUpdate=J:A.next=J,lt.lastBaseUpdate=F))}if(f!==null){var gt=u.baseState;x=0,lt=J=F=null,A=f;do{var Y=A.lane&-536870913,it=Y!==A.lane;if(it?(we&Y)===Y:(r&Y)===Y){Y!==0&&Y===qs&&(th=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ot=t,Wt=A;Y=n;var ve=a;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){gt=Ot.call(ve,gt,Y);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,Y=typeof Ot=="function"?Ot.call(ve,gt,Y):Ot,Y==null)break t;gt=z({},gt,Y);break t;case 2:is=!0}}Y=A.callback,Y!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[Y]:it.push(Y))}else it={lane:Y,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(J=lt=it,F=gt):lt=lt.next=it,x|=Y;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;it=A,A=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);lt===null&&(F=gt),u.baseState=F,u.firstBaseUpdate=J,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),hs|=x,t.lanes=x,t.memoizedState=gt}}function F0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function H0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)F0(a[t],n)}var rs=$t(null),Rc=$t(0);function V0(t,n){t=Na,re(Rc,t),re(rs,n),Na=t|n.baseLanes}function eh(){re(Rc,Na),re(rs,rs.current)}function nh(){Na=Rc.current,Pt(rs),Pt(Rc)}var Ln=$t(null),kn=null;function os(t){var n=t.alternate;re(On,On.current&1),re(Ln,t),kn===null&&(n===null||rs.current!==null||n.memoizedState!==null)&&(kn=t)}function ih(t){re(On,On.current),re(Ln,t),kn===null&&(kn=t)}function G0(t){t.tag===22?(re(On,On.current),re(Ln,t),kn===null&&(kn=t)):ls()}function ls(){re(On,On.current),re(Ln,Ln.current)}function hi(t){Pt(Ln),kn===t&&(kn=null),Pt(On)}var On=$t(0);function al(t,n){re(Ln,Ln.current),re(On,n)}function ah(t){Pt(On),Pt(Ln),kn===t&&(kn=null)}function Cc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ad(a)||wd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var wa=0,me=null,We=null,gn=null,Dc=!1,Pr=!1,Qs=!1,Nc=0,sl=0,Ir=null,hM=0;function un(){throw Error(s(321))}function sh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function rh(t,n,a,r,u,f){return wa=f,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?bv:Av,Qs=!1,f=a(r,u),Qs=!1,Pr&&(f=X0(n,a,r,u)),k0(t),f}function k0(t){bt.H=Bc;var n=We!==null&&We.next!==null;if(wa=0,gn=We=me=null,Dc=!1,sl=0,Ir=null,n)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&Sc(t)&&(_n=!0))}function X0(t,n,a,r){me=t;var u=0;do{if(Pr&&(Ir=null),sl=0,Pr=!1,25<=u)throw Error(s(301));if(u+=1,gn=We=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=yM,f=n(a,r)}while(Pr);return f}function dM(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?rl(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(me.flags|=1024),n}function oh(){var t=Nc!==0;return Nc=0,t}function lh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function ch(t){if(Dc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Dc=!1}wa=0,gn=We=me=null,Pr=!1,sl=Nc=0,Ir=null}function Kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?me.memoizedState=gn=t:gn=gn.next=t,gn}function pn(){if(We===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=gn===null?me.memoizedState:gn.next;if(n!==null)gn=n,We=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},gn===null?me.memoizedState=gn=t:gn=gn.next=t}return gn}function Uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function rl(t){var n=sl;return sl+=1,Ir===null&&(Ir=[]),t=O0(Ir,t,n),n=me,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?bv:Av),t}function Lc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return rl(t);if(t.$$typeof===dt)return;if(t.$$typeof===W)return Un(t)}throw Error(s(438,String(t)))}function uh(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Uc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Me;return n.index++,a}function Ra(t,n){return typeof n=="function"?n(t):n}function Oc(t){var n=pn();return fh(n,We,t)}function fh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var A=x=null,F=null,J=n,lt=!1;do{var gt=J.lane&-536870913;if(gt!==J.lane?(we&gt)===gt:(wa&gt)===gt){var Y=J.revertLane;if(Y===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),gt===qs&&(lt=!0);else if((wa&Y)===Y){J=J.next,Y===qs&&(lt=!0);continue}else gt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(A=F=gt,x=f):F=F.next=gt,me.lanes|=Y,hs|=Y;gt=J.action,Qs&&a(f,gt),f=J.hasEagerState?J.eagerState:a(f,gt)}else Y={lane:gt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},F===null?(A=F=Y,x=f):F=F.next=Y,me.lanes|=gt,hs|=gt;J=J.next}while(J!==null&&J!==n);if(F===null?x=f:F.next=A,!fi(f,t.memoizedState)&&(_n=!0,lt&&(a=Lr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=F,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function hh(t){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);fi(f,n.memoizedState)||(_n=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function j0(t,n,a){var r=me,u=pn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!fi((We||u).memoizedState,a);if(x&&(u.memoizedState=a,_n=!0),u=u.queue,mh(Y0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||x||gn!==null&&(gn.memoizedState.tag&1)!==0,Br(t?9:8,{destroy:void 0},W0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Qe===null)throw Error(s(349));f||(wa&127)!==0||q0(r,n,a)}return a}function q0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=Uc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function W0(t,n,a,r){n.value=a,n.getSnapshot=r,Z0(n)&&K0(t)}function Y0(t,n,a){return a(function(){Z0(n)&&K0(t)})}function Z0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function K0(t){var n=Hs(t,2);n!==null&&ri(n,t,2)}function dh(t){var n=Kn();if(typeof t=="function"){var a=t;if(t=a(),Qs){Mn(!0);try{a()}finally{Mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},n}function Q0(t,n,a,r){return t.baseState=a,fh(t,We,typeof r=="function"?r:Ra)}function pM(t,n,a,r,u){if(Ic(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};bt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,J0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function J0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=bt.T,x={};x.types=f!==null?f.types:null,bt.T=x;try{var A=a(u,r),F=bt.S;F!==null&&F(x,A),$0(t,n,A)}catch(J){ph(t,n,J)}finally{f!==null&&x.types!==null&&(f.types=x.types),bt.T=f}}else try{f=a(u,r),$0(t,n,f)}catch(J){ph(t,n,J)}}function $0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){tv(t,n,r)},function(r){return ph(t,n,r)}):tv(t,n,a)}function tv(t,n,a){n.status="fulfilled",n.value=a,ev(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,J0(t,a)))}function ph(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,ev(n),n=n.next;while(n!==r)}t.action=null}function ev(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function nv(t,n){return n}function iv(t,n){if(Se){var a=Qe.formState;if(a!==null){t:{var r=me;if(Se){if(en){e:{for(var u=en,f=Di;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){en=Ui(u.nextSibling),r=u.data==="F!";break t}}ts(r)}r=!1}r&&(n=a[0])}}return a=Kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nv,lastRenderedState:n},a.queue=r,a=Mv.bind(null,me,r),r.dispatch=a,r=dh(!1),f=yh.bind(null,me,!1,r.queue),r=Kn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=pM.bind(null,me,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function av(t){var n=pn();return sv(n,We,t)}function sv(t,n,a){if(n=fh(t,n,nv)[0],t=Oc(Ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=rl(n)}catch(x){throw x===Or?Tc:x}else r=n;n=pn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(me.flags|=2048,Br(9,{destroy:void 0},mM.bind(null,u,a),null)),[r,f,t]}function mM(t,n){t.action=n}function rv(t){var n=pn(),a=We;if(a!==null)return sv(n,a,t);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Br(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=Uc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function ov(){return pn().memoizedState}function zc(t,n,a,r){var u=Kn();me.flags|=t,u.memoizedState=Br(1|n,{destroy:void 0},a,r===void 0?null:r)}function Pc(t,n,a,r){var u=pn();r=r===void 0?null:r;var f=u.memoizedState.inst;We!==null&&r!==null&&sh(r,We.memoizedState.deps)?u.memoizedState=Br(n,f,a,r):(me.flags|=t,u.memoizedState=Br(1|n,f,a,r))}function lv(t,n){zc(8390656,8,t,n)}function mh(t,n){Pc(2048,8,t,n)}function vM(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=Uc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function cv(t){var n=pn().memoizedState;return vM({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function uv(t,n){return Pc(4,2,t,n)}function fv(t,n){return Pc(4,4,t,n)}function hv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function dv(t,n,a){a=a!=null?a.concat([t]):null,Pc(4,4,hv.bind(null,n,t),a)}function vh(){}function pv(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&sh(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function mv(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&sh(n,r[1]))return r[0];if(r=t(),Qs){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r}function gh(t,n,a){return a===void 0||(wa&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=bg(),me.lanes|=t,hs|=t,a)}function vv(t,n,a,r){return fi(a,n)?a:rs.current!==null?(t=gh(t,a,r),fi(t,n)||(_n=!0),t):(wa&106)===0||(wa&1073741824)!==0&&(we&261930)===0?(_n=!0,t.memoizedState=a):(t=bg(),me.lanes|=t,hs|=t,n)}function gv(t,n,a,r,u){var f=Yt.p;Yt.p=f!==0&&8>f?f:8;var x=bt.T,A={};A.types=x!==null?x.types:null,bt.T=A,yh(t,!1,n,a);try{var F=u(),J=bt.S;if(J!==null&&J(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var lt=fM(F,r);ol(t,n,lt,vi(t))}else ol(t,n,r,vi(t))}catch(gt){ol(t,n,{then:function(){},status:"rejected",reason:gt},vi())}finally{Yt.p=f,x!==null&&A.types!==null&&(x.types=A.types),bt.T=x}}function gM(){}function _h(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=_v(t).queue;gv(t,u,n,V,a===null?gM:function(){return xv(t),a(r)})}function _v(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:V,baseState:V,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:V},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function xv(t){var n=_v(t);n.next===null&&(n=t.alternate.memoizedState),ol(t,n.next.queue,{},vi())}function xh(){return Un(io)}function yv(){return pn().memoizedState}function Sv(){return pn().memoizedState}function _M(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=vi();t=as(a);var r=ss(n,t,a);r!==null&&(ri(r,n,a),el(r,n,a)),n={cache:Wf()},t.payload=n;return}n=n.return}}function xM(t,n,a){var r=vi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ic(t)?Ev(n,a):(a=Bf(t,n,a,r),a!==null&&(ri(a,t,r),Tv(a,n,r)))}function Mv(t,n,a){var r=vi();ol(t,n,a,r)}function ol(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ic(t))Ev(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,a);if(u.hasEagerState=!0,u.eagerState=A,fi(A,x))return pc(t,n,u,0),Qe===null&&dc(),!1}catch{}finally{}if(a=Bf(t,n,u,r),a!==null)return ri(a,t,r),Tv(a,n,r),!0}return!1}function yh(t,n,a,r){if(r={lane:2,revertLane:ud(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ic(t)){if(n)throw Error(s(479))}else n=Bf(t,a,r,2),n!==null&&ri(n,t,2)}function Ic(t){var n=t.alternate;return t===me||n!==null&&n===me}function Ev(t,n){Pr=Dc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Tv(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var Bc={readContext:Un,use:Lc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},bv={readContext:Un,use:Lc,useCallback:function(t,n){return Kn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:lv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,zc(4194308,4,hv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return zc(4194308,4,t,n)},useInsertionEffect:function(t,n){zc(4,2,t,n)},useMemo:function(t,n){var a=Kn();n=n===void 0?null:n;var r=t();if(Qs){Mn(!0);try{t()}finally{Mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Kn();if(a!==void 0){var u=a(n);if(Qs){Mn(!0);try{a(n)}finally{Mn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=xM.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var n=Kn();return t={current:t},n.memoizedState=t},useState:function(t){t=dh(t);var n=t.queue,a=Mv.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:vh,useDeferredValue:function(t,n){var a=Kn();return gh(a,t,n)},useTransition:function(){var t=dh(!1);return t=gv.bind(null,me,t.queue,!0,!1),Kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=me,u=Kn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(we&127)!==0||q0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,lv(Y0.bind(null,r,f,t),[t]),r.flags|=2048,Br(9,{destroy:void 0},W0.bind(null,r,f,a,n),null),a},useId:function(){var t=Kn(),n=Qe.identifierPrefix;if(Se){var a=$i,r=Ji;a=(r&~(1<<32-Vn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Nc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=hM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:xh,useFormState:iv,useActionState:iv,useOptimistic:function(t){var n=Kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=yh.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:uh,useCacheRefresh:function(){return Kn().memoizedState=_M.bind(null,me)},useEffectEvent:function(t){var n=Kn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Av={readContext:Un,use:Lc,useCallback:pv,useContext:Un,useEffect:mh,useImperativeHandle:dv,useInsertionEffect:uv,useLayoutEffect:fv,useMemo:mv,useReducer:Oc,useRef:ov,useState:function(){return Oc(Ra)},useDebugValue:vh,useDeferredValue:function(t,n){var a=pn();return vv(a,We.memoizedState,t,n)},useTransition:function(){var t=Oc(Ra)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:j0,useId:yv,useHostTransitionStatus:xh,useFormState:av,useActionState:av,useOptimistic:function(t,n){var a=pn();return Q0(a,We,t,n)},useMemoCache:uh,useCacheRefresh:Sv,useEffectEvent:cv},yM={readContext:Un,use:Lc,useCallback:pv,useContext:Un,useEffect:mh,useImperativeHandle:dv,useInsertionEffect:uv,useLayoutEffect:fv,useMemo:mv,useReducer:hh,useRef:ov,useState:function(){return hh(Ra)},useDebugValue:vh,useDeferredValue:function(t,n){var a=pn();return We===null?gh(a,t,n):vv(a,We.memoizedState,t,n)},useTransition:function(){var t=hh(Ra)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:rl(t),n]},useSyncExternalStore:j0,useId:yv,useHostTransitionStatus:xh,useFormState:rv,useActionState:rv,useOptimistic:function(t,n){var a=pn();return We!==null?Q0(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:uh,useCacheRefresh:Sv,useEffectEvent:cv};function Sh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=vi(),u=as(r);u.payload=n,a!=null&&(u.callback=a),n=ss(t,u,r),n!==null&&(ri(n,t,r),el(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=vi(),u=as(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ss(t,u,r),n!==null&&(ri(n,t,r),el(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=vi(),r=as(a);r.tag=2,n!=null&&(r.callback=n),n=ss(t,r,a),n!==null&&(ri(n,t,a),el(n,t,a))}};function wv(t,n,a,r,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Wo(a,r)||!Wo(u,f):!0}function Rv(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Mh.enqueueReplaceState(n,n.state,null)}function Js(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Cv(t){hc(t)}function Dv(t){console.error(t)}function Nv(t){hc(t)}function Fc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Uv(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Eh(t,n,a){return a=as(a),a.tag=3,a.payload={element:null},a.callback=function(){Fc(t,n)},a}function Lv(t){return t=as(t),t.tag=3,t}function Ov(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Uv(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Uv(n,a,r),typeof u!="function"&&(ds===null?ds=new Set([this]):ds.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function SM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Xs(n,a,u,!0),a=Ln.current,a!==null){switch(a.tag){case 31:case 13:case 19:return kn===null?ru():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===bc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),od(t,r,u)),!1;case 22:return a.flags|=65536,r===bc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),od(t,r,u)),!1}throw Error(s(435,a.tag))}return od(t,r,u),ru(),!1}if(Se)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==kf&&(t=Error(s(422),{cause:r}),Ko(wi(t,a)))):(r!==kf&&(n=Error(s(423),{cause:r}),Ko(wi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=wi(r,a),u=Eh(t.stateNode,r,u),$f(t,u),fn!==4&&(fn=2)),!1;var f=Error(s(520),{cause:r});if(f=wi(f,a),ml===null?ml=[f]:ml.push(f),fn!==4&&(fn=2),n===null)return!0;r=wi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Eh(a.stateNode,r,t),$f(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ds===null||!ds.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Lv(u),Ov(u,t,a,r),$f(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Th=Error(s(461)),_n=!1;function Tn(t,n,a,r){n.child=t===null?B0(n,null,a,r):Ks(n,t.child,a,r)}function zv(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return js(n),r=rh(t,n,a,x,f,u),A=oh(),t!==null&&!_n?(lh(t,n,u),Ca(t,n,u)):(Se&&A&&_c(n),n.flags|=1,Tn(t,n,r,u),n.child)}function Pv(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!Ff(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Iv(t,n,f,r,u)):(t=vc(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Uh(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Wo,a(x,r)&&t.ref===n.ref)return Ca(t,n,u)}return n.flags|=1,t=Ea(f,r),t.ref=n.ref,t.return=n,n.child=t}function Iv(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Wo(f,r)&&t.ref===n.ref)if(_n=!1,n.pendingProps=r=f,Uh(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,Ca(t,n,u)}return bh(t,n,a,r,u)}function Bv(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Fv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ec(n,f!==null?f.cachePool:null),f!==null?V0(n,f):eh(),G0(n);else return r=n.lanes=536870912,Fv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Ec(n,f.cachePool),V0(n,f),ls(),n.memoizedState=null):(t!==null&&Ec(n,null),eh(),ls());return Tn(t,n,u,a),n.child}function ll(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Fv(t,n,a,r,u){var f=Zf();return f=f===null?null:{parent:vn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Ec(n,null),eh(),G0(n),t!==null&&Xs(t,n,r,!0),n.childLanes=u,null}function Hc(t,n){return n=Vc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Hv(t,n,a){return Ks(n,t.child,null,a),t=Hc(n,n.pendingProps),t.flags|=2,hi(n),n.memoizedState=null,t}function MM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=Hc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ll(null,t);if(ih(n),(t=en)?(t=h_(t,Di),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ja!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,Rn=n,en=null)):t=null,t===null)throw ts(n);return n.lanes=536870912,null}return Hc(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(ih(n),u)if(n.flags&256)n.flags&=-257,n=Hv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||Xs(t,n,a,!1),u=(a&t.childLanes)!==0,_n||u){if(rs.current===null){if(r=Qe,r!==null&&(x=ut(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Hs(t,x),ri(r,t,x),Th;ru()}n=Hv(t,n,a)}else t=f.treeContext,en=Ui(x.nextSibling),Rn=n,Se=!0,$a=null,Di=!1,t!==null&&A0(n,t),n=Hc(n,r),n.flags|=134221824;return n}return t=Ea(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Fr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function bh(t,n,a,r,u){return js(n),a=rh(t,n,a,r,void 0,u),r=oh(),t!==null&&!_n?(lh(t,n,u),Ca(t,n,u)):(Se&&r&&_c(n),n.flags|=1,Tn(t,n,a,u),n.child)}function Vv(t,n,a,r,u,f){return js(n),n.updateQueue=null,a=X0(n,r,a,u),k0(t),r=oh(),t!==null&&!_n?(lh(t,n,f),Ca(t,n,f)):(Se&&r&&_c(n),n.flags|=1,Tn(t,n,a,f),n.child)}function Gv(t,n,a,r,u){if(js(n),n.stateNode===null){var f=Cr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Un(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Mh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Qf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Un(x):Cr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Sh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Mh.enqueueReplaceState(f,f.state,null),il(n,r,f,u),nl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,F=Js(a,A);f.props=F;var J=f.context,lt=a.contextType;x=Cr,typeof lt=="object"&&lt!==null&&(x=Un(lt));var gt=a.getDerivedStateFromProps;lt=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||J!==x)&&Rv(n,f,r,x),is=!1;var Y=n.memoizedState;f.state=Y,il(n,r,f,u),nl(),J=n.memoizedState,A||Y!==J||is?(typeof gt=="function"&&(Sh(n,a,gt,r),J=n.memoizedState),(F=is||wv(n,a,F,r,Y,J,x))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=x,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Jf(t,n),x=n.memoizedProps,lt=Js(a,x),f.props=lt,gt=n.pendingProps,Y=f.context,J=a.contextType,F=Cr,typeof J=="object"&&J!==null&&(F=Un(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==gt||Y!==F)&&Rv(n,f,r,F),is=!1,Y=n.memoizedState,f.state=Y,il(n,r,f,u),nl();var it=n.memoizedState;x!==gt||Y!==it||is||t!==null&&t.dependencies!==null&&Sc(t.dependencies)?(typeof A=="function"&&(Sh(n,a,A,r),it=n.memoizedState),(lt=is||wv(n,a,lt,r,Y,it,F)||t!==null&&t.dependencies!==null&&Sc(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=F,r=lt):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Fr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ks(n,t.child,null,u),n.child=Ks(n,null,a,u)):Tn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Ca(t,n,u),t}function kv(t,n,a,r){return Gs(),n.flags|=256,Tn(t,n,a,r),n.child}var Ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wh(t){return{baseLanes:t,cachePool:U0()}}function Rh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function Xv(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(On.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?os(n):ls(),(t=en)?(t=h_(t,Di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ja!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,Rn=n,en=null)):t=null,t===null)throw ts(n);return wd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ls(),u=n.mode,f=Vc({mode:"hidden",children:f},u),r=Vs(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=wh(a),r.childLanes=Rh(t,x,a),n.memoizedState=Ah,ll(null,r)):(os(n),Ch(n,f))}var A=t.memoizedState;if(A!==null){var F=A.dehydrated;if(F!==null)return EM(t,n,f,x,r,F,A,a)}return u?(ls(),u=r.fallback,f=n.mode,A=t.child,F=A.sibling,r=Ea(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,F!==null?u=Ea(F,u):(u=Vs(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ll(null,r),r=n.child,u=t.child.memoizedState,u===null?u=wh(a):(f=u.cachePool,f!==null?(A=vn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=U0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Rh(t,x,a),n.memoizedState=Ah,ll(t.child,r)):(os(n),a=t.child,t=a.sibling,a=Ea(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Ch(t,n){return n=Vc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Vc(t,n){return t=ni(22,t,null,n),t.lanes=0,t}function Gc(t,n,a){return Ks(n,t.child,null,a),t=Ch(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function EM(t,n,a,r,u,f,x,A){if(a)return n.flags&256?(os(n),n.flags&=-257,Gc(t,n,A)):n.memoizedState!==null?(ls(),n.child=t.child,n.flags|=128,null):(ls(),f=u.fallback,x=n.mode,u=Vc({mode:"visible",children:u.children},x),f=Vs(f,x,A,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ks(n,t.child,null,A),u=n.child,u.memoizedState=wh(A),u.childLanes=Rh(t,r,A),n.memoizedState=Ah,ll(null,u));if(os(n),wd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Ko({value:u,source:null,stack:null})),Gc(t,n,A)}if(_n||Xs(t,n,A,!1),r=(A&t.childLanes)!==0,_n||r){if(rs.current!==null)return Gc(t,n,A);if(r=Qe,r!==null&&(u=ut(r,A),u!==0&&u!==x.retryLane))throw x.retryLane=u,Hs(t,u),ri(r,t,u),Th;return Ad(f)||ru(),Gc(t,n,A)}return Ad(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,en=Ui(f.nextSibling),Rn=n,Se=!0,$a=null,Di=!1,t!==null&&A0(n,t),n=Ch(n,u.children),n.flags|=134221824,n)}function jv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),yc(t.return,n,a)}function qv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Cc(a)===null&&(n=t),t=t.sibling}return n}function kc(t,n,a,r,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Dh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Nh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=On.current;if(n.flags&128)return al(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,al(n,x),u==="backwards"&&t!==null?(Dh(t),Tn(t,n,r,a),Dh(t)):Tn(t,n,r,a),r=Se?Zo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&jv(t,a,n);else if(t.tag===19)jv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=qv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Dh(n)),kc(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Cc(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}kc(n,!0,a,null,f,r);break;case"together":kc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=qv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),kc(n,!1,u,a,f,r)}return n.child}function Wv(t,n,a){var r=n.pendingProps;return es(n,n.type,r.value),Tn(t,n,r.children,a),n.child}function Ca(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),hs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Xs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ea(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ea(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Uh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Sc(t)))}function TM(t,n,a){switch(n.tag){case 3:I(n,n.stateNode.containerInfo),es(n,vn,t.memoizedState.cache),Gs();break;case 27:case 5:ot(n);break;case 4:I(n,n.stateNode.containerInfo);break;case 10:es(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ih(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return os(n),n.flags|=128,null;r=Xs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?Xv(t,n,a):(os(n),t=Ca(t,n,a),t!==null?t.sibling:null)}os(n);break;case 19:if(n.flags&128)return Nh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Xs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Nh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),al(n,On.current),r)break;return null;case 22:return n.lanes=0,Bv(t,n,a,n.pendingProps);case 24:es(n,vn,t.memoizedState.cache)}return Ca(t,n,a)}function Yv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!Uh(t,a)&&(n.flags&128)===0)return _n=!1,TM(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,Se&&(n.flags&1048576)!==0&&b0(n,Zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ys(n.elementType),n.type=t,typeof t=="function")Ff(t)?(r=Js(t,r),n.tag=1,n=Gv(null,n,t,r,a)):(n.tag=0,n=bh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=zv(null,n,t,r,a);break t}else if(u===xt){n.tag=14,n=Pv(null,n,t,r,a);break t}else if(u===W){n.tag=10,n.type=t,n=Wv(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return bh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Js(r,n.pendingProps),Gv(t,n,r,u,a);case 3:t:{if(I(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Jf(t,n),il(n,r,null,a);var x=n.memoizedState;if(r=x.cache,es(n,vn,r),r!==f.cache&&qf(n,[vn],a,!0),nl(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=kv(t,n,r,a);break t}else if(r!==u){u=wi(Error(s(424)),n),Ko(u),n=kv(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(en=Ui(t.firstChild),Rn=n,Se=!0,$a=null,Di=!0,a=B0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Gs(),r===u){n=Ca(t,n,a);break t}Tn(t,n,r,a)}n=n.child}return n;case 26:return Fr(t,n),t===null?(a=x_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Jg(n.type,n.pendingProps,Ke.current,n)):n.memoizedState=x_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&Se&&(r=n.stateNode=m_(n.type,n.pendingProps,Ke.current),Rn=n,Di=!0,u=en,vs(n.type)?(Rd=u,en=Ui(r.firstChild)):en=u),Tn(t,n,n.pendingProps.children,a),Fr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=r=en)&&(r=_1(r,n.type,n.pendingProps,Di),r!==null?(n.stateNode=r,Rn=n,en=Ui(r.firstChild),Di=!1,u=!0):u=!1),u||ts(n)),ot(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,xd(u,f)?r=null:x!==null&&xd(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=rh(t,n,dM,null,null,a),io._currentValue=u),Fr(t,n),Tn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=en)&&(a=x1(a,n.pendingProps,Di),a!==null?(n.stateNode=a,Rn=n,en=null,t=!0):t=!1),t||ts(n)),null;case 13:return Xv(t,n,a);case 4:return I(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ks(n,null,r,a):Tn(t,n,r,a),n.child;case 11:return zv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Fr(t,n),Tn(t,n,r,a),n.child;case 8:return Tn(t,n,n.pendingProps.children,a),n.child;case 12:return Tn(t,n,n.pendingProps.children,a),n.child;case 10:return Wv(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,js(n),u=Un(u),r=r(u),n.flags|=1,Tn(t,n,r,a),n.child;case 14:return Pv(t,n,n.type,n.pendingProps,a);case 15:return Iv(t,n,n.type,n.pendingProps,a);case 19:return Nh(t,n,a);case 31:return MM(t,n,a);case 22:return Bv(t,n,a,n.pendingProps);case 24:return js(n),r=Un(vn),t===null?(u=Zf(),u===null&&(u=Qe,f=Wf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Qf(n),es(n,vn,u)):((t.lanes&a)!==0&&(Jf(t,n),il(n,null,null,a),nl()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),es(n,vn,r)):(r=f.cache,es(n,vn,r),r!==u.cache&&qf(n,[vn],a,!0))),Tn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&_c(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Fr(t,n),Tn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Da(t){t.flags|=4}function Lh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?E_(n,r):E_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Cg())t.flags|=8192;else throw Zs=bc,Kf}else t.flags&=-16777217}function Zv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!T_(n))if(Cg())t.flags|=8192;else throw Zs=bc,Kf}function Xc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?nc():536870912,t.lanes|=n,Xr|=n)}function cl(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function nn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function bM(t,n,a){var r=n.pendingProps;switch(Gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(n),null;case 1:return nn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Aa(vn),R(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ur(n)?Da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Xf())),nn(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Da(n),f!==null?(nn(n),Zv(n,f)):(nn(n),Lh(n,u,null,r,a))):f?f!==t.memoizedState?(Da(n),nn(n),Zv(n,f)):(nn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Da(n),nn(n),Lh(n,u,t,r,a)),null;case 27:if(vt(n),a=Ke.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}t=Gt.current,Ur(n)?w0(n):(t=m_(u,r,a),n.stateNode=t,Da(n))}return nn(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return nn(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,Ur(n))w0(n);else{var x=yl(Ke.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[Ut]=n,f[qt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Pn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Da(n)}}return nn(n),n.subtreeFlags&=-33554433,Lh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ke.current,Ur(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Yg(t.nodeValue,a)),t||ts(n,!0)}else t=yl(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return nn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Ur(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Gs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),t=!1}else a=Xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(hi(n),n):(hi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return nn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Ur(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else Gs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;nn(n),u=!1}else u=Xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(hi(n),n):(hi(n),null)}return hi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Xc(n,n.updateQueue),nn(n),null);case 4:return R(),t===null&&pd(n.stateNode.containerInfo),n.flags|=67108864,nn(n),null;case 10:return Aa(n.type),nn(n),null;case 19:if(ah(n),r=n.memoizedState,r===null)return nn(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)cl(r,!1);else{if(fn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Cc(t),f!==null){for(n.flags|=128,cl(r,!1),t=f.updateQueue,n.updateQueue=t,Xc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)M0(a,t),a=a.sibling;return al(n,On.current&1|2),Se&&Ta(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&j()>nu&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304)}else{if(!u)if(t=Cc(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Xc(n,t),cl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return nn(n),null}else 2*j()-r.renderingStartTime>nu&&a!==536870912&&(n.flags|=128,u=!0,cl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=j(),t.sibling=null,f=On.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?al(n,f):(a=f,re(Ln,n),re(On,a),kn===null&&(kn=n)),Se&&Ta(n,r.treeForkCount),t}return nn(n),null;case 22:case 23:return hi(n),nh(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(nn(n),n.subtreeFlags&6&&(n.flags|=8192)):nn(n),a=n.updateQueue,a!==null&&Xc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pt(Ws),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Aa(vn),nn(n),null;case 25:return null;case 30:return n.flags|=33554432,nn(n),null}throw Error(s(156,n.tag))}function AM(t,n){switch(Gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Aa(vn),R(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(hi(n),n.alternate===null)throw Error(s(340));Gs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(hi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Gs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ah(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return R(),null;case 10:return Aa(n.type),null;case 22:case 23:return hi(n),nh(),t!==null&&Pt(Ws),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Aa(vn),null;case 25:return null;default:return null}}function Kv(t,n){switch(Gf(n),n.tag){case 3:Aa(vn),R();break;case 26:case 27:case 5:vt(n);break;case 4:R();break;case 31:n.memoizedState!==null&&hi(n);break;case 13:hi(n);break;case 19:ah(n);break;case 10:Aa(n.type);break;case 22:case 23:hi(n),nh(),t!==null&&Pt(Ws);break;case 24:Aa(vn)}}function ul(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(A){ke(n,n.return,A)}}function cs(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,u=n;var F=a,J=A;try{J()}catch(lt){ke(u,F,lt)}}}r=r.next}while(r!==f)}}catch(lt){ke(n,n.return,lt)}}function Qv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{H0(n,a)}catch(r){ke(t,t.return,r)}}}function Jv(t,n,a){a.props=Js(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ke(t,n,r)}}function ta(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=Sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=s_(f)),r=u.ref;break;case 7:if(t.stateNode===null){var x=new gi(t);v(t.child,!1,v1,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){ke(t,n,A)}}function zn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(t,n,u)}else a.current=null}function jc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)f_(t.stateNode,n[a])}function $v(t){for(var n=t.return;n!==null&&(zh(n)&&f_(t.stateNode,n.stateNode),!Oh(n));)n=n.return}function fl(t){for(var n=t.return;n!==null&&(zh(n)&&g1(t.stateNode,n.stateNode),!Oh(n));)n=n.return}function Oh(t){return t.tag===5||t.tag===3||t.tag===27}function zh(t){return t&&t.tag===7&&t.stateNode!==null}function Ph(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ke(t,t.return,u)}}function Ih(t,n,a){try{var r=t.stateNode;JM(r,t.type,a,n),r[qt]=n}catch(u){ke(t,t.return,u)}}function tg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&vs(t.type)||t.tag===4}function Bh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||tg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&vs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),jc(t,r),ze=!0;else if(u!==4&&(u===27&&(jc(t,r),r=null,vs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Fh(t,n,a,r),t=t.sibling;t!==null;)Fh(t,n,a,r),t=t.sibling}function qc(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),jc(t,r),ze=!0;else if(u!==4&&(u===27&&(jc(t,r),r=null,vs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(qc(t,n,a,r),t=t.sibling;t!==null;)qc(t,n,a,r),t=t.sibling}function eg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Pn(n,r,a),n[Ut]=t,n[qt]=a}catch(f){ke(t,t.return,f)}}var Wc=!1,di=null;function ng(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Wc=!0)}var ea=null;function ig(){var t=ea;return ea=null,t}var ii=0;function Hr(t,n,a,r,u){return ii=0,ag(t.child,n,a,r,u)}function ag(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var A=Md(x);r.push(A),A.view&&(f=!0)}else f||Md(x).view&&(f=!0);Wc=!0,i_(x,ii===0?n:n+"_"+ii,a),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||ag(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function na(t,n){for(;t!==null;)t.tag===5?a_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||na(t.child,n)),t=t.sibling}function Yc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Yc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ma(n.default,n.share),n!=="none"&&(Hr(t,a,n,null,!1)||na(t.child,!1))}t=t.sibling}}function Hh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=Sa(r,a),f=Ma(r.default,a.paired?r.share:r.enter);f!=="none"?Hr(t,u,f,null,!1)?(Yc(t),a.paired||n||Yr(t,r.onEnter)):na(t.child,!1):Yc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hh(t,n),t=t.sibling;else Yc(t)}function Vh(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Ma(a.default,a.share);if(f!=="none"&&(Hr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Yr(t,a.onShare)):na(t.child,!1)),n.delete(r),n.size===0)break}}}Vh(t)}t=t.sibling}}}function Gh(t){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode),r=di!==null?di.get(a):void 0,u=Ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Hr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,di.delete(a),Yr(t,n.onShare)):Yr(t,n.onExit):na(t.child,!1)),di!==null&&Vh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gh(t),t=t.sibling;else di!==null&&Vh(t)}function sg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Sa(n,t.stateNode);n=Ma(n.default,n.update),t.flags&=-5,n!=="none"&&Hr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&sg(t);t=t.sibling}}function kh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,na(t.child,!1))}kh(t)}t=t.sibling}}function Zc(t){if(t.tag===30)t.stateNode.paired=null,na(t.child,!1),kh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zc(t),t=t.sibling;else kh(t)}function rg(t){for(t=t.child;t!==null;)t.tag===30?na(t.child,!1):(t.subtreeFlags&33554432)!==0&&rg(t),t=t.sibling}function Xh(t,n,a,r,u,f,x){for(var A=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&ii<f.length){var J=f[ii],lt=Md(F);(J.view||lt.view)&&(A=!0);var gt;if(gt=(t.flags&4)===0)if(lt.clip)gt=!0;else{gt=J.rect;var Y=lt.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&i_(F,ii===0?a:a+"_"+ii,u),A&&(t.flags&4)!==0||(ea===null&&(ea=[]),ea.push(F,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Xh(t,n.child,a,r,u,f,x)&&(A=!0));n=n.sibling}return A}function og(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=Sa(a,r),f=Ma(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ii=0,u=Xh(r,A,u,u,f,x,!1),(t.flags&4)!==0&&u&&Yr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&og(t);t=t.sibling}}var Cn=!1,Ve=!1,ia=!1,jh=!1,lg=typeof WeakSet=="function"?WeakSet:Set,Dn=null,aa=!1,hl=!1,Kc=!1,qh=!1;function wM(t,n,a){if(t=t.containerInfo,gd=ao,t=h0(t),Uf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var A=0,F=-1,J=-1,lt=0,gt=0,Y=t,it=null;e:for(;;){for(var Ot;Y!==r||f!==0&&Y.nodeType!==3||(F=A+f),Y!==x||u!==0&&Y.nodeType!==3||(J=A+u),Y.nodeType===3&&(A+=Y.nodeValue.length),(Ot=Y.firstChild)!==null;)it=Y,Y=Ot;for(;;){if(Y===t)break e;if(it===r&&++lt===f&&(F=A),it===x&&++gt===u&&(J=A),(Ot=Y.nextSibling)!==null)break;Y=it,it=Y.parentNode}Y=Ot}r=F===-1||J===-1?null:{start:F,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(_d={focusedElem:t,selectionRange:r},ao=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(t=Dn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Gh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&ng(t),Qc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Gh(r),Qc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&ng(t),Qc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Dn=r):(a&&sg(t),Qc(a))}}di=null}function Qc(t){for(;Dn!==null;){var n=Dn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Js(n.type,u);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){ke(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)bd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":bd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ma(u.default,u.update),u!=="none"&&Hr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function cg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:sa(t,a),r&4&&ul(5,a);break;case 1:if(sa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){ke(a,a.return,x)}else{var u=Js(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){ke(a,a.return,x)}}r&64&&Qv(a),r&512&&ta(a,a.return);break;case 3:if(sa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{H0(t,n)}catch(x){ke(a,a.return,x)}}break;case 27:n===null&&r&4&&eg(a);case 26:case 5:sa(t,a),n===null&&r&4&&Ph(a),r&512&&ta(a,a.return);break;case 12:sa(t,a);break;case 31:sa(t,a),r&4&&dg(t,a);break;case 13:sa(t,a),r&4&&pg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=FM.bind(null,a),y1(t,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=Cn,u=Ve,Cn=r,(Ve=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Gi(t,a,r)):sa(t,a),Cn=n,Ve=u}break;case 30:sa(t,a),r&512&&ta(a,a.return);break;case 7:r&512&&ta(a,a.return);default:sa(t,a)}}function Wh(t,n){for(t=t.child;t!==null;)ug(t,n),t=t.sibling}function ug(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(F){ke(t,t.return,F)}Yh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ze=!0}catch(F){ke(t,t.return,F)}break;case 18:try{var A=t.stateNode;n?n_(A,!0):n_(t.stateNode,!1)}catch(F){ke(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&Wh(t,n);break;default:Wh(t,n)}}function Yh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:ug(a,r);break t;case 22:a.memoizedState===null&&Yh(a,r);break t;default:Yh(a,r)}}t=t.sibling}}function fg(t){var n=t.alternate;n!==null&&(t.alternate=null,fg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var sn=null,ai=!1;function Hi(t,n,a){for(a=a.child;a!==null;)hg(t,n,a),a=a.sibling}function hg(t,n,a){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Ve||zn(a,n),Hi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||zn(a,n),fl(a);var r=sn,u=ai;vs(a.type)&&(sn=a.stateNode,ai=!1),Hi(t,n,a),v_(a.stateNode,a.type,a.memoizedProps),sn=r,ai=u;break;case 5:Ve||zn(a,n),fl(a);case 6:if(a.tag===6&&fl(a),r=sn,u=ai,sn=null,Hi(t,n,a),sn=r,ai=u,sn!==null)if(ai)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),ze=!0}catch(f){ke(a,n,f)}else try{sn.removeChild(a.stateNode),ze=!0}catch(f){ke(a,n,f)}break;case 18:sn!==null&&(ai?(t=sn,e_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),so(t)):e_(sn,a.stateNode));break;case 4:r=sn,u=ai,sn=a.stateNode.containerInfo,ai=!0,Hi(t,n,a),sn=r,ai=u;break;case 0:case 11:case 14:case 15:cs(2,a,n),Ve||cs(4,a,n),Hi(t,n,a);break;case 1:Ve||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Jv(a,n,r)),Hi(t,n,a);break;case 21:Hi(t,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Hi(t,n,a),Ve=r;break;case 30:zn(a,n),Hi(t,n,a);break;case 7:Ve||zn(a,n),Hi(t,n,a);break;default:Hi(t,n,a)}}function dg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{so(t)}catch(a){ke(n,n.return,a)}}}function pg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{so(t)}catch(a){ke(n,n.return,a)}}function RM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new lg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new lg),n;default:throw Error(s(435,t.tag))}}function Jc(t,n){var a=RM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=HM.bind(null,t,r);r.then(u,u)}})}function Qn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],x=t,A=n,F=A;t:for(;F!==null;){switch(F.tag){case 27:if(vs(F.type)){sn=F.stateNode,ai=!1;break t}break;case 5:sn=F.stateNode,ai=!1;break t;case 3:case 4:sn=F.stateNode.containerInfo,ai=!0;break t}F=F.return}if(sn===null)throw Error(s(160));hg(x,A,f),sn=null,ai=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)mg(n,t,a),n=n.sibling}var Vi=null;function mg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}Qn(n,t,a),Jn(t),u&4&&(cs(3,t,t.return),ul(3,t),cs(5,t,t.return));break;case 1:Qn(n,t,a),Jn(t),u&512&&(Ve||r===null||zn(r,r.return)),u&64&&Cn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Vi,Qn(n,t,a),Jn(t),u&512&&(Ve||r===null||zn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Cn)t.stateNode=Jg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ie]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Pn(r,n,a),r[Ut]=t,Oe(r),n=r;break t;case"link":if(f=M_("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=M_("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=u.createElement(n),Pn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Oe(r),n=r}t.stateNode=n}else Cn||Ud(f,t.type,t.stateNode);else t.stateNode=S_(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):u.count--,a===null?Cn||Ud(f,t.type,t.stateNode):S_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ih(t,t.memoizedProps,r.memoizedProps);break;case 27:Qn(n,t,a),Jn(t),u&512&&(Ve||r===null||zn(r,r.return)),r!==null&&u&4&&Ih(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ia,ia=!1,Qn(n,t,a),ia=f,Jn(t),u&512&&(Ve||r===null||zn(r,r.return)),t.flags&32){n=t.stateNode;try{Mr(n,""),ze=!0}catch(lt){ke(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ih(t,n,r!==null?r.memoizedProps:n)),u&1024&&(jh=!0);break;case 6:if(Qn(n,t,a),Jn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ze=!0}catch(lt){ke(t,t.return,lt)}}break;case 3:if(ze=!1,du=null,f=Vi,Vi=Sl(n.containerInfo),Qn(n,t,a),Vi=f,Jn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{so(n.containerInfo)}catch(lt){ke(t,t.return,lt)}jh&&(jh=!1,vg(t)),ze=!1;break;case 4:u=ia,ia=Cn,r=Pm(),f=Vi,Vi=Sl(t.stateNode.containerInfo),Qn(n,t,a),Jn(t),Vi=f,ze&&hl&&(Kc=!0),ze=r,ia=u;break;case 12:Qn(n,t,a),Jn(t);break;case 31:Qn(n,t,a),Jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 13:Qn(n,t,a),Jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(eu=j()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=Cn,F=Ve,J=ia;Cn=A||f,ia=J||f,Ve=F||x,Qn(n,t,a),Ve=F,ia=J,Cn=A,Jn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Cn||Ve||(n=x||Ve,a=Cn,r=Ve,Cn=f||Cn,Ve=n,us(t,2),Cn=a,Ve=r),!f&&ia||Wh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Jc(t,a))));break;case 19:Qn(n,t,a),Jn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 30:u&512&&(Ve||r===null||zn(r,r.return)),u=Pm(),f=hl,x=(a&335544064)===a,A=t.memoizedProps,hl=x&&Ma(A.default,A.update)!=="none",Qn(n,t,a),Jn(t),x&&r!==null&&ze&&(t.flags|=4),hl=f,ze=u;break;case 21:break;case 7:u&512&&(Ve||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Qn(n,t,a),Jn(t)}}function Jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(tg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(zh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Oh(u))break;u=u.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,F=Bh(t);qc(t,F,A,x);break;case 5:var J=a.stateNode;a.flags&32&&(Mr(J,""),a.flags&=-33);var lt=Bh(t);qc(t,lt,J,x);break;case 3:case 4:var gt=a.stateNode.containerInfo,Y=Bh(t);Fh(t,Y,gt,x);break;default:throw Error(s(161))}}catch(it){ke(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function vg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;vg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ao=!0,n.reset(),ao=!1),t=t.sibling}}function Vr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)gg(n,t),n=n.sibling;else og(n)}function gg(t,n){var a=t.alternate;if(a===null)Hh(t,!1);else switch(t.tag){case 3:if(qh=aa=!1,ig(),Vr(n,t),!aa&&!Kc){if(t=ea,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];a_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qh=!0}ea=null;break;case 5:Vr(n,t);break;case 4:r=aa,aa=!1,Vr(n,t),aa&&(Kc=!0),aa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Hh(t,!1):Vr(n,t));break;case 30:r=aa,u=ig(),aa=!1,Vr(n,t),aa&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=Sa(f,x),x=Sa(a.memoizedProps,x);var A=Ma(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ii=0,n=Xh(t,a,n,x,A,f,!0),ii!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Yr(t,t.memoizedProps.onUpdate),ea=u):u!==null&&(u.push.apply(u,ea),ea=u),aa=(t.flags&32)!==0?!0:r;break;default:Vr(n,t)}}function sa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)cg(t,n.alternate,n),n=n.sibling}function us(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:cs(4,a,a.return),us(a,r);break;case 1:zn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Jv(a,a.return,u),us(a,r);break;case 27:(r&2)!==0&&v_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||fl(a),us(a,r);break;case 6:fl(a);break;case 26:zn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ve||u.parentNode.removeChild(u),us(a,r);break;case 22:a.memoizedState===null&&us(a,r);break;case 30:zn(a,a.return),us(a,r);break;case 7:zn(a,a.return);default:us(a,r)}t=t.sibling}}function Gi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,x=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Gi(u,f,a),ul(4,f);break;case 1:if(Gi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){ke(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var F=r.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)F0(J[u],F)}catch(lt){ke(r,r.return,lt)}}A&&x&64&&Qv(f),ta(f,f.return);break;case 27:(a&2)!==0&&eg(f);case 5:f.tag!==5&&f.tag!==27||$v(f),Gi(u,f,a),A&&r===null&&x&4&&Ph(f),ta(f,f.return);break;case 6:$v(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||Cn||Ud(Sl(F.ownerDocument),f.type,F),Gi(u,f,a),A&&r===null&&x&4&&Ph(f),ta(f,f.return);break;case 12:Gi(u,f,a);break;case 31:Gi(u,f,a),A&&x&4&&dg(u,f);break;case 13:Gi(u,f,a),A&&x&4&&pg(u,f);break;case 22:f.memoizedState===null&&Gi(u,f,a),ta(f,f.return);break;case 30:Gi(u,f,a),ta(f,f.return);break;case 7:ta(f,f.return);default:Gi(u,f,a)}n=n.sibling}}function Zh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Qo(a))}function Kh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Qo(t))}function Ni(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)_g(t,n,a,r),n=n.sibling;else u&&rg(n)}function _g(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Zc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(t,n,a,r),f&2048&&ul(9,n);break;case 1:Ni(t,n,a,r);break;case 3:Ni(t,n,a,r),u&&qh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Qo(f)));break;case 12:if(f&2048){Ni(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,F=x.onPostCommit;typeof F=="function"&&F(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){ke(n,n.return,J)}}else Ni(t,n,a,r);break;case 31:Ni(t,n,a,r);break;case 13:Ni(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Zc(A),x._visibility&2?Ni(t,n,a,r):dl(t,n)):(u&&A!==null&&A.memoizedState!==null&&Zc(n),x._visibility&2?Ni(t,n,a,r):(x._visibility|=2,Gr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Zh(A,n);break;case 24:Ni(t,n,a,r),f&2048&&Kh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(na(f.child,!0),na(n.child,!0))),Ni(t,n,a,r);break;default:Ni(t,n,a,r)}}function Gr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,A=a,F=r,J=x.flags;switch(x.tag){case 0:case 11:case 15:Gr(f,x,A,F,u),ul(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Gr(f,x,A,F,u):dl(f,x):(lt._visibility|=2,Gr(f,x,A,F,u)),u&&J&2048&&Zh(x.alternate,x);break;case 24:Gr(f,x,A,F,u),u&&J&2048&&Kh(x.alternate,x);break;default:Gr(f,x,A,F,u)}n=n.sibling}}function dl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:dl(a,r),u&2048&&Zh(r.alternate,r);break;case 24:dl(a,r),u&2048&&Kh(r.alternate,r);break;default:dl(a,r)}n=n.sibling}}var $s=8192;function tr(t,n,a){if(t.subtreeFlags&$s)for(t=t.child;t!==null;)xg(t,n,a),t=t.sibling}function xg(t,n,a){switch(t.tag){case 26:tr(t,n,a),t.flags&$s&&(t.memoizedState!==null?O1(a,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&A_(a,t)));break;case 5:tr(t,n,a),t.flags&$s&&(t=t.stateNode,(n&335544128)===n&&A_(a,t));break;case 3:case 4:var r=Vi;Vi=Sl(t.stateNode.containerInfo),tr(t,n,a),Vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=$s,$s=16777216,tr(t,n,a),$s=r):tr(t,n,a));break;case 30:if((t.flags&$s)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,di===null&&(di=new Map),di.set(r,u)}tr(t,n,a);break;default:tr(t,n,a)}}function yg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function pl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,Mg(r,t)}yg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Sg(t),t=t.sibling}function Sg(t){switch(t.tag){case 0:case 11:case 15:pl(t),t.flags&2048&&cs(9,t,t.return);break;case 3:pl(t);break;case 12:pl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,$c(t)):pl(t);break;default:pl(t)}}function $c(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,Mg(r,t)}yg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:cs(8,n,n.return),$c(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,$c(n));break;default:$c(n)}t=t.sibling}}function Mg(t,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:cs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Qo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else t:for(a=t;Dn!==null;){r=Dn;var u=r.sibling,f=r.return;if(fg(r),r===a){Dn=null;break t}if(u!==null){u.return=f,Dn=u;break t}Dn=f}}}var CM={getCacheForType:function(t){var n=Un(vn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(vn).controller.signal}},DM=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Qe=null,Te=null,we=0,Ge=0,pi=null,fs=!1,kr=!1,Qh=!1,Na=0,fn=0,hs=0,er=0,tu=0,mi=0,Xr=0,ml=null,si=null,Jh=!1,eu=0,Eg=0,nu=1/0,iu=null,ds=null,ln=0,ki=null,nr=null,ra=0,$h=0,td=null,Tg=null,jr=null,qr=null,Wr=null,vl=0,au=null;function vi(){return(Fe&2)!==0&&we!==0?we&-we:bt.T!==null?ud():At()}function bg(){if(mi===0)if((we&536870912)===0||Se){var t=_a;_a<<=1,(_a&3932160)===0&&(_a=262144),mi=t}else mi=536870912;return t=Ln.current,t!==null&&(t.flags|=32),mi}function Yr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=s_(Sa(t.memoizedProps,a))),qr===null&&(qr=[]),qr.push(n.bind(null,r))}}function ri(t,n,a){(t===Qe&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Zr(t,0),ps(t,we,mi,!1)),Is(t,a),((Fe&2)===0||t!==Qe)&&(t===Qe&&((Fe&2)===0&&(er|=a),fn===4&&ps(t,we,mi,!1)),oa(t))}function Ag(t,n,a){if((Fe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ya(t,n),u=r?LM(t,n):nd(t,n,!0),f=r;do{if(u===0){kr&&!r&&ps(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!NM(a)){u=nd(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var A=t;u=ml;var F=A.current.memoizedState.isDehydrated;if(F&&(Zr(A,x).flags|=256),x=nd(A,x,!1),x!==2&&x!==6){if(Qh&&!F){A.errorRecoveryDisabledLanes|=f,er|=f,u=4;break t}f=si,si=u,f!==null&&(si===null?si=f:si.push.apply(si,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Zr(t,0),ps(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ps(r,n,mi,!fs);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=eu+300-j(),10<u)){if(ps(r,n,mi,!fs),Ps(r,0,!0)!==0)break t;ra=n,r.timeoutHandle=Sd(wg.bind(null,r,a,si,iu,Jh,n,mi,er,Xr,fs,f,"Throttled",-0,0),u);break t}wg(r,a,si,iu,Jh,n,mi,er,Xr,fs,f,null,-0,0)}}break}while(!0);oa(t)}function wg(t,n,a,r,u,f,x,A,F,J,lt,gt,Y,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Wt=(f&335544064)===f;if(gt=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,xg(n,f,gt),Wt&&(Ot=gt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Tl.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?eu-j():(f&4194048)===f?Eg-j():0,Ot=z1(gt,Ot),Ot!==null)){ra=f,t.cancelPendingCommit=Ot(zg.bind(null,t,n,f,a,r,u,x,A,F,J,lt,gt,null,Y,it)),ps(t,f,x,!J);return}zg(t,n,f,a,r,u,x,A,F,J,lt,gt)}function NM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!fi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ps(t,n,a,r){n=ec(t,n),n&=~tu,n&=~er,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Vn(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&U(t,a,n)}function su(){return(Fe&6)===0?(gl(0),!1):!0}function ed(){if(Te!==null){if(Ge===0)var t=Te.return;else t=Te,ba=ks=null,ch(t),zr=null,tl=0,t=Te;for(;t!==null;)Kv(t.alternate,t),t=t.return;Te=null}}function Zr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,e1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,ed(),Qe=t,Te=a=Ea(t.current,null),we=n,Ge=0,pi=null,fs=!1,kr=Ya(t,n),Qh=!1,Xr=mi=tu=er=hs=fn=0,si=ml=null,Jh=!1,Na=ec(t,n),dc(),a}function Rg(t,n){me=null,bt.H=Bc,n===Or||n===Tc?(n=z0(),Ge=3):n===Kf?(n=z0(),Ge=4):Ge=n===Th?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,Te===null&&(fn=1,Fc(t,wi(n,t.current)))}function Cg(){var t=Ln.current;return t===null?!0:(we&4194048)===we?kn===null:(we&62914560)===we||(we&536870912)!==0?t===kn:!1}function Dg(){var t=bt.H;return bt.H=Bc,t===null?Bc:t}function Ng(){var t=bt.A;return bt.A=CM,t}function ru(){fn=4,fs||(we&4194048)!==we&&Ln.current!==null||(kr=!0),(hs&134217727)===0&&(er&134217727)===0||Qe===null||ps(Qe,we,mi,!1)}function nd(t,n,a){var r=Fe;Fe|=2;var u=Dg(),f=Ng();(Qe!==t||we!==n)&&(iu=null,Zr(t,n)),n=!1;var x=fn;t:do try{if(Ge!==0&&Te!==null){var A=Te,F=pi;switch(Ge){case 8:ed(),x=6;break t;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var J=Ge;if(Ge=0,pi=null,Kr(t,A,F,J),a&&kr){x=0;break t}break;default:J=Ge,Ge=0,pi=null,Kr(t,A,F,J)}}UM(),x=fn;break}catch(lt){Rg(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ba=ks=null,Fe=r,bt.H=u,bt.A=f,Te===null&&(Qe=null,we=0,dc()),x}function UM(){for(;Te!==null;)Ug(Te)}function LM(t,n){var a=Fe;Fe|=2;var r=Dg(),u=Ng();Qe!==t||we!==n?(iu=null,nu=j()+500,Zr(t,n)):kr=Ya(t,n);t:do try{if(Ge!==0&&Te!==null){n=Te;var f=pi;e:switch(Ge){case 1:Ge=0,pi=null,Kr(t,n,f,1);break;case 2:case 9:if(L0(f)){Ge=0,pi=null,Lg(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==t||(Ge=7),oa(t)},f.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:L0(f)?(Ge=0,pi=null,Lg(n)):(Ge=0,pi=null,Kr(t,n,f,7));break;case 5:var x=null;switch(Te.tag){case 26:x=Te.memoizedState;case 5:case 27:var A=Te;if(x?T_(x):A.stateNode.complete){Ge=0,pi=null;var F=A.sibling;if(F!==null)Te=F;else{var J=A.return;J!==null?(Te=J,ou(J)):Te=null}break e}}Ge=0,pi=null,Kr(t,n,f,5);break;case 6:Ge=0,pi=null,Kr(t,n,f,6);break;case 8:ed(),fn=6;break t;default:throw Error(s(462))}}OM();break}catch(lt){Rg(t,lt)}while(!0);return ba=ks=null,bt.H=r,bt.A=u,Fe=a,Te!==null?0:(Qe=null,we=0,dc(),fn)}function OM(){for(;Te!==null&&!Bt();)Ug(Te)}function Ug(t){var n=Yv(t.alternate,t,Na);t.memoizedProps=t.pendingProps,n===null?ou(t):Te=n}function Lg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Vv(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=Vv(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:ch(n);var r=n;r===Rn&&(Se?(xc(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(xc(r),Se=!0));default:Kv(a,n),n=Te=M0(n,Na),n=Yv(a,n,Na)}t.memoizedProps=t.pendingProps,n===null?ou(t):Te=n}function Kr(t,n,a,r){ba=ks=null,ch(n),zr=null,tl=0;var u=n.return;try{if(SM(t,u,n,a,we)){fn=1,Fc(t,wi(a,t.current)),Te=null;return}}catch(f){if(u!==null)throw Te=u,f;fn=1,Fc(t,wi(a,t.current)),Te=null;return}n.flags&32768?(Se||r===1?t=!0:kr||(we&536870912)!==0?t=!1:(fs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Ln.current,r!==null&&r.tag===13&&(r.flags|=16384))),Og(n,t)):ou(n)}function ou(t){var n=t;do{if((n.flags&32768)!==0){Og(n,fs);return}t=n.return;var a=bM(n.alternate,n,Na);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);fn===0&&(fn=5)}function Og(t,n){do{var a=AM(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);fn=6,Te=null}function zg(t,n,a,r,u,f,x,A,F,J,lt,gt){t.cancelPendingCommit=null;do lu();while(ln!==0);if((Fe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Qe&&(Te=Qe=null,we=0),nr=n,ki=t,ra=a,td=u,Tg=r,zM(t,n,a,x,A,F,gt)}}function zM(t,n,a,r,u,f,x){var A=n.lanes|n.childLanes;if($h=A,A|=If,pf(t,a,A,r,u,f),qr=null,(a&335544064)===a?(Wr=cM(t),r=10262):(Wr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,VM(Et,function(){return rd(),null})):(t.callbackNode=null,t.callbackPriority=0),Wc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,u=Yt.p,Yt.p=2,f=Fe,Fe|=4;try{wM(t,n,a)}finally{Fe=f,Yt.p=u,bt.T=r}}ln=1,Wc?jr=o1(x,t.containerInfo,Wr,id,ad,IM,sd,rd,PM):(id(),ad(),sd())}function PM(t){if(ln!==0){var n=ki.onRecoverableError;n(t,{componentStack:null})}}function IM(){ln===3&&(ln=0,gg(nr,ki),ln=4)}function id(){if(ln===1){ln=0;var t=ki,n=nr,a=ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var u=Yt.p;Yt.p=2;var f=Fe;Fe|=4;try{hl=Kc=!1,mg(n,t,a),a=_d;var x=h0(t.containerInfo),A=a.focusedElem,F=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&f0(A.ownerDocument.documentElement,A)){if(F!==null&&Uf(A)){var J=F.start,lt=F.end;if(lt===void 0&&(lt=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(lt,A.value.length);else{var gt=A.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var it=Y.getSelection(),Ot=A.textContent.length,Wt=Math.min(F.start,Ot),ve=F.end===void 0?Wt:Math.min(F.end,Ot);!it.extend&&Wt>ve&&(x=ve,ve=Wt,Wt=x);var K=u0(A,Wt),k=u0(A,ve);if(K&&k&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==k.node||it.focusOffset!==k.offset)){var et=gt.createRange();et.setStart(K.node,K.offset),it.removeAllRanges(),Wt>ve?(it.addRange(et),it.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),it.addRange(et))}}}}for(gt=[],it=A;it=it.parentNode;)it.nodeType===1&&gt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<gt.length;A++){var mt=gt[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}ao=!!gd,_d=gd=null}finally{Fe=f,Yt.p=u,bt.T=r}}t.current=n,ln=2}}function ad(){if(ln===2){ln=0;var t=ki,n=nr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=Yt.p;Yt.p=2;var u=Fe;Fe|=4;try{cg(t,n.alternate,n)}finally{Fe=u,Yt.p=r,bt.T=a}}ln=3}}function sd(){if(ln===4||ln===3){ln=0;var t=jr;jr=null,de();var n=ki,a=nr,r=ra,u=Tg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?ln=5:(ln=0,nr=ki=null,Pg(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ds=null),tt(r),a=a.stateNode,on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,f=Yt.p,Yt.p=2,bt.T=null;try{for(var x=n.onRecoverableError,A=0;A<u.length;A++){var F=u[A];x(F.value,{componentStack:F.stack})}}finally{bt.T=a,Yt.p=f}}if(u=qr,x=Wr,Wr=null,u!==null&&(qr=null,x===null&&(x=[]),t!==null))for(F=0;F<u.length;F++)a=(0,u[F])(x),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&lu(),oa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===au?vl++:(vl=0,au=n):(vl=0,au=null),gl(0)}}function Pg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Qo(n)))}function lu(){return jr!==null&&(jr.skipTransition(),jr=null),id(),ad(),sd(),rd()}function rd(){if(ln!==5)return!1;var t=ki,n=$h;$h=0;var a=tt(ra),r=bt.T,u=Yt.p;try{Yt.p=32>a?32:a,bt.T=null,a=td,td=null;var f=ki,x=ra;if(ln=0,nr=ki=null,ra=0,(Fe&6)!==0)throw Error(s(331));var A=Fe;if(Fe|=4,Sg(f.current),_g(f,f.current,x,a),Fe=A,gl(0,!1),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{Yt.p=u,bt.T=r,Pg(t,n)}}function Ig(t,n,a){n=wi(a,n),n=Eh(t.stateNode,n,2),t=ss(t,n,2),t!==null&&(Is(t,2),oa(t))}function ke(t,n,a){if(t.tag===3)Ig(t,t,a);else for(;n!==null;){if(n.tag===3){Ig(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ds===null||!ds.has(r))){t=wi(a,t),a=Lv(2),r=ss(n,a,2),r!==null&&(Ov(a,r,n,t),Is(r,2),oa(r));break}}n=n.return}}function od(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new DM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Qh=!0,u.add(a),t=BM.bind(null,t,n,a),n.then(t,t))}function BM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(we&a)===a&&((fn===4||fn===3&&(we&62914560)===we&&300>j()-eu)&&(Fe&2)===0?Zr(t,0):tu|=a,Xr===we&&(Xr=0)),oa(t)}function Bg(t,n){n===0&&(n=nc()),t=Hs(t,n),t!==null&&(Is(t,n),oa(t))}function FM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Bg(t,a)}function HM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Bg(t,a)}function VM(t,n){return se(t,n)}var Qr=null,Jr=null,ld=!1,cu=!1,cd=!1,ms=0;function oa(t){t!==Jr&&t.next===null&&(Jr===null?Qr=Jr=t:Jr=Jr.next=t),cu=!0,ld||(ld=!0,kM())}function gl(t,n){if(!cd&&cu){cd=!0;do for(var a=!1,r=Qr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-Vn(42|t)+1)-1,f&=u&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Gg(r,f))}else f=we,f=Ps(r,r===Qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ya(r,f)||(a=!0,Gg(r,f));r=r.next}while(a);cd=!1}}function GM(){Fg()}function Fg(){cu=ld=!1;var t=0;ms!==0&&t1()&&(t=ms);for(var n=j(),a=null,r=Qr;r!==null;){var u=r.next,f=Hg(r,n);f===0?(r.next=null,a===null?Qr=u:a.next=u,u===null&&(Jr=a)):(a=r,(t!==0||(f&3)!==0)&&(cu=!0)),r=u}ln!==0&&ln!==5||gl(t),ms!==0&&(ms=0)}function Hg(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Vn(f),A=1<<x,F=u[x];F===-1?((A&a)===0||(A&r)!==0)&&(u[x]=df(A,n)):F<=n&&(t.expiredLanes|=A),f&=~A}if(n=Qe,a=we,a=Ps(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ya(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),tt(a)){case 2:case 8:a=Xt;break;case 32:a=Et;break;case 268435456:a=Zt;break;default:a=Et}return r=Vg.bind(null,t),a=se(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function Vg(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(lu()&&t.callbackNode!==a)return null;var r=we;return r=Ps(t,t===Qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Ag(t,r,n),Hg(t,j()),t.callbackNode!=null&&t.callbackNode===a?Vg.bind(null,t):null)}function Gg(t,n){if(lu())return null;Ag(t,n,!0)}function kM(){n1(function(){(Fe&6)!==0?se(Lt,GM):Fg()})}function ud(){if(ms===0){var t=qs;t===0&&(t=Os,Os<<=1,(Os&261888)===0&&(Os=256)),ms=t}return ms}function kg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:sc(t)}function XM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=kg((u[qt]||null).action),x=r.submitter;x&&(n=(n=x[qt]||null)?kg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new cc("action","action",null,r,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ms!==0){var F=new FormData(u,x);_h(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(A.preventDefault(),F=new FormData(u,x),_h(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var fd=0;fd<Pf.length;fd++){var hd=Pf[fd],jM=hd.toLowerCase(),qM=hd[0].toUpperCase()+hd.slice(1);Fi(jM,"on"+qM)}Fi(m0,"onAnimationEnd"),Fi(v0,"onAnimationIteration"),Fi(g0,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(eM,"onTransitionRun"),Fi(nM,"onTransitionStart"),Fi(iM,"onTransitionCancel"),Fi(_0,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function Xg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],F=A.instance,J=A.currentTarget;if(A=A.listener,F!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=J;try{f(u)}catch(lt){hc(lt)}u.currentTarget=null,f=F}else for(x=0;x<r.length;x++){if(A=r[x],F=A.instance,J=A.currentTarget,A=A.listener,F!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=J;try{f(u)}catch(lt){hc(lt)}u.currentTarget=null,f=F}}}}function be(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=t+"__bubble";a.has(r)||(jg(n,t,2,!1),a.add(r))}function dd(t,n,a){var r=0;n&&(r|=4),jg(a,t,r,n)}var uu="_reactListening"+Math.random().toString(36).slice(2);function pd(t){if(!t[uu]){t[uu]=!0,tn.forEach(function(a){a!=="selectionchange"&&(WM.has(a)||dd(a,!1,t),dd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[uu]||(n[uu]=!0,dd("selectionchange",!1,n))}}function jg(t,n,a,r){switch(O_(n)){case 2:var u=F1;break;case 8:u=H1;break;default:u=Od}a=u.bind(null,n,a,t),u=void 0,!Mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function md(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===u)break;if(x===4)for(x=r.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;A!==null;){if(x=Be(A),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){r=f=x;continue t}A=A.parentNode}}r=r.return}jm(function(){var J=f,lt=yf(a),gt=[];t:{var Y=x0.get(t);if(Y!==void 0){var it=cc,Ot=t;switch(t){case"keypress":if(oc(a)===0)break t;case"keydown":case"keyup":it=NS;break;case"focusin":Ot="focus",it=Af;break;case"focusout":Ot="blur",it=Af;break;case"beforeblur":case"afterblur":it=Af;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=xS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=PS;break;case m0:case v0:case g0:it=MS;break;case _0:it=BS;break;case"scroll":case"scrollend":it=gS;break;case"wheel":it=HS;break;case"copy":case"cut":case"paste":it=TS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Km;break;case"submit":it=OS;break;case"toggle":case"beforetoggle":it=GS}var Wt=(n&4)!==0,ve=!Wt&&(t==="scroll"||t==="scrollend"),K=Wt?Y!==null?Y+"Capture":null:Y;Wt=[];for(var k=J,et;k!==null;){var mt=k;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||K===null||(mt=Ho(k,K),mt!=null&&Wt.push(xl(k,mt,et))),ve)break;k=k.return}0<Wt.length&&(Y=new it(Y,Ot,null,a,lt),gt.push({event:Y,listeners:Wt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",it&&a!==xf&&(Ot=a.relatedTarget||a.fromElement)&&(Be(Ot)||Ot[ie]))break t;(Y||it)&&(Ot=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,Y?(it=a.relatedTarget||a.toElement,Y=J,it=it?Be(it):null,it!==null&&(ve=c(it),Wt=it.tag,it!==ve||Wt!==5&&Wt!==27&&Wt!==6)&&(it=null)):(Y=null,it=J),Y!==it&&(Wt=Ym,mt="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Km,mt="onPointerLeave",K="onPointerEnter",k="pointer"),ve=Y==null?Ot:En(Y),et=it==null?Ot:En(it),Ot=new Wt(mt,k+"leave",Y,a,lt),Ot.target=ve,Ot.relatedTarget=et,mt=null,Be(lt)===J&&(Wt=new Wt(K,k+"enter",it,a,lt),Wt.target=et,Wt.relatedTarget=ve,mt=Wt),ve=mt,Wt=Y&&it?L(Y,it,YM):null,Y!==null&&qg(gt,Ot,Y,Wt,!1),it!==null&&ve!==null&&qg(gt,ve,it,Wt,!0)))}t:{if(Y=J?En(J):window,it=Y.nodeName&&Y.nodeName.toLowerCase(),it==="select"||it==="input"&&Y.type==="file")var kt=a0;else if(n0(Y))if(s0)kt=JS;else{kt=KS;var Re=ZS}else it=Y.nodeName,!it||it.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?J&&_f(J.elementType)&&(kt=a0):kt=QS;if(kt&&(kt=kt(t,J))){i0(gt,kt,a,lt);break t}Re&&Re(t,Y,J)}switch(Re=J?En(J):window,t){case"focusin":(n0(Re)||Re.contentEditable==="true")&&(Ar=Re,Lf=J,Yo=null);break;case"focusout":Yo=Lf=Ar=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,d0(gt,a,lt);break;case"selectionchange":if(tM)break;case"keydown":case"keyup":d0(gt,a,lt)}var te;if(Rf)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else br?t0(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(Qm&&a.locale!=="ko"&&(br||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&br&&(te=qm()):(Ka=lt,Ef="value"in Ka?Ka.value:Ka.textContent,br=!0)),Re=fu(J,oe),0<Re.length&&(oe=new Zm(oe,t,null,a,lt),gt.push({event:oe,listeners:Re}),te?oe.data=te:(te=e0(a),te!==null&&(oe.data=te)))),(te=XS?jS(t,a):qS(t,a))&&(oe=fu(J,"onBeforeInput"),0<oe.length&&(Re=new Zm("onBeforeInput","beforeinput",null,a,lt),gt.push({event:Re,listeners:oe}),Re.data=te)),XM(gt,t,J,a,lt)}Xg(gt,n)})}function xl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function fu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Ho(t,a),u!=null&&r.unshift(xl(t,u,f)),u=Ho(t,n),u!=null&&r.push(xl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function YM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function qg(t,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var A=a,F=A.alternate,J=A.stateNode;if(A=A.tag,F!==null&&F===r)break;A!==5&&A!==26&&A!==27||J===null||(F=J,u?(J=Ho(a,f),J!=null&&x.unshift(xl(a,J,F))):u||(J=Ho(a,f),J!=null&&x.push(xl(a,J,F)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var ZM=/\r\n?/g,KM=/\u0000|\uFFFD/g;function Wg(t){return(typeof t=="string"?t:""+t).replace(ZM,`
`).replace(KM,"")}function Yg(t,n){return n=Wg(n),Wg(t)===n}function Xe(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Mr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Mr(t,""+r);else return;break;case"className":ac(t,"class",r);break;case"tabIndex":ac(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ac(t,a,r);break;case"style":km(t,r,f);return;case"data":if(n!=="object"){ac(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=sc(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",u.name,u,null),Xe(t,n,"formEncType",u.formEncType,u,null),Xe(t,n,"formMethod",u.formMethod,u,null),Xe(t,n,"formTarget",u.formTarget,u,null)):(Xe(t,n,"encType",u.encType,u,null),Xe(t,n,"method",u.method,u,null),Xe(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=sc(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=sc(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),ic(t,"popover",r);break;case"xlinkActuate":xa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":xa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":xa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":xa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":xa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":xa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":xa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":xa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":xa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ic(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=mS.get(a)||a,ic(t,a,r);else return}ze=!0}function vd(t,n,a,r,u,f){switch(a){case"style":km(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Mr(t,r);else if(typeof r=="number"||typeof r=="bigint")Mr(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}ze=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):ic(t,a,r)}return}ze=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,f,x,a,null)}}u&&Xe(t,n,"srcSet",a.srcSet,a,null),r&&Xe(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var A=f=x=u=null,F=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":x=lt;break;case"checked":F=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Xe(t,n,r,lt,a,null)}}Fm(t,f,A,F,J,x,u,!1);return;case"select":be("invalid",t),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:Xe(t,n,u,A,a,null)}n=f,a=x,t.multiple=!!r,n!=null?Sr(t,!!r,n,!1):a!=null&&Sr(t,!!r,a,!0);return;case"textarea":be("invalid",t),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Xe(t,n,x,A,a,null)}Vm(t,r,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Xe(t,n,F,r,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<_l.length;r++)be(_l[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,J,r,a,null)}return;default:if(_f(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&vd(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Xe(t,n,A,r,a,null))}var QM={};function JM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,A=null,F=null,J=null,lt=null;for(it in a){var gt=a[it];if(a.hasOwnProperty(it)&&gt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":F=gt;default:r.hasOwnProperty(it)||Xe(t,n,it,null,r,gt)}}for(var Y in r){var it=r[Y];if(gt=a[Y],r.hasOwnProperty(Y)&&(it!=null||gt!=null))switch(Y){case"type":it!==gt&&(ze=!0),f=it;break;case"name":it!==gt&&(ze=!0),u=it;break;case"checked":it!==gt&&(ze=!0),J=it;break;case"defaultChecked":it!==gt&&(ze=!0),lt=it;break;case"value":it!==gt&&(ze=!0),x=it;break;case"defaultValue":it!==gt&&(ze=!0),A=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==gt&&Xe(t,n,Y,it,r,gt)}}vf(t,x,A,F,J,lt,f,u);return;case"select":it=x=A=Y=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":it=F;default:r.hasOwnProperty(f)||Xe(t,n,f,null,r,F)}for(u in r)if(f=r[u],F=a[u],r.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":f!==F&&(ze=!0),Y=f;break;case"defaultValue":f!==F&&(ze=!0),A=f;break;case"multiple":f!==F&&(ze=!0),x=f;default:f!==F&&Xe(t,n,u,f,r,F)}n=A,a=x,r=it,Y!=null?Sr(t,!!a,Y,!1):!!r!=!!a&&(n!=null?Sr(t,!!a,n,!0):Sr(t,!!a,a?[]:"",!1));return;case"textarea":it=Y=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Xe(t,n,A,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(ze=!0),Y=u;break;case"defaultValue":u!==f&&(ze=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Xe(t,n,x,u,r,f)}Hm(t,Y,it);return;case"option":for(var Ot in a)if(Y=a[Ot],a.hasOwnProperty(Ot)&&Y!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Xe(t,n,Ot,null,r,Y)}for(F in r)if(Y=r[F],it=a[F],r.hasOwnProperty(F)&&Y!==it&&(Y!=null||it!=null))switch(F){case"selected":Y!==it&&(ze=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Xe(t,n,F,Y,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)Y=a[Wt],a.hasOwnProperty(Wt)&&Y!=null&&!r.hasOwnProperty(Wt)&&Xe(t,n,Wt,null,r,Y);for(J in r)if(Y=r[J],it=a[J],r.hasOwnProperty(J)&&Y!==it&&(Y!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Xe(t,n,J,Y,r,it)}return;default:if(_f(n)){for(var ve in a)Y=a[ve],a.hasOwnProperty(ve)&&Y!==void 0&&!r.hasOwnProperty(ve)&&vd(t,n,ve,void 0,r,Y);for(lt in r)Y=r[lt],it=a[lt],!r.hasOwnProperty(lt)||Y===it||Y===void 0&&it===void 0||vd(t,n,lt,Y,r,it);return}}for(var K in a)Y=a[K],a.hasOwnProperty(K)&&Y!=null&&!r.hasOwnProperty(K)&&Xe(t,n,K,null,r,Y);for(gt in r)Y=r[gt],it=a[gt],!r.hasOwnProperty(gt)||Y===it||Y==null&&it==null||Xe(t,n,gt,Y,r,it)}function Zg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $M(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,A=u.duration;if(f&&A&&Zg(x)){for(x=0,A=u.responseEnd,r+=1;r<a.length;r++){var F=a[r],J=F.startTime;if(J>A)break;var lt=F.transferSize,gt=F.initiatorType;lt&&Zg(gt)&&(F=F.responseEnd,x+=lt*(F<A?1:(A-J)/(F-J)))}if(--r,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var gd=null,_d=null;function yl(t){return t.nodeType===9?t:t.ownerDocument}function Kg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Qg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Jg(t,n,a,r){return a=yl(a).createElement(t),a[Ut]=r,a[qt]=n,Pn(a,t,n),Oe(a),a}function xd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yd=null;function t1(){var t=window.event;return t&&t.type==="popstate"?t===yd?!1:(yd=t,!0):(yd=null,!1)}var Sd=typeof setTimeout=="function"?setTimeout:void 0,e1=typeof clearTimeout=="function"?clearTimeout:void 0,$g=typeof Promise=="function"?Promise:void 0,t_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sd,n1=typeof queueMicrotask=="function"?queueMicrotask:typeof $g<"u"?function(t){return $g.resolve(null).then(t).catch(i1)}:Sd;function i1(t){setTimeout(function(){throw t})}function vs(t){return t==="head"}function e_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),so(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Cd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Cd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[Ie]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Cd(t.ownerDocument.body);a=u}while(a);so(n)}function n_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function i_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function a_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function a1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return a1(n,a,t)}function s1(t){return t.documentElement.clientHeight}function r1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function o1(t,n,a,r,u,f,x,A,F){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var Y=J.defaultView,it=Y.navigation&&Y.navigation.transition,Ot=J.fonts.status;r();var Wt=[];if(Ot==="loaded"&&(s1(J),J.fonts.status==="loading"&&Wt.push(J.fonts.ready)),Ot=Wt.length,t!==null)for(var ve=t.suspenseyImages,K=0,k=0;k<ve.length;k++){var et=ve[k];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(K+=b_(et),K>pu){Wt.length=Ot;break}et=new Promise(r1.bind(et)),Wt.push(et)}}}if(0<Wt.length)return Y=Promise.race([Promise.all(Wt),new Promise(function(kt){return setTimeout(kt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,Y]):Y).then(f,f);if(u(),it)return it.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var gt=[];return lt.ready.then(function(){for(var Y=J.documentElement.getAnimations({subtree:!0}),it=0;it<Y.length;it++){var Ot=Y[it],Wt=Ot.effect,ve=Wt.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){gt.push(Ot),Ot=Wt.getKeyframes();for(var K=ve=void 0,k=!0,et=0;et<Ot.length;et++){var mt=Ot[et],kt=mt.width;if(ve===void 0)ve=kt;else if(ve!==kt){k=!1;break}if(kt=mt.height,K===void 0)K=kt;else if(K!==kt){k=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}k&&ve!==void 0&&K!==void 0&&(Wt.setKeyframes(Ot),k=getComputedStyle(Wt.target,Wt.pseudoElement),k.width!==ve||k.height!==K)&&(k=Ot[0],k.width=ve,k.height=K,k=Ot[Ot.length-1],k.width=ve,k.height=K,Wt.setKeyframes(Ot))}}x()},function(Y){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&F(Y)}finally{r(),u(),x()}}),lt.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),A()}),lt}catch{return r(),u(),x(),null}}function ir(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ir.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ir.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function s_(t){return{name:t,group:new ir("group",t),imagePair:new ir("image-pair",t),old:new ir("old",t),new:new ir("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(o_(f,t,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(F){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(u=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=$r(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),v(this._fragmentFiber.child,!1,l1,t,A,r)}this._eventListeners=f}};function l1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=o_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=$r(u.optionsOrUseCapture),v(this._fragmentFiber.child,!1,c1,t,a,u),r.splice(n,1),f!==null&&f()}};function c1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function $r(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function r_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function o_(t,n,a,r){if(t.length===0)return-1;r=r_(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&r_(f.optionsOrUseCapture)===r)return u}return-1}gi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,$r(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,$r(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,l_,t,void 0,void 0)};function l_(t,n){return t.tag===6?!1:(t=M(t),S1(t,n))}gi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,Ed,n,void 0,void 0);for(var a=n.length-1;0<=a&&!l_(n[a],t);a--);};function Ed(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=yl(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,u1,t,void 0,void 0))};function u1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,f1,t,void 0,void 0)};function f1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,h1,t,void 0,void 0);for(var a=n=0;a<Xi.length;a++){var r=Xi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Xi[n++]=r}Xi.length=n}};function h1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Xi=[],Td=!1;function d1(t,n,a){Xi.push({fragmentInstance:t,observer:n,instance:a}),Td||(Td=!0,M1(function(){Td=!1;var r=Xi;Xi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,p1,t,void 0,void 0),t};function p1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Ed,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=u.compareDocumentPosition(t),F=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||F||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||m1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function m1(t,n,a,r,u){var f=Be(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,C),n===null?n=!1:(v(n,!0,O,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=L(r,f,C),n===null?n=!1:(v(n,!0,T,f,r),f=S,P=S=null,n=f!==null)),n):!1}function c_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Ed,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),c_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),c_(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function v1(t,n){return t=M(t),u_(t,n),!1}function u_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function f_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,$r(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,A=0;A<Xi.length;A++){var F=Xi[A];(F.fragmentInstance!==n||F.observer!==f||F.instance!==t)&&(Xi[x++]=F)}Xi.length=x,f.observe(t)}),u_(t,n))}function g1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,$r(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?d1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function bd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":bd(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function _1(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ie])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function x1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ui(t.nextSibling),t===null))return null;return t}function h_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ui(t.nextSibling),t===null))return null;return t}function Ad(t){return t.data==="$?"||t.data==="$~"}function wd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function y1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Rd=null;function d_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function p_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function S1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function M1(t){t_(function(){t_(function(n){return t(n)})})}function m_(t,n,a){switch(n=yl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function v_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Xe(t,n,r,null,QM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),ne(t)}function Cd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Li=new Map,g_=new Set;function Sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=Yt.d;Yt.d={f:E1,r:T1,D:b1,C:A1,L:w1,m:R1,X:D1,S:C1,M:N1};function E1(){var t=Ua.f(),n=su();return t||n}function T1(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?xv(n):Ua.r(t)}var to=typeof document>"u"?null:document;function __(t,n,a){var r=to;if(r&&typeof n=="string"&&n){var u=bi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),g_.has(u)||(g_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Pn(n,"link",t),Oe(n),r.head.appendChild(n)))}}function b1(t){Ua.D(t),__("dns-prefetch",t,null)}function A1(t,n){Ua.C(t,n),__("preconnect",t,n)}function w1(t,n,a){Ua.L(t,n,a);var r=to;if(r&&t&&n){var u='link[rel="preload"][as="'+bi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bi(a.imageSizes)+'"]')):u+='[href="'+bi(t)+'"]';var f=u;switch(n){case"style":f=eo(t);break;case"script":f=no(t)}if(!(Li.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Li.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(Ml(f))||n==="script"&&r.querySelector(El(f))))){var x=r.createElement("link");Pn(x,"link",t),n==="style"&&(x[Le]=!0,x.onload=x.onerror=function(){Za(x)}),Oe(x),r.head.appendChild(x)}}}function R1(t,n){Ua.m(t,n);var a=to;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bi(r)+'"][href="'+bi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=no(t)}if(!Li.has(f)&&(t=z({rel:"modulepreload",href:t},n),Li.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(El(f)))return}r=a.createElement("link"),Pn(r,"link",t),Oe(r),a.head.appendChild(r)}}}function C1(t,n,a){Ua.S(t,n,a);var r=to;if(r&&t){var u=ci(r).hoistableStyles,f=eo(t);n=n||"default";var x=u.get(f);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(Ml(f)))A.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Li.get(f))&&Dd(t,a);var F=x=r.createElement("link");Oe(F),Pn(F,"link",t),F._p=new Promise(function(J,lt){F.onload=J,F.onerror=lt}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,hu(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},u.set(f,x)}}}function D1(t,n){Ua.X(t,n);var a=to;if(a&&t){var r=ci(a).hoistableScripts,u=no(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=z({src:t,async:!0},n),(n=Li.get(u))&&Nd(t,n),f=a.createElement("script"),Oe(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function N1(t,n){Ua.M(t,n);var a=to;if(a&&t){var r=ci(a).hoistableScripts,u=no(t),f=r.get(u);f||(f=a.querySelector(El(u)),f||(t=z({src:t,async:!0,type:"module"},n),(n=Li.get(u))&&Nd(t,n),f=a.createElement("script"),Oe(f),Pn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function x_(t,n,a,r){var u=(u=Ke.current)?Sl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=eo(a.href),n=ci(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=eo(a.href);var f=ci(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(Ml(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Li.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(t,f)),U1(u,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=no(a),n=ci(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function eo(t){return'href="'+bi(t)+'"'}function Ml(t){return'link[rel="stylesheet"]['+t+"]"}function y_(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function U1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Le]=!0,n.onload=n.onerror=Za.bind(null,n),Pn(n,"link",a),Oe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function no(t){return'[src="'+bi(t)+'"]'}function El(t){return"script[async]"+t}function S_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+bi(a.href)+'"]');if(r)return n.instance=r,Oe(r),r;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Oe(r),Pn(r,"style",u),hu(r,a.precedence,t),n.instance=r;case"stylesheet":u=eo(a.href);var f=t.querySelector(Ml(u));if(f)return n.state.loading|=4,n.instance=f,Oe(f),f;r=y_(a),(u=Li.get(u))&&Dd(r,u),f=(t.ownerDocument||t).createElement("link"),Oe(f);var x=f;return x._p=new Promise(function(A,F){x.onload=A,x.onerror=F}),Pn(f,"link",r),n.state.loading|=4,hu(f,a.precedence,t),n.instance=f;case"script":return f=no(a.src),(u=t.querySelector(El(f)))?(n.instance=u,Oe(u),u):(r=a,(u=Li.get(f))&&(r=z({},a),Nd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Oe(u),Pn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,hu(r,a.precedence,t));return n.instance}function hu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var du=null;function M_(t,n,a){if(du===null){var r=new Map,u=du=new Map;u.set(a,r)}else u=du,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ie]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var A=r.get(x);A?A.push(f):r.set(x,[f])}}return r}function Ud(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function L1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function E_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function T_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function b_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function A_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=b_(n),t.suspenseyImages.push(n)),t=P1.bind(t),n.decode().then(t,t))}function O1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=eo(r.href),f=n.querySelector(Ml(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Tl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Oe(f);return}f=n.ownerDocument||n,r=y_(r),(u=Li.get(u))&&Dd(r,u),f=f.createElement("link"),Oe(f);var x=f;x._p=new Promise(function(A,F){x.onload=A,x.onerror=F}),Pn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Tl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var pu=0;function z1(t,n){return t.stylesheets&&t.count===0&&vu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&vu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&pu===0&&(pu=62500*$M());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&vu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>pu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function w_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)vu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Tl(){this.count--,w_(this)}function P1(){this.imgCount--,w_(this)}var mu=null;function vu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,mu=new Map,n.forEach(I1,t),mu=null,Tl.call(t))}function I1(t,n){if(!(n.state.loading&4)){var a=mu.get(t);if(a)var r=a.get(null);else{a=new Map,mu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=Tl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var io={$$typeof:W,Provider:null,Consumer:null,_currentValue:V,_currentValue2:V,_threadCount:0};function B1(t,n,a,r,u,f,x,A,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fo(0),this.hiddenUpdates=Fo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function R_(t,n,a,r,u,f,x,A,F,J,lt,gt){return t=new B1(t,n,a,x,F,J,lt,gt,A),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),t.current=f,f.stateNode=t,n=Wf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Qf(f),t}function C_(t){return t?(t=Cr,t):Cr}function D_(t,n,a,r,u,f){u=C_(u),r.context===null?r.context=u:r.pendingContext=u,r=as(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ss(t,r,n),a!==null&&(ri(a,t,n),el(a,t,n))}function N_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ld(t,n){N_(t,n),(t=t.alternate)&&N_(t,n)}function U_(t){if(t.tag===13||t.tag===31){var n=Hs(t,67108864);n!==null&&ri(n,t,67108864),Ld(t,67108864)}}function L_(t){if(t.tag===13||t.tag===31){var n=vi();n=ht(n);var a=Hs(t,n);a!==null&&ri(a,t,n),Ld(t,n)}}var ao=!0;function F1(t,n,a,r){var u=bt.T;bt.T=null;var f=Yt.p;try{Yt.p=2,Od(t,n,a,r)}finally{Yt.p=f,bt.T=u}}function H1(t,n,a,r){var u=bt.T;bt.T=null;var f=Yt.p;try{Yt.p=8,Od(t,n,a,r)}finally{Yt.p=f,bt.T=u}}function Od(t,n,a,r){if(ao){var u=zd(r);if(u===null)md(t,n,r,gu,a),z_(t,r);else if(G1(u,t,n,a,r))r.stopPropagation();else if(z_(t,r),n&4&&-1<V1.indexOf(t)){for(;u!==null;){var f=ye(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ti(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var F=1<<31-Vn(x);A.entanglements[1]|=F,x&=~F}oa(f),(Fe&6)===0&&(nu=j()+500,gl(0))}}break;case 31:case 13:A=Hs(f,2),A!==null&&ri(A,f,2),su(),Ld(f,2)}if(f=zd(r),f===null&&md(t,n,r,gu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else md(t,n,r,null,a)}}function zd(t){return t=yf(t),Pd(t)}var gu=null;function Pd(t){if(gu=null,t=Be(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return gu=t,null}function O_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Lt:return 2;case Xt:return 8;case Et:case yt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var Id=!1,gs=null,_s=null,xs=null,bl=new Map,Al=new Map,ys=[],V1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function z_(t,n){switch(t){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":xs=null;break;case"pointerover":case"pointerout":bl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(n.pointerId)}}function wl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ye(n),n!==null&&U_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function G1(t,n,a,r,u){switch(n){case"focusin":return gs=wl(gs,t,n,a,r,u),!0;case"dragenter":return _s=wl(_s,t,n,a,r,u),!0;case"mouseover":return xs=wl(xs,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return bl.set(f,wl(bl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Al.set(f,wl(Al.get(f)||null,t,n,a,r,u)),!0}return!1}function P_(t){var n=Be(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){L_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){L_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _u(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=zd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);xf=r,a.target.dispatchEvent(r),xf=null}else return n=ye(a),n!==null&&U_(n),t.blockedOn=a,!1;n.shift()}return!0}function I_(t,n,a){_u(t)&&a.delete(n)}function k1(){Id=!1,gs!==null&&_u(gs)&&(gs=null),_s!==null&&_u(_s)&&(_s=null),xs!==null&&_u(xs)&&(xs=null),bl.forEach(I_),Al.forEach(I_)}function xu(t,n){t.blockedOn===n&&(t.blockedOn=null,Id||(Id=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,k1)))}var yu=null;function B_(t){yu!==t&&(yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){yu===t&&(yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Pd(r||a)===null)continue;break}var f=ye(a);f!==null&&(t.splice(n,3),n-=3,_h(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function so(t){function n(F){return xu(F,t)}gs!==null&&xu(gs,t),_s!==null&&xu(_s,t),xs!==null&&xu(xs,t),bl.forEach(n),Al.forEach(n);for(var a=0;a<ys.length;a++){var r=ys[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ys.length&&(a=ys[0],a.blockedOn===null);)P_(a),a.blockedOn===null&&ys.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[qt]||null;if(typeof f=="function")x||B_(a);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[qt]||null)A=x.formAction;else if(Pd(u)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),B_(a)}}}function F_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Bd(t){this._internalRoot=t}Su.prototype.render=Bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=vi();D_(a,r,t,n,null,null)},Su.prototype.unmount=Bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;D_(t.current,2,null,t,null,null),su(),n[ie]=null}};function Su(t){this._internalRoot=t}Su.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ys.length&&n!==0&&n<ys[a].priority;a++);ys.splice(a,0,t),a===0&&P_(t)}};var H_=e.version;if(H_!=="19.3.1")throw Error(s(527,H_,"19.3.1"));Yt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var X1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mu.isDisabled&&Mu.supportsFiber)try{Ae=Mu.inject(X1),on=Mu}catch{}}return Cl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=Cv,f=Dv,x=Nv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=R_(t,1,!1,null,null,a,r,null,u,f,x,F_),t[ie]=n.current,pd(t),new Bd(n)},Cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=Cv,x=Dv,A=Nv,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=R_(t,1,!0,n,a??null,r,u,F,f,x,A,F_),n.context=C_(null),a=n.current,r=vi(),r=ht(r),u=as(r),u.callback=null,ss(a,u,r),a=r,n.current.lanes=a,Is(n,a),oa(n),t[ie]=n.current,pd(t),new Su(n)},Cl.version="19.3.1",Cl}var K_;function nE(){if(K_)return Vd.exports;K_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Vd.exports=eE(),Vd.exports}var iE=nE();const aE="tel:+60123456789",Ep="https://www.google.com/maps/search/?api=1&query=Kampung+Raja+Besut+Terengganu",Ue={name:"SATAGO",full:"SATAGO",kicker:"Traditional Terengganu Sata Shop",line:"Authentic taste of Terengganu.",paper:"#16351a",ink:"#fbf3d6",nav:[{label:"Home",href:"#top"},{label:"About us",href:"#about"},{label:"Menu",href:"#carte"},{label:"Reviews",href:"#reviews"},{label:"Help",href:"#help"}],address:"22222 Kampung Raja, Besut, Terengganu",phone:"+012 345 6789",tel:"+60123456789"},jd={crumb:"#e8c98a",rim:"#fff1c4",dark:!0,dust:0},Ze=[{id:"fish",word:"SATA",name:"Fish Sata",line:"our signature",body:"Our signature fish sata with coconut, ginger and chilli, grilled in banana leaf.",bg:"#2f6a2a",bg2:"#10301a",ink:"#fbf3d6",wordCol:"#3f7d35",flood:"#e0892c",flood2:"#9a4a0e",floodInk:"#2a1708",...jd,motes:0,moteCol:"#ffd98a",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],menu:"Fish, coconut, ginger and chilli, grilled in banana leaf.",price:2,unit:"piece",photo:"media/photo/fish.webp"},{id:"fried",word:"FRIED",name:"Fried Sata",line:"a richer house recipe",body:"A richer house recipe, generously filled and grilled for extra aroma.",bg:"#4a5e1f",bg2:"#1c2a0c",ink:"#fbf3d6",wordCol:"#5b7128",flood:"#c9772e",flood2:"#7a3e12",floodInk:"#fff4dc",...jd,motes:0,moteCol:"#ffe2a0",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],menu:"Generously filled, grilled for extra aroma.",price:4,unit:"piece",photo:"media/photo/fried.webp"},{id:"set",word:"SET",name:"Set Sata",line:"the complete set",body:"Sata served as a complete set with traditional accompaniments.",bg:"#1d4a2a",bg2:"#081a0e",ink:"#fbf3d6",wordCol:"#2a5e37",flood:"#3f8a35",flood2:"#123a18",floodInk:"#fbf3d6",...jd,motes:2,moteCol:"#9ccf7a",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.3],menu:"A complete set with traditional accompaniments.",price:10,unit:"set",photo:"media/photo/set.webp"}],Cs=Ze.length,Q_={lines:["Fish.","Coconut.","Ginger.","And chilli."],note:"Wrapped in banana leaves and grilled to create its distinctive aroma and flavour."},Eu={kicker:"About us",title:"A tradition wrapped in banana leaf",body:"Sata is a traditional food from Terengganu, made with fish, grated coconut, onions, ginger and chilli. The mixture is wrapped in banana leaves and grilled to create its distinctive aroma and flavour.",note:"Prepared fresh and grilled the traditional way"},sE=["Online banking","DuitNow QR","Cash On Delivery"],rE=[{name:"Amir",text:"The Sata is so delicious! The fish filling is tasty, and the banana leaf gives it a wonderful aroma."},{name:"Putra",text:"I love the traditional taste. The Sata is fresh, soft and perfectly grilled. Definitely worth trying."},{name:"Ros",text:"A unique local food experience! The combination of fish, coconut and spices tastes amazing."}],Eo=o=>`RM ${o}`,oE={hours:[["Monday","11 AM – 9 PM"],["Tuesday","11 AM – 9 PM"],["Wednesday","11 AM – 9 PM"],["Thursday","11 AM – 9 PM"],["Friday","Closed"],["Saturday","11 AM – 9 PM"],["Sunday","11 AM – 9 PM"]]},dn=(o,e=0,i=1)=>Math.min(i,Math.max(e,o)),oi=(o,e,i)=>o+(e-o)*i,rn=(o,e,i)=>dn((o-e)/(i-e)),gm=o=>1-Math.pow(1-dn(o),3),lE=o=>1-Math.pow(1-dn(o),5),To=o=>Math.pow(dn(o),2.2),Bl=o=>{const e=dn(o);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},J_=(o,e=1.6)=>{const i=dn(o)-1;return 1+(e+1)*i*i*i+e*i*i};function of(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function dy(o){const e=o.getBoundingClientRect(),i=window.innerHeight,s=Math.max(1,e.height-i);return{p:dn(-e.top/s),rect:e,vh:i}}function cE(o,e,i,s=.9){const l=e-o;if(Math.abs(l)<1e-4)return e;const c=s*(Math.abs(l)>1.2?2.4:1),h=Math.sign(l)*Math.min(Math.abs(l),c*i);return o+h}const uE=o=>{const e=parseInt(o.slice(1),16);return[e>>16&255,e>>8&255,e&255]},$_=o=>{const[e,i,s]=uE(o);return .2126*e+.7152*i+.0722*s>150},qu=o=>String(o).padStart(2,"0");var tx="1.3.32";function py(o,e,i){return Math.max(o,Math.min(e,i))}function fE(o,e,i){return(1-i)*o+i*e}function hE(o,e,i,s){return fE(o,e,1-Math.exp(-i*s))}function ex(o,e){return(o%e+e)%e}const dE=.05;var pE=class{constructor(){X(this,"isRunning",!1);X(this,"value",0);X(this,"from",0);X(this,"to",0);X(this,"currentTime",0);X(this,"lerp");X(this,"duration");X(this,"easing");X(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=py(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=hE(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<dE&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:c,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,c?.(),this.onUpdate=h}};function mE(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var vE=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){X(this,"wrapper");X(this,"content");X(this,"width",0);X(this,"height",0);X(this,"scrollHeight",0);X(this,"scrollWidth",0);X(this,"debouncedResize");X(this,"wrapperResizeObserver");X(this,"contentResizeObserver");X(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});X(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});X(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=mE(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},my=class{constructor(){X(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const nx=40,gE=.875,_E=new Set(["button","checkbox","image","reset","submit"]);function xE(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&_E.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function yE({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const c=i*gE;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:nx};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:nx,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-c};if(o==="PageDown")return{deltaX:0,deltaY:c};if(o===" ")return{deltaX:0,deltaY:e?-c:c};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const SE=100/6,Ms={passive:!1};function ix(o,e){return o===1?SE:o===2?e:1}var ME=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){X(this,"element");X(this,"options");X(this,"touchStart",{x:0,y:0});X(this,"lastDelta",{x:0,y:0});X(this,"window",{width:0,height:0});X(this,"emitter",new my);X(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});X(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});X(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});X(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=ix(e,this.window.width),c=ix(e,this.window.height);i*=l,s*=c,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});X(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ms),this.element.addEventListener("touchstart",this.onTouchStart,Ms),this.element.addEventListener("touchmove",this.onTouchMove,Ms),this.element.addEventListener("touchend",this.onTouchEnd,Ms)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ms),this.element.removeEventListener("touchstart",this.onTouchStart,Ms),this.element.removeEventListener("touchmove",this.onTouchMove,Ms),this.element.removeEventListener("touchend",this.onTouchEnd,Ms)}};const ax=o=>Math.min(1,1.001-2**(-10*o)),Dl=new WeakMap;var EE=class vy{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:c=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:m,easing:p,lerp:g=.1,infinite:v=!1,orientation:_="vertical",gestureOrientation:y=_==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:b=1,autoResize:M=!0,prevent:S,virtualScroll:P,overscroll:O=!0,autoRaf:T=!1,anchors:C=!1,autoToggle:L=!1,allowNestedScroll:z=!1,__experimental__naiveDimensions:H=!1,naiveDimensions:D=H,stopInertiaOnNavigate:w=!1,respectReducedMotion:B=!0,smoothKeyboard:Q=!1}={}){X(this,"_isScrolling",!1);X(this,"_isStopped",!1);X(this,"_isLocked",!1);X(this,"_isManuallyLocked",!1);X(this,"_preventNextNativeScrollEvent",!1);X(this,"_resetVelocityTimeout",null);X(this,"_rafId",null);X(this,"_isDraggingSelection",!1);X(this,"_pressedNode",null);X(this,"nestedInstances",new Set);X(this,"_nestedSweepFrame",0);X(this,"_adopter",null);X(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));X(this,"isTouching");X(this,"isIos");X(this,"time",0);X(this,"userData",{});X(this,"lastVelocity",0);X(this,"velocity",0);X(this,"direction",0);X(this,"options");X(this,"targetScroll");X(this,"animatedScroll");X(this,"animate",new pE);X(this,"emitter",new my);X(this,"dimensions");X(this,"virtualScroll");X(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});X(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});X(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});X(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(c=>s.host===c.host&&s.pathname===c.pathname&&c.hash);if(l){const c=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,m=>{try{return decodeURIComponent(m)}catch{return m}});this.scrollTo(d,c);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});X(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});X(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});X(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});X(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(xE(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let c=s;c;c=c.parentNode??c.host??null)i.push(c)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=yE(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ex(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});X(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:c}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:c}),c.ctrlKey||c.lenisStopPropagation)return;const h=c.type.includes("touch"),d=c.type.includes("wheel"),m=c.type==="keydown";if(h&&this.isIos&&(c.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(c)),this._isDraggingSelection)){c.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=c.type==="touchstart"||c.type==="touchmove";const p=s===0&&l===0;if(this.options.syncTouch&&h&&c.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const g=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,v=this.options.allowNestedScroll==="smooth";if(p||g&&!v)return;const _=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&_!==(this.isHorizontal?"horizontal":"vertical"))return;const y=i.slice(0,i.indexOf(this.rootElement)),E=this.options.prevent,b=L=>typeof E=="function"&&E?.(L)||L.hasAttribute?.("data-lenis-prevent")||_==="vertical"&&L.hasAttribute?.("data-lenis-prevent-vertical")||_==="horizontal"&&L.hasAttribute?.("data-lenis-prevent-horizontal")||h&&L.hasAttribute?.("data-lenis-prevent-touch")||d&&L.hasAttribute?.("data-lenis-prevent-wheel")||m&&L.hasAttribute?.("data-lenis-prevent-keyboard"),M=y.find(L=>L instanceof HTMLElement&&(b(L)||(this.options.allowNestedScroll||m)&&this.hasNestedScroll(L,{deltaX:s,deltaY:l})));if(M){v&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!y.slice(y.indexOf(M)).some(L=>L instanceof HTMLElement&&b(L))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(g)return;const S=this.options.syncTouch&&h||this.options.smoothWheel&&d||m,P=!S&&c.type==="touchmove"&&!c.cancelable;if(this.isStopped||this.isLocked&&!P){c.cancelable&&c.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),c.lenisStopPropagation=!0;return}let O=l;this.options.gestureOrientation==="both"?O=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(O=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?O:l)>0||this.animatedScroll===this.limit&&(this._adopter?O:l)<0))&&(c.lenisStopPropagation=!0),c.cancelable&&c.preventDefault();const T=h&&this.options.syncTouch,C=h&&c.type==="touchend";C&&(O=Math.sign(O)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+O,{programmatic:!1,...T?{lerp:C?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});X(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});X(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=tx,window.lenis||(window.lenis={}),window.lenis.version=tx,_==="horizontal"&&(window.lenis.horizontal=!0),c===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof m=="number"&&typeof p!="function"?p=ax:typeof p=="function"&&typeof m!="number"&&(m=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:c,syncTouchLerp:h,touchInertiaExponent:d,duration:m,easing:p,lerp:g,infinite:v,gestureOrientation:y,orientation:_,touchMultiplier:E,wheelMultiplier:b,autoResize:M,prevent:S,virtualScroll:P,overscroll:O,autoRaf:T,anchors:C,autoToggle:L,allowNestedScroll:z,naiveDimensions:D,stopInertiaOnNavigate:w,respectReducedMotion:B,smoothKeyboard:Q},this.dimensions=new vE(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new ME(s,{touchMultiplier:E,wheelMultiplier:b}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Dl.set(this.rootElement,this)}static get(e){return Dl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Dl.get(this.rootElement)===this&&Dl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const c=l[0],h=l[l.length-1],d=40,m=Math.hypot(s.clientX-c.left,s.clientY-c.top)<=d,p=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return m||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:c=!0,lerp:h=c?this.options.lerp:void 0,duration:d=c?this.options.duration:void 0,easing:m=c?this.options.easing:void 0,onStart:p,onComplete:g,force:v=!1,userData:_}={}){if(this.prefersReducedMotion&&(c?s=!0:(h=1,d=void 0,m=void 0)),(this.isStopped||this._isLocked)&&!v)return;let y=e,E=i;if(typeof y=="string"&&["top","left","start","#"].includes(y))y=0;else if(typeof y=="string"&&["bottom","right","end"].includes(y))y=this.limit;else{let b=null;if(typeof y=="string"?(b=y.startsWith("#")?document.getElementById(y.slice(1)):document.querySelector(y),b||(y==="#top"?y=0:console.warn("Lenis: Target not found",y))):y instanceof Element&&(b=y),b){if(this.options.wrapper!==window){const C=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?C.left:C.top}const M=b.getBoundingClientRect(),S=getComputedStyle(b),P=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),O=getComputedStyle(this.rootElement),T=this.isHorizontal?Number.parseFloat(O.scrollPaddingLeft):Number.parseFloat(O.scrollPaddingTop);y=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(P)?0:P)-(Number.isNaN(T)?0:T)}}if(typeof y=="number"){if(y+=E,this.options.infinite){if(c){this.targetScroll=this.animatedScroll=this.scroll;const b=y-this.animatedScroll;b>this.limit/2?y-=this.limit:b<-this.limit/2&&(y+=this.limit)}}else y=py(0,y,this.limit);if(y===this.targetScroll){p?.(this),g?.(this);return}if(this.userData=_??{},s){this.animatedScroll=this.targetScroll=y,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}c||(this.targetScroll=y),typeof d=="number"&&typeof m!="function"?m=ax:typeof m=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,y,{duration:d,easing:m,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",p?.(this)},onUpdate:(b,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=b-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=b,this.setScroll(this.scroll),c&&(this.targetScroll=b),M||this.emit(),M&&(this.internalReset(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Dl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,c=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!c?"horizontal":"vertical",d=window.lenis?.horizontal,m=new vy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});m._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(m),i.event.type.includes("touch")&&(m.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,m.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,m.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,m.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),m.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const c=e._lenis;let h,d,m,p,g,v,_,y,E,b;if(l-(c.time??0)>2e3){c.time=Date.now();const z=window.getComputedStyle(e);if(c.computedStyle=z,h=["auto","overlay","scroll"].includes(z.overflowX),d=["auto","overlay","scroll"].includes(z.overflowY),g=["auto"].includes(z.overscrollBehaviorX),v=["auto"].includes(z.overscrollBehaviorY),c.hasOverflowX=h,c.hasOverflowY=d,!(h||d))return!1;_=e.scrollWidth,y=e.scrollHeight,E=e.clientWidth,b=e.clientHeight,m=_>E,p=y>b,c.isScrollableX=m,c.isScrollableY=p,c.scrollWidth=_,c.scrollHeight=y,c.clientWidth=E,c.clientHeight=b,c.hasOverscrollBehaviorX=g,c.hasOverscrollBehaviorY=v}else m=c.isScrollableX,p=c.isScrollableY,h=c.hasOverflowX,d=c.hasOverflowY,_=c.scrollWidth,y=c.scrollHeight,E=c.clientWidth,b=c.clientHeight,g=c.hasOverscrollBehaviorX,v=c.hasOverscrollBehaviorY;if(!(h&&m||d&&p))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let S,P,O,T,C,L;if(M==="horizontal")S=Math.round(e.scrollLeft),P=_-E,O=i,T=h,C=m,L=g;else if(M==="vertical")S=Math.round(e.scrollTop),P=y-b,O=s,T=d,C=p,L=v;else return!1;return!L&&(S>=P||S<=0)?!0:(O>0?S<P:S>0)&&T&&C}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ex(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Tp=new Set;let ca=null;function TE(o){o||(ca=new EE({lerp:.09,smoothWheel:!0,wheelMultiplier:.9}));let e=0;const i=s=>{ca?.raf(s),Tp.forEach(l=>l(s)),e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>{cancelAnimationFrame(e),ca?.destroy(),ca=null}}function Ls(o){return Tp.add(o),()=>{Tp.delete(o)}}function Fl(o){o?ca?.stop():ca?.start(),document.documentElement.style.overflow=o?"hidden":""}function ha(o){const e=o==="#top"?0:document.querySelector(o);e!==null&&(ca?ca.scrollTo(e,{duration:1.6}):typeof e=="number"?window.scrollTo({top:e}):e.scrollIntoView(),history.replaceState(null,"",o==="#top"?" ":o))}function bE(o,e=!0){ca?ca.scrollTo(o,{immediate:e,duration:e?0:1.6}):window.scrollTo({top:o,behavior:e?"instant":"smooth"})}const _t={hero:{target:0,pos:0,pull:0,dragging:!1,hover:0,crunch:[]},intro:0,turns:{p:0},cut:{p:0},box:{slots:[],placedAt:[],flights:[],removals:[],lid:0,lidTarget:0,seal:0},cards:Array.from({length:Cs},()=>({hover:0,target:0,px:0,py:0})),pointer:{x:0,y:0,tx:0,ty:0,cx:0,cy:0},labels:{turns:[],cut:[]},reduced:!1,ready:!1,glFailed:!1},lf=6;_t.box.slots=new Array(lf).fill(-1);_t.box.placedAt=new Array(lf).fill(-10);const AE=new Set;function wE(){_t.ready=!0,AE.forEach(o=>o())}const bp=new Set;function gy(o){return bp.add(o),()=>{bp.delete(o)}}function vr(){bp.forEach(o=>o())}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _m="180",RE=0,sx=1,CE=2,_y=1,DE=2,Fa=3,Us=0,li=1,Si=2,Ds=0,Ro=1,rx=2,ox=3,lx=4,xy=5,dr=100,NE=101,UE=102,LE=103,OE=104,zE=200,yy=201,PE=202,IE=203,Ju=204,kl=205,BE=206,FE=207,HE=208,VE=209,GE=210,kE=211,XE=212,jE=213,qE=214,Ap=0,wp=1,Rp=2,Do=3,Cp=4,Dp=5,Np=6,Up=7,Sy=0,WE=1,YE=2,ja=0,ZE=1,KE=2,QE=3,JE=4,$E=5,tT=6,eT=7,My=300,No=301,Uo=302,Lp=303,Op=304,cf=306,zp=1e3,ka=1001,$u=1002,Mi=1003,nT=1004,Tu=1005,zi=1006,qd=1007,ua=1008,ma=1009,Ey=1010,Ty=1011,Xl=1012,xm=1013,_r=1014,Xa=1015,Kl=1016,ym=1017,Sm=1018,jl=1020,by=35902,Ay=35899,wy=1021,Ry=1022,Pi=1023,ql=1026,Wl=1027,Cy=1028,Mm=1029,Dy=1030,Em=1031,Tm=1033,Wu=33776,Yu=33777,Zu=33778,Ku=33779,Pp=35840,Ip=35841,Bp=35842,Fp=35843,Hp=36196,Vp=37492,Gp=37496,kp=37808,Xp=37809,jp=37810,qp=37811,Wp=37812,Yp=37813,Zp=37814,Kp=37815,Qp=37816,Jp=37817,$p=37818,tm=37819,em=37820,nm=37821,im=36492,am=36494,sm=36495,rm=36283,om=36284,lm=36285,cm=36286,iT=3200,aT=3201,sT=0,rT=1,Ga="",Fn="srgb",Lo="srgb-linear",tf="linear",Ye="srgb",Ha=7680,cx=7681,oT=514,um=519,lT=512,cT=513,uT=514,Ny=515,fT=516,hT=517,dT=518,pT=519,ux=35044,Hl=35048,fx="300 es",fa=2e3,ef=2001;class zo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hx=1234567;const Vl=Math.PI/180,Yl=180/Math.PI;function Po(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function De(o,e,i){return Math.max(e,Math.min(i,o))}function bm(o,e){return(o%e+e)%e}function mT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function vT(o,e,i){return o!==e?(i-o)/(e-o):0}function Gl(o,e,i){return(1-i)*o+i*e}function gT(o,e,i,s){return Gl(o,e,1-Math.exp(-i*s))}function _T(o,e=1){return e-Math.abs(bm(o,e*2)-e)}function xT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function yT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function ST(o,e){return o+Math.floor(Math.random()*(e-o+1))}function MT(o,e){return o+Math.random()*(e-o)}function ET(o){return o*(.5-Math.random())}function TT(o){o!==void 0&&(hx=o);let e=hx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bT(o){return o*Vl}function AT(o){return o*Yl}function wT(o){return(o&o-1)===0&&o!==0}function RT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function CT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function DT(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((e+s)/2),g=h((e+s)/2),v=c((e-s)/2),_=h((e-s)/2),y=c((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*g,m*v,m*_,d*p);break;case"YZY":o.set(m*_,d*g,m*v,d*p);break;case"ZXZ":o.set(m*v,m*_,d*g,d*p);break;case"XZX":o.set(d*g,m*E,m*y,d*p);break;case"YXY":o.set(m*y,d*g,m*E,d*p);break;case"ZYZ":o.set(m*E,m*y,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function So(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const nf={DEG2RAD:Vl,RAD2DEG:Yl,generateUUID:Po,clamp:De,euclideanModulo:bm,mapLinear:mT,inverseLerp:vT,lerp:Gl,damp:gT,pingpong:_T,smoothstep:xT,smootherstep:yT,randInt:ST,randFloat:MT,randFloatSpread:ET,seededRandom:TT,degToRad:bT,radToDeg:AT,isPowerOfTwo:wT,ceilPowerOfTwo:RT,floorPowerOfTwo:CT,setQuaternionFromProperEuler:DT,normalize:$n,denormalize:So};class xe{constructor(e=0,i=0){xe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ql{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],g=s[l+2],v=s[l+3];const _=c[h+0],y=c[h+1],E=c[h+2],b=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=g,e[i+3]=v;return}if(d===1){e[i+0]=_,e[i+1]=y,e[i+2]=E,e[i+3]=b;return}if(v!==b||m!==_||p!==y||g!==E){let M=1-d;const S=m*_+p*y+g*E+v*b,P=S>=0?1:-1,O=1-S*S;if(O>Number.EPSILON){const C=Math.sqrt(O),L=Math.atan2(C,S*P);M=Math.sin(M*L)/C,d=Math.sin(d*L)/C}const T=d*P;if(m=m*M+_*T,p=p*M+y*T,g=g*M+E*T,v=v*M+b*T,M===1-d){const C=1/Math.sqrt(m*m+p*p+g*g+v*v);m*=C,p*=C,g*=C,v*=C}}e[i]=m,e[i+1]=p,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],g=s[l+3],v=c[h],_=c[h+1],y=c[h+2],E=c[h+3];return e[i]=d*E+g*v+m*y-p*_,e[i+1]=m*E+g*_+p*v-d*y,e[i+2]=p*E+g*y+d*_-m*v,e[i+3]=g*E-d*v-m*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),g=d(l/2),v=d(c/2),_=m(s/2),y=m(l/2),E=m(c/2);switch(h){case"XYZ":this._x=_*g*v+p*y*E,this._y=p*y*v-_*g*E,this._z=p*g*E+_*y*v,this._w=p*g*v-_*y*E;break;case"YXZ":this._x=_*g*v+p*y*E,this._y=p*y*v-_*g*E,this._z=p*g*E-_*y*v,this._w=p*g*v+_*y*E;break;case"ZXY":this._x=_*g*v-p*y*E,this._y=p*y*v+_*g*E,this._z=p*g*E+_*y*v,this._w=p*g*v-_*y*E;break;case"ZYX":this._x=_*g*v-p*y*E,this._y=p*y*v+_*g*E,this._z=p*g*E-_*y*v,this._w=p*g*v+_*y*E;break;case"YZX":this._x=_*g*v+p*y*E,this._y=p*y*v+_*g*E,this._z=p*g*E-_*y*v,this._w=p*g*v-_*y*E;break;case"XZY":this._x=_*g*v-p*y*E,this._y=p*y*v-_*g*E,this._z=p*g*E+_*y*v,this._w=p*g*v+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],g=i[6],v=i[10],_=s+d+v;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(g-m)*y,this._y=(c-p)*y,this._z=(h-l)*y}else if(s>d&&s>v){const y=2*Math.sqrt(1+s-d-v);this._w=(g-m)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+p)/y}else if(d>v){const y=2*Math.sqrt(1+d-s-v);this._w=(c-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(m+g)/y}else{const y=2*Math.sqrt(1+v-s-d);this._w=(h-l)/y,this._x=(c+p)/y,this._y=(m+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,g=i._w;return this._x=s*g+h*d+l*p-c*m,this._y=l*g+h*m+c*d-s*p,this._z=c*g+h*p+s*m-l*d,this._w=h*g-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const y=1-i;return this._w=y*h+i*this._w,this._x=y*s+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,d),v=Math.sin((1-i)*g)/p,_=Math.sin(i*g)/p;return this._w=h*v+this._w*_,this._x=s*v+this._x*_,this._y=l*v+this._y*_,this._z=c*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(dx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(dx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),g=2*(d*i-c*l),v=2*(c*s-h*i);return this.x=i+m*p+h*v-d*g,this.y=s+m*g+d*p-c*v,this.z=l+m*v+c*g-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(De(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wd=new at,dx=new Ql;class ge{constructor(e,i,s,l,c,h,d,m,p){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=m,g[6]=s,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],g=s[4],v=s[7],_=s[2],y=s[5],E=s[8],b=l[0],M=l[3],S=l[6],P=l[1],O=l[4],T=l[7],C=l[2],L=l[5],z=l[8];return c[0]=h*b+d*P+m*C,c[3]=h*M+d*O+m*L,c[6]=h*S+d*T+m*z,c[1]=p*b+g*P+v*C,c[4]=p*M+g*O+v*L,c[7]=p*S+g*T+v*z,c[2]=_*b+y*P+E*C,c[5]=_*M+y*O+E*L,c[8]=_*S+y*T+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8];return i*h*g-i*d*p-s*c*g+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8],v=g*h-d*p,_=d*m-g*c,y=p*c-h*m,E=i*v+s*_+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=v*b,e[1]=(l*p-g*s)*b,e[2]=(d*s-l*h)*b,e[3]=_*b,e[4]=(g*i-l*m)*b,e[5]=(l*c-d*i)*b,e[6]=y*b,e[7]=(s*m-p*i)*b,e[8]=(h*i-s*c)*b,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Yd.makeScale(e,i)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yd=new ge;function Uy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function af(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function NT(){const o=af("canvas");return o.style.display="block",o}const px={};function Zl(o){o in px||(px[o]=!0,console.warn(o))}function UT(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const mx=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vx=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LT(){const o={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ye&&(l.r=qa(l.r),l.g=qa(l.g),l.b=qa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=Co(l.r),l.g=Co(l.g),l.b=Co(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ga?tf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Zl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Zl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Lo]:{primaries:e,whitePoint:s,transfer:tf,toXYZ:mx,fromXYZ:vx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:s,transfer:Ye,toXYZ:mx,fromXYZ:vx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),o}const Pe=LT();function qa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ro;class OT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{ro===void 0&&(ro=af("canvas")),ro.width=e.width,ro.height=e.height;const l=ro.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=ro}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=af("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=qa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(qa(i[s]/255)*255):i[s]=qa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zT=0;class Am{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=Po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Zd(l[h].image)):c.push(Zd(l[h]))}else c=Zd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Zd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?OT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let PT=0;const Kd=new at;class Hn extends zo{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,s=ka,l=ka,c=zi,h=ua,d=Pi,m=ma,p=Hn.DEFAULT_ANISOTROPY,g=Ga){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=Po(),this.name="",this.source=new Am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kd).x}get height(){return this.source.getSize(Kd).y}get depth(){return this.source.getSize(Kd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==My)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zp:e.x=e.x-Math.floor(e.x);break;case ka:e.x=e.x<0?0:1;break;case $u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zp:e.y=e.y-Math.floor(e.y);break;case ka:e.y=e.y<0?0:1;break;case $u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=My;Hn.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,i=0,s=0,l=1){Je.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],g=m[4],v=m[8],_=m[1],y=m[5],E=m[9],b=m[2],M=m[6],S=m[10];if(Math.abs(g-_)<.01&&Math.abs(v-b)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+b)<.1&&Math.abs(E+M)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,T=(y+1)/2,C=(S+1)/2,L=(g+_)/4,z=(v+b)/4,H=(E+M)/4;return O>T&&O>C?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=L/s,c=z/s):T>C?T<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(T),s=L/l,c=H/l):C<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(C),s=z/c,l=H/c),this.set(s,l,c,i),this}let P=Math.sqrt((M-E)*(M-E)+(v-b)*(v-b)+(_-g)*(_-g));return Math.abs(P)<.001&&(P=1),this.x=(M-E)/P,this.y=(v-b)/P,this.z=(_-g)/P,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this.w=De(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this.w=De(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(De(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class IT extends zo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Je(0,0,e,i),this.scissorTest=!1,this.viewport=new Je(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new Hn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Am(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xr extends IT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class wm extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BT extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ji.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ji.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ji.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,ji):ji.fromBufferAttribute(c,h),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),bu.copy(s.boundingBox)),bu.applyMatrix4(e.matrixWorld),this.union(bu)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nl),Au.subVectors(this.max,Nl),oo.subVectors(e.a,Nl),lo.subVectors(e.b,Nl),co.subVectors(e.c,Nl),Es.subVectors(lo,oo),Ts.subVectors(co,lo),ar.subVectors(oo,co);let i=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-ar.z,ar.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,ar.z,0,-ar.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-ar.y,ar.x,0];return!Qd(i,oo,lo,co,Au)||(i=[1,0,0,0,1,0,0,0,1],!Qd(i,oo,lo,co,Au))?!1:(wu.crossVectors(Es,Ts),i=[wu.x,wu.y,wu.z],Qd(i,oo,lo,co,Au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const La=[new at,new at,new at,new at,new at,new at,new at,new at],ji=new at,bu=new Jl,oo=new at,lo=new at,co=new at,Es=new at,Ts=new at,ar=new at,Nl=new at,Au=new at,wu=new at,sr=new at;function Qd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){sr.fromArray(o,c);const d=l.x*Math.abs(sr.x)+l.y*Math.abs(sr.y)+l.z*Math.abs(sr.z),m=e.dot(sr),p=i.dot(sr),g=s.dot(sr);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>d)return!1}return!0}const FT=new Jl,Ul=new at,Jd=new at;class Rm{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):FT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ul.subVectors(e,this.center);const i=Ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ul,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ul.copy(e.center).add(Jd)),this.expandByPoint(Ul.copy(e.center).sub(Jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Oa=new at,$d=new at,Ru=new at,bs=new at,tp=new at,Cu=new at,ep=new at;class Ly{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Oa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Oa.copy(this.origin).addScaledVector(this.direction,i),Oa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){$d.copy(e).add(i).multiplyScalar(.5),Ru.copy(i).sub(e).normalize(),bs.copy(this.origin).sub($d);const c=e.distanceTo(i)*.5,h=-this.direction.dot(Ru),d=bs.dot(this.direction),m=-bs.dot(Ru),p=bs.lengthSq(),g=Math.abs(1-h*h);let v,_,y,E;if(g>0)if(v=h*m-d,_=h*d-m,E=c*g,v>=0)if(_>=-E)if(_<=E){const b=1/g;v*=b,_*=b,y=v*(v+h*_+2*d)+_*(h*v+_+2*m)+p}else _=c,v=Math.max(0,-(h*_+d)),y=-v*v+_*(_+2*m)+p;else _=-c,v=Math.max(0,-(h*_+d)),y=-v*v+_*(_+2*m)+p;else _<=-E?(v=Math.max(0,-(-h*c+d)),_=v>0?-c:Math.min(Math.max(-c,-m),c),y=-v*v+_*(_+2*m)+p):_<=E?(v=0,_=Math.min(Math.max(-c,-m),c),y=_*(_+2*m)+p):(v=Math.max(0,-(h*c+d)),_=v>0?c:Math.min(Math.max(-c,-m),c),y=-v*v+_*(_+2*m)+p);else _=h>0?-c:c,v=Math.max(0,-(h*_+d)),y=-v*v+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy($d).addScaledVector(Ru,_),y}intersectSphere(e,i){Oa.subVectors(e.center,this.origin);const s=Oa.dot(this.direction),l=Oa.dot(Oa)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),g>=0?(c=(e.min.y-_.y)*g,h=(e.max.y-_.y)*g):(c=(e.max.y-_.y)*g,h=(e.min.y-_.y)*g),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),v>=0?(d=(e.min.z-_.z)*v,m=(e.max.z-_.z)*v):(d=(e.max.z-_.z)*v,m=(e.min.z-_.z)*v),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Oa)!==null}intersectTriangle(e,i,s,l,c){tp.subVectors(i,e),Cu.subVectors(s,e),ep.crossVectors(tp,Cu);let h=this.direction.dot(ep),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;bs.subVectors(this.origin,e);const m=d*this.direction.dot(Cu.crossVectors(bs,Cu));if(m<0)return null;const p=d*this.direction.dot(tp.cross(bs));if(p<0||m+p>h)return null;const g=-d*bs.dot(ep);return g<0?null:this.at(g/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(e,i,s,l,c,h,d,m,p,g,v,_,y,E,b,M){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,g,v,_,y,E,b,M)}set(e,i,s,l,c,h,d,m,p,g,v,_,y,E,b,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=m,S[2]=p,S[6]=g,S[10]=v,S[14]=_,S[3]=y,S[7]=E,S[11]=b,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/uo.setFromMatrixColumn(e,0).length(),c=1/uo.setFromMatrixColumn(e,1).length(),h=1/uo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const _=h*g,y=h*v,E=d*g,b=d*v;i[0]=m*g,i[4]=-m*v,i[8]=p,i[1]=y+E*p,i[5]=_-b*p,i[9]=-d*m,i[2]=b-_*p,i[6]=E+y*p,i[10]=h*m}else if(e.order==="YXZ"){const _=m*g,y=m*v,E=p*g,b=p*v;i[0]=_+b*d,i[4]=E*d-y,i[8]=h*p,i[1]=h*v,i[5]=h*g,i[9]=-d,i[2]=y*d-E,i[6]=b+_*d,i[10]=h*m}else if(e.order==="ZXY"){const _=m*g,y=m*v,E=p*g,b=p*v;i[0]=_-b*d,i[4]=-h*v,i[8]=E+y*d,i[1]=y+E*d,i[5]=h*g,i[9]=b-_*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const _=h*g,y=h*v,E=d*g,b=d*v;i[0]=m*g,i[4]=E*p-y,i[8]=_*p+b,i[1]=m*v,i[5]=b*p+_,i[9]=y*p-E,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const _=h*m,y=h*p,E=d*m,b=d*p;i[0]=m*g,i[4]=b-_*v,i[8]=E*v+y,i[1]=v,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=y*v+E,i[10]=_-b*v}else if(e.order==="XZY"){const _=h*m,y=h*p,E=d*m,b=d*p;i[0]=m*g,i[4]=-v,i[8]=p*g,i[1]=_*v+b,i[5]=h*g,i[9]=y*v-E,i[2]=E*v-y,i[6]=d*g,i[10]=b*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HT,e,VT)}lookAt(e,i,s){const l=this.elements;return _i.subVectors(e,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),As.crossVectors(s,_i),As.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),As.crossVectors(s,_i)),As.normalize(),Du.crossVectors(_i,As),l[0]=As.x,l[4]=Du.x,l[8]=_i.x,l[1]=As.y,l[5]=Du.y,l[9]=_i.y,l[2]=As.z,l[6]=Du.z,l[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],g=s[1],v=s[5],_=s[9],y=s[13],E=s[2],b=s[6],M=s[10],S=s[14],P=s[3],O=s[7],T=s[11],C=s[15],L=l[0],z=l[4],H=l[8],D=l[12],w=l[1],B=l[5],Q=l[9],st=l[13],ft=l[2],W=l[6],q=l[10],rt=l[14],Z=l[3],xt=l[7],St=l[11],Nt=l[15];return c[0]=h*L+d*w+m*ft+p*Z,c[4]=h*z+d*B+m*W+p*xt,c[8]=h*H+d*Q+m*q+p*St,c[12]=h*D+d*st+m*rt+p*Nt,c[1]=g*L+v*w+_*ft+y*Z,c[5]=g*z+v*B+_*W+y*xt,c[9]=g*H+v*Q+_*q+y*St,c[13]=g*D+v*st+_*rt+y*Nt,c[2]=E*L+b*w+M*ft+S*Z,c[6]=E*z+b*B+M*W+S*xt,c[10]=E*H+b*Q+M*q+S*St,c[14]=E*D+b*st+M*rt+S*Nt,c[3]=P*L+O*w+T*ft+C*Z,c[7]=P*z+O*B+T*W+C*xt,c[11]=P*H+O*Q+T*q+C*St,c[15]=P*D+O*st+T*rt+C*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],g=e[2],v=e[6],_=e[10],y=e[14],E=e[3],b=e[7],M=e[11],S=e[15];return E*(+c*m*v-l*p*v-c*d*_+s*p*_+l*d*y-s*m*y)+b*(+i*m*y-i*p*_+c*h*_-l*h*y+l*p*g-c*m*g)+M*(+i*p*v-i*d*y-c*h*v+s*h*y+c*d*g-s*p*g)+S*(-l*d*g-i*m*v+i*d*_+l*h*v-s*h*_+s*m*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8],v=e[9],_=e[10],y=e[11],E=e[12],b=e[13],M=e[14],S=e[15],P=v*M*p-b*_*p+b*m*y-d*M*y-v*m*S+d*_*S,O=E*_*p-g*M*p-E*m*y+h*M*y+g*m*S-h*_*S,T=g*b*p-E*v*p+E*d*y-h*b*y-g*d*S+h*v*S,C=E*v*m-g*b*m-E*d*_+h*b*_+g*d*M-h*v*M,L=i*P+s*O+l*T+c*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return e[0]=P*z,e[1]=(b*_*c-v*M*c-b*l*y+s*M*y+v*l*S-s*_*S)*z,e[2]=(d*M*c-b*m*c+b*l*p-s*M*p-d*l*S+s*m*S)*z,e[3]=(v*m*c-d*_*c-v*l*p+s*_*p+d*l*y-s*m*y)*z,e[4]=O*z,e[5]=(g*M*c-E*_*c+E*l*y-i*M*y-g*l*S+i*_*S)*z,e[6]=(E*m*c-h*M*c-E*l*p+i*M*p+h*l*S-i*m*S)*z,e[7]=(h*_*c-g*m*c+g*l*p-i*_*p-h*l*y+i*m*y)*z,e[8]=T*z,e[9]=(E*v*c-g*b*c-E*s*y+i*b*y+g*s*S-i*v*S)*z,e[10]=(h*b*c-E*d*c+E*s*p-i*b*p-h*s*S+i*d*S)*z,e[11]=(g*d*c-h*v*c-g*s*p+i*v*p+h*s*y-i*d*y)*z,e[12]=C*z,e[13]=(g*b*l-E*v*l+E*s*_-i*b*_-g*s*M+i*v*M)*z,e[14]=(E*d*l-h*b*l-E*s*m+i*b*m+h*s*M-i*d*M)*z,e[15]=(h*v*l-g*d*l+g*s*m-i*v*m-h*s*_+i*d*_)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,g=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,g*d+s,g*m-l*h,0,p*m-l*d,g*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,g=h+h,v=d+d,_=c*p,y=c*g,E=c*v,b=h*g,M=h*v,S=d*v,P=m*p,O=m*g,T=m*v,C=s.x,L=s.y,z=s.z;return l[0]=(1-(b+S))*C,l[1]=(y+T)*C,l[2]=(E-O)*C,l[3]=0,l[4]=(y-T)*L,l[5]=(1-(_+S))*L,l[6]=(M+P)*L,l[7]=0,l[8]=(E+O)*z,l[9]=(M-P)*z,l[10]=(1-(_+b))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=uo.set(l[0],l[1],l[2]).length();const h=uo.set(l[4],l[5],l[6]).length(),d=uo.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],qi.copy(this);const p=1/c,g=1/h,v=1/d;return qi.elements[0]*=p,qi.elements[1]*=p,qi.elements[2]*=p,qi.elements[4]*=g,qi.elements[5]*=g,qi.elements[6]*=g,qi.elements[8]*=v,qi.elements[9]*=v,qi.elements[10]*=v,i.setFromRotationMatrix(qi),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=fa,m=!1){const p=this.elements,g=2*c/(i-e),v=2*c/(s-l),_=(i+e)/(i-e),y=(s+l)/(s-l);let E,b;if(m)E=c/(h-c),b=h*c/(h-c);else if(d===fa)E=-(h+c)/(h-c),b=-2*h*c/(h-c);else if(d===ef)E=-h/(h-c),b=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=fa,m=!1){const p=this.elements,g=2/(i-e),v=2/(s-l),_=-(i+e)/(i-e),y=-(s+l)/(s-l);let E,b;if(m)E=1/(h-c),b=h/(h-c);else if(d===fa)E=-2/(h-c),b=-(h+c)/(h-c);else if(d===ef)E=-1/(h-c),b=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const uo=new at,qi=new Sn,HT=new at(0,0,0),VT=new at(1,1,1),As=new at,Du=new at,_i=new at,gx=new Sn,_x=new Ql;class Wa{constructor(e=0,i=0,s=0,l=Wa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],g=l[9],v=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(De(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-De(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(De(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return gx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return _x.setFromEuler(this),this.setFromQuaternion(_x,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wa.DEFAULT_ORDER="XYZ";class Cm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let GT=0;const xx=new at,fo=new Ql,za=new Sn,Nu=new at,Ll=new at,kT=new at,XT=new Ql,yx=new at(1,0,0),Sx=new at(0,1,0),Mx=new at(0,0,1),Ex={type:"added"},jT={type:"removed"},ho={type:"childadded",child:null},np={type:"childremoved",child:null};class Ei extends zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GT++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ei.DEFAULT_UP.clone();const e=new at,i=new Wa,s=new Ql,l=new at(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Sn},normalMatrix:{value:new ge}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=Ei.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(yx,e)}rotateY(e){return this.rotateOnAxis(Sx,e)}rotateZ(e){return this.rotateOnAxis(Mx,e)}translateOnAxis(e,i){return xx.copy(e).applyQuaternion(this.quaternion),this.position.add(xx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(yx,e)}translateY(e){return this.translateOnAxis(Sx,e)}translateZ(e){return this.translateOnAxis(Mx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(za.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Nu.copy(e):Nu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?za.lookAt(Ll,Nu,this.up):za.lookAt(Nu,Ll,this.up),this.quaternion.setFromRotationMatrix(za),l&&(za.extractRotation(l.matrixWorld),fo.setFromRotationMatrix(za),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ex),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(jT),np.child=e,this.dispatchEvent(np),np.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),za.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),za.multiply(e.parent.matrixWorld)),e.applyMatrix4(za),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ex),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,e,kT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,XT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const v=m[p];c(e.shapes,v)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),g=h(e.images),v=h(e.shapes),_=h(e.skeletons),y=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),_.length>0&&(s.skeletons=_),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const m=[];for(const p in d){const g=d[p];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ei.DEFAULT_UP=new at(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new at,Pa=new at,ip=new at,Ia=new at,po=new at,mo=new at,Tx=new at,ap=new at,sp=new at,rp=new at,op=new Je,lp=new Je,cp=new Je;class Zi{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Wi.subVectors(e,i),l.cross(Wi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Wi.subVectors(l,i),Pa.subVectors(s,i),ip.subVectors(e,i);const h=Wi.dot(Wi),d=Wi.dot(Pa),m=Wi.dot(ip),p=Pa.dot(Pa),g=Pa.dot(ip),v=h*p-d*d;if(v===0)return c.set(0,0,0),null;const _=1/v,y=(p*m-d*g)*_,E=(h*g-d*m)*_;return c.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ia)===null?!1:Ia.x>=0&&Ia.y>=0&&Ia.x+Ia.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,Ia)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ia.x),m.addScaledVector(h,Ia.y),m.addScaledVector(d,Ia.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return op.setScalar(0),lp.setScalar(0),cp.setScalar(0),op.fromBufferAttribute(e,i),lp.fromBufferAttribute(e,s),cp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(op,c.x),h.addScaledVector(lp,c.y),h.addScaledVector(cp,c.z),h}static isFrontFacing(e,i,s,l){return Wi.subVectors(s,i),Pa.subVectors(e,i),Wi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Wi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;po.subVectors(l,s),mo.subVectors(c,s),ap.subVectors(e,s);const m=po.dot(ap),p=mo.dot(ap);if(m<=0&&p<=0)return i.copy(s);sp.subVectors(e,l);const g=po.dot(sp),v=mo.dot(sp);if(g>=0&&v<=g)return i.copy(l);const _=m*v-g*p;if(_<=0&&m>=0&&g<=0)return h=m/(m-g),i.copy(s).addScaledVector(po,h);rp.subVectors(e,c);const y=po.dot(rp),E=mo.dot(rp);if(E>=0&&y<=E)return i.copy(c);const b=y*p-m*E;if(b<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(mo,d);const M=g*E-y*v;if(M<=0&&v-g>=0&&y-E>=0)return Tx.subVectors(c,l),d=(v-g)/(v-g+(y-E)),i.copy(l).addScaledVector(Tx,d);const S=1/(M+b+_);return h=b*S,d=_*S,i.copy(s).addScaledVector(po,h).addScaledVector(mo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Uu={h:0,s:0,l:0};function up(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class he{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Pe.workingColorSpace){if(e=bm(e,1),i=De(i,0,1),s=De(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=up(h,c,e+1/3),this.g=up(h,c,e),this.b=up(h,c,e-1/3)}return Pe.colorSpaceToWorking(this,l),this}setStyle(e,i=Fn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Fn){const s=Oy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return Pe.workingToColorSpace(jn.copy(this),e),Math.round(De(jn.r*255,0,255))*65536+Math.round(De(jn.g*255,0,255))*256+Math.round(De(jn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(jn.copy(this),i);const s=jn.r,l=jn.g,c=jn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const g=(d+h)/2;if(d===h)m=0,p=0;else{const v=h-d;switch(p=g<=.5?v/(h+d):v/(2-h-d),h){case s:m=(l-c)/v+(l<c?6:0);break;case l:m=(c-s)/v+2;break;case c:m=(s-l)/v+4;break}m/=6}return e.h=m,e.s=p,e.l=g,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(jn.copy(this),i),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Fn){Pe.workingToColorSpace(jn.copy(this),e);const i=jn.r,s=jn.g,l=jn.b;return e!==Fn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+i,ws.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ws),e.getHSL(Uu);const s=Gl(ws.h,Uu.h,i),l=Gl(ws.s,Uu.s,i),c=Gl(ws.l,Uu.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new he;he.NAMES=Oy;let qT=0;class uf extends zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qT++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=Ro,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=kl,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(s.blending=this.blending),this.side!==Us&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ju&&(s.blendSrc=this.blendSrc),this.blendDst!==kl&&(s.blendDst=this.blendDst),this.blendEquation!==dr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==um&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ha&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ha&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ha&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zy extends uf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wa,this.combine=Sy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yn=new at,Lu=new xe;let WT=0;class ei{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=ux,this.updateRanges=[],this.gpuType=Xa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Lu.fromBufferAttribute(this,i),Lu.applyMatrix3(e),this.setXY(i,Lu.x,Lu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=So(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=So(i,this.array)),i}setX(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=So(i,this.array)),i}setY(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=So(i,this.array)),i}setZ(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=So(i,this.array)),i}setW(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),c=$n(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ux&&(e.usage=this.usage),e}}class Py extends ei{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Iy extends ei{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class da extends ei{constructor(e,i,s){super(new Float32Array(e),i,s)}}let YT=0;const Oi=new Sn,fp=new Ei,vo=new at,xi=new Jl,Ol=new Jl,Nn=new at;class va extends zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uy(e)?Iy:Py)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ge().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,i,s){return Oi.makeTranslation(e,i,s),this.applyMatrix4(Oi),this}scale(e,i,s){return Oi.makeScale(e,i,s),this.applyMatrix4(Oi),this}lookAt(e){return fp.lookAt(e),fp.updateMatrix(),this.applyMatrix4(fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new da(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];xi.setFromBufferAttribute(c),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ol.setFromBufferAttribute(d),this.morphTargetsRelative?(Nn.addVectors(xi.min,Ol.min),xi.expandByPoint(Nn),Nn.addVectors(xi.max,Ol.max),xi.expandByPoint(Nn)):(xi.expandByPoint(Ol.min),xi.expandByPoint(Ol.max))}xi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Nn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Nn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)Nn.fromBufferAttribute(d,p),m&&(vo.fromBufferAttribute(e,p),Nn.add(vo)),l=Math.max(l,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let H=0;H<s.count;H++)d[H]=new at,m[H]=new at;const p=new at,g=new at,v=new at,_=new xe,y=new xe,E=new xe,b=new at,M=new at;function S(H,D,w){p.fromBufferAttribute(s,H),g.fromBufferAttribute(s,D),v.fromBufferAttribute(s,w),_.fromBufferAttribute(c,H),y.fromBufferAttribute(c,D),E.fromBufferAttribute(c,w),g.sub(p),v.sub(p),y.sub(_),E.sub(_);const B=1/(y.x*E.y-E.x*y.y);isFinite(B)&&(b.copy(g).multiplyScalar(E.y).addScaledVector(v,-y.y).multiplyScalar(B),M.copy(v).multiplyScalar(y.x).addScaledVector(g,-E.x).multiplyScalar(B),d[H].add(b),d[D].add(b),d[w].add(b),m[H].add(M),m[D].add(M),m[w].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let H=0,D=P.length;H<D;++H){const w=P[H],B=w.start,Q=w.count;for(let st=B,ft=B+Q;st<ft;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const O=new at,T=new at,C=new at,L=new at;function z(H){C.fromBufferAttribute(l,H),L.copy(C);const D=d[H];O.copy(D),O.sub(C.multiplyScalar(C.dot(D))).normalize(),T.crossVectors(L,D);const B=T.dot(m[H])<0?-1:1;h.setXYZW(H,O.x,O.y,O.z,B)}for(let H=0,D=P.length;H<D;++H){const w=P[H],B=w.start,Q=w.count;for(let st=B,ft=B+Q;st<ft;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ei(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,y=s.count;_<y;_++)s.setXYZ(_,0,0,0);const l=new at,c=new at,h=new at,d=new at,m=new at,p=new at,g=new at,v=new at;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),b=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),g.subVectors(h,c),v.subVectors(l,c),g.cross(v),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,b),p.fromBufferAttribute(s,M),d.add(g),m.add(g),p.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(b,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),g.subVectors(h,c),v.subVectors(l,c),g.cross(v),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(d,m){const p=d.array,g=d.itemSize,v=d.normalized,_=new p.constructor(m.length*g);let y=0,E=0;for(let b=0,M=m.length;b<M;b++){d.isInterleavedBufferAttribute?y=m[b]*d.data.stride+d.offset:y=m[b]*g;for(let S=0;S<g;S++)_[E++]=p[y++]}return new ei(_,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new va,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let g=0,v=p.length;g<v;g++){const _=p[g],y=e(_,s);m.push(y)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let v=0,_=p.length;v<_;v++){const y=p[v];g.push(y.toJSON(e.data))}g.length>0&&(l[m]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const c=e.morphAttributes;for(const p in c){const g=[],v=c[p];for(let _=0,y=v.length;_<y;_++)g.push(v[_].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,g=h.length;p<g;p++){const v=h[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bx=new Sn,rr=new Ly,Ou=new Rm,Ax=new at,zu=new at,Pu=new at,Iu=new at,hp=new at,Bu=new at,wx=new at,Fu=new at;class hn extends Ei{constructor(e=new va,i=new zy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Bu.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=d[m],v=c[m];g!==0&&(hp.fromBufferAttribute(v,e),h?Bu.addScaledVector(hp,g):Bu.addScaledVector(hp.sub(i),g))}i.add(Bu)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ou.copy(s.boundingSphere),Ou.applyMatrix4(c),rr.copy(e.ray).recast(e.near),!(Ou.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Ou,Ax)===null||rr.origin.distanceToSquared(Ax)>(e.far-e.near)**2))&&(bx.copy(c).invert(),rr.copy(e.ray).applyMatrix4(bx),!(s.boundingBox!==null&&rr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,rr)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,_=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,b=_.length;E<b;E++){const M=_[E],S=h[M.materialIndex],P=Math.max(M.start,y.start),O=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let T=P,C=O;T<C;T+=3){const L=d.getX(T),z=d.getX(T+1),H=d.getX(T+2);l=Hu(this,S,e,s,p,g,v,L,z,H),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(d.count,y.start+y.count);for(let M=E,S=b;M<S;M+=3){const P=d.getX(M),O=d.getX(M+1),T=d.getX(M+2);l=Hu(this,h,e,s,p,g,v,P,O,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,b=_.length;E<b;E++){const M=_[E],S=h[M.materialIndex],P=Math.max(M.start,y.start),O=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let T=P,C=O;T<C;T+=3){const L=T,z=T+1,H=T+2;l=Hu(this,S,e,s,p,g,v,L,z,H),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),b=Math.min(m.count,y.start+y.count);for(let M=E,S=b;M<S;M+=3){const P=M,O=M+1,T=M+2;l=Hu(this,h,e,s,p,g,v,P,O,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function ZT(o,e,i,s,l,c,h,d){let m;if(e.side===li?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===Us,d),m===null)return null;Fu.copy(d),Fu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Fu);return p<i.near||p>i.far?null:{distance:p,point:Fu.clone(),object:o}}function Hu(o,e,i,s,l,c,h,d,m,p){o.getVertexPosition(d,zu),o.getVertexPosition(m,Pu),o.getVertexPosition(p,Iu);const g=ZT(o,e,i,s,zu,Pu,Iu,wx);if(g){const v=new at;Zi.getBarycoord(wx,zu,Pu,Iu,v),l&&(g.uv=Zi.getInterpolatedAttribute(l,d,m,p,v,new xe)),c&&(g.uv1=Zi.getInterpolatedAttribute(c,d,m,p,v,new xe)),h&&(g.normal=Zi.getInterpolatedAttribute(h,d,m,p,v,new at),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:d,b:m,c:p,normal:new at,materialIndex:0};Zi.getNormal(zu,Pu,Iu,_.normal),g.face=_,g.barycoord=v}return g}class Ns extends va{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],g=[],v=[];let _=0,y=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new da(p,3)),this.setAttribute("normal",new da(g,3)),this.setAttribute("uv",new da(v,2));function E(b,M,S,P,O,T,C,L,z,H,D){const w=T/z,B=C/H,Q=T/2,st=C/2,ft=L/2,W=z+1,q=H+1;let rt=0,Z=0;const xt=new at;for(let St=0;St<q;St++){const Nt=St*B-st;for(let ae=0;ae<W;ae++){const Me=ae*w-Q;xt[b]=Me*P,xt[M]=Nt*O,xt[S]=ft,p.push(xt.x,xt.y,xt.z),xt[b]=0,xt[M]=0,xt[S]=L>0?1:-1,g.push(xt.x,xt.y,xt.z),v.push(ae/z),v.push(1-St/H),rt+=1}}for(let St=0;St<H;St++)for(let Nt=0;Nt<z;Nt++){const ae=_+Nt+W*St,Me=_+Nt+W*(St+1),G=_+(Nt+1)+W*(St+1),dt=_+(Nt+1)+W*St;m.push(ae,Me,dt),m.push(Me,G,dt),Z+=6}d.addGroup(y,Z,D),y+=Z,_+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ti(o){const e={};for(let i=0;i<o.length;i++){const s=Oo(o[i]);for(const l in s)e[l]=s[l]}return e}function KT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function By(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const QT={clone:Oo,merge:ti};var JT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$T=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends uf{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JT,this.fragmentShader=$T,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=KT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Fy extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=fa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rs=new at,Rx=new xe,Cx=new xe;class yi extends Fy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Yl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,i){return this.getViewBounds(e,Rx,Cx),i.subVectors(Cx,Rx)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Vl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const go=-90,_o=1;class tb extends Ei{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new yi(go,_o,e,i);l.layers=this.layers,this.add(l);const c=new yi(go,_o,e,i);c.layers=this.layers,this.add(c);const h=new yi(go,_o,e,i);h.layers=this.layers,this.add(h);const d=new yi(go,_o,e,i);d.layers=this.layers,this.add(d);const m=new yi(go,_o,e,i);m.layers=this.layers,this.add(m);const p=new yi(go,_o,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===fa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===ef)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,g]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=b,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(v,_,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Hy extends Hn{constructor(e=[],i=No,s,l,c,h,d,m,p,g){super(e,i,s,l,c,h,d,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eb extends xr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Hy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ns(5,5,5),c=new Wn({name:"CubemapFromEquirect",uniforms:Oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:li,blending:Ds});c.uniforms.tEquirect.value=i;const h=new hn(l,c),d=i.minFilter;return i.minFilter===ua&&(i.minFilter=zi),new tb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Ii extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nb={type:"move"};class dp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const b of e.hand.values()){const M=i.getJointPose(b,s),S=this._getHandJoint(p,b);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=g.position.distanceTo(v.position),y=.02,E=.005;p.inputState.pinching&&_>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(nb)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ii;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class gr extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wa,this.environmentIntensity=1,this.environmentRotation=new Wa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class ib extends Hn{constructor(e=null,i=1,s=1,l,c,h,d,m,p=Mi,g=Mi,v,_){super(null,h,d,m,p,g,l,c,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pp extends ei{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mp=new at,ab=new at,sb=new ge;class Va{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=mp.subVectors(s,i).cross(ab.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(mp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||sb.getNormalMatrix(e),l=this.coplanarPoint(mp).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new Rm,rb=new xe(.5,.5),Vu=new at;class Vy{constructor(e=new Va,i=new Va,s=new Va,l=new Va,c=new Va,h=new Va){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=fa,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],g=c[4],v=c[5],_=c[6],y=c[7],E=c[8],b=c[9],M=c[10],S=c[11],P=c[12],O=c[13],T=c[14],C=c[15];if(l[0].setComponents(p-h,y-g,S-E,C-P).normalize(),l[1].setComponents(p+h,y+g,S+E,C+P).normalize(),l[2].setComponents(p+d,y+v,S+b,C+O).normalize(),l[3].setComponents(p-d,y-v,S-b,C-O).normalize(),s)l[4].setComponents(m,_,M,T).normalize(),l[5].setComponents(p-m,y-_,S-M,C-T).normalize();else if(l[4].setComponents(p-m,y-_,S-M,C-T).normalize(),i===fa)l[5].setComponents(p+m,y+_,S+M,C+T).normalize();else if(i===ef)l[5].setComponents(m,_,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);const i=rb.distanceTo(e.center);return or.radius=.7071067811865476+i,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Vu.x=l.normal.x>0?e.max.x:e.min.x,Vu.y=l.normal.y>0?e.max.y:e.min.y,Vu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Vu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gy extends Hn{constructor(e,i,s,l,c,h,d,m,p){super(e,i,s,l,c,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ky extends Hn{constructor(e,i,s=_r,l,c,h,d=Mi,m=Mi,p,g=ql,v=1){if(g!==ql&&g!==Wl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,l,c,h,d,m,g,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Xy extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dm extends va{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const g=[],v=[],_=[],y=[];let E=0;const b=[],M=s/2;let S=0;P(),h===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(g),this.setAttribute("position",new da(v,3)),this.setAttribute("normal",new da(_,3)),this.setAttribute("uv",new da(y,2));function P(){const T=new at,C=new at;let L=0;const z=(i-e)/s;for(let H=0;H<=c;H++){const D=[],w=H/c,B=w*(i-e)+e;for(let Q=0;Q<=l;Q++){const st=Q/l,ft=st*m+d,W=Math.sin(ft),q=Math.cos(ft);C.x=B*W,C.y=-w*s+M,C.z=B*q,v.push(C.x,C.y,C.z),T.set(W,z,q).normalize(),_.push(T.x,T.y,T.z),y.push(st,1-w),D.push(E++)}b.push(D)}for(let H=0;H<l;H++)for(let D=0;D<c;D++){const w=b[D][H],B=b[D+1][H],Q=b[D+1][H+1],st=b[D][H+1];(e>0||D!==0)&&(g.push(w,B,st),L+=3),(i>0||D!==c-1)&&(g.push(B,Q,st),L+=3)}p.addGroup(S,L,0),S+=L}function O(T){const C=E,L=new xe,z=new at;let H=0;const D=T===!0?e:i,w=T===!0?1:-1;for(let Q=1;Q<=l;Q++)v.push(0,M*w,0),_.push(0,w,0),y.push(.5,.5),E++;const B=E;for(let Q=0;Q<=l;Q++){const ft=Q/l*m+d,W=Math.cos(ft),q=Math.sin(ft);z.x=D*q,z.y=M*w,z.z=D*W,v.push(z.x,z.y,z.z),_.push(0,w,0),L.x=W*.5+.5,L.y=q*.5*w+.5,y.push(L.x,L.y),E++}for(let Q=0;Q<l;Q++){const st=C+Q,ft=B+Q;T===!0?g.push(ft,ft+1,st):g.push(ft+1,ft,st),H+=3}p.addGroup(S,H,T===!0?1:2),S+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bi extends va{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,g=m+1,v=e/d,_=i/m,y=[],E=[],b=[],M=[];for(let S=0;S<g;S++){const P=S*_-h;for(let O=0;O<p;O++){const T=O*v-c;E.push(T,-P,0),b.push(0,0,1),M.push(O/d),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let P=0;P<d;P++){const O=P+p*S,T=P+p*(S+1),C=P+1+p*(S+1),L=P+1+p*S;y.push(O,T,L),y.push(T,C,L)}this.setIndex(y),this.setAttribute("position",new da(E,3)),this.setAttribute("normal",new da(b,3)),this.setAttribute("uv",new da(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ob extends uf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lb extends uf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class cb extends Fy{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=g*this.view.offsetY,m=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ub extends va{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class fb extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Dx=new Sn;class hb{constructor(e,i,s=0,l=1/0){this.ray=new Ly(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Cm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Dx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dx),this}intersectObject(e,i=!0,s=[]){return fm(e,this,s,i),s.sort(Nx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)fm(e[l],this,s,i);return s.sort(Nx),s}}function Nx(o,e){return o.distance-e.distance}function fm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)fm(c[h],e,i,!0)}}function Ux(o,e,i,s){const l=db(s);switch(i){case wy:return o*e;case Cy:return o*e/l.components*l.byteLength;case Mm:return o*e/l.components*l.byteLength;case Dy:return o*e*2/l.components*l.byteLength;case Em:return o*e*2/l.components*l.byteLength;case Ry:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Tm:return o*e*4/l.components*l.byteLength;case Wu:case Yu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Zu:case Ku:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ip:case Fp:return Math.max(o,16)*Math.max(e,8)/4;case Pp:case Bp:return Math.max(o,8)*Math.max(e,8)/2;case Hp:case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case jp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Kp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case $p:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case tm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case nm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case im:case am:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case rm:case om:return Math.ceil(o/4)*Math.ceil(e/4)*8;case lm:case cm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function db(o){switch(o){case ma:case Ey:return{byteLength:1,components:1};case Xl:case Ty:case Kl:return{byteLength:2,components:1};case ym:case Sm:return{byteLength:2,components:4};case _r:case xm:case Xa:return{byteLength:4,components:1};case by:case Ay:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_m}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_m);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function pb(o){const e=new WeakMap;function i(d,m){const p=d.array,g=d.usage,v=p.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,p,g),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,m,p){const g=m.array,v=m.updateRanges;if(o.bindBuffer(p,d),v.length===0)o.bufferSubData(p,0,g);else{v.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<v.length;y++){const E=v[_],b=v[y];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++_,v[_]=b)}v.length=_+1;for(let y=0,E=v.length;y<E;y++){const b=v[y];o.bufferSubData(p,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var mb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vb=`#ifdef USE_ALPHAHASH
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
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sb=`#ifdef USE_AOMAP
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
#endif`,Mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ab=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rb=`#ifdef USE_IRIDESCENCE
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
#endif`,Cb=`#ifdef USE_BUMPMAP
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zb=`#ifdef USE_ENVMAP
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
#endif`,Kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$b=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nA=`#ifdef USE_GRADIENTMAP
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
}`,iA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rA=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,oA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pA=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TA=`#if defined( USE_POINTS_UV )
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
#endif`,bA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`#ifdef USE_MORPHTARGETS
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
#endif`,NA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,LA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,OA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IA=`#ifdef USE_NORMALMAP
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
#endif`,BA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,XA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,QA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,JA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,$A=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,t2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,n2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i2=`#ifdef USE_SKINNING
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
#endif`,a2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,c2=`#ifdef USE_TRANSMISSION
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
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m2=`uniform sampler2D t2D;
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`#include <common>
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
}`,S2=`#if DEPTH_PACKING == 3200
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
}`,M2=`#define DISTANCE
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
}`,E2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`uniform float scale;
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
}`,w2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 diffuse;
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
}`,D2=`#define LAMBERT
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
}`,N2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U2=`#define MATCAP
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
}`,L2=`#define MATCAP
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
}`,O2=`#define NORMAL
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
}`,z2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P2=`#define PHONG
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
}`,I2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,B2=`#define STANDARD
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
}`,F2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,H2=`#define TOON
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
}`,V2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,G2=`uniform float size;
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
}`,k2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,j2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q2=`uniform float rotation;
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
}`,W2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:mb,alphahash_pars_fragment:vb,alphamap_fragment:gb,alphamap_pars_fragment:_b,alphatest_fragment:xb,alphatest_pars_fragment:yb,aomap_fragment:Sb,aomap_pars_fragment:Mb,batching_pars_vertex:Eb,batching_vertex:Tb,begin_vertex:bb,beginnormal_vertex:Ab,bsdfs:wb,iridescence_fragment:Rb,bumpmap_pars_fragment:Cb,clipping_planes_fragment:Db,clipping_planes_pars_fragment:Nb,clipping_planes_pars_vertex:Ub,clipping_planes_vertex:Lb,color_fragment:Ob,color_pars_fragment:zb,color_pars_vertex:Pb,color_vertex:Ib,common:Bb,cube_uv_reflection_fragment:Fb,defaultnormal_vertex:Hb,displacementmap_pars_vertex:Vb,displacementmap_vertex:Gb,emissivemap_fragment:kb,emissivemap_pars_fragment:Xb,colorspace_fragment:jb,colorspace_pars_fragment:qb,envmap_fragment:Wb,envmap_common_pars_fragment:Yb,envmap_pars_fragment:Zb,envmap_pars_vertex:Kb,envmap_physical_pars_fragment:oA,envmap_vertex:Qb,fog_vertex:Jb,fog_pars_vertex:$b,fog_fragment:tA,fog_pars_fragment:eA,gradientmap_pars_fragment:nA,lightmap_pars_fragment:iA,lights_lambert_fragment:aA,lights_lambert_pars_fragment:sA,lights_pars_begin:rA,lights_toon_fragment:lA,lights_toon_pars_fragment:cA,lights_phong_fragment:uA,lights_phong_pars_fragment:fA,lights_physical_fragment:hA,lights_physical_pars_fragment:dA,lights_fragment_begin:pA,lights_fragment_maps:mA,lights_fragment_end:vA,logdepthbuf_fragment:gA,logdepthbuf_pars_fragment:_A,logdepthbuf_pars_vertex:xA,logdepthbuf_vertex:yA,map_fragment:SA,map_pars_fragment:MA,map_particle_fragment:EA,map_particle_pars_fragment:TA,metalnessmap_fragment:bA,metalnessmap_pars_fragment:AA,morphinstance_vertex:wA,morphcolor_vertex:RA,morphnormal_vertex:CA,morphtarget_pars_vertex:DA,morphtarget_vertex:NA,normal_fragment_begin:UA,normal_fragment_maps:LA,normal_pars_fragment:OA,normal_pars_vertex:zA,normal_vertex:PA,normalmap_pars_fragment:IA,clearcoat_normal_fragment_begin:BA,clearcoat_normal_fragment_maps:FA,clearcoat_pars_fragment:HA,iridescence_pars_fragment:VA,opaque_fragment:GA,packing:kA,premultiplied_alpha_fragment:XA,project_vertex:jA,dithering_fragment:qA,dithering_pars_fragment:WA,roughnessmap_fragment:YA,roughnessmap_pars_fragment:ZA,shadowmap_pars_fragment:KA,shadowmap_pars_vertex:QA,shadowmap_vertex:JA,shadowmask_pars_fragment:$A,skinbase_vertex:t2,skinning_pars_vertex:e2,skinning_vertex:n2,skinnormal_vertex:i2,specularmap_fragment:a2,specularmap_pars_fragment:s2,tonemapping_fragment:r2,tonemapping_pars_fragment:o2,transmission_fragment:l2,transmission_pars_fragment:c2,uv_pars_fragment:u2,uv_pars_vertex:f2,uv_vertex:h2,worldpos_vertex:d2,background_vert:p2,background_frag:m2,backgroundCube_vert:v2,backgroundCube_frag:g2,cube_vert:_2,cube_frag:x2,depth_vert:y2,depth_frag:S2,distanceRGBA_vert:M2,distanceRGBA_frag:E2,equirect_vert:T2,equirect_frag:b2,linedashed_vert:A2,linedashed_frag:w2,meshbasic_vert:R2,meshbasic_frag:C2,meshlambert_vert:D2,meshlambert_frag:N2,meshmatcap_vert:U2,meshmatcap_frag:L2,meshnormal_vert:O2,meshnormal_frag:z2,meshphong_vert:P2,meshphong_frag:I2,meshphysical_vert:B2,meshphysical_frag:F2,meshtoon_vert:H2,meshtoon_frag:V2,points_vert:G2,points_frag:k2,shadow_vert:X2,shadow_frag:j2,sprite_vert:q2,sprite_frag:W2},Ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},la={basic:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:ti([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:ti([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:ti([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:ti([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:ti([Ht.points,Ht.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:ti([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:ti([Ht.common,Ht.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:ti([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:ti([Ht.sprite,Ht.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:ti([Ht.common,Ht.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:ti([Ht.lights,Ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};la.physical={uniforms:ti([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Gu={r:0,b:0,g:0},lr=new Wa,Y2=new Sn;function Z2(o,e,i,s,l,c,h){const d=new he(0);let m=c===!0?0:1,p,g,v=null,_=0,y=null;function E(O){let T=O.isScene===!0?O.background:null;return T&&T.isTexture&&(T=(O.backgroundBlurriness>0?i:e).get(T)),T}function b(O){let T=!1;const C=E(O);C===null?S(d,m):C&&C.isColor&&(S(C,1),T=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?s.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||T)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(O,T){const C=E(T);C&&(C.isCubeTexture||C.mapping===cf)?(g===void 0&&(g=new hn(new Ns(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Oo(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(L,z,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),lr.copy(T.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.material.uniforms.envMap.value=C,g.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(lr)),g.material.toneMapped=Pe.getTransfer(C.colorSpace)!==Ye,(v!==C||_!==C.version||y!==o.toneMapping)&&(g.material.needsUpdate=!0,v=C,_=C.version,y=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new hn(new Bi(2,2),new Wn({name:"BackgroundMaterial",uniforms:Oo(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.toneMapped=Pe.getTransfer(C.colorSpace)!==Ye,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||_!==C.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,v=C,_=C.version,y=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function S(O,T){O.getRGB(Gu,By(o)),s.buffers.color.setClear(Gu.r,Gu.g,Gu.b,T,h)}function P(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,T=1){d.set(O),m=T,S(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(O){m=O,S(d,m)},render:b,addToRenderList:M,dispose:P}}function K2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function d(w,B,Q,st,ft){let W=!1;const q=v(st,Q,B);c!==q&&(c=q,p(c.object)),W=y(w,st,Q,ft),W&&E(w,st,Q,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,T(w,B,Q,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function m(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function v(w,B,Q){const st=Q.wireframe===!0;let ft=s[w.id];ft===void 0&&(ft={},s[w.id]=ft);let W=ft[B.id];W===void 0&&(W={},ft[B.id]=W);let q=W[st];return q===void 0&&(q=_(m()),W[st]=q),q}function _(w){const B=[],Q=[],st=[];for(let ft=0;ft<i;ft++)B[ft]=0,Q[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:st,object:w,attributes:{},index:null}}function y(w,B,Q,st){const ft=c.attributes,W=B.attributes;let q=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){const St=ft[Z];let Nt=W[Z];if(Nt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;q++}return c.attributesNum!==q||c.index!==st}function E(w,B,Q,st){const ft={},W=B.attributes;let q=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){let St=W[Z];St===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),ft[Z]=Nt,q++}c.attributes=ft,c.attributesNum=q,c.index=st}function b(){const w=c.newAttributes;for(let B=0,Q=w.length;B<Q;B++)w[B]=0}function M(w){S(w,0)}function S(w,B){const Q=c.newAttributes,st=c.enabledAttributes,ft=c.attributeDivisors;Q[w]=1,st[w]===0&&(o.enableVertexAttribArray(w),st[w]=1),ft[w]!==B&&(o.vertexAttribDivisor(w,B),ft[w]=B)}function P(){const w=c.newAttributes,B=c.enabledAttributes;for(let Q=0,st=B.length;Q<st;Q++)B[Q]!==w[Q]&&(o.disableVertexAttribArray(Q),B[Q]=0)}function O(w,B,Q,st,ft,W,q){q===!0?o.vertexAttribIPointer(w,B,Q,ft,W):o.vertexAttribPointer(w,B,Q,st,ft,W)}function T(w,B,Q,st){b();const ft=st.attributes,W=Q.getAttributes(),q=B.defaultAttributeValues;for(const rt in W){const Z=W[rt];if(Z.location>=0){let xt=ft[rt];if(xt===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Nt=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const Me=ae.buffer,G=ae.type,dt=ae.bytesPerElement,nt=G===o.INT||G===o.UNSIGNED_INT||xt.gpuType===xm;if(xt.isInterleavedBufferAttribute){const ct=xt.data,Tt=ct.stride,zt=xt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)S(Z.location+Ct,ct.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let Ct=0;Ct<Z.locationSize;Ct++)O(Z.location+Ct,Nt/Z.locationSize,G,St,Tt*dt,(zt+Nt/Z.locationSize*Ct)*dt,nt)}else{if(xt.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)S(Z.location+ct,xt.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ct=0;ct<Z.locationSize;ct++)M(Z.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let ct=0;ct<Z.locationSize;ct++)O(Z.location+ct,Nt/Z.locationSize,G,St,Nt*dt,Nt/Z.locationSize*ct*dt,nt)}}else if(q!==void 0){const St=q[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}P()}function C(){H();for(const w in s){const B=s[w];for(const Q in B){const st=B[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete B[Q]}delete s[w]}}function L(w){if(s[w.id]===void 0)return;const B=s[w.id];for(const Q in B){const st=B[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete B[Q]}delete s[w.id]}function z(w){for(const B in s){const Q=s[B];if(Q[w.id]===void 0)continue;const st=Q[w.id];for(const ft in st)g(st[ft].object),delete st[ft];delete Q[w.id]}}function H(){D(),h=!0,c!==l&&(c=l,p(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:M,disableUnusedAttributes:P}}function Q2(o,e,i){let s;function l(p){s=p}function c(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function h(p,g,v){v!==0&&(o.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function d(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let y=0;for(let E=0;E<v;E++)y+=g[E];i.update(y,s,1)}function m(p,g,v,_){if(v===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)h(p[E],g[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(s,p,0,g,0,_,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b]*_[b];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function J2(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Pi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const H=z===Kl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ma&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Xa&&!H)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),C=E>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:T,vertexTextures:C,maxSamples:L}}function $2(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Va,d=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const y=v.length!==0||_||s!==0||l;return l=_,s=v.length,y},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,_){i=g(v,_,0)},this.setState=function(v,_,y){const E=v.clippingPlanes,b=v.clipIntersection,M=v.clipShadows,S=o.get(v);if(!l||E===null||E.length===0||c&&!M)c?g(null):p();else{const P=c?0:s,O=P*4;let T=S.clippingState||null;m.value=T,T=g(E,_,O,y);for(let C=0;C!==O;++C)T[C]=i[C];S.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(v,_,y,E){const b=v!==null?v.length:0;let M=null;if(b!==0){if(M=m.value,E!==!0||M===null){const S=y+b*4,P=_.matrixWorldInverse;d.getNormalMatrix(P),(M===null||M.length<S)&&(M=new Float32Array(S));for(let O=0,T=y;O!==b;++O,T+=4)h.copy(v[O]).applyMatrix4(P,d),h.normal.toArray(M,T),M[T+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,M}}function tw(o){let e=new WeakMap;function i(h,d){return d===Lp?h.mapping=No:d===Op&&(h.mapping=Uo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Lp||d===Op)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new eb(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const bo=4,Lx=[.125,.215,.35,.446,.526,.582],pr=20,vp=new cb,Ox=new he;let gp=null,_p=0,xp=0,yp=!1;const hr=(1+Math.sqrt(5))/2,xo=1/hr,zx=[new at(-hr,xo,0),new at(hr,xo,0),new at(-xo,0,hr),new at(xo,0,hr),new at(0,hr,-xo),new at(0,hr,xo),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],ew=new at;class Px{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=ew}=c;gp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),xp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gp,_p,xp),this._renderer.xr.enabled=yp,e.scissorTest=!1,ku(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===No||e.mapping===Uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gp=this._renderer.getRenderTarget(),_p=this._renderer.getActiveCubeFace(),xp=this._renderer.getActiveMipmapLevel(),yp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:Kl,format:Pi,colorSpace:Lo,depthBuffer:!1},l=Ix(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ix(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nw(c)),this._blurMaterial=iw(c,e,i)}return l}_compileMaterial(e){const i=new hn(this._lodPlanes[0],e);this._renderer.compile(i,vp)}_sceneToCubeUV(e,i,s,l,c){const m=new yi(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(Ox),v.toneMapping=ja,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null));const b=new zy({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),M=new hn(new Ns,b);let S=!1;const P=e.background;P?P.isColor&&(b.color.copy(P),e.background=null,S=!0):(b.color.copy(Ox),S=!0);for(let O=0;O<6;O++){const T=O%3;T===0?(m.up.set(0,p[O],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[O],c.y,c.z)):T===1?(m.up.set(0,0,p[O]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[O],c.z)):(m.up.set(0,p[O],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[O]));const C=this._cubeSize;ku(l,T*C,O>2?C:0,C,C),v.setRenderTarget(l),S&&v.render(M,m),v.render(e,m)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=y,v.autoClear=_,e.background=P}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===No||e.mapping===Uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new hn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;ku(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,vp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=zx[(l-c-1)%zx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new hn(this._lodPlanes[l],p),_=p.uniforms,y=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*pr-1),b=c/E,M=isFinite(c)?1+Math.floor(g*b):pr;M>pr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${pr}`);const S=[];let P=0;for(let z=0;z<pr;++z){const H=z/b,D=Math.exp(-H*H/2);S.push(D),z===0?P+=D:z<M&&(P+=2*D)}for(let z=0;z<S.length;z++)S[z]=S[z]/P;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:O}=this;_.dTheta.value=E,_.mipInt.value=O-s;const T=this._sizeLods[l],C=3*T*(l>O-bo?l-O+bo:0),L=4*(this._cubeSize-T);ku(i,C,L,3*T,2*T),m.setRenderTarget(i),m.render(v,vp)}}function nw(o){const e=[],i=[],s=[];let l=o;const c=o-bo+1+Lx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-bo?m=Lx[h-o+bo-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),g=-p,v=1+p,_=[g,g,v,g,v,v,g,g,v,v,g,v],y=6,E=6,b=3,M=2,S=1,P=new Float32Array(b*E*y),O=new Float32Array(M*E*y),T=new Float32Array(S*E*y);for(let L=0;L<y;L++){const z=L%3*2/3-1,H=L>2?0:-1,D=[z,H,0,z+2/3,H,0,z+2/3,H+1,0,z,H,0,z+2/3,H+1,0,z,H+1,0];P.set(D,b*E*L),O.set(_,M*E*L);const w=[L,L,L,L,L,L];T.set(w,S*E*L)}const C=new va;C.setAttribute("position",new ei(P,b)),C.setAttribute("uv",new ei(O,M)),C.setAttribute("faceIndex",new ei(T,S)),e.push(C),l>bo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Ix(o,e,i){const s=new xr(o,e,i);return s.texture.mapping=cf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ku(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function iw(o,e,i){const s=new Float32Array(pr),l=new at(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Bx(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Fx(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Nm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function aw(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===Lp||m===Op,g=m===No||m===Uo;if(p||g){let v=e.get(d);const _=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Px(o)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new Px(o)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function l(d){let m=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function sw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Zl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function rw(o,e,i,s){const l={},c=new WeakMap;function h(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",h),delete l[_.id];const y=c.get(_);y&&(e.remove(y),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(v,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function m(v){const _=v.attributes;for(const y in _)e.update(_[y],o.ARRAY_BUFFER)}function p(v){const _=[],y=v.index,E=v.attributes.position;let b=0;if(y!==null){const P=y.array;b=y.version;for(let O=0,T=P.length;O<T;O+=3){const C=P[O+0],L=P[O+1],z=P[O+2];_.push(C,L,L,z,z,C)}}else if(E!==void 0){const P=E.array;b=E.version;for(let O=0,T=P.length/3-1;O<T;O+=3){const C=O+0,L=O+1,z=O+2;_.push(C,L,L,z,z,C)}}else return;const M=new(Uy(_)?Iy:Py)(_,1);M.version=b;const S=c.get(v);S&&e.remove(S),c.set(v,M)}function g(v){const _=c.get(v);if(_){const y=v.index;y!==null&&_.version<y.version&&p(v)}else p(v);return c.get(v)}return{get:d,update:m,getWireframeAttribute:g}}function ow(o,e,i){let s;function l(_){s=_}let c,h;function d(_){c=_.type,h=_.bytesPerElement}function m(_,y){o.drawElements(s,y,c,_*h),i.update(y,s,1)}function p(_,y,E){E!==0&&(o.drawElementsInstanced(s,y,c,_*h,E),i.update(y,s,E))}function g(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,c,_,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,s,1)}function v(_,y,E,b){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)p(_[S]/h,y[S],b[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,c,_,0,b,0,E);let S=0;for(let P=0;P<E;P++)S+=y[P]*b[P];i.update(S,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function lw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function cw(o,e,i){const s=new WeakMap,l=new Je;function c(h,d,m){const p=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let _=s.get(d);if(_===void 0||_.count!==v){let w=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var y=w;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let T=0;E===!0&&(T=1),b===!0&&(T=2),M===!0&&(T=3);let C=d.attributes.position.count*T,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const z=new Float32Array(C*L*4*v),H=new wm(z,C,L,v);H.type=Xa,H.needsUpdate=!0;const D=T*4;for(let B=0;B<v;B++){const Q=S[B],st=P[B],ft=O[B],W=C*L*4*B;for(let q=0;q<Q.count;q++){const rt=q*D;E===!0&&(l.fromBufferAttribute(Q,q),z[W+rt+0]=l.x,z[W+rt+1]=l.y,z[W+rt+2]=l.z,z[W+rt+3]=0),b===!0&&(l.fromBufferAttribute(st,q),z[W+rt+4]=l.x,z[W+rt+5]=l.y,z[W+rt+6]=l.z,z[W+rt+7]=0),M===!0&&(l.fromBufferAttribute(ft,q),z[W+rt+8]=l.x,z[W+rt+9]=l.y,z[W+rt+10]=l.z,z[W+rt+11]=ft.itemSize===4?l.w:1)}}_={count:v,texture:H,size:new xe(C,L)},s.set(d,_),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const b=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",b),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function uw(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,g=m.geometry,v=e.get(m,g);if(l.get(v)!==p&&(e.update(v),l.set(v,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==p&&(_.update(),l.set(_,p))}return v}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const qy=new Hn,Hx=new ky(1,1),Wy=new wm,Yy=new BT,Zy=new Hy,Vx=[],Gx=[],kx=new Float32Array(16),Xx=new Float32Array(9),jx=new Float32Array(4);function Io(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=Vx[l];if(c===void 0&&(c=new Float32Array(l),Vx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function wn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ff(o,e){let i=Gx[e];i===void 0&&(i=new Int32Array(e),Gx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function fw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function hw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),wn(i,e)}}function dw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),wn(i,e)}}function pw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),wn(i,e)}}function mw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;jx.set(s),o.uniformMatrix2fv(this.addr,!1,jx),wn(i,s)}}function vw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;Xx.set(s),o.uniformMatrix3fv(this.addr,!1,Xx),wn(i,s)}}function gw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),wn(i,e)}else{if(An(i,s))return;kx.set(s),o.uniformMatrix4fv(this.addr,!1,kx),wn(i,s)}}function _w(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function xw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),wn(i,e)}}function yw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),wn(i,e)}}function Sw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),wn(i,e)}}function Mw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Ew(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),wn(i,e)}}function Tw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),wn(i,e)}}function bw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),wn(i,e)}}function Aw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Hx.compareFunction=Ny,c=Hx):c=qy,i.setTexture2D(e||c,l)}function ww(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Yy,l)}function Rw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Zy,l)}function Cw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Wy,l)}function Dw(o){switch(o){case 5126:return fw;case 35664:return hw;case 35665:return dw;case 35666:return pw;case 35674:return mw;case 35675:return vw;case 35676:return gw;case 5124:case 35670:return _w;case 35667:case 35671:return xw;case 35668:case 35672:return yw;case 35669:case 35673:return Sw;case 5125:return Mw;case 36294:return Ew;case 36295:return Tw;case 36296:return bw;case 35678:case 36198:case 36298:case 36306:case 35682:return Aw;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Cw}}function Nw(o,e){o.uniform1fv(this.addr,e)}function Uw(o,e){const i=Io(e,this.size,2);o.uniform2fv(this.addr,i)}function Lw(o,e){const i=Io(e,this.size,3);o.uniform3fv(this.addr,i)}function Ow(o,e){const i=Io(e,this.size,4);o.uniform4fv(this.addr,i)}function zw(o,e){const i=Io(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Pw(o,e){const i=Io(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Iw(o,e){const i=Io(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Bw(o,e){o.uniform1iv(this.addr,e)}function Fw(o,e){o.uniform2iv(this.addr,e)}function Hw(o,e){o.uniform3iv(this.addr,e)}function Vw(o,e){o.uniform4iv(this.addr,e)}function Gw(o,e){o.uniform1uiv(this.addr,e)}function kw(o,e){o.uniform2uiv(this.addr,e)}function Xw(o,e){o.uniform3uiv(this.addr,e)}function jw(o,e){o.uniform4uiv(this.addr,e)}function qw(o,e,i){const s=this.cache,l=e.length,c=ff(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||qy,c[h])}function Ww(o,e,i){const s=this.cache,l=e.length,c=ff(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Yy,c[h])}function Yw(o,e,i){const s=this.cache,l=e.length,c=ff(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Zy,c[h])}function Zw(o,e,i){const s=this.cache,l=e.length,c=ff(i,l);An(s,c)||(o.uniform1iv(this.addr,c),wn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Wy,c[h])}function Kw(o){switch(o){case 5126:return Nw;case 35664:return Uw;case 35665:return Lw;case 35666:return Ow;case 35674:return zw;case 35675:return Pw;case 35676:return Iw;case 5124:case 35670:return Bw;case 35667:case 35671:return Fw;case 35668:case 35672:return Hw;case 35669:case 35673:return Vw;case 5125:return Gw;case 36294:return kw;case 36295:return Xw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return qw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return Zw}}class Qw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Dw(i.type)}}class Jw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Kw(i.type)}}class $w{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Sp=/(\w+)(\])?(\[|\.)?/g;function qx(o,e){o.seq.push(e),o.map[e.id]=e}function tR(o,e,i){const s=o.name,l=s.length;for(Sp.lastIndex=0;;){const c=Sp.exec(s),h=Sp.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){qx(i,p===void 0?new Qw(d,o,e):new Jw(d,o,e));break}else{let v=i.map[d];v===void 0&&(v=new $w(d),qx(i,v)),i=v}}}class Qu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);tR(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Wx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const eR=37297;let nR=0;function iR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Yx=new ge;function aR(o){Pe._getMatrix(Yx,Pe.workingColorSpace,o);const e=`mat3( ${Yx.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case tf:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Zx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+iR(o.getShaderSource(e),d)}else return c}function sR(o,e){const i=aR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function rR(o,e){let i;switch(e){case ZE:i="Linear";break;case KE:i="Reinhard";break;case QE:i="Cineon";break;case JE:i="ACESFilmic";break;case tT:i="AgX";break;case eT:i="Neutral";break;case $E:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Xu=new at;function oR(){Pe.getLuminanceCoefficients(Xu);const o=Xu.x.toFixed(4),e=Xu.y.toFixed(4),i=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function cR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function uR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Il(o){return o!==""}function Kx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fR=/^[ \t]*#include +<([\w\d./]+)>/gm;function hm(o){return o.replace(fR,dR)}const hR=new Map;function dR(o,e){let i=_e[e];if(i===void 0){const s=hR.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return hm(i)}const pR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jx(o){return o.replace(pR,mR)}function mR(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function $x(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===_y?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===DE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Fa&&(e="SHADOWMAP_TYPE_VSM"),e}function gR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case No:case Uo:e="ENVMAP_TYPE_CUBE";break;case cf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _R(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Uo:e="ENVMAP_MODE_REFRACTION";break}return e}function xR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Sy:e="ENVMAP_BLENDING_MULTIPLY";break;case WE:e="ENVMAP_BLENDING_MIX";break;case YE:e="ENVMAP_BLENDING_ADD";break}return e}function yR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function SR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=vR(i),p=gR(i),g=_R(i),v=xR(i),_=yR(i),y=lR(i),E=cR(c),b=l.createProgram();let M,S,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Il).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Il).join(`
`),S.length>0&&(S+=`
`)):(M=[$x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),S=[$x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ja?"#define TONE_MAPPING":"",i.toneMapping!==ja?_e.tonemapping_pars_fragment:"",i.toneMapping!==ja?rR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,sR("linearToOutputTexel",i.outputColorSpace),oR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Il).join(`
`)),h=hm(h),h=Kx(h,i),h=Qx(h,i),d=hm(d),d=Kx(d,i),d=Qx(d,i),h=Jx(h),d=Jx(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===fx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===fx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const O=P+M+h,T=P+S+d,C=Wx(l,l.VERTEX_SHADER,O),L=Wx(l,l.FRAGMENT_SHADER,T);l.attachShader(b,C),l.attachShader(b,L),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function z(B){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(b)||"",st=l.getShaderInfoLog(C)||"",ft=l.getShaderInfoLog(L)||"",W=Q.trim(),q=st.trim(),rt=ft.trim();let Z=!0,xt=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,C,L);else{const St=Zx(l,C,"vertex"),Nt=Zx(l,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+St+`
`+Nt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(q===""||rt==="")&&(xt=!1);xt&&(B.diagnostics={runnable:Z,programLog:W,vertexShader:{log:q,prefix:M},fragmentShader:{log:rt,prefix:S}})}l.deleteShader(C),l.deleteShader(L),H=new Qu(l,b),D=uR(l,b)}let H;this.getUniforms=function(){return H===void 0&&z(this),H};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(b,eR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=nR++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=C,this.fragmentShader=L,this}let MR=0;class ER{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new TR(e),i.set(e,s)),s}}class TR{constructor(e){this.id=MR++,this.code=e,this.usedTimes=0}}function bR(o,e,i,s,l,c,h){const d=new Cm,m=new ER,p=new Set,g=[],v=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(D){return p.add(D),D===0?"uv":`uv${D}`}function M(D,w,B,Q,st){const ft=Q.fog,W=st.geometry,q=D.isMeshStandardMaterial?Q.environment:null,rt=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),Z=rt&&rt.mapping===cf?rt.image.height:null,xt=E[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Nt=St!==void 0?St.length:0;let ae=0;W.morphAttributes.position!==void 0&&(ae=1),W.morphAttributes.normal!==void 0&&(ae=2),W.morphAttributes.color!==void 0&&(ae=3);let Me,G,dt,nt;if(xt){const Ae=la[xt];Me=Ae.vertexShader,G=Ae.fragmentShader}else Me=D.vertexShader,G=D.fragmentShader,m.update(D),dt=m.getVertexShaderID(D),nt=m.getFragmentShaderID(D);const ct=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),zt=st.isInstancedMesh===!0,Ct=st.isBatchedMesh===!0,bt=!!D.map,Yt=!!D.matcap,V=!!rt,je=!!D.aoMap,le=!!D.lightMap,$t=!!D.bumpMap,Pt=!!D.normalMap,re=!!D.displacementMap,Gt=!!D.emissiveMap,ce=!!D.metalnessMap,Ke=!!D.roughnessMap,$e=D.anisotropy>0,I=D.clearcoat>0,R=D.dispersion>0,ot=D.iridescence>0,vt=D.sheen>0,Mt=D.transmission>0,pt=$e&&!!D.anisotropyMap,jt=I&&!!D.clearcoatMap,Dt=I&&!!D.clearcoatNormalMap,Kt=I&&!!D.clearcoatRoughnessMap,Jt=ot&&!!D.iridescenceMap,wt=ot&&!!D.iridescenceThicknessMap,It=vt&&!!D.sheenColorMap,se=vt&&!!D.sheenRoughnessMap,Qt=!!D.specularMap,Bt=!!D.specularColorMap,de=!!D.specularIntensityMap,j=Mt&&!!D.transmissionMap,Rt=Mt&&!!D.thicknessMap,Lt=!!D.gradientMap,Xt=!!D.alphaMap,Et=D.alphaTest>0,yt=!!D.alphaHash,Zt=!!D.extensions;let fe=ja;D.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(fe=o.toneMapping);const qe={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Me,fragmentShader:G,defines:D.defines,customVertexShaderID:dt,customFragmentShaderID:nt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:Ct,batchingColor:Ct&&st._colorsTexture!==null,instancing:zt,instancingColor:zt&&st.instanceColor!==null,instancingMorph:zt&&st.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Lo,alphaToCoverage:!!D.alphaToCoverage,map:bt,matcap:Yt,envMap:V,envMapMode:V&&rt.mapping,envMapCubeUVHeight:Z,aoMap:je,lightMap:le,bumpMap:$t,normalMap:Pt,displacementMap:_&&re,emissiveMap:Gt,normalMapObjectSpace:Pt&&D.normalMapType===rT,normalMapTangentSpace:Pt&&D.normalMapType===sT,metalnessMap:ce,roughnessMap:Ke,anisotropy:$e,anisotropyMap:pt,clearcoat:I,clearcoatMap:jt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Kt,dispersion:R,iridescence:ot,iridescenceMap:Jt,iridescenceThicknessMap:wt,sheen:vt,sheenColorMap:It,sheenRoughnessMap:se,specularMap:Qt,specularColorMap:Bt,specularIntensityMap:de,transmission:Mt,transmissionMap:j,thicknessMap:Rt,gradientMap:Lt,opaque:D.transparent===!1&&D.blending===Ro&&D.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Et,alphaHash:yt,combine:D.combine,mapUv:bt&&b(D.map.channel),aoMapUv:je&&b(D.aoMap.channel),lightMapUv:le&&b(D.lightMap.channel),bumpMapUv:$t&&b(D.bumpMap.channel),normalMapUv:Pt&&b(D.normalMap.channel),displacementMapUv:re&&b(D.displacementMap.channel),emissiveMapUv:Gt&&b(D.emissiveMap.channel),metalnessMapUv:ce&&b(D.metalnessMap.channel),roughnessMapUv:Ke&&b(D.roughnessMap.channel),anisotropyMapUv:pt&&b(D.anisotropyMap.channel),clearcoatMapUv:jt&&b(D.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&b(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&b(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&b(D.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&b(D.iridescenceThicknessMap.channel),sheenColorMapUv:It&&b(D.sheenColorMap.channel),sheenRoughnessMapUv:se&&b(D.sheenRoughnessMap.channel),specularMapUv:Qt&&b(D.specularMap.channel),specularColorMapUv:Bt&&b(D.specularColorMap.channel),specularIntensityMapUv:de&&b(D.specularIntensityMap.channel),transmissionMapUv:j&&b(D.transmissionMap.channel),thicknessMapUv:Rt&&b(D.thicknessMap.channel),alphaMapUv:Xt&&b(D.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pt||$e),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!W.attributes.uv&&(bt||Xt),fog:!!ft,useFog:D.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:bt&&D.map.isVideoTexture===!0&&Pe.getTransfer(D.map.colorSpace)===Ye,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(D.emissiveMap.colorSpace)===Ye,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Si,flipSided:D.side===li,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Zt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&D.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return qe.vertexUv1s=p.has(1),qe.vertexUv2s=p.has(2),qe.vertexUv3s=p.has(3),p.clear(),qe}function S(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)w.push(B),w.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(P(w,D),O(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function P(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function O(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function T(D){const w=E[D.type];let B;if(w){const Q=la[w];B=QT.clone(Q.uniforms)}else B=D.uniforms;return B}function C(D,w){let B;for(let Q=0,st=g.length;Q<st;Q++){const ft=g[Q];if(ft.cacheKey===w){B=ft,++B.usedTimes;break}}return B===void 0&&(B=new SR(o,w,D,c),g.push(B)),B}function L(D){if(--D.usedTimes===0){const w=g.indexOf(D);g[w]=g[g.length-1],g.pop(),D.destroy()}}function z(D){m.remove(D)}function H(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:T,acquireProgram:C,releaseProgram:L,releaseShaderCache:z,programs:g,dispose:H}}function AR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function wR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ty(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ey(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(v,_,y,E,b,M){let S=o[e];return S===void 0?(S={id:v.id,object:v,geometry:_,material:y,groupOrder:E,renderOrder:v.renderOrder,z:b,group:M},o[e]=S):(S.id=v.id,S.object=v,S.geometry=_,S.material=y,S.groupOrder=E,S.renderOrder=v.renderOrder,S.z=b,S.group=M),e++,S}function d(v,_,y,E,b,M){const S=h(v,_,y,E,b,M);y.transmission>0?s.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(v,_,y,E,b,M){const S=h(v,_,y,E,b,M);y.transmission>0?s.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function p(v,_){i.length>1&&i.sort(v||wR),s.length>1&&s.sort(_||ty),l.length>1&&l.sort(_||ty)}function g(){for(let v=e,_=o.length;v<_;v++){const y=o[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:g,sort:p}}function RR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new ey,o.set(s,[h])):l>=c.length?(h=new ey,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function CR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new he};break;case"SpotLight":i={position:new at,direction:new at,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new he,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new he,groundColor:new he};break;case"RectAreaLight":i={color:new he,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function DR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let NR=0;function UR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function LR(o){const e=new CR,i=DR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new at);const l=new at,c=new Sn,h=new Sn;function d(p){let g=0,v=0,_=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let y=0,E=0,b=0,M=0,S=0,P=0,O=0,T=0,C=0,L=0,z=0;p.sort(UR);for(let D=0,w=p.length;D<w;D++){const B=p[D],Q=B.color,st=B.intensity,ft=B.distance,W=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)g+=Q.r*st,v+=Q.g*st,_+=Q.b*st;else if(B.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(B.sh.coefficients[q],st);z++}else if(B.isDirectionalLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const rt=B.shadow,Z=i.get(B);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.directionalShadow[y]=Z,s.directionalShadowMap[y]=W,s.directionalShadowMatrix[y]=B.shadow.matrix,P++}s.directional[y]=q,y++}else if(B.isSpotLight){const q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(Q).multiplyScalar(st),q.distance=ft,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,s.spot[b]=q;const rt=B.shadow;if(B.map&&(s.spotLightMap[C]=B.map,C++,rt.updateMatrices(B),B.castShadow&&L++),s.spotLightMatrix[b]=rt.matrix,B.castShadow){const Z=i.get(B);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.spotShadow[b]=Z,s.spotShadowMap[b]=W,T++}b++}else if(B.isRectAreaLight){const q=e.get(B);q.color.copy(Q).multiplyScalar(st),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),s.rectArea[M]=q,M++}else if(B.isPointLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const rt=B.shadow,Z=i.get(B);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=W,s.pointShadowMatrix[E]=B.shadow.matrix,O++}s.point[E]=q,E++}else if(B.isHemisphereLight){const q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(st),q.groundColor.copy(B.groundColor).multiplyScalar(st),s.hemi[S]=q,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=_;const H=s.hash;(H.directionalLength!==y||H.pointLength!==E||H.spotLength!==b||H.rectAreaLength!==M||H.hemiLength!==S||H.numDirectionalShadows!==P||H.numPointShadows!==O||H.numSpotShadows!==T||H.numSpotMaps!==C||H.numLightProbes!==z)&&(s.directional.length=y,s.spot.length=b,s.rectArea.length=M,s.point.length=E,s.hemi.length=S,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=T+C-L,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=z,H.directionalLength=y,H.pointLength=E,H.spotLength=b,H.rectAreaLength=M,H.hemiLength=S,H.numDirectionalShadows=P,H.numPointShadows=O,H.numSpotShadows=T,H.numSpotMaps=C,H.numLightProbes=z,s.version=NR++)}function m(p,g){let v=0,_=0,y=0,E=0,b=0;const M=g.matrixWorldInverse;for(let S=0,P=p.length;S<P;S++){const O=p[S];if(O.isDirectionalLight){const T=s.directional[v];T.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),v++}else if(O.isSpotLight){const T=s.spot[y];T.position.setFromMatrixPosition(O.matrixWorld),T.position.applyMatrix4(M),T.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),y++}else if(O.isRectAreaLight){const T=s.rectArea[E];T.position.setFromMatrixPosition(O.matrixWorld),T.position.applyMatrix4(M),h.identity(),c.copy(O.matrixWorld),c.premultiply(M),h.extractRotation(c),T.halfWidth.set(O.width*.5,0,0),T.halfHeight.set(0,O.height*.5,0),T.halfWidth.applyMatrix4(h),T.halfHeight.applyMatrix4(h),E++}else if(O.isPointLight){const T=s.point[_];T.position.setFromMatrixPosition(O.matrixWorld),T.position.applyMatrix4(M),_++}else if(O.isHemisphereLight){const T=s.hemi[b];T.direction.setFromMatrixPosition(O.matrixWorld),T.direction.transformDirection(M),b++}}}return{setup:d,setupView:m,state:s}}function ny(o){const e=new LR(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function m(g){e.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function OR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new ny(o),e.set(l,[d])):c>=h.length?(d=new ny(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const zR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IR(o,e,i){let s=new Vy;const l=new xe,c=new xe,h=new Je,d=new ob({depthPacking:aT}),m=new lb,p={},g=i.maxTextureSize,v={[Us]:li,[li]:Us,[Si]:Si},_=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:zR,fragmentShader:PR}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new va;E.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new hn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_y;let S=this.type;this.render=function(L,z,H){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(Ds),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const st=S!==Fa&&this.type===Fa,ft=S===Fa&&this.type!==Fa;for(let W=0,q=L.length;W<q;W++){const rt=L[W],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const xt=Z.getFrameExtents();if(l.multiply(xt),c.copy(Z.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/xt.x),l.x=c.x*xt.x,Z.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/xt.y),l.y=c.y*xt.y,Z.mapSize.y=c.y)),Z.map===null||st===!0||ft===!0){const Nt=this.type!==Fa?{minFilter:Mi,magFilter:Mi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new xr(l.x,l.y,Nt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Nt=0;Nt<St;Nt++){const ae=Z.getViewport(Nt);h.set(c.x*ae.x,c.y*ae.y,c.x*ae.z,c.y*ae.w),Q.viewport(h),Z.updateMatrices(rt,Nt),s=Z.getFrustum(),T(z,H,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===Fa&&P(Z,H),Z.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(D,w,B)};function P(L,z){const H=e.update(b);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new xr(l.x,l.y)),_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(z,null,H,_,b,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(z,null,H,y,b,null)}function O(L,z,H,D){let w=null;const B=H.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)w=B;else if(w=H.isPointLight===!0?m:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Q=w.uuid,st=z.uuid;let ft=p[Q];ft===void 0&&(ft={},p[Q]=ft);let W=ft[st];W===void 0&&(W=w.clone(),ft[st]=W,z.addEventListener("dispose",C)),w=W}if(w.visible=z.visible,w.wireframe=z.wireframe,D===Fa?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:v[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=o.properties.get(w);Q.light=H}return w}function T(L,z,H,D,w){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Fa)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld);const st=e.update(L),ft=L.material;if(Array.isArray(ft)){const W=st.groups;for(let q=0,rt=W.length;q<rt;q++){const Z=W[q],xt=ft[Z.materialIndex];if(xt&&xt.visible){const St=O(L,xt,D,w);L.onBeforeShadow(o,L,z,H,st,St,Z),o.renderBufferDirect(H,null,st,St,L,Z),L.onAfterShadow(o,L,z,H,st,St,Z)}}}else if(ft.visible){const W=O(L,ft,D,w);L.onBeforeShadow(o,L,z,H,st,W,null),o.renderBufferDirect(H,null,st,W,L,null),L.onAfterShadow(o,L,z,H,st,W,null)}}const Q=L.children;for(let st=0,ft=Q.length;st<ft;st++)T(Q[st],z,H,D,w)}function C(L){L.target.removeEventListener("dispose",C);for(const H in p){const D=p[H],w=L.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const BR={[Ap]:wp,[Rp]:Np,[Cp]:Up,[Do]:Dp,[wp]:Ap,[Np]:Rp,[Up]:Cp,[Dp]:Do};function FR(o,e){function i(){let j=!1;const Rt=new Je;let Lt=null;const Xt=new Je(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!j&&(o.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){j=Et},setClear:function(Et,yt,Zt,fe,qe){qe===!0&&(Et*=fe,yt*=fe,Zt*=fe),Rt.set(Et,yt,Zt,fe),Xt.equals(Rt)===!1&&(o.clearColor(Et,yt,Zt,fe),Xt.copy(Rt))},reset:function(){j=!1,Lt=null,Xt.set(-1,0,0,0)}}}function s(){let j=!1,Rt=!1,Lt=null,Xt=null,Et=null;return{setReversed:function(yt){if(Rt!==yt){const Zt=e.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=yt;const fe=Et;Et=null,this.setClear(fe)}},getReversed:function(){return Rt},setTest:function(yt){yt?ct(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(yt){Lt!==yt&&!j&&(o.depthMask(yt),Lt=yt)},setFunc:function(yt){if(Rt&&(yt=BR[yt]),Xt!==yt){switch(yt){case Ap:o.depthFunc(o.NEVER);break;case wp:o.depthFunc(o.ALWAYS);break;case Rp:o.depthFunc(o.LESS);break;case Do:o.depthFunc(o.LEQUAL);break;case Cp:o.depthFunc(o.EQUAL);break;case Dp:o.depthFunc(o.GEQUAL);break;case Np:o.depthFunc(o.GREATER);break;case Up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Xt=yt}},setLocked:function(yt){j=yt},setClear:function(yt){Et!==yt&&(Rt&&(yt=1-yt),o.clearDepth(yt),Et=yt)},reset:function(){j=!1,Lt=null,Xt=null,Et=null,Rt=!1}}}function l(){let j=!1,Rt=null,Lt=null,Xt=null,Et=null,yt=null,Zt=null,fe=null,qe=null;return{setTest:function(Ae){j||(Ae?ct(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){Rt!==Ae&&!j&&(o.stencilMask(Ae),Rt=Ae)},setFunc:function(Ae,on,Mn){(Lt!==Ae||Xt!==on||Et!==Mn)&&(o.stencilFunc(Ae,on,Mn),Lt=Ae,Xt=on,Et=Mn)},setOp:function(Ae,on,Mn){(yt!==Ae||Zt!==on||fe!==Mn)&&(o.stencilOp(Ae,on,Mn),yt=Ae,Zt=on,fe=Mn)},setLocked:function(Ae){j=Ae},setClear:function(Ae){qe!==Ae&&(o.clearStencil(Ae),qe=Ae)},reset:function(){j=!1,Rt=null,Lt=null,Xt=null,Et=null,yt=null,Zt=null,fe=null,qe=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let g={},v={},_=new WeakMap,y=[],E=null,b=!1,M=null,S=null,P=null,O=null,T=null,C=null,L=null,z=new he(0,0,0),H=0,D=!1,w=null,B=null,Q=null,st=null,ft=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,rt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=rt>=2);let xt=null,St={};const Nt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),Me=new Je().fromArray(Nt),G=new Je().fromArray(ae);function dt(j,Rt,Lt,Xt){const Et=new Uint8Array(4),yt=o.createTexture();o.bindTexture(j,yt),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Lt;Zt++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,Xt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return yt}const nt={};nt[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),nt[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),nt[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(Do),$t(!1),Pt(sx),ct(o.CULL_FACE),je(Ds);function ct(j){g[j]!==!0&&(o.enable(j),g[j]=!0)}function Tt(j){g[j]!==!1&&(o.disable(j),g[j]=!1)}function zt(j,Rt){return v[j]!==Rt?(o.bindFramebuffer(j,Rt),v[j]=Rt,j===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),j===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ct(j,Rt){let Lt=y,Xt=!1;if(j){Lt=_.get(Rt),Lt===void 0&&(Lt=[],_.set(Rt,Lt));const Et=j.textures;if(Lt.length!==Et.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Zt=Et.length;yt<Zt;yt++)Lt[yt]=o.COLOR_ATTACHMENT0+yt;Lt.length=Et.length,Xt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,Xt=!0);Xt&&o.drawBuffers(Lt)}function bt(j){return E!==j?(o.useProgram(j),E=j,!0):!1}const Yt={[dr]:o.FUNC_ADD,[NE]:o.FUNC_SUBTRACT,[UE]:o.FUNC_REVERSE_SUBTRACT};Yt[LE]=o.MIN,Yt[OE]=o.MAX;const V={[zE]:o.ZERO,[yy]:o.ONE,[PE]:o.SRC_COLOR,[Ju]:o.SRC_ALPHA,[GE]:o.SRC_ALPHA_SATURATE,[HE]:o.DST_COLOR,[BE]:o.DST_ALPHA,[IE]:o.ONE_MINUS_SRC_COLOR,[kl]:o.ONE_MINUS_SRC_ALPHA,[VE]:o.ONE_MINUS_DST_COLOR,[FE]:o.ONE_MINUS_DST_ALPHA,[kE]:o.CONSTANT_COLOR,[XE]:o.ONE_MINUS_CONSTANT_COLOR,[jE]:o.CONSTANT_ALPHA,[qE]:o.ONE_MINUS_CONSTANT_ALPHA};function je(j,Rt,Lt,Xt,Et,yt,Zt,fe,qe,Ae){if(j===Ds){b===!0&&(Tt(o.BLEND),b=!1);return}if(b===!1&&(ct(o.BLEND),b=!0),j!==xy){if(j!==M||Ae!==D){if((S!==dr||T!==dr)&&(o.blendEquation(o.FUNC_ADD),S=dr,T=dr),Ae)switch(j){case Ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rx:o.blendFunc(o.ONE,o.ONE);break;case ox:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case lx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case ox:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}P=null,O=null,C=null,L=null,z.set(0,0,0),H=0,M=j,D=Ae}return}Et=Et||Rt,yt=yt||Lt,Zt=Zt||Xt,(Rt!==S||Et!==T)&&(o.blendEquationSeparate(Yt[Rt],Yt[Et]),S=Rt,T=Et),(Lt!==P||Xt!==O||yt!==C||Zt!==L)&&(o.blendFuncSeparate(V[Lt],V[Xt],V[yt],V[Zt]),P=Lt,O=Xt,C=yt,L=Zt),(fe.equals(z)===!1||qe!==H)&&(o.blendColor(fe.r,fe.g,fe.b,qe),z.copy(fe),H=qe),M=j,D=!1}function le(j,Rt){j.side===Si?Tt(o.CULL_FACE):ct(o.CULL_FACE);let Lt=j.side===li;Rt&&(Lt=!Lt),$t(Lt),j.blending===Ro&&j.transparent===!1?je(Ds):je(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),h.setFunc(j.depthFunc),h.setTest(j.depthTest),h.setMask(j.depthWrite),c.setMask(j.colorWrite);const Xt=j.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Gt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(j){w!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),w=j)}function Pt(j){j!==RE?(ct(o.CULL_FACE),j!==B&&(j===sx?o.cullFace(o.BACK):j===CE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),B=j}function re(j){j!==Q&&(q&&o.lineWidth(j),Q=j)}function Gt(j,Rt,Lt){j?(ct(o.POLYGON_OFFSET_FILL),(st!==Rt||ft!==Lt)&&(o.polygonOffset(Rt,Lt),st=Rt,ft=Lt)):Tt(o.POLYGON_OFFSET_FILL)}function ce(j){j?ct(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function Ke(j){j===void 0&&(j=o.TEXTURE0+W-1),xt!==j&&(o.activeTexture(j),xt=j)}function $e(j,Rt,Lt){Lt===void 0&&(xt===null?Lt=o.TEXTURE0+W-1:Lt=xt);let Xt=St[Lt];Xt===void 0&&(Xt={type:void 0,texture:void 0},St[Lt]=Xt),(Xt.type!==j||Xt.texture!==Rt)&&(xt!==Lt&&(o.activeTexture(Lt),xt=Lt),o.bindTexture(j,Rt||nt[j]),Xt.type=j,Xt.texture=Rt)}function I(){const j=St[xt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function R(){try{o.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function vt(){try{o.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(){try{o.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Kt(){try{o.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Jt(){try{o.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function wt(){try{o.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function It(j){Me.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Me.copy(j))}function se(j){G.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),G.copy(j))}function Qt(j,Rt){let Lt=p.get(Rt);Lt===void 0&&(Lt=new WeakMap,p.set(Rt,Lt));let Xt=Lt.get(j);Xt===void 0&&(Xt=o.getUniformBlockIndex(Rt,j.name),Lt.set(j,Xt))}function Bt(j,Rt){const Xt=p.get(Rt).get(j);m.get(Rt)!==Xt&&(o.uniformBlockBinding(Rt,Xt,j.__bindingPointIndex),m.set(Rt,Xt))}function de(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},xt=null,St={},v={},_=new WeakMap,y=[],E=null,b=!1,M=null,S=null,P=null,O=null,T=null,C=null,L=null,z=new he(0,0,0),H=0,D=!1,w=null,B=null,Q=null,st=null,ft=null,Me.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ct,disable:Tt,bindFramebuffer:zt,drawBuffers:Ct,useProgram:bt,setBlending:je,setMaterial:le,setFlipSided:$t,setCullFace:Pt,setLineWidth:re,setPolygonOffset:Gt,setScissorTest:ce,activeTexture:Ke,bindTexture:$e,unbindTexture:I,compressedTexImage2D:R,compressedTexImage3D:ot,texImage2D:Jt,texImage3D:wt,updateUBOMapping:Qt,uniformBlockBinding:Bt,texStorage2D:Dt,texStorage3D:Kt,texSubImage2D:vt,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:jt,scissor:It,viewport:se,reset:de}}function HR(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new xe,g=new WeakMap;let v;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,R){return y?new OffscreenCanvas(I,R):af("canvas")}function b(I,R,ot){let vt=1;const Mt=$e(I);if((Mt.width>ot||Mt.height>ot)&&(vt=ot/Math.max(Mt.width,Mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pt=Math.floor(vt*Mt.width),jt=Math.floor(vt*Mt.height);v===void 0&&(v=E(pt,jt));const Dt=R?E(pt,jt):v;return Dt.width=pt,Dt.height=jt,Dt.getContext("2d").drawImage(I,0,0,pt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+jt+")."),Dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),I;return I}function M(I){return I.generateMipmaps}function S(I){o.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,R,ot,vt,Mt=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt=R;if(R===o.RED&&(ot===o.FLOAT&&(pt=o.R32F),ot===o.HALF_FLOAT&&(pt=o.R16F),ot===o.UNSIGNED_BYTE&&(pt=o.R8)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.R8UI),ot===o.UNSIGNED_SHORT&&(pt=o.R16UI),ot===o.UNSIGNED_INT&&(pt=o.R32UI),ot===o.BYTE&&(pt=o.R8I),ot===o.SHORT&&(pt=o.R16I),ot===o.INT&&(pt=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(pt=o.RG32F),ot===o.HALF_FLOAT&&(pt=o.RG16F),ot===o.UNSIGNED_BYTE&&(pt=o.RG8)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RG16UI),ot===o.UNSIGNED_INT&&(pt=o.RG32UI),ot===o.BYTE&&(pt=o.RG8I),ot===o.SHORT&&(pt=o.RG16I),ot===o.INT&&(pt=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),ot===o.UNSIGNED_INT&&(pt=o.RGB32UI),ot===o.BYTE&&(pt=o.RGB8I),ot===o.SHORT&&(pt=o.RGB16I),ot===o.INT&&(pt=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(pt=o.RGBA32UI),ot===o.BYTE&&(pt=o.RGBA8I),ot===o.SHORT&&(pt=o.RGBA16I),ot===o.INT&&(pt=o.RGBA32I)),R===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),R===o.RGBA){const jt=Mt?tf:Pe.getTransfer(vt);ot===o.FLOAT&&(pt=o.RGBA32F),ot===o.HALF_FLOAT&&(pt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(pt=jt===Ye?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function T(I,R){let ot;return I?R===null||R===_r||R===jl?ot=o.DEPTH24_STENCIL8:R===Xa?ot=o.DEPTH32F_STENCIL8:R===Xl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===_r||R===jl?ot=o.DEPTH_COMPONENT24:R===Xa?ot=o.DEPTH_COMPONENT32F:R===Xl&&(ot=o.DEPTH_COMPONENT16),ot}function C(I,R){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mi&&I.minFilter!==zi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function L(I){const R=I.target;R.removeEventListener("dispose",L),H(R),R.isVideoTexture&&g.delete(R)}function z(I){const R=I.target;R.removeEventListener("dispose",z),w(R)}function H(I){const R=s.get(I);if(R.__webglInit===void 0)return;const ot=I.source,vt=_.get(ot);if(vt){const Mt=vt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&D(I),Object.keys(vt).length===0&&_.delete(ot)}s.remove(I)}function D(I){const R=s.get(I);o.deleteTexture(R.__webglTexture);const ot=I.source,vt=_.get(ot);delete vt[R.__cacheKey],h.memory.textures--}function w(I){const R=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let Mt=0;Mt<R.__webglFramebuffer[vt].length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[vt][Mt]);else o.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)o.deleteFramebuffer(R.__webglFramebuffer[vt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=I.textures;for(let vt=0,Mt=ot.length;vt<Mt;vt++){const pt=s.get(ot[vt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(ot[vt])}s.remove(I)}let B=0;function Q(){B=0}function st(){const I=B;return I>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),B+=1,I}function ft(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function W(I,R){const ot=s.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ot.__version!==I.version){const vt=I.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(ot,I,R);return}}else I.isExternalTexture&&(ot.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function q(I,R){const ot=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){nt(ot,I,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function rt(I,R){const ot=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){nt(ot,I,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function Z(I,R){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){ct(ot,I,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const xt={[zp]:o.REPEAT,[ka]:o.CLAMP_TO_EDGE,[$u]:o.MIRRORED_REPEAT},St={[Mi]:o.NEAREST,[nT]:o.NEAREST_MIPMAP_NEAREST,[Tu]:o.NEAREST_MIPMAP_LINEAR,[zi]:o.LINEAR,[qd]:o.LINEAR_MIPMAP_NEAREST,[ua]:o.LINEAR_MIPMAP_LINEAR},Nt={[lT]:o.NEVER,[pT]:o.ALWAYS,[cT]:o.LESS,[Ny]:o.LEQUAL,[uT]:o.EQUAL,[dT]:o.GEQUAL,[fT]:o.GREATER,[hT]:o.NOTEQUAL};function ae(I,R){if(R.type===Xa&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===zi||R.magFilter===qd||R.magFilter===Tu||R.magFilter===ua||R.minFilter===zi||R.minFilter===qd||R.minFilter===Tu||R.minFilter===ua)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,xt[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Nt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Mi||R.minFilter!==Tu&&R.minFilter!==ua||R.type===Xa&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Me(I,R){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",L));const vt=R.source;let Mt=_.get(vt);Mt===void 0&&(Mt={},_.set(vt,Mt));const pt=ft(R);if(pt!==I.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Mt[pt].usedTimes++;const jt=Mt[I.__cacheKey];jt!==void 0&&(Mt[I.__cacheKey].usedTimes--,jt.usedTimes===0&&D(R)),I.__cacheKey=pt,I.__webglTexture=Mt[pt].texture}return ot}function G(I,R,ot){return Math.floor(Math.floor(I/ot)/R)}function dt(I,R,ot,vt){const pt=I.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ot,vt,R.data);else{pt.sort((wt,It)=>wt.start-It.start);let jt=0;for(let wt=1;wt<pt.length;wt++){const It=pt[jt],se=pt[wt],Qt=It.start+It.count,Bt=G(se.start,R.width,4),de=G(It.start,R.width,4);se.start<=Qt+1&&Bt===de&&G(se.start+se.count-1,R.width,4)===Bt?It.count=Math.max(It.count,se.start+se.count-It.start):(++jt,pt[jt]=se)}pt.length=jt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let wt=0,It=pt.length;wt<It;wt++){const se=pt[wt],Qt=Math.floor(se.start/4),Bt=Math.ceil(se.count/4),de=Qt%R.width,j=Math.floor(Qt/R.width),Rt=Bt,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,de),o.pixelStorei(o.UNPACK_SKIP_ROWS,j),i.texSubImage2D(o.TEXTURE_2D,0,de,j,Rt,Lt,ot,vt,R.data)}I.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function nt(I,R,ot){let vt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=o.TEXTURE_3D);const Mt=Me(I,R),pt=R.source;i.bindTexture(vt,I.__webglTexture,o.TEXTURE0+ot);const jt=s.get(pt);if(pt.version!==jt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+ot);const Dt=Pe.getPrimaries(Pe.workingColorSpace),Kt=R.colorSpace===Ga?null:Pe.getPrimaries(R.colorSpace),Jt=R.colorSpace===Ga||Dt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let wt=b(R.image,!1,l.maxTextureSize);wt=Ke(R,wt);const It=c.convert(R.format,R.colorSpace),se=c.convert(R.type);let Qt=O(R.internalFormat,It,se,R.colorSpace,R.isVideoTexture);ae(vt,R);let Bt;const de=R.mipmaps,j=R.isVideoTexture!==!0,Rt=jt.__version===void 0||Mt===!0,Lt=pt.dataReady,Xt=C(R,wt);if(R.isDepthTexture)Qt=T(R.format===Wl,R.type),Rt&&(j?i.texStorage2D(o.TEXTURE_2D,1,Qt,wt.width,wt.height):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,null));else if(R.isDataTexture)if(de.length>0){j&&Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],j?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data);R.generateMipmaps=!1}else j?(Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,wt.width,wt.height),Lt&&dt(R,wt,It,se)):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,wt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){j&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Qt,de[0].width,de[0].height,wt.depth);for(let Et=0,yt=de.length;Et<yt;Et++)if(Bt=de[Et],R.format!==Pi)if(It!==null)if(j){if(Lt)if(R.layerUpdates.size>0){const Zt=Ux(Bt.width,Bt.height,R.format,R.type);for(const fe of R.layerUpdates){const qe=Bt.data.subarray(fe*Zt/Bt.data.BYTES_PER_ELEMENT,(fe+1)*Zt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,fe,Bt.width,Bt.height,1,It,qe)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,se,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,It,se,Bt.data)}else{j&&Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],R.format!==Pi?It!==null?j?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data)}else if(R.isDataArrayTexture)if(j){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Qt,wt.width,wt.height,wt.depth),Lt)if(R.layerUpdates.size>0){const Et=Ux(wt.width,wt.height,R.format,R.type);for(const yt of R.layerUpdates){const Zt=wt.data.subarray(yt*Et/wt.data.BYTES_PER_ELEMENT,(yt+1)*Et/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,It,se,Zt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isData3DTexture)j?(Rt&&i.texStorage3D(o.TEXTURE_3D,Xt,Qt,wt.width,wt.height,wt.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isFramebufferTexture){if(Rt)if(j)i.texStorage2D(o.TEXTURE_2D,Xt,Qt,wt.width,wt.height);else{let Et=wt.width,yt=wt.height;for(let Zt=0;Zt<Xt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,Et,yt,0,It,se,null),Et>>=1,yt>>=1}}else if(de.length>0){if(j&&Rt){const Et=$e(de[0]);i.texStorage2D(o.TEXTURE_2D,Xt,Qt,Et.width,Et.height)}for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],j?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,It,se,Bt):i.texImage2D(o.TEXTURE_2D,Et,Qt,It,se,Bt);R.generateMipmaps=!1}else if(j){if(Rt){const Et=$e(wt);i.texStorage2D(o.TEXTURE_2D,Xt,Qt,Et.width,Et.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,se,wt)}else i.texImage2D(o.TEXTURE_2D,0,Qt,It,se,wt);M(R)&&S(vt),jt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ct(I,R,ot){if(R.image.length!==6)return;const vt=Me(I,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ot);const pt=s.get(Mt);if(Mt.version!==pt.__version||vt===!0){i.activeTexture(o.TEXTURE0+ot);const jt=Pe.getPrimaries(Pe.workingColorSpace),Dt=R.colorSpace===Ga?null:Pe.getPrimaries(R.colorSpace),Kt=R.colorSpace===Ga||jt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=R.isCompressedTexture||R.image[0].isCompressedTexture,wt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!Jt&&!wt?It[yt]=b(R.image[yt],!0,l.maxCubemapSize):It[yt]=wt?R.image[yt].image:R.image[yt],It[yt]=Ke(R,It[yt]);const se=It[0],Qt=c.convert(R.format,R.colorSpace),Bt=c.convert(R.type),de=O(R.internalFormat,Qt,Bt,R.colorSpace),j=R.isVideoTexture!==!0,Rt=pt.__version===void 0||vt===!0,Lt=Mt.dataReady;let Xt=C(R,se);ae(o.TEXTURE_CUBE_MAP,R);let Et;if(Jt){j&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,de,se.width,se.height);for(let yt=0;yt<6;yt++){Et=It[yt].mipmaps;for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];R.format!==Pi?Qt!==null?j?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,Bt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,Qt,Bt,fe.data)}}}else{if(Et=R.mipmaps,j&&Rt){Et.length>0&&Xt++;const yt=$e(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){j?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,Qt,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,It[yt].width,It[yt].height,0,Qt,Bt,It[yt].data);for(let Zt=0;Zt<Et.length;Zt++){const qe=Et[Zt].image[yt].image;j?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,qe.width,qe.height,Qt,Bt,qe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,qe.width,qe.height,0,Qt,Bt,qe.data)}}else{j?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Qt,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Qt,Bt,It[yt]);for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];j?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Qt,Bt,fe.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,Qt,Bt,fe.image[yt])}}}M(R)&&S(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Tt(I,R,ot,vt,Mt,pt){const jt=c.convert(ot.format,ot.colorSpace),Dt=c.convert(ot.type),Kt=O(ot.internalFormat,jt,Dt,ot.colorSpace),Jt=s.get(R),wt=s.get(ot);if(wt.__renderTarget=R,!Jt.__hasExternalTextures){const It=Math.max(1,R.width>>pt),se=Math.max(1,R.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Kt,It,se,R.depth,0,jt,Dt,null):i.texImage2D(Mt,pt,Kt,It,se,0,jt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,0,re(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(I,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const vt=R.depthTexture,Mt=vt&&vt.isDepthTexture?vt.type:null,pt=T(R.stencilBuffer,Mt),jt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=re(R);Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,I)}else{const vt=R.textures;for(let Mt=0;Mt<vt.length;Mt++){const pt=vt[Mt],jt=c.convert(pt.format,pt.colorSpace),Dt=c.convert(pt.type),Kt=O(pt.internalFormat,jt,Dt,pt.colorSpace),Jt=re(R);ot&&Gt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,R.width,R.height):Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(R.depthTexture);vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);const Mt=vt.__webglTexture,pt=re(R);if(R.depthTexture.format===ql)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Wl)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function bt(I){const R=s.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const vt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",Mt)};vt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=vt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const vt=I.texture.mipmaps;vt&&vt.length>0?Ct(R.__webglFramebuffer[0],I):Ct(R.__webglFramebuffer,I)}else if(ot){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=o.createRenderbuffer(),zt(R.__webglDepthbuffer[vt],I,!1);else{const Mt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const vt=I.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),zt(R.__webglDepthbuffer,I,!1);else{const Mt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Yt(I,R,ot){const vt=s.get(I);R!==void 0&&Tt(vt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&bt(I)}function V(I){const R=I.texture,ot=s.get(I),vt=s.get(R);I.addEventListener("dispose",z);const Mt=I.textures,pt=I.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=R.version,h.memory.textures++),pt){ot.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Dt]=[];for(let Kt=0;Kt<R.mipmaps.length;Kt++)ot.__webglFramebuffer[Dt][Kt]=o.createFramebuffer()}else ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=s.get(Mt[Dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(I.samples>0&&Gt(I)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Kt=Mt[Dt];ot.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt]);const Jt=c.convert(Kt.format,Kt.colorSpace),wt=c.convert(Kt.type),It=O(Kt.internalFormat,Jt,wt,Kt.colorSpace,I.isXRRenderTarget===!0),se=re(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,se,It,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Dt][Kt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Kt);else Tt(ot.__webglFramebuffer[Dt],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(R)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=Mt[Dt],wt=s.get(Jt);let It=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,wt.__webglTexture),ae(It,Jt),Tt(ot.__webglFramebuffer,I,Jt,o.COLOR_ATTACHMENT0+Dt,It,0),M(Jt)&&S(It)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Dt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,vt.__webglTexture),ae(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Kt],I,R,o.COLOR_ATTACHMENT0,Dt,Kt);else Tt(ot.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,Dt,0);M(R)&&S(Dt),i.unbindTexture()}I.depthBuffer&&bt(I)}function je(I){const R=I.textures;for(let ot=0,vt=R.length;ot<vt;ot++){const Mt=R[ot];if(M(Mt)){const pt=P(I),jt=s.get(Mt).__webglTexture;i.bindTexture(pt,jt),S(pt),i.unbindTexture()}}}const le=[],$t=[];function Pt(I){if(I.samples>0){if(Gt(I)===!1){const R=I.textures,ot=I.width,vt=I.height;let Mt=o.COLOR_BUFFER_BIT;const pt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(I),Dt=R.length>1;if(Dt)for(let Jt=0;Jt<R.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Kt=I.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Jt=0;Jt<R.length;Jt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,Mt,o.NEAREST),m===!0&&(le.length=0,$t.length=0,le.push(o.COLOR_ATTACHMENT0+Jt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(le.push(pt),$t.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Jt=0;Jt<R.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,wt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&m){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function re(I){return Math.min(l.maxSamples,I.samples)}function Gt(I){const R=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ce(I){const R=h.render.frame;g.get(I)!==R&&(g.set(I,R),I.update())}function Ke(I,R){const ot=I.colorSpace,vt=I.format,Mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==Lo&&ot!==Ga&&(Pe.getTransfer(ot)===Ye?(vt!==Pi||Mt!==ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=Q,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=Yt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Gt}function VR(o,e){function i(s,l=Ga){let c;const h=Pe.getTransfer(l);if(s===ma)return o.UNSIGNED_BYTE;if(s===ym)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Sm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===by)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Ay)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Ey)return o.BYTE;if(s===Ty)return o.SHORT;if(s===Xl)return o.UNSIGNED_SHORT;if(s===xm)return o.INT;if(s===_r)return o.UNSIGNED_INT;if(s===Xa)return o.FLOAT;if(s===Kl)return o.HALF_FLOAT;if(s===wy)return o.ALPHA;if(s===Ry)return o.RGB;if(s===Pi)return o.RGBA;if(s===ql)return o.DEPTH_COMPONENT;if(s===Wl)return o.DEPTH_STENCIL;if(s===Cy)return o.RED;if(s===Mm)return o.RED_INTEGER;if(s===Dy)return o.RG;if(s===Em)return o.RG_INTEGER;if(s===Tm)return o.RGBA_INTEGER;if(s===Wu||s===Yu||s===Zu||s===Ku)if(h===Ye)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Wu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Yu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Zu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ku)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Wu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Yu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Zu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ku)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Pp||s===Ip||s===Bp||s===Fp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Pp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ip)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Bp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Fp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Hp||s===Vp||s===Gp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Hp||s===Vp)return h===Ye?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Gp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===kp||s===Xp||s===jp||s===qp||s===Wp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm||s===em||s===nm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Xp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Wp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Yp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Zp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===$p)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===tm)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===em)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===nm)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===im||s===am||s===sm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===im)return h===Ye?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===am)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===sm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===rm||s===om||s===lm||s===cm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===rm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===om)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===lm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===jl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const GR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kR=`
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

}`;class XR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Xy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Wn({vertexShader:GR,fragmentShader:kR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new hn(new Bi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jR extends zo{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,g=null,v=null,_=null,y=null,E=null;const b=typeof XRWebGLBinding<"u",M=new XR,S={},P=i.getContextAttributes();let O=null,T=null;const C=[],L=[],z=new xe;let H=null;const D=new yi;D.viewport=new Je;const w=new yi;w.viewport=new Je;const B=[D,w],Q=new fb;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=C[nt];return ct===void 0&&(ct=new dp,C[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=C[nt];return ct===void 0&&(ct=new dp,C[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=C[nt];return ct===void 0&&(ct=new dp,C[nt]=ct),ct.getHandSpace()};function W(nt){const ct=L.indexOf(nt.inputSource);if(ct===-1)return;const Tt=C[ct];Tt!==void 0&&(Tt.update(nt.inputSource,nt.frame,p||h),Tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<C.length;nt++){const ct=L[nt];ct!==null&&(L[nt]=null,C[nt].disconnect(ct))}st=null,ft=null,M.reset();for(const nt in S)delete S[nt];e.setRenderTarget(O),y=null,_=null,v=null,l=null,T=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(H),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){c=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){d=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(nt){if(l=nt,l!==null){if(O=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",q),l.addEventListener("inputsourceschange",rt),P.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(z),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,Ct=null;P.depth&&(Ct=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=P.stencil?Wl:ql,zt=P.stencil?jl:_r);const bt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:c};v=this.getBinding(),_=v.createProjectionLayer(bt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new xr(_.textureWidth,_.textureHeight,{format:Pi,type:ma,depthTexture:new ky(_.textureWidth,_.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Tt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),T=new xr(y.framebufferWidth,y.framebufferHeight,{format:Pi,type:ma,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function rt(nt){for(let ct=0;ct<nt.removed.length;ct++){const Tt=nt.removed[ct],zt=L.indexOf(Tt);zt>=0&&(L[zt]=null,C[zt].disconnect(Tt))}for(let ct=0;ct<nt.added.length;ct++){const Tt=nt.added[ct];let zt=L.indexOf(Tt);if(zt===-1){for(let bt=0;bt<C.length;bt++)if(bt>=L.length){L.push(Tt),zt=bt;break}else if(L[bt]===null){L[bt]=Tt,zt=bt;break}if(zt===-1)break}const Ct=C[zt];Ct&&Ct.connect(Tt)}}const Z=new at,xt=new at;function St(nt,ct,Tt){Z.setFromMatrixPosition(ct.matrixWorld),xt.setFromMatrixPosition(Tt.matrixWorld);const zt=Z.distanceTo(xt),Ct=ct.projectionMatrix.elements,bt=Tt.projectionMatrix.elements,Yt=Ct[14]/(Ct[10]-1),V=Ct[14]/(Ct[10]+1),je=(Ct[9]+1)/Ct[5],le=(Ct[9]-1)/Ct[5],$t=(Ct[8]-1)/Ct[0],Pt=(bt[8]+1)/bt[0],re=Yt*$t,Gt=Yt*Pt,ce=zt/(-$t+Pt),Ke=ce*-$t;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ke),nt.translateZ(ce),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ct[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const $e=Yt+ce,I=V+ce,R=re-Ke,ot=Gt+(zt-Ke),vt=je*V/I*$e,Mt=le*V/I*$e;nt.projectionMatrix.makePerspective(R,ot,vt,Mt,$e,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Nt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(l===null)return;let ct=nt.near,Tt=nt.far;M.texture!==null&&(M.depthNear>0&&(ct=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),Q.near=w.near=D.near=ct,Q.far=w.far=D.far=Tt,(st!==Q.near||ft!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),st=Q.near,ft=Q.far),Q.layers.mask=nt.layers.mask|6,D.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const zt=nt.parent,Ct=Q.cameras;Nt(Q,zt);for(let bt=0;bt<Ct.length;bt++)Nt(Ct[bt],zt);Ct.length===2?St(Q,D,w):Q.projectionMatrix.copy(D.projectionMatrix),ae(nt,Q,zt)};function ae(nt,ct,Tt){Tt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(Tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Yl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(nt){m=nt,_!==null&&(_.fixedFoveation=nt),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=nt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function(nt){return S[nt]};let Me=null;function G(nt,ct){if(g=ct.getViewerPose(p||h),E=ct,g!==null){const Tt=g.views;y!==null&&(e.setRenderTargetFramebuffer(T,y.framebuffer),e.setRenderTarget(T));let zt=!1;Tt.length!==Q.cameras.length&&(Q.cameras.length=0,zt=!0);for(let V=0;V<Tt.length;V++){const je=Tt[V];let le=null;if(y!==null)le=y.getViewport(je);else{const Pt=v.getViewSubImage(_,je);le=Pt.viewport,V===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(T))}let $t=B[V];$t===void 0&&($t=new yi,$t.layers.enable(V),$t.viewport=new Je,B[V]=$t),$t.matrix.fromArray(je.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(je.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(le.x,le.y,le.width,le.height),V===0&&(Q.matrix.copy($t.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),zt===!0&&Q.cameras.push($t)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&b){v=s.getBinding();const V=v.getDepthInformation(Tt[0]);V&&V.isValid&&V.texture&&M.init(V,l.renderState)}if(Ct&&Ct.includes("camera-access")&&b){e.state.unbindTexture(),v=s.getBinding();for(let V=0;V<Tt.length;V++){const je=Tt[V].camera;if(je){let le=S[je];le||(le=new Xy,S[je]=le);const $t=v.getCameraImage(je);le.sourceTexture=$t}}}}for(let Tt=0;Tt<C.length;Tt++){const zt=L[Tt],Ct=C[Tt];zt!==null&&Ct!==void 0&&Ct.update(zt,ct,p||h)}Me&&Me(nt,ct),ct.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ct}),E=null}const dt=new jy;dt.setAnimationLoop(G),this.setAnimationLoop=function(nt){Me=nt},this.dispose=function(){}}}const cr=new Wa,qR=new Sn;function WR(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,By(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,P,O,T){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),v(M,S)):S.isMeshPhongMaterial?(c(M,S),g(M,S)):S.isMeshStandardMaterial?(c(M,S),_(M,S),S.isMeshPhysicalMaterial&&y(M,S,T)):S.isMeshMatcapMaterial?(c(M,S),E(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),b(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?m(M,S,P,O):S.isSpriteMaterial?p(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===li&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===li&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const P=e.get(S),O=P.envMap,T=P.envMapRotation;O&&(M.envMap.value=O,cr.copy(T),cr.x*=-1,cr.y*=-1,cr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),M.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(cr)),M.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,P,O){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*P,M.scale.value=O*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function v(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,P){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===li&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function b(M,S){const P=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function YR(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(P,O){const T=O.program;s.uniformBlockBinding(P,T)}function p(P,O){let T=l[P.id];T===void 0&&(E(P),T=g(P),l[P.id]=T,P.addEventListener("dispose",M));const C=O.program;s.updateUBOMapping(P,C);const L=e.render.frame;c[P.id]!==L&&(_(P),c[P.id]=L)}function g(P){const O=v();P.__bindingPointIndex=O;const T=o.createBuffer(),C=P.__size,L=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,C,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,T),T}function v(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(P){const O=l[P.id],T=P.uniforms,C=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let L=0,z=T.length;L<z;L++){const H=Array.isArray(T[L])?T[L]:[T[L]];for(let D=0,w=H.length;D<w;D++){const B=H[D];if(y(B,L,D,C)===!0){const Q=B.__offset,st=Array.isArray(B.value)?B.value:[B.value];let ft=0;for(let W=0;W<st.length;W++){const q=st[W],rt=b(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Q+ft,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,ft),ft+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(P,O,T,C){const L=P.value,z=O+"_"+T;if(C[z]===void 0)return typeof L=="number"||typeof L=="boolean"?C[z]=L:C[z]=L.clone(),!0;{const H=C[z];if(typeof L=="number"||typeof L=="boolean"){if(H!==L)return C[z]=L,!0}else if(H.equals(L)===!1)return H.copy(L),!0}return!1}function E(P){const O=P.uniforms;let T=0;const C=16;for(let z=0,H=O.length;z<H;z++){const D=Array.isArray(O[z])?O[z]:[O[z]];for(let w=0,B=D.length;w<B;w++){const Q=D[w],st=Array.isArray(Q.value)?Q.value:[Q.value];for(let ft=0,W=st.length;ft<W;ft++){const q=st[ft],rt=b(q),Z=T%C,xt=Z%rt.boundary,St=Z+xt;T+=xt,St!==0&&C-St<rt.storage&&(T+=C-St),Q.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=T,T+=rt.storage}}}const L=T%C;return L>0&&(T+=C-L),P.__size=T,P.__cache={},this}function b(P){const O={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(O.boundary=4,O.storage=4):P.isVector2?(O.boundary=8,O.storage=8):P.isVector3||P.isColor?(O.boundary=16,O.storage=12):P.isVector4?(O.boundary=16,O.storage=16):P.isMatrix3?(O.boundary=48,O.storage=48):P.isMatrix4?(O.boundary=64,O.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),O}function M(P){const O=P.target;O.removeEventListener("dispose",M);const T=h.indexOf(O.__bindingPointIndex);h.splice(T,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function S(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},c={}}return{bind:m,update:p,dispose:S}}class ZR{constructor(e={}){const{canvas:i=NT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=h;const E=new Uint32Array(4),b=new Int32Array(4);let M=null,S=null;const P=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ja,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1;this._outputColorSpace=Fn;let L=0,z=0,H=null,D=-1,w=null;const B=new Je,Q=new Je;let st=null;const ft=new he(0);let W=0,q=i.width,rt=i.height,Z=1,xt=null,St=null;const Nt=new Je(0,0,q,rt),ae=new Je(0,0,q,rt);let Me=!1;const G=new Vy;let dt=!1,nt=!1;const ct=new Sn,Tt=new at,zt=new Je,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Yt(){return H===null?Z:1}let V=s;function je(U,$){return i.getContext(U,$)}try{const U={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${_m}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),V===null){const $="webgl2";if(V=je($,U),V===null)throw je($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let le,$t,Pt,re,Gt,ce,Ke,$e,I,R,ot,vt,Mt,pt,jt,Dt,Kt,Jt,wt,It,se,Qt,Bt,de;function j(){le=new sw(V),le.init(),Qt=new VR(V,le),$t=new J2(V,le,e,Qt),Pt=new FR(V,le),$t.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),re=new lw(V),Gt=new AR,ce=new HR(V,le,Pt,Gt,$t,Qt,re),Ke=new tw(T),$e=new aw(T),I=new pb(V),Bt=new K2(V,I),R=new rw(V,I,re,Bt),ot=new uw(V,R,I,re),wt=new cw(V,$t,ce),Dt=new $2(Gt),vt=new bR(T,Ke,$e,le,$t,Bt,Dt),Mt=new WR(T,Gt),pt=new RR,jt=new OR(le),Jt=new Z2(T,Ke,$e,Pt,ot,y,m),Kt=new IR(T,ot,$t),de=new YR(V,re,$t,Pt),It=new Q2(V,le,re),se=new ow(V,le,re),re.programs=vt.programs,T.capabilities=$t,T.extensions=le,T.properties=Gt,T.renderLists=pt,T.shadowMap=Kt,T.state=Pt,T.info=re}j();const Rt=new jR(T,V);this.xr=Rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const U=le.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=le.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(U){U!==void 0&&(Z=U,this.setSize(q,rt,!1))},this.getSize=function(U){return U.set(q,rt)},this.setSize=function(U,$,ut=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=U,rt=$,i.width=Math.floor(U*Z),i.height=Math.floor($*Z),ut===!0&&(i.style.width=U+"px",i.style.height=$+"px"),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(q*Z,rt*Z).floor()},this.setDrawingBufferSize=function(U,$,ut){q=U,rt=$,Z=ut,i.width=Math.floor(U*ut),i.height=Math.floor($*ut),this.setViewport(0,0,U,$)},this.getCurrentViewport=function(U){return U.copy(B)},this.getViewport=function(U){return U.copy(Nt)},this.setViewport=function(U,$,ut,ht){U.isVector4?Nt.set(U.x,U.y,U.z,U.w):Nt.set(U,$,ut,ht),Pt.viewport(B.copy(Nt).multiplyScalar(Z).round())},this.getScissor=function(U){return U.copy(ae)},this.setScissor=function(U,$,ut,ht){U.isVector4?ae.set(U.x,U.y,U.z,U.w):ae.set(U,$,ut,ht),Pt.scissor(Q.copy(ae).multiplyScalar(Z).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(U){Pt.setScissorTest(Me=U)},this.setOpaqueSort=function(U){xt=U},this.setTransparentSort=function(U){St=U},this.getClearColor=function(U){return U.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,ut=!0){let ht=0;if(U){let tt=!1;if(H!==null){const At=H.texture.format;tt=At===Tm||At===Em||At===Mm}if(tt){const At=H.texture.type,Ft=At===ma||At===_r||At===Xl||At===jl||At===ym||At===Sm,Vt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),qt=Vt.r,ie=Vt.g,ee=Vt.b;Ft?(E[0]=qt,E[1]=ie,E[2]=ee,E[3]=Ut,V.clearBufferuiv(V.COLOR,0,E)):(b[0]=qt,b[1]=ie,b[2]=ee,b[3]=Ut,V.clearBufferiv(V.COLOR,0,b))}else ht|=V.COLOR_BUFFER_BIT}$&&(ht|=V.DEPTH_BUFFER_BIT),ut&&(ht|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),Jt.dispose(),pt.dispose(),jt.dispose(),Gt.dispose(),Ke.dispose(),$e.dispose(),ot.dispose(),Bt.dispose(),de.dispose(),vt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Mn),Rt.removeEventListener("sessionend",Vn),ga.stop()};function Lt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const U=re.autoReset,$=Kt.enabled,ut=Kt.autoUpdate,ht=Kt.needsUpdate,tt=Kt.type;j(),re.autoReset=U,Kt.enabled=$,Kt.autoUpdate=ut,Kt.needsUpdate=ht,Kt.type=tt}function Et(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function yt(U){const $=U.target;$.removeEventListener("dispose",yt),Zt($)}function Zt(U){fe(U),Gt.remove(U)}function fe(U){const $=Gt.get(U).programs;$!==void 0&&($.forEach(function(ut){vt.releaseProgram(ut)}),U.isShaderMaterial&&vt.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,ut,ht,tt,At){$===null&&($=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=ec(U,$,ut,ht,tt);Pt.setMaterial(ht,Ft);let Ut=ut.index,qt=1;if(ht.wireframe===!0){if(Ut=R.getWireframeAttribute(ut),Ut===void 0)return;qt=2}const ie=ut.drawRange,ee=ut.attributes.position;let Ee=ie.start*qt,He=(ie.start+ie.count)*qt;At!==null&&(Ee=Math.max(Ee,At.start*qt),He=Math.min(He,(At.start+At.count)*qt)),Ut!==null?(Ee=Math.max(Ee,0),He=Math.min(He,Ut.count)):ee!=null&&(Ee=Math.max(Ee,0),He=Math.min(He,ee.count));const an=He-Ee;if(an<0||an===1/0)return;Bt.setup(tt,ht,Vt,ut,Ut);let Ie,Le=It;if(Ut!==null&&(Ie=I.get(Ut),Le=se,Le.setIndex(Ie)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*Yt()),Le.setMode(V.LINES)):Le.setMode(V.TRIANGLES);else if(tt.isLine){let ne=ht.linewidth;ne===void 0&&(ne=1),Pt.setLineWidth(ne*Yt()),tt.isLineSegments?Le.setMode(V.LINES):tt.isLineLoop?Le.setMode(V.LINE_LOOP):Le.setMode(V.LINE_STRIP)}else tt.isPoints?Le.setMode(V.POINTS):tt.isSprite&&Le.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Zl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Le.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ne=tt._multiDrawStarts,Be=tt._multiDrawCounts,ye=tt._multiDrawCount,En=Ut?I.get(Ut).bytesPerElement:1,ci=Gt.get(ht).currentProgram.getUniforms();for(let Oe=0;Oe<ye;Oe++)ci.setValue(V,"_gl_DrawID",Oe),Le.render(ne[Oe]/En,Be[Oe])}else if(tt.isInstancedMesh)Le.renderInstances(Ee,an,tt.count);else if(ut.isInstancedBufferGeometry){const ne=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Be=Math.min(ut.instanceCount,ne);Le.renderInstances(Ee,an,Be)}else Le.render(Ee,an)};function qe(U,$,ut){U.transparent===!0&&U.side===Si&&U.forceSinglePass===!1?(U.side=li,U.needsUpdate=!0,Ti(U,$,ut),U.side=Us,U.needsUpdate=!0,Ti(U,$,ut),U.side=Si):Ti(U,$,ut)}this.compile=function(U,$,ut=null){ut===null&&(ut=U),S=jt.get(ut),S.init($),O.push(S),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),U!==ut&&U.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights();const ht=new Set;return U.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const At=tt.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){const Vt=At[Ft];qe(Vt,ut,tt),ht.add(Vt)}else qe(At,ut,tt),ht.add(At)}),S=O.pop(),ht},this.compileAsync=function(U,$,ut=null){const ht=this.compile(U,$,ut);return new Promise(tt=>{function At(){if(ht.forEach(function(Ft){Gt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(U);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ae=null;function on(U){Ae&&Ae(U)}function Mn(){ga.stop()}function Vn(){ga.start()}const ga=new jy;ga.setAnimationLoop(on),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(U){Ae=U,Rt.setAnimationLoop(U),U===null?ga.stop():ga.start()},Rt.addEventListener("sessionstart",Mn),Rt.addEventListener("sessionend",Vn),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,$,H),S=jt.get(U,O.length),S.init($),O.push(S),ct.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G.setFromProjectionMatrix(ct,fa,$.reversedDepth),nt=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,nt),M=pt.get(U,P.length),M.init(),P.push(M),Rt.enabled===!0&&Rt.isPresenting===!0){const At=T.xr.getDepthSensingMesh();At!==null&&Bo(At,$,-1/0,T.sortObjects)}Bo(U,$,0,T.sortObjects),M.finish(),T.sortObjects===!0&&M.sort(xt,St),bt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,bt&&Jt.addToRenderList(M,U),this.info.render.frame++,dt===!0&&Dt.beginShadows();const ut=S.state.shadowsArray;Kt.render(ut,U,$),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(S.setupLights(),$.isArrayCamera){const At=$.cameras;if(tt.length>0)for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];Os(ht,tt,U,Ut)}bt&&Jt.render(U);for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];tc(M,U,Ut,Ut.viewport)}}else tt.length>0&&Os(ht,tt,U,$),bt&&Jt.render(U),tc(M,U,$);H!==null&&z===0&&(ce.updateMultisampleRenderTarget(H),ce.updateRenderTargetMipmap(H)),U.isScene===!0&&U.onAfterRender(T,U,$),Bt.resetDefaultState(),D=-1,w=null,O.pop(),O.length>0?(S=O[O.length-1],dt===!0&&Dt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,P.pop(),P.length>0?M=P[P.length-1]:M=null};function Bo(U,$,ut,ht){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)ut=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)S.pushLight(U),U.castShadow&&S.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||G.intersectsSprite(U)){ht&&zt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ct);const Ft=ot.update(U),Vt=U.material;Vt.visible&&M.push(U,Ft,Vt,ut,zt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||G.intersectsObject(U))){const Ft=ot.update(U),Vt=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),zt.copy(U.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),zt.copy(Ft.boundingSphere.center)),zt.applyMatrix4(U.matrixWorld).applyMatrix4(ct)),Array.isArray(Vt)){const Ut=Ft.groups;for(let qt=0,ie=Ut.length;qt<ie;qt++){const ee=Ut[qt],Ee=Vt[ee.materialIndex];Ee&&Ee.visible&&M.push(U,Ft,Ee,ut,zt.z,ee)}}else Vt.visible&&M.push(U,Ft,Vt,ut,zt.z,null)}}const At=U.children;for(let Ft=0,Vt=At.length;Ft<Vt;Ft++)Bo(At[Ft],$,ut,ht)}function tc(U,$,ut,ht){const tt=U.opaque,At=U.transmissive,Ft=U.transparent;S.setupLightsView(ut),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ut),ht&&Pt.viewport(B.copy(ht)),tt.length>0&&_a(tt,$,ut),At.length>0&&_a(At,$,ut),Ft.length>0&&_a(Ft,$,ut),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Os(U,$,ut,ht){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ht.id]===void 0&&(S.state.transmissionRenderTarget[ht.id]=new xr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Kl:ma,minFilter:ua,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const At=S.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||B;At.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);const Vt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),qt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(ft),W=T.getClearAlpha(),W<1&&T.setClearColor(16777215,.5),T.clear(),bt&&Jt.render(ut);const ie=T.toneMapping;T.toneMapping=ja;const ee=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),S.setupLightsView(ht),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ht),_a(U,ut,ht),ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let He=0,an=$.length;He<an;He++){const Ie=$[He],Le=Ie.object,ne=Ie.geometry,Be=Ie.material,ye=Ie.group;if(Be.side===Si&&Le.layers.test(ht.layers)){const En=Be.side;Be.side=li,Be.needsUpdate=!0,zs(Le,ut,ht,ne,Be,ye),Be.side=En,Be.needsUpdate=!0,Ee=!0}}Ee===!0&&(ce.updateMultisampleRenderTarget(At),ce.updateRenderTargetMipmap(At))}T.setRenderTarget(Vt,Ut,qt),T.setClearColor(ft,W),ee!==void 0&&(ht.viewport=ee),T.toneMapping=ie}function _a(U,$,ut){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,At=U.length;tt<At;tt++){const Ft=U[tt],Vt=Ft.object,Ut=Ft.geometry,qt=Ft.group;let ie=Ft.material;ie.allowOverride===!0&&ht!==null&&(ie=ht),Vt.layers.test(ut.layers)&&zs(Vt,$,ut,Ut,ie,qt)}}function zs(U,$,ut,ht,tt,At){U.onBeforeRender(T,$,ut,ht,tt,At),U.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),tt.onBeforeRender(T,$,ut,ht,U,At),tt.transparent===!0&&tt.side===Si&&tt.forceSinglePass===!1?(tt.side=li,tt.needsUpdate=!0,T.renderBufferDirect(ut,$,ht,tt,U,At),tt.side=Us,tt.needsUpdate=!0,T.renderBufferDirect(ut,$,ht,tt,U,At),tt.side=Si):T.renderBufferDirect(ut,$,ht,tt,U,At),U.onAfterRender(T,$,ut,ht,tt,At)}function Ti(U,$,ut){$.isScene!==!0&&($=Ct);const ht=Gt.get(U),tt=S.state.lights,At=S.state.shadowsArray,Ft=tt.state.version,Vt=vt.getParameters(U,tt.state,At,$,ut),Ut=vt.getProgramCacheKey(Vt);let qt=ht.programs;ht.environment=U.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(U.isMeshStandardMaterial?$e:Ke).get(U.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,qt===void 0&&(U.addEventListener("dispose",yt),qt=new Map,ht.programs=qt);let ie=qt.get(Ut);if(ie!==void 0){if(ht.currentProgram===ie&&ht.lightsStateVersion===Ft)return Ya(U,Vt),ie}else Vt.uniforms=vt.getUniforms(U),U.onBeforeCompile(Vt,T),ie=vt.acquireProgram(Vt,Ut),qt.set(Ut,ie),ht.uniforms=Vt.uniforms;const ee=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),Ya(U,Vt),ht.needsLights=nc(U),ht.lightsStateVersion=Ft,ht.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=ie,ht.uniformsList=null,ie}function Ps(U){if(U.uniformsList===null){const $=U.currentProgram.getUniforms();U.uniformsList=Qu.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Ya(U,$){const ut=Gt.get(U);ut.outputColorSpace=$.outputColorSpace,ut.batching=$.batching,ut.batchingColor=$.batchingColor,ut.instancing=$.instancing,ut.instancingColor=$.instancingColor,ut.instancingMorph=$.instancingMorph,ut.skinning=$.skinning,ut.morphTargets=$.morphTargets,ut.morphNormals=$.morphNormals,ut.morphColors=$.morphColors,ut.morphTargetsCount=$.morphTargetsCount,ut.numClippingPlanes=$.numClippingPlanes,ut.numIntersection=$.numClipIntersection,ut.vertexAlphas=$.vertexAlphas,ut.vertexTangents=$.vertexTangents,ut.toneMapping=$.toneMapping}function ec(U,$,ut,ht,tt){$.isScene!==!0&&($=Ct),ce.resetTextureUnits();const At=$.fog,Ft=ht.isMeshStandardMaterial?$.environment:null,Vt=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Lo,Ut=(ht.isMeshStandardMaterial?$e:Ke).get(ht.envMap||Ft),qt=ht.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ie=!!ut.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!ut.morphAttributes.position,Ee=!!ut.morphAttributes.normal,He=!!ut.morphAttributes.color;let an=ja;ht.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(an=T.toneMapping);const Ie=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,ne=Gt.get(ht),Be=S.state.lights;if(dt===!0&&(nt===!0||U!==w)){const cn=U===w&&ht.id===D;Dt.setState(ht,U,cn)}let ye=!1;ht.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Be.state.version||ne.outputColorSpace!==Vt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isBatchedMesh&&ne.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ne.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ne.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ne.instancingMorph===!1&&tt.morphTexture!==null||ne.envMap!==Ut||ht.fog===!0&&ne.fog!==At||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Dt.numPlanes||ne.numIntersection!==Dt.numIntersection)||ne.vertexAlphas!==qt||ne.vertexTangents!==ie||ne.morphTargets!==ee||ne.morphNormals!==Ee||ne.morphColors!==He||ne.toneMapping!==an||ne.morphTargetsCount!==Le)&&(ye=!0):(ye=!0,ne.__version=ht.version);let En=ne.currentProgram;ye===!0&&(En=Ti(ht,$,tt));let ci=!1,Oe=!1,Za=!1;const tn=En.getUniforms(),Yn=ne.uniforms;if(Pt.useProgram(En.program)&&(ci=!0,Oe=!0,Za=!0),ht.id!==D&&(D=ht.id,Oe=!0),ci||w!==U){Pt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),tn.setValue(V,"projectionMatrix",U.projectionMatrix),tn.setValue(V,"viewMatrix",U.matrixWorldInverse);const Gn=tn.map.cameraPosition;Gn!==void 0&&Gn.setValue(V,Tt.setFromMatrixPosition(U.matrixWorld)),$t.logarithmicDepthBuffer&&tn.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&tn.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Oe=!0,Za=!0)}if(tt.isSkinnedMesh){tn.setOptional(V,tt,"bindMatrix"),tn.setOptional(V,tt,"bindMatrixInverse");const cn=tt.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),tn.setValue(V,"boneTexture",cn.boneTexture,ce))}tt.isBatchedMesh&&(tn.setOptional(V,tt,"batchingTexture"),tn.setValue(V,"batchingTexture",tt._matricesTexture,ce),tn.setOptional(V,tt,"batchingIdTexture"),tn.setValue(V,"batchingIdTexture",tt._indirectTexture,ce),tn.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&tn.setValue(V,"batchingColorTexture",tt._colorsTexture,ce));const mn=ut.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&wt.update(tt,ut,En),(Oe||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,tn.setValue(V,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Yn.envMap.value=Ut,Yn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(Yn.envMapIntensity.value=$.environmentIntensity),Oe&&(tn.setValue(V,"toneMappingExposure",T.toneMappingExposure),ne.needsLights&&df(Yn,Za),At&&ht.fog===!0&&Mt.refreshFogUniforms(Yn,At),Mt.refreshMaterialUniforms(Yn,ht,Z,rt,S.state.transmissionRenderTarget[U.id]),Qu.upload(V,Ps(ne),Yn,ce)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Qu.upload(V,Ps(ne),Yn,ce),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&tn.setValue(V,"center",tt.center),tn.setValue(V,"modelViewMatrix",tt.modelViewMatrix),tn.setValue(V,"normalMatrix",tt.normalMatrix),tn.setValue(V,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const cn=ht.uniformsGroups;for(let Gn=0,yr=cn.length;Gn<yr;Gn++){const Ki=cn[Gn];de.update(Ki,En),de.bind(Ki,En)}}return En}function df(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function nc(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(U,$,ut){const ht=Gt.get(U);ht.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Gt.get(U.texture).__webglTexture=$,Gt.get(U.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ut,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){const ut=Gt.get(U);ut.__webglFramebuffer=$,ut.__useDefaultFramebuffer=$===void 0};const Fo=V.createFramebuffer();this.setRenderTarget=function(U,$=0,ut=0){H=U,L=$,z=ut;let ht=!0,tt=null,At=!1,Ft=!1;if(U){const Ut=Gt.get(U);if(Ut.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(V.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)ce.setupRenderTarget(U);else if(Ut.__hasExternalTextures)ce.rebindTextures(U,Gt.get(U.texture).__webglTexture,Gt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ee=U.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(U.width!==ee.image.width||U.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(U)}}const qt=U.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ft=!0);const ie=Gt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ie[$])?tt=ie[$][ut]:tt=ie[$],At=!0):U.samples>0&&ce.useMultisampledRTT(U)===!1?tt=Gt.get(U).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[ut]:tt=ie,B.copy(U.viewport),Q.copy(U.scissor),st=U.scissorTest}else B.copy(Nt).multiplyScalar(Z).floor(),Q.copy(ae).multiplyScalar(Z).floor(),st=Me;if(ut!==0&&(tt=Fo),Pt.bindFramebuffer(V.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(U,tt),Pt.viewport(B),Pt.scissor(Q),Pt.setScissorTest(st),At){const Ut=Gt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ut)}else if(Ft){const Ut=$;for(let qt=0;qt<U.textures.length;qt++){const ie=Gt.get(U.textures[qt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qt,ie.__webglTexture,ut,Ut)}}else if(U!==null&&ut!==0){const Ut=Gt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,ut)}D=-1},this.readRenderTargetPixels=function(U,$,ut,ht,tt,At,Ft,Vt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Gt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut){Pt.bindFramebuffer(V.FRAMEBUFFER,Ut);try{const qt=U.textures[Vt],ie=qt.format,ee=qt.type;if(!$t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-ht&&ut>=0&&ut<=U.height-tt&&(U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels($,ut,ht,tt,Qt.convert(ie),Qt.convert(ee),At))}finally{const qt=H!==null?Gt.get(H).__webglFramebuffer:null;Pt.bindFramebuffer(V.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(U,$,ut,ht,tt,At,Ft,Vt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Gt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut)if($>=0&&$<=U.width-ht&&ut>=0&&ut<=U.height-tt){Pt.bindFramebuffer(V.FRAMEBUFFER,Ut);const qt=U.textures[Vt],ie=qt.format,ee=qt.type;if(!$t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ee),V.bufferData(V.PIXEL_PACK_BUFFER,At.byteLength,V.STREAM_READ),U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels($,ut,ht,tt,Qt.convert(ie),Qt.convert(ee),0);const He=H!==null?Gt.get(H).__webglFramebuffer:null;Pt.bindFramebuffer(V.FRAMEBUFFER,He);const an=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await UT(V,an,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ee),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,At),V.deleteBuffer(Ee),V.deleteSync(an),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,$=null,ut=0){const ht=Math.pow(2,-ut),tt=Math.floor(U.image.width*ht),At=Math.floor(U.image.height*ht),Ft=$!==null?$.x:0,Vt=$!==null?$.y:0;ce.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,ut,0,0,Ft,Vt,tt,At),Pt.unbindTexture()};const Is=V.createFramebuffer(),pf=V.createFramebuffer();this.copyTextureToTexture=function(U,$,ut=null,ht=null,tt=0,At=null){At===null&&(tt!==0?(Zl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Ft,Vt,Ut,qt,ie,ee,Ee,He,an;const Ie=U.isCompressedTexture?U.mipmaps[At]:U.image;if(ut!==null)Ft=ut.max.x-ut.min.x,Vt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,qt=ut.min.x,ie=ut.min.y,ee=ut.isBox3?ut.min.z:0;else{const mn=Math.pow(2,-tt);Ft=Math.floor(Ie.width*mn),Vt=Math.floor(Ie.height*mn),U.isDataArrayTexture?Ut=Ie.depth:U.isData3DTexture?Ut=Math.floor(Ie.depth*mn):Ut=1,qt=0,ie=0,ee=0}ht!==null?(Ee=ht.x,He=ht.y,an=ht.z):(Ee=0,He=0,an=0);const Le=Qt.convert($.format),ne=Qt.convert($.type);let Be;$.isData3DTexture?(ce.setTexture3D($,0),Be=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ce.setTexture2DArray($,0),Be=V.TEXTURE_2D_ARRAY):(ce.setTexture2D($,0),Be=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);const ye=V.getParameter(V.UNPACK_ROW_LENGTH),En=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ci=V.getParameter(V.UNPACK_SKIP_PIXELS),Oe=V.getParameter(V.UNPACK_SKIP_ROWS),Za=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ee);const tn=U.isDataArrayTexture||U.isData3DTexture,Yn=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){const mn=Gt.get(U),cn=Gt.get($),Gn=Gt.get(mn.__renderTarget),yr=Gt.get(cn.__renderTarget);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,yr.__webglFramebuffer);for(let Ki=0;Ki<Ut;Ki++)tn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get(U).__webglTexture,tt,ee+Ki),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,At,an+Ki)),V.blitFramebuffer(qt,ie,Ft,Vt,Ee,He,Ft,Vt,V.DEPTH_BUFFER_BIT,V.NEAREST);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||U.isRenderTargetTexture||Gt.has(U)){const mn=Gt.get(U),cn=Gt.get($);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Is),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,pf);for(let Gn=0;Gn<Ut;Gn++)tn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mn.__webglTexture,tt,ee+Gn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mn.__webglTexture,tt),Yn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,cn.__webglTexture,At,an+Gn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,cn.__webglTexture,At),tt!==0?V.blitFramebuffer(qt,ie,Ft,Vt,Ee,He,Ft,Vt,V.COLOR_BUFFER_BIT,V.NEAREST):Yn?V.copyTexSubImage3D(Be,At,Ee,He,an+Gn,qt,ie,Ft,Vt):V.copyTexSubImage2D(Be,At,Ee,He,qt,ie,Ft,Vt);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Yn?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(Be,At,Ee,He,an,Ft,Vt,Ut,Le,ne,Ie.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,At,Ee,He,an,Ft,Vt,Ut,Le,Ie.data):V.texSubImage3D(Be,At,Ee,He,an,Ft,Vt,Ut,Le,ne,Ie):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,At,Ee,He,Ft,Vt,Le,ne,Ie.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,At,Ee,He,Ie.width,Ie.height,Le,Ie.data):V.texSubImage2D(V.TEXTURE_2D,At,Ee,He,Ft,Vt,Le,ne,Ie);V.pixelStorei(V.UNPACK_ROW_LENGTH,ye),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,En),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ci),V.pixelStorei(V.UNPACK_SKIP_ROWS,Oe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Za),At===0&&$.generateMipmaps&&V.generateMipmap(Be),Pt.unbindTexture()},this.initRenderTarget=function(U){Gt.get(U).__webglFramebuffer===void 0&&ce.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ce.setTextureCube(U,0):U.isData3DTexture?ce.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ce.setTexture2DArray(U,0):ce.setTexture2D(U,0),Pt.unbindTexture()},this.resetState=function(){L=0,z=0,H=null,Pt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const ur=12;let dm=72,Ky=84;const Qy="./media/";function KR(o){return new Promise((e,i)=>{const s=new Image;s.decoding="async",s.onload=()=>e(s),s.onerror=()=>i(new Error(`failed to load ${o}`)),s.src=o})}async function QR(){const o=await fetch(`${Qy}manifest.json`);if(!o.ok)throw new Error("media/manifest.json missing");return await o.json()}async function JR(o,e){const i=await QR();let s=0,l=0;const c=()=>e(++l/Math.max(1,s)),h=L=>(s++,KR(`${Qy}${L}`).then(z=>(c(),z))),d=(L,z)=>h(L).then(H=>{const D=new Hn(H),w=z!=="depth";return D.colorSpace=w?Fn:Ga,D.anisotropy=w?Math.min(8,o):1,D.generateMipmaps=w,D.minFilter=w?ua:zi,D.wrapS=D.wrapT=z==="repeat"?$u:ka,D.needsUpdate=!0,D}),m=window.innerWidth<760,p=async L=>{const[z,H]=await Promise.all([d(m&&L.mobile?L.mobile:L.color,"color"),d(L.depth,"depth")]);return{map:z,depth:H,info:L}},g=[...i.bits,...i.flakes],[v,_,y,E,b]=await Promise.all([Promise.all(i.whole.map(p)),Promise.all(i.torn.map(L=>L?Promise.all([p(L.halves[0]),p(L.halves[1])]):Promise.resolve(null))),Promise.all(i.top.map(p)),Promise.all(i.cream.map(L=>d(m&&L.mobile?L.mobile:L.file,"repeat"))),Promise.all(g.map(L=>h(L.file)))]),M=m?128:256;dm=ur*i.bits.length,Ky=dm+ur;const S=ur*g.length,P=new Uint8Array(M*M*4*S),O=document.createElement("canvas");O.width=M,O.height=M*ur;const T=O.getContext("2d",{willReadFrequently:!0});b.forEach((L,z)=>{T.clearRect(0,0,O.width,O.height),T.drawImage(L,0,0,M,M*ur),P.set(T.getImageData(0,0,M,M*ur).data,z*M*M*4*ur)});const C=new wm(P,M,M,S);return C.format=Pi,C.type=ma,C.colorSpace=Fn,C.generateMipmaps=!0,C.minFilter=ua,C.magFilter=zi,C.wrapS=C.wrapT=ka,C.needsUpdate=!0,{manifest:i,whole:v,torn:_,top:y,cream:E,atlas:C,flakeImgs:b.slice(i.bits.length)}}const Um=30,sf=12,$R=Math.tan(nf.degToRad(Um/2));function pm(o,e){const i=2*sf*$R,s=o/Math.max(1,e);return{visH:i,visW:i*s,aspect:s,mobile:o<760||s<.85,w:o,h:e}}function tC(o,e){const i=(sf-e)/sf;return{hw:o.visW/2*i,hh:o.visH/2*i}}function Jy(){const o=new yi(Um,1,.1,100);return o.position.set(0,0,sf),o}const Lm=(o,e,i=Um)=>2*Math.tan(nf.degToRad(i/2))/(o*e);function ju(o,e){o.traverse(i=>{const s=i.material;s&&(s.stencilWrite=e!==0,s.stencilRef=1,s.stencilFuncMask=255,s.stencilWriteMask=e===1?255:0,s.stencilFunc=e===2?oT:um,s.stencilFail=Ha,s.stencilZFail=e===1?cx:Ha,s.stencilZPass=e===1?cx:Ha)})}function eC(o,e,i,s,l,c={}){const h=of(o),d=Ze[s].bitSize,m=[],p=Math.round(e*.2),g=Math.round(e*.3),v=c.keepOut??.3,_=c.cx??0;for(let y=0;y<e;y++){const E=y<p?0:y<p+g?2:1;let b=0,M=0,S=0;for(let L=0;L<40;L++){if(E===0)S=3.2+h()*3,b=(y%2?-1:1)*(.6+h()*.36),M=(h()*2-1)*.9;else if(E===1){S=h()<.6?1.2+h()*1.4:-1.4-h()*1.2;const H=h()<.5?-1:1;b=_+H*(v+h()*(.9-v)),M=(h()*2-1)*.84}else S=-3-h()*3,b=(h()*2-1)*.95,M=(h()*2-1)*.9;if(!(E!==2&&Math.abs(b)>.97||E!==2&&(c.avoid??[]).some(([H,D,w,B])=>b>H&&b<w&&M>D&&M<B)))break}const{hw:P,hh:O}=tC(i,S),T=Math.floor(h()*12),C=d[T]*l*(E===0?1.3:E===2?.7:1)*(.85+h()*.3);m.push({x:b*P,y:M*O,z:S,size:C,spin:h()*Math.PI*2,spinV:(h()-.5)*.45,tx:(h()-.5)*.7,ty:(h()-.5)*.7,ph:h()*100,cell:T})}return m}function nC(o,e,i,s){if(i.x=o.x+Math.sin(e*.55+o.ph)*.08,i.y=o.y+Math.sin(e*.7+o.ph*1.3)*.11,i.z=o.z+Math.sin(e*.4+o.ph*.7)*.08,s){const l=i.x-s.x,c=i.y-s.y,h=l*l+c*c,d=Math.exp(-h/1.4)*.55,m=Math.sqrt(h)||1;i.x+=l/m*d,i.y+=c/m*d}i.size=o.size,i.spin=o.spin+e*o.spinV,i.tx=o.tx+Math.sin(e*.8+o.ph)*.25,i.ty=o.ty+Math.cos(e*.6+o.ph)*.25,i.alpha=1,i.blur=0,i.stretch=0}const $l=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// integer hash for lattice noise: a float hash can evaluate a corner (i + 1) a hair differently from the
// neighbouring cell's floor(p) on D3D, which tears the noise along every cell edge. Integer maths is exact.
float hi21(ivec2 c){ uvec2 q = uvec2(c)*uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y)*1597334673u; return float(n >> 8)*(1.0/16777215.0); }
float vnoise(vec2 p){ vec2 fl = floor(p); ivec2 i = ivec2(fl); vec2 f = p - fl; vec2 u = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hi21(i), hi21(i + ivec2(1, 0)), u.x), mix(hi21(i + ivec2(0, 1)), hi21(i + ivec2(1, 1)), u.x), u.y); }
float fbm3(vec2 p){ float s = 0.5*vnoise(p); p = p*2.03 + 7.1; s += 0.25*vnoise(p); p = p*2.03 + 7.1; s += 0.125*vnoise(p); return s/0.875; }
`,$y=`
${$l}
float leadField(vec2 uv, float a, float t, vec2 o){
  vec2 d = (uv - o)*vec2(a, 1.0);
  float far = length(max(abs(vec2(0.0, 0.0) - o), abs(vec2(1.0, 1.0) - o))*vec2(a, 1.0));
  float ang = atan(d.y, d.x);
  float lobes = 0.07*sin(ang*3.0 + 1.1) + 0.05*sin(ang*5.0 - 0.7 + t*0.3) + 0.025*sin(ang*11.0 + t*0.9);
  return length(d)/far*(1.0 - lobes) - 0.05*(fbm3(d*3.0 + vec2(t*0.2, 0.0)) - 0.5);
}
float dripProfile(float x, float t){
  // narrow drip columns with rounded ends, at fixed places across the width
  float s = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float xc = fract(0.11 + fi*0.157 + 0.03*sin(fi*7.3));
    float w = 0.012 + 0.016*fract(fi*0.618);
    float len = 0.08 + 0.17*fract(fi*0.371 + 0.2);
    float q = (x - xc)/w;
    s = max(s, len*sqrt(max(0.0, 1.0 - q*q)));
  }
  return s;
}
float revealField(vec2 uv, float a, float t){
  float x = uv.x;
  return (1.0 - uv.y) + dripProfile(x, t) + 0.035*(fbm3(vec2(x*a*4.0, t*0.05)) - 0.5);
}
`,iC=`
uniform sampler2D uDepth;
uniform vec2 uSize;
uniform float uAmp;
uniform vec4 uSeam;      // side (−1 keep left, +1 keep right, 0 off), seam u, amplitude, -
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vXY;
varying float vSeamD;
${$l}
float seamU(float v){ return uSeam.y + uSeam.z*(0.55*sin(v*17.0 + 1.3) + 0.3*sin(v*41.0 + 0.4) + 0.4*(vnoise(vec2(v*23.0, 3.1)) - 0.5)); }
void main(){
  vec2 q = uv;
  float d = texture2D(uDepth, q).r;
  vec2 e = vec2(1.0/256.0, 1.0/256.0);
  float dl = texture2D(uDepth, q - vec2(e.x, 0.0)).r, dr = texture2D(uDepth, q + vec2(e.x, 0.0)).r;
  float db = texture2D(uDepth, q - vec2(0.0, e.y)).r, dt = texture2D(uDepth, q + vec2(0.0, e.y)).r;
  float sd = 1.0;
  if (abs(uSeam.x) > 0.5) {
    // distance from the seam, in u, positive on the kept side; the torn face pinches toward the back
    sd = (q.x - seamU(q.y))*uSeam.x;
    float pinch = smoothstep(0.0, 0.06, sd);
    d *= mix(0.35, 1.0, pinch);
  }
  vSeamD = sd;
  vec3 p = vec3((q - 0.5)*uSize, (d - 0.5)*uAmp);
  float dzdx = (dr - dl)*uAmp/(2.0*e.x*uSize.x);
  float dzdy = (dt - db)*uAmp/(2.0*e.y*uSize.y);
  vNormal = normalize(normalMatrix*normalize(vec3(-dzdx, -dzdy, 1.0)));
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  vView = mv.xyz;
  vUv = q;
  vXY = (q - 0.5)*uSize;
  gl_Position = projectionMatrix*mv;
}
`,aC=`
uniform sampler2D uMap;
uniform float uTime;
uniform float uBlur;
uniform float uOpacity;
uniform vec3 uLight;
uniform vec3 uKey;
uniform vec3 uRim;
uniform float uRimStr;
uniform float uRelight;
uniform float uPx;
uniform float uSweep;
uniform float uDust;
uniform vec4 uSeam;
uniform vec3 uCrumb;
uniform float uGrade;     // 0 = photo, >0 = warm bake grade (oven / proof)
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vXY;
varying float vSeamD;
${$l}
void main(){
  vec4 c = texture2D(uMap, vUv, uBlur);
  float a = c.a*uOpacity;
  vec3 alb = c.rgb;
  if (abs(uSeam.x) > 0.5) {
    float aa = fwidth(vSeamD)*1.2 + 1e-4;
    a *= smoothstep(-aa, aa, vSeamD);
    // the torn face: crumb colour, open cells, a darker lip where the crust broke
    float face = 1.0 - smoothstep(0.0, 0.05, vSeamD);
    float cells = smoothstep(0.35, 0.75, vnoise(vUv*vec2(60.0, 40.0)))*0.5 + 0.5;
    vec3 crumb = uCrumb*mix(0.72, 1.06, cells);
    alb = mix(alb, crumb, face*0.85);
    alb *= 1.0 - 0.25*smoothstep(0.05, 0.075, vSeamD)*(1.0 - smoothstep(0.075, 0.1, vSeamD));
  }
  // hide rubber sheets: where the photo is visibly smeared on screen (steep depth at the silhouette)
  vec2 jx = dFdx(vXY), jy = dFdy(vXY);
  float ja = dot(jx, jx), jb = dot(jx, jy), jd = dot(jy, jy);
  float disc = sqrt(max((ja - jd)*(ja - jd) + 4.0*jb*jb, 0.0));
  float smin = sqrt(max((ja + jd - disc)*0.5, 1e-14));
  float stretch = (-vView.z*uPx)/smin;
  a *= 1.0 - smoothstep(2.6, 4.8, stretch);
  if (a < 0.02) discard;

  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(uLight);
  vec3 V = normalize(-vView);
  float ndl = dot(n, L);
  float relight = mix(1.0, 0.78 + 0.36*max(ndl, 0.0), uRelight);
  vec3 col = alb*relight*uKey;
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  if (uGrade > 0.0) {
    // pale dough → amber crust, darkest where it was palest; the photo's own shading stays
    vec3 crust = mix(vec3(0.42, 0.2, 0.05), vec3(0.95, 0.62, 0.22), smoothstep(0.25, 0.95, lum));
    col = mix(col, crust*relight*uKey*(0.6 + 0.6*lum), uGrade);
  }
  float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.4);
  col += uRim*fres*uRimStr*(0.35 + 0.65*lum);
  vec3 H = normalize(L + V);
  float gloss = pow(max(dot(n, H), 0.0), 48.0);
  col += uKey*gloss*0.1*(0.4 + lum);
  // glint sweeping across the glaze
  float gx = vUv.x - uSweep + (vUv.y - 0.5)*0.3;
  float glint = exp(-gx*gx*700.0) + 0.4*exp(-(gx - 0.05)*(gx - 0.05)*3000.0);
  col += uRim*glint*0.22*(0.3 + 0.7*lum)*smoothstep(0.0, 0.4, n.z);
  // icing sugar: settles on the faces that point up
  if (uDust > 0.0) {
    float up = smoothstep(0.05, 0.6, n.y + 0.25*n.z);
    float speck = smoothstep(0.55, 0.9, vnoise(vUv*vec2(420.0, 300.0)))*0.8 + smoothstep(0.4, 0.8, vnoise(vUv*vec2(90.0, 70.0)))*0.5;
    col = mix(col, vec3(0.98, 0.97, 0.95), clamp(up*speck*uDust, 0.0, 0.92));
  }
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`,iy=new Map;function sC(o,e){const i=`${o}x${e}`;let s=iy.get(i);return s||iy.set(i,s=new Bi(1,1,o,e)),s}const hf={blending:xy,blendSrc:Ju,blendDst:kl,blendSrcAlpha:yy,blendDstAlpha:kl},tS=new at(-.42,.55,.72).normalize();class mr{constructor(e,i=.32,s){X(this,"mesh");X(this,"material");X(this,"uniforms");X(this,"aspect");X(this,"height",1);X(this,"width",1);X(this,"amp",1);X(this,"ampScale");this.aspect=e.info.aspect,this.ampScale=i;const l=s??sC(this.aspect>=1?200:Math.round(200*this.aspect),this.aspect>=1?Math.round(200/this.aspect):200);this.uniforms={uMap:{value:e.map},uDepth:{value:e.depth},uSize:{value:new xe(1,1)},uAmp:{value:1},uTime:{value:0},uBlur:{value:0},uOpacity:{value:1},uLight:{value:tS.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3},uRelight:{value:1},uPx:{value:.001},uSweep:{value:-1},uDust:{value:0},uSeam:{value:new Je(0,.5,.02,0)},uCrumb:{value:new he("#f2dfae")},uGrade:{value:0}},this.material=new Wn({uniforms:this.uniforms,vertexShader:iC,fragmentShader:aC,alphaToCoverage:!0,side:Si,...hf}),this.mesh=new hn(l,this.material),this.mesh.frustumCulled=!1}setHeight(e){this.height=e,this.width=e*this.aspect,this.amp=e*this.ampScale,this.uniforms.uSize.value.set(this.width,this.height),this.uniforms.uAmp.value=this.amp}set opacity(e){this.uniforms.uOpacity.value=e,this.mesh.visible=e>.004}seam(e,i=.5,s=.018){this.uniforms.uSeam.value.set(e,i,s,0)}}const rC=`
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uBlur;
uniform float uSpread;
varying vec2 vUv;
void main(){
  vec2 uv = (vUv - 0.5)*uSpread + 0.5;
  float a = 0.0;
  a += texture2D(uMap, uv + vec2(0.00000, 0.00000), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.00860, 0.00789), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.00141, -0.01644), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.01234, 0.01600), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.02299, -0.00398), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.02194, -0.01411), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.00726, 0.02764), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.01441, -0.02730), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.03108, 0.01108), uBlur).a;
  a /= 9.0;
  // deep mips average a whisper of alpha over the whole quad: floor it and fade the quad's own edges
  a = max(a - 0.025, 0.0)/0.975;
  vec2 e = min(vUv, 1.0 - vUv);
  a *= smoothstep(0.0, 0.1, min(e.x, e.y));
  gl_FragColor = vec4(uColor, a*uOpacity);
}
`,oC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }
`;class eS{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uMap:{value:e},uColor:{value:new he("#000")},uOpacity:{value:.25},uBlur:{value:4.5},uSpread:{value:1.18}};const i=new Wn({uniforms:this.uniforms,vertexShader:oC,fragmentShader:rC,transparent:!0,depthWrite:!1,depthTest:!0});this.mesh=new hn(new Bi(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}fit(e){const i=this.uniforms.uSpread.value;this.mesh.scale.set(e.width*i,e.height*i,1)}}const lC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,cC=`
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uRim;
uniform float uDark;
uniform vec4 uPastry;     // centre x, centre y, half width, half height (uv)
uniform vec2 uMouse;
uniform sampler2D uWord;
uniform float uWordOn;
uniform vec4 uWordRect;   // x0, y0, w, h (uv)
uniform vec4 uWordCol;
uniform float uLetters[12];
uniform float uLetterN;
uniform float uWordIn;
uniform float uCapTop;    // cap top, as v in the word texture
uniform float uCapH;      // cap height, in v
uniform float uMask;
uniform float uReveal;
uniform float uMotes;
uniform vec3 uMoteCol;
uniform float uShadow;
varying vec2 vUv;
${$y}

float eob(float x){ float s = 1.7; x -= 1.0; return 1.0 + (s + 1.0)*x*x*x + s*x*x; }

// a layer of drifting particles on a grid: vel (uv/s), size (cells), elongation, density, softness
float moteLayer(vec2 p, vec2 vel, float scale, float size, float elong, float dens, float soft, float t, float seed){
  vec2 g = p*scale - vel*t*scale;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hi21(ivec2(id) + ivec2(int(seed*97.0), 13));
  if (h > dens) return 0.0;
  vec2 o = vec2(hi21(ivec2(id) + 7), hi21(ivec2(id) + 19)) - 0.5;
  o += 0.12*vec2(sin(t*0.7 + h*40.0), cos(t*0.5 + h*30.0));
  vec2 q = f - o*0.6;
  float ang = h*6.283 + t*(h - 0.5)*1.5;
  q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*q;
  q.x /= elong;
  float r = size*(0.55 + 0.9*hi21(ivec2(id) + 31));
  // keep the whole mote (and its soft edge) inside its own cell, or the cell walls cut it square
  r = min(r, (0.47 - length(o*0.6))/max(elong, 1.0));
  if (r <= 0.005) return 0.0;
  float tw = 0.65 + 0.35*sin(t*(1.0 + 2.0*h) + h*50.0);
  // (written with edge0 < edge1: smoothstep with reversed edges is undefined and differs between drivers)
  return (1.0 - smoothstep(r*soft, r, length(q)))*tw;
}

void main(){
  vec2 uv = vUv;
  float a = uRes.x/uRes.y;
  vec2 p = vec2(uv.x*a, uv.y);
  float t = uTime;

  float cover = 1.0;
  if (uMask > 0.5) {
    float aa = 2.0/uRes.y;
    cover = smoothstep(-aa, aa, uReveal - revealField(uv, a, t));
    if (cover < 0.004) discard;
  }

  // ---- gradient + faint laminated bands ----
  vec3 col = mix(uC1, uC0, smoothstep(-0.2, 1.0, uv.y + 0.1*(uv.x - 0.5)));
  float wave = uv.y*46.0 + 0.6*sin(uv.x*a*3.0 + uv.y*4.0) + 0.9*fbm3(vec2(uv.x*a*1.6, uv.y*3.0));
  float band = smoothstep(0.35, 0.5, abs(fract(wave) - 0.5));
  col *= 1.0 - 0.025*band*smoothstep(0.75, 0.0, uv.y);

  // ---- key light pool behind the pastry ----
  vec2 pc = vec2(uPastry.x*a, uPastry.y);
  vec2 gd = (p - pc)/vec2(uPastry.z*a*2.4, uPastry.w*3.4);
  col += mix(vec3(1.0), uRim, 0.4)*exp(-dot(gd, gd)*1.3)*mix(0.16, 0.09, uDark);
  col = mix(col, col*mix(0.86, 0.7, uDark), smoothstep(0.55, 1.35, length((uv - vec2(0.5, 0.52))*vec2(a, 1.0))));

  // ---- giant word: letters fold down one by one, hinged at the cap top ----
  if (uWordOn > 0.5) {
    vec2 m = uMouse*vec2(-0.006, -0.004);
    vec2 wq = (uv + m - uWordRect.xy)/uWordRect.zw;
    if (wq.x > 0.0 && wq.x < 1.0) {
      float idx = 0.0;
      for (int i = 1; i < 12; i++) { if (wq.x > uLetters[i]) idx += 1.0; }
      float s = 0.085;
      float lp = clamp(uWordIn*(1.0 + s*(uLetterN - 1.0)) - s*idx, 0.0, 1.0);
      float ang = (1.0 - eob(lp))*1.5707;
      float cs = cos(ang);
      float below = uCapTop - wq.y;
      float tv = uCapTop - below/max(cs, 1e-3);
      // tv leaves the texture below a lifted flap: clamp-to-edge would smear the bottom row (the Q's tail) down the page
      if (below > -0.02 && cs > 0.03 && tv > 0.002 && tv < 0.998) {
        vec2 tq = vec2(wq.x, tv);
        float vis = smoothstep(0.0, 0.12, lp);
        // the flap's shadow on the page, longest while it is still lifted
        float lift = texture2D(uWord, vec2(wq.x, uCapTop - (below - 0.015)/max(cs, 0.2)) + vec2(-0.002, 0.0), 3.5).a;
        col = mix(col, col*mix(0.84, 0.62, uDark), lift*0.45*vis*uWordCol.a*(0.4 + 0.6*cs));
        float gl = texture2D(uWord, tq).a;
        vec3 wc = uWordCol.rgb*(0.86 + 0.18*(tq.y - uCapTop + uCapH)/uCapH);
        wc *= mix(0.6, 1.0, cs);
        col = mix(col, wc, gl*uWordCol.a*vis);
      }
    }
  }

  // ---- contact shadow under the pastry ----
  vec2 bc = vec2(uPastry.x*a, uPastry.y - uPastry.w*0.92);
  vec2 e = (p - bc)/vec2(uPastry.z*a*1.05, uPastry.w*0.16);
  col *= 1.0 - mix(0.22, 0.4, uDark)*exp(-dot(e, e)*1.2)*uShadow;

  // ---- ambient particles ----
  float k0 = 0.0, k1 = 0.0;
  if (uMotes < 0.5) {            // butter motes: warm bokeh rising
    k0 = moteLayer(p, vec2(0.004, -0.018), 9.0, 0.09, 1.0, 0.25, 0.2, t, 1.0);
    k1 = moteLayer(p, vec2(-0.003, -0.01), 18.0, 0.07, 1.0, 0.3, 0.4, t, 2.0)*0.7;
  } else if (uMotes < 1.5) {     // pistachio dust: fine, drifting sideways
    k0 = moteLayer(p, vec2(0.012, 0.004), 26.0, 0.07, 1.0, 0.35, 0.3, t, 3.0);
    k1 = moteLayer(p, vec2(0.006, 0.002), 44.0, 0.06, 1.0, 0.4, 0.5, t, 4.0)*0.6;
  } else if (uMotes < 2.5) {     // cocoa haze: slow soft blobs and warm specks
    k0 = moteLayer(p, vec2(0.003, -0.004), 5.0, 0.3, 1.4, 0.35, 0.0, t, 5.0)*0.35;
    k1 = moteLayer(p, vec2(0.002, -0.012), 30.0, 0.06, 1.0, 0.25, 0.4, t, 6.0);
  } else if (uMotes < 3.5) {     // raspberry seeds: tiny teardrops sinking
    k0 = moteLayer(p, vec2(0.002, 0.02), 22.0, 0.05, 1.8, 0.3, 0.5, t, 7.0);
    k1 = moteLayer(p, vec2(-0.002, 0.012), 36.0, 0.05, 1.6, 0.3, 0.6, t, 8.0)*0.6;
  } else if (uMotes < 4.5) {     // coconut flecks: thin slivers tumbling down
    k0 = moteLayer(p, vec2(0.006, 0.03), 14.0, 0.06, 3.5, 0.3, 0.5, t, 9.0);
    k1 = moteLayer(p, vec2(0.004, 0.018), 24.0, 0.05, 3.0, 0.3, 0.6, t, 10.0)*0.6;
  } else {                       // icing-sugar snow: soft flakes falling
    k0 = moteLayer(p, vec2(0.01*sin(t*0.3), 0.045), 11.0, 0.08, 1.0, 0.4, 0.1, t, 11.0);
    k1 = moteLayer(p, vec2(0.005, 0.025), 22.0, 0.06, 1.0, 0.45, 0.3, t, 12.0)*0.7;
  }
  float motes = clamp(k0 + k1, 0.0, 1.0);
  col = mix(col, uMoteCol, motes*0.55);

  col += (h21(uv*uRes + fract(t*7.0)*100.0) - 0.5)*0.024;
  gl_FragColor = vec4(col, cover);
  #include <colorspace_fragment>
}
`;class ay{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uRes:{value:new xe(1,1)},uTime:{value:0},uC0:{value:new he},uC1:{value:new he},uRim:{value:new he},uDark:{value:0},uPastry:{value:new Je(.5,.45,.2,.12)},uMouse:{value:new xe},uWord:{value:e},uWordOn:{value:0},uWordRect:{value:new Je(0,.4,1,.2)},uWordCol:{value:new Je(0,0,0,1)},uLetters:{value:new Array(12).fill(2)},uLetterN:{value:1},uWordIn:{value:1},uCapTop:{value:.86},uCapH:{value:.72},uMask:{value:0},uReveal:{value:0},uMotes:{value:0},uMoteCol:{value:new he("#fff")},uShadow:{value:1}};const i=new Wn({uniforms:this.uniforms,vertexShader:lC,fragmentShader:cC,depthTest:!1,depthWrite:!1,alphaToCoverage:!0,...hf});this.mesh=new hn(new Bi(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}dress(e,i,s,l,c,h){this.uniforms.uC0.value.set(e),this.uniforms.uC1.value.set(i),this.uniforms.uRim.value.set(s),this.uniforms.uMoteCol.value.set(h),this.uniforms.uDark.value=l?1:0,this.uniforms.uMotes.value=c}setWord(e,i,s=1){this.uniforms.uWordOn.value=1,this.uniforms.uWord.value=e.tex;const l=this.uniforms.uLetters.value;for(let h=0;h<12;h++)l[h]=h<e.letters.length?e.letters[h]:2;this.uniforms.uLetterN.value=e.letters.length-1,this.uniforms.uCapTop.value=.5+e.capF/2,this.uniforms.uCapH.value=e.capF;const c=new he(i);this.uniforms.uWordCol.value.set(c.r,c.g,c.b,s)}}const nS=(o,e)=>`800 condensed ${o}px ${e}`;function uC(o,e){const l=document.createElement("canvas");l.width=2560,l.height=720;const c=l.getContext("2d"),h=b=>{c.font=nS(b,e);try{c.fontStretch="condensed",c.letterSpacing=`${(-.01*b).toFixed(1)}px`}catch{}};h(400);const d=c.measureText(o),m=c.measureText("H").actualBoundingBoxAscent||290,p=Math.min(400*2560*.96/d.width,400*720*.6/m);h(p);const g=c.measureText(o).width,v=c.measureText("H").actualBoundingBoxAscent||m*(p/400),_=(2560-g)/2;c.fillStyle="#fff",c.textBaseline="alphabetic",c.textAlign="left",c.fillText(o,_,720/2+v/2);const y=[0];for(let b=1;b<o.length;b++)y.push((_+c.measureText(o.slice(0,b)).width)/2560);y.push(1);const E=new Gy(l);return E.colorSpace=Fn,E.generateMipmaps=!0,E.minFilter=ua,E.anisotropy=4,{tex:E,letters:y,ratio:g/v,inkF:g/2560,capF:v/720,texAspect:2560/720}}const fC=`
attribute vec4 iPosSize;   // xyz, size
attribute vec4 iRot;       // spin, tiltX, tiltY, layer
attribute vec4 iMisc;      // alpha, blurExtra, roundness, stretch
uniform float uFocus;
uniform float uBlurScale;
varying vec2 vUv;
varying float vLayer;
varying float vBlur;
varying float vAlpha;
varying float vRound;
varying vec3 vNormal;
varying vec3 vT;
varying vec3 vB;
varying vec3 vView;
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
void main(){
  mat3 R = rz(iRot.x)*rx(iRot.y)*ry(iRot.z);
  vec2 q = position.xy;
  q.y *= 1.0 + iMisc.w;           // motion stretch along the card's up axis
  vec3 lp = R*vec3(q*iPosSize.w, 0.0);
  vec4 wp = modelMatrix*vec4(iPosSize.xyz + lp, 1.0);
  vec4 mv = viewMatrix*wp;
  gl_Position = projectionMatrix*mv;
  mat3 nm = mat3(viewMatrix)*mat3(modelMatrix);
  vNormal = normalize(nm*(R*vec3(0.0, 0.0, 1.0)));
  vT = normalize(nm*(R*vec3(1.0, 0.0, 0.0)));
  vB = normalize(nm*(R*vec3(0.0, 1.0, 0.0)));
  vView = mv.xyz;
  vUv = position.xy + 0.5;
  vLayer = iRot.w;
  vRound = iMisc.z;
  float dist = -mv.z;
  float coc = abs(1.0/max(dist, 0.2) - 1.0/uFocus);
  vBlur = clamp(log2(1.0 + coc*uBlurScale), 0.0, 5.0) + iMisc.y;
  vAlpha = iMisc.x*smoothstep(0.5, 1.6, dist);
}
`,hC=`
precision highp sampler2DArray;
uniform sampler2DArray uAtlas;
uniform vec3 uLight;
uniform vec3 uKey;
uniform vec3 uRim;
uniform float uRimStr;
varying vec2 vUv;
varying float vLayer;
varying float vBlur;
varying float vAlpha;
varying float vRound;
varying vec3 vNormal;
varying vec3 vT;
varying vec3 vB;
varying vec3 vView;
void main(){
  // total LOD = footprint + blur, capped: past ~16 px a 256 px cell averages into a tinted square
  float lod0 = log2(max(max(length(dFdx(vUv*256.0)), length(dFdy(vUv*256.0))), 1e-4));
  float lod = min(max(lod0, 0.0) + vBlur, 4.5);
  vec4 c = textureLod(uAtlas, vec3(vUv.x, 1.0 - vUv.y, vLayer), lod);
  vec2 q = (vUv - 0.5)*2.0;
  float a = c.a*vAlpha*(1.0 - smoothstep(0.72, 1.0, length(q))*smoothstep(2.0, 4.0, lod));
  if (a < 0.008) discard;
  vec3 n0 = gl_FrontFacing ? vNormal : -vNormal;
  vec3 n = normalize(n0 + (vT*q.x + vB*q.y)*vRound*1.1);
  vec3 L = normalize(uLight);
  vec3 V = normalize(-vView);
  float ndl = dot(n, L);
  vec3 alb = c.rgb;
  vec3 col = alb*uKey*mix(1.0, 0.74 + 0.42*max(ndl, 0.0), 0.75);
  float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.0);
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  col += uRim*fres*uRimStr*(0.3 + 0.7*lum)*vRound;
  col += uKey*pow(max(dot(n, normalize(L + V)), 0.0), 40.0)*0.08*vRound*max(0.0, 1.0 - vBlur*0.3);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;class Om{constructor(e,i){X(this,"mesh");X(this,"uniforms");X(this,"max");X(this,"layer");X(this,"round");X(this,"poses");X(this,"aPos");X(this,"aRot");X(this,"aMisc");X(this,"zs");X(this,"live",[]);X(this,"v",new at);this.max=i;const s=new Bi(1,1,1,1),l=new ub;l.index=s.index,l.setAttribute("position",s.getAttribute("position")),l.setAttribute("uv",s.getAttribute("uv")),this.aPos=new pp(new Float32Array(i*4),4).setUsage(Hl),this.aRot=new pp(new Float32Array(i*4),4).setUsage(Hl),this.aMisc=new pp(new Float32Array(i*4),4).setUsage(Hl),l.setAttribute("iPosSize",this.aPos),l.setAttribute("iRot",this.aRot),l.setAttribute("iMisc",this.aMisc),l.instanceCount=0,this.uniforms={uAtlas:{value:e},uFocus:{value:12},uBlurScale:{value:70},uLight:{value:tS.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3}};const c=new Wn({uniforms:this.uniforms,vertexShader:fC,fragmentShader:hC,transparent:!0,depthWrite:!1,side:Si});this.mesh=new hn(l,c),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.layer=new Float32Array(i),this.round=new Float32Array(i).fill(.5),this.poses=Array.from({length:i},()=>({x:0,y:0,z:0,size:0,spin:0,tx:0,ty:0,alpha:0,blur:0,stretch:0})),this.zs=new Float32Array(i)}assign(e,i,s){this.layer[e]=i,this.round[e]=s}commit(e,i){const s=Math.min(e,this.max);this.mesh.updateMatrixWorld();const l=i.matrixWorldInverse,c=this.live;c.length=0;for(let p=0;p<s;p++){const g=this.poses[p];g.alpha<=.004||g.size<=0||(this.v.set(g.x,g.y,g.z).applyMatrix4(this.mesh.matrixWorld).applyMatrix4(l),this.zs[p]=this.v.z,c.push(p))}c.sort((p,g)=>this.zs[p]-this.zs[g]);const h=this.aPos.array,d=this.aRot.array,m=this.aMisc.array;for(let p=0;p<c.length;p++){const g=c[p],v=this.poses[g];h[p*4]=v.x,h[p*4+1]=v.y,h[p*4+2]=v.z,h[p*4+3]=v.size,d[p*4]=v.spin,d[p*4+1]=v.tx,d[p*4+2]=v.ty,d[p*4+3]=this.layer[g],m[p*4]=v.alpha,m[p*4+1]=v.blur,m[p*4+2]=this.round[g],m[p*4+3]=v.stretch}this.mesh.geometry.instanceCount=c.length,this.mesh.visible=c.length>0,this.aPos.needsUpdate=this.aRot.needsUpdate=this.aMisc.needsUpdate=!0,this.aPos.clearUpdateRanges(),this.aRot.clearUpdateRanges(),this.aMisc.clearUpdateRanges(),this.aPos.addUpdateRange(0,Math.max(4,c.length*4)),this.aRot.addUpdateRange(0,Math.max(4,c.length*4)),this.aMisc.addUpdateRange(0,Math.max(4,c.length*4))}}class iS{constructor(e,i=160){X(this,"bits");X(this,"f",[]);X(this,"n",0);X(this,"r",of(7));X(this,"gravity",9);this.bits=new Om(e,i),this.bits.mesh.renderOrder=8;for(let s=0;s<i;s++)this.f.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,spinV:0,tx:0,ty:0,txV:0,tyV:0,size:0,age:1,life:0,floor:-1/0})}get active(){return this.n}spawn(e,i,s,l,c={}){const h=this.r,d=c.speed??3,m=c.up??1.5,p=c.bias??0,g=c.size??.3,v=c.life??1.6,_=c.crumbs??.4,[y,E,b]=c.jitter??[.1,.1,.1],[M,S]=c.dir??[0,1];for(let P=0;P<e;P++){if(this.n>=this.bits.max){let w=0;for(let B=1;B<this.n;B++)this.f[B].age/this.f[B].life>this.f[w].age/this.f[w].life&&(w=B);this.f[w]=this.f[this.n-1],this.n--}const O=this.n++,T=this.f[O],C=h()*Math.PI*2,L=d*(.35+h()*.85);let z=Math.cos(C),H=Math.sin(C);z=z*(1-p)+M*p,H=H*(1-p)+S*p,T.x=i+(h()*2-1)*y,T.y=s+(h()*2-1)*E,T.z=l+(h()*2-1)*b,T.vx=z*L,T.vy=H*L+m*(.5+h()),T.vz=(h()*2-1)*L*.7,T.spin=h()*6.28,T.spinV=(h()*2-1)*9,T.tx=h()*6.28,T.ty=h()*6.28,T.txV=(h()*2-1)*7,T.tyV=(h()*2-1)*7;const D=h()<_;T.size=g*(D?.45+h()*.4:.6+h()*.7),T.age=0,T.life=v*(.7+h()*.6),T.floor=c.floor??-1/0,this.bits.assign(O,(D?Ky:dm)+Math.floor(h()*12),D?.55:.25)}}clear(){this.n=0}update(e,i){const s=this.gravity;for(let l=0;l<this.n;l++){const c=this.f[l];if(c.age+=e,c.age>=c.life){const p=this.n-1;this.f[l]=this.f[p],this.f[p]=c,this.bits.layer[l]=this.bits.layer[p],this.bits.round[l]=this.bits.round[p],this.n--,l--;continue}const h=Math.exp(-e*1.6);c.vx*=h,c.vz*=h,c.vy=c.vy*Math.exp(-e*.6)-s*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.y<c.floor&&(c.y=c.floor,c.vy=Math.abs(c.vy)*.2,c.vx*=.5,c.vz*=.5,c.spinV*=.6,c.txV*=.4,c.tyV*=.4),c.spin+=c.spinV*e,c.tx+=c.txV*e,c.ty+=c.tyV*e;const d=this.bits.poses[l];d.x=c.x,d.y=c.y,d.z=c.z,d.size=c.size,d.spin=c.spin,d.tx=c.tx,d.ty=c.ty;const m=c.age/c.life;d.alpha=Math.min(1,c.age*20)*(1-Math.max(0,(m-.75)/.25)),d.blur=0,d.stretch=Math.min(.5,Math.abs(c.vy)*.02)}this.bits.commit(this.n,i)}}const Mo=3,mm=2,Ao=2.3,wo=1.55,bn=.07,zl=.62,sy=.42,qn=Mo*Ao,Bn=mm*wo,dC=new at(-.4,.9,.45).normalize(),pC=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
void main(){
  vec4 w = modelMatrix*vec4(position, 1.0);
  vW = w.xyz; vO = position; vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,mC=`
uniform vec3 uKeyDir;
uniform vec3 uTint;
uniform float uKind;       // 0 card, 1 floor (compartment AO), 2 lid top (printed), 3 counter, 4 wax
uniform sampler2D uPrint;
uniform vec4 uShadow;      // counter: box centre x, z, half w, half d
uniform float uLidShadow;
uniform float uSeal;
uniform vec4 uVp;          // counter: this stage's viewport in drawing-buffer px (x, y from the bottom, w, h)
uniform vec3 uPaper;       // counter: the page colour around the stage
${$l}
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
void main(){
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(uKeyDir);
  vec3 V = normalize(cameraPosition - vW);
  vec3 alb = uTint;
  float gloss = 16.0, spec = 0.03;
  float edge = 0.0;
  // paperboard: fibres and a faint mottling
  float fib = fbm3(vW.xz*vec2(40.0, 3.0) + vW.y*7.0)*0.5 + fbm3(vW.zy*vec2(30.0, 4.0))*0.5;
  alb *= 0.95 + 0.06*fib;
  if (uKind > 0.5 && uKind < 1.5) {
    // floor of the box: darker in each compartment's corners and along its walls
    vec2 q = vec2(vW.x, vW.z);
    vec2 cell = vec2(${Ao.toFixed(3)}, ${wo.toFixed(3)});
    vec2 f = mod(q + vec2(${(qn/2).toFixed(3)}, ${(Bn/2).toFixed(3)}), cell) - cell*0.5;
    float d = -sdBox(f, cell*0.5);
    alb *= 0.72 + 0.28*smoothstep(0.0, 0.35, d);
  } else if (uKind > 1.5 && uKind < 2.5) {
    vec4 pr = texture2D(uPrint, vUv);
    alb = mix(alb, pr.rgb, pr.a);
  } else if (uKind > 2.5 && uKind < 3.5) {
    // the counter: warm paper with a linen weave, the box's soft shadow
    vec2 q = vW.xz;
    float weave = 0.5 + 0.25*sin(q.x*120.0) + 0.25*sin(q.y*120.0);
    alb *= 0.97 + 0.03*weave + 0.04*(fbm3(q*0.8) - 0.5);
    vec2 sd = max(abs(q - uShadow.xy - vec2(0.25, 0.35)) - uShadow.zw, 0.0);
    float sh = exp(-dot(sd, sd)*1.5);
    alb *= 1.0 - 0.32*sh;
    alb *= 1.0 - 0.15*smoothstep(4.0, 14.0, length(q));
    // melt into the page at the stage's edges (widest toward the receipt column), so there is no seam
    vec2 sp = (gl_FragCoord.xy - uVp.xy)/max(uVp.zw, vec2(1.0));
    float ex = min(smoothstep(0.0, 0.06, sp.x), smoothstep(0.0, 0.22, 1.0 - sp.x));
    float ey = min(smoothstep(0.0, 0.08, sp.y), smoothstep(0.0, 0.08, 1.0 - sp.y));
    edge = 1.0 - ex*ey;
  } else if (uKind > 3.5) {
    // wax: deep red, an embossed three-fold mark, a soft irregular rim
    vec2 q = vO.xz/0.5;
    float r = length(q);
    float bars = 1e9;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      bars = min(bars, sdBox(q - vec2((fi - 1.0)*0.12, (fi - 1.0)*0.2), vec2(0.38, 0.07)) - 0.03);
    }
    float emb = smoothstep(0.02, -0.02, bars);
    float rim = smoothstep(0.72, 0.95, r);
    vec3 h = vec3(-dFdx(emb + rim*0.6), 1.0, -dFdy(emb + rim*0.6));
    n = normalize(mix(n, normalize(vec3(h.x*30.0, 1.0, h.z*30.0)), 0.6));
    alb = mix(vec3(0.42, 0.04, 0.06), vec3(0.62, 0.09, 0.1), emb*0.6 + fib*0.2);
    gloss = 80.0; spec = 0.5;
  }
  float ndl = dot(n, L);
  // warm bounce light off the paperboard: faces turned from the key stay warm card, never grey
  vec3 col = alb*(vec3(1.0, 0.96, 0.9)*max(0.0, (ndl + 0.3)/1.3)*0.88 + vec3(0.78, 0.72, 0.66)*(0.42 + 0.14*n.y));
  col += vec3(1.0)*pow(max(dot(n, normalize(L + V)), 0.0), gloss)*spec;
  col *= 1.0 - uLidShadow;
  col = mix(col, uPaper, edge);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;class vC{constructor(e){X(this,"camera",new yi(30,1,.1,200));X(this,"scene",new gr);X(this,"dpr",1);X(this,"lid",new Ii);X(this,"seal");X(this,"pieces",new Array(lf).fill(null));X(this,"leaving",[]);X(this,"assets");X(this,"burst");X(this,"ray",new hb);X(this,"plane",new Va(new at(0,1,0),-2.2));X(this,"v",new at);X(this,"view",{x:0,y:0,w:1,h:1});X(this,"sealT",-1);X(this,"time",0);X(this,"mats",[]);this.assets=e;const i=(y,E,b={})=>{const M=new Wn({uniforms:{uKeyDir:{value:dC.clone()},uTint:{value:new he(E)},uKind:{value:y},uPrint:{value:null},uShadow:{value:new Je(0,0,qn/2,Bn/2)},uLidShadow:{value:0},uSeal:{value:0},uVp:{value:new Je(0,0,1,1)},uPaper:{value:new he(Ue.paper)},...b},vertexShader:pC,fragmentShader:mC,side:Si});return this.mats.push(M),M},s=i(0,"#efe3cd"),l=i(0,"#e9dcc3"),c=i(1,"#e6d7bb"),h=new hn(new Bi(60,60),i(3,Ue.paper));h.rotation.x=-Math.PI/2,h.position.y=-.001,this.scene.add(h);const d=new hn(new Bi(qn,Bn),c);d.rotation.x=-Math.PI/2,d.position.y=.02,this.scene.add(d);const m=(y,E,b,M,S,P)=>{const O=new hn(new Ns(y,E,b),P);return O.position.set(M,E/2,S),this.scene.add(O),O};m(qn+bn*2,zl,bn,0,Bn/2+bn/2,s),m(qn+bn*2,zl,bn,0,-Bn/2-bn/2,s),m(bn,zl,Bn,qn/2+bn/2,0,s),m(bn,zl,Bn,-qn/2-bn/2,0,s);for(let y=1;y<Mo;y++)m(.035,sy,Bn,-qn/2+y*Ao,0,l);for(let y=1;y<mm;y++)m(qn,sy,.035,0,-Bn/2+y*wo,l);const p=this.printTexture(),g=i(2,"#f1e6d1",{uPrint:{value:p}}),v=new hn(new Ns(qn+bn*2+.04,.05,Bn+bn*2+.04),[s,s,g,l,s,s]);v.position.set(0,.025,(Bn+bn*2)/2+.02);const _=new hn(new Ns(qn+bn*2+.04,.22,.04),s);_.position.set(0,-.08,Bn+bn*2+.04),this.lid.add(v,_),this.lid.position.set(0,zl,-Bn/2-bn),this.scene.add(this.lid),this.seal=new hn(new Dm(.5,.52,.08,48,1),i(4,"#7a0c12")),this.seal.position.set(0,.07,Bn+bn*2-.25),this.lid.add(this.seal),this.burst=new iS(e.atlas,120),this.scene.add(this.burst.bits.mesh)}printTexture(){const i=Math.round(1400*(Bn+bn*2)/(qn+bn*2)),s=document.createElement("canvas");s.width=1400,s.height=i;const l=s.getContext("2d");l.clearRect(0,0,1400,i),l.fillStyle=Ue.paper;const c=1400/2,h=i*.22;l.beginPath(),l.moveTo(c,h-62),l.lineTo(c+74,h+58),l.lineTo(c-74,h+58),l.closePath(),l.moveTo(c,h-8),l.lineTo(c-22,h+34),l.lineTo(c+22,h+34),l.closePath(),l.fill("evenodd"),l.textAlign="center",l.font='800 condensed 150px "Bricolage Grotesque", sans-serif';try{l.fontStretch="condensed"}catch{}l.fillText(Ue.name,1400/2,i*.5),l.font='italic 46px "Instrument Serif", serif',l.fillText("authentic taste of Terengganu",1400/2,i*.61),l.font='500 24px "JetBrains Mono", monospace',l.fillText("SATA · KAMPUNG RAJA, BESUT, TERENGGANU",1400/2,i*.695);const d=new Gy(s);return d.colorSpace=Fn,d.anisotropy=8,d}slotPos(e,i=new at){const s=e%Mo,l=Math.floor(e/Mo);return i.set(-qn/2+(s+.5)*Ao,.05,-Bn/2+(l+.5)*wo)}hitSlot(e,i){const s=this.view,l=new xe((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const c=new at;if(!this.ray.ray.intersectPlane(new Va(new at(0,1,0),-.1),c))return-1;const h=Math.floor((c.x+qn/2)/Ao),d=Math.floor((c.z+Bn/2)/wo);return h<0||h>=Mo||d<0||d>=mm?-1:d*Mo+h}makePiece(e,i){const s=new mr(this.assets.top[e],.16),l=s.aspect;s.setHeight(Math.min(wo*.82,Ao*.84/l)),s.uniforms.uRim.value.set(Ze[e].rim),s.uniforms.uDust.value=Ze[e].dust*.8,s.uniforms.uRelight.value=.6;const c=new Ii;return s.mesh.rotation.x=-Math.PI/2,c.add(s.mesh),this.scene.add(c),{k:e,relief:s,g:c,from:i.clone(),t0:this.time,state:"fly",spin:(Math.random()*2-1)*2.4}}worldFromClient(e,i){if(e<0||i<this.view.y-40||i>this.view.y+this.view.h+40)return new at(qn*.9,3.2,-1);const s=this.view,l=new xe((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const c=new at;return this.ray.ray.intersectPlane(this.plane,c)||c.set(0,2.2,4),c}frame(e,i,s,l){this.time=e,this.view=s;const c=s.w/s.h;this.camera.aspect=c,this.camera.updateProjectionMatrix();const h=_t.pointer,d=_t.box.lid,m=Math.max(13.5,(qn+1.6)/(.536*c)+1.5)*oi(1,.94,d),p=nf.degToRad(oi(52,60,d)+h.y*2),g=nf.degToRad(h.x*4);this.camera.position.set(Math.sin(g)*Math.cos(p)*m,Math.sin(p)*m,Math.cos(g)*Math.cos(p)*m+.6),this.camera.lookAt(0,.3,.3+d*.9);const v=l.getPixelRatio();for(const T of this.mats)T.uniforms.uVp.value.set(s.x*v,(window.innerHeight-s.y-s.h)*v,s.w*v,s.h*v);for(;_t.box.flights.length;){const T=_t.box.flights.shift(),C=this.pieces[T.slot];C&&this.leaving.push({...C,state:"out",t0:e}),this.pieces[T.slot]=this.makePiece(T.k,this.worldFromClient(T.x,T.y))}for(;_t.box.removals.length;){const T=_t.box.removals.shift(),C=this.pieces[T.slot];C&&(this.leaving.push({...C,state:"out",t0:e}),this.pieces[T.slot]=null)}const _=Lm(s.h,this.dpr,this.camera.fov),y=new at;this.pieces.forEach((T,C)=>{if(!T)return;this.slotPos(C,y);const L=e-T.t0,z=_t.reduced?1:dn(L/.75),H=Bl(z),D=oi(T.from.x,y.x,H),w=oi(T.from.z,y.z,H),B=oi(T.from.y,y.y,To(z))+Math.sin(z*Math.PI)*1.6;T.g.position.set(D,B,w),T.g.rotation.set(Math.sin(z*Math.PI)*.35,T.spin*(1-H),Math.sin(z*Math.PI)*.2);const Q=dn((L-.75)/.5),st=z>=1?Math.sin(Q*Math.PI*2.5)*Math.exp(-Q*4)*.22:0;T.g.scale.set(1+st*.5,1-st,1+st*.5),T.state==="fly"&&z>=1&&(T.state="rest",_t.box.placedAt[C]=e,_t.reduced||this.burst.spawn(12,y.x,.35,y.z,{speed:1.8,up:2.2,size:.16,jitter:[.6,.05,.4],life:1,floor:.06})),T.relief.uniforms.uPx.value=_}),this.leaving=this.leaving.filter(T=>{const C=e-T.t0,L=dn(C/.5);return T.g.position.y+=i*6*(1-L*.5),T.g.rotation.y+=i*3,T.relief.opacity=1-gm(L),L>=1?(this.scene.remove(T.g),T.relief.material.dispose(),!1):!0});const E=_t.box;E.lid+=(E.lidTarget-E.lid)*(1-Math.exp(-i*(E.lidTarget>E.lid?3.2:5))),Math.abs(E.lidTarget-E.lid)<.002&&(E.lid=E.lidTarget);const b=Bl(E.lid);this.lid.rotation.x=oi(-2.05,0,b),E.lid>.995&&this.sealT<0&&(this.sealT=e),E.lid<.9&&(this.sealT=-1);const M=this.sealT<0?0:dn((e-this.sealT)/.6);E.seal=M,this.seal.visible=M>0;const S=To(dn(M/.5)),P=M>.5?Math.sin((M-.5)/.5*Math.PI*2)*Math.exp(-((M-.5)/.5)*3)*.35:0;this.seal.position.y=.07+(1-S)*2.5,this.seal.scale.set((1+P*.6)*oi(1.3,1,S),1-P,(1+P*.6)*oi(1.3,1,S)),M>.5&&M-i/.6<=.5&&!_t.reduced&&(this.seal.getWorldPosition(this.v),this.burst.spawn(10,this.v.x,this.v.y+.1,this.v.z,{speed:1.5,up:1.6,size:.12,life:.8,crumbs:1}));const O=rn(b,.6,1)*.45;this.pieces.forEach(T=>T&&T.relief.uniforms.uKey.value.setScalar(1-O)),this.burst.update(i,this.camera),l.render(this.scene,this.camera)}}const gC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,_C=`
uniform sampler2D uCream;
uniform vec2 uRes;
uniform vec2 uFrom;
uniform float uR;
uniform float uTime;
uniform float uRadius;    // card corner radius, px
${$l}
varying vec2 vUv;
void main(){
  float a = uRes.x/uRes.y;
  vec2 p = vec2(vUv.x*a, vUv.y);
  vec2 f = vec2(uFrom.x*a, uFrom.y);
  vec2 d = p - f;
  float ang = atan(d.y, d.x);
  float edge = uR*(1.0 + 0.08*sin(ang*4.0 + uTime*1.3) + 0.05*sin(ang*9.0 - uTime*0.8)) - length(d);
  float aa = 1.5/uRes.y;
  float cov = smoothstep(-aa, aa, edge);
  // rounded card corners
  vec2 px = vUv*uRes;
  vec2 q = abs(px - uRes*0.5) - (uRes*0.5 - uRadius);
  float corner = length(max(q, 0.0)) - uRadius;
  cov *= smoothstep(1.0, -1.0, corner);
  if (cov < 0.003) discard;
  vec2 tq = p*0.5 + vec2(0.0, uTime*0.01) - d*0.08*(1.0 - smoothstep(0.0, 0.5, uR));
  vec3 c = texture2D(uCream, tq).rgb;
  float e = 1.5/1024.0;
  float hC = dot(c, vec3(0.33)), hX = dot(texture2D(uCream, tq + vec2(e, 0.0)).rgb, vec3(0.33)), hY = dot(texture2D(uCream, tq + vec2(0.0, e)).rgb, vec3(0.33));
  float lip = smoothstep(0.0, 0.02, edge)*(1.0 - smoothstep(0.02, 0.07, edge));
  vec3 n = normalize(vec3((hC - hX)*7.0 - dFdx(lip)*uRes.y*0.04, (hC - hY)*7.0 - dFdy(lip)*uRes.y*0.04, 1.0));
  vec3 col = c*(0.86 + 0.22*dot(n, normalize(vec3(-0.4, 0.6, 0.7))));
  col += pow(max(dot(n, normalize(vec3(-0.3, 0.5, 1.0))), 0.0), 60.0)*0.45;
  col *= 1.0 - 0.18*(1.0 - smoothstep(0.0, 0.01, edge));
  gl_FragColor = vec4(col, cov);
  #include <colorspace_fragment>
}
`;class xC{constructor(e,i){X(this,"camera",Jy());X(this,"scene",new gr);X(this,"floodScene",new gr);X(this,"dpr",1);X(this,"relief");X(this,"shadow");X(this,"g",new Ii);X(this,"tilt",new Ii);X(this,"bits");X(this,"flood");X(this,"k");X(this,"hover",0);X(this,"r",0);this.k=i;const s=Ze[i];this.relief=new mr(e.whole[i],.34),this.relief.uniforms.uRim.value.set(s.rim),this.relief.uniforms.uRimStr.value=s.dark?.5:.3,this.relief.uniforms.uDust.value=s.dust,this.tilt.add(this.relief.mesh),this.g.add(this.tilt),this.shadow=new eS(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000":"#3a2208"),this.scene.add(this.shadow.mesh,this.g),this.bits=new Om(e.atlas,6);for(let l=0;l<6;l++)this.bits.assign(l,i*12+(l*5+i)%12,s.round[(l*5+i)%12]);this.scene.add(this.bits.mesh),this.flood=new hn(new Bi(2,2),new Wn({uniforms:{uCream:{value:e.cream[i]},uRes:{value:new xe},uFrom:{value:new xe(.5,.5)},uR:{value:0},uTime:{value:0},uRadius:{value:18}},vertexShader:gC,fragmentShader:_C,transparent:!0,depthTest:!1,depthWrite:!1,...hf})),this.flood.frustumCulled=!1,this.floodScene.add(this.flood)}frame(e,i,s,l){const c=_t.cards[this.k];this.hover+=(c.target-this.hover)*(1-Math.exp(-i*(c.target>this.hover?5:3.5))),i===.016&&c.hover===1&&(this.hover=1),c.hover=this.hover;const h=this.hover,d=pm(s.w,s.h);this.camera.aspect=d.aspect,this.camera.updateProjectionMatrix(),this.camera.position.set(0,0,12),this.camera.lookAt(0,0,0);const m=this.flood.material.uniforms;m.uRes.value.set(s.w,s.h),m.uFrom.value.set(dn(c.px,0,1),dn(1-c.py,0,1)),this.r=oi(this.r,h>.02?1.6:0,1-Math.exp(-i*(h>.02?2.4:4))),m.uR.value=this.r*gm(h),m.uTime.value=e;const p=d.visW*.74,g=Math.min(p/this.relief.aspect,d.visH*.36);this.relief.setHeight(g),this.relief.uniforms.uPx.value=Lm(d.h,this.dpr),this.relief.uniforms.uTime.value=e;const v=J_(h,1.4);this.g.position.set(0,oi(-d.visH*.04,d.visH*.02,v)+Math.sin(e*1.1+this.k)*.03*h,v*1.6),this.g.scale.setScalar(oi(.92,1.08,v)),this.tilt.rotation.set(-(c.py-.5)*.5*h,(c.px-.5)*.7*h,0),this.shadow.fit(this.relief),this.shadow.mesh.position.set(.1,this.g.position.y-g*.22-v*.25,-1),this.shadow.uniforms.uOpacity.value=.18+.18*h,this.shadow.uniforms.uBlur.value=3+v*2.5;for(let _=0;_<6;_++){const y=this.bits.poses[_],E=_/6*Math.PI*2+.4,b=(_%2?.56:.42)*d.visW*J_(Math.max(0,h*1.15-_*.03),1.6);y.x=Math.cos(E)*b*.9,y.y=this.g.position.y+Math.sin(E)*b*.75*d.visH/d.visW,y.z=.5+_%3*.6,y.size=Ze[this.k].bitSize[(_*5+this.k)%12]*g*1.4*h,y.spin=e*.4*(_%2?1:-1)+_,y.tx=Math.sin(e*.7+_)*.3,y.ty=Math.cos(e*.6+_)*.3,y.alpha=dn(h*2-.1),y.blur=0,y.stretch=0}this.bits.commit(6,this.camera),h>.005&&l.render(this.floodScene,this.camera),l.render(this.scene,this.camera)}}const yC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,SC=`
uniform vec2 uRes;
uniform float uTime;
uniform float uLead;
uniform float uReveal;
uniform float uFlowT;
uniform vec2 uOrigin;
uniform sampler2D uCream;
uniform vec3 uC;
uniform vec3 uC2;
uniform float uDark;
varying vec2 vUv;
${$y}

float lumA(vec2 q){ return dot(texture2D(uCream, q).rgb, vec3(0.299, 0.587, 0.114)); }

void main(){
  vec2 uv = vUv;
  float a = uRes.x/uRes.y;
  float aa = 2.0/uRes.y;
  float t = uTime;
  vec2 p = vec2(uv.x*a, uv.y);
  float lf = leadField(uv, a, t, uOrigin);
  float dl = uLead - lf;
  float dr = uReveal - revealField(uv, a, t);
  float inL = smoothstep(-aa, aa, dl);
  float inR = smoothstep(-aa, aa, dr);
  float cov = inL*(1.0 - inR);

  // ---- surface: the cream photo, pushed outward from the tear while it spreads, dragged down while it slides ----
  vec2 d = (uv - uOrigin)*vec2(a, 1.0);
  float r = length(d);
  vec2 radial = d/max(r, 1e-3);
  vec2 w = vec2(fbm3(p*1.6 + vec2(0.0, uFlowT*0.3)), fbm3(p*1.6 + vec2(5.2, 1.3 - uFlowT*0.3))) - 0.5;
  vec2 q = p*0.62 - radial*uFlowT*0.08*(1.0 - inR) + vec2(0.0, uFlowT*0.05) + w*0.12;
  q += radial*0.05*sin(r*9.0 - uFlowT*2.0);
  vec3 photo = texture2D(uCream, q).rgb;
  vec3 base = mix(uC2, uC, 0.5) * 0.25 + photo*0.75;

  // lips: the filling heaps up along the lead edge and along the slide edge (surface tension)
  float lip = smoothstep(0.0, 0.01, dl)*(1.0 - smoothstep(0.01, 0.06, dl));
  float lipR = smoothstep(0.0, 0.008, -dr)*(1.0 - smoothstep(0.008, 0.05, -dr));
  float e = 1.5/1024.0;
  float hC = lumA(q), hX = lumA(q + vec2(e, 0.0)), hY = lumA(q + vec2(0.0, e));
  vec3 n = normalize(vec3((hC - hX)*7.0 - dFdx(lip + lipR)*uRes.y*0.06, (hC - hY)*7.0 - dFdy(lip + lipR)*uRes.y*0.06, 1.0));
  float diff = 0.84 + 0.24*dot(n, normalize(vec3(-0.45, 0.55, 0.7)));
  float spec = pow(max(dot(n, normalize(vec3(-0.3, 0.5, 1.0))), 0.0), 70.0);
  float sheen = pow(max(dot(n, normalize(vec3(0.4, -0.2, 1.0))), 0.0), 12.0);
  vec3 col = base*diff + vec3(1.0)*spec*mix(0.55, 0.4, uDark) + vec3(1.0)*sheen*0.04;
  // thinner, darker skin right at the edges
  col *= 1.0 - 0.2*(1.0 - smoothstep(0.0, 0.006, dl))*inL;
  col *= 1.0 - 0.15*(1.0 - smoothstep(0.0, 0.006, -dr))*(1.0 - inR);

  // shadow the filling throws on the page ahead of the lead edge
  float actv = smoothstep(-0.1, 0.02, uLead)*(1.0 - smoothstep(1.05, 1.25, uReveal));
  float ahead = smoothstep(0.06, 0.0, -dl)*(1.0 - inL);
  float under = smoothstep(0.05, 0.0, dr)*inR*inL;
  float sh = max(ahead*0.22, under*0.2)*actv;

  float alpha = cov + (1.0 - cov)*sh;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col*cov/max(alpha, 1e-4), alpha);
  #include <colorspace_fragment>
}
`;class MC{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uRes:{value:new xe(1,1)},uTime:{value:0},uLead:{value:-1},uReveal:{value:-1},uFlowT:{value:0},uOrigin:{value:new xe(.5,.45)},uCream:{value:e},uC:{value:new he},uC2:{value:new he},uDark:{value:0}};const i=new Wn({uniforms:this.uniforms,vertexShader:yC,fragmentShader:SC,depthTest:!1,depthWrite:!1,transparent:!0,...hf});this.mesh=new hn(new Bi(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100}dress(e,i,s,l){this.uniforms.uCream.value=e,this.uniforms.uC.value.set(i),this.uniforms.uC2.value.set(s),this.uniforms.uDark.value=l?1:0}}const Yi=14,EC=`
attribute float aSide;
attribute float aAlong;
attribute float aAlpha;
varying float vSide;
varying float vAlong;
varying float vAlpha;
void main(){
  vSide = aSide;
  vAlong = aAlong;
  vAlpha = aAlpha;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0);
}
`,TC=`
uniform vec3 uColor;
uniform vec3 uRim;
varying float vSide;
varying float vAlong;
varying float vAlpha;
void main(){
  float s = abs(vSide);
  float body = smoothstep(1.0, 0.7, s);
  // a round tube: lit on the upper-left edge, a soft core highlight
  float shade = 0.72 + 0.34*sqrt(max(0.0, 1.0 - s*s)) + 0.12*(-vSide);
  vec3 col = uColor*shade + uRim*pow(max(0.0, 1.0 - abs(vSide + 0.35)*2.2), 6.0)*0.35;
  // a fibrous look along the strand
  col *= 0.94 + 0.06*sin(vAlong*90.0 + vSide*3.0);
  float a = body*vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;class bC{constructor(e=9,i=3){X(this,"mesh");X(this,"uniforms");X(this,"list",[]);X(this,"pos");X(this,"alpha");X(this,"aPos");X(this,"aAlpha");X(this,"tmp",new at);X(this,"cam",new at);X(this,"n");this.n=e;const s=of(i);for(let p=0;p<e;p++)this.list.push({yL:(s()*2-1)*.32,yR:(s()*2-1)*.32,w0:.012+s()*.02,snapAt:.08+s()*.34,snapped:!1,snapT:0,snapLen:0});const l=e*2*(Yi+1)*2;this.pos=new Float32Array(l*3),this.alpha=new Float32Array(l);const c=new Float32Array(l),h=new Float32Array(l),d=[];for(let p=0;p<e*2;p++)for(let g=0;g<=Yi;g++){const v=(p*(Yi+1)+g)*2;c[v]=-1,c[v+1]=1,h[v]=h[v+1]=g/Yi,g<Yi&&d.push(v,v+1,v+2,v+1,v+3,v+2)}const m=new va;this.aPos=new ei(this.pos,3).setUsage(Hl),this.aAlpha=new ei(this.alpha,1).setUsage(Hl),m.setAttribute("position",this.aPos),m.setAttribute("aSide",new ei(c,1)),m.setAttribute("aAlong",new ei(h,1)),m.setAttribute("aAlpha",this.aAlpha),m.setIndex(d),this.uniforms={uColor:{value:new he("#f2dfae")},uRim:{value:new he("#fff")}},this.mesh=new hn(m,new Wn({uniforms:this.uniforms,vertexShader:EC,fragmentShader:TC,transparent:!0,depthWrite:!1,side:Si})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}reset(){for(const e of this.list)e.snapped=!1}update(e,i,s,l,c,h,d=1){h.getWorldPosition(this.cam);const m=new at,p=new at;let g=!1;for(let v=0;v<this.n;v++){const _=this.list[v];e(_.yL,m),i(_.yR,p),!_.snapped&&l>_.snapAt&&(_.snapped=!0,_.snapT=c,_.snapLen=m.distanceTo(p)),_.snapped&&l<_.snapAt*.3&&(_.snapped=!1);const y=m.distanceTo(p),E=l>.004?d:0;if(_.snapped){const b=c-_.snapT,M=Math.exp(-b*5)*Math.cos(b*18),S=Math.max(.15,.5+.5*M)*Math.min(_.snapLen,s*.4)*.5,P=_.w0*s*.9,O=Math.max(0,1-b/1.6);this.loose(v*2,m,p,S,P,E*O),this.loose(v*2+1,p,m,S,P,E*O)}else{const b=_.w0*s*Math.min(1.4,Math.sqrt(.05/Math.max(.02,l)))*.8,M=y*.18+s*.02;this.ribbon(v*2,m,p,0,.5,M,b,E,!0),this.ribbon(v*2+1,p,m,0,.5,M,b,E,!1)}E>0&&(g=!0)}this.aPos.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.mesh.visible=g}ribbon(e,i,s,l,c,h,d,m,p){for(let g=0;g<=Yi;g++){const v=l+(c-l)*g/Yi,_=this.tmp.lerpVectors(i,s,v);_.y-=h*4*v*(1-v);const y=1-.55*Math.sin(Math.PI*Math.min(1,v*2)*.5)**2;this.write(e,g,_,i,s,d*y,m*1)}}loose(e,i,s,l,c,h){const d=new at().subVectors(s,i).normalize();for(let m=0;m<=Yi;m++){const p=m/Yi,g=this.tmp.copy(i).addScaledVector(d,l*p);g.y-=l*.6*p*p,this.write(e,m,g,i,s,c*(1-p*.85),h*(1-p*.3))}}write(e,i,s,l,c,h,d){const m=new at().subVectors(c,l).normalize(),p=new at().subVectors(this.cam,s).normalize(),g=new at().crossVectors(m,p).normalize().multiplyScalar(h),v=(e*(Yi+1)+i)*2;this.pos[v*3]=s.x-g.x,this.pos[v*3+1]=s.y-g.y,this.pos[v*3+2]=s.z-g.z,this.pos[v*3+3]=s.x+g.x,this.pos[v*3+4]=s.y+g.y,this.pos[v*3+5]=s.z+g.z,this.alpha[v]=this.alpha[v+1]=d}}const AC=o=>1/(1+.05*Math.max(1,o));class wC{constructor(e,i){X(this,"group",new Ii);X(this,"tilt",new Ii);X(this,"whole");X(this,"halves");X(this,"halfGroups",[new Ii,new Ii]);X(this,"strands");X(this,"shadow");X(this,"synthetic");X(this,"objH",1);X(this,"closed",[new xe,new xe]);X(this,"edge",[0,0]);X(this,"gap",0);X(this,"info");X(this,"k");X(this,"sq",0);X(this,"sqV",0);this.k=i;const s=Ze[i];this.whole=new mr(e.whole[i],.34);const l=e.torn[i];this.info=e.manifest.torn[i],this.synthetic=!l,l?this.halves=[new mr(l[0],.34),new mr(l[1],.34)]:(this.halves=[new mr(e.whole[i],.34),new mr(e.whole[i],.34)],this.halves[0].seam(-1,.5,.02),this.halves[1].seam(1,.5,.02));for(const c of[this.whole,...this.halves])c.uniforms.uRim.value.set(s.rim),c.uniforms.uCrumb.value.set(s.crumb),c.uniforms.uRimStr.value=s.dark?.5:.3,c.uniforms.uDust.value=s.dust;this.halfGroups[0].add(this.halves[0].mesh),this.halfGroups[1].add(this.halves[1].mesh),this.strands=new bC(9,11+i),this.strands.uniforms.uColor.value.set(s.crumb),this.strands.uniforms.uRim.value.set(s.rim),this.shadow=new eS(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000000":"#3a2208"),this.tilt.add(this.whole.mesh),this.group.add(this.tilt)}setHeight(e){if(this.objH=e,this.whole.setHeight(e/AC(this.whole.aspect)),this.shadow.fit(this.whole),this.synthetic){for(const i of this.halves)i.setHeight(this.whole.height);this.closed[0].set(0,0),this.closed[1].set(0,0),this.edge=[0,0],this.gap=0}else{const i=this.info,s=e;this.gap=i.gap*s,i.halves.forEach((l,c)=>{this.halves[c].setHeight(l.hh*s);const h=(c===0?1:-1)*this.gap*.5;this.closed[c].set(l.cx*s+h,l.cy*s),this.edge[c]=(l.edgeU-.5)*this.halves[c].width})}}anchor(e,i,s){const l=this.halves[e];return s.set(this.edge[e]+(e===0?-1:1)*l.width*.02,i*this.objH*.9,l.amp*.12),l.mesh.localToWorld(s)}setPx(e){for(const i of[this.whole,...this.halves])i.uniforms.uPx.value=e}setTime(e){for(const i of[this.whole,...this.halves])i.uniforms.uTime.value=e}spring(e){return this.sqV+=(-260*this.sq-13*this.sqV)*e,this.sq+=this.sqV*e,this.sq}}const Pl=Ze.length,ry=20,RC=12,Ba=.12;class CC{constructor(e,i){X(this,"camera",Jy());X(this,"sceneA",new gr);X(this,"sceneB",new gr);X(this,"sceneF",new gr);X(this,"sceneT",new gr);X(this,"bgA");X(this,"bgB");X(this,"flood");X(this,"rigs");X(this,"bits");X(this,"homes",[]);X(this,"words");X(this,"burst");X(this,"L");X(this,"layKey","");X(this,"pastryY",0);X(this,"pastryX",0);X(this,"wordY",.55);X(this,"wordCap",.3);X(this,"setA",-1);X(this,"setB",-1);X(this,"lastU",0);X(this,"lastA",-1);X(this,"lastPull",0);X(this,"lastE",1);X(this,"settleK",-1);X(this,"settleT",0);X(this,"shedT",0);X(this,"dpr",1);X(this,"push",{x:0,y:0});X(this,"assets");X(this,"v",new at);X(this,"lastLand",1);this.assets=e;const s=new ib(new Uint8Array(4),1,1);s.needsUpdate=!0,this.bgA=new ay(s),this.bgB=new ay(s),this.bgB.uniforms.uMask.value=1,ju(this.bgB.mesh,1),this.flood=new MC(s),this.sceneA.add(this.bgA.mesh),this.sceneB.add(this.bgB.mesh),this.sceneF.add(this.flood.mesh),this.rigs=Ze.map((l,c)=>new wC(e,c)),this.words=Ze.map(l=>uC(l.word,i)),this.L=pm(1440,900),this.bits=Ze.map(()=>new Om(e.atlas,ry)),this.burst=new iS(e.atlas,180),this.sceneT.add(this.burst.bits.mesh)}setDpr(e){this.dpr=e}pastryRect(e){const i=this.rigs[dn(Math.round(_t.hero.pos),0,Pl-1)],s=this.L,l=i.whole.width/s.visW*e.w,c=i.objH/s.visH*e.h,h=(.5-this.pastryY/s.visH)*e.h;return{x:(.5+this.pastryX/s.visW)*e.w-l/2,y:h-c/2,w:l,h:c}}relayout(e){const i=pm(e.w,e.h);this.L=i,this.camera.aspect=i.aspect,this.camera.updateProjectionMatrix();const s=`${Math.round(e.w/24)}x${Math.round(e.h/24)}`;if(s===this.layKey)return;this.layKey=s,this.setA=this.setB=-9,this.pastryY=i.mobile?i.visH*.07:-i.visH*.035,this.pastryX=i.mobile?0:i.visW*.06;const l=i.mobile?i.visW*.86:Math.min(i.visW*.44,i.visH*.92),c=(i.mobile?.3:.42)*i.visH;this.rigs.forEach(d=>{const m=d.whole.aspect*.97;d.setHeight(Math.min(l/m,c))}),this.wordCap=i.mobile?.14:.29,this.wordY=.5+this.pastryY/i.visH+(i.mobile?.12:.075);const h=i.mobile?[[-1.1,-1.1,1.1,-.25],[-1.1,.8,1.1,1.1]]:[[-1.05,-.75,-.42,.55],[-.5,-1.05,1.05,-.62],[-1.05,.82,1.05,1.05]];this.bits.forEach((d,m)=>{const p=this.rigs[m];this.homes[m]=eC(101+m*31,i.mobile?RC:ry,i,m,p.objH*1.25,{avoid:h,keepOut:p.whole.width/i.visW*1.05,cx:this.pastryX/i.visW*2}),this.homes[m].forEach((g,v)=>d.assign(v,m*12+g.cell,Ze[m].round[g.cell]))})}dressBackdrop(e,i,s){const l=Ze[i];e.dress(l.bg,l.bg2,l.rim,l.dark,l.motes,l.moteCol),e.setWord(this.words[i],l.wordCol,l.dark?.9:.95);const c=this.words[i],d=Math.min(this.wordCap*s.h,s.w*(this.L.mobile?.92:.95)/c.ratio)*c.ratio/c.inkF,m=d/c.texAspect;e.uniforms.uWordRect.value.set(.5-d/s.w/2,this.wordY-m/s.h/2,d/s.w,m/s.h);const p=this.rigs[i],g=this.L;e.uniforms.uPastry.value.set(.5+this.pastryX/g.visW,.5+this.pastryY/g.visH,p.whole.width*.45/g.visW,p.objH*.5/g.visH)}place(e,i){e.parent!==i&&(i?i.add(e):e.removeFromParent())}assign(e,i,s){if(!(e===this.setA&&i===this.setB)){if(this.setA=e,this.setB=i,this.dressBackdrop(this.bgA,e,s),i>=0){this.dressBackdrop(this.bgB,i,s);const l=Ze[i];this.flood.dress(this.assets.cream[i],l.flood,l.flood2,l.dark)}this.bgB.mesh.visible=i>=0,this.flood.mesh.visible=i>=0;for(let l=0;l<Pl;l++){const c=this.rigs[l],h=l===e?this.sceneA:l===i?this.sceneB:null;this.place(c.group,h),this.place(c.shadow.mesh,h),this.place(this.bits[l].mesh,h),this.place(c.halfGroups[0],l===e?this.sceneT:null),this.place(c.halfGroups[1],l===e?this.sceneT:null),this.place(c.strands.mesh,l===e?this.sceneT:null),ju(c.group,l===i?2:0),ju(c.shadow.mesh,l===i?2:0),ju(this.bits[l].mesh,l===i?2:0)}}}toWorld(e,i,s){const l=this.L;return{x:((e-s.x)/s.w-.5)*l.visW,y:-((i-s.y)/s.h-.5)*l.visH}}poseArrive(e,i,s,l){const c=this.rigs[e],h=this.L,d=_t.pointer,m=To(rn(i,0,.42)),p=rn(i,.42,1),g=c.spring(l),v=i<.42?-.1*rn(i,.25,.42):Math.sin(p*Math.PI*3)*Math.exp(-p*4.5)*.2,_=dn(v+g,-.25,.3);c.group.position.set(this.pastryX,this.pastryY+(1-m)*h.visH*.75-_*c.objH*.5+Math.sin(s*.9)*.025,0),c.group.scale.set(1+_*.6,1-_,1),c.group.rotation.set(0,0,(1-m)*.25);const y=_t.hero.hover;if(c.tilt.rotation.set(-d.y*(.06+y*.08),d.x*(.18+y*.12)+Math.sin(s*.35)*.03,Math.sin(s*.5)*.012),c.whole.opacity=1,c.whole.uniforms.uBlur.value=(1-m)*1.5,c.shadow.mesh.position.set(this.pastryX+.05*c.objH,this.pastryY-c.objH*.12,-c.whole.amp*.6),c.shadow.uniforms.uOpacity.value=(Ze[e].dark?.5:.24)*rn(i,.3,.6),i>=1){this.settleK!==e&&(this.settleK=e,this.settleT=s-.2);const E=(s-this.settleT)%6.5/1.3;c.whole.uniforms.uSweep.value=E<1?oi(-.3,1.3,Bl(E)):-1}else c.whole.uniforms.uSweep.value=-1;return p}poseBits(e,i,s,l){const c=this.bits[e],h=this.homes[e];if(!h)return;const d=this.L,m=rn(i,.25,1);for(let p=0;p<h.length;p++){const g=h[p],v=c.poses[p];nC(g,l,v,this.push);const _=Math.atan2(g.y-this.pastryY,g.x-this.pastryX),y=Math.cos(_),E=Math.sin(_);if(m<1){const b=p*7%11/11*.35,M=lE(rn(m,b,b+.6));v.x+=y*(1-M)*d.visW*.7,v.y+=E*(1-M)*d.visW*.7,v.spin+=(1-M)*4,v.alpha=rn(m,b,b+.08),v.blur+=(1-M)*1.5}if(s>0){const b=p*5%9/9*.2,M=To(rn(s,b,b+.7));v.x+=y*M*d.visW*.8,v.y+=E*M*d.visW*.8,v.z+=M*2.5,v.spin+=M*4,v.blur+=M*2.5,v.stretch=Math.max(v.stretch,M*.6)}}c.commit(h.length,this.camera)}poseHalves(e,i,s,l,c){const h=this.rigs[e],d=this.L,m=_t.pointer;for(let p=0;p<2;p++){const g=h.halfGroups[p],v=p===0?-1:1;if(g.visible=c,!c)continue;const _=h.closed[p];g.position.set(this.pastryX+_.x+v*(i+s*d.visW*.6),this.pastryY+_.y+s*d.visH*.05-s*s*d.visH*.32,s*2.2),g.rotation.set(-m.y*.08+s*.3,m.x*.2+v*s*.7,v*(s*.75+Math.min(i/h.objH,.3)*.25));const y=h.halves[p];y.opacity=1,y.uniforms.uBlur.value=s*3,y.uniforms.uTime.value=l}}frame(e,i,s,l){this.relayout(s);const c=this.L,h=dn(_t.hero.pos,0,Pl-1);let d=Math.floor(h),m=h-d;d>=Pl-1&&(d=Pl-1,m=0);const p=m>1e-4?d+1:-1;this.assign(d,p,s);const g=Lm(c.h,this.dpr);this.rigs.forEach(L=>L.setPx(g));const v=_t.pointer;this.camera.position.set(v.x*.3,v.y*.16,12),this.camera.lookAt(0,0,0),this.push.x=v.x*c.visW*.5,this.push.y=v.y*c.visH*.5;for(const L of[this.bgA,this.bgB])L.uniforms.uRes.value.set(s.w,s.h),L.uniforms.uTime.value=e,L.uniforms.uMouse.value.set(v.x,v.y);const _=d===0&&p<0?_t.intro:1;this.bgA.uniforms.uWordIn.value=rn(_,.25,1),this.bgA.uniforms.uShadow.value=rn(_,.3,.6);const y=this.rigs[d];y.setTime(e);const E=m>=Ba,b=p<0&&_>=1?_t.hero.pull:0,M=Math.abs(b)>.015;this.poseArrive(d,_,e,i);const S=rn(m,0,Ba);S>0&&(y.group.scale.x*=1+.07*To(S),y.group.scale.y*=1-.11*To(S),y.group.position.x+=Math.sin(e*70)*.012*S),y.whole.opacity=E||M?0:1;const P=gm(rn(m,Ba,.62)),O=M?Math.abs(b)*y.objH*.2:E?rn(m,Ba,.2)*y.objH*.25:0;if(this.poseHalves(d,O,P,e,E||M),E||M){const L=(O*2+P*c.visW*1.2)/y.objH;y.strands.update((z,H)=>y.anchor(0,z,H),(z,H)=>y.anchor(1,z,H),y.objH,L,e,this.camera,1-rn(m,.4,.6))}else y.strands.mesh.visible=!1;y.shadow.uniforms.uOpacity.value*=1-rn(m,Ba,.3),this.bgA.uniforms.uShadow.value*=1-rn(m,Ba,.3),this.poseBits(d,_,rn(m,Ba,.6),e);const T=this.pastryY,C=this.pastryX;for(d===this.lastA&&this.lastU<Ba&&m>=Ba&&!_t.reduced&&this.burst.spawn(80,C,T,y.whole.amp*.4,{speed:6,up:2.5,size:y.objH*.1,jitter:[y.objH*.1,y.objH*.3,.2],crumbs:.45,life:1.8}),p<0&&Math.abs(this.lastPull)<.05&&Math.abs(b)>=.05&&this.burst.spawn(16,C,T,y.whole.amp*.4,{speed:2.5,up:1.5,size:y.objH*.08,jitter:[.05,y.objH*.3,.1]}),p<0&&_>=1&&this.lastE<1&&!_t.reduced&&this.burst.spawn(18,C,T-y.objH*.45,.4,{speed:2.6,up:1.2,size:y.objH*.07,jitter:[y.whole.width*.35,.05,.3],life:1.2});_t.hero.crunch.length;){const L=_t.hero.crunch.shift(),z=this.toWorld(L.x,L.y,s);L.kind==="crunch"?(y.sqV+=2.6,this.burst.spawn(28,z.x,z.y,y.whole.amp*.5,{speed:4,up:2.2,size:y.objH*.085,jitter:[.1,.1,.2],crumbs:.5})):this.burst.spawn(3,z.x,z.y,y.whole.amp*.5,{speed:1,up:.5,size:y.objH*.07,jitter:[.2,.1,.1]})}if(_t.hero.hover>.5&&p<0&&!_t.reduced&&(this.shedT+=i,this.shedT>.35)){this.shedT=0;const L=Math.random()*2-1;this.burst.spawn(1,C+L*y.whole.width*.35,T+y.objH*(.1+Math.random()*.25),y.whole.amp*.5,{speed:.6,up:.2,size:y.objH*.07,jitter:[.05,.05,.05],life:2.2})}if(this.lastU=m,this.lastA=d,this.lastPull=b,this.lastE=p<0?_:1,p>=0){const L=oi(-.06,1.18,Bl(rn(m,.13,.6))),z=oi(-.3,1.32,Bl(rn(m,.5,.97))),H=this.flood.uniforms;H.uRes.value.set(s.w,s.h),H.uOrigin.value.set(.5+C/c.visW,.5+T/c.visH),H.uTime.value=e,H.uLead.value=L,H.uReveal.value=z,H.uFlowT.value=m*3+e*.05,this.bgB.uniforms.uReveal.value=z;const D=rn(m,.55,1);this.bgB.uniforms.uWordIn.value=rn(D,.25,1),this.bgB.uniforms.uShadow.value=rn(D,.3,.6),this.rigs[p].setTime(e),this.poseArrive(p,D,e,i),this.poseBits(p,D,0,e),this.lastLand<.42&&D>=.42&&!_t.reduced&&this.burst.spawn(16,C,T-this.rigs[p].objH*.45,.4,{speed:2.6,up:1.2,size:this.rigs[p].objH*.07,jitter:[this.rigs[p].whole.width*.35,.05,.3],life:1.2}),this.lastLand=D}else this.lastLand=1;this.burst.update(i,this.camera),l.render(this.sceneA,this.camera),p>=0&&(l.clearDepth(),l.render(this.sceneB,this.camera),l.render(this.sceneF,this.camera)),l.clearDepth(),l.render(this.sceneT,this.camera)}pastryScreen(e){return this.v.set(this.pastryX,this.pastryY,0).project(this.camera),{x:e.x+(this.v.x*.5+.5)*e.w,y:e.y+(.5-this.v.y*.5)*e.h}}}const oy='"Bricolage Grotesque", "Arial Narrow", sans-serif';class DC{constructor(e){X(this,"renderer");X(this,"assets");X(this,"hero");X(this,"box");X(this,"cards",[]);X(this,"targets",[]);X(this,"dpr",1);X(this,"maxDpr",1.75);X(this,"drewLast",!0);X(this,"last",0);X(this,"slow",0);X(this,"fast",0);X(this,"stop",null);X(this,"disposed",!1);X(this,"onPointer",e=>{_t.pointer.tx=e.clientX/window.innerWidth*2-1,_t.pointer.ty=-(e.clientY/window.innerHeight*2-1),_t.pointer.cx=e.clientX,_t.pointer.cy=e.clientY});X(this,"onResize",()=>this.resize());this.renderer=new ZR({canvas:e,antialias:!0,alpha:!0,stencil:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Fn,this.renderer.toneMapping=ja;const i=window.innerWidth<760;this.maxDpr=Math.min(window.devicePixelRatio||1,i?1.5:1.75),this.dpr=i?Math.min(this.maxDpr,1.25):this.maxDpr,this.resize()}async init(e){performance.mark("tg-init"),await Promise.race([document.fonts.load(nS(200,oy)),new Promise(i=>setTimeout(i,2500))]),this.assets=await JR(this.renderer.capabilities.getMaxAnisotropy(),i=>e(i*.85)),!this.disposed&&(performance.measure("tg-assets","tg-init"),this.hero=new CC(this.assets,oy),this.box=new vC(this.assets),this.cards=Array.from({length:Cs},(i,s)=>new xC(this.assets,s)),this.applyDpr(),e(.88),await this.warm(e),!this.disposed&&(performance.measure("tg-warm","tg-init"),this.refreshTargets(),window.addEventListener("pointermove",this.onPointer,{passive:!0}),window.addEventListener("resize",this.onResize),this.last=performance.now(),this.stop=Ls(i=>this.frame(i))))}async warm(e){const i=this.renderer,s=window.innerWidth,l=window.innerHeight,c={x:0,y:0,w:s,h:l},h={hero:_t.hero.pos,pull:_t.hero.pull,intro:_t.intro,turns:_t.turns.p,cut:_t.cut.p,cards:_t.cards.map(p=>p.hover),lid:_t.box.lid};i.setViewport(0,0,s,l),i.setScissor(0,0,2,2),i.setScissorTest(!0);const d=()=>new Promise(p=>setTimeout(p,0)),m=[];_t.intro=1;for(let p=0;p<Cs-1;p++)m.push(()=>{_t.hero.pos=p+.4,this.hero.frame(.5,.016,c,i),_t.hero.pos=p+.8,this.hero.frame(.6,.016,c,i),_t.hero.pos=p,this.hero.frame(.7,.016,c,i)});m.push(()=>{_t.hero.pull=.5,this.hero.frame(.8,.016,c,i),_t.hero.pull=0}),m.push(()=>{_t.box.lid=.5,this.box.frame(.5,.016,c,i)}),m.push(()=>{this.cards.forEach((p,g)=>{_t.cards[g].hover=1,p.frame(.5,.016,c,i)})});for(let p=0;p<m.length;p++){const g=performance.now();if(i.clear(!0,!0,!0),m[p](),i.getContext().finish(),performance.measure(`tgw ${p}`,{start:g,end:performance.now()}),e(.88+.12*(p+1)/m.length),await d(),this.disposed)return}_t.hero.pos=h.hero,_t.hero.pull=h.pull,_t.intro=h.intro,_t.turns.p=h.turns,_t.cut.p=h.cut,_t.box.lid=h.lid,_t.cards.forEach((p,g)=>p.hover=h.cards[g]),i.setScissorTest(!1),i.clear(!0,!0,!0)}refreshTargets(){const e=[];document.querySelectorAll("[data-stage]").forEach(i=>{const s=i.dataset.stage,l=Number(i.dataset.k??0),c=s==="hero"?this.hero:s==="box"?this.box:s==="card"?this.cards[l]:null;c&&e.push({kind:s,k:l,el:i,scene:c})}),this.targets=e}resize(){this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.refreshTargets()}applyDpr(){this.hero?.setDpr(this.dpr);for(const e of[this.box,...this.cards])e&&(e.dpr=this.dpr)}adapt(e){e>24?this.slow++:this.slow=Math.max(0,this.slow-1),e<14?this.fast++:this.fast=0,this.slow>(this.maxDpr<=1.5?20:45)&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.resize(),this.applyDpr()):this.fast>240&&this.dpr<this.maxDpr&&(this.dpr=Math.min(this.maxDpr,this.dpr+.25),this.fast=0,this.resize(),this.applyDpr())}frame(e){const i=Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e;const s=e/1e3;this.adapt(i*1e3);const l=_t.pointer,c=1-Math.exp(-i*4);l.x+=(l.tx-l.x)*c,l.y+=(l.ty-l.y)*c,_t.ready&&(_t.intro=_t.reduced?1:Math.min(1,_t.intro+i/1.5)),_t.reduced?_t.hero.pos=_t.hero.target:_t.hero.pos=cE(_t.hero.pos,dn(_t.hero.target,0,Cs-1),i,.62);const h=this.renderer,d=window.innerWidth,m=window.innerHeight,p=[];for(const g of this.targets){const v=g.el.getBoundingClientRect();v.bottom<=0||v.top>=m||v.right<=0||v.left>=d||v.width<2||v.height<2||p.push({tg:g,rect:v})}if(!(!p.length&&!this.drewLast)){h.setScissorTest(!1),h.clear(!0,!0,!0),this.drewLast=p.length>0;for(const{tg:g,rect:v}of p){const _=Math.max(0,v.left),y=Math.min(d,v.right),E=Math.max(0,v.top),b=Math.min(m,v.bottom);h.setViewport(v.left,m-v.bottom,v.width,v.height),h.setScissor(_,m-b,y-_,b-E),h.setScissorTest(!0),h.clear(!1,!0,!0),g.scene.frame(s,i,{x:v.left,y:v.top,w:v.width,h:v.height},h)}h.setScissorTest(!1)}}dispose(){this.disposed=!0,this.stop?.(),window.removeEventListener("pointermove",this.onPointer),window.removeEventListener("resize",this.onResize),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}const NC="",UC=["Pickup","Delivery"],ly={name:"",phone:"",email:"",address:"",note:""},LC={name:"Aisyah Rahman",phone:"012-000 0000",email:"aisyah@example.com",address:"12 Jalan Contoh, 22200 Besut, Terengganu",note:"Please call when you arrive."};function cy(o,e){const i={};o.name.trim()||(i.name="Enter your name");const s=o.phone.replace(/\D/g,"").length;return(s<9||s>13)&&(i.phone="Enter a phone number, like 012-345 6789"),o.email.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email.trim())&&(i.email="Check your email address"),e&&!o.address.trim()&&(i.address="Enter your delivery address"),i}const OC=[{t:"Pick your sata",d:"Choose Fish Sata, Fried Sata or a Set, and how many you want."},{t:"Pickup or delivery",d:"Collect it hot from the shop in Kampung Raja, or ask us to deliver."},{t:"Your details and payment",d:"Add your name and phone number, then pick online banking, DuitNow QR or Cash On Delivery."},{t:"We confirm and grill",d:"We confirm your order by phone, then put it on the grill."}],zC=[{t:"What is inside",d:"Fish, grated coconut, onions, ginger and chilli, wrapped in banana leaf and grilled."},{t:"Allergies",d:"Our sata contains fish, coconut, onion and chilli. Fried Sata and the Set may have other ingredients, and everything is made in one kitchen. If you have an allergy, call us before you order."},{t:"How to eat it",d:"Best while it is warm. Peel back the banana leaf, slide out the skewer and eat the filling. The leaf and the skewer are not for eating."},{t:"Keeping leftovers",d:"Eat it the same day if you can. Put leftovers in the fridge within 2 hours, and reheat until steaming hot."}],PC=[{q:"How do I order?",a:"Add your sata in the order section, pick pickup or delivery, then choose how to pay. You can also call the shop and order by phone."},{q:"What are your opening hours?",a:"Monday to Thursday, Saturday and Sunday, 11 AM to 9 PM. We are closed on Friday."},{q:"Do you deliver?",a:"Yes, to addresses we can reach from Kampung Raja. We tell you the delivery fee and the time by phone before you pay."},{q:"Can I order for a kenduri or an event?",a:"Yes. For large orders, please call us at least 2 days ahead so we can prepare enough fresh fish and banana leaf."},{q:"Is the sata spicy?",a:"There is chilli in the filling, so it has some heat. If you are buying for children, ask us first."},{q:"What if something is wrong with my order?",a:"Call us the same day. Tell us what you ordered and keep the food, with a photo if you can. We will replace it or refund you."}],IC="23 December 2026",aS=[{id:"policy-orders",t:"Orders and payment",p:["All prices are in Malaysian ringgit (RM). Fish Sata and Fried Sata are priced per piece, and Set Sata per set.","Your order is confirmed once we have spoken to you. If something has run out, we will offer a change or cancel it at no cost.","You can pay by online banking, DuitNow QR or Cash On Delivery. Check that the account name belongs to the shop before you transfer, and keep your receipt.","We never ask for your bank password, PIN or TAC number."]},{id:"policy-delivery",t:"Pickup and delivery",p:[`Pickup is from ${Ue.address}, during opening hours.`,"The delivery fee depends on how far you are. We tell you the fee and the expected time before you confirm.","Please give a full address and a phone number we can reach. If nobody is there to receive the food, we may not be able to deliver it again or refund it.","Rain, traffic and festive days can cause delays. We will call you if your order is running late."]},{id:"policy-refund",t:"Cancellations and refunds",p:["You can cancel for free any time before we start grilling. After that the food is already being made, so we cannot cancel it.","If your order is wrong, incomplete or not in good condition, call us the same day. We will replace it or refund that part of the order.","Refunds go back the way you paid. Bank refunds can take 3 to 7 working days.","We cannot refund food because of a change of mind, or food that was not stored properly after you received it.","Nothing here takes away your rights under Malaysian consumer law."]},{id:"policy-food",t:"Food safety and allergies",p:["Sata is grilled fresh and has no long shelf life. Please eat it the same day.","It contains fish, coconut, onion and chilli. All items are made in the same kitchen, so we cannot promise that any item is free from other allergens.","Tell us about any allergy before you order, not after.","Watch for small fish bones and the bamboo skewer, especially with children."]},{id:"policy-privacy",t:"Privacy",p:["The order form asks for your name, phone number, email and delivery address. What you type stays on your own screen: this website does not send or save it, and it is gone when you close the page.","We never ask for your card number or bank login on this website.","We do not use advertising or tracking cookies. The page is hosted by GitHub and uses fonts from Google, so those companies can see basic connection details such as your IP address.","If you order by phone, we use your name, number and address only to prepare and deliver that order. We do not sell them.","Call us if you want to see, correct or delete the details we hold about you."]},{id:"policy-terms",t:"Website terms",p:["Photos and 3D pictures show the style of our food. The real size, colour and serving can look different, because every piece is handmade.","Prices, menu items and opening hours can change, for example during Ramadan, Hari Raya and public holidays. The price we confirm with you is the price you pay.","These terms follow the laws of Malaysia."]}];function uy(o=new Date){const e=new Date(o.getTime()+288e5),i=e.getUTCDay(),s=e.getUTCHours(),l=i===5;return!l&&s>=11&&s<21?{open:!0,text:"Open now, until 9 PM"}:!l&&s<11?{open:!1,text:"Closed now, opens today at 11 AM"}:l||i===4?{open:!1,text:"Closed now, opens Saturday at 11 AM"}:{open:!1,text:"Closed now, opens tomorrow at 11 AM"}}const Ce={qty:new Array(Cs).fill(0),pay:"",way:"Pickup",placed:!1},zm=()=>Ce.qty.reduce((o,e)=>o+e,0),BC=()=>Ce.qty.reduce((o,e,i)=>o+e*Ze[i].price,0);function sS(o,e){if(Ce.qty[o]>=99)return!1;Ce.qty[o]++,Ce.placed=!1;const i=_t.box.slots.indexOf(-1);return i>=0&&(_t.box.slots[i]=o,_t.box.flights.push({k:o,slot:i,x:e?.x??-1,y:e?.y??-1,t:performance.now()})),_t.box.lidTarget>0&&(_t.box.lidTarget=0),vr(),!0}function rS(o){const e=_t.box.slots[o];e<0||(_t.box.removals.push({slot:o,k:e,t:performance.now()}),_t.box.slots[o]=-1)}function FC(){const o=new Array(Cs).fill(0);_t.box.slots.forEach(e=>e>=0&&o[e]++);for(let e=0;e<Cs;e++)for(;o[e]<Ce.qty[e];){const i=_t.box.slots.indexOf(-1);if(i<0)return;_t.box.slots[i]=e,_t.box.flights.push({k:e,slot:i,x:-1,y:-1,t:performance.now()}),o[e]++}}function oS(o){if(Ce.qty[o]<=0)return;if(Ce.qty[o]--,Ce.placed=!1,_t.box.slots.filter(i=>i===o).length>Ce.qty[o]){for(let i=lf-1;i>=0;i--)if(_t.box.slots[i]===o){rS(i);break}}FC(),_t.box.lidTarget>0&&(_t.box.lidTarget=0),vr()}function HC(o){const e=_t.box.slots[o];e>=0&&oS(e)}function fy(){Ce.qty.fill(0),Ce.placed=!1,_t.box.slots.forEach((o,e)=>rS(e)),_t.box.lidTarget=0,vr()}function lS({className:o=""}){return N.jsxs("svg",{className:o,viewBox:"0 0 30 24",fill:"currentColor","aria-hidden":!0,children:[N.jsx("path",{d:"M13.6 22.6C7 21.5 3.2 16.4 4.3 9.6 4.8 6.4 6.6 3.4 9.2 1.4c1.8 5.4 3.6 10.6 4.4 21.2Z"}),N.jsx("path",{d:"M15.6 22.8c1.2-7.4 4.4-13.6 10.6-17.6 1.4 3.6 1.2 7.6-.6 11-2 3.8-5.6 6.2-10 6.6Z"})]})}function VC(){return N.jsxs("a",{href:"#top",onClick:o=>(o.preventDefault(),ha("#top")),className:"logo","aria-label":"SATAGO home",children:[N.jsx(lS,{className:"h-[19px] w-auto"}),N.jsx("span",{className:"display logo-word",children:Ue.name})]})}function GC(){const[o,e]=pe.useState(0);return pe.useEffect(()=>gy(()=>e(zm())),[]),o}const kC=[...Ue.nav.slice(0,3),{label:"Order",href:"#box"},...Ue.nav.slice(3),{label:"Policies",href:"#policies"},{label:"Contact us",href:"#visit"}];function XC({onClose:o}){const e=pe.useRef(null);pe.useEffect(()=>{e.current?.focus(),Fl(!0);const s=l=>l.key==="Escape"&&o();return window.addEventListener("keydown",s),()=>{window.removeEventListener("keydown",s),Fl(!1)}},[o]);const i=s=>l=>{l.preventDefault(),o(),setTimeout(()=>ha(s),30)};return N.jsxs("div",{className:"phone-menu",role:"dialog","aria-modal":"true","aria-label":"Menu",children:[N.jsx("button",{ref:e,className:"pill ghost",onClick:o,children:N.jsx("span",{children:"Close"})}),N.jsx("nav",{"aria-label":"Sections",children:kC.map(s=>N.jsx("a",{href:s.href,className:"serif",onClick:i(s.href),children:s.label},s.href))})]})}function jC(){const o=GC(),[e,i]=pe.useState(!1),s=pe.useCallback(()=>i(!1),[]);return N.jsxs(N.Fragment,{children:[N.jsxs("header",{className:"nav",children:[N.jsx(VC,{}),N.jsx("nav",{className:"nav-links","aria-label":"Main",children:Ue.nav.map(l=>N.jsx("a",{href:l.href,onClick:c=>(c.preventDefault(),ha(l.href)),children:l.label},l.href))}),N.jsxs("div",{className:"nav-right",children:[N.jsxs("a",{href:"#box",className:"pill ghost nav-box",onClick:l=>(l.preventDefault(),ha("#box")),children:[N.jsx("span",{children:"Order"}),N.jsx("span",{className:"mono nav-count",children:o},o)]}),N.jsxs("a",{href:"#visit",className:"pill solid nav-cta",onClick:l=>(l.preventDefault(),ha("#visit")),children:[N.jsx("span",{children:"Contact us"}),N.jsx(pa,{})]}),N.jsx("button",{className:"pill solid nav-menu","aria-haspopup":"dialog","aria-expanded":e,onClick:()=>i(!0),children:N.jsx("span",{children:"Menu"})})]})]}),e&&N.jsx(XC,{onClose:s})]})}function qC(){const o=pe.useRef(null);return pe.useEffect(()=>Ls(()=>{const e=o.current;if(!e)return;const i=document.documentElement.scrollHeight-window.innerHeight;e.style.transform=`scaleX(${i>0?window.scrollY/i:0})`}),[]),N.jsx("div",{ref:o,className:"progress","aria-hidden":!0})}const hy="M78 3 148 71H8L78 3Zm0 30-16 24h32L78 33Z";function WC({progress:o,done:e}){const i=o<.25?1:o<.55?3:o<.85?9:27,s=o<.34?"wrapping":o<.67?"grilling":"serving",l=i*2+1;return N.jsx("div",{className:`loader ${e?"done":""}`,"aria-hidden":e,children:N.jsxs("div",{className:"loader-in",children:[N.jsxs("svg",{className:"loader-c",viewBox:"0 0 156 74",fill:"none",children:[N.jsx("defs",{children:N.jsx("clipPath",{id:"lc",children:N.jsx("path",{d:hy,clipRule:"evenodd",fillRule:"evenodd"})})}),N.jsx("g",{clipPath:"url(#lc)",children:Array.from({length:l},(c,h)=>h%2?N.jsx("rect",{x:"0",y:74-(h+1)*74/l,width:156*Math.min(1,o*1.15),height:74/l,fill:"currentColor"},h):null)}),N.jsx("path",{d:hy,fillRule:"evenodd",stroke:"currentColor",strokeWidth:"1.6"})]}),N.jsx("div",{className:"display loader-word",children:Ue.name}),N.jsxs("div",{className:"mono loader-count",children:["Now ",N.jsx("b",{children:s})]})]})})}function YC(){const o=pe.useRef(null),e=pe.useRef(null);return pe.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;document.documentElement.classList.add("has-cursor");const i=Array.from({length:7},()=>({x:-100,y:-100}));let s=-100,l=-100;const c=d=>{s=d.clientX,l=d.clientY;const m=d.target,p=m?.closest("[data-cursor]")?.getAttribute("data-cursor")??(m?.closest("a,button,input,label,summary")?"link":"");o.current?.setAttribute("data-mode",p)};window.addEventListener("pointermove",c,{passive:!0});const h=Ls(()=>{o.current&&(o.current.style.transform=`translate3d(${s}px, ${l}px, 0)`);let d=s,m=l;i.forEach((p,g)=>{p.x+=(d-p.x)*.35,p.y+=(m-p.y)*.35,d=p.x,m=p.y;const v=e.current?.children[g];v&&(v.style.transform=`translate3d(${p.x}px, ${p.y}px, 0) scale(${1-g*.12})`)})});return()=>{window.removeEventListener("pointermove",c),h(),document.documentElement.classList.remove("has-cursor")}},[]),N.jsxs(N.Fragment,{children:[N.jsx("div",{ref:e,className:"cursor-trail","aria-hidden":!0,children:Array.from({length:7},(i,s)=>N.jsx("i",{},s))}),N.jsx("div",{ref:o,className:"cursor","aria-hidden":!0,children:N.jsxs("span",{className:"cursor-tear mono",children:[N.jsx("svg",{width:"14",height:"10",viewBox:"0 0 14 10",fill:"none",children:N.jsx("path",{d:"M5 1 1 5l4 4M9 1l4 4-4 4",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})}),"tear"]})})]})}const pa=({dir:o=1})=>N.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",style:{transform:o<0?"scaleX(-1)":void 0},"aria-hidden":!0,children:N.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})});function rf(o){const e=document.getElementById(o);e&&(e.open=!0,ha(`#${o}`))}function cS(){const[o,e]=pe.useState(()=>uy());return pe.useEffect(()=>{const i=setInterval(()=>e(uy()),6e4);return()=>clearInterval(i)},[]),N.jsxs("span",{className:`open-badge ${o.open?"is-open":""}`,children:[N.jsx("i",{"aria-hidden":!0}),o.text]})}function ZC(){return N.jsxs("section",{id:"how",className:"how","aria-label":"How to order",children:[N.jsx("h2",{className:"serif how-title",children:"How to order"}),N.jsx("ol",{className:"how-steps",children:OC.map((o,e)=>N.jsxs("li",{children:[N.jsx("span",{className:"display how-n","aria-hidden":!0,children:e+1}),N.jsx("h3",{children:o.t}),N.jsx("p",{children:o.d})]},o.t))})]})}function KC(){return N.jsxs("section",{id:"help",className:"help","aria-label":"Customer service",children:[N.jsxs("div",{className:"help-top",children:[N.jsxs("div",{children:[N.jsx("h2",{className:"serif help-title",children:"Customer service"}),N.jsx("p",{className:"help-lead",children:"Questions, big orders or a problem with your food? Talk to the shop and we will sort it out."}),N.jsx(cS,{})]}),N.jsxs("div",{className:"help-cards",children:[N.jsxs("a",{className:"help-card",href:`tel:${Ue.tel}`,children:[N.jsx("h3",{children:"Call us"}),N.jsx("p",{children:Ue.phone}),N.jsx(pa,{})]}),NC,N.jsxs("a",{className:"help-card",href:Ep,target:"_blank",rel:"noopener noreferrer",children:[N.jsx("h3",{children:"Visit the shop"}),N.jsx("p",{children:Ue.address}),N.jsx(pa,{})]}),N.jsxs("button",{className:"help-card",onClick:()=>rf("policy-refund"),children:[N.jsx("h3",{children:"Problem with an order"}),N.jsx("p",{children:"Cancellations, replacements and refunds"}),N.jsx(pa,{})]})]})]}),N.jsxs("div",{className:"help-grid",children:[N.jsxs("div",{children:[N.jsx("h3",{className:"serif help-sub",children:"Common questions"}),PC.map(o=>N.jsxs("details",{className:"fold",children:[N.jsx("summary",{children:o.q}),N.jsx("p",{children:o.a})]},o.q))]}),N.jsxs("div",{children:[N.jsx("h3",{className:"serif help-sub",children:"About the food"}),N.jsx("dl",{className:"food",children:zC.map(o=>N.jsxs("div",{children:[N.jsx("dt",{children:o.t}),N.jsx("dd",{children:o.d})]},o.t))})]})]})]})}function QC(){return N.jsxs("section",{id:"policies",className:"policies","aria-label":"Shop policies",children:[N.jsxs("div",{children:[N.jsx("h2",{className:"serif help-title",children:"Shop policies"}),N.jsxs("p",{className:"help-lead",children:["Last updated ",IC]})]}),N.jsx("div",{children:aS.map(o=>N.jsxs("details",{id:o.id,className:"fold",children:[N.jsx("summary",{children:o.t}),N.jsx("ul",{children:o.p.map(e=>N.jsx("li",{children:e},e))})]},o.id))})]})}const JC=[{k:"name",label:"Name",hint:"Aisyah Rahman",type:"text",auto:"name"},{k:"phone",label:"Phone number",hint:"012-000 0000",type:"tel",auto:"tel"},{k:"email",label:"Email (optional)",hint:"aisyah@example.com",type:"email",auto:"email"},{k:"address",label:"Delivery address",hint:"12 Jalan Contoh, 22200 Besut",type:"text",auto:"street-address"},{k:"note",label:"Note (optional)",hint:"Anything we should know?",type:"text",auto:"off"}];function $C(){const[,o]=pe.useState(0),[e,i]=pe.useState(!1),[s,l]=pe.useState(ly),[c,h]=pe.useState(!1),d=pe.useRef(null);pe.useEffect(()=>gy(()=>o(C=>C+1)),[]);const m=zm(),p=BC(),g=_t.box.lidTarget>0,v=Ce.way==="Delivery",_=JC.filter(C=>C.k!=="address"||v),y=c?cy(s,v):{},E=C=>{const L=window.__tg?.engine?.box;if(!L||g)return;const z=L.hitSlot(C.clientX,C.clientY);z>=0&&HC(z)},b=C=>L=>{const z=L.currentTarget.getBoundingClientRect();sS(C,{x:z.left+z.width/2,y:z.top+z.height/2})},M=C=>{Ce.pay=C,vr()},S=C=>{Ce.way=C,C==="Pickup"&&Ce.pay==="Cash On Delivery"&&(Ce.pay=""),vr()},P=()=>{if(!m||!Ce.pay)return;const C=cy(s,v),L=_.find(z=>C[z.k]);if(L){h(!0),d.current?.querySelector(`#cust-${L.k}`)?.focus();return}Ce.placed=!0,_t.box.lidTarget=1,vr(),i(!0)},O=()=>{i(!1),_t.box.lidTarget=0,vr()},T=()=>{i(!1),fy(),Ce.pay="",Ce.way="Pickup",l(ly),h(!1),ha("#top")};return N.jsxs("section",{id:"box",className:"boxsec","aria-label":"Place your order",children:[N.jsxs("div",{className:"box-stage","data-stage":"box",onClick:E,children:[N.jsx("div",{className:"fb box-fb","aria-hidden":!0,children:_t.box.slots.map((C,L)=>N.jsx("span",{children:C>=0&&N.jsx("img",{src:`media/top-${Ze[C].id}-thumb.webp`,alt:""})},L))}),N.jsx("div",{className:"box-tip mono","aria-hidden":!0,children:g?"order placed":m?N.jsxs(N.Fragment,{children:[N.jsx("span",{className:"hint-click",children:"click"}),N.jsx("span",{className:"hint-tap",children:"tap"})," a sata to take it out"]}):"your box, waiting"})]}),N.jsxs("div",{className:"box-side",children:[N.jsx(cS,{}),N.jsxs("h2",{className:"display box-title",children:["Place your",N.jsx("br",{}),"order."]}),N.jsx("div",{className:"order-rows",role:"list",children:Ze.map((C,L)=>N.jsxs("div",{className:"order-row",role:"listitem",children:[N.jsx("img",{src:C.photo,alt:C.name,className:"order-photo",loading:"lazy"}),N.jsxs("div",{className:"order-name",children:[N.jsx("span",{className:"serif",children:C.name}),N.jsxs("span",{className:"mono",children:[Eo(C.price)," / ",C.unit==="set"?"set":"pieces"]})]}),N.jsxs("div",{className:"stepper","aria-label":`Quantity of ${C.name}`,children:[N.jsx("button",{onClick:()=>oS(L),disabled:!Ce.qty[L],"aria-label":`One fewer ${C.name}`,children:"−"}),N.jsx("span",{className:"mono","aria-live":"polite",children:Ce.qty[L]}),N.jsx("button",{onClick:b(L),"aria-label":`One more ${C.name}`,children:"+"})]})]},C.id))}),N.jsxs("div",{className:"pay",children:[N.jsx("div",{className:"mono",children:"Pickup or delivery"}),N.jsx("div",{className:"pay-opts",role:"radiogroup","aria-label":"Pickup or delivery",children:UC.map(C=>N.jsxs("button",{role:"radio","aria-checked":Ce.way===C,className:`pay-opt ${Ce.way===C?"on":""}`,onClick:()=>S(C),children:[N.jsx("i",{"aria-hidden":!0}),C]},C))}),Ce.way==="Delivery"&&N.jsx("p",{className:"pay-note",children:"The delivery fee is not in the total. We tell you the fee before you confirm."})]}),N.jsxs("div",{className:"pay",children:[N.jsx("div",{className:"mono",children:"Payment method"}),N.jsx("div",{className:"pay-opts",role:"radiogroup","aria-label":"Payment method",children:sE.filter(C=>C!=="Cash On Delivery"||Ce.way==="Delivery").map(C=>N.jsxs("button",{role:"radio","aria-checked":Ce.pay===C,className:`pay-opt ${Ce.pay===C?"on":""}`,onClick:()=>M(C),children:[N.jsx("i",{"aria-hidden":!0}),C]},C))})]}),N.jsxs("div",{className:"cust",ref:d,children:[N.jsxs("div",{className:"cust-head",children:[N.jsx("div",{className:"mono",children:"Your details"}),N.jsx("button",{className:"cust-fill",onClick:()=>l(LC),children:"Fill in example details"})]}),N.jsx("div",{className:"cust-grid",children:_.map(C=>N.jsxs("div",{className:`cust-field cust-${C.k}`,children:[N.jsx("label",{htmlFor:`cust-${C.k}`,children:C.label}),N.jsx("input",{id:`cust-${C.k}`,type:C.type,autoComplete:C.auto,placeholder:C.hint,maxLength:160,value:s[C.k],"aria-invalid":!!y[C.k],"aria-describedby":y[C.k]?`cust-${C.k}-err`:void 0,onChange:L=>l({...s,[C.k]:L.target.value})}),y[C.k]&&N.jsx("span",{id:`cust-${C.k}-err`,className:"cust-err",children:y[C.k]})]},C.k))})]}),N.jsxs("div",{className:"receipt","aria-live":"polite",children:[N.jsxs("div",{className:"receipt-rows",children:[m===0&&N.jsx("div",{className:"receipt-empty serif",children:"Nothing in your order yet."}),Ze.map((C,L)=>Ce.qty[L]?N.jsxs("div",{className:"receipt-row",children:[N.jsxs("span",{children:[C.name," ×",Ce.qty[L]]}),N.jsx("i",{}),N.jsx("span",{className:"mono",children:Eo(Ce.qty[L]*C.price)})]},C.id):null)]}),N.jsxs("div",{className:"receipt-total",children:[N.jsx("span",{className:"mono",children:"Total price"}),N.jsx("span",{className:"display",children:Eo(p)})]})]}),N.jsxs("div",{className:"box-actions",children:[N.jsxs("button",{className:"pill solid",onClick:P,disabled:!m||!Ce.pay,children:[N.jsx("span",{children:"Place order"}),N.jsx(pa,{})]}),m>0&&N.jsx("button",{className:"pill ghost",onClick:fy,children:N.jsx("span",{children:"Clear"})})]}),N.jsx("p",{className:"order-hint mono",children:m?Ce.pay?"Demo order: nothing is charged":"Choose a payment method":"Add a sata to start your order"}),N.jsxs("p",{className:"order-terms",children:["By ordering you agree to our"," ",N.jsx("button",{onClick:()=>rf("policy-orders"),children:"order policy"})," and"," ",N.jsx("button",{onClick:()=>rf("policy-refund"),children:"refund policy"}),"."]})]}),e&&N.jsx("div",{className:"order-done",role:"dialog","aria-modal":"true","aria-label":"Order successful",children:N.jsxs("div",{className:"order-done-card",children:[N.jsx("h3",{className:"serif",children:"Order successful!"}),N.jsxs("p",{className:"mono",children:[m," ",m===1?"item":"items"," · ",Eo(p)," · ",Ce.way," · ",Ce.pay]}),N.jsx("dl",{className:"done-who",children:_.filter(C=>s[C.k].trim()).map(C=>N.jsxs("div",{children:[N.jsx("dt",{children:C.label.replace(" (optional)","")}),N.jsx("dd",{children:s[C.k]})]},C.k))}),N.jsxs("p",{className:"done-next",children:["To confirm it, ","call"," the shop and tell us your order."]}),N.jsxs("div",{className:"order-done-links",children:[N.jsx("button",{className:"pill ghost",onClick:O,children:N.jsx("span",{children:"Back"})}),null,N.jsxs("button",{className:"pill solid",onClick:T,children:[N.jsx("span",{children:"Home"}),N.jsx(pa,{})]})]})]})})]})}const fr=Cs;function uS(o,e){return sS(o,e)}function t3(){const o=pe.useRef(null),e=pe.useRef(null),i=pe.useRef(null),s=pe.useRef(null),l=pe.useRef(null),c=pe.useRef(null),[h,d]=pe.useState(null),m=P=>{const O=o.current;if(!O)return;P=dn(P,0,fr-1);const T=O.getBoundingClientRect().top+window.scrollY,C=O.offsetHeight-window.innerHeight;bE(T+C*(P+.5)/fr,!0)},p=P=>m(_t.hero.target+P);pe.useEffect(()=>{let P=-1,O="",T=0,C=performance.now();const L=Ls(H=>{const D=Math.min(.05,(H-C)/1e3);C=H;const w=o.current,B=e.current;if(!w||!B)return;const{p:Q,rect:st,vh:ft}=dy(w);_t.hero.target=Math.min(fr-1,Math.floor(Q*fr*.9999));const W=_t.hero;if(W.dragging?T=0:(T+=(-180*W.pull-16*T)*D,W.pull+=T*D,Math.abs(W.pull)<.002&&Math.abs(T)<.01&&(W.pull=T=0)),W.hover+=((i.current?.matches(":hover")?1:0)-W.hover)*(1-Math.exp(-D*6)),st.bottom<0||st.top>ft)return;const q=window.__tg?.engine;if(q?.hero&&i.current){const Nt=q.hero.pastryRect({x:0,y:0,w:window.innerWidth,h:ft});i.current.style.cssText=`left:${Nt.x}px;top:${Nt.y}px;width:${Nt.w}px;height:${Nt.h}px`}const rt=dn(W.pos,0,fr-1),Z=Math.round(rt),xt=_t.ready&&Math.abs(rt-Z)<.08&&(Z>0||_t.intro>.7),St=xt?`${Z}`:"-";if(St!==O&&(O=St,B.querySelectorAll(".hero-copy").forEach(Nt=>{const ae=xt&&Number(Nt.dataset.k)===Z;Nt.classList.toggle("on",ae),Nt.setAttribute("aria-hidden",ae?"false":"true"),Nt.querySelectorAll("button").forEach(Me=>Me.setAttribute("tabindex",ae?"0":"-1"))})),B.classList.toggle("ready",_t.ready&&_t.intro>.4),Z!==P){P=Z;const Nt=Ze[Z];B.style.setProperty("--ink",Nt.ink),B.style.setProperty("--on",Nt.bg),s.current&&(s.current.textContent=String(Z+1)),B.querySelectorAll(".hero-rail button").forEach((ae,Me)=>ae.classList.toggle("cur",Me===Z)),_t.glFailed&&l.current&&(l.current.src=`media/whole-${Nt.id}.webp`,w.firstElementChild.style.background=`radial-gradient(70% 60% at 50% 45%, ${Nt.bg}, ${Nt.bg2})`)}}),z=H=>{if(H.key!=="ArrowLeft"&&H.key!=="ArrowRight")return;const D=H.target;if(D&&/INPUT|TEXTAREA|SELECT/.test(D.tagName))return;const w=o.current?.getBoundingClientRect();!w||w.top>1||w.bottom<window.innerHeight*.6||(H.preventDefault(),p(H.key==="ArrowRight"?1:-1))};return window.addEventListener("keydown",z),()=>{L(),window.removeEventListener("keydown",z)}},[]);const g=()=>Math.max(110,window.innerWidth*.16),v=P=>{if(!(Math.abs(_t.hero.pos-_t.hero.target)>.01)){c.current={x:P.clientX,y:P.clientY,id:P.pointerId,moved:!1,fired:!1};try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}},_=P=>{const O=c.current;if(!O||O.id!==P.pointerId||O.fired)return;const T=P.clientX-O.x,C=P.clientY-O.y;if(!O.moved&&Math.abs(T)>6&&Math.abs(T)>Math.abs(C)&&(O.moved=!0),!O.moved)return;_t.hero.dragging=!0;const L=_t.hero.target,z=T<0?1:-1,H=L+z>=0&&L+z<fr,D=Math.abs(T)/g();_t.hero.pull=Math.sign(T)*(H?D:Math.min(.6,D*.5)),H&&D>=1&&(O.fired=!0,_t.hero.dragging=!1,p(z))},y=P=>{const O=c.current;c.current=null,_t.hero.dragging=!1,!(!O||O.id!==P.pointerId)&&!O.moved&&!O.fired&&_t.hero.crunch.push({kind:"crunch",x:P.clientX,y:P.clientY,t:performance.now()})},E=pe.useRef(null),b=P=>{P.target.closest("a,button,.tear-zone")||(E.current={x:P.clientX,y:P.clientY,id:P.pointerId})},M=P=>{const O=E.current;if(E.current=null,!O||O.id!==P.pointerId)return;const T=P.clientX-O.x,C=P.clientY-O.y;Math.abs(T)>56&&Math.abs(T)>Math.abs(C)*1.3&&p(T<0?1:-1)},S=(P,O)=>{const T=O.getBoundingClientRect(),C=uS(P,{x:T.left+T.width/2,y:T.top});d({k:C?P:-1,n:zm(),key:performance.now()})};return N.jsx("section",{id:"pastries",ref:o,className:"hero","aria-label":"Three SATAGO sata",children:N.jsxs("div",{className:"hero-stick","data-stage":"hero",onPointerDown:b,onPointerUp:M,onPointerCancel:()=>E.current=null,children:[N.jsxs("h1",{className:"sr-only",children:[Ue.name,". ",Ue.line]}),N.jsx("img",{ref:l,className:"fb hero-fb",src:"media/whole-fish.webp",alt:"",loading:"lazy"}),N.jsx("div",{ref:i,className:"tear-zone","data-cursor":"tear",onPointerDown:v,onPointerMove:_,onPointerUp:y,onPointerCancel:y,"aria-hidden":!0}),N.jsxs("div",{ref:e,className:"hero-ui",style:{"--ink":Ze[0].ink,"--on":Ze[0].bg},children:[Ze.map((P,O)=>N.jsxs("div",{className:"hero-copy","data-k":O,"aria-hidden":"true",children:[N.jsxs("div",{className:"mono hero-meta fade",children:["N°",qu(O+1)," ",N.jsx("i",{children:"·"})," ",Ue.kicker]}),N.jsx("h2",{className:"hero-name serif",children:P.name.split(" ").map((T,C)=>N.jsxs(pe.Fragment,{children:[C>0&&" ",N.jsx("span",{className:"word",style:{"--d":`${.04+C*.06}s`},children:N.jsx("span",{children:T})})]},C))}),N.jsx("p",{className:"hero-line fade",style:{"--d":"0.16s"},children:P.line}),N.jsx("p",{className:"hero-body fade",style:{"--d":"0.22s"},children:P.body}),N.jsxs("div",{className:"hero-buy fade",style:{"--d":"0.3s"},children:[N.jsxs("span",{className:"mono hero-specs",children:[Eo(P.price),N.jsx("br",{}),"per ",P.unit]}),N.jsxs("button",{className:"pill solid",tabIndex:-1,onClick:T=>S(O,T.currentTarget),children:[N.jsx("span",{children:"Order"}),N.jsx(pa,{})]})]})]},P.id)),N.jsxs("div",{className:"hero-hint mono","aria-hidden":!0,children:[N.jsx("svg",{width:"22",height:"12",viewBox:"0 0 22 12",fill:"none",children:N.jsx("path",{d:"M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})}),"pull to tear · ",N.jsx("span",{className:"hint-click",children:"click"}),N.jsx("span",{className:"hint-tap",children:"tap"})," to crunch"]}),N.jsx("nav",{className:"hero-rail","aria-label":"Choose a sata",children:Ze.map((P,O)=>N.jsxs("button",{className:O===0?"cur":"",onClick:()=>m(O),"aria-label":`${qu(O+1)} ${P.name}`,children:[N.jsx("img",{src:`media/whole-${P.id}-thumb.webp`,alt:"",draggable:!1}),N.jsx("span",{className:"mono",children:qu(O+1)})]},P.id))}),N.jsxs("div",{className:"hero-pager",children:[N.jsxs("div",{className:"mono",children:["Sata ",N.jsx("span",{ref:s,children:"1"})," · ",fr]}),N.jsxs("div",{className:"flex gap-2",children:[N.jsx("button",{className:"round",onClick:()=>p(-1),"aria-label":"Previous sata",children:N.jsx(pa,{dir:-1})}),N.jsx("button",{className:"round",onClick:()=>p(1),"aria-label":"Next sata",children:N.jsx(pa,{})})]})]}),h&&N.jsx("div",{className:"toast mono",role:"status",children:h.k>=0?N.jsxs(N.Fragment,{children:[Ze[h.k].name," added ",N.jsxs("b",{children:[h.n," in your order"]})]}):N.jsx(N.Fragment,{children:"That is the most we take online. Call us for more."})},h.key)]})]})})}function e3(){const o=pe.useRef(null),e=pe.useRef(null);pe.useEffect(()=>{const c=!window.matchMedia("(hover: hover)").matches;return Ls(()=>{const h=o.current;if(!h)return;const d=h.getBoundingClientRect();if(!(d.bottom<0||d.top>window.innerHeight)&&(e.current&&(e.current.style.transform=`translate3d(${(-d.top*.12).toFixed(1)}px, 0, 0)`),h.querySelectorAll(".card").forEach((m,p)=>m.classList.toggle("hot",_t.cards[p].hover>.35)),c)){let m=-1,p=1e9;h.querySelectorAll(".card").forEach((g,v)=>{const _=g.getBoundingClientRect(),y=Math.abs(_.top+_.height/2-window.innerHeight/2);y<p&&(p=y,m=v)}),_t.cards.forEach((g,v)=>{g.target=v===m&&p<window.innerHeight*.3?1:0,g.px=.5,g.py=.55})}})},[]);const i=c=>h=>{h.pointerType==="mouse"&&(_t.cards[c].target=1,s(c)(h))},s=c=>h=>{const d=h.currentTarget.getBoundingClientRect();_t.cards[c].px=(h.clientX-d.left)/d.width,_t.cards[c].py=(h.clientY-d.top)/d.height},l=c=>()=>_t.cards[c].target=0;return N.jsxs("section",{id:"carte",ref:o,className:"carte","aria-label":"The menu",children:[N.jsxs("div",{className:"carte-head",children:[N.jsx("div",{ref:e,className:"display carte-ghost","aria-hidden":!0,children:"THE MENU THE MENU THE MENU"}),N.jsx("h2",{className:"display carte-word",children:"The Menu"}),N.jsx("p",{className:"carte-sub serif",children:"fish sata, fried sata and the complete set · grilled in banana leaf"})]}),N.jsx("div",{className:"cards",children:Ze.map((c,h)=>N.jsxs("article",{className:"card","data-stage":"card","data-k":h,style:{"--c":c.bg,"--c2":c.bg2,"--ink":c.ink,"--fink":c.floodInk,"--fglow":c.floodInk==="#2a1708"?"rgba(255,248,230,0.55)":"rgba(20,8,2,0.5)"},onPointerEnter:i(h),onPointerMove:s(h),onPointerLeave:l(h),children:[N.jsx("img",{className:"fb card-fb",src:`media/whole-${c.id}.webp`,alt:"",loading:"lazy"}),N.jsxs("div",{className:"card-top mono",children:[N.jsxs("span",{children:["N°",qu(h+1)]}),N.jsx("span",{children:"SATAGO"})]}),N.jsxs("div",{className:"card-bottom",children:[N.jsx("h3",{className:"serif card-name",children:c.name}),N.jsx("p",{className:"card-menu",children:c.menu}),N.jsxs("div",{className:"card-row",children:[N.jsxs("span",{className:"mono card-price",children:[Eo(c.price)," / ",c.unit==="set"?"set":"pieces"]}),N.jsxs("button",{className:"card-add",onClick:d=>(uS(h,{x:d.clientX,y:d.clientY}),ha("#box")),"aria-label":`Order ${c.name}`,children:[N.jsx("span",{className:"display",children:"Order"}),N.jsx("span",{className:"plus","aria-hidden":!0,children:"+"})]})]})]})]},c.id))})]})}function n3(){const o=pe.useRef(null),e=pe.useRef(null);return pe.useEffect(()=>{const i=o.current,s=e.current,l=s.getContext("2d"),c=["media/flakes-gold.webp","media/flakes-crumb.webp"].map(w=>{const B=new Image;return B.src=w,B});let h=0,d=0,m=1,p=new Float32Array(0),g=new Float32Array(0),v=null;const _=[];let y=!1,E=0,b=performance.now(),M=!0;const S={x:-999,y:-999,vx:0,vy:0},P=()=>{m=Math.min(2,window.devicePixelRatio||1),h=i.clientWidth,d=i.clientHeight,s.width=Math.round(h*m),s.height=Math.round(d*m),s.style.width=`${h}px`,s.style.height=`${d}px`,v=document.createElement("canvas"),v.width=s.width,v.height=s.height;const w=v.getContext("2d");w.scale(m,m);let B=d*.9;const Q=rt=>`800 condensed ${rt}px "Bricolage Grotesque", "Arial Narrow", sans-serif`;w.font=Q(B);try{w.fontStretch="condensed",w.letterSpacing=`${(-.01*B).toFixed(1)}px`}catch{}const st=w.measureText(Ue.name);B=Math.min(B,B*h*.98/st.width),w.font=Q(B);const ft=w.measureText("H").actualBoundingBoxAscent||B*.7,W=w.measureText(Ue.name).width;w.fillStyle=getComputedStyle(i).color||"#f6efe2",w.textBaseline="alphabetic",w.fillText(Ue.name,(h-W)/2,d-(d-ft)*.12);const q=w.getImageData(0,0,v.width,v.height).data;p=new Float32Array(Math.ceil(h)).fill(d);for(let rt=0;rt<p.length;rt++){const Z=Math.min(v.width-1,Math.round(rt*m));for(let xt=0;xt<v.height;xt++)if(q[(xt*v.width+Z)*4+3]>128){p[rt]=xt/m;break}}g=new Float32Array(p),_.length=0,M=!0},O=()=>{g.set(p);for(const w of _){if(!w.rest)continue;const B=Math.max(0,Math.floor(w.x-w.s*.35)),Q=Math.min(g.length-1,Math.ceil(w.x+w.s*.35));for(let st=B;st<=Q;st++)g[st]=Math.min(g[st],w.y-w.s*.18)}M=!1},T=w=>g[Math.max(0,Math.min(g.length-1,Math.round(w)))]??d,C=w=>{const B=Math.min(.04,(w-b)/1e3);if(b=w,!y||!h)return;M&&O();const Q=_.reduce((ft,W)=>ft+(W.rest?1:0),0);if(!_t.reduced&&Q<520)for(E+=B*9;E>1;)E--,_.push({x:Math.random()*h,y:-30,vx:(Math.random()-.5)*20,vy:30+Math.random()*40,a:Math.random()*6.28,va:(Math.random()-.5)*4,s:13+Math.random()*15,cell:Math.floor(Math.random()*12),img:Math.random()<.25?1:0,rest:!1,t:0});let st=!1;for(let ft=_.length-1;ft>=0;ft--){const W=_[ft],q=W.x-S.x,rt=W.y-S.y;if(q*q+rt*rt<2116&&Math.abs(S.vx)+Math.abs(S.vy)>40&&(W.rest&&(st=!0),W.rest=!1,W.vx=S.vx*.6+q*2,W.vy=Math.min(-60,S.vy*.4-120*Math.random()),W.va=(Math.random()-.5)*14),W.rest)continue;W.vy+=260*B,W.vx*=Math.exp(-B*1.5),W.vx+=Math.sin(w*.0015+W.cell)*8*B,W.x+=W.vx*B,W.y+=W.vy*B,W.a+=W.va*B;const xt=T(W.x);if(W.vy>0&&W.y+W.s*.2>=xt&&xt<d-2){const St=T(W.x-W.s*.6),Nt=T(W.x+W.s*.6);St-xt>W.s*.5||Nt-xt>W.s*.5?(W.vx+=(St>Nt?-1:1)*60,W.y=xt-W.s*.2,W.vy=0):(W.y=xt-W.s*.2,W.rest=!0,W.va=0,W.a=(Math.random()-.5)*.6+(W.cell%2?Math.PI:0),st=!0)}(W.y>d+40||W.x<-40||W.x>h+40)&&_.splice(ft,1)}st&&(M=!0),S.vx*=.8,S.vy*=.8,l.setTransform(m,0,0,m,0,0),l.clearRect(0,0,h,d),v&&l.drawImage(v,0,0,h,d);for(const ft of _){const W=c[ft.img];if(!W.complete||!W.naturalWidth)continue;const q=W.naturalWidth;l.save(),l.translate(ft.x,ft.y),l.rotate(ft.a),l.drawImage(W,0,ft.cell*q,q,q,-ft.s/2,-ft.s/2,ft.s,ft.s),l.restore()}},L=new ResizeObserver(P);L.observe(i),document.fonts.ready.then(P);const z=new IntersectionObserver(([w])=>y=w.isIntersecting);z.observe(i);const H=w=>{const B=i.getBoundingClientRect(),Q=w.clientX-B.left,st=w.clientY-B.top;S.vx=(Q-S.x)*30,S.vy=(st-S.y)*30,S.x=Q,S.y=st};i.addEventListener("pointermove",H),i.addEventListener("pointerleave",()=>S.x=S.y=-999);const D=Ls(C);return()=>{L.disconnect(),z.disconnect(),i.removeEventListener("pointermove",H),D()}},[]),N.jsx("div",{ref:o,className:"heap",children:N.jsx("canvas",{ref:e,"aria-hidden":!0})})}function i3(){return N.jsx("nav",{className:"ft-policies","aria-label":"Shop policies",children:aS.map(o=>N.jsx("a",{href:`#${o.id}`,onClick:e=>(e.preventDefault(),rf(o.id)),children:o.t},o.id))})}function a3(){return N.jsxs("footer",{id:"visit",className:"footer",children:[N.jsxs("div",{className:"ft-grid",children:[N.jsxs("div",{className:"ft-alert",children:[N.jsx("div",{className:"mono",children:"Contact us"}),N.jsx("p",{className:"serif ft-big",children:Ue.line}),N.jsxs("div",{className:"ft-form",children:[N.jsxs("a",{className:"pill solid",href:aE,children:[N.jsxs("span",{children:["Call ",Ue.phone]}),N.jsx(pa,{})]}),N.jsx("a",{className:"pill ghost",href:Ep,target:"_blank",rel:"noopener noreferrer",children:N.jsx("span",{children:"Directions"})})]})]}),N.jsxs("div",{className:"ft-col",children:[N.jsx("div",{className:"mono",children:"Opening hours"}),oE.hours.map(([o,e])=>N.jsxs("div",{className:"ft-hour",children:[N.jsx("span",{children:o}),N.jsx("i",{}),N.jsx("span",{className:"mono",children:e})]},o))]}),N.jsxs("div",{className:"ft-col",children:[N.jsx("div",{className:"mono",children:"Phone"}),N.jsx("a",{href:`tel:${Ue.tel}`,className:"ft-link",children:Ue.phone}),N.jsx("div",{className:"mono ft-sub",children:"Location"}),N.jsx("p",{className:"ft-addr",children:Ue.address}),N.jsx("a",{href:Ep,target:"_blank",rel:"noopener noreferrer",className:"ft-link",children:"Directions on Google Maps"}),N.jsx("a",{href:"#top",className:"ft-link",onClick:o=>(o.preventDefault(),ha("#top")),children:"Back to the top ↑"})]})]}),N.jsx(i3,{}),N.jsx("h2",{className:"sr-only",children:Ue.name}),N.jsx(n3,{}),N.jsxs("div",{className:"ft-base mono",children:[N.jsxs("span",{className:"flex items-center gap-2",children:[N.jsx(lS,{className:"h-3 w-auto"})," ",Ue.full," · ",Ue.kicker]}),N.jsx("span",{children:"Brush the crumbs off the letters."})]})]})}function s3(){return N.jsxs("section",{id:"about",className:"about","aria-label":"About us",children:[N.jsx("figure",{className:"about-photo",children:N.jsx("img",{src:"media/photo/about.webp",alt:"Sata grilling over charcoal",loading:"lazy"})}),N.jsxs("div",{className:"about-text",children:[N.jsx("div",{className:"mono",children:Eu.kicker}),N.jsx("h2",{className:"serif about-title",children:Eu.title}),N.jsx("i",{className:"about-rule","aria-hidden":!0}),N.jsx("p",{className:"about-body",children:Eu.body}),N.jsx("p",{className:"serif about-note",children:Eu.note})]})]})}function r3(){return N.jsxs("section",{id:"reviews",className:"reviews","aria-label":"Reviews",children:[N.jsx("div",{className:"reviews-bg","aria-hidden":!0,style:{backgroundImage:"url(media/photo/grill.webp)"}}),N.jsxs("div",{className:"reviews-in",children:[N.jsx("div",{className:"mono",children:"Reviews"}),N.jsx("h2",{className:"display reviews-title",children:"What our customers say"}),N.jsx("div",{className:"quotes",children:rE.map(o=>N.jsxs("figure",{className:"quote",children:[N.jsx("span",{className:"quote-mark serif","aria-hidden":!0,children:"“"}),N.jsx("blockquote",{className:"serif",children:o.text}),N.jsx("i",{"aria-hidden":!0}),N.jsx("figcaption",{className:"mono",children:o.name})]},o.name))})]})]})}const Mp=[0,1,3,9,27],yo=of(5),o3=Array.from({length:14},(o,e)=>({x:yo()*100,y:yo()*100,s:28+yo()*46,cell:Math.floor(yo()*12),crumb:e%3===0,depth:.4+yo()*1.4,rot:yo()*360}));function l3(){const o=pe.useRef(null),e=pe.useRef(null);return pe.useEffect(()=>Ls(()=>{const i=o.current;if(!i)return;const{p:s,rect:l,vh:c}=dy(i);l.bottom<-50||l.top>c+50||(i.querySelectorAll(".st-line").forEach((h,d)=>{const m=rn(s,.05+d*.03,.8+d*.03),p=Mp[Math.min(Mp.length-1,Math.floor(m*Mp.length*.9999))];if(h.dataset.n===String(p))return;h.dataset.n=String(p);const g=h.getBoundingClientRect().height;h.style.setProperty("--bh",`${(g/(2*p+1)).toFixed(3)}px`),h.style.setProperty("--shift",p?`${(.035+.12/(p+1)).toFixed(3)}em`:"0em")}),i.querySelectorAll(".st-flake").forEach(h=>{const d=Number(h.dataset.depth);h.style.transform=`translate3d(0, ${((.5-s)*60*d).toFixed(1)}vh, 0) rotate(${(Number(h.dataset.rot)+s*220*d).toFixed(1)}deg)`}))}),[]),N.jsx("section",{ref:o,className:"statement","aria-label":"Fish, coconut, ginger and chilli",children:N.jsxs("div",{className:"st-stick",children:[N.jsx("div",{className:"st-flakes","aria-hidden":!0,children:o3.map((i,s)=>N.jsx("i",{className:"st-flake","data-depth":i.depth,"data-rot":i.rot,style:{left:`${i.x}%`,top:`${i.y}%`,width:i.s*i.depth,height:i.s*i.depth,backgroundImage:`url(media/flakes-${i.crumb?"crumb":"gold"}.webp)`,backgroundPosition:`0 ${(i.cell/11*100).toFixed(3)}%`,filter:i.depth<.8?"blur(2px)":i.depth>1.5?"blur(1.5px)":void 0}},s))}),N.jsx("div",{className:"st-text",children:Q_.lines.map((i,s)=>N.jsxs("div",{className:"st-line display","data-n":"-1",children:[N.jsx("span",{className:"st-ink",children:i}),N.jsx("span",{className:"st-butter","aria-hidden":!0,children:i})]},s))}),N.jsxs("div",{className:"st-foot",children:[N.jsx("p",{className:"st-note",children:Q_.note}),N.jsxs("div",{className:"st-count",children:[N.jsx("span",{ref:e,className:"display",children:"11–9"}),N.jsx("span",{className:"mono",children:"daily · closed Friday"})]})]})]})})}function c3(){pe.useEffect(()=>{const o=document.documentElement.style;let e="";const i=(s,l)=>{const c=document.getElementById(s)?.getBoundingClientRect();return!!c&&c.top<=l&&c.bottom>l};return Ls(()=>{let l=Ue.ink,c=Ue.paper;if(i("pastries",34)){const m=Ze[Math.round(dn(_t.hero.pos,0,Ze.length-1))];[l,c]=[m.ink,m.bg]}else i("turns",34)?[l,c]=_t.turns.p>.89?["#fff3df","#2a1708"]:["#f6efe2","#1c0f08"]:i("cut",34)?[l,c]=_t.cut.p>.95?[Ue.ink,Ue.paper]:["#f6efe2","#1c0f08"]:i("oven",34)?[l,c]=["#f6efe2","#1a120c"]:(i("visit",34)||i("about",34)||i("help",34))&&([l,c]=[Ue.paper,Ue.ink]);!$_(c)&&!$_(l)&&(c="#ffffff");const h=["box","help","policies","visit"].some(m=>i(m,34)),d=l+c+h;d!==e&&(e=d,o.setProperty("--nav-ink",l),o.setProperty("--nav-on",c),o.setProperty("--nav-back",h?"1":"0"))})},[])}function u3(){const[o,e]=pe.useState(0),[i,s]=pe.useState(!1);return c3(),pe.useEffect(()=>{const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;_t.reduced=l;const c=window.location.hash;window.scrollTo(0,0);const h=TE(l);Fl(!0);const d=document.createElement("canvas");d.id="stage",d.setAttribute("aria-hidden","true"),document.body.appendChild(d);let m=!0,p=null;const g=()=>{m&&(e(1),s(!0),Fl(!1),wE(),p?.refreshTargets(),window.__tg={engine:p,state:_t},/^#[a-z][\w-]*$/.test(c)&&c!=="#top"&&ha(c))},v=_=>{m&&(console.warn("[satago] WebGL stage unavailable, showing still images instead.",_),_t.glFailed=!0,document.documentElement.classList.add("gl-failed"),d.remove(),g())};try{performance.mark("tg-ctx"),p=new DC(d),performance.measure("tg-context","tg-ctx"),p.init(_=>m&&e(_)).then(g,v)}catch(_){v(_)}return()=>{m=!1,p?.dispose(),d.remove(),h(),Fl(!1)}},[]),N.jsxs(N.Fragment,{children:[N.jsx(WC,{progress:o,done:i}),N.jsx(YC,{}),N.jsx(qC,{}),N.jsx(jC,{}),N.jsxs("main",{id:"top",children:[N.jsx(t3,{}),N.jsx(l3,{}),N.jsx(s3,{}),N.jsx(e3,{}),N.jsx(ZC,{}),N.jsx($C,{}),N.jsx(r3,{}),N.jsx(KC,{}),N.jsx(QC,{})]}),N.jsx(a3,{})]})}"scrollRestoration"in history&&(history.scrollRestoration="manual");iE.createRoot(document.getElementById("root")).render(N.jsx(pe.StrictMode,{children:N.jsx(u3,{})}));
